package app.vercel.buddhist_era.twa;

import android.Manifest;
import android.content.Context;
import android.app.Activity;
import android.content.Intent;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * reminders.js ⇄ Android:  Capacitor.Plugins.Reminders
 *   status()                    — දැනුම්දීම් අවසරය, නිවැරදි-වේලා (exact alarm) අවසරය, widget ගණන
 *   requestPermission()         — Android 13+ දැනුම්දීම් අවසරය ඉල්ලයි
 *   openExactSettings()         — "Alarms & reminders" සැකසුම (Android 12+)
 *   openNotificationSettings()  — ඇප් එකේ දැනුම්දීම් සැකසුම
 *   schedule({ items, channelName, channelDesc })  — ඉදිරි සිහි කැඳවීම් ලැයිස්තුව
 *   test({ title, body, sound }) — දැන්ම එක් දැනුම්දීමක්
 *   previewSound({ sound }) / stopPreview() — ශබ්දය අසා බැලීම (දැනුම්දීම් ශබ්ද මට්ටමෙන්)
 *   pickSound({ title })        — Android ශබ්ද තෝරනය (දුරකථනයේ දැනුම්දීම් ශබ්ද); { picked, denied, ...status }
 *                                 ගොනු අතර ඇති ශබ්දයක් නම් පමණක් "Music and audio" අවසරය එවිට ඉල්ලයි
 *   pickFile()                  — බාගත කළ ශබ්ද ගොනුවක් (Android 10+; අවසරයක් නැත); { picked, failed, ...status }
 *   setWidgetData({ data, style }) — widget දත්ත (JSON පෙළ) හා පෙනුම
 *   pinWidget({ kind })         — "මුල් තිරයට එක් කරන්න" (Android 8+, launcher සහාය දක්වන්නේ නම්)
 */
@CapacitorPlugin(name = "Reminders", permissions = {
        @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }),
        @Permission(alias = "audio", strings = { Manifest.permission.READ_MEDIA_AUDIO }),          // Android 13+
        @Permission(alias = "storage", strings = { Manifest.permission.READ_EXTERNAL_STORAGE }) }) // Android 12 හෝ ඊට අඩු
public class RemindersPlugin extends Plugin {

    private JSObject state() {
        Context c = getContext();
        JSObject r = new JSObject();
        r.put("notifications", ReminderCore.canNotify(c));
        String perm = "granted";
        if (Build.VERSION.SDK_INT >= 33) {
            PermissionState ps = getPermissionState("notifications");
            perm = ps == null ? "prompt" : ps.toString();
        }
        r.put("permission", perm);
        r.put("exact", ReminderCore.canExact(c));
        r.put("exactNeeded", Build.VERSION.SDK_INT >= 31);
        r.put("pending", ReminderCore.items(c).length());
        r.put("pinSupported", WidgetCore.pinSupported(c));
        r.put("widgets", WidgetCore.counts(c));
        r.put("sound", ReminderCore.sound(c));
        r.put("phoneTitle", ReminderCore.sysTitle(c));
        r.put("fileOk", Build.VERSION.SDK_INT >= 29);
        return r;
    }

    @PluginMethod
    public void status(PluginCall call) { call.resolve(state()); }

    @PluginMethod
    public void requestPermission(PluginCall call) {
        if (Build.VERSION.SDK_INT < 33 || getPermissionState("notifications") == PermissionState.GRANTED) {
            call.resolve(state());
            return;
        }
        requestPermissionForAlias("notifications", call, "permCallback");
    }

    @PermissionCallback
    private void permCallback(PluginCall call) { call.resolve(state()); }

