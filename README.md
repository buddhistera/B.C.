All Rights Recerved.
This software that is still under development.

## ගොනු සැකැස්ම (Folder layout)

| තැන | අන්තර්ගතය |
|---|---|
| `index.html`, `sw.js`, `manifest.json`, `icon-*.png` | මුල් පිටුව, service worker, PWA manifest සහ අයිකන (මුලේම තිබිය යුතුයි) |
| `dawn-noon.html` | වාර්ෂික අරුණ / මධ්‍යහ්න සටහන (පිටතින් සබැඳි ඇති නිසා මුලේම) |
| `app-version.json` | ඇප් අනුවාද තොරතුරු (ස්ථාපිත ඇප් කියවයි — මුලේම තිබිය යුතුයි) |
| `css/` | `style.css`, `theme.css` (`theme.css` → `python3 .github/scripts/theme-gen.py` මගින් සාදයි; අතින් වෙනස් කරන්නේ `.github/scripts/theme-rules.css`) |
| `js/` | යෙදුමේ කේතය — `script.js` (ප්‍රධාන), `sunpage.js`, `uposatha.js`, `chanting.js`, `vinaya.js`, `info.js`, `guide.js`, `reminders.js` (Android පමණි) ආදිය |
| `data/` | සජ්ඣායනා පාඨ, ඒවායේ තේරුම් සහ තරු දත්ත (`sky-data.js`) |
| `lang/` | භාෂා පැකේජ (hi, my, th, zh, vi) |
| `lib/` | පිටත පුස්තකාල — Astronomy Engine, three.js, html2canvas, Leaflet (පරිගණක ඇප් පමණි) |
| `img/` | `moon.jpg` සහ තේමා පසුබිම් (`img/bg/`) |
| `fonts/` | අකුරු |
| `android-app/`, `desktop-app/` | Android (Capacitor) සහ Windows / macOS (Tauri) ඇප් — `prepare-www` මගින් ඉහත සියල්ල පිටපත් කර ගනී |
| `.github/` | GitHub Actions සහ උපකාරක scripts (`sw-hashes.mjs` → `sw.js` ගොනු ලැයිස්තුව) |
