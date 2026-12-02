package momo.kikiplus.com.kbucket;

import android.app.Activity;
import android.content.SharedPreferences;
import android.util.Base64;
import com.android.billingclient.api.*;
import org.json.JSONObject;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

final class PremiumBilling implements PurchasesUpdatedListener {
    static final String PRODUCT = "iruljido_premium_lifetime";
    private final Activity activity;
    private final Runnable changed;
    private final BillingClient client;
    private final SharedPreferences cache;
    private final Set<String> acknowledging = new HashSet<>();
    private volatile String state = "{}";
    private ProductDetails product;
    private ProductDetails.OneTimePurchaseOfferDetails offer;
    private String message = "";
    private boolean connecting, closed, launching, pending, inventoryReady, restoring;
    private int generation;

    PremiumBilling(Activity activity, Runnable changed) {
        this.activity = activity;
        this.changed = changed;
        cache = activity.getSharedPreferences("premium_play", 0);
        client = BillingClient.newBuilder(activity).setListener(this)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .build();
    }

    boolean owned() { return cache.getBoolean("owned", false); }
    String snapshot() { return state; }

    private void publish() {
        if (closed) return;
        JSONObject data = new JSONObject();
        try {
            data.put("owned", owned());
            data.put("ready", inventoryReady && offer != null && !owned() && !pending &&
                !launching && client.isReady() && !BuildConfig.PLAY_LICENSE_KEY.isEmpty());
            data.put("pending", pending);
            data.put("price", offer == null ? "" : offer.getFormattedPrice());
            String status = message;
            if (status.isEmpty() && !owned() && inventoryReady) {
                if (offer == null || BuildConfig.PLAY_LICENSE_KEY.isEmpty()) status = "현재 구매할 수 있는 상품이 없어요.";
            }
            data.put("message", status);
        } catch (org.json.JSONException e) { throw new IllegalStateException(e); }
        state = data.toString();
        changed.run();
    }

    void refresh(boolean restore) {
        if (closed) return;
        restoring |= restore;
        if (restore) message = "구매 내역을 확인하고 있어요.";
        if (client.isReady()) { query(); return; }
        if (connecting) return;
        connecting = true;
        publish();
        client.startConnection(new BillingClientStateListener() {
            public void onBillingSetupFinished(BillingResult result) {
                activity.runOnUiThread(() -> {
                    if (closed) return;
                    connecting = false;
                    if (ok(result)) query(); else unavailable();
                });
            }
            public void onBillingServiceDisconnected() {
                activity.runOnUiThread(() -> { if (!closed) { connecting = false; unavailable(); } });
            }
        });
    }

    private static boolean ok(BillingResult result) {
        return result.getResponseCode() == BillingClient.BillingResponseCode.OK;
    }

    private void unavailable() {
        generation++;
        inventoryReady = false;
        restoring = false;
        offer = null;
        message = "Google Play에 연결하지 못했어요. 잠시 후 다시 확인해 주세요.";
        publish();
    }

