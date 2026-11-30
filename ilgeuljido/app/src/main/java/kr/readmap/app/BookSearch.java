package kr.readmap.app;

import org.json.JSONArray;
import org.json.JSONObject;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;

import java.io.IOException;
import java.text.Normalizer;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

final class BookSearch {
    private static final String KYOBO = "https://search.kyobobook.co.kr/search?keyword=";
    private static final String ALADIN = "https://www.aladin.co.kr/m/msearch.aspx?SearchTarget=Book&SearchWord=";
    private static final Pattern MONTH = Pattern.compile("(\\d{4})년\\s*(\\d{1,2})월");
    private static final Pattern ITEM_ID = Pattern.compile("(?i)[?&]itemid=(\\d+)");
    private static final int LIMIT = 35;

    static JSONArray find(String input) throws Exception {
        return page(input, 1, "").getJSONArray("books");
    }

    static JSONObject page(String input, int page, String provider) throws Exception {
        String query = Normalizer.normalize(input, Normalizer.Form.NFKC).trim();
        if (query.isEmpty()) return result("", new JSONArray(), false);
        if (query.length() > 220) throw new IOException("검색어는 220자까지 입력할 수 있어요.");
        if (page < 1 || page > 1000) throw new IOException("검색 페이지를 확인해 주세요.");
        String isbn = isbn13(query);
        String encoded = Catalog.enc(isbn.isEmpty() ? query : isbn);
        if (page > 1) {
            if (!isbn.isEmpty()) return result(provider, new JSONArray(), false);
            if (provider.equals("Open Library")) return openLibrary(query, isbn, page);
            if (!provider.equals("교보문고") && !provider.equals("알라딘")) throw new IOException("서점 정보를 확인해 주세요.");
            return domestic(provider, encoded, isbn, page);
        }

        boolean domesticAnswered = false;
        for (String store : new String[]{"교보문고","알라딘"}) {
            try {
                JSONObject response = domestic(store, encoded, isbn, 1);
                if (response.getJSONArray("books").length() > 0) return response;
                domesticAnswered = true;
            } catch (IOException ignored) { /* Keep the other catalogues available. */ }
        }
        JSONObject international = openLibrary(query, isbn, 1);
        if (domesticAnswered || international.getJSONArray("books").length() > 0) return international;
        throw new IOException("국내 서점 검색에 연결하지 못했어요.");
    }

    private static JSONObject result(String provider, JSONArray books, boolean more) throws Exception {
        return new JSONObject().put("provider",provider).put("books",books).put("more",more);
    }

    private static JSONObject domestic(String store, String encoded, String isbn, int page) throws Exception {
        boolean kyobo = store.equals("교보문고");
        if (!kyobo && !isbn.isEmpty()) return result(store, aladinEdition(isbn), false);
        String uri = (kyobo ? KYOBO : ALADIN) + encoded + (page == 1 ? "" : "&page=" + page);
        return domesticPage(store, Catalog.searchPage(uri), isbn, page);
    }

    static JSONObject domesticPage(String store, String html, String isbn, int page) throws Exception {
        Document doc = Jsoup.parse(html);
        boolean kyobo = store.equals("교보문고");
        JSONArray books = kyobo ? fromKyobo(doc,isbn) : fromAladin(doc,isbn);
        String text = doc.select(kyobo ? "#search_result_count_text, #result_count, #filterPopupSearchResultCount"
                : ".s_after_search2 strong").text();
        Matcher m = Pattern.compile("([0-9][0-9,]*)").matcher(text);
        int perPage = kyobo ? 20 : 25;
        boolean more = m.find() ? Long.parseLong(m.group(1).replace(",","")) > (long)page * perPage
                : doc.select(kyobo ? "li.prod_item" : "div.browse_list_box").size() >= perPage;
        return result(store,books,isbn.isEmpty() && more && page < 1000);
    }

