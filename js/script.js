// --- Language Settings ---
// භාෂා: si = සිංහල, en = English, hi = हिन्दी (देवनागरी).
// හින්දි ක්‍රමය (gettext ආකාරය): කේතයේ ඇති ඉංග්‍රීසි පෙළම "යතුර" ලෙස යොදා lang/hi.js හි HI_DICT
// වෙතින් හින්දි පෙළ ලබා ගනී → පරිවර්තනයක් නැති තැනක ඉංග්‍රීසිය ස්වයංක්‍රීයව පෙනේ (ඇප් එක කැඩෙන්නේ නැත).
// lang/hi.js සහ pali-script.js load වන්නේ හින්දි තෝරාගත් අයට පමණි (අනෙක් අයට අමතර බරක් නැත).
// my = မြန်မာ (බුරුම): හින්දි ක්‍රමයමයි — lang/my.js හි MY_DICT (මාතෘකා / UI පෙළ), පාළිය බුරුම අකුරින් (pali-script.js 'mymr'),
//      දිගු අර්ථ පෙළ ඉංග්‍රීසියෙන්. බුරුම තේරූ විට මියන්මාර් උපෝසථ දින (mm-poya.js) ස්වයංක්‍රීයව යොදයි.
// th = ไทย (තායි): එම ක්‍රමයමයි — lang/th.js (TH_DICT), පාළිය තායි අකුරින් ('thai'); උපෝසථ දින ශ්‍රී ලංකා / තායි ලෙසම.
// zh = 简体中文 (චීන — සරල අකුරු): එම ක්‍රමයමයි — lang/zh.js (ZH_DICT). චීන අකුරුවලින් පාළි ශබ්ද නිවැරදිව ලිවිය නොහැකි නිසා
//      පාළිය රෝම (IAST) අකුරින්ම ('iast' — චීන ථෙරවාද වන්දනා පොත්වල සම්මතය); උපෝසථ දින ශ්‍රී ලංකා / තායි ලෙසම.
// vi = Tiếng Việt (වියට්නාම්): එම ක්‍රමයමයි — lang/vi.js (VI_DICT). වියට්නාම් භාෂාව ලතින් අකුරින් ලියන නිසා පාළියද
//      රෝම (IAST) අකුරින්ම ('iast' — වියට්නාම් ථෙරවාද (Nam tông) වන්දනා පොත්වල සම්මතය); උපෝසථ දින ශ්‍රී ලංකා / තායි ලෙසම.
    const APP_LANGS = ['si', 'en', 'hi', 'my', 'th', 'zh', 'vi'];
    const LANG_NAMES = { si: 'සිංහල', en: 'English', hi: 'हिन्दी', my: 'မြန်မာ', th: 'ไทย', zh: '简体中文', vi: 'Tiếng Việt' };
    const LANG_FILES = { hi: ['js/pali-script.js', 'lang/hi.js'], my: ['js/pali-script.js', 'lang/my.js'], th: ['js/pali-script.js', 'lang/th.js'], zh: ['js/pali-script.js', 'lang/zh.js'], vi: ['js/pali-script.js', 'lang/vi.js'] };
    const LANG_DICT = { hi: 'HI_DICT', my: 'MY_DICT', th: 'TH_DICT', zh: 'ZH_DICT', vi: 'VI_DICT' };   // ඉංග්‍රීසි යතුර → එම භාෂාවේ පෙළ
    const LANG_SCRIPT = { hi: 'deva', my: 'mymr', th: 'thai', zh: 'iast', vi: 'iast' };          // පාළිය ලියන අක්ෂර මාලාව
    let currentLang = localStorage.getItem('appLang') || 'en';
    if (APP_LANGS.indexOf(currentLang) < 0) currentLang = 'en';
    try { document.documentElement.lang = currentLang; } catch (e) {}
    // දැනට තෝරා ඇති භාෂාවේ පාළි අක්ෂර මාලාව ('deva' / 'mymr'), සිංහල / ඉංග්‍රීසි නම් null
    function trScript(l) { return LANG_SCRIPT[l || currentLang] || null; }

    // ඉංග්‍රීසි පෙළ → දැනට තෝරා ඇති භාෂාව (හින්දි නම් HI_DICT, බුරුම නම් MY_DICT; නැත්නම් ඉංග්‍රීසියම)
    function tx(s) {
        if (!LANG_DICT[currentLang] || s == null) return s;
        const D = window[LANG_DICT[currentLang]]; if (!D) return s;
        const v = D[s]; if (v != null) return v;
        const k = String(s).trim();
        if (k !== s && D[k] != null) return String(s).replace(k, D[k]);
        if (k.indexOf('\n') >= 0) {                     // පේළි කිහිපයක පෙළ: පේළියෙන් පේළිය
            let hit = false;
            const r = String(s).split('\n').map(function (p) { const t = p.trim(); if (t && D[t] != null) { hit = true; return p.replace(t, D[t]); } return p; });
            if (hit) return r.join('\n');
        }
        if (window.__i18nMiss) window.__i18nMiss[k] = 1;   // පරීක්ෂණ සඳහා: පරිවර්තනය නැති පෙළ
        return s;
    }
    // {0} {1} ආදිය සහිත පෙළ:  txf('{0} days to {1} Uposatha', 5, 'Full Moon')
    function txf(s) { const a = arguments; return String(tx(s)).replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); }
    // කෙටි මාස නාම (Jan, Feb …): ඉංග්‍රීසියේ "May" කෙටි හා දිගු දෙකම එකමයි. තායි වැනි භාෂාවල කෙටි රූපය වෙනස් නිසා ("พ.ค." / "พฤษภาคม")
    // එය "May (short)" යතුරෙන් ගනී; එම යතුර නැති භාෂාවලට සාමාන්‍ය "May" පරිවර්තනයමයි.
    function txMon3(m) { if (m !== 'May') return tx(m); const v = tx('May (short)'); return v === 'May (short)' ? tx('May') : v; }
    function isHindi() { return currentLang === 'hi'; }
    // තායි: 'th-TH' තනිවම බෞද්ධ (ථායි) වර්ෂ ගණනය යොදන නිසා ග්‍රෙගරියානු දින දර්ශනය බලහත්කාරයෙන්
    function langLocale() { return currentLang === 'si' ? 'si-LK' : currentLang === 'hi' ? 'hi-IN' : currentLang === 'my' ? 'my-MM' : currentLang === 'th' ? 'th-TH-u-ca-gregory' : currentLang === 'zh' ? 'zh-CN' : currentLang === 'vi' ? 'vi-VN' : 'en-US'; }
    // රෝම (IAST) පාළිය → හින්දියේදී දේවනාගරී / බුරුමයේදී බුරුම අකුරින් (අනෙක් භාෂාවලදී එලෙසම)
    function paliHi(s) { const sc = trScript(); return (sc && window.PaliScript) ? PaliScript.fromIAST(s, sc) : s; }
    // සිංහල අකුරු පාළිය → දේවනාගරී / බුරුම
    function paliSiHi(s) { const sc = trScript(); return (sc && window.PaliScript) ? PaliScript.convert(s, 'sinh', sc) : s; }
    // ---- Android ඇප් එක (Capacitor) ඇතුළේ පමණක් භාවිතා වේ — වෙබ් අඩවියට කිසිදු බලපෑමක් නැත ----
    function isNativeApp() {
        try { return !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform()); } catch (e) { return false; }
    }
    // Blob එකක් (JPG / PNG) ඇප් එකේ cache එකේ සුරකා Android "Share / Save" මෙනුව විවෘත කරයි
    function nativeShareFile(blob, name, title) {
        const PL = (window.Capacitor && Capacitor.Plugins) || {};
        if (!PL.Filesystem || !PL.Share) return Promise.reject(new Error('Capacitor plugins missing'));
        return new Promise(function (ok, no) {
            const r = new FileReader(); r.onload = function () { ok(String(r.result).split(',')[1]); }; r.onerror = no; r.readAsDataURL(blob);
        }).then(function (b64) {
            return PL.Filesystem.writeFile({ path: name, data: b64, directory: 'CACHE' });
        }).then(function (res) {
            return PL.Share.share({ title: title || name, dialogTitle: title || name, files: [res.uri] });
        }).catch(function (e) { if (!/cancel/i.test(String(e && (e.message || e)))) throw e; });
    }
    // ---- Windows ඇප් එක (Tauri) ඇතුළේ පමණක් ----
    function isDesktopApp() { return !!(window.__TAURI__ && window.__TAURI__.core); }
    // Blob එක Windows "Save as" කවුළුවෙන් සුරකියි (src-tauri/src/main.rs → save_file)
    function desktopSaveFile(blob, name) {
        return new Promise(function (ok, no) {
            const r = new FileReader(); r.onload = function () { ok(String(r.result).split(',')[1]); }; r.onerror = no; r.readAsDataURL(blob);
        }).then(function (b64) { return window.__TAURI__.core.invoke('save_file', { name: name, data: b64 }); });
    }
    // Windows ඇප් එකේ: බාහිර සබැඳි (වෙබ් අඩවි, mailto) පරිගණකයේ browser එකේ විවෘත කරයි
    if (isDesktopApp()) {
        document.addEventListener('click', function (e) {
            const a = e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
            const href = a.href || '';
            if (/^(https?:|mailto:)/i.test(href) && !/^https?:\/\/tauri\.localhost/i.test(href) && (a.target === '_blank' || !href.startsWith(location.origin))) {
                e.preventDefault(); e.stopImmediatePropagation();
                window.__TAURI__.core.invoke('open_url', { url: href }).catch(function (err) { console.error('open_url:', err); });
            }
        }, true);
    }
    // Android ඇප් එක: ඉහළ (status) හා පහළ (navigation) තීරු ඇප් එකේ තේමාවේ වර්ණයට
    function syncAppBars() {
        if (!isNativeApp()) return;
        const AB = Capacitor.Plugins && Capacitor.Plugins.AppBars; if (!AB) return;
        const dark = document.body.classList.contains('dark-mode');
        // වර්ණ තේමා (theme.js) meta theme-color එකේ තේමාවේ වර්ණය ලියයි — තීරු එයට ගැළපේ
        const m = document.querySelector('meta[name="theme-color"]');
        const meta = m && /^#[0-9a-f]{6}$/i.test((m.content || '').trim()) ? m.content.trim() : '';
        try { AB.setColors({ color: meta || (dark ? '#0A0C1C' : '#F5EDDA'), dark: dark }).catch(function () {}); } catch (e) {}
    }
    window.addEventListener('themechange', function () { syncAppBars(); });
    function langReady(l) { return !LANG_DICT[l] || !!(window[LANG_DICT[l]] && window.PaliScript); }
    function loadLang(l, cb) {
        const files = (LANG_FILES[l] || []).slice();
        (function next() {
            if (langReady(l)) return cb(true);
            const f = files.shift(); if (!f) return cb(false);
            const sc = document.createElement('script');
            sc.src = f; sc.onload = next; sc.onerror = function () { cb(false); };
            document.head.appendChild(sc);
        })();
    }

    // මෙනු තීරුවේ භාෂා බොත්තමේ (සිං / en) සක්‍රිය භාෂාව highlight කිරීම
    function syncLangPill() {
        document.querySelectorAll('#bnLang .lang-opt').forEach(function (el) {
            el.classList.toggle('on', el.getAttribute('data-l') === currentLang);
        });
    }
    document.addEventListener('DOMContentLoaded', syncLangPill);

    const i18n = {
        si: {
            title: "බුද්ධ වර්ෂය", dateLabel: "දිනය තෝරන්න ( ක්‍රි.ව) ⇓", atikkanta: "අතික්කන්ත\n(ඉකුත් වූ)", avasittha: "අවසිට්ඨ\n(ඉතිරි)",
            langBtn: "English 🇦🇺",sunMenu: "අරුණ | මධ්‍යහ්නය ☀️", poyaMenu: "පොහොය දින🌛", vasMenu: "වස් කාලය ⛈️", calcMenu: "📖 ගණනය", navSun: "අරුණ", navPoya: "උපෝසථ", navVas: "වස්", navChant: "සජ්ඣායනා", navCalc: "ගණනය", navMore: "තව", navSettings: "සැකසුම්", langLbl: "භාෂාව", darkLbl: "අඳුරු තිරය", lightLbl: "ආලෝකමත් තිරය", infoLbl: "තොරතුරු", contactMenu: "ℹ️ තොරතුරු", poyaTitle: " උපෝසථ දින ලැයිස්තුව ",darkMode: "අඳුරු තිරය 🌑",lightMode: "ආලෝකමත් තිරය💡",yearLabel: "වර්ෂය",monthLabel: "මාසය",dayLabel: "දිනය",   
            vasTitle: "", contactTitle: " තොරතුරු සහ බාගත කිරීම්", poyaSuffix: " පෝය",
            vas1: "පෙරවස් සමාදන්වීම", vas2: "පෙරවස් පවාරණය", vas3: "පසුවස් සමාදන්වීම", vas4: "පසුවස් පවාරණය",
            stSamadan: "පෙරවස් සමාදන් වන දිනය", stPavToday: "පෙරවස් පවාරණ දිනය", stPavTomorrow: "හෙට පෙරවස් පවාරණ දිනය",
            animals: ["සප්ප","අස්ස","අජ","කපි","කුක්කුට","සෝන","සූකර","මුසික"," වසභ","ව්‍යග්ග","සස","නාග"],
            seasons: { Hemanta: "හේමන්ත", Gimhana: "ගිම්හාන", Vassana: "වස්සාන", ReHemanta: "නැවත හේමන්ත" },
            paksha: { Kāla: " කාල පක්ඛෙ", Sukka: "සුක්ක පක්ඛෙ" },
            week: ["රවිවාරං","චන්දවාරං","භුම්මවාරං","බුධවාරං","ගුරුවාරං","සුක්කවාරං","සෝරවාරං"],
            paliTemplate: (a, s, m, p, t, w) => `අයං\n${a} සංවච්ඡරෙ\n${s} උතු අස්මිං උතුම්හි\n${m} මාසස්ස\n${p}\n${t}\n${w}\nඉදන්ති දට්ඨබ්බං.`
        },
        en: {
            title: "Buddhist Era", dateLabel: "Select Date (C.E.) ⇓", atikkanta: "Atikkanta\n(Elapsed)", avasittha: "Avasiṭṭha\n(remaining)",
            langBtn: "සිංහල 🇱🇰", sunMenu: "Dawn | Noon ☀️", poyaMenu: " Uposatha Days🌛", vasMenu: "Vassa Season ⛈️", calcMenu: "📖 Calculation", navSun: "Sun", navPoya: "Uposatha", navVas: "Vassa", navChant: "Chanting", navCalc: "Calculate", navMore: "More", navSettings: "Settings", langLbl: "Language", darkLbl: "Dark Mode", lightLbl: "Light Mode", infoLbl: "Info", contactMenu: "ℹ️ Info", poyaTitle: " Uposatha Calendar",darkMode: "Dark Mode 🌑",lightMode: "Light Mode 💡",yearLabel: "Year",monthLabel: "Month",dayLabel: "Day",
            vasTitle: "", contactTitle: "Contact & Downloads", poyaSuffix: "",
            vas1: "Entering the Early Rains Retreat", vas2: "Early Vassa Pavāraṇā", vas3: "Entering the Late Rains Retreat ", vas4: "Late Vassa Pavāraṇā ",
            stSamadan: "Day of Entering the Early Rains Retreat", stPavToday: "Early Vassa Pavāraṇā Day", stPavTomorrow: "Tomorrow is Early Vassa Pavāraṇā Day",
            animals: ["Sappa","Assa","Aja","Kapi","Kukkuṭa","Sona","Sūkara","Musika"," Vasabha","Vyaggha","Sasa","Nāga"],
            seasons: { Hemanta: "Hemanta", Gimhana: "Gimhāna", Vassana: "Vassāna", ReHemanta: "Late Hemanta" },
            paksha: { Kāla: "Kāla pakkhe", Sukka: "Sukka pakkhe" },
            week: ["Ravivāraṃ","Candavāraṃ","Bhummavāraṃ","Budhavāraṃ","Guruvāraṃ","Sukkavāraṃ","Soravāraṃ"],
            paliTemplate: (a, s, m, p, t, w) => `Ayaṃ\n${a} saṃvacchare\n${s} utu asmiṃ utumhi\n${m} māsassa\n${p}\n${t}\n${w}\nidanti daṭṭhabbaṃ.`
        }
    };
    // හින්දි / බුරුම: ඉංග්‍රීසි වගුවෙන්ම සාදයි — UI පෙළ HI_DICT / MY_DICT වෙතින්, පාළි වචන දේවනාගරී / බුරුම අකුරින්
    function buildHiI18n(lg) {
        lg = lg || 'hi';
        const e = i18n.en, h = {};
        if (!langReady(lg)) { i18n[lg] = e; return; }
        const keep = currentLang; currentLang = lg;
        try {
            for (const k in e) if (typeof e[k] === 'string') h[k] = tx(e[k]);
            h.animals = e.animals.map(paliHi);
            h.week = e.week.map(paliHi);
            h.seasons = { Hemanta: paliHi(e.seasons.Hemanta), Gimhana: paliHi(e.seasons.Gimhana), Vassana: paliHi(e.seasons.Vassana), ReHemanta: tx(e.seasons.ReHemanta) };
            h.paksha = { Kāla: paliHi(e.paksha.Kāla), Sukka: paliHi(e.paksha.Sukka) };
            h.paliTemplate = function () { return paliHi(e.paliTemplate.apply(null, arguments)); };
        } finally { currentLang = keep; }
        i18n[lg] = h;
    }
    buildHiI18n('hi');
    buildHiI18n('my');
    buildHiI18n('th');
    buildHiI18n('zh');
    buildHiI18n('vi');

