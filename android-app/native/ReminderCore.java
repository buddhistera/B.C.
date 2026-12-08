package app.vercel.buddhist_era.twa;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.AssetFileDescriptor;
import android.database.Cursor;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import java.io.InputStream;
import java.io.OutputStream;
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
 *  • ශබ්දය: res/raw/be_snd_<නම>.ogg — ඇප් එකේ තෝරාගත් එක, එක් වරක් (ශබ්දයකට එක් නාලිකාවක්: Android 8+ හි නාලිකාවක ශබ්දය පසුව
 *    වෙනස් කළ නොහැකි නිසා). උපාංගයේ දැනුම්දීම් ශබ්ද මට්ටමෙන්ම වාදනය වේ; Sound off නම් vibrate (පද්ධතිය තීරණය කරයි).
 *  • "phone" = දුරකථනයේම (පද්ධති) දැනුම්දීම් ශබ්දයක් — Android ශබ්ද තෝරනය (RingtoneManager) මගින් තෝරා URI එක මෙහි සුරකී.
 *    පද්ධති ශබ්දවලට අවසරයක් අවශ්‍ය නැත. දුරකථනයේ ගොනු අතර ඇති ශබ්දයක් තේරුවොත් පමණක් "Music and audio"
 *    (READ_MEDIA_AUDIO; Android 12 හෝ ඊට අඩු: READ_EXTERNAL_STORAGE) අවසරය එම මොහොතේ ඉල්ලයි (RemindersPlugin).
 *  • බාගත කළ ශබ්ද ගොනුවක් (Android 10+): ගොනු තෝරනයෙන් තෝරා Notifications/Buddhist Era/ ෆෝල්ඩරයට පිටපත් කරයි —
 *    ඇප් එකම සෑදූ ගොනුවක් නිසා කිසිදු අවසරයකින් තොරව කියවිය හැක; දුරකථනයේ ශබ්ද ලැයිස්තුවේද පෙනේ. importSound().
 */
final class ReminderCore {
    private ReminderCore() {}

    static final String PREFS = "be_reminders";
    static final String K_ITEMS = "items";
    static final String CHANNEL_PREFIX = "be_rem_";
    static final String[] SOUNDS = { "ting", "notify", "chime", "green", "power" };
    static final String PHONE = "phone";             // දුරකථනයේ ශබ්දයක් (URI = prefs "sysUri")
    static final String ACTION_FIRE = "app.vercel.buddhist_era.twa.REMINDER_FIRE";
    static final String ACTION_TICK = "app.vercel.buddhist_era.twa.WIDGET_TICK";
    static final long STALE_MS = 12L * 60L * 60L * 1000L;    // වසා තිබූ කාලයේ ගෙවුණු සිහි කැඳවීමක් පෙන්වන උපරිම ප්‍රමාදය
    static final long EARLY_MS = 30L * 1000L;
    private static MediaPlayer preview;

    /** තෝරා ගැනීමට පෙර අසා බැලීම — දැනුම්දීම් ශබ්ද මට්ටමෙන් (Silent / Vibrate නම් නෑසේ) */
    static synchronized void playPreview(Context c, String name) {
        stopPreview();
        try {
            MediaPlayer mp = new MediaPlayer();
            mp.setAudioAttributes(audioAttrs());
            mp.setDataSource(c, soundUri(c, name));
            mp.setOnCompletionListener(p -> { synchronized (ReminderCore.class) { if (preview == p) preview = null; } p.release(); });
            mp.prepare();
            mp.start();
            preview = mp;
        } catch (Exception e) { /* ignore */ }
    }

    static synchronized void stopPreview() {
        if (preview == null) return;
        try { preview.stop(); } catch (Exception ignored) { }
        try { preview.release(); } catch (Exception ignored) { }
        preview = null;
    }

    static final long[] VIBRATE = new long[] { 0, 220, 120, 220 };
    static final int TEST_ID = 999999;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

