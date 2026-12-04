package app.vercel.buddhist_era.twa;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

/** widget තුනටම පොදු — WidgetCore.java බලන්න. */
public abstract class BaseWidget extends AppWidgetProvider {
    abstract int kind();

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) WidgetCore.update(c, m, id, kind());
        WidgetCore.scheduleMidnight(c, true);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) {
        WidgetCore.update(c, m, id, kind());
    }

    @Override
    public void onDeleted(Context c, int[] ids) { WidgetCore.forget(c, ids); }

    @Override
    public void onReceive(Context c, Intent i) {
        if (i != null && WidgetCore.ACTION_NAV.equals(i.getAction())) {
            int id = i.getIntExtra("id", AppWidgetManager.INVALID_APPWIDGET_ID);
            if (id != AppWidgetManager.INVALID_APPWIDGET_ID) WidgetCore.nav(c, id, i.getIntExtra("d", 0), kind());
            return;
        }
        super.onReceive(c, i);
    }
}