// Poya chain overrides 1900-3000
// රීතිය: ඕනෑම පෝයන් දෙකක් අතර පරතරය 14 හෝ 15 පමණි. 14 වන්නේ සෘතුවේ 3 සහ 7 පමණි;
// ගිම්හාන 7 වන පෝය 14→15 (+1) වසර 5 කට පමණ වරක්. ඉතිරි ඒවා ඔබේ අත්සන් කළ දින පමණි.
const manualOverrides = {
    "1903-06-23": "1903-06-24",
    "1910-07-05": "1910-07-06",
    "1914-06-21": "1914-06-22",
    "1919-06-26": "1919-06-27",
    "1926-07-08": "1926-07-09",
    "1929-07-05": "1929-07-06",
    "1935-06-29": "1935-06-30",
    "1941-06-22": "1941-06-23",
    "1946-06-27": "1946-06-28",
    "1951-07-02": "1951-07-03",
    "1956-07-06": "1956-07-07",
    "1960-06-22": "1960-06-23",
    "1965-06-27": "1965-06-28",
    "1971-06-21": "1971-06-22",
    "1978-07-03": "1978-07-04",
    "1981-06-30": "1981-07-01",
    "1987-06-24": "1987-06-25",
    "1990-06-21": "1990-06-22",
    "1998-06-22": "1998-06-23",
    "2003-06-27": "2003-06-28",
    "2008-07-01": "2008-07-02",
    "2013-07-06": "2013-07-07",
    "2017-06-22": "2017-06-23",
    "2021-07-08": "2021-07-09",
    "2025-06-24": "2025-06-25",
    "2032-07-06": "2032-07-07",
    "2035-07-04": "2035-07-05",    
    "2043-07-05": "2043-07-06",
    "2046-07-02": "2046-07-03",
    "2052-06-25": "2052-06-26",
    "2060-06-26": "2060-06-27",
    "2063-06-24": "2063-06-25",
    "2070-07-06": "2070-07-07",
    "2074-06-22": "2074-06-23",
    "2079-06-27": "2079-06-28",
    "2085-06-20": "2085-06-21",
    "2089-07-06": "2089-07-07",
    "2095-06-30": "2095-07-01",
    "2101-06-24": "2101-06-25",
    "2104-06-21": "2104-06-22",
    "2111-07-04": "2111-07-05",
    "2115-06-20": "2115-06-21",
    "2122-07-02": "2122-07-03",
    "2126-06-18": "2126-06-19",
    "2131-06-23": "2131-06-24",
    "2136-06-27": "2136-06-28",
    "2141-07-02": "2141-07-03",
    "2147-06-26": "2147-06-27",
    "2150-06-23": "2150-06-24",
    "2157-07-05": "2157-07-06",
    "2162-06-10": "2162-06-11",
    "2166-06-26": "2166-06-27",
    "2173-07-08": "2173-07-09",
    "2177-06-24": "2177-06-25",
    "2184-07-06": "2184-07-07",
    "2188-06-22": "2188-06-23",
    "2193-06-27": "2193-06-28",
    "2199-06-21": "2199-06-22",
    "2202-06-19": "2202-06-20",
    "2209-07-01": "2209-07-02",
    "2212-06-28": "2212-06-29",
    "2218-06-22": "2218-06-23",
    "2224-06-15": "2224-06-16",
    "2228-07-01": "2228-07-02",
    "2234-06-25": "2234-06-26",
    "2239-06-30": "2239-07-01",
    "2245-06-23": "2245-06-24",
    "2248-06-20": "2248-06-21",
    "2255-07-03": "2255-07-04",
    "2261-06-26": "2261-06-27",
    "2264-06-23": "2264-06-24",
    "2271-07-06": "2271-07-07",
    "2274-07-03": "2274-07-04",
    "2280-06-26": "2280-06-27",
    "2286-06-20": "2286-06-21",
    "2291-06-25": "2291-06-26",
    "2296-06-29": "2296-06-30",
    "2301-07-05": "2301-07-06",
    "2305-06-21": "2305-06-22",
    "2310-06-26": "2310-06-27",
    "2316-06-19": "2316-06-20",
    "2322-06-13": "2322-06-14",
    "2326-06-29": "2326-06-30",
    "2332-06-22": "2332-06-23",
    "2335-06-20": "2335-06-21",
    "2343-06-21": "2343-06-22",
    "2348-06-25": "2348-06-26",
    "2353-06-30": "2353-07-01",
    "2358-07-05": "2358-07-06",
    "2362-06-21": "2362-06-22",
    "2369-07-03": "2369-07-04",
    "2372-06-30": "2372-07-01",
    "2378-06-24": "2378-06-25",
    "2385-07-06": "2385-07-07",
    "2388-07-03": "2388-07-04",
    "2394-06-27": "2394-06-28",
    "2397-06-24": "2397-06-25",
    "2405-06-25": "2405-06-26",
    "2408-06-22": "2408-06-23",
    "2415-07-05": "2415-07-06",
    "2419-06-21": "2419-06-22",
    "2424-06-25": "2424-06-26",
    "2431-07-08": "2431-07-09",
    "2434-07-05": "2434-07-06",
    "2440-06-28": "2440-06-29",
    "2446-06-22": "2446-06-23",
    "2450-07-08": "2450-07-09",
    "2456-07-01": "2456-07-02",
    "2461-07-06": "2461-07-07",
    "2465-06-22": "2465-06-23",
    "2470-06-27": "2470-06-28",
    "2476-06-20": "2476-06-21",
    "2481-06-25": "2481-06-26",
    "2486-06-30": "2486-07-01",
    "2492-06-23": "2492-06-24",
    "2495-06-21": "2495-06-22",
    "2502-07-04": "2502-07-05",
    "2507-06-09": "2507-06-10",
    "2511-06-25": "2511-06-26",
    "2518-07-07": "2518-07-08",
    "2522-06-23": "2522-06-24",
    "2529-07-05": "2529-07-06",
    "2533-06-21": "2533-06-22",
    "2538-06-26": "2538-06-27",
    "2545-07-08": "2545-07-09",
    "2548-07-05": "2548-07-06",
    "2554-06-29": "2554-06-30",
    "2557-06-26": "2557-06-27",
    "2563-06-20": "2563-06-21",
    "2569-06-13": "2569-06-14",
    "2575-07-07": "2575-07-08",
    "2579-06-23": "2579-06-24",
    "2584-06-27": "2584-06-28",
    "2590-06-21": "2590-06-22",
    "2595-06-26": "2595-06-27",
    "2600-07-01": "2600-07-02",
    "2606-06-25": "2606-06-26",
    "2609-06-22": "2609-06-23",
    "2616-07-04": "2616-07-05",
    "2619-07-02": "2619-07-03",
    "2626-06-14": "2626-06-15",
    "2631-06-19": "2631-06-20",
    "2636-06-23": "2636-06-24",
    "2641-06-28": "2641-06-29",
    "2646-07-03": "2646-07-04",
    "2652-06-26": "2652-06-27",
    "2655-06-24": "2655-06-25",
    "2662-07-06": "2662-07-07",
    "2667-06-11": "2667-06-12",
    "2671-06-27": "2671-06-28",
    "2677-06-20": "2677-06-21",
    "2681-07-06": "2681-07-07",
    "2688-06-18": "2688-06-19",
    "2693-06-23": "2693-06-24",
    "2698-06-28": "2698-06-29",
    "2703-07-04": "2703-07-05",
    "2707-06-20": "2707-06-21",
    "2712-06-24": "2712-06-25",
    "2717-06-29": "2717-06-30",
    "2723-06-23": "2723-06-24",
    "2727-06-09": "2727-06-10",
    "2733-07-02": "2733-07-03",
    "2739-06-26": "2739-06-27",
    "2742-06-23": "2742-06-24",
    "2750-06-24": "2750-06-25",
    "2753-06-21": "2753-06-22",
    "2760-07-03": "2760-07-04",
    "2765-07-08": "2765-07-09",
    "2769-06-24": "2769-06-25",
    "2776-07-06": "2776-07-07",
    "2779-07-04": "2779-07-05",
    "2785-06-27": "2785-06-28",
    "2791-06-21": "2791-06-22",
    "2795-07-07": "2795-07-08",
    "2801-06-30": "2801-07-01",
    "2806-07-05": "2806-07-06",
    "2810-06-21": "2810-06-22",
    "2815-06-26": "2815-06-27",
    "2821-06-19": "2821-06-20",
    "2826-06-24": "2826-06-25",
    "2831-06-29": "2831-06-30",
    "2837-06-22": "2837-06-23",
    "2841-07-08": "2841-07-09",
    "2847-07-02": "2847-07-03",
    "2853-06-25": "2853-06-26",
    "2856-06-22": "2856-06-23",
    "2863-07-05": "2863-07-06",
    "2867-06-21": "2867-06-22",
    "2872-06-25": "2872-06-26",
    "2878-06-19": "2878-06-20",
    "2883-06-24": "2883-06-25",
    "2890-07-06": "2890-07-07",
    "2893-07-03": "2893-07-04",
    "2899-06-27": "2899-06-28",
    "2902-06-25": "2902-06-26",
    "2909-07-07": "2909-07-08",
    "2914-06-12": "2914-06-13",
    "2920-07-05": "2920-07-06",
    "2924-06-21": "2924-06-22",
    "2929-06-26": "2929-06-27",
    "2935-06-20": "2935-06-21",
    "2940-06-24": "2940-06-25",
    "2945-06-29": "2945-06-30",
    "2951-06-23": "2951-06-24",
    "2954-06-20": "2954-06-21",
    "2961-07-02": "2961-07-03",
    "2964-06-29": "2964-06-30",
    "2971-06-12": "2971-06-13",
    "2976-06-16": "2976-06-17",
    "2981-06-21": "2981-06-22",
    "2986-06-26": "2986-06-27",
    "2991-07-01": "2991-07-02",
    "2997-06-24": "2997-06-25",
};

