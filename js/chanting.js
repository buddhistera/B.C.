/* =====================================================================
   chanting.js  —  සජ්ඣායනය / Chanting   (පහන් බොත්තම)
   ---------------------------------------------------------------------
   මෙය "ධාරකය" (host) ය: tab තීරුව, සූත්‍ර ලැයිස්තුව, කාඩ්පත් පෙන්වීම, භාෂාව සහ
   theme අනුගමනය, ✕ / Esc / Back මගින් ඉවත් වීම යන සියල්ල මෙහි ඇත.
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     TABS — නව කොටසක් එක් කරන්නේ මෙතැනයි
     ------------------------------------------------------------------ */
  var TABS = [
    { id: 'recitation',   icon: '🗓️', title: { si: 'බුද්ධ වර්ෂය',    en: 'Buddha Year' },  src: 'js/buddha-recitation.js' },
    { id: 'vandana',      icon: '🙏', title: { si: 'බුද්ධ වන්දනාව',  en: ' Daily Chanting' }, src: 'data/buddha-vandana-data.js' },
    { id: 'pirith',       icon: '📖', title: { si: 'පිරිත්',        en: 'Paritta' },       src: 'data/pirith-data.js' },
    { id: 'patimokkha',   icon: '🪷', title: { si: 'ප්‍රාතිමෝක්ෂය',   en: 'Pātimokkha' },   src: 'data/patimokkha-data.js', adapt: adaptPatimokkha },
    { id: 'patthana',     icon: '✨', title: { si: 'පට්ඨානය',       en: 'Paṭṭhāna' },     src: 'data/patthana-data.js' },
    { id: 'satipatthana', icon: '🧘', title: { si: 'සතිපට්ඨාන',     en: 'Satipaṭṭhāna' }, src: 'data/satipatthana-data.js' }
  ];

  var STORE_KEY = 'chantingTab';
  var MODS = {};          // load කළ මොඩියුල (cache)
  var cur = null;         // දැනට පෙන්වන tab id
  var pushed = false;
  var spy = null;

  /* ---------------------------- helpers ---------------------------- */
  function lang() { var l = typeof currentLang !== 'undefined' ? currentLang : 'si'; return (l === 'en' || l === 'hi' || l === 'my' || l === 'th' || l === 'zh' || l === 'vi') ? l : 'si'; }
  /* හින්දි / බුරුම: ඉංග්‍රීසි පෙළ → lang/hi.js / lang/my.js (නැත්නම් ඉංග්‍රීසියම);  රෝම පාළිය → දේවනාගරී / බුරුම අකුරු (pali-script.js) */
  var SCRS = { hi: 'deva', my: 'mymr', th: 'thai', zh: 'iast', vi: 'iast' };   /* zh = චීන, vi = වියට්නාම්: පාළිය රෝම අකුරින්ම */
  function TRL() { return !!SCRS[lang()]; }          /* ඉංග්‍රීසි වගුව + අක්ෂරාන්තරිත පාළිය (හින්දි / බුරුම / තායි) */
  function SCR() { return SCRS[lang()] || 'deva'; }
  function X(s) { return (typeof tx === 'function') ? tx(s) : s; }
  function DV(s) { return (TRL() && s && window.PaliScript) ? PaliScript.fromIAST(s, SCR()) : s; }
  function XP(s) { if (!TRL() || !s) return s; var t = X(s); if (t !== s) return t; if (window.__i18nPali) window.__i18nPali[s] = 1; return DV(s); } /* පාළි නාම: hi.js හි නැත්නම් දේවනාගරී අකුරින් */
  function L(o) {
    if (!o) return ''; if (typeof o === 'string') return o;
    var l = lang(); if (l === 'hi') return o.hi || (o.en ? X(o.en) : '') || o.si || '';
    if (l === 'my' || l === 'th' || l === 'zh' || l === 'vi') return o[l] || (o.en ? X(o.en) : '') || o.si || '';
    return o[l] || o.si || '';
  }
  function LP(o) { if (!o || typeof o === 'string') return o || ''; return TRL() ? (o[lang()] || XP(o.en || '') || o.si || '') : L(o); }
  /* පාළි පෙළ: සිංහල → සිංහල අකුරින්; English → රෝම; हिन्दी → දේවනාගරී (රෝම නැත්නම් සිංහලෙන් හරවයි) */
  function PAL(siTxt, iast) {
    var l = lang(); if (l === 'si') return siTxt || ''; if (l === 'en' || !window.PaliScript) return iast || siTxt || '';
    return iast ? PaliScript.fromIAST(iast, SCR()) : PaliScript.convert(siTxt || '', 'sinh', SCR());
  }
  /* අර්ථය: හින්දි පරිවර්තනයක් (hindi / hi) තිබේ නම් එය, නැත්නම් ඉංග්‍රීසිය */
  function MEAN(siTxt, enTxt, hiTxt) { var l = lang(); return l === 'si' ? siTxt : (l === 'hi' && hiTxt) ? hiTxt : enTxt; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function br(s) { return esc(s).replace(/\n/g, '<br>'); }
  function tabById(id) { for (var i = 0; i < TABS.length; i++) if (TABS[i].id === id) return TABS[i]; return TABS[0]; }
  function T(si, en) { return lang() === 'si' ? si : X(en); }

  /* --- ගද්‍ය ඡේද සහ ගාථා වෙන් කර හඳුනා ගැනීම ---------------------------
     - ගද්‍ය ඡේදයක් : තුළ තනි \n නොමැති, එක් අඛණ්ඩ පෙළක්  → indent ලැබේ
     - ගාථා පදයක්   : තුළ තනි \n ඇති, පේළි කිහිපයක්         → indent නොලැබේ
     --------------------------------------------------------------------- */
  function paras(text) { return String(text || '').split(/\n\n+/).filter(function (p) { return p.length > 0; }); }
  /* verse = true (අයිතමයේ "verse": true): තනි පේළියේ ගාථා පදයටද (උදා: "ඉදං වො ඤාතීනං හොතු - …") indent නොදෙයි */
  function paraHtml(p, extra, verse) {
    extra = extra || '';
    /* 【~】 = "හෝ" (විකල්ප පාඨ දෙකක් අතර) — භාෂාව අනුව */
    if (p.trim() === '【~】') return '<p class="c ch-or' + extra + '">— ' + esc(T('හෝ', 'or')) + ' —</p>';
    /* 【…】 පමණක් ඇති ඡේදය (ඡක්කං / පබ්බං / නිද්දෙසො වැනි අවසාන සටහන්) මැදට පෙන්වයි */
    if (/^【[^】\n]+】(\n【[^】\n]+】)*$/.test(p)) {
      return '<p class="c' + extra + '">' + esc(p.replace(/【([^】]+)】/g, '($1)')) + '</p>';
    }
    var isVerse = verse || /\n/.test(p);
    var cls = isVerse ? 'v' : 'p';
    return '<p class="' + cls + extra + '">' + esc(p) + '</p>';
  }
  function splitParasHtml(text, verse) {
    if (!text) return '';
    return paras(text).map(function (p) { return paraHtml(p, '', verse); }).join('');
  }
  /* --- පාළි ඡේදය යටින්ම එහි තේරුම (පිරිත්) ---------------------------------
     දත්ත: it.sinhala (හෝ english) හි \n\n වලින් වෙන් කළ ඡේද, පාළි ඡේද හා එකින් එක ගැළපේ.
     "-" = එම පාළි ඡේදයට තේරුමක් නැත. ඡේද ගණන නොගැළපේ නම් null (→ පෙළ අවසානයේ එකවර). */
  function interleaveHtml(pali, mean, verse) {
    var P = paras(pali), M = paras(mean);
    if (!P.length || P.length !== M.length) return null;
    return P.map(function (p, i) {
      var m = M[i].trim();
      return paraHtml(p, '', verse) + (m && m !== '-' ? paraHtml(m, ' ch-im') : '');
    }).join('');
  }

/* --------------- පින්ච්-සූම් (කියවන කොටසට පමණයි) ------------------- */
var CH_ZOOM_KEY = 'chZoom';
var CH_ZOOM_MIN = 0.6;
var CH_ZOOM_MAX = 3.0;

function getSavedChZoom() {
  try {
    var v = parseFloat(localStorage.getItem(CH_ZOOM_KEY));
    return (isFinite(v) && v > 0) ? v : 1.0;
  } catch (e) { return 1.0; }
}
function saveChZoom(v) {
  try { localStorage.setItem(CH_ZOOM_KEY, String(v)); } catch (e) {}
}
function attachChPinch(ov) {
  var main = ov.querySelector('.ch-main');
  if (!main) return;

  var badge = ov.querySelector('.ch-zoom-badge');
  var currentZoom = getSavedChZoom();   /* layout එකට යෙදූ (commit කළ) zoom */
  var pendingZoom = currentZoom;        /* pinch අතරතුර ඉලක්ක අගය */
  var rafId = 0;
  var badgeHideT = 0;
  var active = false, startDist = 0, startZoom = 1, focalY = 0;

  function clamp(z) { return Math.max(CH_ZOOM_MIN, Math.min(CH_ZOOM_MAX, z)); }

  /* Pinch අතරතුර: CSS zoom (මුළු පිටුවම නැවත layout කරයි → ප්‍රමාදය) වෙනුවට
     GPU transform: scale() පමණක් භාවිතා කරයි — layout නැත, ඉතා සුමටයි. */
  function paint() {
    rafId = 0;
    var r = pendingZoom / currentZoom;
    main.style.transformOrigin = '50% ' + focalY + 'px';
    main.style.transform = 'scale(' + r + ')';
    if (badge) badge.textContent = Math.round(pendingZoom * 100) + '%';
  }

  function queueZoom(z) {
    pendingZoom = clamp(z);
    if (!rafId) rafId = requestAnimationFrame(paint);
  }

  /* අවසානයේ එක වරක් පමණක් සැබෑ zoom (layout) යොදයි; scroll ස්ථානය රඳවයි */
  function commit() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    var ratio = pendingZoom / currentZoom;
    main.style.transform = '';
    main.style.transformOrigin = '';
    main.style.willChange = '';
    if (ratio !== 1) {
      currentZoom = pendingZoom;
      main.style.zoom = currentZoom;
      main.style.setProperty('--chz', currentZoom);
      ov.scrollTop += focalY * (ratio - 1);
    }
    if (badge) badge.textContent = Math.round(currentZoom * 100) + '%';
    saveChZoom(currentZoom);
  }

  function showBadge() {
    if (!badge) return;
    clearTimeout(badgeHideT);
    badge.textContent = Math.round(pendingZoom * 100) + '%';
    badge.classList.add('show');
  }

  function hideBadgeSoon() {
    if (!badge) return;
    clearTimeout(badgeHideT);
    badgeHideT = setTimeout(function () { badge.classList.remove('show'); }, 900);
  }

  /* ආරම්භයේදී මුල් zoom එක ක්ෂණිකව යොදයි */
  main.style.zoom = currentZoom;
  main.style.setProperty('--chz', currentZoom);

  function dist(t) {
    var dx = t[0].clientX - t[1].clientX;
    var dy = t[0].clientY - t[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  main.addEventListener('touchstart', function (e) {
    if (e.touches.length === 2) {
      active = true;
      startDist = dist(e.touches);
      startZoom = currentZoom;
      pendingZoom = currentZoom;
      /* ඇඟිලි දෙක මැද ලක්ෂ්‍යය (main ඉහළ සිට) */
      var midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      focalY = midY - main.getBoundingClientRect().top;
      main.style.willChange = 'transform';
      showBadge();
      e.preventDefault();
    }
  }, { passive: false });

  main.addEventListener('touchmove', function (e) {
    if (!active || e.touches.length !== 2) return;
    var d = dist(e.touches);
    if (startDist < 1) return;
    queueZoom(startZoom * (d / startDist));
    e.preventDefault();
  }, { passive: false });

  function stop() {
    if (!active) return;
    active = false;
    commit();
    hideBadgeSoon();
  }
  main.addEventListener('touchend', stop);
  main.addEventListener('touchcancel', stop);

  /* Double-tap = 100% ට නැවත සකසයි */
  var lastTap = 0;
  main.addEventListener('touchend', function (e) {
    if (e.touches.length > 0) return;
    var now = Date.now();
    if (now - lastTap < 300) {
      var t = e.changedTouches && e.changedTouches[0];
      focalY = t ? t.clientY - main.getBoundingClientRect().top : 0;
      pendingZoom = 1.0;
      showBadge();
      commit();
      hideBadgeSoon();
      lastTap = 0;
    } else {
      lastTap = now;
    }
  });
}

  /* ------------- ස්වයංක්‍රීය අනුචලනය (Auto-scroll) — Librera ආකාරයට -------------
     • පහළ වම් පස ▶ බොත්තම ඔබන විට පිටුව සෙමෙන් ඉහළට යයි; වේග සකසනයද පෙන්වයි.
     • පිටුව ස්පර්ශ කළ විට සකසනය සැඟවේ (අනුචලනය නොනවතී). ❚❚ ඔබන විට නවතී.
     • අනුචලනය වන අතරතුර බොත්තම අසල ඇති "වේගය N" පටිය ඔබා සකසනය නැවත ගත හැක.
     • තෝරාගත් වේගය මතක තබා ගනී — ඊළඟ වතාවේද එම වේගයම.
     • ඇඟිල්ලෙන් / mouse wheel එකෙන් පිටුව චලනය කරන විට ස්වයං චලනය තාවකාලිකව
       නැවතී, එය අවසන් වූ තැන සිට නැවත ඇරඹේ.
     • zoom කළ විට පේළි උස වැඩි නිසා px වේගයත් ඒ අනුපාතයෙන් වැඩි කරයි
       (විනාඩියකට කියවෙන පේළි ගණන සමානව පවතී).
     • අනුචලනය වන තුරු තිරය නිවී නොයයි (Screen Wake Lock — සහාය දක්වන තැන්වල).
     • පරිගණකයේ: Space = ආරම්භ / නැවතීම,  + / − = වේගය.                          */
  var AS_KEY = 'chAutoSpeed', AS_MIN = 1, AS_MAX = 150, AS_DEF = 25;
  var AS_K = 0.45;                      /* px/තත්පර = වේගය × AS_K × zoom */
  var AS_MARKS = [1, 25, 50, 75, 100, 125, 150], AS_THUMB = 26;
  var AS = { on: false, open: false, v: AS_DEF, ov: null, main: null, raf: 0, t: 0, acc: 0, last: 0, hold: 0, touch: false, wake: null, wtok: 0 };

  function asLoad() {
    try { var v = parseInt(localStorage.getItem(AS_KEY), 10); if (v >= AS_MIN && v <= AS_MAX) return v; } catch (e) {}
    return AS_DEF;
  }

  var AS_ICON = '<svg class="i-pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>' +
    '<svg class="i-pa" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg>';

  function asHtml() {
    var marks = AS_MARKS.map(function (m) {
      var p = (m - AS_MIN) / (AS_MAX - AS_MIN);
      return '<span style="left:calc(' + (p * 100).toFixed(3) + '% + ' + ((0.5 - p) * AS_THUMB).toFixed(2) + 'px)">' + m + '</span>';
    }).join('');
    return '<div class="ch-as-panel" aria-hidden="true">' +
      '<div class="ch-as-top"><span class="ch-as-ttl">' + T('පිටුව ගමන් කරන වේගය', 'Scroll speed') + '</span><b class="ch-as-val"></b></div>' +
      '<div class="ch-as-row">' +
        '<button type="button" class="ch-as-step" data-d="-1" aria-label="' + T('වේගය අඩු කරන්න', 'Slower') + '">&minus;</button>' +
        '<div class="ch-as-rule"><div class="ch-as-marks">' + marks + '</div>' +
          '<input type="range" class="ch-as-range" min="' + AS_MIN + '" max="' + AS_MAX + '" step="1" aria-label="' + T('වේගය', 'Speed') + '"></div>' +
        '<button type="button" class="ch-as-step" data-d="1" aria-label="' + T('වේගය වැඩි කරන්න', 'Faster') + '">+</button>' +
      '</div>' +
      '<div class="ch-as-hint">' + T('වේගය තෝරා, පිටුව ස්පර්ශ කරන්න', 'Choose a speed, then tap the page') + '</div>' +
      '</div>' +
      '<button type="button" class="ch-as-tag"></button>' +
      '<button type="button" class="ch-as-btn" aria-pressed="false">' + AS_ICON + '</button>';
  }

  function asSetV(v) {
    v = Math.max(AS_MIN, Math.min(AS_MAX, Math.round(v)));
    AS.v = v;
    try { localStorage.setItem(AS_KEY, String(v)); } catch (e) {}
    var ov = AS.ov; if (!ov) return;
    var r = ov.querySelector('.ch-as-range'), p = (v - AS_MIN) / (AS_MAX - AS_MIN);
    if (r) {
      if (+r.value !== v) r.value = v;
      r.style.setProperty('--p', 'calc(' + (AS_THUMB / 2) + 'px + ' + p.toFixed(4) + ' * (100% - ' + AS_THUMB + 'px))');
    }
    var val = ov.querySelector('.ch-as-val'), tag = ov.querySelector('.ch-as-tag');
    if (val) val.textContent = v;
    if (tag) tag.textContent = T('වේගය ', 'Speed ') + v;
  }

  function asUi() {
    var ov = AS.ov; if (!ov) return;
    var b = ov.querySelector('.ch-as-btn'), pn = ov.querySelector('.ch-as-panel'), tag = ov.querySelector('.ch-as-tag');
    if (!b || !pn) return;
    var lbl = AS.on ? T('ස්වයං අනුචලනය නවත්වන්න', 'Pause auto-scroll') : T('ස්වයං අනුචලනය අරඹන්න', 'Start auto-scroll');
    b.classList.toggle('on', AS.on);
    b.setAttribute('aria-pressed', AS.on ? 'true' : 'false');
    b.setAttribute('aria-label', lbl);
    b.title = lbl;
    pn.classList.toggle('show', AS.open);
    pn.setAttribute('aria-hidden', AS.open ? 'false' : 'true');
    if (tag) tag.classList.toggle('show', AS.on && !AS.open);
  }
  function asPanel(show) { AS.open = !!show && AS.on; asUi(); }

  /* අනුචලනය වන අතරතුර තිරය නිවී යාම වළක්වයි */
  function asWake(on) {
    var tok = ++AS.wtok;
    if (on) {
      if (AS.wake || !navigator.wakeLock) return;
      navigator.wakeLock.request('screen').then(function (l) {
        if (!AS.on || tok !== AS.wtok) { l.release(); return; }
        AS.wake = l;
        l.addEventListener('release', function () { if (AS.wake === l) AS.wake = null; });
      }).catch(function () {});
    } else if (AS.wake) {
      try { AS.wake.release(); } catch (e) {}
      AS.wake = null;
    }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && AS.on) { AS.t = 0; asWake(true); }
  });

  function asStart() {
    var ov = AS.ov; if (!ov || AS.on) return;
    AS.on = true; AS.open = true;
    AS.t = 0; AS.hold = 0; AS.touch = false;
    AS.acc = AS.last = ov.scrollTop;
    asUi(); asWake(true);
    AS.raf = requestAnimationFrame(asTick);
  }
  function asStop() {
    AS.on = false; AS.open = false;
    if (AS.raf) { cancelAnimationFrame(AS.raf); AS.raf = 0; }
    asWake(false); asUi();
  }
  function asTick(now) {
    AS.raf = 0;
    var ov = AS.ov;
    if (!AS.on || !ov || ov.style.display === 'none') { asStop(); return; }
    var dt = AS.t ? Math.min(now - AS.t, 64) : 0;
    AS.t = now;
    var st = ov.scrollTop;
    /* ඇඟිල්ල / wheel / pinch / පටුනෙන් පැනීම වැනි බාහිර චලනයක් — එය නවතින තෙක් රැඳී, එතැන් සිට අරඹයි */
    if (Math.abs(st - AS.last) > 1.5) { AS.acc = AS.last = st; AS.hold = now + 350; }
    if (!AS.touch && now >= AS.hold && dt > 0) {
      var z = parseFloat(AS.main && AS.main.style.zoom) || 1;
      var max = ov.scrollHeight - ov.clientHeight;
      if (pending && max - AS.acc < ov.clientHeight * 2) { appendChunk(CHUNK_BYTES); max = ov.scrollHeight - ov.clientHeight; }
      AS.acc += AS.v * AS_K * z * dt / 1000;
      if (AS.acc >= max - 0.5 && !pending) { ov.scrollTop = max; asStop(); return; }   /* අවසානයට ළඟා විය */
      if (AS.acc > max) AS.acc = max;
      ov.scrollTop = AS.acc;
      AS.last = ov.scrollTop;
    }
    AS.raf = requestAnimationFrame(asTick);
  }

  function asSetup(ov) {
    asStop();
    AS.ov = ov;
    AS.main = ov.querySelector('.ch-main');
    asSetV(asLoad());
    asUi();
    ov.querySelector('.ch-as-btn').addEventListener('click', function () { if (AS.on) asStop(); else asStart(); });
    ov.querySelector('.ch-as-tag').addEventListener('click', function () { asPanel(true); });
    ov.querySelector('.ch-as-range').addEventListener('input', function () { asSetV(+this.value); });
    ov.querySelectorAll('.ch-as-step').forEach(function (b) {
      var d = +b.getAttribute('data-d'), t1 = 0, t2 = 0;
      function end() { clearTimeout(t1); clearInterval(t2); }
      /* එක් වරක් ඔබන විට ±1; ඔබාගෙන සිටින විට දිගටම වෙනස් වේ */
      b.addEventListener('pointerdown', function (e) {
        e.preventDefault(); end(); asSetV(AS.v + d);
        t1 = setTimeout(function () { t2 = setInterval(function () { asSetV(AS.v + d); }, 70); }, 420);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { b.addEventListener(n, end); });
      b.addEventListener('click', function (e) { if (e.detail === 0) asSetV(AS.v + d); });   /* යතුරුපුවරුවෙන් */
    });

    if (ov._asBound) return;            /* ov මූලද්‍රව්‍යය නැවත භාවිත වේ — listeners එක් වරක් පමණි */
    ov._asBound = true;
    var CTRL = '.ch-as-panel, .ch-as-btn, .ch-as-tag';
    /* පිටුව ස්පර්ශ කළ විට වේග සකසනය සැඟවේ */
    ov.addEventListener('pointerdown', function (e) {
      if (AS.open && !(e.target.closest && e.target.closest(CTRL))) asPanel(false);
    }, true);
    ov.addEventListener('touchstart', function (e) {
      if (!(e.target.closest && e.target.closest(CTRL))) AS.touch = true;
    }, { passive: true });
    function up(e) {
      if (AS.touch && (!e.touches || !e.touches.length)) { AS.touch = false; AS.hold = performance.now() + 350; }
    }
    ov.addEventListener('touchend', up, { passive: true });
    ov.addEventListener('touchcancel', up, { passive: true });
  }


  /* ----------------- ප්‍රාතිමෝක්ෂ දත්ත → පොදු ආකෘතිය ----------------- */
  /* section එකක් කාඩ්පත් (unit) වලට කැපීම:
     - rules + වග්ග ඇති විට : [ආරම්භය] , [වග්ගයක් බැගින්] , [අවසානය + end]
     - text  split:'title'   : title_si ඇති කොටසකින් අලුත් කාඩ්පතක්
             split:'part'    : (පෙරනිමිය) සෑම කොටසකටම කාඩ්පතක්
             split:'none'    : මුළු section එකම එක කාඩ්පතක්
       role:'end' කොටස් සෑම විටම පෙර කාඩ්පතටම එකතු වේ */
  function pmUnits(sec) {
    var P = sec.parts, out = [], cur = null;
    if (sec.kind === 'rules') {
      if (!P.some(function (p) { return p.vagga; })) return [P];
      P.forEach(function (p) {
        if (p.role === 'open') { out.push([p]); cur = null; return; }
        if (!cur) { cur = []; out.push(cur); }
        cur.push(p);
        if (p.role === 'rule' && p.vagga) cur = null;
      });
      return out;
    }
    var body = P.filter(function (p) { return p.role !== 'end'; }).length;
    var mode = sec.split || (body > 1 ? 'part' : 'none');
    if (mode === 'none') return [P];
    P.forEach(function (p) {
      var start = !cur || (mode === 'title' ? !!p.title_si : p.role !== 'end');
      if (start) { cur = []; out.push(cur); }
      cur.push(p);
    });
    return out;
  }
  function adaptPatimokkha() {
    if (typeof PATIMOKKHA_DATA === 'undefined' || !Array.isArray(PATIMOKKHA_DATA)) return null;
    var groups = [], items = [], lastCat = null;
    PATIMOKKHA_DATA.forEach(function (sec) {
      var g = { id: sec.id, label: { si: sec.title_si, en: sec.title_en }, short: { si: sec.si, en: sec.en }, count: sec.count,
        countLabel: sec.count_si ? { si: sec.count_si, en: sec.count_en } : null };
      if (sec.cat && sec.cat !== lastCat) { g.cat = { si: sec.cat_si, en: sec.cat_en }; lastCat = sec.cat; }
      groups.push(g);
      var units = pmUnits(sec);
      var titled = sec.kind !== 'rules' && units.length > 1;
      units.forEach(function (parts, idx) {
        var p0 = parts[0], vp = parts.filter(function (x) { return x.vagga; })[0];
        items.push({ id: 'pm-' + sec.id + '-' + idx, group: sec.id, pm: true, kind: sec.kind, parts: parts,
          title: titled && p0.title_si ? { si: p0.title_si, en: p0.title_en || p0.title_si } : null,
          vagga: vp ? vp.vagga : null,
          intro: idx === 0 && sec.intro_si ? { si: sec.intro_si, en: sec.intro_en } : null,
          note: idx === units.length - 1 && sec.note_si ? { si: sec.note_si, en: sec.note_en } : null });
      });
    });
    return {
      id: 'patimokkha',
      title: { si: 'භික්ඛු ප්‍රාතිමෝක්ඛය', en: 'Bhikkhu Pātimokkha' },
      subtitle: { si: 'ශික්ෂාපද 227', en: '227 Training Rules' },
      navLabel: { si: 'පටුන', en: 'Contents' },
      navMode: 'groups',
      meaningInline: true, hasMean: true,       /* පාවෙන "තේරුම" බොත්තම — එක් එක් ශික්ෂාපදය යටින් තේරුම */
      intro: { pali: 'නමො තස්ස භගවතො අරහතො සම්මාසම්බුද්ධස්ස !!!', translit: 'Namo tassa bhagavato arahato sammāsambuddhassa !!!' },
      footer: { credit: {
        si: '© කිතුල්ගොඩ අරණ්‍ය සේනාසනය, භික්ෂු ප්‍රාතිමෝක්ෂය.',
        en: '© Kitulgoda Aranya Senasanaya, Bhikkhu Pātimokkha.' } },
      groups: groups, items: items
    };
  }

  /* ---- ප්‍රාතිමෝක්ෂ කාඩ්පත: පාලි සියල්ල එකට, තේරුම බටනයෙන් දිගහැරේ ---- */
  /* \n\n මගින් ඡේද වෙන් වේ. තනි පේළියක් ඇති දිගු ඡේදයකට indent (ගද්‍ය); පේළි කිහිපයක් ඇති කොටස් (ගාථා) indent නොලබයි. justify CSS මගින් */
  function pmPara(cls, txt) {
    var out = '';
    String(txt || '').split(/\n\n+/).forEach(function (b) {
      if (!b.trim()) return;
      var c = cls || ((!/\n/.test(b) && b.length > 60) ? 'pp' : '');
      out += '<p' + (c ? ' class="' + c + '"' : '') + '>' + esc(b) + '</p>';
    });
    return out;
  }
  function pmFoot(list, si) {
    var out = '';
    (list || []).forEach(function (n) {
      var t = si ? n.note : X(n.note_en || '');
      if (t) out += '<p class="pm-fn">‘' + esc(n.at) + '’ – ' + esc(t) + '</p>';
    });
    return out;
  }
  /* එක් කොටසක (ශික්ෂාපදයක) පාළිය හෝ තේරුම */
  function pmSeg(it, p, si, mean) {
    var t = (mean ? MEAN(p.si, p.en, p.hi) : (si ? p.pali : DV(p.translit))) || '';
    var end = p.role === 'end', seg = '';
    if (mean && !si && p.rubric_en) seg += pmPara('pm-rub', p.rubric_en);
    if (t.trim()) {
      if (it.kind === 'rules' && p.role === 'rule') {
        seg += '<p class="pm-rule"><span class="pm-n">' + esc(p.n) + '.</span><span class="pm-rt">' + esc(t) + '</span></p>';
      } else seg += pmPara(end ? 'pm-end' : '', t);
    }
    if (mean) {
      seg += pmFoot(p.notes_si, si);
      if (si && p.gloss_si) seg += '<p class="pm-fn">' + esc(p.gloss_si) + '</p>';
      if (si && p.source_si) seg += '<p class="pm-fn">' + esc(p.source_si) + '</p>';
      var pn = si ? p.note_si : (p.note_en ? X(p.note_en) : '');
      if (pn) seg += '<p class="pm-fn">' + esc(pn) + '</p>';
    } else seg += pmFoot(p.notes_pali, si);
    return seg;
  }
  /* පාළි කොටස එකින් එක; එක් එක් කොටස (ශික්ෂාපදය) යටින්ම එහි තේරුම (.pm-im) —
     පිටුව යටින් ඇති පාවෙන "තේරුම" බොත්තමෙන් (#chOverlay.ch-mon) පෙන්වයි / සඟවයි */
  function pmBlocks(it, si) {
    var h = '';
    it.parts.forEach(function (p) {
      var pal = pmSeg(it, p, si, false), mn = pmSeg(it, p, si, true);
      if (pal || mn) {
        var spk = si ? p.speaker_si : (p.speaker_en ? X(p.speaker_en) : p.speaker_si);
        h += (spk ? '<p class="pm-spk">' + esc(spk) + '</p>' : '') + pal +
          (mn ? '<div class="pm-im' + (si ? '' : ' en') + '">' + mn + '</div>' : '');
      }
      if (p.vagga) {                                     /* වග්ග අවසානය — මැදට */
        var v = p.vagga, vp = si ? v.pali : DV(v.translit), vm = MEAN(v.si, v.en, v.hi);
        if (vp) h += '<p class="pm-end pm-vend">' + esc(vp) + '</p>';
        if (vm) h += '<div class="pm-im' + (si ? '' : ' en') + '"><p class="pm-end">' + esc(vm) + '</p></div>';
      }
    });
    return h;
  }
  function pmVaggaHead(v, si) {
    var name = si ? v.name_si : XP(v.name_en), cnt = si ? v.count_si : X(v.count_en);
    return '<div class="pm-vh"><span class="pm-vn">' + esc(v.num) + '</span><b>' + esc(name) + '</b>' +
      '<small>' + esc(cnt) + ' (' + esc(v.from) + '–' + esc(v.to) + ')</small></div>';
  }
  function pmItemHtml(it) {
    var si = lang() === 'si';
    var h = '<article class="ch-card" data-a="' + esc(it.id) + '" data-k="g-' + esc(it.group) + '">';
    if (it.vagga && it.vagga.num != null) h += pmVaggaHead(it.vagga, si);
    if (it.title) h += '<div class="pm-sub">' + esc(si ? it.title.si : X(it.title.en)) + '</div>';
    if (it.intro) h += '<p class="pm-intro">' + br(si ? it.intro.si : X(it.intro.en)) + '</p>';
    var body = pmBlocks(it, si);
    if (body) h += '<div class="pm-pali">' + body + '</div>';
    if (it.note) h += '<p class="pm-intro">' + br(si ? it.note.si : (it.note.en ? X(it.note.en) : it.note.si)) + '</p>';
    return h + '</article>';
  }
  window.chPmToggle = function (b) {
    var open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.closest('.ch-card').querySelector('.pm-meaning, .ch-mean-wrap').classList.toggle('open', open);
  };

  /* --------------------------- loading ---------------------------- */
  var LOADING = {};   // තවම පූරණය වන මොඩියුල — prefetch සහ click දෙකම එකම script එක දෙවරක් load නොකරයි
  function loadModule(tab) {
    if (MODS[tab.id]) return Promise.resolve(MODS[tab.id]);
    if (LOADING[tab.id]) return LOADING[tab.id];
    var p = loadModuleRaw(tab);
    LOADING[tab.id] = p;
    p.catch(function () { delete LOADING[tab.id]; });
    return p;
  }
  /* { id, ref: '<වෙනත් අයිතමයක id>' } — එම අයිතමයේ පෙළම මෙතැනද (උදා: මහ පිරිතේ මංගල / රතන / කරණීය) */
  function resolveRefs(m) {
    if (!m || !m.items || m.__refs) return m;
    var by = {};
    m.items.forEach(function (x) { if (!x.ref) by[x.id] = x; });
    m.items = m.items.map(function (x) {
      if (!x.ref || !by[x.ref]) return x;
      var o = {}, k;
      for (k in by[x.ref]) o[k] = by[x.ref][k];
      for (k in x) if (k !== 'ref') o[k] = x[k];
      o.__ref = x.ref;
      return o;
    });
    m.__refs = 1;
    return m;
  }
  function loadModuleRaw(tab) {
    return new Promise(function (resolve, reject) {
      if (MODS[tab.id]) return resolve(MODS[tab.id]);
      function done() {
        var m = tab.adapt ? tab.adapt() : (window.ChantingModules && window.ChantingModules[tab.id]);
        if (!m) return reject(new Error('empty'));
        MODS[tab.id] = resolveRefs(m); resolve(MODS[tab.id]);
      }
      var pre = tab.adapt ? tab.adapt() : (window.ChantingModules && window.ChantingModules[tab.id]);
      if (pre) { MODS[tab.id] = resolveRefs(pre); return resolve(MODS[tab.id]); }
      var sc = document.createElement('script');
      sc.src = tab.src;
      sc.onload = done;
      sc.onerror = function () { reject(new Error('load')); };
      document.head.appendChild(sc);
    });
  }

  /* ------------------------------ CSS ------------------------------ */
  var CSS = '\
#chOverlay{--m950:#042a1c;--m900:#083f2a;--m800:#0d5539;--m700:#136c48;--m600:#1a8558;--m500:#22a06b;--m400:#3eb489;--m300:#68cba3;--m200:#98ddbd;--m100:#c8edd8;--m50:#e8f8f0;\
--g700:#8a6508;--g600:#b8860b;--g500:#d4a017;--g400:#e6b944;--g300:#f2d478;--g200:#f9e9b8;--g100:#fdf5db;\
--bg:#f3fcf7;--card:#ffffff;--elev:#f8fdfa;--subtle:#e8f8f0;--tint:#e0f5e8;--pali-bg:#edfaf3;\
--tx:#0a2018;--tx2:#2a4a3a;--muted:#608a76;--bd:#c8e6d5;--bd2:#a0d4b8;--sh:0 4px 14px rgba(8,63,42,.10);--shs:0 1px 4px rgba(8,63,42,.08);\
--serif:"Noto Serif","Noto Serif Sinhala","Noto Serif Devanagari","Noto Sans Myanmar","Noto Sans Thai","Noto Serif SC","Noto Sans Sinhala",serif;--sans:"Noto Sans","Noto Sans Sinhala","Noto Sans Devanagari","Noto Sans Myanmar","Noto Sans Thai","Noto Sans SC","Segoe UI",sans-serif}\
body.dark-mode #chOverlay{--bg:#061410;--card:#0a2118;--elev:#0e2c20;--subtle:#123828;--tint:#123828;--pali-bg:#113325;\
--tx:#e0f5e8;--tx2:#a8d4b8;--muted:#6a9a80;--bd:#1a4830;--bd2:#2a6042;--sh:0 4px 14px rgba(0,0,0,.5);--shs:0 1px 4px rgba(0,0,0,.45);\
--g700:#e6b944;--g600:#f2d478;--g500:#f9e9b8;--g400:#fdf5db;--m700:#68cba3;--m600:#98ddbd;--m500:#c8edd8;--m800:#98ddbd;--m900:#c8edd8}\
#chOverlay{position:fixed;top:0;left:0;right:0;bottom:0;z-index:5000;display:none;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;\
background:var(--bg);color:var(--tx);font-family:var(--sans);line-height:1.9;font-size:16px;text-align:left}\
#chOverlay *{box-sizing:border-box}\
#chOverlay .ch-close{position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);right:10px;z-index:5100;width:42px;height:42px;border-radius:50%;border:2px solid var(--m700);background:var(--card);color:var(--m700);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;font-size:26px;line-height:1;font-family:Noto Sans Sinhala,sans-serif;box-shadow:0 5px 16px rgba(0,0,0,.25);transition:all .25s ease}\
#chOverlay .ch-close:hover{background:var(--m700);color:#fff;transform:rotate(90deg)}\
/* zoom badge */\
#chOverlay .ch-zoom-badge{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(.75);background:rgba(8,63,42,.88);color:#fff;font-family:var(--sans);font-weight:800;font-size:1.15rem;padding:12px 26px;border-radius:34px;box-shadow:0 10px 34px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.15);opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease;z-index:5200;letter-spacing:1.5px;border:1.5px solid rgba(255,255,255,.25)}\
#chOverlay .ch-zoom-badge.show{opacity:1;transform:translate(-50%,-50%) scale(1)}\
body.dark-mode #chOverlay .ch-zoom-badge{background:rgba(0,229,255,.88);color:#042a1c;border-color:rgba(0,0,0,.2)}\
/* hero */\
#chOverlay .ch-hero{background:linear-gradient(135deg,#042a1c 0%,#0d5539 40%,#22a06b 75%,#d4a017 100%);color:#f3fcf7;text-align:center;padding:calc(26px + env(safe-area-inset-top,0px)) 16px 22px;position:relative;overflow:hidden}\
#chOverlay .ch-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,transparent,#c8edd8,#f3fcf7,#c8edd8,transparent)}\
#chOverlay .ch-lamp{width:46px;height:60px;display:block;margin:0 auto 4px;filter:drop-shadow(0 0 14px rgba(249,233,184,.85))}\
#chOverlay .ch-flame{transform-origin:50% 100%;animation:chFlicker 1.6s ease-in-out infinite alternate}\
#chOverlay .ch-glow{animation:chGlow 2.4s ease-in-out infinite alternate}\
@keyframes chFlicker{0%{transform:scale(1) translateY(0);opacity:1}35%{transform:scale(1.08) translateY(-1px);opacity:.95}70%{transform:scale(.94) translateY(1px);opacity:.9}100%{transform:scale(1.05) translateY(-1px);opacity:1}}\
@keyframes chGlow{from{opacity:.35}to{opacity:.75}}\
#chOverlay .ch-hero h1{font-family:var(--serif);font-size:1.5rem;margin:4px 0 2px;font-weight:800;text-shadow:1px 2px 8px rgba(0,0,0,.45)}\
#chOverlay .ch-hero p{margin:0;font-size:.82rem;opacity:.9;line-height:1.6}\
/* tabs */\
#chOverlay .ch-tabs{position:sticky;top:0;z-index:30;background:var(--card);border-bottom:2px solid var(--bd);box-shadow:var(--shs)}\
#chOverlay .ch-tabs-in{display:flex;gap:6px;padding:9px 60px 9px 10px;overflow-x:auto;scrollbar-width:none}\
#chOverlay .ch-tabs-in::-webkit-scrollbar,#chOverlay .ch-subnav-in::-webkit-scrollbar{display:none}\
#chOverlay .ch-tab{flex:0 0 auto;display:flex;align-items:center;gap:6px;background:var(--tint);color:var(--m800);border:1.5px solid transparent;padding:8px 16px;border-radius:30px;font-family:var(--sans);font-weight:600;font-size:.88rem;cursor:pointer;white-space:nowrap;transition:all .2s ease;line-height:1.4}\
#chOverlay .ch-tab.active{background:linear-gradient(135deg,var(--m700),var(--m500));color:#fff;border-color:var(--g500);box-shadow:0 3px 10px rgba(19,108,72,.35)}\
body.dark-mode #chOverlay .ch-tab{background:var(--subtle);color:var(--m200)}\
body.dark-mode #chOverlay .ch-tab.active{background:#22a06b;color:#061410}\
/* sub nav */\
#chOverlay .ch-subnav{position:sticky;z-index:29;background:var(--elev);border-bottom:1px solid var(--bd);box-shadow:var(--shs);display:flex;align-items:center}\
#chOverlay .ch-subnav-in{flex:1;min-width:0;display:flex;gap:6px;padding:7px 10px 7px 6px;overflow-x:auto;align-items:center;scrollbar-width:none}\
/* පටුන (☰) — කොටසේ සියලු මාතෘකා පහළට දිගහැරෙන ලැයිස්තුවක් ලෙස */\
#chOverlay .ch-tocb{flex:none;width:36px;height:32px;margin-left:8px;border-radius:9px;border:1.5px solid var(--m600);background:var(--card);color:var(--m700);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}\
#chOverlay .ch-tocb svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}\
#chOverlay .ch-tocb[aria-expanded=true]{background:var(--m700);color:#fff}\
body.dark-mode #chOverlay .ch-tocb{background:var(--subtle);color:var(--g400);border-color:var(--g600)}\
body.dark-mode #chOverlay .ch-tocb[aria-expanded=true]{background:var(--g600);color:var(--bg)}\
#chOverlay .ch-toc{position:absolute;left:8px;top:calc(100% + 4px);width:min(380px,calc(100% - 16px));max-height:min(70vh,560px);overflow-y:auto;overscroll-behavior:contain;background:var(--card);border:1.5px solid var(--bd2);border-radius:14px;box-shadow:0 14px 34px rgba(0,0,0,.28);padding:6px 0;display:none;z-index:40}\
#chOverlay .ch-toc.on{display:block;animation:chTocIn .16s ease}\
@keyframes chTocIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}\
#chOverlay .ch-toc-cat{padding:10px 14px 4px;font-size:.72rem;font-weight:800;letter-spacing:.3px;color:var(--muted);text-transform:uppercase}\
#chOverlay .ch-toc button{display:block;width:100%;text-align:left;border:0;background:transparent;color:var(--tx);font-family:var(--sans);cursor:pointer;line-height:1.45}\
#chOverlay .ch-toc .ch-toc-g{padding:9px 14px;font-size:.92rem;font-weight:800;color:var(--m800);border-top:1px solid var(--bd)}\
#chOverlay .ch-toc .ch-toc-g:first-child,#chOverlay .ch-toc .ch-toc-cat+.ch-toc-g{border-top:0}\
body.dark-mode #chOverlay .ch-toc .ch-toc-g{color:var(--g400)}\
#chOverlay .ch-toc .ch-toc-i{padding:6px 14px 6px 30px;font-size:.86rem;font-weight:600}\
#chOverlay .ch-toc .ch-toc-i::before{content:"›";margin:0 7px 0 -12px;color:var(--m600);font-weight:800}\
#chOverlay .ch-toc button:hover,#chOverlay .ch-toc button:focus-visible{background:var(--tint);outline:none}\
#chOverlay .ch-toc button.on{background:var(--tint);box-shadow:inset 3px 0 0 var(--m600)}\
#chOverlay .ch-lbl{flex:0 0 auto;font-size:.7rem;font-weight:700;color:var(--m700);padding:3px 9px;border-radius:6px;background:var(--tint);border-left:3px solid var(--g500)}\
#chOverlay .ch-chip{flex:0 0 auto;display:flex;align-items:center;gap:5px;color:var(--m800);background:var(--tint);border:1.3px solid transparent;font-family:var(--sans);font-size:.76rem;font-weight:600;padding:5px 11px;border-radius:30px;white-space:nowrap;cursor:pointer;transition:all .2s ease;line-height:1.5}\
#chOverlay .ch-chip.active{background:var(--m600);color:#fff;border-color:var(--m800)}\
body.dark-mode #chOverlay .ch-chip{background:var(--subtle);color:var(--m200)}\
body.dark-mode #chOverlay .ch-chip.active{background:#22a06b;color:#061410}\
#chOverlay .ch-nb{background:rgba(255,255,255,.35);padding:0 6px;border-radius:20px;font-size:.66rem;font-weight:800;line-height:1.6}\
#chOverlay .ch-chip:not(.active) .ch-nb{background:rgba(26,133,88,.18)}\
/* content — touch-action:pan-y මගින් 2-ඇඟිලි ඉඟි browser එකට නොයවා අපට ලබා දේ */\
#chOverlay .ch-main{max-width:900px;margin:0 auto;padding:16px 12px 30px;touch-action:pan-y;transform-origin:top center}\
#chOverlay .ch-head{text-align:center;margin:8px 0 14px}\
#chOverlay .ch-head h2{font-family:var(--serif);font-size:1.3rem;color:var(--m800);margin:0 0 2px;font-weight:800;line-height:1.5}\
body.dark-mode #chOverlay .ch-head h2{color:var(--g400)}\
#chOverlay .ch-head p{margin:0;font-size:.85rem;color:var(--muted);font-style:italic}\
#chOverlay .ch-namo{text-align:center;padding:22px 16px;background:linear-gradient(135deg,var(--m50),var(--g100));border:2px solid var(--g500);border-radius:16px;margin:14px 0 18px;box-shadow:var(--sh)}\
body.dark-mode #chOverlay .ch-namo{background:linear-gradient(135deg,var(--subtle),var(--elev))}\
#chOverlay .ch-namo-pali{font-family:var(--serif);font-size:1.12rem;font-weight:700;color:var(--m900);line-height:1.9}\
body.dark-mode #chOverlay .ch-namo-pali{color:var(--g400)}\
#chOverlay .ch-namo-tr{font-family:Noto Serif,serif;font-style:italic;font-size:.92rem;color:var(--g700);margin-top:2px}\
#chOverlay .ch-namo-line{width:110px;height:2px;background:linear-gradient(90deg,transparent,var(--g500),transparent);margin:14px auto}\
#chOverlay .ch-namo-t{font-family:var(--serif);font-size:1rem;font-weight:700;color:var(--m800);margin:6px 0;line-height:1.9}\
#chOverlay .ch-gold-namo{text-align:center;padding:20px 14px;margin:6px 0 16px;border-radius:16px;border:2px solid var(--g600);background:linear-gradient(135deg,var(--g300),var(--g400) 55%,var(--g500));box-shadow:var(--sh)}\
#chOverlay .ch-gold-namo .p{font-family:var(--serif);font-size:1.18rem;font-weight:800;color:#3d2c00;line-height:1.9}\
#chOverlay .ch-gold-namo .t{font-family:Noto Serif,serif;font-style:italic;font-size:.92rem;color:#5c4300;margin-top:4px}\
body.dark-mode #chOverlay .ch-gold-namo{background:linear-gradient(135deg,#8a6508,#b8860b 55%,#d4a017);border-color:#e6b944}\
body.dark-mode #chOverlay .ch-gold-namo .p{color:#fff8e1}\
body.dark-mode #chOverlay .ch-gold-namo .t{color:#ffe9a8}\
body.dark-mode #chOverlay .ch-namo-t{color:var(--g400)}\
#chOverlay .ch-group{margin:30px 0 14px;padding:16px 18px;background:linear-gradient(135deg,var(--m800),var(--m600),var(--g600));border-radius:14px;color:#f3fcf7;box-shadow:var(--sh);text-align:center}\
body.dark-mode #chOverlay .ch-group{background:linear-gradient(135deg,#0d5539,#1a8558,#8a6508);color:#f3fcf7}\
#chOverlay .ch-group h3{margin:0;font-family:var(--serif);font-size:1.15rem;line-height:1.5;color:#f3fcf7}\
#chOverlay .ch-group span{display:inline-block;margin-top:6px;background:rgba(255,255,255,.22);padding:2px 12px;border-radius:30px;font-size:.76rem;font-weight:700}\
/* card */\
#chOverlay .ch-card{content-visibility:auto;contain-intrinsic-size:auto 600px;background:var(--card);border-radius:14px;padding:18px 15px;margin:16px 0;box-shadow:var(--sh);border:1px solid var(--bd);border-left:5px solid var(--m600)}\
#chOverlay .ch-card-h{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;margin-bottom:12px;padding-bottom:10px;border-bottom:1.5px dashed var(--bd2)}\
#chOverlay .ch-num{display:none;background:linear-gradient(135deg,var(--m800),var(--m500));color:#fff;font-weight:800;font-size:.9rem;min-width:42px;height:42px;border-radius:50%;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(19,108,72,.3);flex-shrink:0;border:2px solid var(--g500)}\
body.dark-mode #chOverlay .ch-num{background:linear-gradient(135deg,#136c48,#22a06b);color:#fff}\
#chOverlay .ch-num.txt{border-radius:22px;padding:0 12px;font-size:.78rem}\
#chOverlay .ch-names{flex:1;min-width:0;text-align:center}\
#chOverlay .ch-nm{font-family:var(--serif);font-weight:700;color:var(--m800);font-size:1.08rem;line-height:1.5}\
body.dark-mode #chOverlay .ch-nm{color:var(--g400)}\
#chOverlay .ch-nm2{font-family:Noto Serif,serif;font-style:italic;font-weight:600;color:var(--g700);font-size:.88rem;margin-top:2px}\
#chOverlay .ch-nm3{font-size:.8rem;color:var(--muted);font-weight:600;margin-top:1px}\
#chOverlay .ch-gl{font-size:.8rem;color:var(--muted);font-weight:600}\
#chOverlay .ch-box{position:relative;border-radius:12px;margin:20px 0 10px;white-space:pre-line;word-break:break-word;text-align:justify}\
#chOverlay .ch-box::before{position:absolute;top:-12px;left:16px;color:#fff;font-family:var(--sans);font-style:normal;font-size:.68rem;font-weight:700;padding:2px 11px;border-radius:20px;letter-spacing:.4px;white-space:nowrap;line-height:1.7}\
#chOverlay .ch-pali{background:var(--pali-bg);border:1.5px dashed var(--m600);padding:16px 15px;font-family:var(--serif);font-weight:600;color:var(--m900);font-size:1rem;line-height:2.1;text-align:justify}\
#chOverlay .ch-pali::before{content:attr(data-l);background:var(--m700)}\
#chOverlay .ch-pali.no-lbl::before,#chOverlay .ch-mean.no-lbl::before{display:none}\
#chOverlay .ch-pali p{margin:0 0 .5em;white-space:pre-line}\
#chOverlay .ch-pali p.p{text-indent:2em}\
#chOverlay .ch-pali p.v{text-indent:0}\
#chOverlay .ch-pali p.c,#chOverlay .ch-mean p.c{text-align:center;text-indent:0;font-weight:700;opacity:.85;margin:.9em 0}\
#chOverlay .ch-pali p:last-child{margin-bottom:0}\
body.dark-mode #chOverlay .ch-pali{color:var(--m200);border-color:var(--m500)}\
body.dark-mode #chOverlay .ch-pali::before{background:#1a8558}\
#chOverlay .ch-mean{background:var(--subtle);border-left:4px solid var(--m700);padding:15px 15px;font-size:.95rem;line-height:1.95;color:var(--tx);border-radius:10px;text-align:justify}\
#chOverlay .ch-mean::before{content:attr(data-l);background:var(--m800)}\
#chOverlay .ch-mean p{margin:0 0 .5em;white-space:pre-line}\
#chOverlay .ch-mean p.p{text-indent:2em}\
#chOverlay .ch-mean p.v{text-indent:0}\
#chOverlay .ch-mean p:last-child{margin-bottom:0}\
body.dark-mode #chOverlay .ch-mean::before{background:#136c48}\
#chOverlay .ch-mean.en{font-family:Noto Serif,serif;font-size:.97rem;line-height:1.85}\
#chOverlay .ch-gatha{background:linear-gradient(135deg,#fdf5db,#f9e9b8);border:2px solid var(--g500);border-radius:14px;padding:16px 12px;text-align:center;font-family:var(--serif);font-style:italic;font-weight:600;color:#8a6508;margin:16px 0 2px;line-height:2.1;font-size:.95rem;white-space:pre-line;box-shadow:inset 0 0 22px rgba(212,160,23,.12)}\
body.dark-mode #chOverlay .ch-gatha{background:linear-gradient(135deg,#3a2810,#4a3418);color:#f2d478;border-color:#b8860b}\
/* සූත්‍ර යොමු (links) */\
#chOverlay .ch-links{margin:14px 0 2px;padding:12px 12px 8px;border-radius:12px;background:var(--tint);border:1.5px solid var(--bd2)}\
#chOverlay .ch-lk-h{font-size:.8rem;font-weight:800;color:var(--m800);margin:0 0 8px;letter-spacing:.2px}\
body.dark-mode #chOverlay .ch-lk-h{color:var(--g400)}\
#chOverlay .ch-lk-row{display:flex;align-items:flex-start;gap:6px;margin:0 0 6px}\
#chOverlay .ch-lk-n{flex:none;min-width:1.6em;font-weight:800;color:var(--m700);font-size:.85rem;line-height:1.5;padding-top:7px}\
#chOverlay .ch-lk-in{display:flex;flex-wrap:wrap;gap:6px;min-width:0}\
#chOverlay .ch-lk{display:inline-flex;align-items:center;gap:6px;font-family:var(--sans);font-size:.84rem;font-weight:700;line-height:1.5;padding:6px 12px 6px 10px;border-radius:30px;cursor:pointer;color:#fff;background:linear-gradient(135deg,var(--m700),var(--m500));border:1.5px solid var(--g500);box-shadow:0 2px 6px rgba(19,108,72,.25);text-align:left}\
#chOverlay .ch-lk::after{content:"›";font-size:1.15em;font-weight:800;opacity:.85;margin-left:1px}\
#chOverlay .ch-lk:active{transform:scale(.96)}\
body.dark-mode #chOverlay .ch-lk{background:var(--subtle);color:var(--g400);border-color:var(--g600);box-shadow:none}\
/* යොමු කළ සූත්‍රය පෙන්වන පුවරුව */\
#chOverlay .ch-peek{position:fixed;inset:0;z-index:5200;display:none}\
#chOverlay .ch-peek.on{display:block}\
#chOverlay .ch-pk-bg{position:absolute;inset:0;background:rgba(0,0,0,.45);animation:chPkF .2s ease}\
#chOverlay .ch-pk-sh{position:absolute;left:0;right:0;bottom:0;top:calc(env(safe-area-inset-top,0px) + 34px);max-width:900px;margin:0 auto;display:flex;flex-direction:column;background:var(--bg);border-radius:20px 20px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.35);overflow:hidden;animation:chPkU .25s ease}\
#chOverlay .ch-pk-hd{flex:none;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 16px;background:linear-gradient(135deg,var(--m800),var(--m600));color:#fff;border-bottom:2px solid var(--g500)}\
#chOverlay .ch-pk-ic{font-size:1.2rem}\
body.dark-mode #chOverlay .ch-pk-hd{background:var(--card);color:var(--g400)}\
body.dark-mode #chOverlay .ch-pk-x{color:var(--g400);border-color:var(--g600);background:transparent}\
#chOverlay .ch-pk-t{flex:1;min-width:0;font-family:var(--serif);font-weight:800;font-size:1.02rem;line-height:1.4}\
#chOverlay .ch-pk-x{flex:none;width:40px;height:40px;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.14);color:#fff;font-size:1.6rem;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}\
#chOverlay .ch-pk-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:4px 12px calc(24px + env(safe-area-inset-bottom,0px))}\
#chOverlay .ch-pk-body .ch-card{margin:12px 0}\
@keyframes chPkU{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}\
@keyframes chPkF{from{opacity:0}to{opacity:1}}\
@media (prefers-reduced-motion:reduce){#chOverlay .ch-pk-sh,#chOverlay .ch-pk-bg{animation:none}}\
/* misc */\
#chOverlay .ch-load{text-align:center;padding:60px 20px;color:var(--muted)}\
#chOverlay .ch-load b{display:block;font-size:2.4rem;margin-bottom:8px}\
#chOverlay .ch-retry{margin-top:12px;border:none;background:var(--m700);color:#fff;padding:9px 22px;border-radius:30px;font-family:var(--sans);font-weight:600;cursor:pointer}\
#chOverlay .ch-foot{background:linear-gradient(135deg,#042a1c 0%,#0d5539 50%,#22a06b 100%);color:#f3fcf7;padding:26px 16px 20px;text-align:center;border-radius:16px;margin:30px 0 0}\
#chOverlay .ch-foot .ls{font-size:1.4rem;letter-spacing:12px;opacity:.9;margin-bottom:8px}\
#chOverlay .ch-foot p{font-family:var(--serif);margin:0 auto 10px;max-width:640px;line-height:1.95;font-size:.98rem}\
#chOverlay .ch-foot .th{opacity:.92;font-size:.92rem}\
#chOverlay .ch-foot .cr{margin-top:14px;padding-top:10px;border-top:1px solid currentColor;opacity:.75;font-size:.78rem;line-height:1.7}\
/* pātimokkha */\
#chOverlay .pm-sub{font-family:var(--serif);font-weight:700;color:var(--m800);font-size:1.02rem;margin:0 0 10px;line-height:1.6;text-align:center}\
body.dark-mode #chOverlay .pm-sub{color:var(--g400)}\
#chOverlay .pm-intro{font-size:.88rem;color:var(--muted);line-height:1.8;margin:0 0 10px;white-space:pre-line;text-align:justify}\
#chOverlay .pm-pali{background:var(--pali-bg);border:1.5px dashed var(--m600);border-radius:12px;padding:14px 15px 8px;font-family:var(--serif);font-weight:600;color:var(--m900);font-size:1rem;line-height:2.1;word-break:break-word;text-align:justify}\
body.dark-mode #chOverlay .pm-pali{color:var(--m200);border-color:var(--m500)}\
#chOverlay .pm-pali p{margin:0 0 .55em;white-space:pre-line}\
#chOverlay .pm-rule{display:flex;gap:.55em}\
#chOverlay .pm-n{flex:none;min-width:1.9em;font-weight:800;color:var(--m700)}\
#chOverlay .pm-pali p.pp,#chOverlay .pm-meaning p.pp{text-indent:2em}\
#chOverlay .pm-end{text-align:center;color:var(--m700);font-weight:800;text-indent:0}\
#chOverlay .pm-meaning .pm-end{font-weight:700}\
#chOverlay .pm-vend{margin-top:.7em}\
#chOverlay .pm-rt{flex:1 1 auto;min-width:0;text-align:justify}\
#chOverlay .pm-spk{font-family:var(--sans);font-size:.78rem;font-weight:800;color:var(--m700);margin:.5em 0 .1em;text-align:left;letter-spacing:.2px}\
#chOverlay .pm-fn{font-family:var(--sans);font-size:.8rem;font-weight:500;line-height:1.7;color:var(--muted);margin:.2em 0 .5em;text-align:left}\
#chOverlay .pm-rub{font-family:var(--sans);font-style:italic;color:var(--muted);font-size:.9rem;line-height:1.75}\
#chOverlay .pm-vh{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;margin:0 0 14px}\
#chOverlay .pm-vn{display:inline-flex;align-items:center;justify-content:center;min-width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--m800),var(--m500));color:#fff;font-weight:800;font-size:.95rem;border:2px solid var(--g500);box-shadow:0 3px 10px rgba(19,108,72,.25)}\
#chOverlay .pm-vh b{font-family:var(--serif);font-size:1.08rem;color:var(--m800);line-height:1.5}\
body.dark-mode #chOverlay .pm-vh b{color:var(--g400)}\
#chOverlay .pm-vh small{font-size:.76rem;font-weight:700;color:var(--muted)}\
#chOverlay .pm-cat{margin:38px 0 -8px;text-align:center;position:relative}\
#chOverlay .pm-cat:first-child,#chOverlay .ch-namo+.pm-cat{margin-top:24px}\
#chOverlay .pm-cat span{display:inline-block;font-family:var(--serif);font-weight:800;font-size:.95rem;letter-spacing:.3px;color:var(--m800);padding:5px 18px;border-top:2px solid var(--g500);border-bottom:2px solid var(--g500)}\
body.dark-mode #chOverlay .pm-cat span{color:var(--g400)}\
#chOverlay .ch-lbl.ch-cat{background:transparent;color:var(--muted);border-left:2px dotted var(--m600);border-radius:0;margin-left:6px}\
#chOverlay .pm-row{display:flex;justify-content:flex-end;margin:2px 0 4px}\
#chOverlay .ch-pali{display:flow-root}\
#chOverlay .ch-mbtn{float:right;margin:.4em 0 0 12px;text-indent:0;line-height:1.6;white-space:nowrap;text-align:center}\
#chOverlay .pm-more{background:none;border:1.3px solid var(--m700);color:var(--m700);padding:2px 12px;border-radius:30px;font-family:var(--sans);font-size:.8rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;line-height:1.7}\
#chOverlay .pm-more .pm-arr{font-size:.62em;display:inline-block;transition:transform .2s}\
#chOverlay .pm-more[aria-expanded=true] .pm-arr{transform:rotate(180deg)}\
#chOverlay .pm-meaning{display:none;margin-top:12px;padding:4px 4px 2px 13px;border-left:4px solid var(--m700);font-size:.95rem;line-height:1.95;color:var(--tx);text-align:justify}\
#chOverlay .pm-meaning.open{display:block}\
#chOverlay .ch-mean-wrap{display:none}\
#chOverlay .ch-mean-wrap.open{display:block}\
#chOverlay .pm-meaning.en{font-family:Noto Serif,serif;font-size:.97rem;line-height:1.85}\
#chOverlay .pm-meaning p{margin:0 0 .7em;white-space:pre-line}\
/* පිරිත්: පාළි ඡේදය යටින් තේරුම + පාවෙන "තේරුම" බොත්තම */\
#chOverlay .ch-pali p.ch-im,#chOverlay .ch-im-box{display:none}\
#chOverlay.ch-mon .ch-pali p.ch-im{display:block}\
#chOverlay.ch-mon .ch-im-box{display:block}\
#chOverlay.ch-mon .ch-pali p.p,#chOverlay.ch-mon .ch-pali p.v{margin-bottom:.3em}\
#chOverlay .ch-pali p.ch-im{font-family:var(--sans);font-weight:400;font-size:.9em;line-height:1.9;color:var(--tx2);text-indent:0;text-align:justify;margin:0 0 1.1em;padding:.4em .7em .4em .85em;border-left:3px solid var(--g500);background:rgba(255,255,255,.6);border-radius:0 9px 9px 0}\
#chOverlay .ch-pali p.ch-im.c{text-align:center;border-left:0;background:none;font-weight:600;padding:0}\
#chOverlay .ch-pali p.ch-im:last-child{margin-bottom:0}\
body.dark-mode #chOverlay .ch-pali p.ch-im{background:rgba(0,0,0,.22);color:var(--tx2)}\
#chOverlay .pm-im{display:none;font-family:var(--sans);font-weight:400;font-size:.9em;line-height:1.9;color:var(--tx2);text-align:justify;margin:0 0 1.1em;padding:.4em .7em .4em .85em;border-left:3px solid var(--g500);background:rgba(255,255,255,.6);border-radius:0 9px 9px 0}\
#chOverlay.ch-mon .pm-im{display:block}\
#chOverlay .pm-im.en{font-family:Noto Serif,serif}\
#chOverlay .pm-im p{margin:0 0 .45em;white-space:pre-line}\
#chOverlay .pm-im p:last-child{margin-bottom:0}\
#chOverlay .pm-im p.pp{text-indent:0}\
#chOverlay .pm-im .pm-n{color:var(--g700)}\
#chOverlay .pm-im .pm-end{font-weight:600}\
#chOverlay.ch-mon .pm-pali p.pm-rule{margin-bottom:.3em}\
body.dark-mode #chOverlay .pm-im{background:rgba(0,0,0,.22);color:var(--tx2)}\
#chOverlay .ch-mfab{position:fixed;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);z-index:5050;display:none;align-items:center;gap:7px;padding:9px 17px 9px 13px;border-radius:30px;border:2px solid var(--g500);background:linear-gradient(135deg,var(--m700),var(--m500));color:#fff;font-family:var(--sans);font-weight:800;font-size:.92rem;line-height:1.3;box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .2s,color .2s,transform .15s}\
#chOverlay .ch-mfab:active{transform:scale(.94)}\
#chOverlay .ch-mfab.busy{opacity:.7;pointer-events:none}\
#chOverlay .ch-mfab svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\
#chOverlay .ch-mfab .on{display:none}\
#chOverlay.ch-hasm .ch-mfab{display:inline-flex}\
#chOverlay.ch-hasm .ch-main{padding-bottom:84px}\
#chOverlay.ch-mon .ch-mfab{background:var(--card);color:var(--m700);border-color:var(--m700)}\
#chOverlay.ch-mon .ch-mfab .on{display:block}\
#chOverlay.ch-mon .ch-mfab .off{display:none}\
body.dark-mode #chOverlay .ch-mfab{background:#22a06b;color:#061410}\
body.dark-mode #chOverlay.ch-mon .ch-mfab{background:var(--card);color:var(--g400);border-color:var(--g600)}\
/* auto-scroll (ස්වයං අනුචලනය) */\
#chOverlay .ch-as-btn{position:fixed;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);z-index:5150;width:54px;height:54px;border-radius:50%;border:2px solid var(--g500);background:linear-gradient(135deg,var(--m700),var(--m500));color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 6px 18px rgba(4,42,28,.38);transition:opacity .3s ease,transform .15s ease;-webkit-tap-highlight-color:transparent}\
#chOverlay .ch-as-btn svg{width:26px;height:26px;fill:currentColor;display:block}\
#chOverlay .ch-as-btn .i-pa,#chOverlay .ch-as-btn.on .i-pl{display:none}\
#chOverlay .ch-as-btn.on .i-pa{display:block}\
#chOverlay .ch-as-btn.on{opacity:.55}\
#chOverlay .ch-as-btn:hover,#chOverlay .ch-as-btn:focus-visible{opacity:1}\
#chOverlay .ch-as-btn:active{transform:scale(.9)}\
#chOverlay .ch-as-tag{position:fixed;left:76px;bottom:calc(env(safe-area-inset-bottom,0px) + 28px);z-index:5150;display:none;align-items:center;height:30px;padding:0 13px;border-radius:30px;border:1.5px solid var(--m600);background:var(--card);color:var(--m700);font-family:var(--sans);font-size:.78rem;font-weight:700;line-height:1;cursor:pointer;opacity:.7;box-shadow:var(--shs);-webkit-tap-highlight-color:transparent}\
#chOverlay .ch-as-tag.show{display:inline-flex}\
#chOverlay .ch-as-panel{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 82px);z-index:5150;width:min(560px,calc(100% - 20px));background:var(--card);border:1.5px solid var(--bd2);border-radius:18px;box-shadow:0 12px 34px rgba(0,0,0,.28);padding:10px 12px 8px;opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,18px);transition:opacity .22s ease,transform .22s ease,visibility 0s linear .22s}\
#chOverlay .ch-as-panel.show{opacity:1;visibility:visible;pointer-events:auto;transform:translate(-50%,0);transition:opacity .22s ease,transform .22s ease,visibility 0s}\
#chOverlay .ch-as-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 4px;line-height:1.5}\
#chOverlay .ch-as-ttl{font-size:.82rem;font-weight:700;color:var(--m700)}\
#chOverlay .ch-as-val{min-width:46px;text-align:center;font-size:.95rem;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--m700),var(--m500));border-radius:20px;padding:1px 10px}\
body.dark-mode #chOverlay .ch-as-btn,body.dark-mode #chOverlay .ch-as-val{background:var(--t-ac,#22a06b);color:var(--t-bg,#061410)}\
#chOverlay .ch-as-row{display:flex;align-items:flex-end;gap:8px;margin-top:4px}\
#chOverlay .ch-as-step{flex:none;width:38px;height:38px;margin-bottom:-4px;border-radius:50%;border:1.5px solid var(--m600);background:var(--tint);color:var(--m700);font-family:var(--sans);font-size:1.35rem;font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\
#chOverlay .ch-as-step:active{background:var(--m600);color:#fff}\
#chOverlay .ch-as-rule{position:relative;flex:1;min-width:0;padding-top:22px}\
#chOverlay .ch-as-marks{position:absolute;left:0;right:0;top:0;height:22px;pointer-events:none}\
#chOverlay .ch-as-marks span{position:absolute;top:0;transform:translateX(-50%);font-size:.66rem;font-weight:700;color:var(--muted);line-height:1}\
#chOverlay .ch-as-marks span::after{content:"";position:absolute;left:50%;top:13px;width:1.5px;height:8px;margin-left:-.75px;background:var(--bd2)}\
#chOverlay .ch-as-range{-webkit-appearance:none;appearance:none;display:block;width:100%;height:30px;margin:0;padding:0;background:transparent;cursor:pointer;touch-action:none}\
#chOverlay .ch-as-range:focus{outline:none}\
#chOverlay .ch-as-range::-webkit-slider-runnable-track{height:6px;border-radius:6px;background:linear-gradient(90deg,var(--m600) var(--p,50%),var(--bd) var(--p,50%))}\
#chOverlay .ch-as-range::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;width:26px;height:26px;margin-top:-10px;border-radius:50%;background:var(--card);border:4px solid var(--m600);box-shadow:0 2px 8px rgba(0,0,0,.3)}\
#chOverlay .ch-as-range::-moz-range-track{height:6px;border-radius:6px;background:var(--bd)}\
#chOverlay .ch-as-range::-moz-range-progress{height:6px;border-radius:6px;background:var(--m600)}\
#chOverlay .ch-as-range::-moz-range-thumb{box-sizing:border-box;width:26px;height:26px;border-radius:50%;background:var(--card);border:4px solid var(--m600);box-shadow:0 2px 8px rgba(0,0,0,.3)}\
#chOverlay .ch-as-hint{text-align:center;font-size:.7rem;color:var(--muted);margin-top:4px;line-height:1.5}\
/* overlay විවෘතව ඇති විට පිටුව පිටුපස ඇති animation නවතයි (ඒවා සෑම frame එකකම repaint වී ධර්ම චක්‍රයත් සමඟ තරග කරයි) */\
body.ch-open::before,body.ch-open .app-container::before{animation-play-state:paused!important}\
#chOverlay .ch-hero.v3d .ch-flame,#chOverlay .ch-hero.v3d .ch-glow{animation:none}\
/* සූම් කළ විට රාමු / පිරවුම් zoom සමඟ විශාල නොවේ (--chz = යෙදූ zoom අගය): පිටතින් x/zoom දී, zoom එකෙන් නැවත x වේ →\
   අකුරු පමණක් විශාල වී පිටුවේ මුළු පළලම ලැබේ. ඇතුළත කඩ ඉරි රාමුව ඉවත් කර ඇත; පිටත රාමුව පිටුවේ අයිනටම. */\
html #chOverlay .ch-main{padding-left:calc(2px / var(--chz,1));padding-right:calc(2px / var(--chz,1))}\
#chOverlay .ch-card{padding:calc(16px / var(--chz,1)) calc(8px / var(--chz,1));border-left-width:calc(4px / var(--chz,1));border-radius:calc(12px / var(--chz,1))}\
#chOverlay .ch-pali,#chOverlay .pm-pali{border:0;border-radius:calc(10px / var(--chz,1));padding:calc(14px / var(--chz,1)) calc(6px / var(--chz,1))}\
#chOverlay .ch-mean{padding:calc(13px / var(--chz,1)) calc(8px / var(--chz,1));border-left-width:calc(4px / var(--chz,1))}\
#chOverlay .pm-meaning{padding-left:calc(10px / var(--chz,1));padding-right:0;border-left-width:calc(4px / var(--chz,1))}\
#chOverlay .ch-pali p.ch-im{padding-left:calc(9px / var(--chz,1));padding-right:calc(4px / var(--chz,1));border-left-width:calc(3px / var(--chz,1))}\
#chOverlay .pm-im{padding-left:calc(9px / var(--chz,1));padding-right:calc(4px / var(--chz,1));border-left-width:calc(3px / var(--chz,1))}\
@media (min-width:720px){#chOverlay .ch-card{padding:calc(24px / var(--chz,1)) calc(28px / var(--chz,1))}html #chOverlay .ch-main{padding:22px calc(18px / var(--chz,1)) 40px}#chOverlay .ch-pali{font-size:1.06rem;padding:calc(20px / var(--chz,1)) calc(18px / var(--chz,1))}}\
@media (min-width:900px){html #chOverlay .ch-main{padding-left:calc(clamp(12px,3vw,48px) / var(--chz,1));padding-right:calc(clamp(12px,3vw,48px) / var(--chz,1))}}\
/* දුරකථන / ටැබ් (ස්පර්ශ තිර): landscape විටද පිටුවේ මුළු පළලම — පිටත රාමුව පිටුවේ අයිනටම (notch ඇත්නම් එයින් පිටත); මූසිකය ඇති පරිගණකවල පමණක් පුළුල් මායිම් */\
@media (pointer:coarse){html #chOverlay .ch-main{padding-left:calc(max(2px, env(safe-area-inset-left,0px)) / var(--chz,1));padding-right:calc(max(2px, env(safe-area-inset-right,0px)) / var(--chz,1))}#chOverlay .ch-card{padding-left:calc(10px / var(--chz,1));padding-right:calc(10px / var(--chz,1))}#chOverlay .ch-pali{padding-left:calc(8px / var(--chz,1));padding-right:calc(8px / var(--chz,1))}}\
/* ▶ ස්වයං අනුචලන බොත්තම අවසාන පෙළ නොවසන්න */\
html #chOverlay .ch-main{padding-bottom:96px}';

  function injectStyle() {
    if (document.getElementById('chStyle')) return;
    var st = document.createElement('style'); st.id = 'chStyle'; st.textContent = CSS;
    document.head.appendChild(st);
  }
  /* ----------------------------- rendering ----------------------------- */
  var LAMP = '<svg class="ch-lamp" viewBox="0 0 70 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<ellipse class="ch-glow" cx="35" cy="30" rx="22" ry="24" fill="#f9e9b8" opacity=".5"/>' +
    '<g class="ch-flame"><path d="M35 8C30 20 42 22 36 34C34 28 30 24 35 8Z" fill="#f2d478"/><path d="M35 14C32 22 38 24 35 32C33 27 32 22 35 14Z" fill="#fffbe8"/></g>' +
    '<line x1="35" y1="34" x2="35" y2="42" stroke="#4a3a20" stroke-width="1.5"/>' +
    '<path d="M12 46Q35 62 58 46Q55 58 35 62Q15 58 12 46Z" fill="#b8860b" stroke="#8a6508" stroke-width="1.2"/>' +
    '<ellipse cx="35" cy="46" rx="23" ry="4.5" fill="#d4a017" stroke="#8a6508"/><rect x="30" y="62" width="10" height="8" fill="#8a6508"/>' +
    '<ellipse cx="35" cy="72" rx="18" ry="4" fill="#b8860b" stroke="#8a6508"/></svg>';

  function shell() {
    var tabs = TABS.map(function (t) {
      return '<button type="button" class="ch-tab" data-t="' + t.id + '"><span>' + t.icon + '</span><span>' + esc(LP(t.title)) + '</span></button>';
    }).join('');
    var all = TABS.map(function (t) { return LP(t.title); }).join(' · ');
    return '<button class="ch-close" type="button" aria-label="' + T('ඉවත් වන්න', 'Close') + '">&times;</button>' +
      '<div class="ch-zoom-badge" aria-hidden="true"></div>' +
      asHtml() +
      '<header class="ch-hero">' + LAMP + '<h1>' + T('සජ්ඣායනා', 'Chanting') + '</h1><p>' + esc(all) + '</p></header>' +
      '<div class="ch-tabs"><div class="ch-tabs-in">' + tabs + '</div></div>' +
      '<div class="ch-subnav"><button type="button" class="ch-tocb" aria-expanded="false" aria-label="' + esc(T('පටුන', 'Contents')) + '" title="' + esc(T('පටුන', 'Contents')) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg></button>' +
        '<div class="ch-subnav-in"></div><div class="ch-toc" role="menu"></div></div>' +
      '<main class="ch-main"></main>' +
      '<button type="button" class="ch-mfab" aria-pressed="false">' +
        '<svg class="off" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5z"/><path d="M12 6v13.5"/></svg>' +
        '<svg class="on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>' +
        '<span>' + esc(T('තේරුම', 'Meaning')) + '</span></button>';
  }

  function itemHtml(mod, it) {
    if (it.pm) return pmItemHtml(it);
    var si = lang() === 'si';
    var key = mod.navMode === 'groups' ? ('g-' + (it.group || '')) : it.id;
    var name = it.name || {};
    var title = LP(name);
    var third = it.sub || '';
    var hasName = !!title;
    var numHtml = '';
    if (it.num != null && it.num !== '') {
      var isNum = /^\d+$/.test(String(it.num));
      numHtml = '<div class="ch-num' + (isNum ? '' : ' txt') + '">' + esc(it.num) + '</div>';
    }
    var glabel = '';
    if (!hasName && it.group && mod.groups) {
      for (var g = 0; g < mod.groups.length; g++) if (mod.groups[g].id === it.group) glabel = L(mod.groups[g].label);
    }
    var head = '';
    if (numHtml || hasName || glabel) {
      head = '<div class="ch-card-h">' + numHtml + '<div class="ch-names">' +
        (hasName ? '<div class="ch-nm">' + esc(title) + '</div>' : '') +
        (hasName && third ? '<div class="ch-nm3">' + esc(third) + '</div>' : '') +
        (glabel ? '<div class="ch-gl">' + esc(glabel) + '</div>' : '') +
        '</div></div>';
    }
    var main = PAL(it.pali, it.translit);
    var mean = it['m_' + lang()] || MEAN(it.sinhala, it.english, it.hindi);
    var body = '';
    /* "තේරුම" බොත්තම: පාළි කොටුවේ අවසාන පේළියේ දකුණු කෙළවරේ (float) — එම පේළියේ ඉඩ නැත්නම් ඊට යටින්.
       ඒ නිසා කොටුව සහ ඊළඟ කාඩ්පත අතර වෙනම පේළියක් අවශ්‍ය නොවේ. */
    /* පිරිත්: තේරුම එක් එක් පාළි ඡේදය යටින් — පාවෙන "තේරුම" බොත්තමෙන් පෙන්වයි / සඟවයි */
    if (mod.meaningInline && main) {
      var lblA = mod.hidePaliLabel ? '' : ' data-l="' + esc(T('📜 පාළි', '📜 Pāḷi')) + '"';
      var il = mean ? interleaveHtml(main, mean, it.verse) : null;
      body += '<div class="ch-box ch-pali' + (mod.hidePaliLabel ? ' no-lbl' : '') + '"' + lblA + '>' + (il || splitParasHtml(main, it.verse)) + '</div>';
      if (mean && !il) body += '<div class="ch-box ch-mean ch-im-box ' + (si ? 'si' : 'en') + '" data-l="' + esc(T('🇱🇰 සිංහල අර්ථය', '🌐 Meaning')) + '">' + splitParasHtml(mean) + '</div>';
      var gi = PAL(it.gatha, it.gathaTr);           /* පට්ඨානය: එක් එක් ප්‍රත්‍යයේ අවසාන ගාථාව */
      if (gi) body += '<div class="ch-gatha">' + esc(gi) + '</div>';
      body += linksHtml(it);
      return '<article class="ch-card" data-a="' + esc(it.id) + '" data-k="' + esc(key) + '">' + head + body + '</article>';
    }
    /* පාළි නැති උපදෙස් පමණක් ඇති අයිතම (උදා: "… සජ්ඣායනා කරන්න.") — සඟවා නොතබා කෙලින්ම පෙන්වයි */
    if (mod.meaningInline && mean) {
      body += '<div class="ch-box ch-mean ' + (si ? 'si' : 'en') + '">' + splitParasHtml(mean) + '</div>' + linksHtml(it);
      return '<article class="ch-card" data-a="' + esc(it.id) + '" data-k="' + esc(key) + '">' + head + body + '</article>';
    }
    var mbtn = (mean && mod.meaningToggle) ? '<button type="button" class="pm-more ch-mbtn" aria-expanded="false" onclick="chPmToggle(this)">' +
      T('තේරුම', 'Meaning') + ' <span class="pm-arr">&#9660;</span></button>' : '';
    if (main) {
      var lblAttr = mod.hidePaliLabel ? '' : ' data-l="' + esc(T('📜 පාළි', '📜 Pāḷi')) + '"';
      var lblCls = mod.hidePaliLabel ? ' no-lbl' : '';
      var ph = splitParasHtml(main, it.verse), cut = ph.lastIndexOf('</p>');
      if (mbtn && cut >= 0) { ph = ph.slice(0, cut) + mbtn + ph.slice(cut); mbtn = ''; }
      body += '<div class="ch-box ch-pali' + lblCls + '"' + lblAttr + '>' + ph + '</div>';
    }
    if (mean) {
      var meanBox = '<div class="ch-box ch-mean ' + (si ? 'si' : 'en') + '" data-l="' + esc(T('🇱🇰 සිංහල අර්ථය', '🌐 Meaning')) + '">' + splitParasHtml(mean) + '</div>';
      if (mod.meaningToggle) {
        body += (mbtn ? '<div class="pm-row">' + mbtn + '</div>' : '') + '<div class="ch-mean-wrap">' + meanBox + '</div>';
      } else body += meanBox;
    }
    var gt = PAL(it.gatha, it.gathaTr);
    if (gt) body += '<div class="ch-gatha">' + esc(gt) + '</div>';
    body += linksHtml(it);
    return '<article class="ch-card" data-a="' + esc(it.id) + '" data-k="' + esc(key) + '">' + head + body + '</article>';
  }

  /* --- වෙනත් කොටසක ඇති සූත්‍ර වෙත ඍජු යොමු (උදා: වත පිරිත → පිරිත් සූත්‍ර) ---------------
     දත්ත: it.links = [ [ {id, si, en, m?}, … ], … ]  — පේළියක් = පාළි ලැයිස්තුවේ එක් අංකයක්
     m = මොඩියුලය (පෙරනිමි 'pirith'). ඔබන විට සූත්‍රය එම තිරය මතම පුවරුවක විවෘත වේ;
     වැසූ විට (✕ / Back) පාඨකයා සිටි ස්ථානයටම නැවත පැමිණේ. */
  function linksHtml(it) {
    var rows = it.links;
    if (!rows || !rows.length) return '';
    var si = lang() === 'si', many = rows.length > 1, n = 0;
    rows.forEach(function (r) { n += r.length; });
    var h = '<div class="ch-links"><div class="ch-lk-h">' + esc(n > 1 ? T('📖 සූත්‍ර කියවන්න', '📖 Read the suttas') : T('📖 සූත්‍රය කියවන්න', '📖 Read the sutta')) + '</div>';
    rows.forEach(function (r, i) {
      h += '<div class="ch-lk-row">' + (many ? '<span class="ch-lk-n">' + (i + 1) + '.</span>' : '') + '<div class="ch-lk-in">';
      r.forEach(function (l) {
        h += '<button type="button" class="ch-lk" data-lk="' + esc((l.m || 'pirith') + ':' + l.id) + '">' + esc(si ? l.si : XP(l.en)) + '</button>';
      });
      h += '</div></div>';
    });
    return h + '</div>';
  }

  var peek = null, peekPushed = false;
  function peekOpen() { return !!(peek && peek.classList.contains('on')); }
  function openPeek(ov, ref) {
    asStop();                                       /* සූත්‍ර පුවරුව විවෘත වන විට ස්වයං අනුචලනය නවතී */
    var k = String(ref || '').split(':'), tab = tabById(k[0]), id = k[1];
    if (!id || tab.id !== k[0]) return;
    if (!peek || peek.parentNode !== ov) {
      peek = document.createElement('div');
      peek.className = 'ch-peek';
      peek.setAttribute('role', 'dialog'); peek.setAttribute('aria-modal', 'true');
      ov.appendChild(peek);
      peek.addEventListener('click', function (e) { if (e.target.closest('[data-pk-x]')) closePeekUser(); });
    }
    peek.innerHTML = '<div class="ch-pk-bg" data-pk-x="1"></div><section class="ch-pk-sh">' +
      '<header class="ch-pk-hd"><span class="ch-pk-ic">' + tab.icon + '</span><div class="ch-pk-t"></div>' +
      '<button type="button" class="ch-pk-x" data-pk-x="1" aria-label="' + esc(T('වසන්න', 'Close')) + '">&times;</button></header>' +
      '<div class="ch-pk-body"><div class="ch-load"><b>🪔</b>' + T('පූරණය වෙමින්...', 'Loading...') + '</div></div></section>';
    peek.setAttribute('lang', lang());
    var body = peek.querySelector('.ch-pk-body');
    body.style.zoom = getSavedChZoom();
    peek.querySelector('.ch-pk-t').textContent = LP(tab.title);
    peek.classList.add('on');
    if (!peekPushed) { try { history.pushState({ chPeek: 1 }, ''); peekPushed = true; } catch (e) { peekPushed = false; } }
    loadModule(tab).then(function (mod) {
      if (!peekOpen()) return;
      var it = null;
      (mod.items || []).forEach(function (x) { if (x.id === id) it = x; });
      if (!it) throw new Error('missing');
      peek.querySelector('.ch-pk-t').textContent = LP(it.name) || LP(tab.title);
      body.innerHTML = itemHtml(mod, it);
      body.scrollTop = 0;
      if (ov.classList.contains('ch-mon') && needMean(mod)) {
        loadMeaning(mod).then(function () { if (peekOpen()) refreshCards(body, mod); }, function () {});
      }
    }).catch(function () {
      if (!peekOpen()) return;
      body.innerHTML = '<div class="ch-load"><b>⚠️</b>' + T('පූරණය කළ නොහැකි විය. නැවත උත්සාහ කරන්න.', 'Could not load. Try again.') + '</div>';
    });
  }
  function closePeek() { if (peek) { peek.classList.remove('on'); peek.innerHTML = ''; } }
  function closePeekUser() { if (peekPushed) history.back(); else closePeek(); }

  function renderParts(mod) {
    var si = lang() === 'si';
    var rows = [];
    var html = '<div class="ch-head"><h2>' + esc(LP(mod.title)) + '</h2>' + (mod.subtitle ? '<p>' + esc(L(mod.subtitle)) + '</p>' : '') + '</div>';

    // 1. Intro (නමස්කාරය)
    if (mod.intro) {
      var lines = (!si && mod.intro.en && mod.intro.en.length) ? mod.intro.en.map(X) : (mod.intro.si || []);
      html += '<div class="ch-namo">';
      if (mod.intro.pali) {
        html += '<div class="ch-namo-pali">' + esc(PAL(mod.intro.pali, mod.intro.translit)) + '</div>';
      }
      if (lines.length) html += '<div class="ch-namo-line"></div>';
      lines.forEach(function (t) { html += '<p class="ch-namo-t" style="margin:6px 0">' + br(t) + '</p>'; });
      html += '</div>';
    }

    // 2. Vandana (වන්දනා ගාථා)
    if (mod.vandana) {
      html += '<div class="ch-namo" style="margin-top:14px">' +
        '<div class="ch-namo-pali">' + br(PAL(mod.vandana.pali, mod.vandana.translit)) + '</div>' +
        '</div>';
    }
        // 3. Paccaya List (ප්‍රත්‍ය ලැයිස්තුව)
    if (mod.paccayaList) {
      html += '<div class="ch-namo" style="margin-top:14px">' +
        '<div class="ch-namo-t">' + esc(T('වතුවීසති පච්චය', 'The Twenty-Four Conditions')) + '</div>' +
        '<div class="ch-namo-line"></div>' +
        '<div class="ch-namo-pali" style="font-size:.95rem;line-height:2.1;text-align:left">' +
        br(PAL(mod.paccayaList.pali, mod.paccayaList.translit)) + '</div>' +
        '</div>';
    }

    // 4. Custom render (dynamic modules)
    if (typeof mod.renderHtml === 'function') {
      html += mod.renderHtml(lang());
    } else {
      var multi = mod.groups && mod.groups.length > 1;
      var lastGroup = null;
      mod.items.forEach(function (it) {
        if (it.hidden) return;   /* hidden: ලැයිස්තුවේ නොපෙන්වයි — වෙනත් කොටසක යොමුවකින් (links) පමණක් විවෘත වේ */
        var gh = '';
        if (multi && it.group !== lastGroup) {
          lastGroup = it.group;
          var gp = mod.groups.filter(function (g) { return g.id === it.group; })[0];
          /* ස්වර්ණ නමස්කාර කොටුව: සිංහලෙන් → සිංහල අකුරින් පාළිය පමණයි; English → Roman පාළිය පමණයි */
          if (gp) gh = (gp.cat ? '<div class="pm-cat" data-a="c-' + esc(gp.id) + '"><span>' + esc(L(gp.cat)) + '</span></div>' : '') +
            '<div class="ch-group" data-a="g-' + esc(gp.id) + '"><h3>' + esc(LP(gp.label)) + '</h3>' +
            (gp.countLabel ? '<span>' + esc(L(gp.countLabel)) + '</span>'
              : (gp.count != null ? '<span>' + esc(gp.count) + (si ? ' ශික්ෂාපද' : ' ' + X('rules')) + '</span>' : '')) + '</div>' +
            (gp.namo ? '<div class="ch-gold-namo"><div class="p">' + esc(PAL(gp.namo.pali, gp.namo.translit)) + '</div></div>' : '');
        }
        rows.push({ g: gh, it: it });
      });
    }

    // 5. Ending (අවසාන කොටස)
    var tail = '';
    if (mod.ending) {
      tail += '<div class="ch-namo" style="margin-top:20px">' +
        '<div class="ch-namo-pali" style="font-size:1.05rem;line-height:2.2">' +
        br(PAL(mod.ending.pali, mod.ending.translit)) + '</div>' +
        '</div>';
    }

    return { head: html, rows: rows, tail: tail + footerHtml(mod) };
  }
  function rowHtml(mod, r) { return r.g + itemHtml(mod, r.it); }

  function footerHtml(mod) {
    var si = lang() === 'si', html = '';
    var ft = mod.footer;
    html += '<div class="ch-foot"><div class="ls">🪔 🪔 🪔</div>';
    if (ft && ft.bless) html += '<p>' + br(L(ft.bless)) + '</p>';
    else html += '<p>' + T('සියලු සත්ත්වයෝ නිවනින් සැනසීම ලබත්වා! ', 'May all beings be well and happy! ') + '</p>';
    html += '<div class="th">' + esc(ft && ft.thanks ? LP(ft.thanks) : PAL('බුද්ධ සාසනං චිරං තිට්ඨතු !', 'Buddha Sāsanaṃ ciraṃ tiṭṭhatu!')) + '</div>' +
      (ft && ft.credit && L(ft.credit) ? '<div class="cr">' + esc(L(ft.credit)) + '</div>' : '') + '</div>';
    return html;
  }

  function buildNav(ov, mod) {
    var si = lang() === 'si';
    ov.querySelector('.ch-subnav').style.display = (mod.items && mod.items.length) ? '' : 'none';
    var chips = '';
    if (mod.navLabel) chips += '<span class="ch-lbl">' + esc(L(mod.navLabel)) + '</span>';
    if (mod.navMode === 'groups') {
      mod.groups.forEach(function (g) {
        if (g.cat) chips += '<span class="ch-lbl ch-cat">' + esc(L(g.cat)) + '</span>';
        chips += '<button type="button" class="ch-chip" data-go="g-' + esc(g.id) + '" data-k="g-' + esc(g.id) + '">' + esc(LP(g.short || g.label)) +
          (g.count != null ? ' <span class="ch-nb">' + esc(g.count) + '</span>' : '') + '</button>';
      });
    } else {
      mod.items.forEach(function (it) {
        if (it.hidden) return;
        var lbl = si ? (it.short || (it.name && it.name.si))
                     : XP(it.shortEn || (it.name && it.name.en) || it.short);
        var nb = (mod.chipNum && it.num != null && /^\d+$/.test(String(it.num))) ? '<span class="ch-nb">' + esc(it.num) + '</span>' : '';
        chips += '<button type="button" class="ch-chip" data-go="' + esc(it.id) + '" data-k="' + esc(it.id) + '">' + nb + esc(lbl) + '</button>';
      });
    }
    ov.querySelector('.ch-subnav-in').innerHTML = chips;
    ov.querySelector('.ch-toc').innerHTML = tocHtml(mod);
    tocOpen(ov, false);
  }

  /* ---- පටුන (☰): කොටස් (group) සහ එක් එක් මාතෘකාව පහළට දිගහැරෙන ලැයිස්තුවක් ලෙස.
         පවතින තිරස් chip තීරුව එලෙසම ඇත. ---- */
  function itemLabel(it) {
    var si = lang() === 'si';
    return si ? (it.short || (it.name && it.name.si) || '') : XP(it.shortEn || (it.name && it.name.en) || it.short || '');
  }
  function tocHtml(mod) {
    var h = '', multi = mod.groups && mod.groups.length > 1;
    var link = function (cls, a, txt) { return '<button type="button" role="menuitem" class="' + cls + '" data-go="' + esc(a) + '" data-k="' + esc(a) + '">' + esc(txt) + '</button>'; };
    var items = (mod.items || []).filter(function (it) { return !it.pm && !it.hidden && itemLabel(it); });
    if (multi) {
      mod.groups.forEach(function (g) {
        if (g.cat) h += '<div class="ch-toc-cat">' + esc(L(g.cat)) + '</div>';
        h += link('ch-toc-g', 'g-' + g.id, LP(g.short || g.label));
        items.forEach(function (it) { if (it.group === g.id) h += link('ch-toc-i', it.id, itemLabel(it)); });
      });
    } else {
      items.forEach(function (it) { h += link('ch-toc-g', it.id, itemLabel(it)); });
    }
    return h;
  }
  function tocOpen(ov, open) {
    var b = ov.querySelector('.ch-tocb'), t = ov.querySelector('.ch-toc');
    if (!b || !t) return;
    if (open == null) open = !t.classList.contains('on');
    t.classList.toggle('on', open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) return;
    /* දැනට කියවන ස්ථානය ලැයිස්තුවේ සලකුණු කර එය පෙනෙන සේ */
    var act = ov.querySelector('.ch-subnav-in .ch-chip.active'), k = act && act.getAttribute('data-k');
    t.querySelectorAll('button.on').forEach(function (x) { x.classList.remove('on'); });
    var cur = k && t.querySelector('button[data-k="' + k + '"]');
    if (cur) { cur.classList.add('on'); t.scrollTop = cur.offsetTop - t.clientHeight / 3; }
  }

  function stickyOffsets(ov) {
    var tabs = ov.querySelector('.ch-tabs'), sub = ov.querySelector('.ch-subnav');
    sub.style.top = tabs.offsetHeight + 'px';
    return tabs.offsetHeight + sub.offsetHeight + 10;
  }

  function scrollToAnchor(ov, a) {
    var sel = '[data-a="' + a + '"]';
    while (pending && !ov.querySelector(sel)) appendChunk(CHUNK_BYTES);   /* තවම නොපෙන්වූ කාඩ්පතකට පැනීමේදී, එතෙක් පමණක් එකතු කරයි */
    var el = ov.querySelector(sel);
    if (!el) return;
    var off = stickyOffsets(ov);
    function want() { return el.getBoundingClientRect().top - ov.getBoundingClientRect().top + ov.scrollTop - off; }
    var top = want();
    /* ආසන්න නම් සුමට ලෙස; දුර නම් (තිරයෙන් පිටත කාඩ්පත්වල උස ඇස්තමේන්තු පමණක් නිසා) කෙලින්ම පැන, උස නිවැරදි වූ පසු නැවත ගළපයි */
    if (Math.abs(top - ov.scrollTop) < ov.clientHeight * 1.5) return ov.scrollTo({ top: top, behavior: AS.on ? 'auto' : 'smooth' });   /* ස්වයං අනුචලනය අතරතුර ක්ෂණිකව */
    ov.scrollTop = top;
    var n = 0;
    (function fix() {
      requestAnimationFrame(function () {
        var t = want();
        if (Math.abs(t - ov.scrollTop) > 2) ov.scrollTop = t;
        if (++n < 4) fix();
      });
    })();
  }

  function setupSpy(ov) {
    if (spy) { spy.disconnect(); spy = null; }
    if (!('IntersectionObserver' in window)) return;
    var off = stickyOffsets(ov);
    var nav = ov.querySelector('.ch-subnav-in');
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var k = en.target.getAttribute('data-k');
        var chip = nav.querySelector('.ch-chip[data-k="' + k + '"]');
        if (!chip || chip.classList.contains('active')) return;
        var prev = nav.querySelector('.ch-chip.active'); if (prev) prev.classList.remove('active');
        chip.classList.add('active');
        nav.scrollTo({ left: chip.offsetLeft - nav.clientWidth / 2 + chip.offsetWidth / 2, behavior: 'smooth' });
      });
    }, { root: ov, threshold: 0, rootMargin: '-' + off + 'px 0px -60% 0px' });
    observeNew(ov.querySelector('.ch-main'));
  }

  /* ---- progressive rendering: පළමු තිර කිහිපය එකවර, ඉතිරිය idle වේලාවල කොටස් වශයෙන් ----
     (කලින්: කාඩ්පත් 100+ ක සියලු පාළි/සිංහල පෙළ එකවර layout කළ නිසා tab මාරුවේදී main thread එක තත්පරයක් පමණ අවහිර විය) */
  var FIRST_BYTES = 14000, CHUNK_BYTES = 9000;
  var renderTok = 0, pending = null, prefetched = false;
  var idle = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 150 }); } : function (f) { setTimeout(f, 40); };

  function observeNew(main) {
    if (!spy || !main) return;
    main.querySelectorAll('.ch-card:not([data-spy])').forEach(function (c) { c.setAttribute('data-spy', '1'); spy.observe(c); });
  }
  function appendChunk(budget) {          /* true = සියල්ල එක් කර අවසන් */
    var p = pending; if (!p) return true;
    var h = '', n = 0;
    while (p.i < p.rows.length && n < budget) { var s = rowHtml(p.mod, p.rows[p.i++]); h += s; n += s.length; }
    var done = p.i >= p.rows.length;
    if (done) { h += p.tail; pending = null; }
    if (h) p.main.insertAdjacentHTML('beforeend', h);
    observeNew(p.main);
    return done;
  }
  function pump(tok) {
    idle(function () {
      if (tok !== renderTok) return;
      if (!pending || appendChunk(CHUNK_BYTES)) prefetchTabs(); else pump(tok);
    });
  }
  /* වෙනත් tab වල දත්ත ගොනු (300–450KB) පසුබිමේ, එකිනෙක, idle වේලාවල load කරයි → tab මාරුව ක්ෂණික */
  function prefetchTabs() {
    if (prefetched) return; prefetched = true;
    var c = navigator.connection;
    if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return;
    var q = TABS.filter(function (t) { return !MODS[t.id]; });
    (function next() {
      var t = q.shift(); if (!t) return;
      setTimeout(function () { idle(function () { loadModule(t).then(next, next); }); }, 700);
    })();
  }

  /* --- පාවෙන "තේරුම" බොත්තම (පිරිත්) -------------------------------------
     ඔබන විට සියලු පාළි ඡේද යටින් තේරුම පෙන්වයි / සඟවයි; කියවමින් සිටි ඡේදය තිරයේ එම ස්ථානයේම රඳවයි. */
  var MEAN_KEY = 'chMeanOn';
  function modHasMean(mod) {
    if (!mod || !mod.meaningInline) return false;
    if (mod.hasMean) return true;                 /* ප්‍රාතිමෝක්ෂය: තේරුම දත්ත තුළම */
    var si = lang() === 'si';
    if (meanSrc(mod)) return true;
    /* සිංහල තේරුම් ගොනුවක් පමණක් ඇති මොඩියුල (පිරිත්): අනෙක් භාෂාවල තේරුම් එක් කරන තුරු බොත්තම නොපෙන්වයි
       (අයිතම කිහිපයකට පමණක් ඉංග්‍රීසි තිබීම නිසා බොත්තම එබූ විට කිසිවක් නොපෙනීම වළක්වයි) */
    if (!si && mod.meaningSrc) return false;
    return (mod.items || []).some(function (it) { return si ? !!it.sinhala : !!(it.english || it.hindi); });
  }
  /* භාෂාවට අදාළ තේරුම් ගොනුව: si → mod.meaningSrc (උදා: pirith-meaning.js),
     අනෙක් භාෂා → mod.meaningLangs[l] (උදා: vandana-meaning-hi.js) */
  function meanSrc(mod) {
    var l = lang();
    var ml = mod && mod.meaningLangs;
    /* අනෙක් භාෂාවකට ගොනුවක් නැත්නම් ඉංග්‍රීසි තේරුම් ගොනුව (ඇත්නම්) */
    return mod ? (l === 'si' ? mod.meaningSrc : (ml && (ml[l] || ml.en))) || '' : '';
  }
  function needMean(mod) { return !!(mod && meanSrc(mod) && !mod['__mean_' + lang()]); }
  /* තේරුම් ගොනුව අවශ්‍ය වූ විට පමණක් එක් වරක් load කර අයිතමවලට එක් කරයි
     (si → it.sinhala; අනෙක් භාෂා → it.m_<l>) */
  var MLOAD = {}, MSCR = {};
  function fetchMeanScript(src) {
    if (MSCR[src]) return MSCR[src];
    var p = MSCR[src] = new Promise(function (resolve, reject) {
      var sc = document.createElement('script');
      sc.src = src;
      sc.onload = resolve;
      sc.onerror = function () { delete MSCR[src]; sc.remove(); reject(new Error('load')); };
      document.head.appendChild(sc);
    });
    return p;
  }
  /* tab එක විවෘත වී ටික වේලාවකින්, නිදහස් අවස්ථාවක තේරුම් ගොනුව කලින්ම බාගනී — බොත්තම එබූ විට ප්‍රමාදයක් නැත */
  function prefetchMean(mod) {
    if (!needMean(mod)) return;
    var src = meanSrc(mod);
    setTimeout(function () { idle(function () { if (MODS[cur] === mod) fetchMeanScript(src).catch(function () {}); }); }, 2500);
  }
  function loadMeaning(mod) {
    var l = lang(), src = meanSrc(mod), key = mod && (mod.id + ':' + l);
    if (!src || mod['__mean_' + l]) return Promise.resolve(false);
    if (MLOAD[key]) return MLOAD[key];
    var p = new Promise(function (resolve, reject) {
      function have() { var m = window.ChantingMeanings && window.ChantingMeanings[mod.id]; return m && (m[l] || (l !== 'si' && m.en)); }
      function apply() {
        var d = have();
        if (!d) return reject(new Error('empty'));
        var f = l === 'si' ? 'sinhala' : 'm_' + l;
        (mod.items || []).forEach(function (it) {
          var t = d[it.id] || (it.__ref && d[it.__ref]);
          if (t) it[f] = t;
        });
        mod['__mean_' + l] = 1; resolve(true);
      }
      if (have()) return apply();
      fetchMeanScript(src).then(apply, reject);
    });
    MLOAD[key] = p;
    p.catch(function () { delete MLOAD[key]; });
    return p;
  }
  /* දැනට පෙන්වන කාඩ්පත් නැවත සාදයි (තේරුම load වූ පසු) */
  function refreshCards(root, mod) {
    if (!root) return;
    var by = {};
    (mod.items || []).forEach(function (it) { by[it.id] = it; });
    root.querySelectorAll('article.ch-card[data-a]').forEach(function (c) {
      var it = by[c.getAttribute('data-a')];
      if (!it || it.pm) return;
      var t = document.createElement('div'); t.innerHTML = itemHtml(mod, it);
      var n = t.firstElementChild; if (!n) return;
      /* content-visibility: තිරයෙන් පිටත නව කාඩ්පතට පැරණි උසම ඇස්තමේන්තුවක් ලෙස දෙයි — නැත්නම් ඉහළ කාඩ්පත් හැකිළී කියවන ස්ථානය පනී */
      var h = c.offsetHeight; if (h) n.style.containIntrinsicSize = 'auto ' + h + 'px';
      c.parentNode.replaceChild(n, c);
    });
    if (root.classList && root.classList.contains('ch-main')) observeNew(root);
  }
  /* තිරයේ ඉහළින්ම පෙනෙන පාළි ඡේදය — කාඩ්පත් id + ඡේද අංකය ලෙස (කාඩ්පත නැවත සෑදුවත් සොයාගත හැක) */
  var PSEL = '.ch-pali > p:not(.ch-im), .pm-pali > p';   /* පාළි ඡේද පමණි (තේරුම් නොවේ) */
  function readAnchor(ov) {
    var top = ov.querySelector('.ch-subnav').getBoundingClientRect().bottom;
    /* පළමුව කාඩ්පත සොයයි (තිරයෙන් පිටත කාඩ්පත්වල ඇතුළත layout බලෙන් නොකරවීමට — content-visibility), ඉන්පසු එහි ඡේදය */
    var cards = ov.querySelectorAll('.ch-main .ch-card[data-a]');
    for (var c = 0; c < cards.length; c++) {
      if (cards[c].getBoundingClientRect().bottom <= top + 4) continue;
      var ps = cards[c].querySelectorAll(PSEL);
      for (var i = 0; i < ps.length; i++) {
        var r = ps[i].getBoundingClientRect();
        if (r.bottom > top + 4) return { id: cards[c].getAttribute('data-a'), n: i, y: r.top };
      }
    }
    return null;
  }
  function keepAnchor(ov, a) {
    if (!a) return;
    var card = ov.querySelector('.ch-main .ch-card[data-a="' + a.id + '"]');
    var p = card && card.querySelectorAll(PSEL)[a.n];
    if (p) ov.scrollTop += p.getBoundingClientRect().top - a.y;
  }
  /* පාවෙන "තේරුම" බොත්තම: සියලු පාළි ඡේද යටින් තේරුම පෙන්වයි / සඟවයි; කියවමින් සිටි ඡේදය එම ස්ථානයේම රඳවයි */
  function setMean(ov, on) {
    var b = ov.querySelector('.ch-mfab'), mod = MODS[cur];
    try { localStorage.setItem(MEAN_KEY, on ? '1' : '0'); } catch (e) {}
    if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false');
    var a = readAnchor(ov);
    function flip() {
      ov.classList.toggle('ch-mon', on);
      keepAnchor(ov, a);
    }
    if (on && mod && needMean(mod)) {
      if (b) b.classList.add('busy');
      loadMeaning(mod).then(function () {
        if (b) b.classList.remove('busy');
        if (MODS[cur] !== mod) { ov.classList.toggle('ch-mon', on); return; }
        refreshCards(ov.querySelector('.ch-main'), mod);
        flip();
      }, function () { if (b) b.classList.remove('busy'); flip(); });
    } else flip();
  }

  function showTab(ov, id, keepScroll) {
    renderTok++; pending = null;
    ov.classList.remove('ch-hasm');
    var tab = tabById(id); cur = tab.id;
    try { localStorage.setItem(STORE_KEY, cur); } catch (e) {}
    ov.querySelectorAll('.ch-tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-t') === cur); });
    var main = ov.querySelector('.ch-main');
    var activeTabBtn = ov.querySelector('.ch-tab.active');
    var tin = ov.querySelector('.ch-tabs-in');
    if (activeTabBtn) tin.scrollTo({ left: activeTabBtn.offsetLeft - 20, behavior: 'smooth' });
    ov.querySelector('.ch-subnav-in').innerHTML = '';
    ov.querySelector('.ch-toc').innerHTML = ''; tocOpen(ov, false);
    main.innerHTML = '<div class="ch-load"><b>🪔</b>' + T('පූරණය වෙමින්...', 'Loading...') + '</div>';
    loadModule(tab).then(function (mod) {
      if (cur !== tab.id) return;
      var tok = ++renderTok, parts = renderParts(mod);
      pending = { mod: mod, rows: parts.rows, tail: parts.tail, i: 0, main: main };
      if (spy) { spy.disconnect(); spy = null; }   /* පරණ tab එකේ observer එක; setupSpy නව එකක් සාදයි */
      main.innerHTML = parts.head;
      var all = appendChunk(FIRST_BYTES);
      buildNav(ov, mod);
      ov.classList.toggle('ch-hasm', modHasMean(mod));
      prefetchMean(mod);
      if (ov.classList.contains('ch-mon') && needMean(mod)) {
        loadMeaning(mod).then(function () { if (cur === tab.id) { var an = readAnchor(ov); refreshCards(main, mod); keepAnchor(ov, an); } }, function () {});
      }
      if (!keepScroll) ov.scrollTop = Math.min(ov.scrollTop, ov.querySelector('.ch-hero').offsetHeight);
      setupSpy(ov);
      if (all) prefetchTabs(); else pump(tok);
    }).catch(function () {
      if (cur !== tab.id) return;
      main.innerHTML = '<div class="ch-load"><b>⚠️</b>' + T('බලාපොරොත්තු වන්න', 'coming soon.') +
        '<br><button class="ch-retry" type="button">' + T('🪷', '🪷') + '</button></div>';
      main.querySelector('.ch-retry').addEventListener('click', function () { showTab(ov, tab.id, true); });
    });
  }

  function build(startTab) {
    var ov = document.getElementById('chOverlay');
    if (!ov) { ov = document.createElement('div'); ov.id = 'chOverlay'; document.body.appendChild(ov); }
    ov.setAttribute('lang', lang());
    ov.innerHTML = shell();
    ov.querySelector('.ch-close').addEventListener('click', closeChanting);
    ov.querySelectorAll('.ch-tab').forEach(function (b) {
      b.addEventListener('click', function () { asStop(); showTab(ov, b.getAttribute('data-t')); });
    });
    ov.querySelector('.ch-tocb').addEventListener('click', function (e) { e.stopPropagation(); tocOpen(ov); });
    ov.querySelector('.ch-toc').addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]'); if (!b) return;
      tocOpen(ov, false); scrollToAnchor(ov, b.getAttribute('data-go'));
    });
    ov.addEventListener('click', function (e) {     // පටුනෙන් පිටත ඔබූ විට වැසේ
      if (!e.target.closest('.ch-toc') && !e.target.closest('.ch-tocb')) tocOpen(ov, false);
    });
    ov.querySelector('.ch-subnav-in').addEventListener('click', function (e) {
      var c = e.target.closest('.ch-chip'); if (c) scrollToAnchor(ov, c.getAttribute('data-go'));
    });
    ov.querySelector('.ch-main').addEventListener('click', function (e) {
      var l = e.target.closest('.ch-lk'); if (l) openPeek(ov, l.getAttribute('data-lk'));
    });
    var mOn = false; try { mOn = localStorage.getItem(MEAN_KEY) === '1'; } catch (e) {}
    ov.classList.toggle('ch-mon', mOn);
    ov.querySelector('.ch-mfab').setAttribute('aria-pressed', mOn ? 'true' : 'false');
    ov.querySelector('.ch-mfab').addEventListener('click', function () { setMean(ov, !ov.classList.contains('ch-mon')); });
    attachChPinch(ov);
    asSetup(ov);
    var saved = null; try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
    ov.scrollTop = 0;
    showTab(ov, startTab || saved || TABS[0].id, true);
    return ov;
  }

  function onKey(e) {
    if (e.key !== 'Escape') {
      /* ස්වයං අනුචලනය: Space = ආරම්භ / නැවතීම, + / − = වේගය */
      var tg = e.target && e.target.tagName;
      if (peekOpen() || tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || tg === 'BUTTON' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); if (AS.on) asStop(); else asStart(); }
      else if (AS.on && (e.key === '+' || e.key === '=')) { e.preventDefault(); asSetV(AS.v + 1); }
      else if (AS.on && (e.key === '-' || e.key === '_')) { e.preventDefault(); asSetV(AS.v - 1); }
      return;
    }
    var ov = document.getElementById('chOverlay'), t = ov && ov.querySelector('.ch-toc.on');
    if (peekOpen()) closePeekUser(); else if (t) tocOpen(ov, false); else if (AS.open) asPanel(false); else closeChanting();
  }
  function onPop() {
    if (peekPushed) { peekPushed = false; closePeek(); return; }   /* Back: පළමුව සූත්‍ර පුවරුව පමණක් වසයි */
    if (pushed) { pushed = false; hide(); }
  }
  function hide() {
    asStop();
    var ov = document.getElementById('chOverlay'); if (ov) ov.style.display = 'none';
    closePeek();
    document.body.classList.remove('ch-open'); renderTok++; pending = null;
    if (window.V3D) { try { V3D.chanting(false); } catch (e) {} }
    if (spy) { spy.disconnect(); spy = null; }
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKey);
  }

  window.openChanting = function (tabId) {
    var dd = document.getElementById('myDropdown'); if (dd) dd.style.display = 'none';
    injectStyle();
    var ov = build(typeof tabId === 'string' ? tabId : null);
    ov.style.display = 'block';
    document.body.classList.add('ch-open');
    if (window.V3D) { try { V3D.chanting(true, ov); } catch (e) {} }
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    if (!pushed) { try { history.pushState({ ch: 1 }, ''); pushed = true; } catch (e) { pushed = false; } }
    setTimeout(function () { stickyOffsets(ov); }, 0);
  };
  window.closeChanting = function () { if (pushed) history.back(); else hide(); };
  window.addEventListener('popstate', onPop);
})();
