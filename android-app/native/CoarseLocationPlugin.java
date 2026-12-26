package app.vercel.buddhist_era.twa;

import android.Manifest;
import android.content.Context;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import androidx.core.location.LocationManagerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * ආසන්න ස්ථානය (COARSE පමණි) Android පද්ධතියෙන් කෙලින්ම ලබාගැනීම — sunpage.js → nativeLoc().
 *
 * හේතුව: ආසන්න ස්ථානය පමණක් ඉල්ලන ඇප්වලට Android අලුත් ස්ථානයක් දෙන්නේ මිනිත්තු 10කට වරක් පමණ පමණි.
 * WebView හි navigator.geolocation දුරකථනය දැනටමත් දන්නා (last known) ස්ථානය ඉල්ලා ගැනීමට ඉඩ නොදෙන නිසා කාලය ඉක්මවා යා හැක.
 * මෙය මුලින් දන්නා මෑත ස්ථානය බලා, නැතිනම් පමණක් අලුත් එකක් ඉල්ලයි. ACCESS_FINE_LOCATION භාවිතා නොකරයි.
 *
 * දෝෂ කේත (navigator.geolocation හි මෙන්): "1" අවසර නැත, "2" Location OFF / සේවාවක් නැත, "3" කාලය ඉක්මවා ගියා.
 */
@CapacitorPlugin(
    name = "CoarseLocation",
    permissions = @Permission(alias = "location", strings = { Manifest.permission.ACCESS_COARSE_LOCATION })
)
public class CoarseLocationPlugin extends Plugin {
    private final Handler main = new Handler(Looper.getMainLooper());
    private final Set<Request> active = new HashSet<>();   // main thread එකේ පමණක් භාවිතා වේ

    @PluginMethod
    public void getLocation(PluginCall call) {
        if (getPermissionState("location") == PermissionState.GRANTED) main.post(() -> start(call));
        else requestPermissionForAlias("location", call, "locationPermission");
    }

    @PermissionCallback
    private void locationPermission(PluginCall call) {
        if (call == null) return;
        if (getPermissionState("location") == PermissionState.GRANTED) main.post(() -> start(call));
        else call.reject("Location permission denied", "1");
    }

    private void start(PluginCall call) {
        try {
            LocationManager lm = (LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);
            if (lm == null || !LocationManagerCompat.isLocationEnabled(lm)) { call.reject("Location is off", "2"); return; }
            Location last = lastKnown(lm);
            if (last != null && ageMs(last) <= call.getInt("maxAge", 600000)) { done(call, last); return; }
            new Request(call, lm).begin();
        } catch (Exception e) {
            call.reject("Location failed: " + e.getMessage(), "2");
        }
    }

    /** සියලු සේවාවන් (network / fused / passive …) අතරින් අලුත්ම දන්නා ස්ථානය */
    private static Location lastKnown(LocationManager lm) {
        Location best = null;
        for (String p : lm.getProviders(true)) {
            try {
                Location l = lm.getLastKnownLocation(p);
                if (l != null && (best == null || l.getElapsedRealtimeNanos() > best.getElapsedRealtimeNanos())) best = l;
            } catch (SecurityException | IllegalArgumentException e) { /* මෙම සේවාවට COARSE අවසරය ප්‍රමාණවත් නැත */ }
        }
        return best;
    }

    private static long ageMs(Location l) {
        return Math.max(0, (SystemClock.elapsedRealtimeNanos() - l.getElapsedRealtimeNanos()) / 1000000L);
    }

    private static void done(PluginCall call, Location l) {
        JSObject r = new JSObject();
        r.put("latitude", l.getLatitude());
        r.put("longitude", l.getLongitude());
        r.put("accuracy", l.hasAccuracy() ? (double) l.getAccuracy() : 2000d);
        r.put("age", ageMs(l));
        call.resolve(r);
    }

    @Override
    protected void handleOnDestroy() {
        for (Request r : new HashSet<>(active)) r.stop();
    }

    /** අලුත් ස්ථානයක් එන තෙක් (හෝ timeout තෙක්) එක් ඉල්ලීමක් */
    private class Request implements LocationListener {
        private final PluginCall call;
        private final LocationManager lm;
        private boolean finished = false;
        private final Runnable onTimeout = this::timeout;

        Request(PluginCall call, LocationManager lm) { this.call = call; this.lm = lm; }

        void begin() {
            active.add(this);
            int n = 0;
            List<String> providers = lm.getProviders(true);
            for (String p : providers) {
                try {
                    lm.requestLocationUpdates(p, 0L, 0f, this, Looper.getMainLooper());
                    if (!LocationManager.PASSIVE_PROVIDER.equals(p)) n++;
                } catch (SecurityException | IllegalArgumentException e) { /* ඊළඟ සේවාව බලයි */ }
            }
            // ක්‍රියාකාරී සේවාවක් නැත්නම් දිගු වේලාවක් බලා නොසිටියි
            main.postDelayed(onTimeout, n == 0 ? 0 : call.getInt("timeout", 20000));
        }

        void stop() {
            finished = true;
            active.remove(this);
            main.removeCallbacks(onTimeout);
            try { lm.removeUpdates(this); } catch (Exception e) { /* නොසලකයි */ }
        }

        private void timeout() {
            if (finished) return;
            stop();
            Location last = lastKnown(lm);   // අලුත් එකක් නාවේ නම්: තරමක් පැරණි වුවත් දන්නා ස්ථානය (maxStale තෙක්)
            if (last != null && ageMs(last) <= call.getInt("maxStale", 7200000)) done(call, last);
            else call.reject("Location timed out", "3");
        }

        @Override
        public void onLocationChanged(Location l) {
            if (finished || l == null) return;
            stop();
            done(call, l);
        }

        // Android 10 සහ ඊට පැරණි අනුවාදවල මෙම ක්‍රම තිබීම අනිවාර්යයි (නැතිනම් ඇප් එක වැසී යයි)
        @Override public void onProviderEnabled(String provider) {}
        @Override public void onProviderDisabled(String provider) {}
        @Override public void onStatusChanged(String provider, int status, Bundle extras) {}
    }
}