const DISPLAY_DAY_ADJUST_MS = -1 * 24 * 60 * 60 * 1000;
const SL_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function slYear(dateObj) { return new Date(dateObj.getTime() + SL_OFFSET_MS).getUTCFullYear(); }
function slMonth(dateObj) { return new Date(dateObj.getTime() + SL_OFFSET_MS).getUTCMonth(); }
function slDay(dateObj) { return new Date(dateObj.getTime() + SL_OFFSET_MS).getUTCDate(); }
function fmtISO(dateObj) {
    let d = new Date(dateObj.getTime() + SL_OFFSET_MS);
    let y = d.getUTCFullYear(), m = String(d.getUTCMonth() + 1).padStart(2, '0'), dd = String(d.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${dd}`;
}
function parseISO(s) {
    let p = s.split('-');
    return new Date(Date.UTC(parseInt(p[0]), parseInt(p[1]) - 1, parseInt(p[2])));
}

function detectPoyaType(dateObj) {
    let searchStart = new Date(dateObj.getTime() - (3 * 24 * 60 * 60 * 1000));
    let fullMoon = Astronomy.SearchMoonPhase(180, searchStart, 7);
    let newMoon = Astronomy.SearchMoonPhase(0, searchStart, 7);
    let diffFull = fullMoon ? Math.abs(fullMoon.date - dateObj) : Infinity;
    let diffNew = newMoon ? Math.abs(newMoon.date - dateObj) : Infinity;
    return (diffFull < diffNew) ? 'full' : 'new';
}


function getPoyaTimes(dateObj) {
    let searchStart = new Date(dateObj.getTime() - (3 * 24 * 60 * 60 * 1000));
    let fullMoon = Astronomy.SearchMoonPhase(180, searchStart, 7);
    let newMoon = Astronomy.SearchMoonPhase(0, searchStart, 7);
    let diffFull = fullMoon ? Math.abs(fullMoon.date - dateObj) : Infinity;
    let diffNew = newMoon ? Math.abs(newMoon.date - dateObj) : Infinity;

    let type, endTime, beginAngle;
    if (diffFull < diffNew) {
        type = 'full'; endTime = fullMoon.date; beginAngle = 168;
    } else {
        type = 'new'; endTime = newMoon.date; beginAngle = 348;
    }

    let beginSearchStart = new Date(endTime.getTime() - 2 * 24 * 60 * 60 * 1000);
    let beginResult = Astronomy.SearchMoonPhase(beginAngle, beginSearchStart, 5);
    let beginTime = beginResult ? beginResult.date : endTime;

    return { type, beginTime, endTime };
}


const POYA_PHASE_BOUNDARIES = [
    { beginAngle: 84,  endAngle: 96,  phase: 'firstQuarter' },
    { beginAngle: 168, endAngle: 180, phase: 'fullMoon' },
    { beginAngle: 264, endAngle: 276, phase: 'lastQuarter' },
    { beginAngle: 348, endAngle: 0,   phase: 'newMoon' }
];

const POYA_PHASE_NAMES = {
    firstQuarter: { si: 'පුර අටවක', en: 'First Quarter' },
    fullMoon:     { si: 'පසළොස්වක', en: 'Full Moon' },
    lastQuarter:  { si: 'අව අටවක', en: 'Last Quarter' },
    newMoon:      { si: 'අමාවක', en: 'New Moon' }
};


function getPoyaEventsForDate(dateObj) {
    const dayStart = new Date(dateObj); dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
    const searchStart = new Date(dayStart.getTime() - 3 * 24 * 60 * 60 * 1000);

    let beginEvent = null, endEvent = null;

    POYA_PHASE_BOUNDARIES.forEach(b => {
        let beginResult = Astronomy.SearchMoonPhase(b.beginAngle, searchStart, 10);
        if (beginResult && beginResult.date >= dayStart && beginResult.date < dayEnd) {
            beginEvent = { phase: b.phase, time: beginResult.date };
        }
        let endResult = Astronomy.SearchMoonPhase(b.endAngle, searchStart, 10);
        if (endResult && endResult.date >= dayStart && endResult.date < dayEnd) {
            endEvent = { phase: b.phase, time: endResult.date };
        }
    });

    return { beginEvent, endEvent };
}


function fmtTime12hLocal(dateObj, isSinhala) {
    if (!dateObj) return '';
    let hours = dateObj.getHours();
    let minutes = dateObj.getMinutes();
    const isPM = hours >= 12;
    hours = hours % 12;
    hours = hours ? hours : 12;
    let mm = minutes < 10 ? '0' + minutes : minutes;
    if (isSinhala) {
        const marker = isPM ? 'අ.භා' : 'පූ.භා';
        return `${marker} ${hours}.${mm}`;
    }
    const ampm = isPM ? 'PM' : 'AM';
    return `${hours}:${mm} ${ampm}`;
}

function _findEsalaTargetRaw(year) {
    let d = new Date(Date.UTC(year, 5, 1));
    let candidates = [];
    for (let i = 0; i < 4; i++) {
        let fm = Astronomy.SearchMoonPhase(180, d, 35);
        candidates.push(fm.date);
        d = new Date(fm.date.getTime() + 20 * 24 * 60 * 60 * 1000);
    }
    let leap = candidates.find(dt => {
        let m = slMonth(dt), dd = slDay(dt), y = slYear(dt);
        return y === year && ((m === 6 && dd >= 25) || (m === 7 && dd <= 4));
    });
    let normal = candidates.find(dt => {
        let m = slMonth(dt), y = slYear(dt);
        return y === year && m === 6;
    });
    return leap || normal;
}

function _isLeapGimhanaYearRaw(year) {
    let d = new Date(Date.UTC(year, 5, 1));
    let candidates = [];
    for (let i = 0; i < 4; i++) {
        let fm = Astronomy.SearchMoonPhase(180, d, 35);
        candidates.push(fm.date);
        d = new Date(fm.date.getTime() + 20 * 24 * 60 * 60 * 1000);
    }
    return !!candidates.find(dt => {
        let m = slMonth(dt), dd = slDay(dt), y = slYear(dt);
        return y === year && ((m === 6 && dd >= 25) || (m === 7 && dd <= 4));
    });
}


function resolveEsalaGap(prevDate) {
    let est14 = new Date(prevDate.getTime() + 14 * 24 * 60 * 60 * 1000);
    let est15 = new Date(prevDate.getTime() + 15 * 24 * 60 * 60 * 1000);
    let searchStart = new Date(prevDate.getTime() + 8 * 24 * 60 * 60 * 1000);
    let nm = Astronomy.SearchMoonPhase(0, searchStart, 20);
    if (!nm) return { date: est14, days: 14 };
    let diff14 = Math.abs(nm.date - est14), diff15 = Math.abs(nm.date - est15);
    return (diff14 <= diff15) ? { date: est14, days: 14 } : { date: est15, days: 15 };
}

const CURATED_THROUGH_YEAR = 3000;

const _esalaCache = {}, _leapCache = {};
function findEsalaTarget(year) {
    if (!(year in _esalaCache)) _esalaCache[year] = _findEsalaTargetRaw(year);
    return _esalaCache[year];
}
function isLeapGimhanaYear(year) {
    if (!(year in _leapCache)) _leapCache[year] = _isLeapGimhanaYearRaw(year);
    return _leapCache[year];
}


// ගිම්හාන සෘතුව අධික මාසයක් (පෝය 10ක්) ඇති වසරක්ද යන්න තීරණය කිරීම.
// පෝය දාමයෙන්ම (14/15 රටාව + manualOverrides) ගිම්හාන 8 වන පෝය දිනය ගණනය කර
// එය ඇසළ පුරපසළොස්වක (target) ට ආසන්න නම් සාමාන්‍ය (8), නැතිනම් අධික (10) ලෙස සලකයි.
// (පෙර: ජූලි 25 - අගෝ 4 කවුළුව පමණක් බැලූ නිසා, දාමය හා සීමා දිනයන්හිදී අසමාන වූ අතර මාස නාම 1 කින් ගිලිහුණි.)
function isLeapGimhanaChain(hemantaEndDate) {
    const DAY = 24 * 60 * 60 * 1000;
    let date = hemantaEndDate;
    let prevPos = 8;                       // හේමන්ත 8
    for (let i = 1; i <= 8; i++) {
        const days = (prevPos === 3 || prevPos === 7) ? 14 : 15;
        date = new Date(date.getTime() + days * DAY);
        const est = new Date(date.getTime() + DISPLAY_DAY_ADJUST_MS);
        const key = fmtISO(est);
        if (manualOverrides[key]) {
            date = new Date(date.getTime() + (parseISO(manualOverrides[key]).getTime() - est.getTime()));
        }
        prevPos = i;
    }
    const target = findEsalaTarget(slYear(hemantaEndDate));
    if (!target) return isLeapGimhanaYear(slYear(hemantaEndDate));
    return Math.abs(date - target) >= 2 * DAY;
}

const MONTH_CYCLE_SINHALA = ["ඵුස්ස", "මාඝ", "ඵග්ගුන", "චිත්ත", "වේසාඛ", "ජෙට්ඨ", "ආසාළ්හ", "සාවන", "පොට්ඨපාද", "අස්සයුජ", "කත්තික", "මාඝසිර"];

const SEED_DATE = new Date(Date.UTC(1899, 11, 3, 12, 0, 0)); // 1899-12-03 අමාවක (හේමන්ත 1)
const SEED_SEASON = 'hemanta';
const SEED_POS = 1;
const SEED_MONTH_IDX = 11; // හේමන්ත 1 (අමාවක) = මාඝසිර (idx 11) – සෘතු ස්ථානයට අනුව

const MIN_YEAR = 1900;
const MAX_YEAR = 3000;

const seasonNameMap = { hemanta: "හේමන්ත", gimhana: "ගිම්හාන", vassana: "වස්සාන" };
const typeNameMap = { full: "පසළොස්වක", new: "අමාවක" };

let poyaList = [];
let vesakDates = {};
let poyaListComputedUpToYear = MIN_YEAR - 1;

// poyaList දිනය අනුව ඇණවුම් කර ඇත → binary search (O(log n)); 27k ඇතුළත් කිරීම් වලදී Date parse නොකර ඉක්මනින් සොයයි
function _pLowerBound(pred) {          // pred(p) අසත්‍යයෙන් සත්‍යයට මාරුවන පළමු දර්ශකය
    let lo = 0, hi = poyaList.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (pred(poyaList[mid])) hi = mid; else lo = mid + 1; }
    return lo;
}
function _pFirstFrom(i, fn) { for (; i < poyaList.length; i++) if (fn(poyaList[i])) return poyaList[i]; return undefined; }
function _pLastBefore(i, fn) { for (i = i - 1; i >= 0; i--) if (fn(poyaList[i])) return poyaList[i]; return null; }

let _chainState = null; // { currentDate, season, posInSeason, isFirst, monthIdx, thisGimhanaLeap }

// ---- උපෝසථ දින "කලාපය" (region) ----
// 'lk' = ශ්‍රී ලංකා / තායි (ඉහත දාමය — කිසිදු වෙනසක් නැත),  'mm' = මියන්මාර් (mm-poya.js).
// poyaList, vesakDates ආදී ගෝලීය අගයන් සක්‍රිය කලාපයේ ඒවාය; කලාපය මාරු කළ විට එක් එක් කලාපයේ දත්ත / cache වෙන වෙනම තබාගනී.
let poyaRegion = 'lk';
const _poyaStore = {};
function setPoyaRegion(r) {
    r = (r === 'mm' && window.MMPoya) ? 'mm' : (r === 'th') ? 'th' : 'lk';
    if (r === poyaRegion) return false;
    _poyaStore[poyaRegion] = { list: poyaList, upTo: poyaListComputedUpToYear, chain: _chainState, vesak: vesakDates, vassa: Object.assign({}, _vassaCache) };
    const s = _poyaStore[r] || { list: [], upTo: MIN_YEAR - 1, chain: null, vesak: {}, vassa: {} };
    poyaList = s.list; poyaListComputedUpToYear = s.upTo; _chainState = s.chain; vesakDates = s.vesak;
    for (const k in _vassaCache) delete _vassaCache[k];
    Object.assign(_vassaCache, s.vassa);
    poyaRegion = r;
    return true;
}
// fn() ක්‍රියාත්මක වන අතරතුර පමණක් වෙනත් කලාපයක් (උපෝසථ පිටුවේ රට බොත්තම සඳහා) — ප්‍රධාන පිටුවට බලපෑමක් නැත
function withPoyaRegion(r, fn) {
    const keep = poyaRegion; setPoyaRegion(r);
    try { return fn(); } finally { setPoyaRegion(keep); }
}
// භාෂාවට අනුව ප්‍රධාන පිටුවේ කලාපය: බුරුම = මියන්මාර්, තායි = 'th' (ශ්‍රී ලංකා / තායි දින + තායි මාස නාම), අනෙක් = ශ්‍රී ලංකා / තායි
function langPoyaRegion(l) { l = l || currentLang; return l === 'my' ? 'mm' : l === 'th' ? 'th' : 'lk'; }

// ---- තායි ('th'): පෝය දින, සෘතු ශ්‍රී ලංකා / තායි ලැයිස්තුවමයි; අධික වර්ෂයේ (ගිම්හානයේ පෝය 10) මාස නාම පමණක් තායි ක්‍රමයට ----
// ශ්‍රී ලංකා ක්‍රමය: අධිවේසාඛ → වේසාඛ → ජෙට්ඨ → ආසාළ්හ   (අධි මාසය වෙසක්ට පෙර — මාස 13 අවසන් වන වර්ෂයට)
// තායි ක්‍රමය:     වේසාඛ → ජෙට්ඨ → පඨමාසාළ්හ → දුතියාසාළ්හ   (ආසාළ්හ දෙවරක් — වෙසක්ට පසු, මාස 13 ඊළඟ වර්ෂයට)
// ඒ නිසා වර්ෂය මාරුවන වෙසක් = තායි "වේසාඛ" පසළොස්වක, සහ සෑම වර්ෂයකම පළමු මාසය ජෙට්ඨ (මියන්මාර් ක්‍රමය මෙන්ම).
const TH_LEAP_NAME = { 'අධිවේසාඛ': 'වේසාඛ', 'වේසාඛ': 'ජෙට්ඨ', 'ජෙට්ඨ': 'පඨමාසාළ්හ', 'ආසාළ්හ': 'දුතියාසාළ්හ' };
function extendTHPoyaTo(uptoYear) {
    const sl = withPoyaRegion('lk', function () { extendPoyaDataTo(uptoYear); return poyaList; });
    for (let i = poyaList.length; i < sl.length; i++) {
        const p = sl[i];
        let m = p.m;
        if (p.r === "ගිම්හාන" && TH_LEAP_NAME[m]) {
            let leap = (m === 'අධිවේසාඛ');                      // එම ගිම්හාන සෘතුවේ අධිවේසාඛ තිබේද (පෙරට බලයි)
            for (let k = i - 1; !leap && k >= 0 && sl[k].r === "ගිම්හාන"; k--) if (sl[k].m === 'අධිවේසාඛ') leap = true;
            if (leap) m = TH_LEAP_NAME[m];
        }
        poyaList.push(m === p.m ? p : { d: p.d, r: p.r, t: p.t, m: m });
    }
    poyaListComputedUpToYear = uptoYear;
    for (let y = MIN_YEAR; y <= uptoYear; y++) {
        if (vesakDates[y]) continue;
        const v = findVesakFM(y);
        if (v) vesakDates[y] = v;
    }
}

// මියන්මාර්: mm-poya.js මගින් පෝය ලැයිස්තුව දිගු කරයි; වෙසක් = එම වර්ෂයේ කසුන් (වේසාඛ) පසළොස්වක
// (කසුන් පසළොස්වක අප්‍රේල් 22 – ජූනි 10 අතර ඕනෑම දිනයක විය හැක).
function extendMMPoyaTo(uptoYear) {
    MMPoya.extend(poyaList, uptoYear, '1899-01-01');
    while (poyaList.length && +poyaList[poyaList.length - 1].d.slice(0, 4) > MAX_YEAR) poyaList.pop();
    poyaListComputedUpToYear = uptoYear;
    for (let y = MIN_YEAR - 1; y <= uptoYear; y++) {
        if (vesakDates[y]) continue;
        const v = findVesakFM(y);
        if (v) vesakDates[y] = v;
    }
}

function extendPoyaDataTo(uptoYear) {
    uptoYear = Math.min(uptoYear, MAX_YEAR);
    if (uptoYear <= poyaListComputedUpToYear) return;
    if (poyaRegion === 'mm') return extendMMPoyaTo(uptoYear);
    if (poyaRegion === 'th') return extendTHPoyaTo(uptoYear);

    if (_chainState === null) {
        _chainState = {
            currentDate: SEED_DATE,
            season: SEED_SEASON,
            posInSeason: SEED_POS,
            isFirst: true,
            monthIdx: SEED_MONTH_IDX,
            thisGimhanaLeap: false
        };
    }
    let s = _chainState;

    while (slYear(s.currentDate) <= uptoYear) {
        let prevPoyaDate = s.currentDate; 
        if (!s.isFirst) {
            let isChatPos = (s.posInSeason === 3 || s.posInSeason === 7);
            let days = isChatPos ? 14 : 15;
            s.currentDate = new Date(s.currentDate.getTime() + days * 24 * 60 * 60 * 1000);
        }
        s.isFirst = false;

        let type = (s.posInSeason % 2 === 0) ? 'full' : 'new'; // අමාවක = ඔත්තේ ස්ථාන, පසළොස්වක = ඉරට්ටේ ස්ථාන (Astronomy ඇමතුම් නැත)

        let estimatedDisplayDate = new Date(s.currentDate.getTime() + DISPLAY_DAY_ADJUST_MS);
        let isoKey = fmtISO(estimatedDisplayDate);
        if (manualOverrides[isoKey]) {

            let correctedDisplay = parseISO(manualOverrides[isoKey]);
            let deltaMs = correctedDisplay.getTime() - estimatedDisplayDate.getTime();
            s.currentDate = new Date(s.currentDate.getTime() + deltaMs);
        } else if (slYear(estimatedDisplayDate) > CURATED_THROUGH_YEAR && s.season === 'gimhana' && s.posInSeason === 7) {

            let resolved = resolveEsalaGap(prevPoyaDate);
            s.currentDate = new Date(prevPoyaDate.getTime() + resolved.days * 24 * 60 * 60 * 1000);
        }
        let displayDate = new Date(s.currentDate.getTime() + DISPLAY_DAY_ADJUST_MS);

        let monthName;
        if (s.season === 'gimhana' && s.thisGimhanaLeap && (s.posInSeason === 3 || s.posInSeason === 4)) {
            monthName = 'අධි' + MONTH_CYCLE_SINHALA[s.monthIdx];
        } else {
            monthName = MONTH_CYCLE_SINHALA[s.monthIdx];
        }

        let nextSeason, nextPos;
        if (s.season === 'hemanta' && s.posInSeason === 8) {
            nextSeason = 'gimhana'; nextPos = 1;
            s.thisGimhanaLeap = isLeapGimhanaChain(s.currentDate);
        } else if (s.season === 'gimhana') {
            let target = findEsalaTarget(slYear(s.currentDate));
            let isTarget = target && Math.abs(s.currentDate - target) < 2 * 24 * 60 * 60 * 1000;
            if (isTarget || s.posInSeason === 10) { nextSeason = 'vassana'; nextPos = 1; }
            else { nextSeason = 'gimhana'; nextPos = s.posInSeason + 1; }
        } else if (s.season === 'vassana' && s.posInSeason === 8) {
            nextSeason = 'hemanta'; nextPos = 1;
        } else if (s.season === 'vassana') {
            nextSeason = 'vassana'; nextPos = s.posInSeason + 1;
        } else {
            nextSeason = 'hemanta'; nextPos = s.posInSeason + 1;
        }

        if (slYear(displayDate) <= MAX_YEAR) {
            poyaList.push({
                d: fmtISO(displayDate),
                r: seasonNameMap[s.season],
                t: typeNameMap[type],
                m: monthName
            });
        }

        if (type === 'full') {
            let wasAdhiFull = (s.season === 'gimhana' && s.thisGimhanaLeap && s.posInSeason === 4);
            if (!wasAdhiFull) {
                s.monthIdx = (s.monthIdx + 1) % 12;
            }
        }

        s.season = nextSeason; s.posInSeason = nextPos;
    }

    poyaListComputedUpToYear = uptoYear;
   
    for (let y = MIN_YEAR; y <= poyaListComputedUpToYear; y++) {
        if (vesakDates[y]) continue;
        const v = findVesakFM(y);
        if (v) vesakDates[y] = v;
    }
}

// බුද්ධ වර්ෂය මාරුවන වෙසක් = එම ක්‍රි.ව. වර්ෂයේ "වේසාඛ" නමැති පසළොස්වක (අධික වර්ෂයේ අධිවේසාඛයට පසු එන සැබෑ වෙසක්).
// මෙම ක්‍රමයේ සෑම අධික වර්ෂයකම (ගිම්හානයේ පෝය 10) අධිවේසාඛ මාසය වෙසක් පෝයට පෙර යෙදෙන නිසා, අධි මාසය අවසන් වන
// බුද්ධ වර්ෂයට මාස 13 ක් වන අතර, සෑම වර්ෂයකම පළමු මාසය ජෙට්ඨ වේ.
// පෙර: මැයි 4 – ජූනි 4 කවුළුවෙන් පමණක් සෙවූ නිසා, වේසාඛ ජූනි 5/6 වූ වසර 41 කදී (උදා: 2020, 2039, 2058)
// අධිවේසාඛ ගෙන වර්ෂය මාසයක් කලින් මාරු වී, වර්ෂයේ පළමු මාසය වැරදියට "වේසාඛ" විය. (ඉතිරි වසර 1060 පෙර පරිදිමයි.)
// මියන්මාර් (mm-poya.js) සඳහාද එම රීතියමයි — කසුන් (වේසාඛ) පසළොස්වක (අප්‍රේල් 22 – ජූනි 10).
function findVesakFM(y) {
    const lo = `${y}-01-01`, hi = `${y}-12-31`;
    for (let i = _pLowerBound(p => p.d >= lo); i < poyaList.length && poyaList[i].d <= hi; i++) {
        if (poyaList[i].t === "පසළොස්වක" && poyaList[i].m === "වේසාඛ") return poyaList[i].d;
    }
    return null;
}

function ensurePoyaDataUpTo(year) {
    const target = Math.min(Math.max(year, MIN_YEAR), MAX_YEAR);
    extendPoyaDataTo(target);
}

// ---- දින සහායක ශ්‍රිත ----
// 'YYYY-MM-DD' → එම දිනයේ ප්‍රාදේශීය (local) මධ්‍යම රාත්‍රිය.
// new Date('YYYY-MM-DD') UTC ලෙස කියවෙන නිසා, UTC-ට පසුපස කාල කලාප (ඇමරිකාව ආදිය) වල දිනය එක දවසකින් පෙරට යයි; එය මෙයින් වළක්වයි.
function isoLocal(s) {
    if (typeof s !== 'string') return new Date(NaN);
    const a = s.split('-');
    return new Date(+a[0], +a[1] - 1, +a[2]);
}
// 'YYYY-MM-DD' + n දින → 'YYYY-MM-DD' (කාල කලාපයෙන් ස්වායත්ත)
function addDaysISO(iso, n) {
    const a = iso.split('-');
    const t = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2] + n));
    return t.getUTCFullYear() + '-' + String(t.getUTCMonth() + 1).padStart(2, '0') + '-' + String(t.getUTCDate()).padStart(2, '0');
}

// පෙරවස් සමාදන්වීම (ඇසළ පුරපසළොස්වකට පසුදා) සහ පෙරවස් පවාරණය (වස්සාන 6 වන පෝය = වප් පුරපසළොස්වක).
// නීති ස්ථාන openVasModal() / uposatha.js හි vasDates() හා සමානයි. නිවැරදි ප්‍රතිඵලය පමණක් cache කරයි.
const _vassaCache = {};
function getEarlyVassa(y) {
    if (_vassaCache[y]) return _vassaCache[y];
    const res = { samadan: null, pavarana: null };
    if (y < MIN_YEAR || y > MAX_YEAR) return res;
    ensurePoyaDataUpTo(y + 1);
    const from = y + '-01-01', to = y + '-12-31';
    let lastGim = null, vasCount = 0;
    for (let i = _pLowerBound(p => p.d >= from); i < poyaList.length && poyaList[i].d <= to; i++) {
        const p = poyaList[i];
        if (p.r === "ගිම්හාන") lastGim = p;
        else if (p.r === "වස්සාන" && ++vasCount === 6) res.pavarana = p.d;
    }
    if (lastGim) res.samadan = addDaysISO(lastGim.d, 1);
    if (res.samadan && res.pavarana) _vassaCache[y] = res;
    return res;
}

function scheduleBackgroundPoyaExtension() {
    if (poyaListComputedUpToYear >= MAX_YEAR) return;
    // පෙර: සෑම idle ඇමතුමකදීම වසර 15ක් එකවර ගණනය (දුරකථනයක දී එක් දිගු කාර්යයක් ≈ 0.2–0.5s → scroll/touch හිරවීම).
    // දැන්: වසරෙන් වසර ගණනය කරමින් idle කාලය (deadline) ඉතිරි නම් පමණක් ඉදිරියට යයි; ප්‍රතිඵල එලෙසම.
    const step = (deadline) => {
        let n = 0;
        do {
            extendPoyaDataTo(poyaListComputedUpToYear + 1);
            n++;
        } while (
            poyaListComputedUpToYear < MAX_YEAR && n < 15 &&
            (deadline && typeof deadline.timeRemaining === 'function' ? deadline.timeRemaining() > 6 : n < 2)
        );
        if (poyaListComputedUpToYear < MAX_YEAR) {
            scheduleNext();
        }
    };
    function scheduleNext() {
        if (typeof requestIdleCallback === 'function') {
            requestIdleCallback(step, { timeout: 500 });
        } else {
            setTimeout(step, 30);
        }
    }
    scheduleNext();
}

setPoyaRegion(langPoyaRegion());
ensurePoyaDataUpTo(slYear(new Date()) + 1);
scheduleBackgroundPoyaExtension();
    const tithiPaliS = ["","පඨමං","දුතියං","තතියං","චතුත්ථං","පඤ්චමං","ඡට්ඨමං","සත්තමං","අට්ඨමං","නවමං","දසමං","එකාදසමං","ද්වාදසමං","තෙරසමං","චුද්දසමං","පණ්ණරසමං"];
    const tithiPaliE = ["","Paṭhamaṃ","Dutiyaṃ","Tatiyaṃ","Catutthaṃ","Pañcamaṃ","Chaṭṭhamaṃ","Sattamaṃ","Aṭṭhamaṃ","Navamaṃ","Dasamaṃ","Ekādasamaṃ","Dvādasamaṃ","Terasamaṃ","Cuddasamaṃ","Paṇṇarasamaṃ"];

    function toggleMenu() {
        const d = document.getElementById("myDropdown");
        d.style.display = (d.style.display === "block") ? "none" : "block";
    }
    function closeMenu() {
        const d = document.getElementById("myDropdown");
        if (d) d.style.display = "none";
    }

   
    window.onclick = function(event) {
        if (!event.target.closest('.nav-more-btn')) {
            closeMenu();
        }
    }

    // භාෂා තේරීම: toggleLanguage() → භාෂා ලැයිස්තුව;  toggleLanguage('hi') → එම භාෂාවට මාරු වේ
    function openLangPicker() {
        let p = document.getElementById('langPick');
        if (!p) {
            p = document.createElement('div'); p.id = 'langPick'; p.setAttribute('role', 'dialog');
            p.innerHTML = '<div class="lp-bg"></div><div class="lp-box">' + APP_LANGS.map(function (k) {
                return '<button type="button" class="lp-opt" data-l="' + k + '" lang="' + k + '">' + LANG_NAMES[k] + '</button>'; }).join('') + '</div>';
            p.addEventListener('click', function (e) {
                const b = e.target.closest ? e.target.closest('.lp-opt') : null;
                if (b) window.toggleLanguage(b.getAttribute('data-l')); else closeLangPicker();
            });
            document.body.appendChild(p);
        }
        p.querySelectorAll('.lp-opt').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-l') === currentLang); b.disabled = false; });
        // භාෂා බොත්තමට ඉහළින්, එහි වම් කෙළවරට පෙළගස්වා (තිරයෙන් පිටතට නොයන ලෙස) පෙන්වයි
        const box = p.querySelector('.lp-box'), btn = document.querySelector('#bottomNav .bn-first');
        p.classList.add('on');
        const vw = window.innerWidth, vh = window.innerHeight, bw = box.offsetWidth;
        let r = btn ? btn.getBoundingClientRect() : { left: 12, right: 54, top: vh - 70, width: 42 };
        if (!r.width) r = { left: 12, right: 54, top: vh - 70, width: 42 };
        const cx = r.left + r.width / 2;
        const left = Math.max(12, Math.min(cx - 22, vw - bw - 12));
        box.style.left = left + 'px';
        box.style.bottom = (vh - r.top + 10) + 'px';
        box.style.setProperty('--lp-ax', Math.max(12, Math.min(cx - left - 6, bw - 24)) + 'px');
        box.style.setProperty('--lp-ox', (cx - left) + 'px');
        box.style.animation = 'none'; void box.offsetWidth; box.style.animation = '';
        const on = p.querySelector('.lp-opt.on'); if (on) try { on.focus({ preventScroll: true }); } catch (e) {}
        if (!p._wired) {
            p._wired = true;
            window.addEventListener('resize', closeLangPicker);
            document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLangPicker(); });
        }
    }
    function closeLangPicker() { const p = document.getElementById('langPick'); if (p) p.classList.remove('on'); }

    function toggleLanguage(l) {
        if (typeof l !== 'string') { if (typeof window.openSettings === 'function') window.openSettings(); else openLangPicker(); return; }
        if (APP_LANGS.indexOf(l) < 0 || l === currentLang) { closeLangPicker(); return; }
        if (!langReady(l)) {
            const b = document.querySelector('#langPick .lp-opt[data-l="' + l + '"]'); if (b) b.disabled = true;
            loadLang(l, function (ok) {
                if (b) b.disabled = false;
                if (ok) window.toggleLanguage(l);
                else alert(currentLang === 'si' ? 'භාෂා ගොනුව ලබා ගත නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කරන්න.' : 'Could not load the language file. Please check your connection.');
            });
            return;
        }
        closeLangPicker();
        currentLang = l;
        localStorage.setItem('appLang', currentLang);
        try { document.documentElement.lang = currentLang; } catch (e) {}
        if (LANG_DICT[l]) buildHiI18n(l);
        setPoyaRegion(langPoyaRegion(l));   // බුරුම → මියන්මාර් උපෝසථ දින; අනෙක් භාෂා → ශ්‍රී ලංකා / තායි
        updateUI();
        calculateAll();    
        updateSunTimes(); 

    if (typeof updateSinhalaAstroDate === "function") {
        updateSinhalaAstroDate();
    }
}
    function updateUI() {
    const t = i18n[currentLang];
    const isDark = document.body.classList.contains('dark-mode');

    document.getElementById('ui-title').innerHTML = t.title;
    document.getElementById('ui-label-date').innerText = t.dateLabel;
    document.getElementById('ui-label-year').innerText = t.yearLabel;
    document.getElementById('ui-label-month').innerText = t.monthLabel;
    document.getElementById('ui-label-day').innerText = t.dayLabel;
    document.getElementById('ui-menu-sun').innerText = t.navSun;
    document.getElementById('ui-menu-poya').innerText = t.navPoya;
    document.getElementById('ui-menu-vas').innerText = t.navVas;
    const calcItem = document.getElementById('ui-menu-calc');
    if (calcItem) calcItem.innerText = t.navCalc;
    const chantItem = document.getElementById('ui-menu-chant');
    if (chantItem) chantItem.innerText = t.navChant;
    const moreItem = document.getElementById('ui-menu-more');
    if (moreItem) moreItem.innerText = t.navMore;
    document.getElementById('ui-menu-contact').innerText = t.infoLbl;
    const setItem = document.getElementById('ui-menu-settings');
    if (setItem) setItem.innerText = t.navSettings || 'Settings';
    
    const darkBtn = document.getElementById('ui-dark-lbl');
    if (darkBtn) {
        darkBtn.innerText = isDark ? t.lightLbl : t.darkLbl;
    }

    syncLangPill();

    const langBtn = document.getElementById('ui-lang-lbl');
    if (langBtn) {
        langBtn.innerText = t.langLbl;
    }

    document.getElementById('ui-poya-title').innerText = t.poyaTitle;
    document.getElementById('ui-vas-title').innerText = t.vasTitle;
    document.getElementById('ui-label-atikkanta').innerText = t.atikkanta;
    document.getElementById('ui-label-avasittha').innerText = t.avasittha;

    const shortY = currentLang === 'si' ? 'ව' : tx('Y');
    const shortM = currentLang === 'si' ? 'මා' : tx('M');
    const shortD = currentLang === 'si' ? 'දි' : tx('D');
    const okBtn = document.getElementById('ui-wheel-ok'); if (okBtn) okBtn.innerText = currentLang === 'si' ? 'හරි' : tx('OK');
    const locBtn = document.getElementById('getLocationBtn'); if (locBtn) locBtn.innerText = '📍 ' + (currentLang === 'si' ? 'ස්ථානය ලබාගන්න' : tx('Get My Location'));

    document.getElementById('ui-short-y1').innerText = shortY;
    document.getElementById('ui-short-m1').innerText = shortM;
    document.getElementById('ui-short-d1').innerText = shortD;
    document.getElementById('ui-short-y2').innerText = shortY;
    document.getElementById('ui-short-m2').innerText = shortM;
    document.getElementById('ui-short-d2').innerText = shortD;
    
}

function openPoyaModal() { 
    closeMenu(); 
    document.getElementById("poyaModal").style.display = "flex"; 
    
    renderPoyaList(); 
    
    setTimeout(() => {
        const nextPoyaElement = document.getElementById("next-poya-item");
        const scrollContainer = document.getElementById("poyaListContent");
        
        if (nextPoyaElement && scrollContainer) {
            const topPos = nextPoyaElement.offsetTop;
            scrollContainer.scrollTo({
                top: topPos - 140, 
                behavior: 'smooth'
            });
        }
    }, 500); 
}

function openVasModal() { 
    closeMenu();
    document.getElementById("vasModal").style.display = "flex"; 
}

function closeModal(id) { 
    document.getElementById(id).style.display = "none"; 
}


function renderPoyaList() {
    const container = document.getElementById("poyaListContent");
    const t = i18n[currentLang];
    const today = new Date().toISOString().split('T')[0];
    const selYear = new Date(document.getElementById('inputDate').value).getFullYear();
    ensurePoyaDataUpTo(selYear + 1);

    let html = `<div style='text-align:center; font-size: 1.3em; font-weight:bold; color:var(--gold); margin-bottom:15px; border-bottom: 2px solid #eee; padding-bottom:5px;'>${selYear} ${t.poyaTitle}</div>`;
    
    const yearPoyas = poyaList.filter(p => p.d.startsWith(selYear));
    
  
    if (yearPoyas.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:20px; color:#888;">දත්ත නොමැත / No Data</div>`;
        return;
    }

    
    const nextPoya = yearPoyas.find(p => p.d >= today);
    const nextPoyaDate = nextPoya ? nextPoya.d : null;

    const earlyHemantha = yearPoyas.filter(p => p.r === "හේමන්ත" && new Date(p.d).getMonth() < 6);
    let startCount = 8 - earlyHemantha.length + 1;
    let poyaCounters = { "හේමන්ත": startCount, "ගිම්හාන": 1, "වස්සාන": 1, "නැවත හේමන්ත": 1 };
    let lastDisplayedSeason = "";

    const firstPoyaIndexOfYear = poyaList.findIndex(p => p.d.startsWith(selYear));
    let lastPoyaDateObj = null;

    if (firstPoyaIndexOfYear > 0) {
        lastPoyaDateObj = new Date(poyaList[firstPoyaIndexOfYear - 1].d);
    }

    yearPoyas.forEach(p => {
        let dt = new Date(p.d);
        let rawSeason = p.r;
        
        if (rawSeason === "හේමන්ත" && dt.getMonth() >= 10) rawSeason = "නැවත හේමන්ත";
        
        let countInSeason = poyaCounters[rawSeason];
        poyaCounters[rawSeason]++;

        let seasonKey = Object.keys(i18n.si.seasons).find(k => i18n.si.seasons[k] === rawSeason) || "Hemanta";
        let displaySeasonName = t.seasons[seasonKey];

        if (lastDisplayedSeason !== displaySeasonName) {
            lastDisplayedSeason = displaySeasonName;
            html += `<div class="season-banner">${displaySeasonName}</div>`;
        }

        let currentPoyaDateObj = new Date(p.d); 
        let poyaType = "";

        if (lastPoyaDateObj) {
            let diffInTime = currentPoyaDateObj.getTime() - lastPoyaDateObj.getTime();
            let diffInDays = Math.round(diffInTime / (1000 * 3600 * 24));

            if (diffInDays === 14) {
                poyaType = (currentLang === 'si' ? "චාතුද්දසී" : paliHi("Cātuddasī"));
            } else if (diffInDays === 15) {
                poyaType = (currentLang === 'si' ? "පණ්ණරසී" : paliHi("Paṇṇarasī"));
            } else {
                poyaType = "Error"; 
                isError = true;
            }
        } else {
            poyaType = "Error"; 
            isError = true;
        }

        lastPoyaDateObj = currentPoyaDateObj;

        let poyaNameDisplay = p.t;
        if (currentLang !== 'si') {
            poyaNameDisplay = poyaNameDisplay
                .replace("පසළොස්වක", tx("Full Moon"))
                .replace("අමාවක", " " + tx("New Moon"));
        }

        
        const isNextPoya = (p.d === nextPoyaDate);
        const isFullMoon = p.t.includes("පසළොස්වක");
        const isNewMoon = p.t.includes("අමාවක");

        let poyaClass = "";
        let scrollIdAttribute = ""; 
        if (isNextPoya) {
            poyaClass = "next-poya-bg"; 
            scrollIdAttribute = 'id="next-poya-item"';
        } else if (isFullMoon) {
            poyaClass = "full-moon-bg";
        } else if (isNewMoon) {
            poyaClass = "new-moon-bg";
        }
               
        const sinhalaMonths = [
            "ජනවාරි", "පෙබරවාරි", "මාර්තු", "අප්‍රේල්", "මැයි", "ජූනි", 
            "ජූලි", "අගෝස්තු", "සැප්තැම්බර්", "ඔක්තෝබර්", "නොවැම්බර්", "දෙසැම්බර්"
        ];

        let displayDate = currentLang === 'si' 
            ? sinhalaMonths[dt.getMonth()] + " " + dt.getDate() 
            : currentLang === 'zh' ? (dt.getMonth() + 1) + "月" + dt.getDate() + "日"     // චීන: 11月18日
            : dt.getDate() + " " + dt.toLocaleString(langLocale(), { month: 'long' });
       
        html += `
            <div ${scrollIdAttribute} class="list-item ${poyaClass}">
                <div style="display: flex; flex-direction: column;">
                    <span style="font-weight: bold; color: var(--text); font-size: 1.05em;">
                        ${countInSeason}. ${displayDate}
                    </span>
                    <span class="poya-name">
                        ${poyaNameDisplay}${t.poyaSuffix} 
                    </span>
                </div>
                <div style="text-align: right;">
                    <span class="poya-tag" style="background: ${poyaType.includes("චාතුද්දසී") || poyaType.includes("Cātuddasī") ? '#c62828' : 'var(--orange)'};">
                        ${poyaType}
                    </span>
                </div>
            </div>`;
    });
 

    container.innerHTML = html;
}

    function openVasModal() {
    closeMenu(); 
    document.getElementById("vasModal").style.display = "flex";
    const t = i18n[currentLang];
    const d = new Date(document.getElementById('inputDate').value);
    const y = d.getFullYear();
    ensurePoyaDataUpTo(y + 1);

    const yearPoyas = poyaList.filter(p => p.d.startsWith(y));
    const gim = yearPoyas.filter(p => p.r === "ගිම්හාන");
    const vas = yearPoyas.filter(p => p.r === "වස්සාන");
    
    let p1="-", p2="-", p3="-", p4="-";
    const opt = { year:'numeric', month:'numeric', day:'numeric' };
    
    if(gim.length > 0) { 
        let d1 = new Date(gim[gim.length-1].d); 
        d1.setDate(d1.getDate()+1); 
        p1 = d1.toLocaleDateString(langLocale(), opt); 
    }
    if(vas.length >= 6) p2 = new Date(vas[5].d).toLocaleDateString(langLocale(), opt);
    if(vas.length >= 2) { 
        let d3 = new Date(vas[1].d); 
        d3.setDate(d3.getDate()+1); 
        p3 = d3.toLocaleDateString(langLocale(), opt); 
    }
    if(vas.length >= 8) p4 = new Date(vas[7].d).toLocaleDateString(langLocale(), opt);

    
    document.getElementById("vasContent").innerHTML = `
        <div class="vas-card">
            <span class="vas-label">${t.vas1}</span>
            <span class="vas-date-badge">${p1}</span>
        </div>
        <div class="vas-card">
            <span class="vas-label">${t.vas2}</span>
            <span class="vas-date-badge">${p2}</span>
        </div>
        <div class="vas-card">
            <span class="vas-label">${t.vas3}</span>
            <span class="vas-date-badge">${p3}</span>
        </div>
        <div class="vas-card">
            <span class="vas-label">${t.vas4}</span>
            <span class="vas-date-badge">${p4}</span>
        </div>
    `;
}

