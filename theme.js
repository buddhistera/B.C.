/* =====================================================================
   theme.js — වර්ණ තේමා (15) + සැකසුම් පුවරුව (භාෂාව / වර්ණ තේමාව)
   ---------------------------------------------------------------------
   • <head> තුළ ඉක්මනින්ම load වේ (defer නැතිව) → පිටුව පෙන්වීමට පෙර තේමාව යෙදේ (වර්ණ "පිපිරීමක්" නැත).
   • තේමාව: <html data-theme="..."> ; අඳුරු තේමා දෙකට (dark, midnight) body.dark-mode ද යොදයි
     → පවතින dark-mode CSS / JS සියල්ල එලෙසම ක්‍රියා කරයි.
   • වර්ණ: theme.css (තේමාවකට විචල්‍ය කට්ටලයක් — සියලු පිටු ඒවායින් වර්ණ ගනී).
   • තේමාවක් වෙනස් වූ විට window එකට 'themechange' event එකක් යවයි.
   • localStorage: 'appTheme' (නව) — පැරණි 'theme' (dark / light) ද ගැළපෙන ලෙස යාවත්කාලීන කරයි.
   ===================================================================== */
(function () {
  'use strict';
  var W = window, doc = document, root = doc.documentElement;

  // sw = සැකසුම් පුවරුවේ පෙන්වන වර්ණ කවය ; meta = බ්‍රවුසර/ඇප් තීරුවේ වර්ණය
  // ලා පැහැ 5 · තද පැහැ 5 (අඳුරු 2 ඇතුළුව) · දීප්ත පැහැ 5
  var THEMES = [
    { id: 'cream',     dark: 0, sw: '#e9d6ab',           meta: '#fbf4e4', n: { si: 'ක්‍රීම්',     en: 'Cream',        hi: 'क्रीम',       my: 'ခရင်မ်',        th: 'ครีม', zh: '奶油色', vi: 'Kem' } },
    { id: 'yellow',    dark: 0, sw: '#f3dc6b',           meta: '#fffbe6', n: { si: 'ලා කහ',     en: 'Light yellow', hi: 'हल्का पीला',  my: 'အဝါဖျော့',      th: 'เหลืองอ่อน', zh: '浅黄', vi: 'Vàng nhạt' } },
    { id: 'lightblue', dark: 0, sw: '#86b8ea',           meta: '#eef5fd', n: { si: 'ලා නිල්',    en: 'Light blue',   hi: 'हल्का नीला',  my: 'အပြာဖျော့',     th: 'ฟ้าอ่อน', zh: '浅蓝', vi: 'Xanh dương nhạt' } },
    { id: 'mint',      dark: 0, sw: '#8fdcbe',           meta: '#eefaf4', n: { si: 'ලා කොළ',    en: 'Mint',         hi: 'मिंट',        my: 'မင့်',           th: 'มินต์', zh: '薄荷绿', vi: 'Xanh bạc hà' } },
    { id: 'sepia',     dark: 0, sw: '#c8a678',           meta: '#f4ecd8', n: { si: 'සේපියා',     en: 'Sepia',        hi: 'सीपिया',      my: 'ဆီပီယာ',         th: 'ซีเปีย', zh: '复古棕', vi: 'Nâu cổ điển' } },
    { id: 'forest',    dark: 0, sw: '#1f5a3a', deep: 1,  meta: '#1b4d33', n: { si: 'තද කොළ',    en: 'Forest',       hi: 'वन हरा',      my: 'တောစိမ်း',      th: 'เขียวป่า', zh: '森林绿', vi: 'Xanh lá rừng' } },
    { id: 'lotus',     dark: 0, sw: '#952141', deep: 1,  meta: '#86183a', n: { si: 'නෙළුම්',    en: 'Lotus',        hi: 'कमल',         my: 'ကြာ',            th: 'บัว', zh: '莲花红', vi: 'Đỏ sen' } },
    { id: 'rose',      dark: 0, sw: '#ff005f', bright: 1, meta: '#ff005f', n: { si: 'රෝස',       en: 'Rose',         hi: 'गुलाबी',      my: 'ပန်းရောင်',      th: 'ชมพู', zh: '玫瑰红', vi: 'Hồng' } },
    { id: 'teal',      dark: 0, sw: '#00c2ae', bright: 1, meta: '#00c2ae', n: { si: 'කොළ නිල්',   en: 'Teal',         hi: 'टील',         my: 'စိမ်းပြာ',       th: 'เขียวหัวเป็ด', zh: '青绿', vi: 'Xanh mòng két' } },
    { id: 'olive',     dark: 0, sw: '#b2ac11', bright: 1, meta: '#b2ac11', n: { si: 'ඔලිව්',      en: 'Olive',        hi: 'जैतूनी',      my: 'သံလွင်ရောင်',    th: 'เขียวมะกอก', zh: '橄榄绿', vi: 'Ô liu' } },
    { id: 'coral',     dark: 0, sw: '#ffafa8', bright: 1, meta: '#ffafa8', n: { si: 'කොරල්',      en: 'Coral',        hi: 'मूंगा',       my: 'သန္တာ',           th: 'ปะการัง', zh: '珊瑚色', vi: 'San hô' } },
    { id: 'seafoam',   dark: 0, sw: '#b0ebd2', bright: 1, meta: '#b0ebd2', n: { si: 'මුහුදු පෙණ', en: 'Seafoam',      hi: 'समुद्री झाग', my: 'ပင်လယ်အမြှုပ်',  th: 'ฟองทะเล', zh: '海沫绿', vi: 'Xanh bọt biển' } },
    { id: 'dark',      dark: 1, sw: ['#000000', '#ffffff'], meta: '#000000', n: { si: 'කළු සුදු',   en: 'Black & white', hi: 'काला-सफ़ेद', my: 'အဖြူအမည်း',     th: 'ขาวดำ', zh: '黑白', vi: 'Đen trắng' } },
    { id: 'midnight',  dark: 1, sw: ['#0b1030', '#e6c260'], meta: '#0b1030', n: { si: 'රාත්‍රී නිල්', en: 'Midnight',     hi: 'मध्यरात्रि',  my: 'သန်းခေါင်',      th: 'เที่ยงคืน', zh: '午夜蓝', vi: 'Nửa đêm' } },
    { id: 'charcoal',  dark: 1, sw: ['#000000', '#d97757'], meta: '#000000', n: { si: 'කළු',        en: 'Black',        hi: 'काला',        my: 'အနက်',           th: 'ดำ', zh: '纯黑', vi: 'Đen' } }
  ];
  var BY = {}; THEMES.forEach(function (t) { BY[t.id] = t; });
  var DEFAULT_LIGHT = 'cream', DEFAULT_DARK = 'midnight';

  var TX = {
    title:  { si: 'සැකසුම්',      en: 'Settings',     hi: 'सेटिंग्स',    my: 'ဆက်တင်များ',     th: 'การตั้งค่า', zh: '设置', vi: 'Cài đặt' },
    lang:   { si: 'භාෂාව',        en: 'Language',     hi: 'भाषा',        my: 'ဘာသာစကား',       th: 'ภาษา', zh: '语言', vi: 'Ngôn ngữ' },
    theme:  { si: 'වර්ණ තේමාව',   en: 'Colour theme', hi: 'रंग थीम',      my: 'အရောင်',          th: 'ธีมสี', zh: '颜色主题', vi: 'Chủ đề màu' },
    light:  { si: 'ලා පැහැ',      en: 'Light',        hi: 'हल्के रंग',    my: 'အဖျော့ရောင်',    th: 'สีอ่อน', zh: '浅色系', vi: 'Màu nhạt' },
    deep:   { si: 'තද පැහැ',      en: 'Deep',         hi: 'गहरे रंग',     my: 'အရင့်ရောင်',     th: 'สีเข้ม', zh: '深色系', vi: 'Màu đậm' },
    bright: { si: 'දීප්ත පැහැ',    en: 'Bright',       hi: 'चटक रंग',      my: 'တောက်ပရောင်',    th: 'สีสด', zh: '亮色系', vi: 'Màu tươi' },
    font:   { si: 'අකුරු',        en: 'Font',         hi: 'फ़ॉन्ट',       my: 'ဖောင့်',          th: 'แบบอักษร', zh: '字体', vi: 'Phông chữ' },
    fdef:   { si: 'පෙරනිමි',      en: 'Default',      hi: 'डिफ़ॉल्ट',     my: 'မူလ',             th: 'ค่าเริ่มต้น', zh: '默认', vi: 'Mặc định' },
    fnote:  { si: 'සියලු අකුරු ඇප් එක සමඟම ඇත — අන්තර්ජාලය අවශ්‍ය නැත.',
              en: 'All fonts come with the app — no internet needed.',
              hi: 'सभी फ़ॉन्ट ऐप के साथ ही हैं — इंटरनेट की आवश्यकता नहीं।',
              my: 'ဖောင့်အားလုံး အက်ပ်နှင့်အတူ ပါဝင်သည် — အင်တာနက် မလိုပါ။',
              th: 'แบบอักษรทั้งหมดมาพร้อมแอป — ไม่ต้องใช้อินเทอร์เน็ต',
              zh: '所有字体均随应用附带，无需联网。',
              vi: 'Tất cả phông chữ đều đi kèm ứng dụng — không cần Internet.' },
    close:  { si: 'වසන්න',        en: 'Close',        hi: 'बंद करें',     my: 'ပိတ်ရန်',         th: 'ปิด', zh: '关闭', vi: 'Đóng' },
    loading:{ si: 'පූරණය වෙමින්…', en: 'Loading…',     hi: 'लोड हो रहा है…', my: 'ဖွင့်နေသည်…',  th: 'กำลังโหลด…', zh: '加载中…', vi: 'Đang tải…' }
  };

  function lang() { try { return (typeof currentLang !== 'undefined' && currentLang) || 'en'; } catch (e) { return 'en'; } }
  function L(o) { var l = lang(); return o[l] || o.en; }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------------- අකුරු (font) — ඇප් එක සමඟම ඇති අකුරු පමණි (බාගත කිරීමක් / අන්තර්ජාලයක් නැත) ----------------
     • 'appFont.<භාෂාව>' = තෝරාගත් අකුරු id (භාෂාවකට වෙනම). 'def' = පෙරනිමි Noto Sans අකුරු.
     • තෝරාගත් අකුරු <html data-uf> + --uf මගින් සියලු පිටුවලට (සජ්ඣායනා, උපෝසථ, ගණනය…) යෙදේ;
       එහි නැති අකුරු (ඉංග්‍රීසි, emoji ආදිය) පෙරනිමි Noto අකුරුවලින් පෙන්වයි.
     • Noto Sans / Serif අකුරු style.css හි @font-face (fonts/*.woff2) මගින් දැනටමත් ඇත.
     • src = theme.js මෙහිම @font-face සාදන අකුරු (අභය — fonts/AbhayaUni-Variable.woff2, SIL OFL; pitaka.lk).
     • sz = සිංහල අකුරු පමණක් විශාල කරන ප්‍රතිශතය (size-adjust) — අභය Noto Sans Sinhala ට වඩා කුඩාවට
       පෙනෙන නිසා, අකුරු උස Noto හා සමාන වන ලෙස මැනීමෙන් ගත් අගය. ඉංග්‍රීසි / අංක වෙනස් නොවේ.
     • stack = උපාංගයේම ඇති අකුරු (චීන) — බාගත කිරීමක් නැත.
     • files = බර (weight) අනුව වෙනම ගොනු: [ගොනුව, බර පරාසය] (අභය ලිබ්‍රේ — fonts/AbhayaLibre-*.woff2, SIL OFL; Google Fonts / Mooniak).
     • siOnly = සිංහල අකුරු පමණක් මෙම අකුරෙන්; ඉංග්‍රීසි / අංක පෙරනිමි Noto Sans අකුරෙන්.
     • ඉවත් කළ id (ගංගානී ආදිය) → පෙරනිමි. */
  var FONT_ALIAS = {};
  var FONTS = {
    si: [
      { id: 'def',        base: 'Noto Sans Sinhala' },
      { id: 'notoserif',  fam: 'Noto Serif Sinhala', n: 'Noto Serif', d: 'Noto Serif Sinhala' },
      { id: 'abhayauni',  fam: 'Abhaya Uni', src: 'AbhayaUni-Variable', wr: '400 800', sz: 122, n: 'අභය', d: 'Abhaya Uni' },
      { id: 'abhaya',     fam: 'Abhaya Libre', sz: 130, siOnly: 1, n: 'අභය ලිබ්‍රේ', d: 'Abhaya Libre',
        files: [['AbhayaLibre-Regular', '100 450'], ['AbhayaLibre-Medium', '451 550'], ['AbhayaLibre-SemiBold', '551 650'], ['AbhayaLibre-Bold', '651 900']] }
    ],
    en: [
      { id: 'def',        base: 'Noto Sans' },
      { id: 'notoserif',  fam: 'Noto Serif', n: 'Noto Serif', d: 'Serif' }
    ],
    hi: [
      { id: 'def',        base: 'Noto Sans Devanagari' },
      { id: 'notoserif',  fam: 'Noto Serif Devanagari', n: 'Noto Serif Devanagari', d: 'सेरिफ़' }
    ],
    my: [
      { id: 'def',        base: 'Noto Sans Myanmar' },
      { id: 'notoserif',  fam: 'Noto Serif Myanmar', n: 'Noto Serif Myanmar', d: 'Serif' }
    ],
    th: [
      { id: 'def',        base: 'Noto Sans Thai' },
      { id: 'notoserif',  fam: 'Noto Serif Thai', n: 'Noto Serif Thai', d: 'มีเชิง' }
    ],
    zh: [   // චීන: උපාංගයේම ඇති අකුරු (බාගත කිරීමක් නැත)
      { id: 'def',        base: 'Noto Sans SC', d0: '系统黑体' },
      { id: 'serif',      fam: 'Noto Serif CJK SC', stack: "'Noto Serif CJK SC','Noto Serif SC','Source Han Serif SC','Songti SC','STSong','SimSun',serif", n: '宋体', d: '系统宋体' }
    ],
    vi: [   // වියට්නාම්: ලතින් අකුරු — ඇප් එක සමඟම ඇති Noto Sans / Serif (Latin) සියලු වියට්නාම් අකුරු (ă â đ ê ô ơ ư + ස්වර ලකුණු) ආවරණය කරයි
      { id: 'def',        base: 'Noto Sans' },
      { id: 'notoserif',  fam: 'Noto Serif', n: 'Noto Serif', d: 'Có chân' }
    ]
  };
  var FSAMPLE = { si: 'නමො තස්ස භගවතො අරහතො', en: 'Namo tassa · Saṃyutta Nikāya', hi: 'नमो तस्स भगवतो अरहतो',
                  my: 'နမော တဿ ဘဂဝတော အရဟတော', th: 'นะโม ตัสสะ ภะคะวะโต', zh: '南无本师释迦牟尼佛',
                  vi: 'Namo tassa · Đức Phật Thích Ca' };
  var FBACK = "'Noto Sans','Noto Sans Sinhala','Noto Sans Devanagari','Noto Sans Myanmar','Noto Sans Thai','Noto Sans SC',sans-serif";

  function fontLang() {
    var l = null;
    try { if (typeof currentLang !== 'undefined') l = currentLang; } catch (e) {}
    l = l || read('appLang') || 'en';
    return FONTS[l] ? l : 'en';
  }
  function fontFor(l) {
    var id = read('appFont.' + l), list = FONTS[l];
    if (l === 'si' && FONT_ALIAS[id]) id = FONT_ALIAS[id];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }
  function fontCss(f) {
    var id = 'uf-' + f.fam.replace(/\W+/g, '');
    if (doc.getElementById(id)) return;
    if (f.src || f.files) {     // ඇප් එක සමඟ ඇති අකුරු — @font-face පමණයි (භාවිත වන තුරු බාගත නොවේ)
      var st = doc.createElement('style'); st.id = id;
      var face = function (file, wr, range, adj) {
        return "@font-face{font-family:'" + f.fam + "';src:url(fonts/" + file + ".woff2) format('woff2');font-weight:" + wr +
          ';font-style:normal;font-display:swap;unicode-range:' + range + (adj ? ';size-adjust:' + adj + '%' : '') + '}';
      };
      var SI = 'U+0D80-0DFF,U+111E1-111F4,U+200C-200D,U+25CC';     // සිංහල (+ ZWJ / ZWNJ, තිත් කවය)
      var css = '';
      (f.files || [[f.src, f.wr || '400']]).forEach(function (x) {
        if (!f.siOnly) css += face(x[0], x[1], 'U+0000-0D7F,U+0E00-111E0,U+111F5-10FFFF', 0);
        css += face(x[0], x[1], SI, f.sz || 0);
      });
      st.textContent = css;
      (doc.head || root).appendChild(st);
      return;
    }
  }
  function fontStack(f) { return f.stack || ("'" + (f.fam || f.base) + "'," + FBACK); }
  function applyFont() {
    var f = fontFor(fontLang());
    if (!f.fam) { root.removeAttribute('data-uf'); root.style.removeProperty('--uf'); return; }
    fontCss(f);
    root.setAttribute('data-uf', f.id);
    root.style.setProperty('--uf', fontStack(f));
  }
  (function () {   // සියලු පිටු සඳහා එක් රීතියක් (code / textarea සහ සැකසුම්වල නිදර්ශන පෙළ හැර)
    var st = doc.createElement('style'); st.id = 'ufStyle';
    st.textContent = 'html[data-uf] body,html[data-uf] body :not(code):not(pre):not(kbd):not(samp):not(textarea):not(.st-fs){font-family:var(--uf)!important}';
    (doc.head || root).appendChild(st);
  })();
  applyFont();

  /* ---------------- තේමාව තීරණය / යෙදීම ---------------- */
  var RENAMED = { lavender: 'sepia' };   // ඉවත් කළ තේමා → ඒ වෙනුවට එක් කළ තේමාව
  function initialId() {
    var id = read('appTheme'); if (RENAMED[id]) id = RENAMED[id];
    if (BY[id]) return id;
    return read('theme') === 'dark' ? DEFAULT_DARK : DEFAULT_LIGHT;   // පැරණි අඳුරු/ආලෝකමත් තේරීම
  }
  var cur = initialId();

  function setMeta(t) {
    var m = doc.querySelector('meta[name="theme-color"]');
    if (!m) { m = doc.createElement('meta'); m.name = 'theme-color'; (doc.head || root).appendChild(m); }
    m.content = t.meta;
  }
  function applyBody() {
    var t = BY[cur];
    if (doc.body) doc.body.classList.toggle('dark-mode', !!t.dark);
  }
  function applyRoot() {
    var t = BY[cur];
    root.setAttribute('data-theme', t.id);
    root.classList.toggle('theme-dark', !!t.dark);
    root.classList.toggle('theme-deep', !!t.deep);
    root.classList.toggle('theme-bright', !!t.bright);
    root.style.colorScheme = t.dark ? 'dark' : 'light';
    setMeta(t);
  }

  function set(id) {
    if (!BY[id]) return;
    var was = BY[cur], t = BY[id];
    cur = id;
    store('appTheme', id);
    store('theme', t.dark ? 'dark' : 'light');                 // script.js / පැරණි කේතය සඳහා
    store(t.dark ? 'lastDarkTheme' : 'lastLightTheme', id);
    applyRoot(); applyBody();
    if (typeof W.updateUI === 'function') { try { W.updateUI(); } catch (e) {} }
    try { W.dispatchEvent(new CustomEvent('themechange', { detail: { id: id, dark: !!t.dark, darkChanged: !!was.dark !== !!t.dark } })); } catch (e) {}
    syncPanel();
  }

  applyRoot();
  if (doc.body) applyBody();
  doc.addEventListener('DOMContentLoaded', applyBody);

  W.AppTheme = {
    list: THEMES,
    get: function () { return cur; },
    isDark: function () { return !!BY[cur].dark; },
    set: set,
    applyBody: applyBody,
    // ආලෝකමත් ↔ අඳුරු මාරුව (පැරණි toggleDarkMode සඳහා): අවසන් වරට තෝරාගත් ලා / අඳුරු තේමාවට
    toggle: function () {
      if (BY[cur].dark) { var l = read('lastLightTheme'); if (RENAMED[l]) l = RENAMED[l]; set(BY[l] && !BY[l].dark ? l : DEFAULT_LIGHT); }
      else { var d = read('lastDarkTheme'); set(BY[d] && BY[d].dark ? d : DEFAULT_DARK); }
    }
  };

  /* ---------------- සැකසුම් පුවරුව ---------------- */
  var ov = null, pushed = false, langOpen = false, fontOpen = false, waitTimer = 0;

  function swatch(t) {
    var c = Array.isArray(t.sw)
      ? '<i class="st-dot st-split" style="--a:' + t.sw[0] + ';--b:' + t.sw[1] + '"></i>'
      : '<i class="st-dot" style="background:' + t.sw + '"></i>';
    return '<button type="button" class="st-sw" data-t="' + t.id + '" role="radio" aria-checked="false">' + c +
      '<span class="st-swl">' + L(t.n) + '</span></button>';
  }

  function langs() {
    try { if (typeof APP_LANGS !== 'undefined') return APP_LANGS; } catch (e) {}
    return ['si', 'en'];
  }
  function langName(k) {
    try { if (typeof LANG_NAMES !== 'undefined' && LANG_NAMES[k]) return LANG_NAMES[k]; } catch (e) {}
    return k;
  }

  function build() {
    if (!ov) {
      ov = doc.createElement('div');
      ov.id = 'setOverlay';
      ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      doc.body.appendChild(ov);
      ov.addEventListener('click', onClick);
    }
    var cl = lang();
    var light = THEMES.filter(function (t) { return !t.dark && !t.deep && !t.bright; });
    var bright = THEMES.filter(function (t) { return t.bright; });
    var deep = THEMES.filter(function (t) { return t.dark || t.deep; });
    var others = langs().filter(function (k) { return k !== cl; });
    var fl = fontLang(), fonts = FONTS[fl], fsel = fontFor(fl);
    var famOf = fontStack;
    var fontInfo = function (f) {
      return '<span class="st-fl"><b>' + (f.fam ? f.n : L(TX.fdef)) + '</b><small>' + (f.fam ? f.d : (f.d0 || f.base)) + '</small></span>';
    };
    /* තෝරාගත් අකුරු ඉහළින්; අනෙක් ඒවා භාෂා ලැයිස්තුව මෙන් පහළට දිගහැරේ.
       නිදර්ශන පෙළේ අකුරු යොදන්නේ ලැයිස්තුව විවෘත කළ විට පමණි (data-ff) — නැත්නම් අකුරු සියල්ල බාගත වේ */
    var fontBtn = function (f) {
      return '<button type="button" class="st-fo" data-f="' + f.id + '" role="option">' + fontInfo(f) +
        '<span class="st-fs" lang="' + fl + '" data-ff="' + famOf(f).replace(/"/g, '&quot;') + '">' + FSAMPLE[fl] + '</span></button>';
    };
    var fontBox = '<div class="st-lang st-fsel' + (fontOpen ? ' open' : '') + '">' +
      '<button type="button" class="st-cur st-fcur" aria-expanded="' + (fontOpen ? 'true' : 'false') + '" aria-controls="stFontList">' +
        '<span class="st-curn">' + fontInfo(fsel) + '<span class="st-fs" lang="' + fl + '" style="font-family:' + famOf(fsel).replace(/"/g, '&quot;') + '">' + FSAMPLE[fl] + '</span></span>' +
        '<svg class="st-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<div class="st-list" id="stFontList"><div class="st-listin" role="listbox" aria-label="' + L(TX.font) + '">' +
        fonts.filter(function (f) { return f.id !== fsel.id; }).map(fontBtn).join('') +
      '</div></div></div>';
    ov.setAttribute('lang', cl);
    ov.innerHTML =
      '<div class="st-bg" data-close="1"></div>' +
      '<section class="st-sheet" aria-labelledby="stTitle">' +
        '<header class="st-head"><h2 id="stTitle">' + L(TX.title) + '</h2>' +
          '<button type="button" class="st-x" data-close="1" aria-label="' + L(TX.close) + '" title="' + L(TX.close) + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
        '<div class="st-body">' +
          '<div class="st-col st-col1">' +                     // තිරස් (landscape) විට: වම් තීරුව
          '<h3 class="st-sec">' + L(TX.lang) + '</h3>' +
          '<div class="st-lang' + (langOpen ? ' open' : '') + '">' +
            '<button type="button" class="st-cur" aria-expanded="' + (langOpen ? 'true' : 'false') + '" aria-controls="stLangList">' +
              '<span class="st-curn" lang="' + cl + '">' + langName(cl) + '</span>' +
              '<svg class="st-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
            '<div class="st-list" id="stLangList"><div class="st-listin">' + others.map(function (k) {
              return '<button type="button" class="st-lo" data-l="' + k + '" lang="' + k + '">' + langName(k) + '</button>';
            }).join('') + '</div></div>' +
          '</div>' +
          '<h3 class="st-sec">' + L(TX.font) + '</h3>' +
          fontBox +
          '<p class="st-note">' + L(TX.fnote) + '</p>' +
          '</div><div class="st-col st-col2">' +              // දකුණු තීරුව
          '<h3 class="st-sec">' + L(TX.theme) + '</h3>' +
          '<div class="st-sub">' + L(TX.light) + '</div>' +
          '<div class="st-grid" role="radiogroup" aria-label="' + L(TX.light) + '">' + light.map(swatch).join('') + '</div>' +
          '<div class="st-sub">' + L(TX.deep) + '</div>' +
          '<div class="st-grid" role="radiogroup" aria-label="' + L(TX.deep) + '">' + deep.map(swatch).join('') + '</div>' +
          '<div class="st-sub">' + L(TX.bright) + '</div>' +
          '<div class="st-grid" role="radiogroup" aria-label="' + L(TX.bright) + '">' + bright.map(swatch).join('') + '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
    syncPanel();
  }

  function syncPanel() {
    if (!ov) return;
    ov.querySelectorAll('.st-sw').forEach(function (b) {
      var on = b.getAttribute('data-t') === cur;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  function setLangOpen(open) {
    langOpen = open;
    var box = ov && ov.querySelector('.st-lang:not(.st-fsel)');
    if (!box) return;
    box.classList.toggle('open', open);
    box.querySelector('.st-cur').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function pickLang(l, btn) {
    if (typeof W.toggleLanguage !== 'function' || l === lang()) { setLangOpen(false); return; }
    W.toggleLanguage(l);                          // script.js: අවශ්‍ය නම් භාෂා ගොනුව load කර මාරු කරයි
    if (lang() === l) { langOpen = false; build(); return; }
    // භාෂා ගොනුව තවම load වෙමින් — අවසන් වූ පසු පුවරුව නැවත සාදයි
    if (btn) { btn.disabled = true; btn.classList.add('wait'); btn.setAttribute('data-wait', L(TX.loading)); }
    clearInterval(waitTimer);
    var n = 0;
    waitTimer = setInterval(function () {
      if (lang() === l) { clearInterval(waitTimer); langOpen = false; build(); }
      else if (++n > 150) { clearInterval(waitTimer); if (btn) { btn.disabled = false; btn.classList.remove('wait'); } }
    }, 100);
  }

  function onClick(e) {
    var t = e.target;
    if (t.closest('[data-close]')) { closeSettings(); return; }
    var sw = t.closest('.st-sw');
    if (sw) { set(sw.getAttribute('data-t')); return; }
    var fo = t.closest('.st-fo');
    if (fo) { pickFont(fo.getAttribute('data-f')); return; }
    if (t.closest('.st-fcur')) { setFontOpen(!fontOpen); return; }
    if (t.closest('.st-cur')) { setLangOpen(!langOpen); return; }
    var lo = t.closest('.st-lo');
    if (lo) { pickLang(lo.getAttribute('data-l'), lo); return; }
  }

  function setFontOpen(open) {
    fontOpen = open;
    var box = ov && ov.querySelector('.st-fsel');
    if (!box) return;
    if (open) {
      FONTS[fontLang()].forEach(function (f) { if (f.fam) fontCss(f); });
      box.querySelectorAll('.st-fs[data-ff]').forEach(function (e) { e.style.fontFamily = e.getAttribute('data-ff'); e.removeAttribute('data-ff'); });
    }
    box.classList.toggle('open', open);
    box.querySelector('.st-fcur').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function pickFont(id) {
    store('appFont.' + fontLang(), id);
    applyFont();
    if (!ov) return;
    var body = ov.querySelector('.st-body'), y = body ? body.scrollTop : 0;
    fontOpen = false; build();                       // තෝරාගත් අකුරු ඉහළට
    body = ov.querySelector('.st-body'); if (body) body.scrollTop = y;
  }

  function onKey(e) { if (e.key === 'Escape') closeSettings(); }
  function onPop() { if (pushed) { pushed = false; hide(); } }

  function hide() {
    if (!ov) return;
    ov.classList.remove('on');
    doc.removeEventListener('keydown', onKey);
    clearInterval(waitTimer);
  }

  function openSettings() {
    langOpen = false; fontOpen = false;
    build();
    ov.classList.add('on');
    doc.addEventListener('keydown', onKey);
    if (!pushed) { try { history.pushState({ st: 1 }, ''); pushed = true; } catch (e) { pushed = false; } }
    var x = ov.querySelector('.st-x'); if (x) try { x.focus({ preventScroll: true }); } catch (e) {}
  }
  function closeSettings() {
    if (pushed) { pushed = false; hide(); try { history.back(); } catch (e) {} }
    else hide();
  }

  W.addEventListener('popstate', onPop);
  doc.addEventListener('DOMContentLoaded', function () {   // භාෂාව මාරු වූ විට එම භාෂාවේ අකුරු
    var o = W.toggleLanguage;
    if (typeof o !== 'function' || o.__uf) return;
    var w = function () { var r = o.apply(this, arguments); try { applyFont(); } catch (e) {} return r; };
    w.__uf = 1; W.toggleLanguage = w;
  });
  W.AppFont = { apply: applyFont, list: FONTS };
  W.openSettings = openSettings;
  W.closeSettings = closeSettings;
})();
