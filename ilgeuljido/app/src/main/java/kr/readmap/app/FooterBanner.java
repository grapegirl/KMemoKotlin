package kr.readmap.app;

import android.app.Activity;
import android.os.SystemClock;
import android.util.Log;
import android.view.Gravity;
import android.widget.FrameLayout;
import android.widget.TextView;

import com.kakao.adfit.ads.AdListener;
import com.kakao.adfit.ads.ba.BannerAdView;

final class FooterBanner extends FrameLayout {
    private static final long RETRY_DELAY_MS = 60_000;
    private final BannerAdView banner;
    private final TextView label;
    private final int bannerWidth;
    private final Runnable retry = this::request;
    private boolean foreground;
    private boolean running;
    private boolean requested;
    private boolean hasAd;
    private long retryAt;

    FooterBanner(Activity activity) {
        super(activity);
        float density = getResources().getDisplayMetrics().density;
        bannerWidth = Math.round(320 * density);
        int bannerHeight = Math.round(50 * density);
        int gap = Math.round(8 * density);
        setMinimumHeight(gap + bannerHeight);
        setPadding(0, gap, 0, 0);
        setBackgroundColor(0xfffff9ed);
        label = new TextView(activity);
        label.setText(R.string.footer_ad_label);
        label.setTextColor(0xff736d60);
        label.setTextSize(12);
        label.setGravity(Gravity.CENTER);
        addView(label, new LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT));

        banner = new BannerAdView(activity);
        banner.setAdUnitId(activity.getString(R.string.footer_banner_unit));
        banner.setTestMode(BuildConfig.DEBUG);
        banner.setAdListener(new AdListener() {
            @Override public void onAdLoaded() {
                hasAd = true;
                retryAt = 0;
                removeCallbacks(retry);
                update();
                if (BuildConfig.DEBUG) Log.d("ReadmapAdFit", "Test banner loaded");
            }

            @Override public void onAdFailed(int code) {
                if (BuildConfig.DEBUG) Log.d("ReadmapAdFit", "Test banner load failed: " + code);
                // The SDK keeps the last creative on a refresh failure and manages its own refreshes.
                if (hasAd) return;
                retryAt = SystemClock.uptimeMillis() + RETRY_DELAY_MS;
                scheduleRetry();
            }
        });
        addView(banner, new LayoutParams(LayoutParams.WRAP_CONTENT, LayoutParams.WRAP_CONTENT, Gravity.CENTER));
        addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> update());
    }

    void setForegroundActive(boolean active) {
        foreground = active;
        update();
    }

    private void update() {
        // Keep the footer's height even in split-screen windows too narrow for the SDK's banner.
        boolean fits = getWidth() >= bannerWidth && getHeight() >= getMinimumHeight();
        label.setVisibility(hasAd && fits ? GONE : VISIBLE);
        banner.setVisibility(fits ? VISIBLE : INVISIBLE);
        boolean shouldRun = foreground && fits;
        if (running == shouldRun) return;
        running = shouldRun;
        if (!running) {
            removeCallbacks(retry);
            banner.pause();
            return;
        }
        banner.resume();
        if (!requested) request();
        else scheduleRetry();
    }

    private void request() {
        if (!running) return;
        requested = true;
        retryAt = 0;
        banner.loadAd();
    }

    private void scheduleRetry() {
        removeCallbacks(retry);
        if (running && retryAt != 0) postDelayed(retry, Math.max(0, retryAt - SystemClock.uptimeMillis()));
    }

    void destroy() {
        setForegroundActive(false);
        banner.destroy();
    }
}