function calculateAll() {
    const t = i18n[currentLang];
    const ds = document.getElementById('inputDate').value;
    if (!ds) return;
    
    const d = isoLocal(ds);
    const time = d.getTime(); 
    const y = d.getFullYear();
    ensurePoyaDataUpTo(y + 1);

    const vD = isoLocal(vesakDates[y] || `${y}-05-01`).getTime();
    const bY = (time <= vD) ? (y + 543) : (y + 544);

    const iT = _pLowerBound(p => isoLocal(p.d).getTime() >= time);
    const lastFullMoon = _pLastBefore(iT, p => p.t === "පසළොස්වක");
    let tithi = lastFullMoon ? Math.round((time - isoLocal(lastFullMoon.d).getTime()) / 86400000) : 1;
    if(tithi === 0) tithi = 1;

    const nextA = _pFirstFrom(iT, p => p.t === "අමාවක");
    const nextF = _pFirstFrom(iT, p => p.t === "පසළොස්වක");
    let paksha = (nextA && (!nextF || isoLocal(nextA.d).getTime() <= isoLocal(nextF.d).getTime())) ? t.paksha.Kāla : t.paksha.Sukka;

    const lastV = time <= vD ? y-1 : y;
    const lastVD = isoLocal(vesakDates[lastV]).getTime();
    const nextVD = isoLocal(vesakDates[lastV+1]).getTime();
    const totM = Math.round((nextVD - lastVD) / 2551442400);

    
    const nextFT = _pFirstFrom(iT, p => p.t === "පසළොස්වක");
    let bM = nextFT ? Math.round((isoLocal(nextFT.d).getTime() - lastVD) / 2551442400) : 1;
    bM = (bM <= 0) ? totM : (bM > totM ? totM : bM);

    const nextP = poyaList[iT];

    const _iD = _pLowerBound(p => p.d >= ds);
    const todayP = (poyaList[_iD] && poyaList[_iD].d === ds) ? poyaList[_iD] : undefined;
    let poyaName = "";
    if (todayP) {
        if (currentLang !== 'si') {
            poyaName = (todayP.t === "පසළොස්වක") ? tx("Full Moon") : tx("New Moon");
        } else {
            poyaName = todayP.t;
        }
    }
    document.getElementById('poyaStatus').innerText = poyaName ? poyaName + t.poyaSuffix : "";

    const monthMap = {
        "මාඝ": "Māgha", "ඵග්ගුන": "Phagguna", "චිත්ත": "Citta",
        "අධිවේසාඛ": "Adhivesākha", "වේසාඛ": "Vesākha", "ජෙට්ඨ": "Jeṭṭha",
        "ආසාළ්හ": "Āsāḷha", "පඨමාසාළ්හ": "Paṭhamāsāḷha", "දුතියාසාළ්හ": "Dutiyāsāḷha", "සාවන": "Sāvana", "පොට්ඨපාද": "Poṭṭhapāda",
        "අස්සයුජ": "Assayuja", "කත්තික": "Kattika", "මාඝසිර": "Māghasira", "ඵුස්ස": "Phussa"
    };

  
    const nextSeasonEntry = poyaList[iT];
    const rawS = nextSeasonEntry ? nextSeasonEntry.r : "හේමන්ත";
    
    const seasonKey = Object.keys(i18n.si.seasons).find(k => i18n.si.seasons[k] === rawS);
    const displayS = t.seasons[seasonKey];

    
    const animal = t.animals[bY % 12];

    const sMonth = nextP ? nextP.m : "වේසාඛ"; 
    const displayMonth = (currentLang === 'si') ? sMonth
        : (monthMap[sMonth] ? paliHi(monthMap[sMonth]) : (trScript() ? paliSiHi(sMonth) : sMonth));

    let paliIndex = tithi; 
    let finalPaksha = paksha; 

    const lastAmavaka = _pLastBefore(iT, p => p.t === "අමාවක");

    if (finalPaksha === t.paksha.Sukka && lastAmavaka) {
        const amavakaDate = isoLocal(lastAmavaka.d);
        amavakaDate.setHours(0,0,0,0);
        
        const diffTime = d.getTime() - amavakaDate.getTime();
        paliIndex = Math.round(diffTime / (1000 * 60 * 60 * 24));
    }

    if (paliIndex <= 0) paliIndex = 1;

        const tithiWord = currentLang === 'si' 
        ? (tithiPaliS[paliIndex] || "පණ්ණරසමං") 
        : paliHi(tithiPaliE[paliIndex] || "Paṇṇarasamaṃ");

    const weekDay = t.week[d.getDay()];

    
    document.getElementById('bYear').innerText = bY;
    document.getElementById('bMonth').innerText = bM;
    document.getElementById('bDay').innerText = tithi;
    document.getElementById('paliDisplay').innerText = t.paliTemplate(animal, displayS, displayMonth, finalPaksha, tithiWord, weekDay);

    const _iN = _pLowerBound(p => { let pDate = isoLocal(p.d); pDate.setHours(0,0,0,0); return pDate >= d; });
    let nextPoya = poyaList[_iN];

    
    let nextFullMoon = _pFirstFrom(_iN, p => p.t.includes("පසළොස්වක"));

    let currentAvasitthaD = 0;
    let poyaMessage = "";
    let isPoyaDay = false;
    let statusAvasitthaD = 0; 

    if (nextPoya) {
        let targetD = isoLocal(nextPoya.d);
        targetD.setHours(0,0,0,0);
        statusAvasitthaD = Math.round((targetD.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));

if (statusAvasitthaD === 0) {
    isPoyaDay = true;
    // ප්‍රධාන කවුන්ටරයේ පෝය දිනයේදී නිශ්චිත තිථි නාමය (අමාවක/පසළොස්වක) වෙනුවට
    // "උපෝසථ දිනය" ලෙසම පෙන්වයි - දෙකේදීම (අමාවක සහ පසළොස්වක) එකම ලෙබලය.
    poyaMessage = (currentLang === 'si') ? "උපෝසථ දිනය" : tx("Uposatha Day");
} else {
    if (currentLang === 'si') {
        
        if (statusAvasitthaD === 1) {
            poyaMessage = "හෙට උපෝසථ දිනය";
        } else {
            poyaMessage = `උපෝසථයට තව දින - ${statusAvasitthaD}`;
        }
    } else {
        
        let poyaNameEN = tx(nextPoya.t.replace("පසළොස්වක", "Full Moon").replace("අමාවක", "New Moon"));
        if (statusAvasitthaD === 1) {
            poyaMessage = txf('Tomorrow is {0} Uposatha Day', poyaNameEN);
        } else {
            poyaMessage = txf('{0} days to {1} Uposatha', statusAvasitthaD, poyaNameEN);
        }
    }
}

}
if (nextFullMoon) {
        let fullMoonD = isoLocal(nextFullMoon.d);
        fullMoonD.setHours(0,0,0,0);
        currentAvasitthaD = Math.round((fullMoonD.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
    }

    // ---- පෙරවස් සමාදන්වීම / පවාරණය මුල් පිටුවේ දැක්වීම ----
    // · පෙරවස් සමාදන් වන දිනය (ඇසළ පෝයට පසුදා)     → "පෙරවස් සමාදන් වන දිනය"   ("හෙට ..." ලෙස කලින් නොපෙන්වයි - එදිනට උපෝසථ දිනය පෙන්වීමට)
    // · පෙරවස් පවාරණ දිනය (උපෝසථ දිනයමයි)            → "පෙරවස් පවාරණ දිනය", පෙර දින "හෙට පෙරවස් පවාරණ දිනය"
    // පසුවස් සමාදන්වීම / පවාරණය මුල් පිටුවේ නොපෙන්වයි.
    let vassaKind = '';
    const vassa = getEarlyVassa(y);
    if (vassa.samadan === ds) vassaKind = 'samadan';
    else if (vassa.pavarana === ds) vassaKind = 'pavToday';
    else if (vassa.pavarana && vassa.pavarana === addDaysISO(ds, 1)) vassaKind = 'pavTomorrow';
    if (vassaKind) {
        poyaMessage = vassaKind === 'samadan' ? t.stSamadan : (vassaKind === 'pavToday' ? t.stPavToday : t.stPavTomorrow);
    }

    const poyaDisplayElement = document.getElementById("poyaStatus"); 
    if (poyaDisplayElement) {
        if (isPoyaDay || vassaKind === 'samadan') {
            poyaDisplayElement.innerText = poyaMessage; 
            poyaDisplayElement.style.setProperty('color', '#c62828', 'important');
        } else {
            poyaDisplayElement.innerText = poyaMessage; 
            if (statusAvasitthaD > 0) {
                poyaDisplayElement.style.setProperty('color', '#2dbd6e', 'important');
            } else {
                poyaDisplayElement.style.setProperty('color', 'var(--text)', 'important');
            }
        }
        poyaDisplayElement.style.fontWeight = "bold";
    }

    
    document.getElementById('atikkantaY').innerText = bY - 1;
    document.getElementById('atikkantaM').innerText = bM - 1;
    document.getElementById('atikkantaD').innerText = tithi - 1;

    document.getElementById('avasitthaY').innerText = 5000 - bY;
    document.getElementById('avasitthaM').innerText = totM - bM;
    document.getElementById('avasitthaD').innerText = currentAvasitthaD;

    // ---- සජ්ඣායනය (buddha-recitation.js) සඳහා ගණනය කළ අගයන් බෙදා ගැනීම ----
    window.BuddhaState = {
        dateStr: ds, weekIdx: d.getDay(),
        bY: bY, bM: bM, bD: tithi, totM: totM,
        atk: { y: bY - 1, m: bM - 1, d: tithi - 1 },
        avs: { y: 5000 - bY, m: totM - bM, d: currentAvasitthaD },
        animalIdx: bY % 12, season: seasonKey, monthSi: sMonth,
        paksha: (finalPaksha === t.paksha.Sukka) ? 'sukka' : 'kāla',
        tithi: Math.max(1, Math.min(15, paliIndex)), isPoya: isPoyaDay
    };

    document.getElementById('ui-label-atikkanta').innerText = t.atikkanta;
    document.getElementById('ui-label-avasittha').innerText = t.avasittha;
}

function toggleDarkMode() {
    // වර්ණ තේමා (theme.js): අවසන් වරට තෝරාගත් ලා තේමාව ↔ අඳුරු තේමාව
    if (window.AppTheme) { window.AppTheme.toggle(); return; }
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    syncAppBars();
    
    
    if (typeof updateUI === "function") {
        updateUI(); 
    }
}

function updateDarkModeBtnText() {
    const btn = document.getElementById('ui-dark-lbl');
    if (btn) {
        const t = i18n[currentLang];
        const isDark = document.body.classList.contains('dark-mode');
        btn.innerText = isDark ? t.lightLbl : t.darkLbl;
    }
}
let userLatitude = null;
let userLongitude = null;

// සිංහල නොවන (English / हिन्दी) පිරිසැලසුම — හින්දි පෙළ tx() මගින් ලැබේ
function isEnglish() {
    return typeof currentLang !== 'undefined' && currentLang !== 'si';
}

document.addEventListener("DOMContentLoaded", function() {
    localStorage.removeItem('selectedCalendarDate');

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    syncAppBars();
    
    if (typeof updateDarkModeBtnText === "function") updateDarkModeBtnText();
    if (typeof updateUI === "function") updateUI();
    
    const sunDateInput = document.getElementById('sunDateInput');
    if (sunDateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        sunDateInput.value = `${yyyy}-${mm}-${dd}`;

        sunDateInput.addEventListener('change', function() {
            localStorage.setItem('selectedMoonPageDate', sunDateInput.value); 
            updateSunTimes(); 
        });
    }
    
    
    checkAndLoadSavedLocation();
    resetToToday();

  
    if (typeof updateSinhalaAstroDate === "function") {
        updateSinhalaAstroDate();
    }
}); 
function checkAndLoadSavedLocation() {
    const statusText = document.getElementById('locationStatus');
    
    const savedLat = localStorage.getItem('userLat');
    const savedLng = localStorage.getItem('userLng');
    const savedLocName = localStorage.getItem('userLocName');

    if (savedLat && savedLng) {        
        userLatitude = parseFloat(savedLat);
        userLongitude = parseFloat(savedLng);

        if (statusText) {
            const latFmt = userLatitude.toFixed(4);
            const lngFmt = userLongitude.toFixed(4);
            
            if (savedLocName) {
                statusText.innerHTML = isEnglish()
                    ? `📍 ${tx("Location")}: <b>${savedLocName}</b><br><span class="loc-coords">(${latFmt}°, ${lngFmt}°)</span>`
                    : `📍 ස්ථානය: <b>${savedLocName}</b><br><span class="loc-coords">(${latFmt}°, ${lngFmt}°)</span>`;
            } else {
                statusText.innerHTML = isEnglish()
                    ? `📍 ${tx("Location")}: <b>${latFmt}°, ${lngFmt}°</b>`
                    : `📍 ස්ථානය: <b>${latFmt}°, ${lngFmt}°</b>`;
            }
        }

        if (typeof updateSunTimes === "function") updateSunTimes();
    } else {
        if (statusText) {
            statusText.innerText = isEnglish()
                ? "ℹ️ " + tx("Please click the 'Get My Location' button.")
                : "ℹ️ කරුණාකර 'Get My Location' බොත්තම ඔබන්න.";
        }
    }
}

// fetchLocationAndSunData() දැන් location.js තුළ පවතී (index.html හි script.js ට පසුව load වේ)

function showCoordinatesOnly(statusText) {
    if (!statusText) return;
    const lat = userLatitude || localStorage.getItem('userLat');
    const lng = userLongitude || localStorage.getItem('userLng');
    
    if (lat && lng) {
        const latFmt = parseFloat(lat).toFixed(4);
        const lngFmt = parseFloat(lng).toFixed(4);
        statusText.innerHTML = isEnglish()
            ? `📍 ${tx("Location")}: <b>${latFmt}°, ${lngFmt}°</b>`
            : `📍 ස්ථානය: <b>${latFmt}°, ${lngFmt}°</b>`;
    } else {
        statusText.innerText = isEnglish()
            ? "ℹ️ " + tx("Please click the 'Get My Location' button.")
            : "ℹ️ කරුණාකර 'Get My Location' බොත්තම ඔබන්න.";
    }
}

// -------------------------------------------------------------------
// විශේෂ තිථි 4 (පුර අටවක/පසළොස්වක/අව අටවක/අමාවක) ආරම්භය/අවසානය
// තෝරාගත් දිනය තුළ වැටේද කියා සොයාගැනීමට. Astronomy engine එකේ මෙය
// සෘජුවම කරන function එකක් නැති නිසා (SearchSunMoonAngle නොමැත),
// Astronomy.MoonPhase() එකෙන්ම manual bisection search එකක් හදාගෙන ඇත.
// -------------------------------------------------------------------

// -------------------------------------------------------------------
// සෑම දිනකටම නොව - "පුර අටවක" (84°), "පසළොස්වක" (168°→180°), "අව අටවක"
// (264°→276°), "අමාවක" (348°→360°) යන විශේෂ තිථි 4 ආරම්භ/අවසන් වන මොහොත
// තෝරාගත් දිනය (midnight-to-midnight) තුළ වැටේද කියා පමණක් සොයාගනී.
// එම විශේෂ තිථියක ආරම්භය/අවසානය සමහරවිට කලින්/පසු දිනයට වැටිය හැකි නිසා,
// එදිනට අදාළ කොටස පමණක් (ලබන හෝ ගෙවෙන) මෙයින් ස්වයංක්‍රීයව හඳුනාගැනේ.
// -------------------------------------------------------------------
const SPECIAL_TITHI_BEGIN_ANGLES = [84, 168, 264, 348];  // පුර අටවක, පසළොස්වක, අව අටවක, අමාවක ආරම්භය
const SPECIAL_TITHI_END_ANGLES = [96, 180, 276, 0];      // ඒවායේම අවසානය (0 = 360°)

function findCrossingBetween(target, sampleA, sampleB) {
    let lo = sampleA.d, hi = sampleB.d;
    let baseline = sampleA.unwrapped;
    function unwrappedAngle(d) {
        let ang = Astronomy.MoonPhase(Astronomy.MakeTime(d));
        while (ang - baseline > 180) ang -= 360;
        while (ang - baseline < -180) ang += 360;
        return ang;
    }
    let fLo = unwrappedAngle(lo) - target;
    for (let k = 0; k < 40; k++) {
        let mid = new Date((lo.getTime() + hi.getTime()) / 2);
        let fMid = unwrappedAngle(mid) - target;
        if ((fMid < 0) === (fLo < 0)) { lo = mid; fLo = fMid; } else { hi = mid; }
    }
    return new Date((lo.getTime() + hi.getTime()) / 2);
}

// එකම දිනය සඳහා ප්‍රතිඵලය මතක තබා ගනී (sun page විවෘත කිරීමේදී මෙය 2–3 වතාවක් ඇමතුණි).
// ගණනය කිරීම වෙනස් නැත: ප්‍රතිඵලය dayStart මත පමණක් රඳා පවතින නිසා cache එකෙන් එම අගයම ලැබේ.
var _tithiDayCache = _tithiDayCache || new Map();
function findSpecialTithiEventsForDay(dayStart) {
    if (!_tithiDayCache) _tithiDayCache = new Map();
    const key = dayStart.getTime();
    let r = _tithiDayCache.get(key);
    if (!r) {
        r = _findSpecialTithiEventsForDayRaw(dayStart);
        if (_tithiDayCache.size >= 400) _tithiDayCache.delete(_tithiDayCache.keys().next().value);
        _tithiDayCache.set(key, r);
    }
    const cp = d => (d instanceof Date ? new Date(d.getTime()) : d);
    return { beginTime: cp(r.beginTime), endTime: cp(r.endTime) };
}

function _findSpecialTithiEventsForDayRaw(dayStart) {
    function rawAngle(d) { return Astronomy.MoonPhase(Astronomy.MakeTime(d)); }
    const dayEnd = new Date(dayStart.getTime() + 24 * 3600000);
    const winStart = new Date(dayStart.getTime() - 8 * 3600000);
    const winEnd = new Date(dayEnd.getTime() + 8 * 3600000);

    const samples = [];
    for (let t = winStart.getTime(); t <= winEnd.getTime(); t += 2 * 3600000) {
        samples.push({ d: new Date(t), raw: null });
    }
    samples.forEach(s => { s.raw = rawAngle(s.d); });

    let unwrapped = [samples[0].raw];
    for (let i = 1; i < samples.length; i++) {
        let prev = unwrapped[i - 1];
        let cur = samples[i].raw;
        while (cur - prev > 180) cur -= 360;
        while (cur - prev < -180) cur += 360;
        unwrapped.push(cur);
    }
    samples.forEach((s, i) => { s.unwrapped = unwrapped[i]; });

    let poyaStart = null, poyaEnd = null;

    for (let i = 1; i < samples.length; i++) {
        const lo = samples[i - 1].unwrapped, hi = samples[i].unwrapped;
        const kLo = Math.ceil(lo / 12), kHi = Math.floor(hi / 12);
        for (let k = kLo; k <= kHi; k++) {
            const target = k * 12;
            if (target < lo || target > hi) continue;
            const angleMod = ((k % 30) + 30) % 30 * 12; // 0..348 exact multiple of 12
            const isBegin = SPECIAL_TITHI_BEGIN_ANGLES.includes(angleMod);
            const isEnd = SPECIAL_TITHI_END_ANGLES.includes(angleMod);
            if (!isBegin && !isEnd) continue;

            const t = findCrossingBetween(target, samples[i - 1], samples[i]);
            if (t < dayStart || t >= dayEnd) continue;

            if (isBegin) poyaStart = t;
            if (isEnd) poyaEnd = t;
        }
    }

    return { beginTime: poyaStart, endTime: poyaEnd };
}

// ---- අරුණෝදය (dawn) — භාෂාවට අනුව රටේ සම්ප්‍රදාය ----
//  • සිංහල / English / हिन्दी : ඉර උදාවට විනාඩි 30 කට පෙර (ශ්‍රී ලංකා ක්‍රමය)
//  • မြန်မာ (my)            : ඉර උදාවට විනාඩි 40 කට පෙර (මියන්මාර් සම්ප්‍රදාය ලෙස දැක්වෙන අගය — අවශ්‍ය නම් මෙහි වෙනස් කරන්න)
//  • ไทย (th)               : සිවිල් සන්ධ්‍යාව ආරම්භය — ඉර ක්ෂිතිජයට 6° පහළින් (තායි ආරණ්‍යක / ධම්මයුත් විනය විග්‍රහය;
//                             "අත්ලේ රේඛා පෙනෙන තරම් ආලෝකය"). තායිලන්තයේ මෙය ඉර උදාවට විනාඩි 20–25 ක් පමණ පෙරයි.
const DAWN_RULE = { my: { min: 40 }, th: { alt: -6 } };
function dawnRule(l) { return DAWN_RULE[l || currentLang] || { min: 30 }; }
let dawnObserver = null;
function dawnTime(sunrise, observer) {
    if (!sunrise) return null;
    const rule = dawnRule();
    if (rule.alt != null && observer && typeof Astronomy !== 'undefined') {
        try {
            const tw = Astronomy.SearchAltitude('Sun', observer, +1, Astronomy.MakeTime(new Date(sunrise.getTime() - 3 * 3600000)), 0.2, rule.alt);
            if (tw && tw.date < sunrise) return tw.date;
        } catch (e) {}
    }
    return new Date(sunrise.getTime() - (rule.min || 30) * 60000);
}

function updateSunTimes() {
    const dateInput = document.getElementById('sunDateInput');
    const statusText = document.getElementById('locationStatus');

    if (dateInput && !dateInput.value) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.value = `${yyyy}-${mm}-${dd}`;
    }
    
    if (!dateInput || !dateInput.value) return;

    const engMode = isEnglish();
    if (document.getElementById('lblDawn')) document.getElementById('lblDawn').innerText = engMode ? tx("Dawn") : "අරුණෝදය";
    if (document.getElementById('lblSunrise')) document.getElementById('lblSunrise').innerText = engMode ? tx("Sunrise") : "ඉර උදාව";
    if (document.getElementById('lblNoon')) document.getElementById('lblNoon').innerText = engMode ? tx("Noon") : "මධ්‍යහ්නය";
    if (document.getElementById('lblSunset')) document.getElementById('lblSunset').innerText = engMode ? tx("Sunset") : "ඉර බැසීම";
    if (document.getElementById('lblMoonrise')) document.getElementById('lblMoonrise').innerText = engMode ? tx("Moonrise") : "සඳ උදාව";
    if (document.getElementById('lblMoonset')) document.getElementById('lblMoonset').innerText = engMode ? tx("Moonset") : "සඳ බැසීම";
    if (document.getElementById('lblPoyaBegin')) document.getElementById('lblPoyaBegin').innerText = engMode ? tx("Poya Begins") : "පෝය ලබන වේලාව";
    if (document.getElementById('lblPoyaEnd')) document.getElementById('lblPoyaEnd').innerText = engMode ? tx("Poya Ends") : "පෝය ගෙවෙන වේලාව";
    if (document.getElementById('lblAstroTitle')) document.getElementById('lblAstroTitle').innerText = engMode ? tx("Astronomical Position, Tithi & Timings of the Moon") : "තාරකා විද්‍යානුකූලව සඳෙහි පිහිටීම, තිථිය සහ වෙලාවන්";

    const lat = userLatitude || localStorage.getItem('userLat');
    const lng = userLongitude || localStorage.getItem('userLng');

    if (!lat || !lng) {
        if (statusText) {
            statusText.innerText = engMode 
                ? tx("Please click the 'Get My Location' button first.") 
                : "කරුණාකර මුලින්ම 'Get My Location' බොත්තම ඔබන්න.";
        }
        return;
    }

    const selectedDate = isoLocal(dateInput.value);   // new Date("YYYY-MM-DD") UTC ලෙස කියවෙයි → UTC- කලාපවල පෙර දිනය වැරදිය
    selectedDate.setHours(12,0,0,0); 

    let sunrise = null, solarNoon = null, sunset = null;
    let moonTimes = { rise: null, set: null };
    let fraction = 0;
    let phase = 0;
    let phaseAngle = 0;
    let stableTithiIndex = null; // කලින්/පසු දින "ක්ෂය" (kshaya) එකකින් වැදගත් තිථියක් (14/29 - පසළොස්වක/අමාවක) නොපෙනී යාම වළක්වයි

    try {
        if (typeof Astronomy !== 'undefined') {
            const observer = new Astronomy.Observer(parseFloat(lat), parseFloat(lng), 0);
            dawnObserver = observer;
            
            const startOfDay = new Date(selectedDate);
            startOfDay.setHours(0, 0, 0, 0);
            const astroStartOfDay = Astronomy.MakeTime(startOfDay);

            const sr = Astronomy.SearchRiseSet('Sun', observer, 1, astroStartOfDay, 1);
            sunrise = sr ? (sr.date || sr.time?.date || null) : null;

            const ss = Astronomy.SearchRiseSet('Sun', observer, -1, astroStartOfDay, 1);
            sunset = ss ? (ss.date || ss.time?.date || null) : null;

            if (sunrise && sunset) {
                solarNoon = new Date((sunrise.getTime() + sunset.getTime()) / 2);
            } else {
                // ධ්‍රැව ආසන්න ප්‍රදේශ (හිරු නොනගින/නොබසින දින): මධ්‍යාහ්නය = හිරුගේ hour angle 0
                // (SearchTransit යනු ග්‍රහ ගමන් සඳහා වන ශ්‍රිතයක් - මෙහි දෝෂයක් ඇති කළා)
                let sn = null;
                try { sn = Astronomy.SearchHourAngle('Sun', observer, 0, astroStartOfDay, 1); } catch (e) { sn = null; }
                solarNoon = sn && sn.time ? sn.time.date : null;
            }

            const mr = Astronomy.SearchRiseSet('Moon', observer, 1, astroStartOfDay, 1);
            moonTimes.rise = mr ? (mr.date || mr.time?.date || null) : null;

            const ms = Astronomy.SearchRiseSet('Moon', observer, -1, astroStartOfDay, 1);
            moonTimes.set = ms ? (ms.date || ms.time?.date || null) : null;

            // -------------------------------------------------------------
            // තිථි නාමය (phaseName) සදහා ලංකා ලිත් ක්‍රමයේම reference moment -
            // "සවස 6" (Sri Lanka Standard Time, viewer කොහේ සිටියත් සැමවිටම
            // ස්ථිරයි - මෙය location-dependent sunrise/sunset වගේ දෙයක් නොවෙයි,
            // Sri Lanka civil convention එකක් නිසා). තෝරාගත් දිනයේම YYYY-MM-DD
            // අගයෙන්ම ගණනය කරයි - browser එකේ local timezone එකට කිසිසේත්
            // සම්බන්ධ නැත, ඒ නිසා viewer කොහේ සිටියත් එකම ප්‍රතිඵලයක් ලැබේ.
            // -------------------------------------------------------------
            const SLST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
            function sixPmSLST(ymd) {
                const [yy, mm, dd] = ymd.split('-').map(Number);
                // 18:00 SLST (UTC+5:30) = 12:30 UTC ​එම දිනයේම
                return new Date(Date.UTC(yy, mm - 1, dd, 18, 0, 0) - SLST_OFFSET_MS);
            }
            const selectedYMD = dateInput.value;
            const sixPmToday = sixPmSLST(selectedYMD);

            const astroTithiAnchor = Astronomy.MakeTime(sixPmToday);

            phaseAngle = Astronomy.MoonPhase(astroTithiAnchor);
            phase = phaseAngle / 360.0; 
            
            fraction = (1 - Math.cos(phaseAngle * Math.PI / 180)) / 2;

            // -------------------------------------------------------------
            // පසළොස්වක (14) / අමාවක (29) — ශ්‍රී ලංකා පෝය කමිටුවේ රීතිය
            // (2003–2026 නිල පෝය දින 295 න් 293 ක් සමඟ ගැළපේ):
            //   1. තිථිය (පසළොස්වක 168°–180°, අමාවක 348°–360°) ලංකා වේලාවෙන් සවස 6 ට පවතින දිනය.
            //   2. තිථිය සවස 6 දෙකක් හරහා දිව යයි නම් (වෘද්ධි) — පළමු දිනය; දෙවන දිනයට ඊළඟ තිථිය.
            //   3. කිසිදු සවස 6 ක් හරහා නොයයි නම් (ක්ෂය) — තිථිය අවසන් වන (පූර්ණ / නව චන්ද්‍ර මොහොත) දිනය.
            // -------------------------------------------------------------
            let baseIdx = Math.floor(((phaseAngle % 360) + 360) % 360 / 12);
            const slYMD = t => new Date(t.getTime() + SLST_OFFSET_MS).toISOString().slice(0, 10);
            const addDay = (ymd, n) => { const [yy, mm, dd] = ymd.split('-').map(Number); return new Date(Date.UTC(yy, mm - 1, dd + n)).toISOString().slice(0, 10); };
            const poyaDayOf = (endAngle, beginAngle) => {
                const ev = Astronomy.SearchMoonPhase(endAngle % 360, Astronomy.MakeTime(new Date(sixPmToday.getTime() - 2 * 864e5)), 4);
                if (!ev) return null;
                const end = ev.date;
                const bg = Astronomy.SearchMoonPhase(beginAngle, Astronomy.MakeTime(new Date(end.getTime() - 3 * 864e5)), 4);
                const start = bg ? bg.date : new Date(end.getTime() - 864e5);
                for (let k = 0, d0 = slYMD(start); k < 3; k++) {
                    const d = addDay(d0, k), t6 = sixPmSLST(d);
                    if (t6 >= start.getTime() - 60e3 && t6 < end) return d;   // රීතිය 1 / 2 (පළමු සවස 6; පංචාංග මෙන් විනාඩියේ නිරවද්‍යතාව)
                }
                return slYMD(end);                                  // රීතිය 3 (ක්ෂය)
            };
            [[180, 168, 14], [360, 348, 29]].forEach(([endA, beginA, idx]) => {
                const pd = poyaDayOf(endA, beginA);
                if (pd === selectedYMD) baseIdx = idx;
                else if (baseIdx === idx) baseIdx = (idx + 1) % 30;  // වෘද්ධි දෙවන දිනය / කමිටු දිනය නොවන දිනය
            });

            stableTithiIndex = baseIdx;
        }
    } catch (e) {
        console.error("Astronomy Engine error:", e);
    }
    
    const arunodaya = dawnTime(sunrise, dawnObserver);

    const formatTime = (dateObj) => {
        if(!dateObj || isNaN(dateObj.getTime())) {
            return engMode ? tx("No Rise/Set") : "නොමැත";
        }
        let hours = dateObj.getHours();
        let minutes = dateObj.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return hours + ':' + minutes + ' ' + ampm;
    };

    if (document.getElementById('sunDawn')) document.getElementById('sunDawn').innerText = formatTime(arunodaya);
    if (document.getElementById('sunSunrise')) document.getElementById('sunSunrise').innerText = formatTime(sunrise);
    if (document.getElementById('sunNoon')) document.getElementById('sunNoon').innerText = formatTime(solarNoon);
    if (document.getElementById('sunSunset')) document.getElementById('sunSunset').innerText = formatTime(sunset);
    if (document.getElementById('sunMoonrise')) document.getElementById('sunMoonrise').innerText = formatTime(moonTimes.rise);
    if (document.getElementById('sunMoonset')) document.getElementById('sunMoonset').innerText = formatTime(moonTimes.set);

    // ==========================================================
    // POYA BEGIN & END TIME CALCULATION (DYNAMIC)
    // පුර අටවක/පසළොස්වක/අව අටවක/අමාවක යන විශේෂ තිථි 4 ට පමණයි මෙය පෙන්වන්නේ.
    // ඒවායේ ආරම්භය/අවසානය තෝරාගත් දිනයේ (midnight-to-midnight) වැටේද කියා
    // astronomy engine එකෙන්ම සොයාගනී (poyaList එක මින් නොබලයි). විශේෂ
    // තිථියක ආරම්භය/අවසානය සමහරවිට කලින්/පසු දිනයට වැටිය හැකි නිසා, එදිනට
    // අදාළ කොටස (ආරම්භය හෝ අවසානය) පමණක් පෙන්වයි - අනෙක් දිනට අයත් කොටස hide කරයි.
    // ==========================================================
    try {
        const beginTimeEl = document.getElementById('sunPoyaBegin');
        const endTimeEl = document.getElementById('sunPoyaEnd');
        const beginLineWrap = document.getElementById('poyaBeginLine');
        const endLineWrap = document.getElementById('poyaEndLine');

        let poyaStart = null, poyaEnd = null;

        if (typeof Astronomy !== 'undefined') {
            const dayStart = new Date(selectedDate);
            dayStart.setHours(0, 0, 0, 0);
            const events = findSpecialTithiEventsForDay(dayStart);
            poyaStart = events.beginTime;
            poyaEnd = events.endTime;
        }

        if (poyaStart && beginTimeEl) {
            beginTimeEl.innerText = formatTime(poyaStart);
            if (beginLineWrap) beginLineWrap.style.display = '';
        } else if (beginLineWrap) {
            beginLineWrap.style.display = 'none';
        }

        if (poyaEnd && endTimeEl) {
            endTimeEl.innerText = formatTime(poyaEnd);
            if (endLineWrap) endLineWrap.style.display = '';
        } else if (endLineWrap) {
            endLineWrap.style.display = 'none';
        }
    } catch (poyaTimeErr) {
        console.error('Poya begin/end time error:', poyaTimeErr);
    }

    // ==========================================================
    // DYNAMIC TITHI & PHASE NAME GENERATION
    // ==========================================================
    let phaseName = "";
    const tithiSukha = ["පුර පෑලවිය", "පුර දියවක", "පුර තියවක", "පුර ජලවක", "පුර විසේනිය", "පුර සැටවක", "පුර සතවක", "පුර අටවක", "පුර නවවක", "පුර දසවක", "පුර එකොළොස්වක", "පුර දොළොස්වක", "පුර තෙළෙස්වක", "පුර තුදුස්වක", "පුර පසළොස්වක පෝය"];
    const tithiKāla = ["අව පෑලවිය", "අව දියවක", "අව තියවක", "අව ජලවක", "අව විසේනිය", "අව සැටවක", "අව සතවක", "අව අටවක", "අව නවවක", "අව දසවක", "අව එකොළොස්වක", "අව දොළොස්වක", "අව තෙළෙස්වක", "අව තුදුස්වක", "අමාවක පෝය"];

    let tithiIndex = (stableTithiIndex !== null) ? stableTithiIndex : Math.floor(phaseAngle / 12);
    
    if (tithiIndex < 15) {
        phaseName = engMode ? (tithiIndex === 14 ? tx("Full Moon") : txf("Waxing {0}", tithiIndex + 1)) : tithiSukha[tithiIndex];
    } else {
        let waningIndex = tithiIndex - 15;
        phaseName = engMode ? (waningIndex === 14 ? tx("New Moon") : txf("Waning {0}", waningIndex + 1)) : tithiKāla[waningIndex];
    }

    // ==========================================================
    // ASTRO CARD SUBTITLE: "[මාසය] මස [තිථිය] තිථිය ලත් [දිනය] දින"
    // ==========================================================
    const astroSubtitleEl = document.getElementById('sunModalTithiLabel');
    if (astroSubtitleEl) {
        if (engMode) {
            const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' };
            astroSubtitleEl.innerText = selectedDate.toLocaleDateString(langLocale(), dateOptions) + (phaseName ? `, ${phaseName}` : '');
        } else {
            const traditionalMonths = [
                "දුරුතු", "නවම්", "මැදින්", "බක්", "වෙසක්", "පොසොන්",
                "ඇසළ", "නිකිණි", "බිනර", "වප්", "ඉල්", "උඳුවප්"
            ];
            const monthName = traditionalMonths[selectedDate.getMonth()];
            const dayOfWeekIndex = selectedDate.getDay();
            const sinhalaDays = ["රවි දින", "සඳු දින", "කුජ දින", "බුධ දින", "ගුරු දින", "කිවි දින", "ශනි දින"];
            const sinhalaDayName = sinhalaDays[dayOfWeekIndex];

            let tithiFormatted = '';
            if (phaseName) {
                tithiFormatted = `${phaseName.replace("පෝය", "").trim()} තිථිය ලත්`;
            }
            astroSubtitleEl.innerText = tithiFormatted
                ? `${monthName} මස ${tithiFormatted} ${sinhalaDayName}`
                : `${monthName} මස ${sinhalaDayName}`;
        }
    }

    // ==========================================================
    // MOON VISUAL RENDER (DOM Updates)
    // ==========================================================
    const moonVisual = document.getElementById('moonVisual');
    if (moonVisual) {
        moonVisual.style.boxShadow = `0 0 ${fraction * 20}px rgba(253, 224, 71, ${fraction * 0.6})`;
        moonVisual.style.position = 'relative';
        moonVisual.style.borderRadius = '50%';
        moonVisual.style.overflow = 'hidden'; 
        moonVisual.style.backgroundColor = '#222';
        moonVisual.innerHTML = ''; 

        if (fraction < 0.02) {
            moonVisual.style.boxShadow = 'none';
        } else if (fraction > 0.98) {
            moonVisual.style.backgroundColor = '#fde047';
        } else {
            const isWaxing = phase <= 0.5;
            const lightColor = '#fde047';
            const darkColor = '#222';            
            const baseHemisphere = isWaxing ? 'right: 0;' : 'left: 0;';
            const maskColor = fraction < 0.5 ? darkColor : lightColor;
            const scale = Math.abs(1 - (fraction * 2));

            moonVisual.innerHTML = `
                <div style="position: absolute; top: 0; ${baseHemisphere} width: 50%; height: 100%; background-color: ${lightColor};"></div>
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; background-color: ${maskColor}; transform: scaleX(${scale});"></div>
            `;
        }
    }

    const percentage = Math.round(fraction * 100);
    const moonPhaseLabel = document.getElementById('moonPhaseLabel');
    if (moonPhaseLabel) moonPhaseLabel.innerText = phaseName;
    
    const moonIllumLabel = document.getElementById('moonIllumLabel');
    if (moonIllumLabel) moonIllumLabel.innerText = engMode ? txf('Illumination: {0}%', percentage) : `දීප්තිය: ${percentage}%`;

    if (typeof updateSinhalaAstroDate === "function") {
        updateSinhalaAstroDate();
    }
}

function openSunModal() {
    // නව "අරුණ" පිටුව sunpage.js මගින් (එය load වූ පසු මෙම ශ්‍රිතය ප්‍රතිස්ථාපනය වේ).
    // ඊට පෙර එබුවොත් පැරණි කාඩ්පත් පිටුව නොපෙන්වා, ඉල්ලීම මතක තබා sunpage.js load වූ විගස විවෘත කරයි.
    window.__spPending = true;
    const myDropdown = document.getElementById("myDropdown");
    if (myDropdown) myDropdown.style.display = "none";
    updateSunTimes();
}

function closeSunModal() {
    const sunModal = document.getElementById("sunModal");
    if (sunModal) sunModal.style.display = "none";
}

function updateDisplay() {
    let input = document.getElementById('inputDate').value;
    let dateText = document.getElementById('dateText');
    
    if (input) {
        let d = new Date(input);   // (updateMiniMoon සඳහා - පෙර පරිදිම)
        
        if (dateText) {
            dateText.innerText = input;   // input.value දැනටමත් YYYY-MM-DD; Date හරහා යැවූ විට UTC- කලාපවල දිනය එක දවසක් පසුපසට යයි
        }
        
        localStorage.setItem('selectedCalendarDate', input);

        if (typeof updateMiniMoon === "function") {
            updateMiniMoon(d);
        }
    }
}

function resetToToday() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const today = y + "-" + m + "-" + d;

    const dateInput = document.getElementById("inputDate");
    if (dateInput) {
        localStorage.setItem('selectedCalendarDate', today);
        dateInput.value = today;
    } 

    if (typeof calculateAll === "function") calculateAll();
    if (typeof updateDisplay === "function") updateDisplay(); 
    
    if (typeof updateSinhalaAstroDate === "function") {
        updateSinhalaAstroDate();
    }
} 