    private void query() {
        int request = ++generation;
        inventoryReady = false;
        offer = null;
        publish();
        QueryProductDetailsParams.Product item = QueryProductDetailsParams.Product.newBuilder()
            .setProductId(PRODUCT).setProductType(BillingClient.ProductType.INAPP).build();
        client.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder()
            .setProductList(Collections.singletonList(item)).build(), (result, response) ->
            activity.runOnUiThread(() -> {
                if (closed || request != generation) return;
                product = null;
                if (ok(result)) for (ProductDetails details : response.getProductDetailsList()) {
                    if (PRODUCT.equals(details.getProductId())) product = details;
                }
                if (product != null) offer = product.getOneTimePurchaseOfferDetails();
                if (offer == null && product != null && product.getOneTimePurchaseOfferDetailsList() != null) {
                    for (ProductDetails.OneTimePurchaseOfferDetails option : product.getOneTimePurchaseOfferDetailsList()) {
                        if (option.getRentalDetails() == null && option.getOfferId() == null) { offer = option; break; }
                    }
                }
                publish();
            }));
        client.queryPurchasesAsync(QueryPurchasesParams.newBuilder()
            .setProductType(BillingClient.ProductType.INAPP).build(), (result, purchases) ->
            activity.runOnUiThread(() -> {
                if (closed || request != generation) return;
                if (!ok(result)) { unavailable(); return; }
                reconcile(purchases);
            }));
    }

    private boolean verified(Purchase purchase) {
        try {
            byte[] key = Base64.decode(BuildConfig.PLAY_LICENSE_KEY, Base64.DEFAULT);
            Signature signature = Signature.getInstance("SHA1withRSA");
            signature.initVerify(KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(key)));
            signature.update(purchase.getOriginalJson().getBytes(StandardCharsets.UTF_8));
            return signature.verify(Base64.decode(purchase.getSignature(), Base64.DEFAULT))
                && activity.getPackageName().equals(new JSONObject(purchase.getOriginalJson()).optString("packageName"));
        } catch (Exception e) { return false; }
    }

    private void reconcile(List<Purchase> purchases) {
        boolean paid = false, invalid = false;
        pending = false;
        for (Purchase p : purchases) {
            if (!p.getProducts().contains(PRODUCT)) continue;
            if (!verified(p)) { invalid = true; continue; }
            if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) pending = true;
            if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) paid = true;
        }
        boolean previouslyOwned = owned();
        cache.edit().putBoolean("owned", paid).apply();
        if (previouslyOwned != paid) DreamWidget.refresh(activity);
        inventoryReady = !invalid;
        if (invalid) message = "구매 서명을 확인할 수 없어요. 고객 문의로 알려주세요.";
        else if (pending) message = "결제 대기 중이에요. Google Play 승인 후 이용할 수 있어요.";
        else if (paid && (restoring || !previouslyOwned)) message = restoring ? "구매를 복원했어요." : "프리미엄이 열렸어요.";
        else if (restoring) message = "이 Google Play 계정에 복원할 구매가 없어요.";
        else if (!paid && !launching && !message.equals("결제를 취소했어요.")) message = "";
        restoring = false;
        publish();
        for (Purchase p : purchases) {
            if (paid && p.getProducts().contains(PRODUCT) && p.getPurchaseState() == Purchase.PurchaseState.PURCHASED
                && !p.isAcknowledged() && verified(p)) acknowledge(p.getPurchaseToken());
        }
    }

    private void acknowledge(String token) {
        if (!acknowledging.add(token)) return;
        client.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(token).build(),
            result -> activity.runOnUiThread(() -> {
                acknowledging.remove(token);
                if (!closed && !ok(result)) {
                    message = "구매 승인을 다시 확인해야 해요. 구매 복원을 눌러 주세요.";
                    publish();
                }
            }));
    }

    void buy() {
        if (closed || launching || owned() || pending) return;
        if (!inventoryReady || offer == null || !client.isReady() || BuildConfig.PLAY_LICENSE_KEY.isEmpty()) {
            refresh(false); return;
        }
        BillingFlowParams.ProductDetailsParams.Builder item = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(product);
        if (offer.getOfferToken() != null) item.setOfferToken(offer.getOfferToken());
        launching = true;
        message = "";
        publish();
        BillingResult result = client.launchBillingFlow(activity, BillingFlowParams.newBuilder()
            .setProductDetailsParamsList(Collections.singletonList(item.build())).build());
        if (!ok(result)) onPurchasesUpdated(result, null);
    }

    @Override public void onPurchasesUpdated(BillingResult result, List<Purchase> purchases) {
        activity.runOnUiThread(() -> {
            if (closed) return;
            launching = false;
            if (ok(result) || result.getResponseCode() == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
                refresh(false);
            } else {
                message = result.getResponseCode() == BillingClient.BillingResponseCode.USER_CANCELED
                    ? "결제를 취소했어요." : "결제를 완료하지 못했어요. 다시 시도해 주세요.";
                publish();
            }
        });
    }

    void close() { closed = true; client.endConnection(); }
}