    static JSONArray items(Context c) {
        try { return new JSONArray(prefs(c).getString(K_ITEMS, "[]")); }
        catch (JSONException e) { return new JSONArray(); }
    }

    static void saveItems(Context c, JSONArray a) { prefs(c).edit().putString(K_ITEMS, a.toString()).apply(); }

    static int soundRes(String name) {
        if ("notify".equals(name)) return R.raw.be_snd_notify;
        if ("chime".equals(name)) return R.raw.be_snd_chime;
        if ("green".equals(name)) return R.raw.be_snd_green;
        if ("power".equals(name)) return R.raw.be_snd_power;
        return R.raw.be_snd_ting;
    }

    static String sysUri(Context c) { return prefs(c).getString("sysUri", ""); }
    static String sysTitle(Context c) { return prefs(c).getString("sysTitle", ""); }

    static String sound(Context c) {
        String s = prefs(c).getString("sound", "ting");
        if (PHONE.equals(s)) return sysUri(c).isEmpty() ? "ting" : PHONE;
        for (String k : SOUNDS) if (k.equals(s)) return s;
        return "ting";
    }

    static void setSound(Context c, String s) {
        if (s == null) return;
        if (PHONE.equals(s)) { if (!sysUri(c).isEmpty()) prefs(c).edit().putString("sound", s).apply(); return; }
        for (String k : SOUNDS) if (k.equals(s)) { prefs(c).edit().putString("sound", s).apply(); return; }
    }

    /** දුරකථනයේ ශබ්දයක් සුරකී (තෝරනයෙන් ලැබුණු URI) — පසුව එය "phone" ලෙස තෝරා ගනී */
    static void setPhoneSound(Context c, Uri u, String title, boolean own) {
        SharedPreferences p = prefs(c);
        String old = p.getString("ownUri", "");
        if (!old.isEmpty() && !old.equals(u.toString())) {      // අප කලින් පිටපත් කළ (දැන් භාවිත නොවන) ගොනුව ඉවත් කරයි
            try { c.getContentResolver().delete(Uri.parse(old), null, null); } catch (Exception ignored) { }
        }
        p.edit().putString("sysUri", u.toString()).putString("sysTitle", title == null ? "" : title)
                .putString("ownUri", own ? u.toString() : "").putString("sound", PHONE).apply();
    }

    static final long MAX_IMPORT = 20L * 1024L * 1024L;     // 20 MB

