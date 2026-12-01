package app.vercel.buddhist_era.twa;

import android.Manifest;
import android.content.pm.PackageManager;
import android.webkit.GeolocationPermissions;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.ContextCompat;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeWebChromeClient;

/**
 * ආසන්න ස්ථානය (ACCESS_COARSE_LOCATION) පමණක් ඉල්ලයි — නිවැරදි ස්ථානය (ACCESS_FINE_LOCATION) නැත.
 *
 * හේතුව: Google Play නීතිය අනුව ACCESS_FINE_LOCATION ඉල්ලන ඇප් Play Console හි ප්‍රකාශනයක් කළ යුතුය
 * (2027-01-27 සිට අනිවාර්ය). අරුණ / ඉර / සඳ වේලාවන්ට ආසන්න ස්ථානය (කි.මී. 1-2) ප්‍රමාණවත් — වෙනස තත්පර කිහිපයකි.
 *
 * Capacitor ගේ පෙරනිමි BridgeWebChromeClient, FINE + COARSE දෙකම ඉල්ලන අතර FINE නොලැබුණොත්
 * Android 11 සහ ඊට පැරණි දුරකථනවල ස්ථානය ප්‍රතික්ෂේප කරයි. මෙය COARSE පමණක් ඉල්ලා සියලු Android අනුවාදවල ක්‍රියා කරයි.
 * අනෙක් සියල්ල (ගොනු තේරීම, full-screen වීඩියෝ ආදිය) BridgeWebChromeClient ලෙසම පවතී.
 */
public class CoarseLocationChromeClient extends BridgeWebChromeClient {
    private final Bridge bridge;
    private final ActivityResultLauncher<String> locationLauncher;
    private String pendingOrigin;
    private GeolocationPermissions.Callback pendingCallback;

    public CoarseLocationChromeClient(Bridge bridge) {
        super(bridge);
        this.bridge = bridge;
        // MainActivity.onCreate තුළ (activity එක STARTED වීමට පෙර) සාදන නිසා මෙහි register කිරීම නිවැරදියි
        this.locationLauncher = bridge.registerForActivityResult(new ActivityResultContracts.RequestPermission(), granted -> {
            GeolocationPermissions.Callback cb = pendingCallback;
            String origin = pendingOrigin;
            pendingCallback = null;
            pendingOrigin = null;
            if (cb != null) cb.invoke(origin, Boolean.TRUE.equals(granted), false);
        });
    }

    @Override
    public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
        if (ContextCompat.checkSelfPermission(bridge.getContext(), Manifest.permission.ACCESS_COARSE_LOCATION)
                == PackageManager.PERMISSION_GRANTED) {
            callback.invoke(origin, true, false);
            return;
        }
        if (pendingCallback != null) pendingCallback.invoke(pendingOrigin, false, false);   // පෙර නොනිමි ඉල්ලීමක් ඇත්නම්
        pendingOrigin = origin;
        pendingCallback = callback;
        locationLauncher.launch(Manifest.permission.ACCESS_COARSE_LOCATION);
    }
}