const WHEEL_MIN_YEAR = 1900;
const WHEEL_MAX_YEAR = 3000;
const WHEEL_ROW_H = 44;
const WHEEL_CYCLES = 9;
const WHEEL_MID_CYCLE = 4;
let wheelTargetInputId = null;
let wheelScrollTimers = { year: null, month: null, date: null };
let wheelCurrentMaxDay = 31;

function wheelMonthNames() {
    return (typeof currentLang !== 'undefined' && currentLang === 'si')
        ? ["ජන", "පෙබ", "මාර්", "අප්‍රේ", "මැයි", "ජූනි", "ජූලි", "අගෝ", "සැප්", "ඔක්", "නොවැ", "දෙසැ"]
        : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(txMon3);
}

function daysInMonth(year, monthIndex0) {
    return new Date(year, monthIndex0 + 1, 0).getDate();
}

function buildWheelColumnBounded(colEl, values, selectedIndex, key) {
    colEl.innerHTML = values.map((v, i) =>
        `<div class="wheel-item${i === selectedIndex ? ' wheel-selected' : ''}" data-idx="${i}">${v}</div>`
    ).join('');

    colEl.scrollTop = selectedIndex * WHEEL_ROW_H;

    colEl.onscroll = function () {
        clearTimeout(wheelScrollTimers[key]);
        wheelScrollTimers[key] = setTimeout(function () {
            const idx = Math.round(colEl.scrollTop / WHEEL_ROW_H);
            highlightWheelSelection(colEl, idx);
            refreshWheelDateColumn();
        }, 90);
    };
}