    /** ගොනු තෝරනයෙන් ලැබුණු ශබ්ද ගොනුව Notifications/Buddhist Era/ වෙත පිටපත් කරයි (Android 10+, අවසරයක් නැතිව). අසාර්ථක නම් null. */
    static Uri importSound(Context c, Uri src) {
        if (Build.VERSION.SDK_INT < 29 || src == null) return null;
        ContentResolver cr = c.getContentResolver();
        String name = "Buddhist Era sound";
        try (Cursor q = cr.query(src, new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE }, null, null, null)) {
            if (q != null && q.moveToFirst()) {
                String n = q.getString(0);
                if (n != null && !n.trim().isEmpty()) name = n.trim();
                if (!q.isNull(1) && q.getLong(1) > MAX_IMPORT) return null;
            }
        } catch (Exception ignored) { }
        String mime = cr.getType(src);
        if ("application/ogg".equals(mime)) mime = "audio/ogg";
        if (mime == null || !mime.startsWith("audio/")) mime = "audio/mpeg";
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
        v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
        v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_NOTIFICATIONS + "/Buddhist Era");
        v.put(MediaStore.Audio.Media.IS_NOTIFICATION, 1);
        v.put(MediaStore.MediaColumns.IS_PENDING, 1);
        Uri dst = null;
        try {
            dst = cr.insert(MediaStore.Audio.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY), v);
            if (dst == null) return null;
            long total = 0;
            try (InputStream in = cr.openInputStream(src); OutputStream out = cr.openOutputStream(dst)) {
                if (in == null || out == null) throw new java.io.IOException("stream");
                byte[] buf = new byte[64 * 1024];
                int n;
                while ((n = in.read(buf)) > 0) {
                    total += n;
                    if (total > MAX_IMPORT) throw new java.io.IOException("too large");
                    out.write(buf, 0, n);
                }
            }
            v.clear();
            v.put(MediaStore.MediaColumns.IS_PENDING, 0);
            cr.update(dst, v, null, null);
            return dst;
        } catch (Exception e) {
            if (dst != null) { try { cr.delete(dst, null, null); } catch (Exception ignored) { } }
            return null;
        }
    }

    /** ගොනු නාමයෙන් දිගුව (.mp3 ආදී) ඉවත් කළ නම */
    static String baseName(String n) {
        if (n == null) return "";
        int d = n.lastIndexOf('.');
        return d > 0 ? n.substring(0, d) : n;
    }

    /** ඇප් එකට මෙම ශබ්දය අවසරයකින් තොරව කියවිය හැකිද? (පද්ධති ශබ්ද: ඔව්; දුරකථනයේ ගොනු අතර ඇති ශබ්ද: බොහෝ විට නැත) */
    static boolean canRead(Context c, Uri u) {
        if (u == null) return false;
        try (AssetFileDescriptor fd = c.getContentResolver().openAssetFileDescriptor(u, "r")) {
            return fd != null;
        } catch (Exception e) { return false; }
    }

    /** ශබ්දයකට එක් නාලිකාවක්; දුරකථන ශබ්දයට URI එක අනුව (වෙනත් ශබ්දයක් තේරූ විට නව නාලිකාවක්) */
    static String channel(Context c) {
        String s = sound(c);
        if (PHONE.equals(s)) return CHANNEL_PREFIX + "p" + Integer.toHexString(sysUri(c).hashCode());
        return CHANNEL_PREFIX + s;
    }

    static Uri soundUri(Context c, String name) {
        if (PHONE.equals(name)) {
            String u = sysUri(c);
            if (!u.isEmpty()) return Uri.parse(u);
            name = "ting";
        }
        return Uri.parse(ContentResolver.SCHEME_ANDROID_RESOURCE + "://" + c.getPackageName() + "/" + soundRes(name));
    }

    /** දැනුම්දීම් ශබ්ද ප්‍රවාහය (notification stream) — උපාංගයේ දැනුම්දීම් ශබ්ද මට්ටම අනුව */
    static AudioAttributes audioAttrs() {
        return new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
    }

    /** නාලිකාව (Android 8+): තෝරාගත් ශබ්දයට එකක්; අනෙක් (පැරණි) නාලිකා ඉවත් කරයි. නම / විස්තරය සැම විටම යාවත්කාලීන වේ. */
    static void ensureChannel(Context c, String name, String desc) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        SharedPreferences p = prefs(c);
        if (name == null || name.isEmpty()) name = p.getString("chName", "Uposatha reminders");
        else p.edit().putString("chName", name).apply();
        if (desc == null) desc = p.getString("chDesc", "");
        else p.edit().putString("chDesc", desc).apply();
        String id = channel(c);
        for (NotificationChannel old : nm.getNotificationChannels()) {
            if (old.getId().startsWith("be_") && !old.getId().equals(id)) nm.deleteNotificationChannel(old.getId());
        }
        NotificationChannel ch = new NotificationChannel(id, name, NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription(desc);
        ch.setSound(soundUri(c, sound(c)), audioAttrs());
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
        if (PHONE.equals(sound(c)) && !canRead(c, soundUri(c, PHONE))) prefs(c).edit().putString("sound", "ting").apply();   // අවසරය ඉවත් කළා / ගොනුව මැකුවා
        ensureChannel(c, null, null);
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, channel(c))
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
                .setSound(soundUri(c, sound(c)), AudioManager.STREAM_NOTIFICATION)     // Android 7 (නාලිකා නැති) සඳහා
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
