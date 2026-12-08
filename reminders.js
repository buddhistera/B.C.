/* =====================================================================
   reminders.js — සිහි කැඳවීම් (දැනුම්දීම්) සහ මුල් තිරයේ widget  —  Android ඇප් එකට පමණි
   ---------------------------------------------------------------------
   • script.js මගින් load වන්නේ Android ඇප් එකේ (Capacitor) පමණි — වෙබ් අඩවියට / service worker එකට අයත් නැත
     (.vercelignore). ස්වදේශීය කොටස: android-app/native/RemindersPlugin.java, ReminderCore.java, Widget*.java
   • අරුණ පිටුවේ (sunpage.js) 🔔 "සිහි කැඳවීම්" බොත්තමෙන් කවුළුව විවෘත වේ:  openReminders()
       උපෝසථ:   පෙරදින අරුණෝදයේදී  ·  උපෝසථ දින අරුණෝදයේදී
       දිනපතා:  අරුණෝදය  ·  මධ්‍යහ්නය   (නියමිත වේලාවට හෝ විනාඩි 5–30 කට පෙර)
       widget:  මාසික දින දර්ශනය · බුද්ධ වර්ෂය (අතික්කන්ත / අවසිට්ඨ) · දෙකම — "මුල් තිරයට එක් කරන්න"
                පෙනුම: ස්වයංක්‍රීය / ආලෝක / අඳුරු (කළු-සුදු) / විනිවිද (සුදු අකුරු) / විනිවිද (අඳුරු අකුරු)
   • වේලාවන් script.js හි ක්‍රමයටමයි: ඉර උදාව / බැසීම (Astronomy Engine), අරුණෝදය = dawnTime() (භාෂාවේ රටේ රීතිය),
     මධ්‍යහ්නය = ඉර උදාව හා බැසීම අතර මැද. ස්ථානය = අරුණ පිටුවේ "ස්ථානය ලබාගන්න" (නැත්නම් කොළඹ).
   • ඉදිරි දින 60 සඳහා සිහි කැඳවීම් Android වෙත යවයි; ඇප් එක විවෘත කරන සෑම දිනකම (සහ භාෂාව / ස්ථානය වෙනස් කළ විට)
     නැවත ගණනය කරයි. widget දත්ත (දින 370) ද එසේමයි.
   ===================================================================== */
