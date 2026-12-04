package app.vercel.buddhist_era.twa;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * උපෝසථ / අරුණෝදය / මධ්‍යහ්න සිහි කැඳවීම් (reminders.js → RemindersPlugin → මෙහි).
 *  • ඇප් එක (JS) ඉදිරි දින 60 සඳහා සිහි කැඳවීම් ලැයිස්තුව { id, at, kind, title, body } මෙහි සුරකී.
 *  • AlarmManager එකේ තබන්නේ ඊළඟ එක පමණි; එය නාද වූ විට ඊළඟ එක තබයි (alarm සීමාවක් නැත).
 *  • උපාංගය වසා තිබී එම වේලාව ගෙවී ගියේ නම්: නැවත දැල්වූ විට (BOOT_COMPLETED) පැය 12 ක් ඇතුළත ගෙවුණු
 *    සිහි කැඳවීම් (වර්ගයකට එකක් — අවසාන එක) එවිටම පෙන්වයි.
 *  • ශබ්දය: res/raw/ting.ogg (කුඩා සීනුවක් එක් වරක්). Sound off නම් vibrate (Android පද්ධතියම තීරණය කරයි).
 */
final class ReminderCore {
    private ReminderCore() {}

    static final String PREFS = "be_reminders";
    static final String K_ITEMS = "items";
    static final String CHANNEL = "be_ting_v1";
    static final String ACTION_FIRE = "app.vercel.buddhist_era.twa.REMINDER_FIRE";
    static final String ACTION_TICK = "app.vercel.buddhist_era.twa.WIDGET_TICK";
    static final long STALE_MS = 12L * 60L * 60L * 1000L;    // වසා තිබූ කාලයේ ගෙවුණු සිහි කැඳවීමක් පෙන්වන උපරිම ප්‍රමාදය
    static final long EARLY_MS = 30L * 1000L;
    static final long[] VIBRATE = new long[] { 0, 220, 120, 220 };
    static final int TEST_ID = 999999;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

    static JSONArray items(Context c) {
        try { return new JSONArray(prefs(c).getString(K_ITEMS, "[]")); }
        catch (JSONException e) { return new JSONArray(); }
    }

    static void saveItems(Context c, JSONArray a) { prefs(c).edit().putString(K_ITEMS, a.toString()).apply(); }

    static Uri soundUri(Context c) {
        return Uri.parse(ContentResolver.SCHEME_ANDROID_RESOURCE + "://" + c.getPackageName() + "/" + R.raw.ting);
    }

    /** නාලිකාව (Android 8+): ශබ්දය හා vibrate පළමු වර සාදන විට පමණක් සැකසේ; නම / විස්තරය සැම විටම යාවත්කාලීන වේ. */
    static void ensureChannel(Context c, String name, String desc) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        SharedPreferences p = prefs(c);
        if (name == null || name.isEmpty()) name = p.getString("chName", "Uposatha reminders");
        else p.edit().putString("chName", name).apply();
        if (desc == null) desc = p.getString("chDesc", "");
        else p.edit().putString("chDesc", desc).apply();
        NotificationChannel ch = new NotificationChannel(CHANNEL, name, NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription(desc);
        AudioAttributes aa = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
        ch.setSound(soundUri(c), aa);
        ch.enableVibration(true);
        ch.setVibrationPattern(VIBRATE);
        ch.enableLights(true);
        ch.setLightColor(0xFFF2D478);
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(ch);
    }

    static boolean canNotify(Context c) {
        if (Build.VERSION.SDK_INT >= 33
                && ContextCompat.checkSelfPermission(c, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return false;
        return NotificationManagerCompat.from(c).areNotificationsEnabled();
    }

    static boolean canExact(Context c) {
        if (Build.VERSION.SDK_INT < 31) return true;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        return am != null && am.canScheduleExactAlarms();
    }

    static PendingIntent openApp(Context c, int req) {
        Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (open == null) open = new Intent(c, MainActivity.class);
        open.setPackage(c.getPackageName());
        open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
        return PendingIntent.getActivity(c, req, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void show(Context c, int id, String title, String body, long when) {
        if (!canNotify(c)) return;
        ensureChannel(c, null, null);
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_stat_be)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
                .setWhen(when)
                .setShowWhen(true)
                .setAutoCancel(true)
                .setContentIntent(openApp(c, id))
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_REMINDER)
                .setColor(0xFFC08A28)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setSound(soundUri(c), AudioManager.STREAM_NOTIFICATION)     // Android 7 (නාලිකා නැති) සඳහා
                .setVibrate(VIBRATE);
        try { NotificationManagerCompat.from(c).notify(id, b.build()); } catch (SecurityException e) { /* අවසරය නැත */ }
    }

    private static PendingIntent firePI(Context c) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ACTION_FIRE);
        return PendingIntent.getBroadcast(c, 4711, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** ඊළඟ සිහි කැඳවීම සඳහා පමණක් alarm එකක් තබයි (නිවැරදි වේලාවට — අවසරය ඇත්නම්). */
    static void scheduleNext(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = firePI(c);
        am.cancel(pi);
        JSONArray a = items(c);
        long now = System.currentTimeMillis(), next = Long.MAX_VALUE;
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o == null) continue;
            long at = o.optLong("at", 0);
            if (at > now && at < next) next = at;
        }
        if (next == Long.MAX_VALUE) return;
        try {
            if (canExact(c)) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
            else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
        } catch (SecurityException e) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, pi);
        }
    }

    /**
     * කාලය පැමිණි සිහි කැඳවීම් පෙන්වා ලැයිස්තුවෙන් ඉවත් කරයි. වර්ගයකට (පෙරදින / උපෝසථ දින / අරුණ / මධ්‍යහ්න)
     * පෙන්වන්නේ අවසාන එක පමණි; පැය 12 කට වඩා පැරණි ඒවා නොපෙන්වා ඉවත් කරයි.
     */
    static synchronized void fireDue(Context c) {
        JSONArray a = items(c), keep = new JSONArray();
        long now = System.currentTimeMillis();
        Map<String, JSONObject> latest = new HashMap<>();
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o == null) continue;
            long at = o.optLong("at", 0);
            if (at > now + EARLY_MS) { keep.put(o); continue; }
            if (now - at > STALE_MS) continue;
            String k = o.optString("kind", "x");
            JSONObject prev = latest.get(k);
            if (prev == null || prev.optLong("at", 0) < at) latest.put(k, o);
        }
        saveItems(c, keep);
        for (JSONObject o : latest.values()) {
            show(c, o.optInt("id", 1), o.optString("title", ""), o.optString("body", ""), o.optLong("at", now));
        }
        scheduleNext(c);
    }
}
