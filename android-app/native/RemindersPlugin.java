package app.vercel.buddhist_era.twa;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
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
 *   previewSound({ sound, repeat }) / stopPreview() — ශබ්දය අසා බැලීම (දැනුම්දීම් ශබ්ද මට්ටමෙන්)
 *   setWidgetData({ data, style }) — widget දත්ත (JSON පෙළ) හා පෙනුම
 *   pinWidget({ kind })         — "මුල් තිරයට එක් කරන්න" (Android 8+, launcher සහාය දක්වන්නේ නම්)
 */
@CapacitorPlugin(name = "Reminders", permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) })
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
        r.put("repeat", ReminderCore.repeat(c));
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
        ReminderCore.setRepeat(c, call.getInt("repeat", ReminderCore.repeat(c)));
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
        ReminderCore.playPreview(getContext(), call.getString("sound", "ting"), call.getInt("repeat", 1));
        call.resolve();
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
