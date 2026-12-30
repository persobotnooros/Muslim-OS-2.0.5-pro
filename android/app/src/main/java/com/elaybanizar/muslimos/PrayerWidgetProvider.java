package com.elaybanizar.muslimos;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.icu.util.Calendar;
import android.icu.util.IslamicCalendar;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

public class PrayerWidgetProvider extends AppWidgetProvider {

    private static final String[] HIJRI_MONTHS_AR = {
        "محرم", "صفر", "ربيع الأول", "ربيع الآخر",
        "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان",
        "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
    };

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_prayer_times);

        IslamicCalendar hijri = new IslamicCalendar();
        hijri.setCalculationType(IslamicCalendar.CalculationType.ISLAMIC_UMALQURA);
        int hDay = hijri.get(Calendar.DAY_OF_MONTH);
        int hMonthIndex = Math.max(0, Math.min(11, hijri.get(Calendar.MONTH)));
        int hYear = hijri.get(Calendar.YEAR);

        SimpleDateFormat gregFormat = new SimpleDateFormat("dd MMM yyyy", Locale.forLanguageTag("ar"));
        String hijriLabel = hDay + " " + HIJRI_MONTHS_AR[hMonthIndex] + " " + hYear + " هـ • " + gregFormat.format(new Date());
        views.setTextViewText(R.id.widget_prayer_hijri_date, hijriLabel);

        Intent intent = new Intent(context, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            context,
            101,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_prayer_root, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }
}