    private void startSettings(Intent i) {
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { getContext().startActivity(i); }
        catch (Exception e) {
            try {
                Intent d = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getContext().getPackageName()));
                d.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(d);
            } catch (Exception ignored) { }
        }
    }

    @PluginMethod
    public void openExactSettings(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 31) {
            startSettings(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getContext().getPackageName())));
        }
        call.resolve();
    }

    @PluginMethod
    public void openNotificationSettings(PluginCall call) {
        Intent i;
        if (Build.VERSION.SDK_INT >= 26) {
            i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName());
        } else {
            i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getContext().getPackageName()));
        }
        startSettings(i);
        call.resolve();
    }

    @PluginMethod
    public void schedule(PluginCall call) {
        Context c = getContext();
        ReminderCore.setSound(c, call.getString("sound"));
        ReminderCore.ensureChannel(c, call.getString("channelName"), call.getString("channelDesc"));
        JSArray in = call.getArray("items", new JSArray());
        JSONArray clean = new JSONArray();
        long now = System.currentTimeMillis();
        for (int i = 0; i < in.length(); i++) {
            JSONObject o = in.optJSONObject(i);
            if (o == null) continue;
            long at = o.optLong("at", 0);
            if (at > now) clean.put(o);
        }
        ReminderCore.saveItems(c, clean);
        ReminderCore.scheduleNext(c);
        call.resolve(state());
    }

    @PluginMethod
    public void test(PluginCall call) {
        Context c = getContext();
        ReminderCore.setSound(c, call.getString("sound"));
        ReminderCore.ensureChannel(c, call.getString("channelName"), call.getString("channelDesc"));
        ReminderCore.show(c, ReminderCore.TEST_ID, call.getString("title", "Buddhist Era"), call.getString("body", ""), System.currentTimeMillis());
        call.resolve(state());
    }

    @PluginMethod
    public void previewSound(PluginCall call) {
        ReminderCore.playPreview(getContext(), call.getString("sound", "ting"));
        call.resolve();
    }

    /** දුරකථනයේ ශබ්ද ලැයිස්තුව (පද්ධති තෝරනය) — ගොනු අවසරයක් අවශ්‍ය නැත */
    @PluginMethod
    public void pickSound(PluginCall call) {
        ReminderCore.stopPreview();
        Intent i = new Intent(RingtoneManager.ACTION_RINGTONE_PICKER);
        i.putExtra(RingtoneManager.EXTRA_RINGTONE_TYPE, RingtoneManager.TYPE_NOTIFICATION);
        i.putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_SILENT, false);
        i.putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_DEFAULT, true);
        i.putExtra(RingtoneManager.EXTRA_RINGTONE_DEFAULT_URI, Settings.System.DEFAULT_NOTIFICATION_URI);
        String t = call.getString("title");
        if (t != null && !t.isEmpty()) i.putExtra(RingtoneManager.EXTRA_RINGTONE_TITLE, t);
        String cur = ReminderCore.sysUri(getContext());
        if (!cur.isEmpty()) i.putExtra(RingtoneManager.EXTRA_RINGTONE_EXISTING_URI, Uri.parse(cur));
        try { startActivityForResult(call, i, "pickResult"); }
        catch (Exception e) { JSObject r = state(); r.put("picked", false); r.put("unavailable", true); call.resolve(r); }
    }

    private Uri pendingUri;

    private String audioAlias() { return Build.VERSION.SDK_INT >= 33 ? "audio" : "storage"; }

    private void usePhoneSound(Uri u, String title, boolean own) {
        Context c = getContext();
        if (title == null || title.isEmpty()) {
            try { Ringtone rt = RingtoneManager.getRingtone(c, u); if (rt != null) title = rt.getTitle(c); } catch (Exception ignored) { }
        }
        ReminderCore.setPhoneSound(c, u, title, own);
        ReminderCore.ensureChannel(c, null, null);
        ReminderCore.scheduleNext(c);
    }

    private void finish(PluginCall call, boolean picked, String flag) {
        JSObject r = state();
        r.put("picked", picked);
        if (flag != null) r.put(flag, true);
        call.resolve(r);
    }

    @ActivityCallback
    private void pickResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri u = null;
        if (result.getResultCode() == Activity.RESULT_OK && result.getData() != null) {
            u = result.getData().getParcelableExtra(RingtoneManager.EXTRA_RINGTONE_PICKED_URI);
        }
        if (u == null) { finish(call, false, null); return; }
        if (ReminderCore.canRead(getContext(), u)) { usePhoneSound(u, null, false); finish(call, true, null); return; }
        /* දුරකථනයේ ගොනු අතර ඇති ශබ්දයක් — "Music and audio" අවසරය දැන් ඉල්ලයි */
        if (getPermissionState(audioAlias()) != PermissionState.GRANTED) {
            pendingUri = u;
            requestPermissionForAlias(audioAlias(), call, "audioPermResult");
            return;
        }
        finish(call, false, "denied");
    }

    @PermissionCallback
    private void audioPermResult(PluginCall call) {
        if (call == null) { pendingUri = null; return; }
        Uri u = pendingUri;
        pendingUri = null;
        if (u != null && ReminderCore.canRead(getContext(), u)) { usePhoneSound(u, null, false); finish(call, true, null); }
        else finish(call, false, "denied");
    }

    /** බාගත කළ ශබ්ද ගොනුවක් (mp3 / ogg / m4a …) — Android 10+ */
    @PluginMethod
    public void pickFile(PluginCall call) {
        ReminderCore.stopPreview();
        if (Build.VERSION.SDK_INT < 29) { finish(call, false, "unavailable"); return; }
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("audio/*");
        try { startActivityForResult(call, i, "fileResult"); }
        catch (Exception e) { finish(call, false, "unavailable"); }
    }

    @ActivityCallback
    private void fileResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri src = (result.getResultCode() == Activity.RESULT_OK && result.getData() != null) ? result.getData().getData() : null;
        if (src == null) { finish(call, false, null); return; }
        final Context c = getContext();
        new Thread(() -> {                 // විශාල ගොනු පිටපත් කිරීම UI නවත්වන්නේ නැතිව
            Uri dst = ReminderCore.importSound(c, src);
            if (dst == null) { finish(call, false, "failed"); return; }
            String title = "";
            try (android.database.Cursor q = c.getContentResolver().query(src, new String[] { android.provider.OpenableColumns.DISPLAY_NAME }, null, null, null)) {
                if (q != null && q.moveToFirst()) title = ReminderCore.baseName(q.getString(0));
            } catch (Exception ignored) { }
            usePhoneSound(dst, title, true);
            finish(call, true, null);
        }).start();
    }

    @PluginMethod
    public void stopPreview(PluginCall call) {
        ReminderCore.stopPreview();
        call.resolve();
    }

    @PluginMethod
    public void setWidgetData(PluginCall call) {
        Context c = getContext();
        WidgetCore.save(c, call.getString("data"), call.getString("style"));
        WidgetCore.updateAll(c);
        call.resolve(state());
    }

    @PluginMethod
    public void pinWidget(PluginCall call) {
        JSObject r = new JSObject();
        r.put("ok", WidgetCore.requestPin(getContext(), call.getString("kind", "calendar")));
        call.resolve(r);
    }
}
