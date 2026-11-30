package kr.readmap.app;
import android.app.job.*;
import android.content.*;
import org.json.*;
import java.time.*;
import java.util.*;

public class ReleaseJob extends JobService {
    static void schedule(Context c){
        JobScheduler j=(JobScheduler)c.getSystemService(JOB_SCHEDULER_SERVICE);
        if(j.getPendingJob(2348)==null)j.schedule(new JobInfo.Builder(2348,new ComponentName(c,ReleaseJob.class)).setPeriodic(6*60*60*1000L).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true).build());
    }
    private volatile boolean cancelled;
    static boolean matches(JSONArray terms,String value){if(terms!=null)for(int i=0;i<terms.length();i++){String s=terms.optString(i).trim();if(!s.isEmpty()&&value.toLowerCase(Locale.ROOT).contains(s.toLowerCase(Locale.ROOT)))return true;}return false;}
    @Override public boolean onStartJob(JobParameters params){cancelled=false;new Thread(()->{
        boolean retry=false;
        try{
            JSONObject p=Notices.config(this);JSONArray authors=p.optJSONArray("authors"),genres=p.optJSONArray("genres"),series=p.optJSONArray("series"),wants=p.optJSONArray("wants");
            if((authors!=null&&authors.length()>0)||(series!=null&&series.length()>0)||(genres!=null&&genres.length()>0)||(wants!=null&&wants.length()>0)){
                SharedPreferences prefs=getSharedPreferences("readmap",0);Set<String> seen=new HashSet<>(prefs.getStringSet("noticeSeen",Collections.emptySet()));
                LocalDate today=LocalDate.now(ZoneId.of("Asia/Seoul"));List<String> hits=new ArrayList<>();Set<String> weekly=new HashSet<>(prefs.getStringSet("weeklyTitles",Collections.emptySet()));
                if(wants!=null)for(int i=0;i<wants.length();i++){JSONObject w=wants.getJSONObject(i);String key="due:"+w.optString("id");try{LocalDate d=LocalDate.parse(w.optString("release"));if(!d.isAfter(today)&&!d.isBefore(today.minusDays(2))&&seen.add(key))hits.add(w.optString("title"));}catch(Exception ignored){}}
                JSONArray latest=Catalog.releases();
                boolean initial=!prefs.contains("noticeSeen");
                for(int i=0;i<latest.length();i++){JSONObject b=latest.getJSONObject(i);String k=b.optString("id");if(!seen.add(k))continue;
                    if(initial)continue;
                    if(matches(authors,b.optString("author"))||matches(series,b.optString("title")))hits.add(b.optString("title"));
                    if(matches(genres,b.optString("genre")))weekly.add(b.optString("title"));}
                if(!cancelled){
                    if(!hits.isEmpty())Notices.notify(this,104,"기다리던 책 소식",String.join(" · ",hits.subList(0,Math.min(hits.size(),4))),"releases");
                    long epoch=today.toEpochDay(),last=prefs.getLong("lastDigest",epoch);SharedPreferences.Editor edit=prefs.edit();
                    if(epoch-last>=7){if(!weekly.isEmpty())Notices.notify(this,105,"이번 주 관심 장르 신간",weekly.size()+"권이 도착했어요.","releases");weekly.clear();last=epoch;}
                    edit.putStringSet("noticeSeen",seen).putStringSet("weeklyTitles",weekly).putLong("lastDigest",last).apply();
                }
            }
        }catch(Exception e){retry=true;}if(!cancelled)jobFinished(params,retry);
    },"release-check").start();return true;}
    @Override public boolean onStopJob(JobParameters p){cancelled=true;return true;}
}
