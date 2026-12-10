package app.vercel.buddhist_era.twa;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/**
 * • REMINDER_FIRE — සිහි කැඳවීමේ වේලාව පැමිණි විට (AlarmManager)
 * • WIDGET_TICK   — මධ්‍යම රාත්‍රියේ widget යාවත්කාලීන කිරීම
 * • BOOT_COMPLETED / QUICKBOOT_POWERON — උපාංගය නැවත දැල්වූ විට: වසා තිබූ කාලයේ ගෙවුණු සිහි කැඳවීම් එවිටම පෙන්වා,
 *   ඊළඟ ඒවා නැවත සකසයි (Android නැවත ආරම්භයේදී alarm සියල්ල මැකී යයි)
 * • MY_PACKAGE_REPLACED / TIME_SET / TIMEZONE_CHANGED / SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED — නැවත සැකසීම
 */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        String a = intent != null ? intent.getAction() : null;
        if (ReminderCore.ACTION_TICK.equals(a)) {
            WidgetCore.updateAll(c);   // දවස මාරුව (මාස offset ඉවත් කිරීම) WidgetCore.rollover මගින්
            return;
        }
        try { ReminderCore.fireDue(c); } catch (Exception e) { /* ignore */ }
        try { WidgetCore.updateAll(c); } catch (Exception e) { /* ignore */ }
    }
}
