package app.vercel.buddhist_era.twa;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import com.getcapacitor.JSObject;
import java.util.Calendar;
import org.json.JSONObject;

/**
 * මුල් තිරයේ widget:  0 = මාසික දින දර්ශනය   1 = බුද්ධ වර්ෂය (අතික්කන්ත / අවසිට්ඨ)   2 = දෙකම   3 = අරුණෝදය / මධ්‍යහ්නය වේලාවන්
 *  • දත්ත ඇප් එකෙන් (reminders.js → setWidgetData) — දින 370 ක බු.ව. අගයන් සහ පෝය දින; ඇප් එක විවෘත කරන සෑම විටම අලුත් වේ.
 *  • සෑම මධ්‍යම රාත්‍රියකම (WIDGET_TICK) අද දිනය අනුව නැවත අඳියි — ඇප් එක විවෘත කිරීම අවශ්‍ය නැත.
 *    Doze / බැටරි ඉතිරිකිරීම යටතේ ද ක්‍රියා කිරීමට RTC_WAKEUP + allowWhileIdle alarm එකක්;
 *    එය පමා වුවහොත් පැයකට වරක් (updatePeriodMillis) ද නැවත අඳියි — දවස මාරු වී ඇත්නම් එවිටම අලුත් වේ.
 *  • widget එක ඔබූ විට ඇප් එක විවෘත වේ; දින දර්ශනයේ ‹ › මගින් මාස මාරු වේ, මාතෘකාව ඔබූ විට වත්මන් මාසයට.
 *  • පෙනුම: auto (පද්ධතියේ අඳුරු තිරය අනුව) · light · dark (කළු-සුදු) · clear (විනිවිද, සුදු අකුරු) · clearDark (විනිවිද, අඳුරු අකුරු)
 */
final class WidgetCore {
    private WidgetCore() {}

    static final String PREFS = "be_widgets";
    static final String ACTION_NAV = "app.vercel.buddhist_era.twa.WIDGET_NAV";
    static final int NAV_DP = 30;              // ඉහළ ‹ මාසය › තීරුවේ උස (layout/widget_be.xml හි w_nav සමඟ සමාන විය යුතුය)

    private static String cacheSrc = null;
    private static JSONObject cacheObj = null;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

    static void save(Context c, String json, String style) {
        SharedPreferences.Editor e = prefs(c).edit();
        if (json != null && !json.isEmpty()) e.putString("data", json);
        if (style != null && !style.isEmpty()) e.putString("style", style);
        e.apply();
    }

    static synchronized JSONObject data(Context c) {
        String s = prefs(c).getString("data", null);
        if (s == null) return null;
        if (s.equals(cacheSrc)) return cacheObj;
        try { cacheObj = new JSONObject(s); } catch (Exception e) { cacheObj = null; }
        cacheSrc = s;
        return cacheObj;
    }

    static String style(Context c) { return prefs(c).getString("style", "auto"); }