function buildWheelColumnCircular(colEl, values, selectedIndex, key) {
    const n = values.length;
    let html = '';
    for (let c = 0; c < WHEEL_CYCLES; c++) {
        for (let i = 0; i < n; i++) {
            html += `<div class="wheel-item" data-idx="${i}">${values[i]}</div>`;
        }
    }
    colEl.innerHTML = html;

    const midStart = WHEEL_MID_CYCLE * n;
    colEl.scrollTop = (midStart + selectedIndex) * WHEEL_ROW_H;
    highlightWheelSelection(colEl, midStart + selectedIndex);

    colEl.onscroll = function () {
        clearTimeout(wheelScrollTimers[key]);
        wheelScrollTimers[key] = setTimeout(function () {
            let raw = Math.round(colEl.scrollTop / WHEEL_ROW_H);
            const baseIdx = ((raw % n) + n) % n;
            const currentCycle = Math.floor(raw / n);


            if (currentCycle <= 0 || currentCycle >= WHEEL_CYCLES - 1) {
                raw = midStart + baseIdx;
                colEl.scrollTop = raw * WHEEL_ROW_H;
            }

            highlightWheelSelection(colEl, raw);
            if (key === 'month') refreshWheelDateColumn();
        }, 90);
    };
}

function highlightWheelSelection(colEl, idx) {
    const items = colEl.querySelectorAll('.wheel-item');
    items.forEach((it, i) => it.classList.toggle('wheel-selected', i === idx));
}

