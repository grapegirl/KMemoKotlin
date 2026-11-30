package kr.readmap.app;

import android.Manifest;
import android.app.*;
import android.app.job.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.graphics.*;
import android.net.Uri;
import android.os.*;
import android.print.*;
import android.provider.MediaStore;
import android.speech.RecognizerIntent;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.korean.KoreanTextRecognizerOptions;
import com.google.zxing.*;
import com.google.zxing.common.HybridBinarizer;
import org.json.*;
import java.io.*;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.*;

public class MainActivity extends Activity {
    private static final String HOST="appassets.androidplatform.net";
    private static final int PHOTO=100, GALLERY=101, SPEECH=102, EXPORT=103;
    private WebView web;
    private final ExecutorService workers=Executors.newFixedThreadPool(3);
    private SharedPreferences prefs;
    private String pending="", photoMode="", launchRoute="home";
    private Uri captureUri;
    private byte[] exportBytes;
    private boolean pageReady;
    private FrameLayout content;
    private LinearLayout appColumn;
    private FooterBanner footerBanner;
    private boolean activityResumed;
    private ShelfSplashView splash;
    private long splashShownAt;

    @Override public void onCreate(Bundle saved){
        super.onCreate(saved);prefs=getSharedPreferences("readmap",MODE_PRIVATE);
        launchRoute=getIntent().getStringExtra("route");if(launchRoute==null)launchRoute="home";
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        content = new FrameLayout(this);
        content.setBackgroundResource(R.drawable.window_backdrop);
        appColumn = new LinearLayout(this);
        appColumn.setOrientation(LinearLayout.VERTICAL);
        content.addView(appColumn);
        ViewCompat.setOnApplyWindowInsetsListener(content, (view, windowInsets) -> {
            Insets safe = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            FrameLayout.LayoutParams area = (FrameLayout.LayoutParams) appColumn.getLayoutParams();
            if (area.leftMargin != safe.left || area.topMargin != safe.top
                    || area.rightMargin != safe.right || area.bottomMargin != safe.bottom) {
                area.setMargins(safe.left, safe.top, safe.right, safe.bottom);
                appColumn.setLayoutParams(area);
            }
            // Both the WebView navigation and the footer stay inside the same safe area.
            return WindowInsetsCompat.CONSUMED;
        });
        setContentView(content);
        content.post(() -> ViewCompat.requestApplyInsets(content));
        if (saved == null) {
            splash = new ShelfSplashView(this);
            content.addView(splash);
            splashShownAt = SystemClock.uptimeMillis();
        } else {
            useHomeBarColors();
        }
        if (Build.VERSION.SDK_INT >= 31) {
            getSplashScreen().setOnExitAnimationListener(view -> view.remove());
        }
        // Give the native artwork its first frame before starting the WebView.
        content.postOnAnimation(() -> content.post(this::openWebContent));
    }