    static boolean isNight(Context c) {
        return (c.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    static Class<?> providerOf(int kind) {
        return kind == 1 ? EraWidget.class : kind == 2 ? ComboWidget.class : kind == 3 ? DawnWidget.class : CalendarWidget.class;
    }

    static int[] ids(Context c, int kind) {
        try { return AppWidgetManager.getInstance(c).getAppWidgetIds(new ComponentName(c, providerOf(kind))); }
        catch (Exception e) { return new int[0]; }
    }

    static JSObject counts(Context c) {
        JSObject o = new JSObject();
        o.put("calendar", ids(c, 0).length);
        o.put("era", ids(c, 1).length);
        o.put("combo", ids(c, 2).length);
        o.put("dawn", ids(c, 3).length);
        return o;
    }

    static boolean pinSupported(Context c) {
        if (Build.VERSION.SDK_INT < 26) return false;
        AppWidgetManager m = c.getSystemService(AppWidgetManager.class);
        return m != null && m.isRequestPinAppWidgetSupported();
    }

    static boolean requestPin(Context c, String kind) {
        if (Build.VERSION.SDK_INT < 26 || !pinSupported(c)) return false;
        int k = "era".equals(kind) ? 1 : "combo".equals(kind) ? 2 : "dawn".equals(kind) ? 3 : 0;
        AppWidgetManager m = c.getSystemService(AppWidgetManager.class);
        try { return m.requestPinAppWidget(new ComponentName(c, providerOf(k)), null, null); }
        catch (Exception e) { return false; }
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int total = 0;
        for (int k = 0; k < 4; k++) {
            for (int id : ids(c, k)) { update(c, m, id, k); total++; }
        }
        scheduleMidnight(c, total > 0);
    }

    /* ---- දින දර්ශනයේ මාස මාරුව (widget එකකට වෙනම; දවස මාරු වූ විට වත්මන් මාසයට) ---- */
    static int offset(Context c, int id) { return prefs(c).getInt("off_" + id, 0); }

    static void nav(Context c, int id, int delta, int kind) {
        int off = delta == 0 ? 0 : Math.max(-24, Math.min(24, offset(c, id) + delta));
        prefs(c).edit().putInt("off_" + id, off).apply();
        update(c, AppWidgetManager.getInstance(c), id, kind);
    }

    static void clearOffsets(Context c) {
        SharedPreferences p = prefs(c);
        SharedPreferences.Editor e = p.edit();
        for (String k : p.getAll().keySet()) if (k.startsWith("off_")) e.remove(k);
        e.apply();
    }

    /** දවස මාරු වී ඇත්නම් (alarm, පැය පතා update, හෝ ඇප් එක — කුමකින් හෝ) සියලු දින දර්ශන වත්මන් මාසයට. */
    static synchronized void rollover(Context c) {
        Calendar t = Calendar.getInstance();
        int key = t.get(Calendar.YEAR) * 1000 + t.get(Calendar.DAY_OF_YEAR);
        if (prefs(c).getInt("day", -1) == key) return;
        clearOffsets(c);
        prefs(c).edit().putInt("day", key).apply();
    }

    static void forget(Context c, int[] ids) {
        SharedPreferences.Editor e = prefs(c).edit();
        for (int id : ids) e.remove("off_" + id);
        e.apply();
    }

    private static PendingIntent navPI(Context c, int id, int kind, int delta) {
        Intent i = new Intent(c, providerOf(kind)).setAction(ACTION_NAV).putExtra("id", id).putExtra("d", delta);
        return PendingIntent.getBroadcast(c, id * 4 + delta + 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void update(Context c, AppWidgetManager m, int id, int kind) {
        float den = c.getResources().getDisplayMetrics().density;
        Bundle o = m.getAppWidgetOptions(id);
        boolean land = c.getResources().getConfiguration().orientation == Configuration.ORIENTATION_LANDSCAPE;
        int wDp = o == null ? 0 : o.getInt(land ? AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH : AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0);
        int hDp = o == null ? 0 : o.getInt(land ? AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT : AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0);
        if (wDp < 40) wDp = 250;
        if (hDp < 30) hDp = kind == 1 ? 110 : kind == 2 ? 340 : kind == 3 ? 56 : 250;
        float scale = den;
        double px = (double) wDp * hDp * den * den;
        if (px > 1_000_000d) scale = (float) Math.sqrt(1_000_000d / ((double) wDp * hDp));

        rollover(c);
        JSONObject d = data(c);
        String st = style(c);
        boolean cal = kind == 0 || kind == 2;
        int off = cal ? offset(c, id) : 0;
        Calendar today = Calendar.getInstance();
        Bitmap day, night;
        if ("auto".equals(st)) {
            day = WidgetDraw.render(c, kind, wDp, hDp, scale, d, "light", off, today);
            night = WidgetDraw.render(c, kind, wDp, hDp, scale, d, "dark", off, today);
        } else {
            day = WidgetDraw.render(c, kind, wDp, hDp, scale, d, st, off, today);
            night = day;
        }
        RemoteViews rv = new RemoteViews(c.getPackageName(), R.layout.widget_be);
        rv.setImageViewBitmap(R.id.w_img, day);
        rv.setImageViewBitmap(R.id.w_img_n, night);
        PendingIntent open = ReminderCore.openApp(c, 100000 + id);
        rv.setOnClickPendingIntent(R.id.w_img, open);
        rv.setOnClickPendingIntent(R.id.w_img_n, open);
        if (!cal) {
            rv.setViewVisibility(R.id.w_nav, View.GONE);
        } else {
            rv.setViewVisibility(R.id.w_nav, View.VISIBLE);
            rv.setOnClickPendingIntent(R.id.w_prev, navPI(c, id, kind, -1));
            rv.setOnClickPendingIntent(R.id.w_title, navPI(c, id, kind, 0));
            rv.setOnClickPendingIntent(R.id.w_next, navPI(c, id, kind, 1));
        }
        try { m.updateAppWidget(id, rv); } catch (Exception e) { /* bitmap විශාල වැඩි නම් ආදිය */ }
    }

    /**
     * ඊළඟ මධ්‍යම රාත්‍රියෙන් පසු widget නැවත අඳියි.
     * පෙර: setWindow(RTC) — උපාංගය නිදා සිටින විට / Doze තුළ පැය ගණනක් පමා වූ නිසා දිනය ඇප් එක විවෘත කරන තුරු අලුත් නොවිණි.
     * දැන්: RTC_WAKEUP + setExactAndAllowWhileIdle (සිහි කැඳවීම් සඳහා දැනටමත් ඇති අවසරය), නැත්නම් setAndAllowWhileIdle.
     */
    static void scheduleMidnight(Context c, boolean on) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ReminderCore.ACTION_TICK);
        PendingIntent pi = PendingIntent.getBroadcast(c, 4712, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        am.cancel(pi);
        if (!on) return;
        Calendar t = Calendar.getInstance();
        t.add(Calendar.DAY_OF_MONTH, 1);
        t.set(Calendar.HOUR_OF_DAY, 0);
        t.set(Calendar.MINUTE, 0);
        t.set(Calendar.SECOND, 5);
        t.set(Calendar.MILLISECOND, 0);
        long at = t.getTimeInMillis();
        try {
            if (ReminderCore.canExact(c)) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
        } catch (SecurityException e) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
        }
    }
}