function getWheelValueIndex(colEl, cycleLength) {
    const raw = Math.round(colEl.scrollTop / WHEEL_ROW_H);
    if (!cycleLength) return raw; // bounded column (year) - raw එකම index
    return ((raw % cycleLength) + cycleLength) % cycleLength;
}

function refreshWheelDateColumn() {
    const yearCol = document.getElementById('wheelYear');
    const monthCol = document.getElementById('wheelMonth');
    const dateCol = document.getElementById('wheelDate');

    const year = WHEEL_MIN_YEAR + getWheelValueIndex(yearCol, null);
    const monthIdx = getWheelValueIndex(monthCol, 12);
    const maxDay = daysInMonth(year, monthIdx);

    const prevDay = getWheelValueIndex(dateCol, wheelCurrentMaxDay) + 1;
    const newSelectedDay = Math.min(prevDay, maxDay);
    wheelCurrentMaxDay = maxDay;

    const dayValues = [];
    for (let d = 1; d <= maxDay; d++) dayValues.push(d);
    buildWheelColumnCircular(dateCol, dayValues, newSelectedDay - 1, 'date');
}

function openWheelPicker(inputId) {
    wheelTargetInputId = inputId;
    const inputEl = document.getElementById(inputId);
    
    let baseDate = new Date();

    if (inputEl && inputEl.value) {
        const parsedDate = new Date(inputEl.value + 'T00:00:00');
        if (!isNaN(parsedDate.getTime())) {
            baseDate = parsedDate;
        }
    }

    const selYear = baseDate.getFullYear();
    const selMonth = baseDate.getMonth();
    const selDay = baseDate.getDate();

    document.getElementById('wheelPickerModal').style.display = 'flex';

    requestAnimationFrame(function () {
        const years = [];
        for (let y = WHEEL_MIN_YEAR; y <= WHEEL_MAX_YEAR; y++) years.push(y);
        
        // Year index එක safe bounds ඇතුළත පිහිටුවයි
        const yearIndex = Math.max(0, Math.min(selYear - WHEEL_MIN_YEAR, years.length - 1));
        buildWheelColumnBounded(document.getElementById('wheelYear'), years, yearIndex, 'year');

        buildWheelColumnCircular(document.getElementById('wheelMonth'), wheelMonthNames(), selMonth, 'month');

        const maxDay = daysInMonth(selYear, selMonth);
        wheelCurrentMaxDay = maxDay;
        const dayValues = [];
        for (let d = 1; d <= maxDay; d++) dayValues.push(d);
        buildWheelColumnCircular(document.getElementById('wheelDate'), dayValues, Math.min(selDay, maxDay) - 1, 'date');
    });
}

function closeWheelPicker() {
    document.getElementById('wheelPickerModal').style.display = 'none';
    wheelTargetInputId = null;
}

function confirmWheelPicker() {
    if (!wheelTargetInputId) { closeWheelPicker(); return; }

    const yearCol = document.getElementById('wheelYear');
    const monthCol = document.getElementById('wheelMonth');
    const dateCol = document.getElementById('wheelDate');

    const year = WHEEL_MIN_YEAR + getWheelValueIndex(yearCol, null);
    const monthIdx = getWheelValueIndex(monthCol, 12);
    const day = getWheelValueIndex(dateCol, wheelCurrentMaxDay) + 1;

    const mm = String(monthIdx + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    const value = `${year}-${mm}-${dd}`;

    const targetInput = document.getElementById(wheelTargetInputId);
    if (targetInput) {
        targetInput.value = value;
        targetInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    closeWheelPicker();
}

// ---- නරඹන්නා දකුණු අර්ධගෝලයේද? ----
// සඳ රූපය දකුණු අර්ධගෝලයේ සිට බලන විට උත්තර අර්ධගෝලයට සාපේක්ෂව 180°කින් හැරී පෙනේ
// (වර්ධනය වන සඳ: උත්තරයේ දීප්තිමත් පැත්ත දකුණට, දකුණු අර්ධගෝලයේ වමට; මරියා රටාවද යටිකුරු).
// ප්‍රමුඛතාව: 1) 'Get My Location' මගින් සුරැකි සැබෑ ස්ථානය, 2) උපාංගයේ කාල කලාපය (ස්ථානය නොදුන් විට), 3) උත්තර (ශ්‍රී ලංකාව).
const SOUTH_TZ_RE = /^(Australia\/|Antarctica\/|Pacific\/(Auckland|Chatham|Fiji|Tongatapu|Apia|Noumea|Norfolk|Efate|Guadalcanal|Port_Moresby|Pago_Pago|Tahiti|Rarotonga|Niue|Fakaofo|Wallis|Tarawa_S)|Africa\/(Johannesburg|Maseru|Mbabane|Maputo|Harare|Lusaka|Windhoek|Gaborone|Luanda|Lubumbashi|Kinshasa|Brazzaville|Blantyre|Dar_es_Salaam|Nairobi|Bujumbura|Kigali)|Indian\/(Antananarivo|Mauritius|Reunion|Mayotte|Comoro)|Asia\/(Jakarta|Makassar|Jayapura|Dili)|America\/(Sao_Paulo|Argentina\/|Buenos_Aires|Cordoba|Santiago|Punta_Arenas|Lima|La_Paz|Asuncion|Montevideo|Bahia|Fortaleza|Recife|Maceio|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Rio_Branco|Araguaina|Noronha|Guayaquil)|Atlantic\/(St_Helena|South_Georgia|Stanley))/;
function isSouthernViewer() {
    try {
        const la = parseFloat(localStorage.getItem('userLat'));
        if (Number.isFinite(la)) return la < 0;
    } catch (e) {}
    try {
        return SOUTH_TZ_RE.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
    } catch (e) {}
    return false;
}

function updateMiniMoon(dateObj) {
    const miniMoonVisual = document.getElementById('miniMoonVisual');
    
    if (!miniMoonVisual) return;

    try {
        if (typeof Astronomy !== 'undefined') {
            const moonPhaseAngle = Astronomy.MoonPhase(dateObj);
            const phase = moonPhaseAngle / 360.0;
            
            const illumInfo = Astronomy.Illumination('Moon', dateObj);
            const fraction = illumInfo.phase_fraction;

            miniMoonVisual.innerHTML = ''; 

            if (fraction > 0.98) {
                miniMoonVisual.className = 'full-moon';
            } else if (fraction > 0.02) {
                miniMoonVisual.className = 'phase-moon';
                const isWaxing = phase <= 0.5;
                const scale = Math.abs(1 - (fraction * 2));
                const baseHemisphere = isWaxing ? 'right: 0;' : 'left: 0;';
                const maskColor = fraction < 0.5 ? '#000000' : '#fde047';
                
                miniMoonVisual.innerHTML = `
                    <div style="position: absolute; top: 0; ${baseHemisphere} width: 50%; height: 100%; background-color: #fde047;"></div>
                    <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; background-color: ${maskColor}; transform: scaleX(${scale});"></div>
                `;
            } else {
                miniMoonVisual.className = 'new-moon';
            }
            // CSS පසුබැසීමේ රූපය: දකුණු අර්ධගෝලයේ නරඹන්නෙකුට 180° හරවයි (3D රූපය visuals3d.js විසින් තනිවම හසුරුවයි)
            miniMoonVisual.style.transform = isSouthernViewer() ? 'rotate(180deg)' : '';
        }
    } catch (e) {
        console.error("Astronomy Engine error:", e);
    }
}

let isAstroUpdating = false;

function updateSinhalaAstroDate() {
    if (isAstroUpdating) return;

    const mainDateInput = document.getElementById('inputDate');
    const sunDateInput = document.getElementById('sunDateInput'); 
    const tithiLabelElement = document.getElementById('sinhalaTithiLabel');
    const moonPhaseLabel = document.getElementById('moonPhaseLabel');
    const engMode = typeof isEnglish === "function" ? isEnglish() : false;

    const sunModal = document.getElementById("sunModal");
    // නව සූර්ය/චන්ද්‍ර පිටුව (sunpage.js → #spOverlay) විවෘතව ඇති විටද "විවෘතයි" ලෙස සලකයි;
    // නැතිනම් එහි තෝරන ඕනෑම දිනයක් මුල් පිටුවේ දිනයට නැවත සැකසේ (පැරණි #sunModal කිසිවිටක නොපෙන්වන නිසා).
    const spOverlay = document.getElementById("spOverlay");
    const isModalOpen = (sunModal && (sunModal.style.display === "flex" || sunModal.style.display === "block")) ||
                        (spOverlay && spOverlay.style.display === "block");

    if (!isModalOpen && mainDateInput && sunDateInput && mainDateInput.value !== sunDateInput.value) {
        try {
            isAstroUpdating = true; 
            sunDateInput.value = mainDateInput.value;
            
            if (typeof updateSunTimes === "function") {
                updateSunTimes(); 
            }
        } catch (error) {
            console.error("Error updating sun times:", error);
        } finally {
            isAstroUpdating = false; 
        }
    }

    if (tithiLabelElement && mainDateInput && mainDateInput.value) {
        const selectedDateObj = isoLocal(mainDateInput.value);
        
        let currentTithi = '';
        if (moonPhaseLabel && moonPhaseLabel.innerText && moonPhaseLabel.innerText !== '--') {
            currentTithi = moonPhaseLabel.innerText;
        } else if (typeof phaseName !== 'undefined' && phaseName !== '') {
            currentTithi = phaseName;
        }

        if (engMode) {
            const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' };
            const formattedDate = selectedDateObj.toLocaleDateString(langLocale(), dateOptions);
            
            if (currentTithi && currentTithi !== '--') {
                tithiLabelElement.innerText = `${formattedDate}, ${currentTithi}`;
            } else {
                tithiLabelElement.innerText = formattedDate;
            }
        } else {
            
            const traditionalMonths = [
                "දුරුතු", "නවම්", "මැදින්", "බක්", "වෙසක්", "පොසොන්", 
                "ඇසළ", "නිකිණි", "බිනර", "වප්", "ඉල්", "උඳුවප්"
            ];

            const monthName = traditionalMonths[selectedDateObj.getMonth()];
            
            let tithiFormatted = '';
            if (currentTithi && currentTithi !== '--') {
                if (currentTithi.startsWith("Waxing") || currentTithi.startsWith("Waning")) {
                    tithiFormatted = ''; 
                } else {
                    tithiFormatted = `${currentTithi.replace("පෝය", "").trim()} ලත්`;
                }
            }

            const dayOfWeekIndex = selectedDateObj.getDay();
            const sinhalaDays = ["රවි දින", "සඳු දින", "කුජ දින", "බුධ දින", "ගුරු දින", "කිවි දින", "ශනි දින"];
            const sinhalaDayName = sinhalaDays[dayOfWeekIndex];

            if (tithiFormatted !== '') {
                tithiLabelElement.innerText = `${monthName} මස ${tithiFormatted} ${sinhalaDayName}`;
            } else {
                tithiLabelElement.innerText = `${monthName} මස ${sinhalaDayName}`;
            }
        }
    }
}

function openModal() {
    const modal = document.getElementById("infoModal");
    if (modal) {
        modal.style.display = "flex";
    }
}

function closeModal(modalId) {

    const idToClose = modalId ? modalId : "infoModal";
    const modal = document.getElementById(idToClose);
    if (modal) {
        modal.style.display = "none";
    }
}

window.addEventListener('click', function(e) {

    if (e.target.classList.contains('modal') || e.target.classList.contains('modal-sun')) {
        e.target.style.display = "none";
    }

    let myDropdown = document.getElementById("myDropdown");
    if (myDropdown && !e.target.closest('.nav-more-btn')) {
        myDropdown.style.display = "none";
    }
});

function setupAutoDateUpdater() {
    const mainDateInput = document.getElementById('inputDate');
    if (!mainDateInput) return; 

    function getTodayDateString() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // දවස වෙනස් වූ විට පමණක් අද දිනයට මාරු කරයි.
    // (පෙර: පැයකට වරක් සහ තිරයට ආපසු එන සෑම වරකම, පරිශීලකයා තෝරාගත් දිනය අද දිනයට නැවත සැකසුණි.)
    let lastToday = getTodayDateString();

    function checkAndUpdateDate() {
        const now = getTodayDateString();
        if (now === lastToday) return;
        lastToday = now;
        if (mainDateInput.value !== now) {
            mainDateInput.value = now;
            mainDateInput.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    // ඊළඟ ප්‍රාදේශීය මධ්‍යම රාත්‍රියට (+1s) timer එකක් - "හෙට උපෝසථ දිනය" → "උපෝසථ දිනය" මාරුව පැයක් පමණ පමා නොවේ
    function scheduleMidnightCheck() {
        const n = new Date();
        const ms = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 1).getTime() - n.getTime();
        setTimeout(function () { checkAndUpdateDate(); scheduleMidnightCheck(); }, Math.max(1000, ms));
    }
    scheduleMidnightCheck();

    document.addEventListener("visibilitychange", function() {
        if (document.visibilityState === "visible") {
            checkAndUpdateDate();
        }
    });
    window.addEventListener("pageshow", checkAndUpdateDate);
}

document.addEventListener("DOMContentLoaded", function() {
    setupAutoDateUpdater();

    const mainDateInput = document.getElementById('inputDate');
    if (mainDateInput) {
        // Date Picker එකෙහි මුල් අගය අද දිනයට (YYYY-MM-DD) සැකසීම
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const todayStr = `${year}-${month}-${day}`;

        // අද දිනය ඇතුළත් කර අදාළ ගණනය කිරීම් update කිරීම
        mainDateInput.value = todayStr;

        mainDateInput.addEventListener('change', function() {
            if (typeof updateSinhalaAstroDate === "function") {
                updateSinhalaAstroDate();
            }
        });

        if (typeof updateSinhalaAstroDate === "function") {
            updateSinhalaAstroDate();
        }
    }
});


/* ---- වාර්ෂික අරුණ / මධ්‍යාහ්න සටහන (dawn-noon.html) — ඇප් එක / වෙබ් අඩවිය ඇතුළේම, අන්තර්ජාලය නැතිවද ----
   අරුණ පිටුවේ "වාර්ෂික අරුණ සටහන" බොත්තම සහ තොරතුරු පිටුවේ සබැඳිය මෙය විවෘත කරයි. ස්ථානය (අරුණ පිටුවේ තෝරාගත්),
   උපාංගයේ වේලා කලාපය සහ භාෂාව URL මගින් යවයි. JPG සුරැකීම: Android → Share / Save, Windows → Save as (dawn-noon.html → appSave). */
function openDawnChart() {
  const ls = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const q = new URLSearchParams();
  const la = parseFloat(ls('userLat')), lo = parseFloat(ls('userLng'));
  if (isFinite(la) && isFinite(lo)) { q.set('lat', la.toFixed(4)); q.set('lon', lo.toFixed(4)); if (ls('userLocName')) q.set('name', ls('userLocName')); }
  q.set('tz', String(-new Date().getTimezoneOffset() / 60));
  q.set('lang', currentLang);
  if (typeof dawnRule === 'function' && dawnRule().min) q.set('min', dawnRule().min);
  let ov = document.getElementById('dawnChartOv');
  if (!ov) {
    const st = document.createElement('style');
    st.textContent = '#dawnChartOv{position:fixed;inset:0;z-index:6000;display:none;flex-direction:column;background:var(--t-card,#fff);padding-top:env(safe-area-inset-top,0px)}' +
      '#dawnChartOv.on{display:flex}#dawnChartOv .dc-hd{flex:none;display:flex;align-items:center;gap:8px;padding:6px 8px 6px 14px;border-bottom:1px solid var(--t-bd,#ddd);background:var(--t-elev,#fdf9f0);color:var(--t-tx,#222)}' +
      '#dawnChartOv .dc-hd b{flex:1;font-size:1rem}#dawnChartOv .dc-x{width:40px;height:40px;border-radius:50%;border:1px solid var(--t-bd,#ddd);background:transparent;color:inherit;font-size:1.2rem;cursor:pointer}' +
      '#dawnChartOv iframe{flex:1;width:100%;border:0;background:#fff}';
    document.head.appendChild(st);
    ov = document.createElement('div'); ov.id = 'dawnChartOv';
    ov.innerHTML = '<div class="dc-hd"><b></b><button class="dc-x" type="button" aria-label="Close">✕</button></div><iframe title="Dawn chart"></iframe>';
    document.body.appendChild(ov);
    ov.querySelector('.dc-x').onclick = function () { if (ov.__pushed) history.back(); else closeDawnChart(); };
    window.addEventListener('popstate', function () { if (ov.__pushed) { ov.__pushed = false; closeDawnChart(); } });
  }
  ov.querySelector('b').textContent = currentLang === 'si' ? 'වාර්ෂික අරුණ / මධ්‍යාහ්න සටහන' : (typeof tx === 'function' ? tx('Annual Dawn & Noon chart') : 'Annual Dawn & Noon chart');
  ov.querySelector('iframe').src = 'dawn-noon.html?' + q.toString();
  ov.classList.add('on');
  try { history.pushState({ dawnChart: 1 }, ''); ov.__pushed = true; } catch (e) { ov.__pushed = false; }
}
function closeDawnChart() {
  const ov = document.getElementById('dawnChartOv'); if (!ov) return;
  ov.classList.remove('on'); ov.querySelector('iframe').src = 'about:blank';
}
// තොරතුරු පිටුවේ (සියලු භාෂා) "මෙතැනින්" සබැඳිය — නව ටැබ් එකක් වෙනුවට ඇප් එක ඇතුළේම
document.addEventListener('click', function (e) {
  const a = e.target.closest ? e.target.closest('a[href$="dawn-noon.html"]') : null;
  if (!a) return;
  e.preventDefault(); e.stopPropagation(); openDawnChart();
}, true);

/* ---- Android ඇප් එක: සිහි කැඳවීම් (දැනුම්දීම්) සහ මුල් තිරයේ widget — reminders.js ----
   වෙබ් අඩවියේ / Windows ඇප් එකේ load නොවේ (ගොනුව Android ඇප් එක ඇතුළේ පමණි — .vercelignore). */
if (isNativeApp()) {
  const loadRem = function () { const s = document.createElement('script'); s.src = 'js/reminders.js'; document.head.appendChild(s); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadRem); else loadRem();
}

/* ---- Service Worker ----
   ගොනු අනුවාදය (version) පාලනය කරන්නේ sw.js හි VERSION එකෙන් පමණි.
   මෙහි හෝ index.html හි ?v=... වෙනස් කිරීමට අවශ්‍ය නැත.
   Android / Windows ඇප් එකේ ගොනු ඇප් එක ඇතුළේම ඇති නිසා service worker අවශ්‍ය නැත. */
if ('serviceWorker' in navigator && !isNativeApp() && !isDesktopApp()) {

  // පළමු ස්ථාපනයේදී (මීට පෙර controller නොතිබූ විට) පිටුව දැනටමත් නවතම ගොනුවලින් පූරණය වී ඇති නිසා නැවත load කිරීම අනවශ්‍යයි;
  // යාවත්කාලීනයකදී පමණක්, ඒ ද එක් වරක් පමණක් reload වේ.
  const hadController = !!navigator.serviceWorker.controller;
  let reloadingForSW = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloadingForSW) return;
    reloadingForSW = true;
    window.location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      // updateViaCache:'none' → sw.js සැමවිටම සර්වරයෙන්ම පරීක්ෂා කරයි (HTTP cache එකෙන් නොවේ)
      const reg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
      console.log('Service Worker Registered');

      // ඇප් එක දිගු වේලාවක් විවෘතව තබා නැවත තිරයට ආ විට නව version එකක් ඇත්දැයි පරීක්ෂා කරයි
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });

    } catch (err) {
      console.error('SW Error:', err);
    }
  });
}

