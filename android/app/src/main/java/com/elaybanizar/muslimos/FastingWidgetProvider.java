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

public class FastingWidgetProvider extends AppWidgetProvider {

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
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_fasting_hijri);

        IslamicCalendar hijri = new IslamicCalendar();
        hijri.setCalculationType(IslamicCalendar.CalculationType.ISLAMIC_UMALQURA);
        int hDay = hijri.get(Calendar.DAY_OF_MONTH);
        int hMonthIndex = Math.max(0, Math.min(11, hijri.get(Calendar.MONTH)));
        int hYear = hijri.get(Calendar.YEAR);
        int dayOfWeek = hijri.get(Calendar.DAY_OF_WEEK);

        String hijriMain = hDay + " " + HIJRI_MONTHS_AR[hMonthIndex] + " " + hYear + " هـ";
        SimpleDateFormat gregFormat = new SimpleDateFormat("EEEE، d MMMM yyyy م", Locale.forLanguageTag("ar"));
        String gregSub = gregFormat.format(new Date());

        String badgeText = "صيام التطوع";
        String promptText;

        boolean isMonday = dayOfWeek == Calendar.MONDAY;
        boolean isThursday = dayOfWeek == Calendar.THURSDAY;
        boolean isWhiteDay = (hDay >= 13 && hDay <= 15);

        if (hMonthIndex == 8) {
            badgeText = "شهر رمضان";
            promptText = "صيام الفريضة المبارك — تقبل الله طاعتكم";
        } else if (isWhiteDay) {
            badgeText = "الأيام البيض";
            promptText = "اليوم من الأيام البيض (" + hDay + " " + HIJRI_MONTHS_AR[hMonthIndex] + ") — يُستحب صيامه";
        } else if (isMonday || isThursday) {
            badgeText = isMonday ? "صيام الإثنين" : "صيام الخميس";
            promptText = "تُعرض الأعمال اليوم — استعد للسحور والنية";
        } else {
            int daysToMon = (Calendar.MONDAY - dayOfWeek + 7) % 7;
            if (daysToMon == 0) daysToMon = 7;
            int daysToThu = (Calendar.THURSDAY - dayOfWeek + 7) % 7;
            if (daysToThu == 0) daysToThu = 7;
            int minDays = Math.min(daysToMon, daysToThu);
            String nextDayName = (daysToMon <= daysToThu) ? "الإثنين" : "الخميس";
            badgeText = "تنبيه قادم";
            promptText = "متبقي " + minDays + " يوم على صيام " + nextDayName + " القادم";
        }

        views.setTextViewText(R.id.widget_fasting_hijri_main, hijriMain);
        views.setTextViewText(R.id.widget_fasting_gregorian_sub, gregSub);
        views.setTextViewText(R.id.widget_fasting_status_badge, badgeText);
        views.setTextViewText(R.id.widget_fasting_next_prompt, promptText);

        Intent intent = new Intent(context, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            context,
            102,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_fasting_root, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }
}
