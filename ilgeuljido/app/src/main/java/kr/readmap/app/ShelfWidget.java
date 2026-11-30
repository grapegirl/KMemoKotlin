package kr.readmap.app;
import android.app.*;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
public class ShelfWidget extends AppWidgetProvider {
    static void refresh(Context c){
        AppWidgetManager m=AppWidgetManager.getInstance(c);
        new ShelfWidget().onUpdate(c,m,m.getAppWidgetIds(new ComponentName(c,ShelfWidget.class)));
    }
    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids){
        android.content.SharedPreferences p=c.getSharedPreferences("readmap",0);
        for(int id:ids){RemoteViews v=new RemoteViews(c.getPackageName(),R.layout.shelf_widget);
            v.setTextViewText(R.id.bookTitle,p.getString("widgetTitle","읽는 책 고르기"));v.setTextViewText(R.id.progressText,p.getString("widgetProgress","내 서재 열기"));
            Intent i=new Intent(c,MainActivity.class).putExtra("route","shelf");
            v.setOnClickPendingIntent(R.id.widget,PendingIntent.getActivity(c,23,i,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE));m.updateAppWidget(id,v);}
    }
}
