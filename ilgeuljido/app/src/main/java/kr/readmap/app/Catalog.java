package kr.readmap.app;

import android.text.Html;
import android.util.Xml;
import org.json.*;
import org.xmlpull.v1.XmlPullParser;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.regex.*;

final class Catalog {
    static String fetch(String uri, String method, String body, String token) throws Exception {
        return request(uri, method, body, token, false);
    }

    static String searchPage(String uri) throws Exception {
        return request(uri, "GET", null, "", true);
    }

    private static String request(String uri, String method, String body, String token,
                                  boolean catalogLookup) throws Exception {
        URL url = new URL(uri);
        if (!"https".equals(url.getProtocol())) throw new IOException("HTTPS 주소가 필요해요.");
        for (int redirects = 0; redirects < 3; redirects++) {
            HttpURLConnection c = (HttpURLConnection) url.openConnection();
            try {
                c.setConnectTimeout(catalogLookup ? 5000 : 9000);
                c.setReadTimeout(catalogLookup ? 8500 : 15000);
                c.setInstanceFollowRedirects(false);
                c.setRequestMethod(method);
                c.setRequestProperty("User-Agent", "Ilgeuljido/1.0 (Android book reader)");
                if (!token.isEmpty()) c.setRequestProperty("Authorization", "Bearer " + token);
                if (body != null) {
                    c.setDoOutput(true);
                    c.setRequestProperty("Content-Type", "application/json; charset=utf-8");
                    try (OutputStream out = c.getOutputStream()) {
                        out.write(body.getBytes(StandardCharsets.UTF_8));
                    }
                }
                int status = c.getResponseCode();
                if (catalogLookup && status >= 300 && status < 400 && c.getHeaderField("Location") != null) {
                    URL next = new URL(url, c.getHeaderField("Location"));
                    if (!"https".equals(next.getProtocol()) || !url.getHost().equalsIgnoreCase(next.getHost())
                            || next.getUserInfo() != null || next.getPort() != url.getPort()) {
                        throw new IOException("서점 검색 주소가 바뀌었어요.");
                    }
                    url = next;
                    continue;
                }
                if (status < 200 || status >= 300) {
                    String msg = "서비스 응답 " + status;
                    if (c.getErrorStream() != null) {
                        try { msg = new JSONObject(read(c.getErrorStream(), 65536)).optString("error", msg); }
                        catch (Exception ignored) {}
                    }
                    throw new IOException(msg);
                }
                return read(c.getInputStream(), 6500000);
            } finally { c.disconnect(); }
        }
        throw new IOException("서점 검색 주소를 확인할 수 없어요.");
    }
    static String read(InputStream input,int cap)throws IOException{
        try(InputStream in=input;ByteArrayOutputStream out=new ByteArrayOutputStream()){
            byte[] buffer=new byte[8192];int n;
            while((n=in.read(buffer))>=0){if(out.size()+n>cap)throw new IOException("자료가 너무 커요.");out.write(buffer,0,n);}
            return out.toString("UTF-8");
        }
    }
    static String part(String input,String regex){Matcher m=Pattern.compile(regex,Pattern.CASE_INSENSITIVE|Pattern.DOTALL).matcher(input);return m.find()?m.group(1):"";}
    static String clean(String html){return Html.fromHtml(html.replaceAll("(?i)<img[^>]*>",""),Html.FROM_HTML_MODE_LEGACY).toString().replaceAll("\\s+"," ").trim();}
    static String enc(String s)throws Exception{return URLEncoder.encode(s,"UTF-8");}
    static JSONArray releases()throws Exception{
        String xml=fetch("https://www.aladin.co.kr/rss/new_all/book","GET",null,"");
        XmlPullParser p=Xml.newPullParser();p.setInput(new StringReader(xml));
        ArrayList<JSONObject> books=new ArrayList<>();HashMap<String,String> fields=null;
        for(int ev=p.getEventType();ev!=XmlPullParser.END_DOCUMENT;ev=p.next()){
            if(ev==XmlPullParser.START_TAG && "item".equals(p.getName()))fields=new HashMap<>();
            else if(ev==XmlPullParser.START_TAG&&fields!=null){String tag=p.getName();if(Arrays.asList("title","description","category","guid","pubDate").contains(tag))fields.put(tag,p.nextText());}
            else if(ev==XmlPullParser.END_TAG&&"item".equals(p.getName())&&fields!=null){try{books.add(fromRss(fields));}catch(Exception ignored){} fields=null;}
        }
        if(books.isEmpty())throw new IOException("새 책 목록을 읽을 수 없어요.");
        return new JSONArray(books);
    }
    static JSONObject fromRss(Map<String,String> f)throws Exception{
        String raw=f.getOrDefault("description",""), link=f.getOrDefault("guid","").replace("http:","https:");
        String title=clean(part(raw,"<h2[^>]*>.*?<a[^>]*>(.*?)</a>")),meta=clean(part(raw,"</h2>(.*?)ISBN")),isbn=part(raw,"class=['\"]isbn13['\"][^>]*>([0-9Xx-]+)");
        String[] bits=meta.split("\\s*/\\s*");String[] titleBits=f.getOrDefault("title","").split("/");
        if(title.isEmpty())title=titleBits[0];String author=bits.length>0?bits[0]:"";
        String year=part(meta,"([0-9]{4})년"),month=part(meta,"([0-9]{1,2})월"),release="";
        if(!year.isEmpty()&&!month.isEmpty())release=String.format(Locale.US,"%s-%02d",year,Integer.parseInt(month));
        String[] category=f.getOrDefault("category","").split(">");
        String desc=clean(part(raw,"img/book/intro_t.gif.*?>(.*?)</td>"));if(desc.length()>105)desc=desc.substring(0,105)+"…";
        String listed="";try{java.util.Date date=new SimpleDateFormat("EEE, dd MMM yyyy HH:mm:ss Z",Locale.US).parse(f.get("pubDate"));SimpleDateFormat fmt=new SimpleDateFormat("yyyy-MM-dd",Locale.US);fmt.setTimeZone(TimeZone.getTimeZone("Asia/Seoul"));listed=fmt.format(date);}catch(Exception ignored){}
        String id=isbn.isEmpty()?"aladin-"+part(link,"itemid=([0-9]+)"):"isbn-"+isbn;
        return new JSONObject().put("id",id).put("isbn",isbn).put("title",title).put("author",author).put("publisher",bits.length>1?bits[1]:"").put("genre",category.length>1?category[1]:"도서").put("cover",part(raw,"<img[^>]+src=['\"]([^'\"]+)").replace("http:","https:")).put("source",link).put("summary",desc).put("listed",listed).put("release",release).put("provider","알라딘");
    }
    static JSONObject details(String url)throws Exception{
        if(!url.matches("https://www\\.aladin\\.co\\.kr/shop/wproduct\\.aspx\\?itemID=[0-9]+")&&!url.toLowerCase(Locale.ROOT).matches("https://www\\.aladin\\.co\\.kr/shop/wproduct\\.aspx\\?itemid=[0-9]+"))return new JSONObject();
        String html=fetch(url,"GET",null,"");
        String date=part(html,"(?:books:release_date[\"']\\s+content=[\"']|datePublished[\"'\\s:]+)([0-9]{4}-[0-9]{2}-[0-9]{2})");
        if(date.isEmpty())date=part(html,"(?:<li[^>]*>|class=[\"']Ere_sub2_title[\"'][^>]*>)\\s*([0-9]{4}-[0-9]{2}-[0-9]{2})\\s*<");
        String pages=part(html,"<li[^>]*>\\s*([0-9,]+)쪽\\s*</li>").replace(",","");
        return new JSONObject().put("release",date).put("pages",pages.isEmpty()?0:Integer.parseInt(pages));
    }
    static String coverImage(String input)throws Exception{
        URL url=new URL(input);
        for(int retry=0;retry<4;retry++){
            String host=url.getHost().toLowerCase(Locale.ROOT);
            if(!"https".equals(url.getProtocol())||!(host.equals("image.aladin.co.kr")||host.equals("covers.openlibrary.org")||host.equals("contents.kyobobook.co.kr")||host.equals("archive.org")||host.endsWith(".archive.org")||host.equals("covers.openlibrary.org.s3.amazonaws.com")))throw new IOException("표지 주소를 확인할 수 없어요.");
            HttpURLConnection c=(HttpURLConnection)url.openConnection();
            c.setInstanceFollowRedirects(false);c.setConnectTimeout(8000);c.setReadTimeout(10000);
            try{int code=c.getResponseCode();if(code>=300&&code<400){url=new URL(url,c.getHeaderField("Location"));continue;}
                if(code!=200)throw new IOException("표지를 열 수 없어요.");
                ByteArrayOutputStream bytes=new ByteArrayOutputStream();
                try(InputStream in=c.getInputStream()){byte[] b=new byte[8192];int n;while((n=in.read(b))!=-1){if(bytes.size()+n>2500000)throw new IOException("표지가 너무 커요.");bytes.write(b,0,n);}}
                byte[] blob=bytes.toByteArray();android.graphics.BitmapFactory.Options opt=new android.graphics.BitmapFactory.Options();opt.inJustDecodeBounds=true;
                android.graphics.BitmapFactory.decodeByteArray(blob,0,blob.length,opt);opt.inSampleSize=1;while(Math.max(opt.outWidth,opt.outHeight)/opt.inSampleSize>1024)opt.inSampleSize*=2;opt.inJustDecodeBounds=false;
                android.graphics.Bitmap bm=android.graphics.BitmapFactory.decodeByteArray(blob,0,blob.length,opt);if(bm==null)throw new IOException("표지 자료가 없어요.");
                bytes.reset();bm.compress(android.graphics.Bitmap.CompressFormat.JPEG,90,bytes);bm.recycle();
                return android.util.Base64.encodeToString(bytes.toByteArray(),android.util.Base64.NO_WRAP);
            }finally{c.disconnect();}
        }throw new IOException("표지를 열 수 없어요.");
    }
}
