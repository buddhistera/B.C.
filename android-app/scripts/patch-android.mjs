// `npx cap add android` මගින් සාදන Android project එකට අපගේ සැකසුම් යොදයි:
//  • අයිකන / ආරම්භක තිරය (resources/res)   • ආසන්න ස්ථාන අවසරය (COARSE පමණි)   • versionCode / versionName
//  • GitHub Secrets හි keystore එක ඇත්නම් release signing   • Play In-App Updates
//  • සිහි කැඳවීම් (දැනුම්දීම්) සහ මුල් තිරයේ widget — native/Reminder*.java, *Widget*.java
//  • R8 (minify + shrinkResources) — භාවිත නොවන කේතය ඉවත් කර ඇප් එකේ ප්‍රමාණය අඩු කරයි
import { readFileSync, writeFileSync, cpSync, readdirSync, rmSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const appDir = resolve(here, '..', 'android', 'app');
const resDir = join(appDir, 'src', 'main', 'res');
const must = (ok, msg) => { if (!ok) throw new Error('patch-android: ' + msg); };
must(existsSync(appDir), 'android/app not found — run `npx cap add android` first');

// 1) Capacitor ගේ පෙරනිමි splash.png සියල්ල ඉවත් කර, අපගේ අයිකන හා splash.xml යොදයි
for (const d of readdirSync(resDir)) {
  const f = join(resDir, d, 'splash.png');
  if (d.startsWith('drawable') && existsSync(f)) rmSync(f);
}
cpSync(resolve(here, '..', 'resources', 'res'), resDir, { recursive: true });

// 1b) ස්වදේශීය (Java) කේතය: MainActivity + AppBars plugin (තීරු වර්ණය)
const javaDir = join(appDir, 'src', 'main', 'java', 'app', 'vercel', 'buddhist_era', 'twa');
must(existsSync(join(javaDir, 'MainActivity.java')), 'MainActivity.java not found in ' + javaDir);
for (const f of readdirSync(resolve(here, '..', 'native')).filter((n) => n.endsWith('.java'))) cpSync(resolve(here, '..', 'native', f), join(javaDir, f));

// 2) AndroidManifest: ආසන්න ස්ථාන අවසරය පමණි (sunpage.js → navigator.geolocation)
//    ACCESS_FINE_LOCATION (නිවැරදි ස්ථානය) හිතාමතාම නැත: Google Play නීතිය අනුව එය ඉල්ලන ඇප් Play Console හි
//    ප්‍රකාශනයක් කළ යුතුය (2027-01-27 සිට). වෙනත් library එකකින් එය එක් වුවද tools:node="remove" මගින් ඉවත් කරයි.
const mf = join(appDir, 'src', 'main', 'AndroidManifest.xml');
let m = readFileSync(mf, 'utf8');
if (!m.includes('xmlns:tools=')) m = m.replace(/<manifest\b/, '<manifest xmlns:tools="http://schemas.android.com/tools"');
m = m.replace(/\s*<uses-permission[^>]*android\.permission\.ACCESS_FINE_LOCATION[^>]*\/>/g, '');
if (!m.includes('android.permission.ACCESS_COARSE_LOCATION')) m = m.replace(/(<application\b)/, '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />\n    $1');
m = m.replace(/(<application\b)/, '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" tools:node="remove" />\n    $1');
must(!/ACCESS_FINE_LOCATION"(?![^>]*tools:node="remove")/.test(m), 'ACCESS_FINE_LOCATION still requested');

// 2b) සිහි කැඳවීම් (උපෝසථ / අරුණෝදය / මධ්‍යහ්නය) සහ widget:
//   POST_NOTIFICATIONS — Android 13+ දැනුම්දීම් අවසරය      SCHEDULE_EXACT_ALARM — නියමිත වේලාවටම (පරිශීලකයා "Alarms & reminders" මගින් දෙයි;
//   RECEIVE_BOOT_COMPLETED — උපාංගය නැවත දැල්වූ විට ගෙවුණු සිහි කැඳවීම් පෙන්වා නැවත සැකසීමට      USE_EXACT_ALARM මෙන් Play ප්‍රකාශනයක් අවශ්‍ය නැත)
for (const p of ['POST_NOTIFICATIONS', 'SCHEDULE_EXACT_ALARM', 'RECEIVE_BOOT_COMPLETED', 'VIBRATE']) {
  if (!m.includes(`android.permission.${p}"`)) m = m.replace(/(<application\b)/, `<uses-permission android:name="android.permission.${p}" />\n    $1`);
}
// 2c) සිහි කැඳවීම් ශබ්දය — දුරකථනයේ ගොනු අතර ඇති ශබ්දයක් තේරුවොත් පමණක් ඉල්ලයි ("Music and audio"; Play ප්‍රකාශනයක් අවශ්‍ය නැත).
//     Android 13+: READ_MEDIA_AUDIO;  Android 12 හෝ ඊට අඩු: READ_EXTERNAL_STORAGE (maxSdkVersion 32).
//     බාගත කළ ගොනුවක් ඇප් එක Notifications/ වෙත පිටපත් කරන්නේ අවසරයක් නැතිව (Android 10+ MediaStore).
if (!m.includes('android.permission.READ_MEDIA_AUDIO"')) m = m.replace(/(<application\b)/, '<uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />\n    $1');
if (!m.includes('android.permission.READ_EXTERNAL_STORAGE"')) m = m.replace(/(<application\b)/, '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />\n    $1');
if (!m.includes('.ReminderReceiver"')) {
  const pkg = 'app.vercel.buddhist_era.twa';
  const widget = (cls, xml, label) => `
        <receiver android:name="${pkg}.${cls}" android:exported="false" android:label="@string/${label}">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/${xml}" />
        </receiver>`;
  const rx = `
        <receiver android:name="${pkg}.ReminderReceiver" android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.QUICKBOOT_POWERON" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
                <action android:name="android.app.action.SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED" />
            </intent-filter>
        </receiver>` + widget('CalendarWidget', 'be_widget_calendar', 'be_w_cal') + widget('EraWidget', 'be_widget_era', 'be_w_era') + widget('ComboWidget', 'be_widget_combo', 'be_w_combo') + widget('DawnWidget', 'be_widget_dawn', 'be_w_dawn') + '\n    ';
  must(m.includes('</application>'), '</application> not found');
  m = m.replace('</application>', rx + '</application>');
}
writeFileSync(mf, m);

// 3) app/build.gradle: අනුවාදය + signing
const gf = join(appDir, 'build.gradle');
let g = readFileSync(gf, 'utf8');
const run = parseInt(process.env.GITHUB_RUN_NUMBER || '0', 10);
const vCode = parseInt(process.env.VERSION_CODE || String(100 + run), 10);   // Actions → Run workflow හිදී ඔබ දෙන අගය (Play හි අවසාන අගයට වඩා වැඩි විය යුතුය)
const vName = process.env.VERSION_NAME || `2.0.${run}`;
must(/versionCode\s*=?\s*\d+/.test(g), 'versionCode not found');
g = g.replace(/versionCode(\s*=?\s*)\d+/, `versionCode$1${vCode}`).replace(/versionName(\s*=?\s*)"[^"]*"/, `versionName$1"${vName}"`);
if (!g.includes('signingConfigs')) {
  must(/buildTypes\s*\{/.test(g), 'buildTypes not found');
  g = g.replace(/(\n\s*)buildTypes\s*\{/, `$1signingConfigs {
        release {
            if (System.getenv("KS_FILE")) {
                storeFile = file(System.getenv("KS_FILE"))
                storePassword = System.getenv("KS_PASS")
                keyAlias = System.getenv("KS_ALIAS")
                keyPassword = System.getenv("KS_KEY_PASS")
            }
        }
    }$1buildTypes {`);
  must(/buildTypes\s*\{\s*release\s*\{/.test(g), 'buildTypes.release not found');
  g = g.replace(/(buildTypes\s*\{\s*release\s*\{)/, `$1\n            if (System.getenv("KS_FILE")) { signingConfig = signingConfigs.release }`);
  // පරීක්ෂණ (debug) ඇප් එක Play Store ඇප් එක ඉවත් නොකර වෙනම install කළ හැකි වීමට: app.vercel.buddhist_era.twa.debug
  if (!/\bdebug\s*\{/.test(g)) g = g.replace(/(buildTypes\s*\{)/, `$1\n        debug {\n            applicationIdSuffix = ".debug"\n            versionNameSuffix = "-test"\n        }`);
}
// Google Play In-App Updates (MainActivity → Play හි නව version එකක් ඇත්නම් "Update available" තිරය)
if (!g.includes('com.google.android.play:app-update')) {
  must(/dependencies\s*\{/.test(g), 'dependencies block not found');
  g = g.replace(/dependencies\s*\{/, `dependencies {\n    implementation "com.google.android.play:app-update:2.1.0"`);
}
// R8: භාවිත නොවන කේතය / සම්පත් ඉවත් කිරීම. පෙර build එකේ classes.dex 7.7MB (සම්පීඩනය නොකළ) — Play Store
// Android 9+ උපාංගවලට dex සම්පීඩනය නොකර යවන නිසා ඇප් එක ~12MB විය. Capacitor / plugin / අපගේ කේතය proguard-rules.pro හි රැකේ.
if (/minifyEnabled(\s*=?\s*)false/.test(g)) {
  g = g.replace(/minifyEnabled(\s*=?\s*)false/, (_, sp) => `minifyEnabled${sp}true\n            shrinkResources${sp}true`);
  g = g.replace(/getDefaultProguardFile\(\s*['"]proguard-android\.txt['"]\s*\)/, "getDefaultProguardFile('proguard-android-optimize.txt')");
} else console.warn('patch-android: minifyEnabled false not found — R8 not enabled');
writeFileSync(gf, g);
const pr = join(appDir, 'proguard-rules.pro');
let rules = existsSync(pr) ? readFileSync(pr, 'utf8') : '';
if (!rules.includes('# buddhist-era keep rules')) writeFileSync(pr, rules + '\n' + readFileSync(resolve(here, '..', 'native', 'proguard-rules.pro'), 'utf8'));

console.log(`patched: versionCode=${vCode} versionName=${vName}, signing=${process.env.KS_FILE ? 'release keystore' : 'none (debug build)'}`);
const vg = resolve(here, '..', 'android', 'variables.gradle');
if (existsSync(vg)) console.log(readFileSync(vg, 'utf8').split('\n').filter(l => /SdkVersion/.test(l)).join('\n'));