    private void openWebContent() {
        if (isFinishing() || isDestroyed()) return;
        web=new WebView(this);
        web.setBackgroundColor(0xffc6e0ec);
        appColumn.addView(web, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        footerBanner = new FooterBanner(this);
        appColumn.addView(footerBanner, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, footerBanner.getMinimumHeight()));
        footerBanner.setForegroundActive(activityResumed && splash == null);
        if (splash != null) web.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS);
        WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView w,WebResourceRequest req){
                Uri u=req.getUrl();if(!HOST.equals(u.getHost())||!"https".equals(u.getScheme()))return super.shouldInterceptRequest(w,req);
                String p=u.getPath();if(p==null||p.contains("..")||!p.startsWith("/assets/"))return new WebResourceResponse("text/plain","UTF-8",null);
                p=p.substring(8);String mime=p.endsWith(".js")?"application/javascript":p.endsWith(".css")?"text/css":p.endsWith(".json")?"application/json":p.endsWith(".webp")?"image/webp":p.endsWith(".png")?"image/png":"text/html";
                try{return new WebResourceResponse(mime,mime.startsWith("image/")?null:"UTF-8",getAssets().open(p));}catch(IOException e){return new WebResourceResponse("text/plain","UTF-8",null);}
            }
            @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest req){return true;}
            @Override public void onPageFinished(WebView w,String url){
                pageReady=true;
                if (splash != null) w.postDelayed(MainActivity.this::revealWebContent, 8000);
            }
        });
        web.addJavascriptInterface(new Bridge(),"Readmap");
        web.loadUrl("https://"+HOST+"/assets/index.html");
        if(Build.VERSION.SDK_INT>=33)getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,()->web.evaluateJavascript("window.readmapBack ? window.readmapBack() : false",res->{if(!"true".equals(res))finish();}));
        Notices.schedule(this);ReleaseJob.schedule(this);
    }

    private void useHomeBarColors() {
        getWindow().setStatusBarColor(0xffb8dce9);
        getWindow().setNavigationBarColor(0xfffff8ec);
    }

    private void revealWebContent() {
        if (splash == null || isFinishing() || isDestroyed()) return;
        ShelfSplashView visibleSplash = splash;
        splash = null;
        boolean animate = android.animation.ValueAnimator.areAnimatorsEnabled();
        long delay = animate ? Math.max(0, 700 - (SystemClock.uptimeMillis() - splashShownAt)) : 0;
        visibleSplash.animate().alpha(0f).setStartDelay(delay).setDuration(animate ? 140 : 0)
                .withEndAction(() -> {
                    content.removeView(visibleSplash);
                    web.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_AUTO);
                    useHomeBarColors();
                    footerBanner.setForegroundActive(activityResumed);
                }).start();
    }
    @Override protected void onNewIntent(Intent intent){super.onNewIntent(intent);setIntent(intent);String r=intent.getStringExtra("route");if(r!=null){launchRoute=r;if(pageReady)web.evaluateJavascript("window.openReadmapRoute&&window.openReadmapRoute("+JSONObject.quote(r)+")",null);}}
    @Override public void onBackPressed(){if(web==null){super.onBackPressed();return;}web.evaluateJavascript("window.readmapBack ? window.readmapBack() : false",res->{if(!"true".equals(res))super.onBackPressed();});}
    private void reply(String id,Object value,String error){
        if(id==null||id.isEmpty())return;
        try{JSONObject result=new JSONObject().put("value",value==null?JSONObject.NULL:value).put("error",error==null?"":error);
            String js="window.readmapResult&&window.readmapResult("+JSONObject.quote(id)+","+result+")";
            runOnUiThread(()->{if(!isDestroyed())web.evaluateJavascript(js,null);});}catch(Exception ignored){}
    }
    private File sharedFile(String name)throws IOException{File dir=new File(getCacheDir(),"shared");if(!dir.exists()&&!dir.mkdirs())throw new IOException("저장 공간을 열 수 없어요.");return new File(dir,name);}
    private void systemShare(JSONObject p)throws Exception{
        Intent i=new Intent(Intent.ACTION_SEND);String image=p.optString("image");
        if(!image.isEmpty()){
            File file=sharedFile("readmap-"+System.currentTimeMillis()+".png");
            try(FileOutputStream out=new FileOutputStream(file)){out.write(Base64.decode(image,Base64.DEFAULT));}
            Uri uri=FileProvider.getUriForFile(this,getPackageName()+".shared",file);
            i.setType("image/png");i.putExtra(Intent.EXTRA_STREAM,uri);i.setClipData(ClipData.newRawUri("읽을지도",uri));i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        }else i.setType("text/plain");
        i.putExtra(Intent.EXTRA_TEXT,p.optString("text"));i.putExtra(Intent.EXTRA_SUBJECT,p.optString("title","읽을지도"));
        startActivity(Intent.createChooser(i,"카카오톡·SNS로 공유"));
    }
    private void chooseImage(boolean camera)throws Exception{
        if(camera){File f=sharedFile("capture.jpg");captureUri=FileProvider.getUriForFile(this,getPackageName()+".shared",f);Intent i=new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT,captureUri);
            i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION|Intent.FLAG_GRANT_READ_URI_PERMISSION);i.setClipData(ClipData.newRawUri("사진",captureUri));startActivityForResult(i,PHOTO);
        }else{Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*");startActivityForResult(i,GALLERY);}
    }
    public class Bridge {
        @JavascriptInterface public void contentReady() {
            runOnUiThread(() -> {
                if (splash == null || isFinishing() || isDestroyed()) return;
                web.postVisualStateCallback(0, new WebView.VisualStateCallback() {
                    @Override public void onComplete(long requestId) { revealWebContent(); }
                });
            });
        }
        @JavascriptInterface public String startRoute(){String r=launchRoute;launchRoute="home";return r;}
        @JavascriptInterface public String storedServer(){return prefs.getString("server","");}
        @JavascriptInterface public void run(String id,String action,String payload){
            JSONObject p;try{p=new JSONObject(payload);}catch(Exception e){reply(id,null,"잘못된 요청이에요.");return;}
            if(Arrays.asList("releases","search","detail","coverImage","api").contains(action)){workers.execute(()->network(id,action,p));return;}
            runOnUiThread(()->{try{
                switch(action){
                    case "share":systemShare(p);break;
                    case "open":{Uri u=Uri.parse(p.getString("url"));if(!"https".equals(u.getScheme()))throw new IOException("웹 주소를 확인해 주세요.");startActivity(new Intent(Intent.ACTION_VIEW,u));break;}
                    case "server":{String address=p.optString("url").trim().replaceAll("/+$","");if(!address.isEmpty()){URL u=new URL(address);if(!"https".equals(u.getProtocol())||u.getHost().isEmpty()||u.getUserInfo()!=null||u.getQuery()!=null||u.getRef()!=null)throw new IOException("HTTPS 서버 주소를 입력해 주세요.");}prefs.edit().putString("server",address).apply();break;}
                    case "voice": case "photo": case "export":{
                        if(!pending.isEmpty())throw new IOException("열려 있는 작업을 먼저 마쳐 주세요.");pending=id;
                        if(action.equals("voice")){Intent i=new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM).putExtra(RecognizerIntent.EXTRA_LANGUAGE,"ko-KR");startActivityForResult(i,SPEECH);}
                        else if(action.equals("photo")){photoMode=p.optString("mode","text");chooseImage(p.optBoolean("camera"));}
                        else{exportBytes=Base64.decode(p.getString("data"),Base64.DEFAULT);Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(p.optString("mime","application/octet-stream")).putExtra(Intent.EXTRA_TITLE,p.getString("name"));startActivityForResult(i,EXPORT);}
                        return;}
                    case "print":{PrintManager m=(PrintManager)getSystemService(PRINT_SERVICE);m.print("읽을지도 독서 기록",web.createPrintDocumentAdapter("읽을지도 독서 기록"),null);break;}
                    case "widget":prefs.edit().putString("widgetTitle",p.optString("title")).putString("widgetProgress",p.optString("progress")).apply();ShelfWidget.refresh(MainActivity.this);break;
                    case "schedule":prefs.edit().putString("notices",p.toString()).apply();Notices.schedule(MainActivity.this);ReleaseJob.schedule(MainActivity.this);break;
                    case "notifyPermission":if(Build.VERSION.SDK_INT>=33&&checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED)requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},120);break;
                    default:throw new IOException("지원하지 않는 동작이에요.");
                }reply(id,true,null);
            }catch(Exception e){if(pending.equals(id))pending="";reply(id,null,e instanceof ActivityNotFoundException?"이 기기에서 이 작업을 열 수 없어요.":e.getMessage());}});
        }
    }
    private void network(String id,String action,JSONObject p){
        try{Object value;
            switch(action){
                case "releases":value=Catalog.releases();break;
                case "search":
                    value=p.has("page") ? BookSearch.page(p.getString("q"),p.getInt("page"),p.optString("provider"))
                            : BookSearch.find(p.getString("q"));
                    break;
                case "detail":value=Catalog.details(p.getString("url"));break;
                case "coverImage":value=Catalog.coverImage(p.getString("url"));break;
                default:String base=prefs.getString("server",""), path=p.getString("path");
                    if(base.isEmpty()||!path.matches("/api/[a-z0-9_/-]+"))throw new IOException("친구 기능을 쓰려면 내 서재에서 서버를 연결해 주세요.");
                    boolean post=p.has("data");value=new JSONTokener(Catalog.fetch(base+path,post?"POST":"GET",post?p.getJSONObject("data").toString():null,p.optString("token"))).nextValue();break;
            }reply(id,value,null);
        }catch(Exception e){String msg=e.getMessage();if(e instanceof java.net.UnknownHostException||e instanceof java.net.SocketTimeoutException)msg="네트워크에 연결한 뒤 다시 시도해 주세요.";reply(id,null,msg);}
    }
    @Override protected void onActivityResult(int req,int result,Intent data){super.onActivityResult(req,result,data);if(req<PHOTO||req>EXPORT)return;
        String id=pending;pending="";if(result!=RESULT_OK){reply(id,null,"취소했어요.");return;}
        if(req==SPEECH){ArrayList<String> words=data==null?null:data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);reply(id,words==null||words.isEmpty()?"":words.get(0),null);return;}
        Uri uri=req==PHOTO?captureUri:data==null?null:data.getData();if(uri==null){reply(id,null,"파일을 열 수 없어요.");return;}
        if(req==EXPORT){byte[] bytes=exportBytes;exportBytes=null;workers.execute(()->{try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){out.write(bytes);reply(id,true,null);}catch(Exception e){reply(id,null,"저장하지 못했어요.");}});return;}
        String mode=photoMode;
        workers.execute(()->{try{
            if("isbn".equals(mode)){
                BitmapFactory.Options opt=new BitmapFactory.Options();opt.inJustDecodeBounds=true;try(InputStream in=getContentResolver().openInputStream(uri)){BitmapFactory.decodeStream(in,null,opt);}
                opt.inJustDecodeBounds=false;opt.inSampleSize=1;while(Math.max(opt.outWidth,opt.outHeight)/opt.inSampleSize>2700)opt.inSampleSize*=2;
                Bitmap b;try(InputStream in=getContentResolver().openInputStream(uri)){b=BitmapFactory.decodeStream(in,null,opt);}if(b!=null){int w=b.getWidth(),h=b.getHeight();int[] pixels=new int[w*h];b.getPixels(pixels,0,w,0,0,w,h);b.recycle();
                    LuminanceSource src=new RGBLuminanceSource(w,h,pixels);
                    Map<DecodeHintType,Object> hints=new EnumMap<>(DecodeHintType.class);hints.put(DecodeHintType.TRY_HARDER,true);hints.put(DecodeHintType.POSSIBLE_FORMATS,Collections.singletonList(BarcodeFormat.EAN_13));
                    for(int rot=0;rot<2;rot++){try{String code=new MultiFormatReader().decode(new BinaryBitmap(new HybridBinarizer(src)),hints).getText();if(code.matches("97[89][0-9]{10}")){reply(id,code,null);return;}}catch(ReaderException ignored){}if(rot==0){int[] rotated=new int[pixels.length];for(int y=0;y<h;y++)for(int x=0;x<w;x++)rotated[x*h+(h-1-y)]=pixels[y*w+x];src=new RGBLuminanceSource(h,w,rotated);}}
                }
            }
            InputImage img=InputImage.fromFilePath(this,uri);
            TextRecognizer reader=TextRecognition.getClient(new KoreanTextRecognizerOptions.Builder().build());
            reader.process(img).addOnSuccessListener(t->{String str=t.getText();if("isbn".equals(mode)){String n=Catalog.part(str.replaceAll("[\\s-]",""),"(97[89][0-9]{10})");reply(id,n,n.isEmpty()?"ISBN 바코드와 숫자가 보이게 다시 촬영해 주세요.":null);}else reply(id,str,str.trim().isEmpty()?"사진에서 문장을 찾지 못했어요.":null);}).addOnFailureListener(e->reply(id,null,"사진을 읽지 못했어요.")).addOnCompleteListener(t->reader.close());
        }catch(Exception e){reply(id,null,"사진을 읽지 못했어요.");}});
    }
    @Override protected void onResume() {
        super.onResume();
        activityResumed = true;
        if (footerBanner != null) footerBanner.setForegroundActive(splash == null);
    }
    @Override protected void onPause() {
        activityResumed = false;
        if (footerBanner != null) footerBanner.setForegroundActive(false);
        super.onPause();
    }
    @Override protected void onDestroy() {
        if (footerBanner != null) footerBanner.destroy();
        workers.shutdownNow();
        super.onDestroy();
    }
}