// ================================================================
// Windows / macOS ඇප් එකේ යාවත්කාලීන දැනුම්දීම (Tauri ඇප් එකේ පමණි — වෙබ් අඩවියට / Android ට බලපෑමක් නැත)
// ----------------------------------------------------------------
// • ඇප් එක ඇතුළේ ඇති app-build.json → ස්ථාපිත අනුවාදය සහ platform (windows / mac) (build වන විට set-version.mjs මගින් ලියයි)
// • repo එකේ app-version.json       → නවතම අනුවාදය (Windows build workflow එක release එකෙන් පසු යාවත්කාලීන කරයි)
// online විටදී ඇප් එක විවෘත කළ විට නවතම අනුවාදය වැඩි නම් දැනුම්දීම පෙන්වයි.
// Android ඇප් එක Google Play හි ඇති නිසා එහි Play "Update available" තිරය MainActivity.java මගින් පෙන්වයි.
// ================================================================
(function () {
    if (!(window.__TAURI__ && window.__TAURI__.core)) return;
    const VERSION_URL = 'https://raw.githubusercontent.com/buddhistera/B.C./main/app-version.json';

    function lang() { return typeof currentLang !== 'undefined' ? currentLang : 'si'; }
    // සිංහල නම් සිංහල පෙළ; අනෙක් භාෂාවලට ඉංග්‍රීසි (පරිවර්තනයක් ඇත්නම් tx() මගින්)
    function L(si, en) { return lang() === 'si' ? si : (typeof tx === 'function' ? tx(en) : en); }
    function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
    function cmpVer(a, b) {
        const pa = String(a || '0').split('.').map(n => parseInt(n, 10) || 0), pb = String(b || '0').split('.').map(n => parseInt(n, 10) || 0);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return d > 0 ? 1 : -1; }
        return 0;
    }
    function getJson(url, ms) {
        const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), ms);
        return fetch(url, { cache: 'no-store', signal: ctrl.signal })
            .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .finally(() => clearTimeout(t));
    }
    function size(b) { b = Number(b); return b ? (b >= 1048576 ? (b / 1048576).toFixed(b >= 10485760 ? 0 : 1) + ' MB' : Math.round(b / 1024) + ' KB') : ''; }
    function date(iso) {
        const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || '')); if (!m) return '';
        try { return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(typeof langLocale === 'function' ? langLocale() : undefined, { year: 'numeric', month: 'long', day: 'numeric' }); }
        catch (e) { return m[0]; }
    }
    function openUrl(url) { window.__TAURI__.core.invoke('open_url', { url: url }).catch(err => console.error('open_url:', err)); }

    const CSS =
        '.bu-ov{--b:#fff;--t:#1f1f1f;--s:#444746;--l:#747775;--a:#0b57d0;--oa:#fff;--h:rgba(31,31,31,.08);position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);animation:buF .18s ease-out}' +
        'body.dark-mode .bu-ov{--b:#131314;--t:#e3e3e3;--s:#c4c7c5;--l:#8e918f;--a:#a8c7fa;--oa:#062e6f;--h:rgba(227,227,227,.08)}' +
        '@keyframes buF{from{opacity:0}to{opacity:1}}' +
        '.bu-sh{background:var(--b);color:var(--t);width:min(560px,calc(100% - 32px));max-height:calc(100% - 32px);overflow-y:auto;border-radius:28px;box-shadow:0 12px 40px rgba(0,0,0,.35);font-family:inherit}' +
        '.bu-top{display:flex;align-items:center;justify-content:space-between;padding:22px 20px 4px 28px}' +
        '.bu-br{display:flex;align-items:center;gap:10px;font-size:1.05rem;color:var(--s)}.bu-br img{width:28px;height:28px;border-radius:7px}' +
        '.bu-x{width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--t);display:flex;align-items:center;justify-content:center;cursor:pointer}.bu-x:hover{background:var(--h)}' +
        '.bu-x svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}' +
        '.bu-bd{padding:8px 28px 28px}.bu-h{margin:14px 0 18px;font-size:1.55rem;font-weight:500;line-height:1.35;color:var(--t)}' +
        '.bu-p{margin:0 0 16px;font-size:1.02rem;line-height:1.6;color:var(--s)}' +
        '.bu-app{display:flex;align-items:center;gap:18px;margin:22px 0 26px}.bu-app img{width:80px;height:80px;border-radius:18px;flex:none}' +
        '.bu-an{font-size:1.12rem;color:var(--t);margin-bottom:6px}.bu-am{font-size:.95rem;color:var(--s);line-height:1.5}' +
        '.bu-nw{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}' +
        '.bu-nw.no{cursor:default}.bu-nw.no svg{display:none}.bu-nt{display:flex;flex-direction:column;gap:4px}.bu-n1{font-size:1.12rem;font-weight:500;color:var(--t)}.bu-n2{font-size:.95rem;color:var(--s)}' +
        '.bu-nw svg{width:26px;height:26px;flex:none;fill:none;stroke:var(--t);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}.bu-nw.on svg{transform:rotate(180deg)}' +
        '.bu-notes{white-space:pre-line;font-size:.98rem;line-height:1.6;color:var(--s);padding:4px 0 6px}' +
        '.bu-ac{display:flex;gap:20px;margin-top:28px}.bu-b{flex:1;min-height:52px;padding:10px 16px;border-radius:999px;cursor:pointer;font:inherit;font-size:1.05rem;font-weight:500}' +
        '.bu-m{background:transparent;color:var(--a);border:1px solid var(--l)}.bu-m:hover{background:var(--h)}' +
        '.bu-g{background:var(--a);color:var(--oa);border:1px solid var(--a)}.bu-g:hover{filter:brightness(1.06)}' +
        '.bu-b:focus-visible,.bu-x:focus-visible,.bu-nw:focus-visible{outline:2px solid var(--a);outline-offset:2px}' +
        '@media(max-width:600px){.bu-ov{align-items:stretch;background:var(--b)}.bu-sh{width:100%;max-height:none;border-radius:0;box-shadow:none}.bu-bd{padding:6px 22px 28px}}';

    function show(info, installed, isMac) {
        if (document.getElementById('buUpdate')) return;
        if (!document.getElementById('buUpdateCss')) {
            const st = document.createElement('style'); st.id = 'buUpdateCss'; st.textContent = CSS; document.head.appendChild(st);
        }
        const name = L('බුද්ධ වර්ෂය', 'Buddhist Era');
        const meta = ['v' + esc(info.version || ''), size(info.size), isMac ? 'macOS' : 'Windows'].filter(Boolean).join(' · ');
        const d = date(info.date), notes = String(info.notes || '').trim();
        const ov = document.createElement('div');
        ov.id = 'buUpdate'; ov.className = 'bu-ov';
        ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'buUpdateH');
        ov.innerHTML =
            '<div class="bu-sh"><div class="bu-top"><div class="bu-br"><img src="icon-192x192.png" alt=""><span>' + esc(name) + '</span></div>' +
            '<button type="button" class="bu-x" aria-label="' + esc(L('වසන්න', 'Close')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
            '<div class="bu-bd"><h2 id="buUpdateH" class="bu-h">' + esc(L('නව යාවත්කාලීනයක් ලැබී ඇත', 'Update available')) + '</h2>' +
            '<p class="bu-p">' + esc(L('ඇප් එකේ නවතම අනුවාදය දැන් ලබා ගත හැකියි. නව විශේෂාංග හා නිවැරදි කිරීම් ලබා ගැනීමට යාවත්කාලීන කරන්න.',
                'A newer version of the app is available. Update to get the latest features and fixes.')) + '</p>' +
            '<p class="bu-p">' + esc(isMac
                ? L('යාවත්කාලීන කරන්න එබූ විට .dmg ගොනුව බාගත වේ. මෙම ඇප් එක වසා (⌘Q), බාගත වූ ගොනුව විවෘත කර Buddhist Era අයිකනය Applications ෆෝල්ඩරයට ඇදගෙන ගොස් Replace ඔබන්න. ඉන්පසු ඇප් එක විවෘත නොවේ නම් System Settings → Privacy & Security හි Open Anyway ඔබන්න.',
                    'Click Update to download the .dmg file. Quit this app (⌘Q), open the downloaded file, drag Buddhist Era to the Applications folder and choose Replace. If the app then does not open, click Open Anyway in System Settings → Privacy & Security.')
                : L('යාවත්කාලීන කරන්න එබූ විට Setup ගොනුව බාගත වේ. බාගත වූ පසු එය විවෘත කර ස්ථාපනය කරන්න — පවතින ඇප් එක ඉවත් කිරීම අවශ්‍ය නැත.',
                    'Tap Update to download the Setup file, then open it to install. You do not need to remove the current app.')) + '</p>' +
            '<div class="bu-app"><img src="icon-192x192.png" alt=""><div><div class="bu-an">' + esc(name) + '</div><div class="bu-am">' + meta + '</div>' +
            (installed ? '<div class="bu-am">' + esc(L('දැනට ඇති අනුවාදය', 'Installed version')) + ': v' + esc(installed) + '</div>' : '') + '</div></div>' +
            (notes || d ? '<button type="button" class="bu-nw' + (notes ? '' : ' no') + '" aria-expanded="false"><span class="bu-nt"><span class="bu-n1">' + esc(L('අලුත් දේ', "What's new")) + '</span>' +
                (d ? '<span class="bu-n2">' + esc(L('අවසන් වරට යාවත්කාලීන කළේ', 'Last updated')) + ' ' + esc(d) + '</span>' : '') + '</span>' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
                (notes ? '<div class="bu-notes" hidden>' + esc(notes) + '</div>' : '') : '') +
            '<div class="bu-ac"><button type="button" class="bu-b bu-m">' + esc(L('වැඩි විස්තර', 'Learn more')) + '</button>' +
            '<button type="button" class="bu-b bu-g">' + esc(L('යාවත්කාලීන කරන්න', 'Update')) + '</button></div></div></div>';
        document.body.appendChild(ov);
        const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
        const onKey = (e) => { if (e.key === 'Escape') close(); };
        document.addEventListener('keydown', onKey);
        ov.querySelector('.bu-x').onclick = close;
        ov.querySelector('.bu-m').onclick = () => openUrl(info.page || info.url);
        ov.querySelector('.bu-g').onclick = () => { openUrl(info.url); close(); };
        const nw = ov.querySelector('.bu-nw'), nt = ov.querySelector('.bu-notes');
        if (nw && nt) nw.onclick = () => { const o = nt.hidden; nt.hidden = !o; nw.classList.toggle('on', o); nw.setAttribute('aria-expanded', o ? 'true' : 'false'); };
    }

    function check() {
        if (navigator.onLine === false) return;
        getJson('app-build.json', 4000)
            .then(local => (local && local.store) ? [local, null]   // Microsoft Store (MSIX): යාවත්කාලීන කරන්නේ Store එකයි
                : getJson(VERSION_URL + '?t=' + Date.now(), 8000).then(remote => [local, remote]))
            .then(([local, remote]) => {
                // app-build.json හි platform: 'mac' නම් app-version.json හි mac කොටස, නැත්නම් windows
                const isMac = !!(local && local.platform === 'mac');
                const info = remote && remote[isMac ? 'mac' : 'windows'];
                if (info && info.url && cmpVer(info.version, local.version) > 0) show(info, local.version, isMac);
            })
            .catch(err => console.warn('App update check skipped:', err && err.message ? err.message : err));
    }
    window.addEventListener('load', () => setTimeout(check, 1500));
})();

/* Android Back බොත්තම (MainActivity.java): උප පිටුවක් (සජ්ඣායනා, අරුණ, උපෝසථ, තොරතුරු, සැකසුම් ආදී) විවෘතව ඇත්නම් true.
   false නම් ප්‍රධාන පිටුවේ සිටින නිසා Back එක් වරක් එබූ විට ඇප් එකෙන් ඉවත් වේ — history හි ඉතිරි වූ පැරණි පියවර නොසලකා. */
window.beSubPageOpen = function () {
    var ids = ['vnOverlay', 'chOverlay', 'spOverlay', 'upOverlay', 'infoOverlay', 'gnOverlay', 'calOverlay', 'setOverlay', 'remOv', 'dawnChartOv'];
    for (var i = 0; i < ids.length; i++) {
        var e = document.getElementById(ids[i]);
        if (!e) continue;
        var cs = getComputedStyle(e);
        if (cs.display !== 'none' && cs.visibility !== 'hidden') return true;
    }
    return false;
};
