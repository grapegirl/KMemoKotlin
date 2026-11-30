package kr.readmap.app;
import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.os.Build;
import org.json.*;
import java.util.*;
import java.time.*;

public class Notices extends BroadcastReceiver {
    private static final String FIRE="kr.readmap.app.REMINDER";
    static JSONObject config(Context c){try{return new JSONObject(c.getSharedPreferences("readmap",0).getString("notices","{}"));}catch(Exception e){return new JSONObject();}}
    static void schedule(Context c){
        JSONObject p=config(c);AlarmManager am=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent pi=PendingIntent.getBroadcast(c,55,new Intent(c,Notices.class).setAction(FIRE),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
        am.cancel(pi);JSONArray days=p.optJSONArray("days");if(days==null||days.length()==0||!p.optBoolean("remind"))return;
        java.time.ZonedDateTime now=java.time.ZonedDateTime.now();String[] time=p.optString("time","20:00").split(":");
        try{for(int n=0;n<=7;n++){java.time.ZonedDateTime d=now.plusDays(n).withHour(Integer.parseInt(time[0])).withMinute(Integer.parseInt(time[1])).withSecond(0).withNano(0);
            for(int k=0;k<days.length();k++)if(days.optInt(k,-1)==d.getDayOfWeek().getValue()%7&&d.isAfter(now)){am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,d.toInstant().toEpochMilli(),pi);return;}}}catch(RuntimeException ignored){}
    }
    static void notify(Context c,int id,String title,String body,String route){
        if(Build.VERSION.SDK_INT>=33&&c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED)return;
        NotificationManager nm=(NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE);nm.createNotificationChannel(new NotificationChannel("books","독서와 신간",NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent pi=PendingIntent.getActivity(c,id,new Intent(c,MainActivity.class).putExtra("route",route),PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
        nm.notify(id,new Notification.Builder(c,"books").setSmallIcon(R.drawable.app_icon).setContentTitle(title).setContentText(body).setStyle(new Notification.BigTextStyle().bigText(body)).setContentIntent(pi).setAutoCancel(true).build());
    }
    @Override public void onReceive(Context c,Intent i){if(FIRE.equals(i.getAction()))notify(c,102,"읽을지도 · 독서 시간","읽던 책에서 한 쪽 더 읽어볼까요?","shelf");schedule(c);ReleaseJob.schedule(c);}
}