(function () {
  'use strict';
  var W = window, doc = document, LS = W.localStorage;
  if (!(typeof isNativeApp === 'function' && isNativeApp())) return;
  function PL() { return (W.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Reminders) || null; }

  var KEY = 'beReminders', DAYS = 60, WDAYS = 370;
  var DEF = { upoEve: false, upoDay: false, dawn: false, noon: false, dawnOff: 0, noonOff: 0, wStyle: 'auto', sound: 'ting' };
  // android-app/resources/res/raw/be_snd_<id>.ogg  (ReminderCore.SOUNDS)
  var SOUNDS = [['ting', 'කුඩා සීනුව', 'Small bell'], ['notify', 'නිවේදන නාදය', 'Notification tone'],
    ['chime', 'චයිම් නාදය', 'Chime'], ['green', 'Green Patch', 'Green Patch'], ['power', 'Powerhouse', 'Powerhouse']];
  function cfg() { var c = {}; try { c = JSON.parse(LS.getItem(KEY) || '{}') || {}; } catch (e) {} for (var k in DEF) if (!(k in c)) c[k] = DEF[k]; return c; }
  function save(c) { try { LS.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  function anyOn(c) { return c.upoEve || c.upoDay || c.dawn || c.noon; }

  function lang() { try { return (typeof currentLang !== 'undefined' && currentLang) || 'en'; } catch (e) { return 'en'; } }
  function TT(e) { return typeof tx === 'function' ? tx(e) : e; }
  function tr(si, en) { return lang() === 'si' ? si : TT(en); }
  function F(s) { var a = arguments; return String(s).replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); }
  function es(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function isoOf(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function hm(d) { var h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + p2(m) + ' ' + ap; }

  var S = {
    title: ['සිහි කැඳවීම්', 'Reminders'],
    chName: ['උපෝසථ හා අරුණ සිහි කැඳවීම්', 'Uposatha & dawn reminders'],
    chDesc: ['උපෝසථ දින, අරුණෝදය සහ මධ්‍යහ්නය — කුඩා සීනු හඬ', 'Uposatha days, dawn and noon — a small bell'],
    hUpo: ['උපෝසථ', 'Uposatha'], hDaily: ['දිනපතා', 'Every day'], hWid: ['මුල් තිරයේ Widget', 'Home-screen widgets'],
    upoEve: ['උපෝසථයට පෙරදින — අරුණෝදයේදී', 'Day before Uposatha — at dawn'],
    upoDay: ['උපෝසථ දින — අරුණෝදයේදී', 'On the Uposatha day — at dawn'],
    dawn: ['අරුණෝදය', 'Dawn'], noon: ['මධ්‍යහ්නය', 'Noon'],
    atTime: ['නියමිත වේලාවට', 'At the time'], minBefore: ['විනාඩි {0} කට පෙර', '{0} min before'],
    upoT: ['උපෝසථ සිහි කැඳවීම', 'Uposatha reminder'],
    eveF: ['හෙට පසළොස්වක උපෝසථ දිනයයි', 'Tomorrow is the full-moon Uposatha day'],
    eveN: ['හෙට අමාවක උපෝසථ දිනයයි', 'Tomorrow is the new-moon Uposatha day'],
    dayF: ['අද පසළොස්වක උපෝසථ දිනයයි', 'Today is the full-moon Uposatha day'],
    dayN: ['අද අමාවක උපෝසථ දිනයයි', 'Today is the new-moon Uposatha day'],
    dawnAt: ['අරුණෝදය {0}', 'Dawn {0}'], noonAt: ['මධ්‍යහ්නය {0}', 'Noon {0}'],
    inMin: ['විනාඩි {0} කින්', 'in {0} min'],
    next: ['ඊළඟ සිහි කැඳවීම', 'Next reminder'], none: ['සක්‍රිය සිහි කැඳවීම් නැත', 'No reminders turned on'],
    loc: ['ස්ථානය', 'Location'], colombo: ['ස්ථානය තෝරා නැත — කොළඹ අනුව. අරුණ පිටුවේ "ස්ථානය ලබාගන්න" ඔබන්න.', 'Location not set — using Colombo. Tap "Get My Location" on the Sun page.'],
    noPerm: ['දැනුම්දීම් අක්‍රියයි. සිහි කැඳවීම් ලැබීමට ඒවා සක්‍රිය කරන්න.', 'Notifications are off. Turn them on to get reminders.'],
    allow: ['දැනුම්දීම් සක්‍රිය කරන්න', 'Turn on notifications'],
    noExact: ['විනාඩියටම නිවැරදිව ලැබීමට "Alarms & reminders" (එලාම් හා සිහි කැඳවීම්) අවසරය දෙන්න — නැත්නම් විනාඩි කිහිපයක් ප්‍රමාද විය හැක.', 'For on-the-minute reminders allow "Alarms & reminders" — otherwise they may arrive a few minutes late.'],
    exactBtn: ['අවසරය දෙන්න', 'Allow'],
    hSound: ['ශබ්දය තෝරන්න', 'Choose the sound'], play: ['අසන්න', 'Play'],
    soundNote: ['ඔබා අසා බලන්න — උපාංගයේ දැනුම්දීම් (notification) ශබ්ද මට්ටමෙන් වාදනය වේ.', 'Tap to listen — plays at your phone\'s notification volume.'],
    phoneSnd: ['දුරකථනයේ ශබ්දය', 'Phone sound'], pickPhone: ['දුරකථනයේ ශබ්දයක් තෝරන්න…', 'Choose a phone sound…'],
    pickOther: ['දුරකථනයේ වෙනත් ශබ්දයක්…', 'Another phone sound…'],
    pickFile: ['බාගත කළ ශබ්ද ගොනුවක් තෝරන්න…', 'Choose a downloaded sound file…'],
    phoneDenied: ['"Music and audio" (සංගීතය හා ශබ්ද) අවසරය නොමැති නිසා එම ශබ්දය භාවිත කළ නොහැක. දුරකථනයේම ශබ්දයක් හෝ "බාගත කළ ශබ්ද ගොනුවක්" තෝරන්න.',
                  'That sound can\'t be used without the "Music and audio" permission. Choose a built-in phone sound or "a downloaded sound file" instead.'],
    fileFailed: ['ගොනුව භාවිත කළ නොහැකි විය (ශබ්ද ගොනුවක් නොවේ, නැත්නම් 20 MB ට වැඩියි).', 'That file couldn\'t be used (not a sound file, or larger than 20 MB).'],
    note: ['ශබ්දය ක්‍රියාත්මක නම් තෝරාගත් ශබ්දය එක් වරක් නාද වේ (දුරකථනයේ දැනුම්දීම් ශබ්ද මට්ටමෙන්); Silent / Vibrate නම් කම්පනය වේ. උපාංගය වසා තිබූ කාලයේ වේලාව ගෙවුණේ නම්, නැවත දැල්වූ විට (පැය 12 ක් ඇතුළත) සිහි කැඳවීම පෙන්වයි. ඉදිරි දින 60 සඳහා සැකසේ — ඇප් එක විවෘත කරන විට නැවත අලුත් වේ.',
           'The chosen sound plays once at your notification volume; on Silent / Vibrate the phone vibrates. If the phone was off at the time, the reminder appears when it is switched on again (within 12 hours). Set 60 days ahead — renewed each time you open the app.'],
    wCal: ['මාසික දින දර්ශනය', 'Monthly calendar'], wCalD: ['පසළොස්වක (කහ) හා අමාවක (කළු) උපෝසථ දින, අද දිනය', 'Full-moon (yellow) and new-moon (black) Uposatha days, today'],
    wEra: ['බුද්ධ වර්ෂය', 'Buddhist Era'], wEraD: ['වර්ෂය, මාසය, දිනය සහ අතික්කන්ත / අවසිට්ඨ — කුඩාවට', 'Year, month, day with Atikkanta / Avasiṭṭha — compact'],
    wDawn: ['අරුණෝදය සහ මධ්‍යහ්නය', 'Dawn & noon'], wDawnD: ['අද අරුණෝදය හා මධ්‍යහ්න වේලාවන් — ඔබේ ස්ථානයට', 'Today\'s dawn and noon times for your location'],
    wCombo: ['දින දර්ශනය + බුද්ධ වර්ෂය', 'Calendar + Buddhist Era'], wComboD: ['දෙකම එක widget එකක', 'Both in one widget'],
    add: ['＋ එක් කරන්න', '＋ Add'], placed: ['තිරයේ ඇත: {0}', 'On screen: {0}'],
    howAdd: ['මුල් තිරයේ හිස් තැනක් දිගු වේලාවක් ඔබා "Widgets" → "Buddhist Era" තෝරන්න.', 'Long-press an empty spot on the home screen → "Widgets" → "Buddhist Era".'],
    look: ['Widget පෙනුම', 'Widget look'],
    sAuto: ['ස්වයංක්‍රීය', 'Automatic'], sLight: ['ආලෝක', 'Light'], sDark: ['අඳුරු (කළු-සුදු)', 'Dark (black & white)'],
    sClear: ['විනිවිද — සුදු අකුරු', 'Transparent — white text'], sClearDark: ['විනිවිද — අඳුරු අකුරු', 'Transparent — dark text'],
    tapOpen: ['Widget එක ඔබූ විට ඇප් එක විවෘත වේ; දින දර්ශනයේ ‹ › මගින් මාස මාරු කළ හැක.', 'Tapping a widget opens the app; ‹ › on the calendar changes the month.'],
    close: ['වසන්න', 'Close'], be: ['බු. ව.', 'B.E.']
  };
  function T(k) { var v = S[k]; return v ? tr(v[0], v[1]) : k; }

  /* ---------------- වේලාවන් ---------------- */
  function observer() {
    var la = parseFloat(LS.getItem('userLat')), lo = parseFloat(LS.getItem('userLng'));
    if (!(isFinite(la) && isFinite(lo))) { la = 6.9271; lo = 79.8612; }
    return new Astronomy.Observer(la, lo, 0);
  }
  function hasLoc() { return isFinite(parseFloat(LS.getItem('userLat'))) && isFinite(parseFloat(LS.getItem('userLng'))); }
  function sunOf(day, o) {             // day = ප්‍රාදේශීය මධ්‍යම රාත්‍රිය
    var t0 = Astronomy.MakeTime(day), rise = null, set = null, noon = null, dawn = null;
    try { var a = Astronomy.SearchRiseSet('Sun', o, 1, t0, 1); rise = a ? a.date : null; } catch (e) {}
    try { var b = Astronomy.SearchRiseSet('Sun', o, -1, t0, 1); set = b ? b.date : null; } catch (e) {}
    if (rise && set && set > rise) noon = new Date((rise.getTime() + set.getTime()) / 2);
    else { try { var h = Astronomy.SearchHourAngle('Sun', o, 0, t0, 1); noon = h && h.time ? h.time.date : null; } catch (e) {} }
    if (rise) { try { dawn = typeof dawnTime === 'function' ? dawnTime(rise, o) : new Date(rise.getTime() - 30 * 60000); } catch (e) { dawn = new Date(rise.getTime() - 30 * 60000); } }
    return { dawn: dawn, noon: noon };
  }
  function poyaMap(fromISO, toISO) {   // { 'YYYY-MM-DD': 'f' | 'n' }
    var out = {};
    try {
      ensurePoyaDataUpTo(+toISO.slice(0, 4) + 1);
      for (var i = _pLowerBound(function (p) { return p.d >= fromISO; }); i < poyaList.length && poyaList[i].d <= toISO; i++) {
        var p = poyaList[i];
        if (p.t.indexOf('පසළොස්වක') >= 0) out[p.d] = 'f'; else if (p.t.indexOf('අමාවක') >= 0) out[p.d] = 'n';
      }
    } catch (e) {}
    return out;
  }
  function addD(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function dayNo(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }

  /** ඉදිරි දින 60 සිහි කැඳවීම් ලැයිස්තුව */
  function buildItems(c) {
    var out = [], now = Date.now(), o = observer(), t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var pm = poyaMap(isoOf(t0), isoOf(addD(t0, DAYS + 1)));
    var cache = {};
    function sun(i) { return cache[i] || (cache[i] = sunOf(addD(t0, i), o)); }
    function push(kind, code, day, at, title, body) {
      if (!at || isNaN(at.getTime()) || at.getTime() <= now) return;
      out.push({ id: code * 1000000 + (dayNo(day) % 1000000), at: at.getTime(), kind: kind, title: title, body: body });
    }
    for (var i = 0; i < DAYS; i++) {
      var day = addD(t0, i), s = sun(i), k = pm[isoOf(day)], k1 = pm[isoOf(addD(day, 1))], upoAt = null;
      if (c.upoDay && k && s.dawn) { upoAt = s.dawn.getTime(); push('upoDay', 2, day, s.dawn, T('upoT'), T(k === 'f' ? 'dayF' : 'dayN') + ' · ' + F(T('dawnAt'), hm(s.dawn))); }
      if (c.upoEve && k1 && s.dawn) {
        if (upoAt === s.dawn.getTime()) { /* එකම වේලාව — උපෝසථ දින සිහි කැඳවීමට එක් කරයි */ var last = out[out.length - 1]; if (last) last.body += '\n' + T(k1 === 'f' ? 'eveF' : 'eveN'); }
        else { upoAt = s.dawn.getTime(); push('upoEve', 1, day, s.dawn, T('upoT'), T(k1 === 'f' ? 'eveF' : 'eveN') + ' · ' + F(T('dawnAt'), hm(s.dawn))); }
      }
      if (c.dawn && s.dawn) {
        var off = +c.dawnOff || 0, at = new Date(s.dawn.getTime() - off * 60000);
        if (!(off === 0 && upoAt === s.dawn.getTime()))      // උපෝසථ සිහි කැඳවීම දැනටමත් අරුණෝදය වේලාවට ඇත
          push('dawn', 3, day, at, T('dawn'), (off ? F(T('inMin'), off) + ' — ' : '') + F(T('dawnAt'), hm(s.dawn)));
      }
      if (c.noon && s.noon) {
        var off2 = +c.noonOff || 0;
        push('noon', 4, day, new Date(s.noon.getTime() - off2 * 60000), T('noon'), (off2 ? F(T('inMin'), off2) + ' — ' : '') + F(T('noonAt'), hm(s.noon)));
      }
    }
    out.sort(function (a, b) { return a.at - b.at; });
    return out;
  }

  /* ---------------- widget දත්ත ---------------- */
  function eraOf(d) {   // script.js → calculateAll() හි ගණනයමයි (ප්‍රධාන පිටුවේ අගයන්)
    var time = d.getTime(), y = d.getFullYear();
    ensurePoyaDataUpTo(y + 1);
    var vD = isoLocal(vesakDates[y] || (y + '-05-01')).getTime();
    var bY = time <= vD ? y + 543 : y + 544;
    var iT = _pLowerBound(function (p) { return isoLocal(p.d).getTime() >= time; });
    var lastF = _pLastBefore(iT, function (p) { return p.t === 'පසළොස්වක'; });
    var tithi = lastF ? Math.round((time - isoLocal(lastF.d).getTime()) / 864e5) : 1; if (tithi === 0) tithi = 1;
    var lastV = time <= vD ? y - 1 : y;
    var lastVD = isoLocal(vesakDates[lastV]).getTime(), nextVD = isoLocal(vesakDates[lastV + 1]).getTime();
    var totM = Math.round((nextVD - lastVD) / 2551442400);
    var nF = _pFirstFrom(iT, function (p) { return p.t === 'පසළොස්වක'; });
    var bM = nF ? Math.round((isoLocal(nF.d).getTime() - lastVD) / 2551442400) : 1;
    bM = bM <= 0 ? totM : (bM > totM ? totM : bM);
    var nextFull = _pFirstFrom(iT, function (p) { return p.t.indexOf('පසළොස්වක') >= 0; });
    var avsD = nextFull ? Math.round((isoLocal(nextFull.d).getTime() - time) / 864e5) : 0;
    var nextP = poyaList[iT], n = nextP ? Math.round((isoLocal(nextP.d).getTime() - time) / 864e5) : -1, st = '';
    if (nextP && n >= 0) {
      if (lang() === 'si') st = n === 0 ? 'අද උපෝසථ දිනය' : (n === 1 ? 'හෙට උපෝසථ දිනය' : 'උපෝසථයට තව දින ' + n);
      else {
        var nm = TT(nextP.t.indexOf('පසළොස්වක') >= 0 ? 'Full Moon' : 'New Moon');
        st = n === 0 ? TT('Uposatha Day') : (n === 1 ? (typeof txf === 'function' ? txf('Tomorrow is {0} Uposatha Day', nm) : 'Tomorrow is ' + nm + ' Uposatha Day')
          : (typeof txf === 'function' ? txf('{0} days to {1} Uposatha', n, nm) : n + ' days to ' + nm + ' Uposatha'));
      }
    }
    return { r: [bY, bM, tithi, bY - 1, bM - 1, tithi - 1, 5000 - bY, totM - bM, avsD], st: st };
  }
  function firstLine(id, def) { var e = doc.getElementById(id); var t = e ? (e.innerText || e.textContent || '') : ''; t = t.split('\n')[0].trim(); return t || def; }
  /* widget දින දර්ශනයේ සලකුණු — ප්‍රධාන දින දර්ශනය (calendar.js → calMarks) මෙන්: සැබෑ පූර්ණ / නව සඳ (කොටුව) සහ
     සිල් දින (සිංහල) / පුර-අව අටවක (අනෙක් භාෂා) — යටින් නිල් ඉර */
  function calMarks(fromISO, toISO) {
    var astro = {}, sil = {};
    if (typeof W.calMarks !== 'function') return { astro: astro, sil: sil };
    for (var y = +fromISO.slice(0, 4); y <= +toISO.slice(0, 4); y++) {
      var m; try { m = W.calMarks(y); } catch (e) { continue; }
      var k;
      for (k in m.astro) if (k >= fromISO && k <= toISO) astro[k] = m.astro[k].k === 'full' ? 'f' : 'n';
      for (k in m.sil) if (k >= fromISO && k <= toISO) sil[k] = { full: 'f', 'new': 'n', q1: '1', q3: '3' }[m.sil[k]] || '';
    }
    return { astro: astro, sil: sil };
  }
  /* අරුණෝදය / මධ්‍යහ්න widget — ඉදිරි දින 200 (මධ්‍යම රාත්‍රියේ සිට මිනිත්තු), ස්ථානය = අරුණ පිටුවේ තෝරාගත් (නැත්නම් කොළඹ) */
  var DNDAYS = 200;
  function dawnNoon(t0) {
    var o = observer(), t = [];
    for (var i = 0; i < DNDAYS; i++) {
      var x = sunOf(addD(t0, i), o);
      t.push([x.dawn ? x.dawn.getHours() * 60 + x.dawn.getMinutes() : -1, x.noon ? x.noon.getHours() * 60 + x.noon.getMinutes() : -1]);
    }
    return { start: isoOf(t0), t: t };
  }
  function widgetData() {
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var mFrom = isoOf(new Date(t0.getFullYear(), t0.getMonth() - 3, 1)), mTo = isoOf(new Date(t0.getFullYear(), t0.getMonth() + 15, 0)), cm = calMarks(mFrom, mTo);
    var rows = [], st = [];
    for (var i = 0; i < WDAYS; i++) { var e; try { e = eraOf(addD(t0, i)); } catch (x) { e = { r: [], st: '' }; } rows.push(e.r); st.push(e.st); }
    var names = (typeof W.calNames === 'function') ? W.calNames() : null;
    var l = lang();
    return {
      v: 1, lang: l, start: isoOf(t0), rows: rows, st: st,
      poya: poyaMap(mFrom, mTo), astro: cm.astro, sil: cm.sil, dn: dawnNoon(t0),
      dnl: lang() === 'si' ? { dawn: 'අරුණෝදය', noon: 'මධ්‍යහ්නය' } : lang() === 'en' ? { dawn: 'Dawn-rise', noon: 'Noon' } : { dawn: TT('Dawn'), noon: TT('Noon') },
      mon: names ? names.mon : null, wd: names ? names.wd : null, title: l === 'zh' ? '{y}年 {m}' : '{m} {y}',
      lbl: { atk: firstLine('ui-label-atikkanta', 'Atikkanta'), avs: firstLine('ui-label-avasittha', 'Avasiṭṭha'), be: T('be'),
        y: firstLine('ui-short-y1', 'Y'), m: firstLine('ui-short-m1', 'M'), d: firstLine('ui-short-d1', 'D') }
    };
  }

  /* ---------------- Android වෙත යැවීම ---------------- */
  var lastStatus = null, syncT = 0, lastItems = null, lastKey = '';
  function cfgKey(c) { return JSON.stringify(c) + '|' + lang() + '|' + (LS.getItem('userLat') || '') + ',' + (LS.getItem('userLng') || ''); }
  function itemsFor(c) { var k = cfgKey(c); if (lastKey !== k || !lastItems) { lastItems = anyOn(c) ? buildItems(c) : []; lastKey = k; } return lastItems; }
  function ready() { return typeof Astronomy !== 'undefined' && typeof poyaList !== 'undefined' && typeof ensurePoyaDataUpTo === 'function'; }
  function syncNow() {
    var pl = PL(); if (!pl) return Promise.resolve(null);
    if (!ready()) { later(3000); return Promise.resolve(null); }
    var c = cfg(), jobs = [];
    try { jobs.push(pl.setWidgetData({ data: JSON.stringify(widgetData()), style: c.wStyle })); } catch (e) { console.error('widget data', e); }
    try {
      lastKey = ''; var items = itemsFor(c);
      jobs.push(pl.schedule({ items: items, sound: c.sound, channelName: T('chName'), channelDesc: T('chDesc') }).then(function (s) { lastStatus = s; return s; }));
      LS.setItem('beRemSync', isoOf(new Date()) + '|' + lang() + '|' + (LS.getItem('userLat') || '') + ',' + (LS.getItem('userLng') || ''));
    } catch (e) { console.error('reminders', e); }
    return Promise.all(jobs).then(function () { return lastStatus; }, function (e) { console.error(e); return lastStatus; });
  }
  function later(ms) { clearTimeout(syncT); syncT = setTimeout(syncNow, ms == null ? 1200 : ms); }
  function stale() { return LS.getItem('beRemSync') !== isoOf(new Date()) + '|' + lang() + '|' + (LS.getItem('userLat') || '') + ',' + (LS.getItem('userLng') || ''); }

  /* ---------------- කවුළුව ---------------- */
  var CSS = '#remOv{position:fixed;inset:0;z-index:5200;display:none}#remOv.on{display:block}#remOv *{box-sizing:border-box}' +
    '#remOv .rm-bg{position:absolute;inset:0;background:var(--t-scrim,rgba(0,0,0,.5))}' +
    '#remOv .rm-sh{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 12px);transform:translateX(-50%);width:min(460px,calc(100% - 18px));max-height:calc(100% - 24px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;background:var(--t-card,#fffdf6);color:var(--t-tx,#2b1b08);border:1px solid var(--t-bd2,#d7b160);border-radius:22px;box-shadow:0 20px 50px rgba(0,0,0,.35);overflow:hidden}' +
    '#remOv .rm-hd{flex:none;display:flex;align-items:center;gap:10px;padding:12px 10px 12px 18px;border-bottom:1px solid var(--t-bd,#eed8ab);background:var(--t-elev,#fdf9f0)}' +
    '#remOv .rm-hd h2{flex:1;margin:0;font-size:1.12rem;font-weight:800;color:var(--t-ac2,#6b4410)}html.theme-dark #remOv .rm-hd h2{color:var(--t-ac,#f2d478)}' +
    '#remOv .rm-x{width:40px;height:40px;border-radius:50%;border:1px solid var(--t-bd,#eed8ab);background:transparent;color:inherit;font-size:1.3rem;cursor:pointer}' +
    '#remOv .rm-bd{overflow-y:auto;padding:6px 14px 18px;-webkit-overflow-scrolling:touch}' +
    '#remOv h3{margin:16px 4px 6px;font-size:.84rem;letter-spacing:.02em;font-weight:800;color:var(--t-ac2,#6b4410)}html.theme-dark #remOv h3{color:var(--t-ac,#f2d478)}' +
    '#remOv .rm-card{border:1px solid var(--t-bd,#eed8ab);border-radius:16px;background:var(--t-elev,#fdf9f0);overflow:hidden}' +
    '#remOv .rm-row{display:flex;align-items:center;gap:10px;padding:12px 14px;min-height:56px}#remOv .rm-row+.rm-row{border-top:1px solid var(--t-bd,#eed8ab)}' +
    '#remOv .rm-row .lb{flex:1;min-width:0;font-weight:700;line-height:1.4}#remOv .rm-row .lb small{display:block;font-weight:500;opacity:.72;font-size:.78rem;margin-top:2px}' +
    '#remOv select{display:block;margin-top:7px;font:inherit;font-weight:500;font-size:.82rem;padding:6px 8px;border-radius:10px;border:1px solid var(--t-in-bd,#d7b160);background:var(--t-in-bg,#fff);color:var(--t-in-tx,#2b1b08);max-width:100%}' +
    '#remOv .sw{position:relative;flex:none;width:50px;height:30px}#remOv .sw input{opacity:0;width:0;height:0;position:absolute}' +
    '#remOv .sw i{position:absolute;inset:0;border-radius:30px;background:rgba(127,127,127,.35);transition:.2s}#remOv .sw i::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:.2s}' +
    '#remOv .sw input:checked+i{background:var(--t-sw-on,#c08a28)}#remOv .sw input:checked+i::after{transform:translateX(20px)}' +
    '#remOv .rm-warn{margin:10px 0 0;padding:11px 13px;border-radius:14px;background:rgba(198,40,40,.09);border:1px solid rgba(198,40,40,.35);font-size:.85rem;line-height:1.5;display:flex;gap:10px;align-items:center}' +
    '#remOv .rm-warn.amb{background:rgba(232,163,23,.12);border-color:rgba(232,163,23,.45)}#remOv .rm-warn span{flex:1}' +
    '#remOv .rm-btn{flex:none;font:inherit;font-weight:700;font-size:.85rem;padding:9px 14px;border-radius:999px;cursor:pointer;border:0;color:#3b2200;background:linear-gradient(135deg,#fcd34d,#e8a317)}' +
    '#remOv .rm-btn.ghost{background:transparent;color:inherit;border:1px solid var(--t-bd2,#d7b160)}' +
    '#remOv .rm-info{margin:10px 4px 0;font-size:.82rem;line-height:1.55;opacity:.85}#remOv .rm-next{margin:12px 2px 0;padding:10px 12px;border-radius:12px;background:var(--t-elev,#fdf9f0);border:1px dashed var(--t-bd2,#d7b160);font-size:.86rem;line-height:1.5}' +
    '#remOv .rm-snd{display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;font:inherit;font-weight:700;text-align:left;color:inherit;background:transparent;border:0;cursor:pointer}' +
    '#remOv .rm-snd+.rm-snd{border-top:1px solid var(--t-bd,#eed8ab)}#remOv .rm-snd .ck{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid var(--t-bd2,#d7b160);display:flex;align-items:center;justify-content:center;font-size:.8rem;color:#fff}' +
    '#remOv .rm-snd.on .ck{background:var(--t-sw-on,#c08a28);border-color:var(--t-sw-on,#c08a28);color:var(--t-card,#fff)}#remOv .rm-snd .nm{flex:1;min-width:0}' +
    '#remOv .rm-snd .pl{flex:none;width:36px;height:36px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;font:inherit;font-size:.85rem;background:transparent;cursor:pointer;border:1px solid var(--t-bd2,#d7b160);color:var(--t-ac,#8a5a14)}' +
    '#remOv .rm-cur .pl{background:var(--t-sw-on,#c08a28);border-color:var(--t-sw-on,#c08a28);color:var(--t-card,#fff)}#remOv .rm-snd .cv{flex:none;width:18px;text-align:center;opacity:.7;transition:transform .2s}' +
    '#remOv .rm-cur.open .cv{transform:rotate(180deg)}#remOv .rm-cur.open{background:var(--t-acs,rgba(192,138,40,.12))}#remOv .rm-snd:not(.rm-cur) .nm{font-weight:600}' +
    '#remOv .rm-w{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;padding:12px 14px}#remOv .rm-w .rm-btn{margin-left:auto}#remOv .rm-w+.rm-w{border-top:1px solid var(--t-bd,#eed8ab)}' +
    '#remOv .rm-w .pv{flex:none;width:54px;height:54px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.6rem;background:var(--t-card,#fff);border:1px solid var(--t-bd,#eed8ab)}' +
    '#remOv .rm-w .lb{flex:1;min-width:0;font-weight:700;line-height:1.35}#remOv .rm-w .lb small{display:block;font-weight:500;opacity:.72;font-size:.76rem;margin-top:2px}' +
    '#remOv .rm-chips{display:flex;flex-wrap:wrap;gap:8px;padding:12px 14px}#remOv .rm-chip{font:inherit;font-size:.82rem;font-weight:700;padding:8px 12px;border-radius:999px;cursor:pointer;border:1px solid var(--t-bd2,#d7b160);background:transparent;color:inherit}' +
    '#remOv .rm-chip.on{background:var(--t-sw-on,#c08a28);border-color:var(--t-sw-on,#c08a28);color:var(--t-card,#fff)}';

  var OV = null, pushed = false;
  function css() { if (doc.getElementById('remCss')) return; var s = doc.createElement('style'); s.id = 'remCss'; s.textContent = CSS; doc.head.appendChild(s); }
  function offSel(k, v) {
    var h = '<select data-off="' + k + '">';
    [0, 5, 10, 15, 30].forEach(function (m) { h += '<option value="' + m + '"' + (+v === m ? ' selected' : '') + '>' + es(m ? F(T('minBefore'), m) : T('atTime')) + '</option>'; });
    return h + '</select>';
  }
  function sw(k, on) { return '<label class="sw"><input type="checkbox" data-k="' + k + '"' + (on ? ' checked' : '') + '><i></i></label>'; }
  function wRow(kind, icon, t, d, n, pin) {
    return '<div class="rm-w"><div class="pv">' + icon + '</div><div class="lb">' + es(T(t)) + '<small>' + es(T(d)) + (n ? ' · ' + es(F(T('placed'), n)) : '') + '</small></div>' +
      (pin ? '<button class="rm-btn ghost" type="button" data-pin="' + kind + '">' + es(T('add')) + '</button>' : '') + '</div>';
  }
  /* ශබ්දය: තෝරාගත් එක පමණක් පෙනේ; එය ඔබූ විට අනෙක් ශබ්ද පහළට දිගහැරේ (භාෂාව තේරීම මෙන්) */
  var sndOpen = false;
  var sndMsg = '';
  function phoneTitle() { return (lastStatus && lastStatus.phoneTitle) || ''; }
  function sndName(id) {
    if (id === 'phone') return '📱 ' + (phoneTitle() || T('phoneSnd'));
    for (var i = 0; i < SOUNDS.length; i++) if (SOUNDS[i][0] === id) return tr(SOUNDS[i][1], SOUNDS[i][2]); return id;
  }
  function soundHtml(c) {
    var h = '<div class="rm-snd on rm-cur' + (sndOpen ? ' open' : '') + '" role="button" tabindex="0" data-act="sndToggle" aria-expanded="' + sndOpen + '">' +
      '<span class="ck">✓</span><span class="nm">' + es(sndName(c.sound)) + '</span>' +
      '<button type="button" class="pl" data-play="' + c.sound + '" aria-label="' + es(T('play')) + '">▶</button><span class="cv">▾</span></div>';
    if (sndOpen) SOUNDS.forEach(function (x) {
      if (x[0] === c.sound) return;
      h += '<div class="rm-snd" role="button" tabindex="0" data-snd="' + x[0] + '"><span class="ck"></span><span class="nm">' + es(tr(x[1], x[2])) +
        '</span><span class="pl" aria-hidden="true">▶</span></div>';
    });
    if (sndOpen) {                        // දුරකථනයේම ශබ්ද (පද්ධති ශබ්ද තෝරනය)
      if (phoneTitle() && c.sound !== 'phone') h += '<div class="rm-snd" role="button" tabindex="0" data-snd="phone"><span class="ck"></span><span class="nm">' +
        es(sndName('phone')) + '</span><span class="pl" aria-hidden="true">▶</span></div>';
      h += '<div class="rm-snd" role="button" tabindex="0" data-act="pickPhone"><span class="ck"></span><span class="nm">📱 ' +
        es(T(phoneTitle() ? 'pickOther' : 'pickPhone')) + '</span><span class="pl" aria-hidden="true">›</span></div>';
      if (lastStatus && lastStatus.fileOk) h += '<div class="rm-snd" role="button" tabindex="0" data-act="pickFile"><span class="ck"></span><span class="nm">📁 ' +
        es(T('pickFile')) + '</span><span class="pl" aria-hidden="true">›</span></div>';
    }
    if (sndMsg) h += '<div class="rm-info" style="margin:0;padding:10px 14px">⚠️ ' + es(sndMsg) + '</div>';
    return h;
  }
  function redrawSound() { var b = doc.getElementById('remSnd'); if (b) b.innerHTML = soundHtml(cfg()); }
  function nextText(items) {
    if (!items || !items.length) return T('none');
    var n = items[0], d = new Date(n.at), t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var dd = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - t0) / 864e5);
    var day = dd === 0 ? tr('අද', 'Today') : dd === 1 ? tr('හෙට', 'Tomorrow') : isoOf(d);
    return T('next') + ': <b>' + es(day + ' ' + hm(d)) + '</b> — ' + es(n.title);
  }
  function render(st) {
    var c = cfg(), b = OV.querySelector('.rm-bd'), wc = (st && st.widgets) || {}, pin = !!(st && st.pinSupported);
    var h = '<h3>' + es(T('hUpo')) + '</h3><div class="rm-card">' +
      '<div class="rm-row"><div class="lb">' + es(T('upoEve')) + '</div>' + sw('upoEve', c.upoEve) + '</div>' +
      '<div class="rm-row"><div class="lb">' + es(T('upoDay')) + '</div>' + sw('upoDay', c.upoDay) + '</div></div>' +
      '<h3>' + es(T('hDaily')) + '</h3><div class="rm-card">' +
      '<div class="rm-row"><div class="lb">' + es(T('dawn')) + offSel('dawnOff', c.dawnOff) + '</div>' + sw('dawn', c.dawn) + '</div>' +
      '<div class="rm-row"><div class="lb">' + es(T('noon')) + offSel('noonOff', c.noonOff) + '</div>' + sw('noon', c.noon) + '</div></div>';
    if (st && anyOn(c) && !st.notifications) h += '<div class="rm-warn"><span>' + es(T('noPerm')) + '</span><button class="rm-btn" type="button" data-act="perm">' + es(T('allow')) + '</button></div>';
    if (st && anyOn(c) && st.exactNeeded && !st.exact) h += '<div class="rm-warn amb"><span>' + es(T('noExact')) + '</span><button class="rm-btn" type="button" data-act="exact">' + es(T('exactBtn')) + '</button></div>';
    h += '<div class="rm-next" id="remNext">' + (anyOn(c) ? '…' : es(T('none'))) + '</div>';
    if (!hasLoc()) h += '<div class="rm-info">📍 ' + es(T('colombo')) + '</div>';
    else h += '<div class="rm-info">📍 ' + es(T('loc')) + ': ' + es(LS.getItem('userLocName') || (parseFloat(LS.getItem('userLat')).toFixed(3) + '°, ' + parseFloat(LS.getItem('userLng')).toFixed(3) + '°')) + '</div>';
    h += '<div class="rm-info">' + es(T('note')) + '</div>';
    h += '<h3>' + es(T('hSound')) + '</h3><div class="rm-card" id="remSnd">' + soundHtml(c) + '</div><div class="rm-info">' + es(T('soundNote')) + '</div>';
    h += '<h3>' + es(T('hWid')) + '</h3><div class="rm-card">' +
      wRow('calendar', '📅', 'wCal', 'wCalD', wc.calendar, pin) + wRow('era', '☸️', 'wEra', 'wEraD', wc.era, pin) + wRow('combo', '🗓️', 'wCombo', 'wComboD', wc.combo, pin) + wRow('dawn', '🌅', 'wDawn', 'wDawnD', wc.dawn, pin) + '</div>';
    if (!pin) h += '<div class="rm-info">' + es(T('howAdd')) + '</div>';
    h += '<h3>' + es(T('look')) + '</h3><div class="rm-card"><div class="rm-chips">';
    [['auto', 'sAuto'], ['light', 'sLight'], ['dark', 'sDark'], ['clear', 'sClear'], ['clearDark', 'sClearDark']].forEach(function (s) {
      h += '<button type="button" class="rm-chip' + (c.wStyle === s[0] ? ' on' : '') + '" data-style="' + s[0] + '">' + es(T(s[1])) + '</button>';
    });
    h += '</div></div><div class="rm-info">' + es(T('tapOpen')) + '</div>';
    b.innerHTML = h;
    OV.querySelector('.rm-hd h2').textContent = '🔔 ' + T('title');
    OV.querySelector('.rm-x').setAttribute('aria-label', T('close'));
    if (anyOn(c) && ready()) {
      var now = Date.now(), it = itemsFor(c).filter(function (x) { return x.at > now; }), nx = doc.getElementById('remNext');
      if (nx) nx.innerHTML = nextText(it);
    }
  }
  function refresh() { var pl = PL(); if (!pl || !OV) return; pl.status().then(function (s) { lastStatus = s; var c = cfg(); if (s && c.sound === 'phone' && s.sound !== 'phone') { c.sound = s.sound || 'ting'; save(c); } if (OV.classList.contains('on')) render(s); }, function () { render(lastStatus); }); }
  function apply(needPerm) {
    var pl = PL(); if (!pl) return;
    var p = needPerm && anyOn(cfg()) ? pl.requestPermission() : Promise.resolve(null);
    p.then(function () { return syncNow(); }, function () { return syncNow(); }).then(function () { refresh(); });
  }
  function build() {
    css();
    OV = doc.createElement('div'); OV.id = 'remOv';
    OV.innerHTML = '<div class="rm-bg"></div><div class="rm-sh" role="dialog" aria-modal="true"><div class="rm-hd"><h2></h2><button class="rm-x" type="button">✕</button></div><div class="rm-bd"></div></div>';
    doc.body.appendChild(OV);
    OV.querySelector('.rm-bg').onclick = close;
    OV.querySelector('.rm-x').onclick = close;
    OV.addEventListener('change', function (e) {
      var t = e.target, c = cfg();
      if (t.getAttribute('data-k')) { c[t.getAttribute('data-k')] = !!t.checked; save(c); apply(!!t.checked); }
      else if (t.getAttribute('data-off')) { c[t.getAttribute('data-off')] = +t.value; save(c); apply(false); }
    });
    OV.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('button,[role="button"]') : null, pl = PL(); if (!t || !pl) return;
      var act = t.getAttribute('data-act'), pin = t.getAttribute('data-pin'), sty = t.getAttribute('data-style'), snd = t.getAttribute('data-snd'),
          play = t.getAttribute('data-play');
      if (act === 'perm') pl.requestPermission().then(function (s) { if (s && !s.notifications) pl.openNotificationSettings(); refresh(); syncNow(); });
      else if (act === 'exact') pl.openExactSettings();
      else if (act === 'sndToggle') { sndOpen = !sndOpen; sndMsg = ''; redrawSound(); }
      else if (act === 'pickPhone' || act === 'pickFile') {
        var fn = act === 'pickFile' ? pl.pickFile : pl.pickSound; if (!fn) return;
        sndMsg = '';
        fn.call(pl, { title: T('hSound') }).then(function (r) {
          if (r) lastStatus = r;
          if (r && r.picked) { var cp = cfg(); cp.sound = 'phone'; save(cp); try { pl.previewSound({ sound: 'phone' }); } catch (x) {} }
          else if (r && r.denied) sndMsg = T('phoneDenied');
          else if (r && r.failed) sndMsg = T('fileFailed');
          redrawSound(); syncNow();
        }, function () {});
      }
      else if (play) { try { pl.previewSound({ sound: play }); } catch (x) {} }
      else if (snd) {                       // තෝරා අසා බැලීම — තෝරාගත් එක ඉහළට, ලැයිස්තුව විවෘතව පවතී
        var cs = cfg(); cs.sound = snd; save(cs); sndMsg = '';
        try { pl.previewSound({ sound: snd }); } catch (x) {}
        redrawSound(); syncNow();
      }
      else if (pin) pl.pinWidget({ kind: pin }).then(function () { syncNow(); setTimeout(refresh, 4000); });
      else if (sty) { var c = cfg(); c.wStyle = sty; save(c); syncNow().then(refresh); }
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && OV.classList.contains('on')) close(); });
    W.addEventListener('popstate', function () { if (pushed) { pushed = false; hide(); } });
  }
  function hide() { sndOpen = false; sndMsg = ''; if (OV) OV.classList.remove('on'); var pl = PL(); if (pl && pl.stopPreview) { try { pl.stopPreview(); } catch (e) {} } }
  function close() { if (pushed) history.back(); else hide(); }
  W.openReminders = function () {
    if (!OV) build();
    render(lastStatus); OV.classList.add('on');
    try { history.pushState({ rem: 1 }, ''); pushed = true; } catch (e) {}
    refresh();
  };
  W.BEReminders = { sync: function () { later(800); }, syncNow: syncNow, open: W.openReminders };

  /* ---------------- ස්වයංක්‍රීය යාවත්කාලීන ---------------- */
  // භාෂාව වෙනස් කළ විට (සිහි කැඳවීම් / widget පෙළ, අරුණෝදය රීතිය, උපෝසථ දින කලාපය)
  var tl = W.toggleLanguage;
  if (typeof tl === 'function' && !tl.__rem) { var wl = function () { var r = tl.apply(this, arguments); later(1500); if (OV && OV.classList.contains('on')) setTimeout(refresh, 300); return r; }; wl.__rem = 1; W.toggleLanguage = wl; }
  // ස්ථානය වෙනස් වූ විට (අරුණ පිටුව → localStorage)
  W.addEventListener('storage', function (e) { if (e.key === 'userLat' || e.key === 'userLng') later(); });
  doc.addEventListener('visibilitychange', function () {
    if (doc.visibilityState !== 'visible') return;
    if (stale()) later(1500);
    if (OV && OV.classList.contains('on')) refresh();         // සැකසුම් තිරයෙන් ආපසු ආ විට
  });
  // ආරම්භයේදී — ප්‍රධාන පිටුව ඇඳ අවසන් වූ පසු
  setTimeout(function () { if (stale()) syncNow(); }, 2500);
})();