    static String isbn13(String raw) {
        String value = Normalizer.normalize(raw, Normalizer.Form.NFKC).toUpperCase(Locale.ROOT)
                .replaceFirst("^\\s*ISBN(?:[- ]?1[03])?\\s*[:：]?\\s*", "")
                .replaceAll("[\\s\\p{Z}\\p{Pd}]", "");
        if (value.matches("[0-9]{9}[0-9X]")) {
            int checksum = 0;
            for (int i = 0; i < 10; i++)
                checksum += (10 - i) * (value.charAt(i) == 'X' ? 10 : value.charAt(i) - '0');
            if (checksum % 11 != 0) return "";
            value = "978" + value.substring(0, 9);
            return value + isbnCheckDigit(value);
        }
        if (!value.matches("97[89][0-9]{10}")) return "";
        return isbnCheckDigit(value) == value.charAt(12) - '0' ? value : "";
    }

    private static int isbnCheckDigit(String firstTwelve) {
        int sum = 0;
        for (int i = 0; i < 12; i++) sum += (firstTwelve.charAt(i) - '0') * (i % 2 == 0 ? 1 : 3);
        return (10 - sum % 10) % 10;
    }

    private static JSONArray fromKyobo(Document doc, String wantedIsbn) throws Exception {
        Elements cards = doc.select("li.prod_item");
        if (cards.isEmpty() && doc.select(".no_data_desc").isEmpty())
            throw new IOException("교보문고 검색 화면을 읽을 수 없어요.");
        JSONArray result = new JSONArray();
        Set<String> seen = new HashSet<>();
        for (Element card : cards) {
            Element product = card.selectFirst("input[data-name][data-bid][data-pid]");
            if (product == null) continue;
            String format = product.attr("data-code");
            if (!format.equals("KOR") && !format.equals("ENG") && !format.equals("JAP")) continue;
            String id = product.attr("data-pid"), isbn = isbn13(product.attr("data-bid"));
            String title = product.attr("data-name").trim();
            if (title.isEmpty() || !id.matches("S[0-9]+") || isbn.isEmpty()
                    || (!wantedIsbn.isEmpty() && !wantedIsbn.equals(isbn)) || !seen.add(isbn)) continue;
            Element picture = card.selectFirst("img.prod_img_load[data-kbbfn-bid]");
            String cover = picture != null && isbn.equals(picture.attr("data-kbbfn-bid"))
                    && !"1".equals(picture.attr("data-kbbfn-adult"))
                    ? "https://contents.kyobobook.co.kr/sih/fit-in/200x0/pdt/" + isbn + ".jpg" : "";
            result.put(new JSONObject().put("id", "isbn-" + isbn).put("isbn", isbn).put("title", title)
                    .put("author", String.join(", ", card.select(".prod_author_group .author").eachText()))
                    .put("publisher", card.select(".prod_author_group .publish").text())
                    .put("cover", cover).put("genre", format.equals("KOR") ? "국내도서" : "외국도서")
                    .put("provider", "교보문고").put("source", "https://product.kyobobook.co.kr/detail/" + id));
            if (result.length() == LIMIT) break;
        }
        return result;
    }

