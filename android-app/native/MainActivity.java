package app.vercel.buddhist_era.twa;

import android.os.Bundle;
import android.util.Log;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;
import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;

public class MainActivity extends BridgeActivity {
    private static final String TAG = "BuddhistEraUpdate";
    private AppUpdateManager updateManager;
    private boolean askedThisLaunch = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AppBarsPlugin.class);          // ඉහළ / පහළ තීරු වර්ණය (script.js → syncAppBars)
        registerPlugin(RemindersPlugin.class);        // උපෝසථ / අරුණ / මධ්‍යහ්න සිහි කැඳවීම් සහ widget (reminders.js)
        registerPlugin(CoarseLocationPlugin.class);   // ආසන්න ස්ථානය (sunpage.js → nativeLoc)
        super.onCreate(savedInstanceState);
        // ස්ථානය: ආසන්න ස්ථානය (COARSE) පමණක් ඉල්ලයි — CoarseLocationChromeClient.java බලන්න
        if (bridge != null && bridge.getWebView() != null) bridge.getWebView().setWebChromeClient(new CoarseLocationChromeClient(bridge));
        AppBarsPlugin.apply(this, AppBarsPlugin.LIGHT, false);   // ආරම්භයේ: ඇප් එකේ ක්‍රීම් වර්ණය
        try { updateManager = AppUpdateManagerFactory.create(this); } catch (Exception e) { updateManager = null; }

        // පහළ Back බොත්තම: අරුණ / උපෝසථ / සජ්ඣායනා ආදී පිටුවක සිට → ප්‍රධාන පිටුවට (එම පිටු history.pushState යොදන නිසා
        // WebView හි "ආපසු" පියවරක් ඇත). ප්‍රධාන පිටුවේදී (script.js → beSubPageOpen() == false) එක් වරක් එබූ විට ඇප් එකෙන්
        // ඉවත් වේ — පිටු කිහිපයක් විවෘත කර වැසූ පසු history හි ඉතිරි වන පැරණි පියවර නොසලකා.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView wv = bridge != null ? bridge.getWebView() : null;
                if (wv == null) { exitApp(this); return; }
                wv.evaluateJavascript(
                    "(function(){try{return typeof window.beSubPageOpen==='function'?(window.beSubPageOpen()?'sub':'main'):'old';}catch(e){return 'old';}})()",
                    v -> {
                        boolean main = v != null && v.contains("main");
                        if (!main && wv.canGoBack()) wv.goBack();
                        else exitApp(this);
                    });
            }
        });
    }

    /** Back බොත්තමේ පද්ධති ක්‍රියාව (ඇප් එකෙන් ඉවත් වීම) — අපගේ callback තාවකාලිකව අක්‍රිය කර */
    private void exitApp(OnBackPressedCallback cb) {
        cb.setEnabled(false);
        getOnBackPressedDispatcher().onBackPressed();
        cb.setEnabled(true);
    }

    /**
     * Google Play යාවත්කාලීන දැනුම්දීම (Play In-App Updates — "Update available" තිරය).
     * Play Store එකේ නව version එකක් ඇත්නම් ඇප් එක විවෘත කරන විට පෙන්වයි (online විට පමණි).
     * පරිශීලකයාට X / Back මගින් එය වසා ඇප් එක දිගටම භාවිතා කළ හැකිය; එවිට එම විවෘත කිරීමේදී නැවත නොඅසයි.
     * Play Store එකෙන් ස්ථාපනය නොකළ (debug / APK) ඇප් වල කිසිවක් නොපෙන්වයි.
     */
    @Override
    public void onResume() {
        super.onResume();
        if (updateManager == null) return;
        updateManager.getAppUpdateInfo().addOnSuccessListener(info -> {
            int a = info.updateAvailability();
            boolean resume = a == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS;   // අඩක් වූ යාවත්කාලීනය
            boolean fresh = a == UpdateAvailability.UPDATE_AVAILABLE && !askedThisLaunch
                    && info.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE);
            if (resume || fresh) {
                askedThisLaunch = true;
                start(info);
            }
        }).addOnFailureListener(e -> Log.i(TAG, "update check skipped: " + e.getMessage()));
    }

    private void start(AppUpdateInfo info) {
        try {
            updateManager.startUpdateFlow(info, this, AppUpdateOptions.newBuilder(AppUpdateType.IMMEDIATE).build());
        } catch (Exception e) {
            Log.i(TAG, "update flow failed: " + e.getMessage());
        }
    }
}