    private static JSONArray fromAladin(Document doc, String wantedIsbn) throws Exception {
        Elements cards = doc.select("div.browse_list_box");
        if (cards.isEmpty() && doc.select(".m_ss_result_wrap").isEmpty())
            throw new IOException("알라딘 검색 화면을 읽을 수 없어요.");
        JSONArray result = new JSONArray();
        Set<String> seen = new HashSet<>();
        for (Element card : cards) {
            Element title = card.selectFirst(".b_list2 .b_book_t");
            Element link = card.selectFirst(".cover_area a[href]");
            if (link == null || title == null || title.text().isEmpty()) continue;
            Matcher number = ITEM_ID.matcher(link.attr("href"));
            if (!number.find()) continue;
            String productId = number.group(1);
            Element code = card.selectFirst("[isbn]");
            String isbn = code == null ? "" : isbn13(code.attr("isbn"));
            if (!wantedIsbn.isEmpty() && !wantedIsbn.equals(isbn)) continue;
            String key = isbn.isEmpty() ? "aladin-" + productId : "isbn-" + isbn;
            if (!seen.add(key)) continue;
            Element cover = card.selectFirst("img.front_cover");
            String image = cover == null ? "" : cover.attr("src").replaceFirst("^http:", "https:");
            if (!image.startsWith("https://image.aladin.co.kr/product/")) image = "";
            Matcher date = MONTH.matcher(card.select(".b_list2").text());
            String month = date.find() ? String.format(Locale.ROOT, "%s-%02d", date.group(1),
                    Integer.parseInt(date.group(2))) : "";
            result.put(new JSONObject().put("id", key).put("isbn", isbn).put("title", title.text())
                    .put("author", String.join(", ",card.select(".b_list2 a[href*=AuthorSearch]").eachText()))
                    .put("publisher", card.select(".b_list2 a[href*=PublisherSearch]").text())
                    .put("release", month).put("genre","국내도서").put("cover",image)
                    .put("provider","알라딘").put("source","https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=" + productId));
            if (result.length() == LIMIT) break;
        }
        return result;
    }

    private static JSONArray aladinEdition(String isbn) throws Exception {
        String source = "https://www.aladin.co.kr/shop/wproduct.aspx?ISBN=" + isbn;
        Document doc = Jsoup.parse(Catalog.searchPage(source));
        String found = doc.select("meta[property=books:isbn]").attr("content");
        String title = doc.select("meta[property=og:title]").attr("content");
        if (!isbn.equals(isbn13(found)) || title.isEmpty()) return new JSONArray();
        String[] parts = title.split("\\s+\\|\\s+", 2);
        String cover = doc.select("meta[property=og:image]").attr("content");
        Matcher item = ITEM_ID.matcher(doc.select("meta[property=og:url]").attr("content"));
        if (item.find()) source = "https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=" + item.group(1);
        return new JSONArray().put(new JSONObject().put("id", "isbn-" + isbn).put("isbn", isbn)
                .put("title", parts[0]).put("author", parts.length > 1 ? parts[1] : "")
                .put("cover", cover.startsWith("https://image.aladin.co.kr/product/") ? cover : "")
                .put("source", source).put("provider", "알라딘").put("genre", "국내도서"));
    }

    private static JSONObject openLibrary(String query,String isbn,int page) throws Exception {
        String url = "https://openlibrary.org/search.json?lang=ko&limit=24&fields=key,title,author_name,cover_i,first_publish_year,number_of_pages_median&q=";
        JSONObject response = new JSONObject(Catalog.searchPage(url + Catalog.enc(isbn.isEmpty()?query:"isbn:"+isbn) + "&page=" + page));
        JSONArray books = response.getJSONArray("docs"), result = new JSONArray();
        for (int i=0; i<books.length(); i++) {
            JSONObject row=books.getJSONObject(i);
            String key=row.optString("key"), title=row.optString("title");
            if (!key.matches("/works/OL[0-9]+W") || title.isEmpty()) continue;
            JSONArray authors=row.optJSONArray("author_name");
            String cover=row.optString("cover_i","");
            String image=cover.matches("[0-9]+") ? "https://covers.openlibrary.org/b/id/"+cover+"-M.jpg?default=false"
                    : isbn.isEmpty() ? "" : "https://covers.openlibrary.org/b/isbn/"+isbn+"-M.jpg?default=false";
            result.put(new JSONObject().put("id",isbn.isEmpty()?"ol-"+key.substring(key.lastIndexOf('/')+1):"isbn-"+isbn)
                    .put("isbn",isbn).put("title",title).put("author",authors==null?"":authors.optString(0))
                    .put("pages",row.optInt("number_of_pages_median")).put("source","https://openlibrary.org"+key)
                    .put("release",row.optString("first_publish_year")).put("cover",image)
                    .put("genre","도서").put("provider","Open Library"));
        }
        return result("Open Library",result,isbn.isEmpty() && response.optInt("numFound")>page*24 && page<1000);
    }
}
