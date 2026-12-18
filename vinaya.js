/* =====================================================================
   vinaya.js — "විනය සටහන්" පිටුව (අරුණ පිටුවේ ඉහළ ඇති බොත්තමෙන් විවෘත වේ)
   ---------------------------------------------------------------------
   1. සත්තාහකාලික බෙහෙත්  2. වස් ගණන / ජ්‍යෙෂ්ඨත්වය  3. පරිවාස / මානත්ත  4. සත්තාහකරණීය
   • අරුණ   : script.js → dawnRule() (ශ්‍රී ලංකා: ඉර උදාවට විනාඩි 30 කට පෙර · මියන්මාර් 40 · තායි −6°)
   • ස්ථානය : යෙදුමේ සුරැකි ස්ථානය (userLat / userLng) — නැත්නම් කොළඹ
   • වස් කාලය: යෙදුමේ පෝය දත්ත (poyaList) — උපෝසථ පිටුවේ vasDates() නීතියමයි
   • භාෂා   : සිංහල / English මෙහි; हिन्दी · မြန်မာ · ไทย · 中文 · Tiếng Việt පහත VN_I18N හි
   • දත්ත (බෙහෙත්, භික්ෂූන්, පරිවාස, සත්තාහකරණීය) සුරැකෙන්නේ මෙම උපාංගයේ පමණි (localStorage: vn*)
   • පළමු වරට බොත්තම එබූ විට පමණක් load වේ (sunpage.js → loadVinaya)
   ===================================================================== */
(function () {
'use strict';
var W = window, doc = document, DAY = 864e5;
var $ = function (i) { return doc.getElementById(i); };
function L() { return typeof currentLang !== 'undefined' ? currentLang : 'si'; }
function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
function es(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

/* ---------------------------------------------------------------- පෙළ */
var TX = {
  title: ['කාල / වස් ගණනයන්', 'Time & Vassa Calculations'],
  sub: ['සත්තාහ, වස් සහ පරිවාස ගණනය — ඔබේ ස්ථානයේ අරුණ අනුව', 'Seven-day, vassa and parivāsa counts — by the dawn at your location'],
  locNot: ['ස්ථානය තෝරා නැත — කොළඹ අනුව', 'Location not set — using Colombo'],
  dawnToday: ['අද අරුණ {0}', "Today's dawn {0}"],
  tMed: ['සත්තාහ බෙහෙත්', 'Seven-day tonics'], tVas: ['වස් ගණන', 'Vassa count'], tPar: ['පරිවාස / මානත්ත', 'Parivāsa / Mānatta'], tSat: ['සත්තාහකරණීය', 'Sattāhakaraṇīya'],
  uD: ['දින', 'd'], uH: ['පැය', 'h'], uM: ['මිනි.', 'min'],
  time: ['වේලාව', 'Time'], add: ['එක් කරන්න', 'Add'], added: ['එක් කළා', 'Added'], rmQ: ['ඉවත් කරන්නද?', 'Remove?'],
  byTip: ['ත්‍රිපිටකයට අනුව', 'According to the Tipiṭaka'],
  /* --- බෙහෙත් --- */
  medH: ['සත්තාහකාලික බෙහෙත්', 'Seven-day tonics (sattāhakālika)'],
  medD: ['පිළිගෙන සත් දිනක් තබාගත හැක — 8 වන අරුණේදී නිසඟි වේ', 'May be kept for seven days after receiving — forfeited at the 8th dawn'],
  m_sappi: ['ගිතෙල්', 'Ghee'], m_nava: ['වෙඬරු (බටර්)', 'Fresh butter'], m_tela: ['තෙල්', 'Oil'], m_madhu: ['මී පැණි', 'Honey'], m_phan: ['උක් සකුරු / සීනි', 'Jaggery / sugar'],
  recv: ['පිළිගත් දිනය', 'Date received'], note: ['සටහන (විකල්ප)', 'Note (optional)'], noteP: ['උදා: දායක මහතාගෙන්, බෝතලය 1', 'e.g. from a donor, 1 bottle'],
  d1: ['1 වන අරුණ (පිළිගත් දිනය ඇරඹුණු අරුණ)', '1st dawn (the dawn that began the day of receiving)'],
  d8: ['නිසඟි වන අරුණ (8 වන අරුණ)', 'Forfeited at the 8th dawn'],
  kept: ['තබා ඇති බෙහෙත්', 'Tonics kept'], none: ['තවම කිසිවක් එක් කර නැත', 'Nothing added yet'],
  rcvd: ['පිළිගත්තේ: {0}', 'Received: {0}'], left: ['ඉතිරි: {0}', '{0} left'],
  lastB: ['{0} අරුණට පෙර', 'before the dawn of {0}'], lastK: ['අවසන් අවස්ථාව', 'Last chance'],
  forf: ['නිස්සග්ගිය වී ඇත', 'Forfeited'], forfS: ['{0} අරුණේ සිට', 'since the dawn of {0}'],
  dawnN: ['අරුණ', 'dawn'], medRm: ['මෙම බෙහෙත ලැයිස්තුවෙන් ඉවත් කරන්නද? (දුන්නා / වැළඳුවා / අවසන්)', 'Remove this tonic from the list? (given away / used up)'],
  hl: ['<b>අරුණු ගණන් ගන්නා ආකාරය:</b> පිළිගත් දිනය ඇරඹුණු, දැනටමත් පසු වූ අරුණ <b>1 වන අරුණ</b> ලෙස ගැනේ. ඉන් ඉදිරියට එන <b>අරුණු 6 ක්</b> ගතවන තුරු පමණක් බෙහෙත ළඟ තබා ගත හැක. ඉදිරියට එන <b>7 වන අරුණ — එනම් 8 වන අරුණ — උදාවන විටම</b> එය නිසඟි වේ.',
       '<b>How the dawns are counted:</b> the dawn that began the day of receiving — already past — is taken as the <b>1st dawn</b>. The tonic may be kept only while the <b>next 6 dawns</b> pass. It is forfeited <b>the moment the 7th dawn from now — that is, the 8th dawn — rises</b>.'],
  mb1: ['විනය දිනය ඇරඹෙන්නේ අරුණෙනි — එබැවින් අරුණට පෙර (උදා: පාන්දර 4 ට) පිළිගත්තද එය පෙර දිනයටම අයත් වේ.', 'The Vinaya day begins at dawn — so something received before dawn (e.g. at 4 a.m.) belongs to the previous day.'],
  mb2: ['දින හත ඇතුළත අධිෂ්ඨාන කළොත්, දුන්නොත්, නැති වුවොත්, විනාශ වුවොත්, දැවී ගියොත්, පැහැර ගත්තොත් හෝ විශ්වාසයෙන් ගත්තොත් ඇවැත් නැත.', 'There is no offence if, within the seven days, it is determined, given away, lost, destroyed, burnt, stolen or taken on trust.'],
  mb3: ['දින හත ඉක්මවූ විට, ඉක්මවූ බව දැන සිටියත් නොදැන සිටියත් නිසඟි පචිති ඇවැත් වේ.', 'Once the seven days are exceeded it is nissaggiya pācittiya, whether or not one knows they were exceeded.'],
  srcNp: ['නිස්සග්ගිය පාචිත්තිය 23 — භෙසජ්ජ සික්ඛාපදය', 'Nissaggiya Pācittiya 23 — the tonics rule'],
  srcVb: ['පදභාජනීය (සුත්තවිභඞ්ගය)', 'Word analysis (Suttavibhaṅga)'],
  /* --- වස් --- */
  vH: ['වස් ගණන සහ ජ්‍යෙෂ්ඨත්වය', 'Vassa count & seniority'], vD: ['උපසම්පදා දිනය හා වේලාව අනුව', 'By the date and time of upasampadā'],
  name: ['නම', 'Name'], nameP: ['උදා: පූජ්‍ය … හිමි', 'e.g. Ven. …'], upaD: ['උපසම්පදා දිනය', 'Upasampadā date'], needD: ['උපසම්පදා දිනය ඇතුළත් කරන්න', 'Enter the upasampadā date'],
  senH: ['ජ්‍යෙෂ්ඨත්ව පිළිවෙළ', 'Order of seniority'], senD: ['වැඩිමහල් සිට', 'Most senior first'],
  senE: ['භික්ෂූන් වහන්සේලා එක් කළ විට උපසම්පදා පිළිවෙළට මෙහි පෙළගැසේ', 'Monks you add are listed here in order of upasampadā'],
  noName: ['නම නැත', 'No name'], upa: ['උපසම්පදාව: {0}', 'Upasampadā: {0}'], vasW: ['වස්', 'vassa'],
  gN: ['නවක', 'Navaka'], gM: ['මජ්ඣිම', 'Majjhima'], gT: ['ථෙර', 'Thera'], gMT: ['මහා ථෙර', 'Mahāthera'],
  thVas: ['වස්', 'Vassa'], thGr: ['තත්ත්වය', 'Status'], dlXls: ['Excel ලෙස බාගත කරන්න', 'Download as Excel'],
  grN: ['වස් 0–4: නවක · 5–9: මජ්ඣිම · 10–19: ථෙර · 20 හා ඉහළ: මහා ථෙර', 'Vassa 0–4: Navaka · 5–9: Majjhima · 10–19: Thera · 20 and above: Mahāthera'], v5: ['වස් 5 ✓', '5 vassa ✓'], v10: ['වස් 10 ✓', '10 vassa ✓'],
  early: ['පෙරවස්', 'Early Vassa'], late: ['පසුවස්', 'Late Vassa'],
  nowIn: ['දැන් {0} කාලයයි — {1} පවාරණයෙන් වස {2} වේ', 'Now in the {0} — becomes {2} vassa at the Pavāraṇā on {1}'],
  nextV: ['ඊළඟ වස: {0} සිට ({1})', 'Next vassa: from {0} ({1})'],
  same: ['⚠ එකම දිනයේ උපසම්පදාවක් ඇත — නිවැරදි ජ්‍යෙෂ්ඨත්වයට වේලාව අවශ්‍යයි', '⚠ Same-day upasampadā — the time is needed for the correct order'],
  dlTxt: ['TXT ලෙස බාගත කරන්න', 'Download as TXT'], txtMade: ['සකස් කළේ: {0}', 'Created: {0}'], dlFail: ['ගොනුව සුරැකීමට නොහැකි විය', 'Could not save the file'],
  howH: ['ගණනය කරන ආකාරය', 'How it is counted'],
  h1: ['පෙරවස් ඇසළ පෝයට පසු දින එළඹ වප් පෝයෙන් (පවාරණයෙන්) නිම වේ; පසුවස් නිකිණි පෝයට පසු දින එළඹ ඉල් පෝයෙන් නිම වේ.', 'The Early Vassa begins the day after the Āsāḷha full moon and ends at the Assayuja full moon (Pavāraṇā); the Late Vassa begins the day after the Sāvaṇa full moon and ends at the Kattika full moon.'],
  h2: ['පෙරවස් එළඹීමට පෙර උපසම්පදාව ලැබුවේ නම් එම වසරේම පෙරවස ද, ඉන් පසු පසුවස් එළඹීමට පෙර නම් පසුවස ද, ඉන් පසු නම් ඊළඟ වසරේ සිට ද ගණන් ගැනේ.', 'If upasampadā was before the Early Vassa began, that year’s Early Vassa counts; if before the Late Vassa began, that year’s Late Vassa; otherwise counting starts the next year.'],
  h3: ['ජ්‍යෙෂ්ඨත්වය: කලින් උපසම්පදාව ලැබූ තැනැත්තා වැඩිමහල්ය; එකම දිනය නම් වේලාව අනුව.', 'Seniority: the one who received upasampadā first is senior; on the same day, by the time.'],
  h4: ['වස් 5: දක්ෂ (ව්‍යක්ත) භික්ෂුවකට නිස්සයෙන් තොරව වාසය කළ හැකි වීමට; වස් 10: දක්ෂ භික්ෂුවකට උපසම්පදා කිරීමට (උපජ්ඣාය වීමට) — අනෙකුත් සුදුසුකම්ද අවශ්‍යයි (මහාවග්ග).', '5 vassa: a competent monk may live without dependence (nissaya); 10 vassa: a competent monk may give upasampadā (be an upajjhāya) — other qualities are also required (Mahāvagga).'],
  /* --- පරිවාස / මානත්ත --- */
  pNew: ['නව ගණනයක්', 'New count'], pNewD: ['ආරම්භ කළ දිනය හා වේලාව ඇතුළත් කරන්න', 'Enter the date and time it began'],
  mPari: ['පරිවාසය', 'Parivāsa'], mMana: ['මානත්තය', 'Mānatta'], mPM: ['පරිවාස + මානත්ත', 'Parivāsa + Mānatta'],
  conc: ['වසන් කළ (පටිච්ඡන්න) දින ගණන', 'Days concealed'], startD: ['ආරම්භ දිනය', 'Start date'], go: ['ගණනය අරඹන්න', 'Start counting'],
  began: ['ආරම්භය: {0}', 'Began: {0}'], nights: ['රාත්‍රී', 'nights'], done: ['සම්පූර්ණයි', 'Completed'], finAt: ['සම්පූර්ණ වන අරුණ', 'Completes at the dawn of'],
  pvEnd: ['පරිවාසය නිම වන අරුණ: {0} — ඉන්පසු මානත්තය රාත්‍රී 6', 'Parivāsa ends at the dawn of {0} — then Mānatta, 6 nights'],
  rest: ['මානත්තය මුල සිට නැවත ඇරඹූ වාර: {0}', 'Mānatta restarted from the beginning: {0} time(s)'],
  lgC: ['ගණන් වූ රාත්‍රිය', 'Counted night'], lgF: ['ඉදිරි රාත්‍රිය', 'Coming night'], lgX: ['කැඩුණු / සමාදන් නොවූ', 'Broken / not undertaken'], lgM: ['මානත්ත රාත්‍රී', 'Mānatta nights'],
  markH: ['කැඩුණු දිනයක් සලකුණු කරන්න', 'Mark a broken day'],
  markD: ['යම් දිනයක පරිවාසය කැඩුණේ නම් හෝ එදින සමාදන් වීමට නොහැකි වූයේ නම්, එම දිනය තෝරා සලකුණු කරන්න (නැතහොත් පහත දින මත තට්ටු කරන්න). එම රාත්‍රිය ගණනට නොගැනෙන අතර අවසන් දිනය ඒ අනුව ඉදිරියට යයි. මානත්තයේදී එක් රාත්‍රියක් හෝ කැඩුණහොත් මුල සිට රාත්‍රී 6 ම නැවත පිරිය යුතුය.',
          'If the parivāsa was broken on a day, or could not be undertaken that day, pick that date and mark it (or tap the day below). That night is not counted and the end moves forward accordingly. In Mānatta, if even one night is broken, all 6 nights must be fulfilled again from the beginning.'],
  markDate: ['කැඩුණු දිනය (එම රාත්‍රිය අවසන් වන අරුණේ දිනය)', 'Broken day (date of the dawn ending that night)'], mark: ['සලකුණු කරන්න', 'Mark'], marked: ['සලකුණු කළා', 'Marked'],
  abb: ['අබ්භාන කර්මය', 'Abbhāna'], abbD: ['භික්ෂූන් 20 කට නොඅඩු (වීසතිගණ) සංඝයා විසින්', 'by a Saṅgha of no fewer than 20 monks'],
  resetQ: ['මෙම ගණනය මකා නව එකක් අරඹන්නද?', 'Delete this count and start a new one?'],
  r1: ['සංඝාදිසෙස ඇවතක් යම් දින ගණනක් වසන් කළේ නම්, එපමණ රාත්‍රී පරිවාසය වාසය කළ යුතුය.', 'If a saṅghādisesa offence was concealed for a number of days, parivāsa must be lived for that many nights.'],
  r2: ['පරිවාසයේ රත්තිච්ඡෙද 3: සහවාසය, විප්පවාසය, අනාරොචනාව — එවැනි රාත්‍රී ගණනට නොගැනේ.', 'The three breaks of parivāsa: living under the same roof, living apart, not announcing — such nights are not counted.'],
  r3: ['මානත්තය රාත්‍රී 6 කි (ඡාරත්තං). එක් රාත්‍රියක් හෝ කැඩුණහොත් මුල සිට නැවත පිරිය යුතුය.', 'Mānatta is 6 nights (chārattaṃ). If even one night is broken it must be fulfilled again from the beginning.'],
  r4: ['මානත්තය නිම වූ පසු භික්ෂූන් 20 කට නොඅඩු සංඝයා විසින් අබ්භානය කළ යුතුය.', 'When Mānatta is complete, abbhāna is to be done by a Saṅgha of no fewer than 20 monks.'],
  srcCv: ['විනය පිටකය, චූළවග්ග — කම්මක්ඛන්ධකය, පාරිවාසිකක්ඛන්ධකය, සමුච්චයක්ඛන්ධකය', 'Vinaya, Cūḷavagga — Kamma-, Pārivāsika- and Samuccaya-khandhaka'],
  /* --- සත්තාහකරණීය --- */
  sH: ['සත්තාහකරණීය', 'Sattāhakaraṇīya'], sD: ['වස් කාලයේ සත් දිනකට වැඩම කිරීම', 'Leaving for up to seven days during the Vassa'],
  before: ['වස් එළැඹීමට තව {0}', 'The Vassa begins in {0}'], beginsOn: ['{0} වස් සමාදන් වීම', 'Entering the Vassa on {0}'],
  ended: ['දැන් වස් කාලය අවසන් වී ඇත', 'The Vassa has now ended'], endedOn: ['{0} පවාරණයෙන්', 'with the Pavāraṇā on {0}'], nextOn: ['ඊළඟ වස් සමාදන් වීම: {0}', 'Next Vassa begins: {0}'],
  inV: ['{0} කාලයයි — {1} පවාරණය දක්වා', 'In the {0} — until the Pavāraṇā on {1}'], dEnd: ['වස් නිම වීමට දින {0}', '{0} days until the Vassa ends'],
  noData: ['මෙම වසරේ වස් දින ලබාගත නොහැකි විය', 'The Vassa dates for this year are not available'],
  start: ['පිටත් වීම අරඹන්න', 'Start — leaving now'], earlier: ['කලින් පිටත් වූ වේලාවක් ඇතුළත් කරන්න', 'Enter an earlier departure time'], set: ['සකසන්න', 'Set'],
  leftAt: ['පිටත් වූයේ: {0}', 'Left: {0}'], dlK: ['ආපසු පැමිණිය යුතු අවසන් මොහොත', 'Latest time to be back'], befT: ['{0} ට පෙර', 'before {0}'],
  remain: ['ඉතිරි: {0}', '{0} left'], over: ['කල් ඉක්මවා ඇත', 'Time exceeded'], gone: ['ගතවූ කාලය: {0}', 'Elapsed: {0}'],
  d7n: ['7 වන අරුණ උදාවන්නේ වස් වසන ආවාසයේ සීමාව තුළ සිටියදී විය යුතුය', 'The 7th dawn must rise while you are within the vassa residence'],
  tlDep: ['පිටත් වීම', 'Departure'], tlAway: ['{0} වන අරුණ — පිටත විය හැක', 'Dawn {0} — may be away'], tl7: ['7 වන අරුණ — වස් වසන ආවාසයේ සිට පිළිගත යුතුය', 'Dawn 7 — must be greeted at the vassa residence'],
  back: ['ආපසු පැමිණියා', 'Returned'], backQ: ['ආපසු පැමිණි බව සටහන් කර මෙම ගණනය අවසන් කරන්නද?', 'Mark as returned and end this count?'],
  lt7: ['වස් නිම වීමට දින 7 කට අඩු කාලයක් ඉතිරිව ඇති විට, නැවත දින හතක් තුළ පැමිණෙන්නේ ය යන අධිෂ්ඨානයෙන් පිටත්ව ගියහොත්, ආපසු නොපැමිණියද වස් කැඩීමක් නොවේ.', 'When fewer than 7 days of the Vassa remain, if one leaves with the resolve to return within seven days, the Vassa is not broken even if one does not return.'],
  s1: ['සත් දිනකින් ආපසු පැමිණිය යුතුය. අට්ඨකථාවට අනුව පිටතදී අරුණු 6 ක් ගත කළ හැකි අතර, 7 වන අරුණ වස් වසන ආවාසයේදීම පිළිගත යුතුය.', 'One must return within seven days. According to the Commentary one may spend 6 dawns away; the 7th dawn must be greeted at the vassa residence.'],
  s2: ['සාමාන්‍යයෙන් යැවීමක් (ආරාධනයක්) ලැබුණු විට පමණක් යා යුතුය (පහිතෙ); අදාළ පුද්ගලයන් සහ හේතු මහාවග්ගයේ දැක්වේ.', 'As a rule one goes only when sent for (pahite); the persons and reasons are given in the Mahāvagga.'],
  srcMv: ['විනය පිටකය, මහාවග්ග — වස්සූපනායිකක්ඛන්ධකය', 'Vinaya, Mahāvagga — Vassūpanāyika-khandhaka']
};

/* ------------- අනෙක් භාෂා (යතුර = ඉහත TX යතුර). නැති පෙළ ඉංග්‍රීසියෙන් පෙනේ ------------- */
var VN_I18N = {
hi: {
  title: "काल / वस्स गणनाएँ", gMT: "महाथेर", thVas: "वस्स", thGr: "स्थिति", dlXls: "Excel के रूप में डाउनलोड करें", grN: "वस्स 0–4: नवक · 5–9: मज्झिम · 10–19: थेर · 20 और अधिक: महाथेर",
  sub: 'सत्ताह, वस्स और परिवास की गणना — आपके स्थान के अरुणोदय के अनुसार', locNot: 'स्थान चुना नहीं गया — कोलंबो के अनुसार', dawnToday: 'आज अरुणोदय {0}',
  tMed: 'सात-दिवसीय औषध', tVas: 'वस्स गणना', tPar: 'परिवास / मानत्त', tSat: 'सत्ताहकरणीय', uD: 'दिन', uH: 'घं.', uM: 'मि.',
  time: 'समय', add: 'जोड़ें', added: 'जोड़ा गया', rmQ: 'हटाएँ?', byTip: 'त्रिपिटक के अनुसार',
  medH: 'सत्ताहकालिक औषध', medD: 'ग्रहण के बाद सात दिन रखी जा सकती है — आठवें अरुण पर निस्सग्गिय', m_sappi: 'घी', m_nava: 'मक्खन', m_tela: 'तेल', m_madhu: 'शहद', m_phan: 'गुड़ / चीनी',
  recv: 'ग्रहण की तिथि', note: 'टिप्पणी (वैकल्पिक)', noteP: 'उदा: दायक से, 1 बोतल', d1: 'पहला अरुण (ग्रहण के दिन को आरंभ करने वाला अरुण)', d8: 'निस्सग्गिय होने का अरुण (आठवाँ)',
  kept: 'रखी गई औषधियाँ', none: 'अभी कुछ नहीं जोड़ा गया', rcvd: 'ग्रहण: {0}', left: 'शेष: {0}', lastB: '{0} के अरुण से पहले', lastK: 'अंतिम अवसर', forf: 'निस्सग्गिय हो चुका', forfS: '{0} के अरुण से', dawnN: 'अरुण',
  medRm: 'इस औषध को सूची से हटाएँ? (दे दी / उपयोग कर ली)',
  hl: '<b>अरुण गिनने की विधि:</b> ग्रहण के दिन को आरंभ करने वाला, पहले ही बीत चुका अरुण <b>पहला अरुण</b> माना जाता है। उसके बाद आने वाले <b>छह अरुण</b> बीतने तक ही औषध पास रखी जा सकती है। आगे आने वाला <b>सातवाँ अरुण — अर्थात आठवाँ अरुण — उदय होते ही</b> वह निस्सग्गिय हो जाती है।',
  mb1: 'विनय का दिन अरुण से आरंभ होता है — इसलिए अरुण से पहले (जैसे प्रातः 4 बजे) ग्रहण की गई वस्तु पिछले दिन की मानी जाती है।', mb2: 'सात दिनों के भीतर अधिष्ठान करने, दे देने, खो जाने, नष्ट होने, जल जाने, चोरी होने या विश्वास से लिए जाने पर आपत्ति नहीं।', mb3: 'सात दिन बीत जाने पर, जानते हुए हो या न जानते हुए, निस्सग्गिय पाचित्तिय होता है।',
  srcNp: 'निस्सग्गिय पाचित्तिय 23 — भेसज्ज सिक्खापद', srcVb: 'पदभाजनीय (सुत्तविभङ्ग)',
  vH: 'वस्स गणना और ज्येष्ठता', vD: 'उपसम्पदा की तिथि और समय के अनुसार', name: 'नाम', nameP: 'उदा: पूज्य … भन्ते', upaD: 'उपसम्पदा तिथि', needD: 'उपसम्पदा तिथि दर्ज करें', senH: 'ज्येष्ठता क्रम', senD: 'वरिष्ठ से आरंभ',
  senE: 'जोड़े गए भिक्षु यहाँ उपसम्पदा क्रम में दिखेंगे', noName: 'नाम नहीं', upa: 'उपसम्पदा: {0}', vasW: 'वस्स', gN: 'नवक', gM: 'मज्झिम', gT: 'थेर', v5: '5 वस्स ✓', v10: '10 वस्स ✓',
  early: 'पुरिम वस्स', late: 'पच्छिम वस्स', nowIn: 'अभी {0} चल रहा है — {1} की पवारणा पर {2} वस्स होंगे', nextV: 'अगला वस्स: {0} से ({1})', same: '⚠ एक ही दिन की उपसम्पदा — सही क्रम के लिए समय आवश्यक है',
  dlTxt: 'TXT के रूप में डाउनलोड करें', txtMade: 'बनाया गया: {0}', dlFail: 'फ़ाइल सहेजी नहीं जा सकी',
  howH: 'गणना की विधि', h1: 'पुरिम वस्स आसाळ्ह पूर्णिमा के अगले दिन आरंभ होकर अस्सयुज पूर्णिमा (पवारणा) पर समाप्त होता है; पच्छिम वस्स सावण पूर्णिमा के अगले दिन आरंभ होकर कत्तिक पूर्णिमा पर समाप्त होता है।',
  h2: 'यदि उपसम्पदा पुरिम वस्स आरंभ होने से पहले हुई तो उसी वर्ष का पुरिम वस्स, पच्छिम वस्स से पहले हुई तो उसी वर्ष का पच्छिम वस्स, अन्यथा अगले वर्ष से गणना होती है।', h3: 'ज्येष्ठता: जिसकी उपसम्पदा पहले हुई वह वरिष्ठ है; एक ही दिन हो तो समय के अनुसार।',
  h4: '5 वस्स: दक्ष भिक्षु निस्सय के बिना रह सकता है; 10 वस्स: दक्ष भिक्षु उपसम्पदा दे सकता है (उपज्झाय बन सकता है) — अन्य योग्यताएँ भी आवश्यक हैं (महावग्ग)।',
  pNew: 'नई गणना', pNewD: 'आरंभ की तिथि और समय दर्ज करें', mPari: 'परिवास', mMana: 'मानत्त', mPM: 'परिवास + मानत्त', conc: 'छिपाए गए (पटिच्छन्न) दिन', startD: 'आरंभ तिथि', go: 'गणना आरंभ करें',
  began: 'आरंभ: {0}', nights: 'रातें', done: 'पूर्ण', finAt: 'पूर्ण होने का अरुण', pvEnd: 'परिवास {0} के अरुण पर समाप्त — फिर मानत्त, 6 रातें', rest: 'मानत्त शुरू से फिर आरंभ: {0} बार',
  lgC: 'गिनी गई रात', lgF: 'आने वाली रात', lgX: 'टूटी / समादान नहीं', lgM: 'मानत्त की रातें', markH: 'टूटा हुआ दिन चिह्नित करें',
  markD: 'यदि किसी दिन परिवास टूट गया हो या उस दिन समादान न हो सका हो, तो वह तिथि चुनकर चिह्नित करें (या नीचे उस दिन पर टैप करें)। वह रात नहीं गिनी जाती और अंत उसी अनुसार आगे बढ़ता है। मानत्त में एक भी रात टूटे तो पूरी 6 रातें शुरू से फिर पूरी करनी होती हैं।',
  markDate: 'टूटा दिन (उस रात को समाप्त करने वाले अरुण की तिथि)', mark: 'चिह्नित करें', marked: 'चिह्नित किया', abb: 'अब्भान कर्म', abbD: 'कम से कम 20 भिक्षुओं के संघ द्वारा', resetQ: 'यह गणना मिटाकर नई आरंभ करें?',
  r1: 'यदि संघादिसेस आपत्ति कुछ दिनों तक छिपाई गई हो, तो उतनी ही रातें परिवास करना होता है।', r2: 'परिवास के तीन रत्तिच्छेद: सहवास, विप्पवास, अनारोचना — ऐसी रातें नहीं गिनी जातीं।',
  r3: 'मानत्त 6 रातों का है (छारत्तं)। एक भी रात टूटे तो शुरू से फिर पूरा करना होता है।', r4: 'मानत्त पूर्ण होने पर कम से कम 20 भिक्षुओं के संघ द्वारा अब्भान किया जाता है।', srcCv: 'विनय पिटक, चूळवग्ग — कम्म-, पारिवासिक- और समुच्चय-खन्धक',
  sH: 'सत्ताहकरणीय', sD: 'वस्स के दौरान सात दिनों तक बाहर जाना', before: 'वस्स आरंभ होने में {0}', beginsOn: '{0} को वस्स समादान', ended: 'अब वस्स काल समाप्त हो चुका है', endedOn: '{0} की पवारणा के साथ', nextOn: 'अगला वस्स समादान: {0}',
  inV: '{0} चल रहा है — {1} की पवारणा तक', dEnd: 'वस्स समाप्त होने में {0} दिन', noData: 'इस वर्ष की वस्स तिथियाँ उपलब्ध नहीं', start: 'प्रस्थान आरंभ करें', earlier: 'पहले के प्रस्थान का समय दर्ज करें', set: 'सेट करें',
  leftAt: 'प्रस्थान: {0}', dlK: 'लौटने का अंतिम समय', befT: '{0} से पहले', remain: 'शेष: {0}', over: 'समय बीत गया', gone: 'बीता समय: {0}', d7n: 'सातवाँ अरुण वस्स-आवास की सीमा के भीतर रहते हुए उदय होना चाहिए',
  tlDep: 'प्रस्थान', tlAway: '{0}वाँ अरुण — बाहर रह सकते हैं', tl7: '7वाँ अरुण — वस्स-आवास में ही ग्रहण करना है', back: 'लौट आए', backQ: 'लौटना दर्ज करके यह गणना समाप्त करें?',
  lt7: 'जब वस्स समाप्त होने में 7 से कम दिन शेष हों, तब सात दिनों में लौटने के अधिष्ठान से प्रस्थान करने पर, न लौटने पर भी वस्स भंग नहीं होता।',
  s1: 'सात दिनों में लौटना चाहिए। अट्ठकथा के अनुसार बाहर 6 अरुण बिताए जा सकते हैं; 7वाँ अरुण वस्स-आवास में ही ग्रहण करना होता है।', s2: 'सामान्यतः बुलाए जाने पर ही जाना चाहिए (पहिते); संबंधित व्यक्ति और कारण महावग्ग में दिए गए हैं।', srcMv: 'विनय पिटक, महावग्ग — वस्सूपनायिक-खन्धक'
},
my: {
  title: "အချိန် / ဝါ တွက်ချက်မှုများ", gMT: "မဟာထေရ", thVas: "ဝါ", thGr: "အဆင့်", dlXls: "Excel အဖြစ် ဒေါင်းလုဒ်လုပ်ရန်", grN: "ဝါ ၀–၄: နဝက · ၅–၉: မဇ္ဈိမ · ၁၀–၁၉: ထေရ · ၂၀ နှင့်အထက်: မဟာထေရ",
  sub: 'သတ္တာဟ၊ ဝါ နှင့် ပရိဝါသ တွက်ချက်မှု — သင့်နေရာ၏ အရုဏ်အတိုင်း', locNot: 'နေရာ မရွေးရသေး — ကိုလံဘိုအတိုင်း', dawnToday: 'ယနေ့ အရုဏ် {0}',
  tMed: 'ခုနစ်ရက်ဆေး', tVas: 'ဝါ ရေတွက်ခြင်း', tPar: 'ပရိဝါသ / မာနတ်', tSat: 'သတ္တာဟကရဏီယ', uD: 'ရက်', uH: 'နာရီ', uM: 'မိနစ်',
  time: 'အချိန်', add: 'ထည့်ရန်', added: 'ထည့်ပြီး', rmQ: 'ဖယ်ရှားမလား?', byTip: 'တိပိဋကအရ',
  medH: 'သတ္တာဟကာလိက ဆေး', medD: 'အလှူခံပြီး ခုနစ်ရက် ထားနိုင် — ရှစ်ကြိမ်မြောက် အရုဏ်တွင် နိဿဂ္ဂိ ဖြစ်', m_sappi: 'ထောပတ်ကြည်', m_nava: 'ထောပတ်', m_tela: 'ဆီ', m_madhu: 'ပျားရည်', m_phan: 'တင်လဲ / သကြား',
  recv: 'အလှူခံသည့်ရက်', note: 'မှတ်ချက် (မဖြစ်မနေမဟုတ်)', noteP: 'ဥပမာ - ဒါယကာထံမှ ၁ ပုလင်း', d1: 'ပထမ အရုဏ် (အလှူခံသည့်နေ့ကို စတင်သော အရုဏ်)', d8: 'နိဿဂ္ဂိ ဖြစ်မည့် အရုဏ် (ရှစ်ကြိမ်မြောက်)',
  kept: 'ထားရှိသော ဆေးများ', none: 'ဘာမျှ မထည့်ရသေး', rcvd: 'အလှူခံ: {0}', left: 'ကျန်: {0}', lastB: '{0} အရုဏ်မတိုင်မီ', lastK: 'နောက်ဆုံးအခွင့်', forf: 'နိဿဂ္ဂိ ဖြစ်ပြီ', forfS: '{0} အရုဏ်မှစ၍', dawnN: 'အရုဏ်',
  medRm: 'ဤဆေးကို စာရင်းမှ ဖယ်မလား? (လှူပြီး / သုံးပြီး)',
  hl: '<b>အရုဏ် ရေတွက်ပုံ:</b> အလှူခံသည့်နေ့ကို စတင်ခဲ့ပြီး ကုန်လွန်ပြီးဖြစ်သော အရုဏ်ကို <b>ပထမ အရုဏ်</b> ဟု ယူသည်။ ထို့နောက် လာမည့် <b>အရုဏ် ၆ ကြိမ်</b> ကုန်လွန်သည်အထိသာ ဆေးကို ထားနိုင်သည်။ ရှေ့သို့ လာမည့် <b>သတ္တမ အရုဏ် — ဆိုလိုသည်မှာ အဋ္ဌမ အရုဏ် — တက်သည်နှင့်</b> နိဿဂ္ဂိ ဖြစ်သည်။',
  mb1: 'ဝိနည်းနေ့ကို အရုဏ်မှ စတင်သည် — ထို့ကြောင့် အရုဏ်မတက်မီ (ဥပမာ နံနက် ၄ နာရီ) အလှူခံသည်ကို ယခင်နေ့တွင် ပါဝင်သည်။', mb2: 'ခုနစ်ရက်အတွင်း အဓိဋ္ဌာန်လျှင်၊ လှူလျှင်၊ ပျောက်လျှင်၊ ပျက်စီးလျှင်၊ မီးလောင်လျှင်၊ ခိုးယူခံရလျှင် သို့မဟုတ် ဝိဿာသဖြင့် ယူလျှင် အာပတ်မသင့်။', mb3: 'ခုနစ်ရက် ကျော်လွန်လျှင် သိသည်ဖြစ်စေ မသိသည်ဖြစ်စေ နိဿဂ္ဂိ ပါစိတ် သင့်သည်။',
  srcNp: 'နိဿဂ္ဂိ ပါစိတ် ၂၃ — ဘေသဇ္ဇ သိက္ခာပုဒ်', srcVb: 'ပဒဘာဇနီ (သုတ္တဝိဘင်း)',
  vH: 'ဝါ ရေတွက်ခြင်း နှင့် ဝါကြီးငယ်', vD: 'ပဉ္စင်းခံသည့် ရက်နှင့် အချိန်အတိုင်း', name: 'အမည်', nameP: 'ဥပမာ - ဦး …', upaD: 'ပဉ္စင်းခံသည့်ရက်', needD: 'ပဉ္စင်းခံသည့်ရက် ထည့်ပါ', senH: 'ဝါကြီးငယ် အစီအစဉ်', senD: 'ဝါကြီးမှ စ၍',
  senE: 'ထည့်သော ရဟန်းတော်များကို ပဉ္စင်းခံ အစီအစဉ်အတိုင်း ဤနေရာတွင် ပြမည်', noName: 'အမည်မရှိ', upa: 'ပဉ္စင်းခံ: {0}', vasW: 'ဝါ', gN: 'နဝက', gM: 'မဇ္ဈိမ', gT: 'ထေရ', v5: '၅ ဝါ ✓', v10: '၁၀ ဝါ ✓',
  early: 'ပုရိမဝါ', late: 'ပစ္ဆိမဝါ', nowIn: 'ယခု {0} ကာလ — {1} ပဝါရဏာတွင် {2} ဝါ ရမည်', nextV: 'နောက်ဝါ: {0} မှ ({1})', same: '⚠ တစ်နေ့တည်း ပဉ္စင်းခံ — မှန်ကန်သော အစီအစဉ်အတွက် အချိန် လိုသည်',
  dlTxt: 'TXT အဖြစ် ဒေါင်းလုဒ်လုပ်ရန်', txtMade: 'ပြုလုပ်သည့်အချိန်: {0}', dlFail: 'ဖိုင်ကို သိမ်းမရပါ',
  howH: 'တွက်ချက်ပုံ', h1: 'ပုရိမဝါသည် ဝါဆိုလပြည့်နေ့၏ နောက်နေ့တွင် စ၍ သီတင်းကျွတ်လပြည့် (ပဝါရဏာ) တွင် ပြီးသည်; ပစ္ဆိမဝါသည် ဝါခေါင်လပြည့်၏ နောက်နေ့တွင် စ၍ တန်ဆောင်မုန်းလပြည့်တွင် ပြီးသည်။',
  h2: 'ပုရိမဝါ မဝင်မီ ပဉ္စင်းခံလျှင် ထိုနှစ်၏ ပုရိမဝါ၊ ပစ္ဆိမဝါ မဝင်မီဆိုလျှင် ထိုနှစ်၏ ပစ္ဆိမဝါ၊ မဟုတ်လျှင် နောက်နှစ်မှ စ၍ ရေတွက်သည်။', h3: 'ဝါကြီးငယ်: အရင် ပဉ္စင်းခံသူ ဝါကြီးသည်; တစ်နေ့တည်းဆိုလျှင် အချိန်အတိုင်း။',
  h4: '၅ ဝါ: လိမ္မာသော ရဟန်း နိဿယ မယူဘဲ နေနိုင်; ၁၀ ဝါ: လိမ္မာသော ရဟန်း ပဉ္စင်းပေးနိုင် (ဥပဇ္ဈာယ် ဖြစ်နိုင်) — အခြား အရည်အချင်းများလည်း လိုသည် (မဟာဝါ)။',
  pNew: 'တွက်ချက်မှု အသစ်', pNewD: 'စတင်သည့် ရက်နှင့် အချိန် ထည့်ပါ', mPari: 'ပရိဝါသ', mMana: 'မာနတ်', mPM: 'ပရိဝါသ + မာနတ်', conc: 'ဖုံးကွယ်ခဲ့သော (ပဋိစ္ဆန္န) ရက်', startD: 'စတင်ရက်', go: 'ရေတွက်ခြင်း စတင်',
  began: 'စတင်: {0}', nights: 'ည', done: 'ပြည့်စုံပြီ', finAt: 'ပြည့်စုံမည့် အရုဏ်', pvEnd: 'ပရိဝါသ {0} အရုဏ်တွင် ပြီး — ထို့နောက် မာနတ် ၆ ည', rest: 'မာနတ် အစမှ ပြန်စရသည့် အကြိမ်: {0}',
  lgC: 'ရေတွက်ပြီး ည', lgF: 'လာမည့် ည', lgX: 'ပျက် / မဆောက်တည်နိုင်', lgM: 'မာနတ် ညများ', markH: 'ပျက်သည့်နေ့ကို မှတ်သားရန်',
  markD: 'တစ်နေ့နေ့တွင် ပရိဝါသ ပျက်ခဲ့လျှင် သို့မဟုတ် ထိုနေ့ ဆောက်တည်၍ မရလျှင် ထိုရက်ကို ရွေး၍ မှတ်ပါ (သို့မဟုတ် အောက်ပါ ရက်ကို နှိပ်ပါ)။ ထိုညကို မရေတွက်ဘဲ အဆုံးရက် ရှေ့သို့ ရွေ့သည်။ မာနတ်တွင် ည တစ်ညပင် ပျက်လျှင် ၆ ညလုံးကို အစမှ ပြန်ဖြည့်ရသည်။',
  markDate: 'ပျက်သည့်နေ့ (ထိုညကို အဆုံးသတ်သော အရုဏ်၏ ရက်)', mark: 'မှတ်ရန်', marked: 'မှတ်ပြီး', abb: 'အဗ္ဘာန ကံ', abbD: 'ရဟန်း ၂၀ ထက် မနည်းသော သံဃာက', resetQ: 'ဤတွက်ချက်မှုကို ဖျက်၍ အသစ်စမလား?',
  r1: 'သံဃာဒိသေသ အာပတ်ကို ရက်အတော်ကြာ ဖုံးကွယ်ခဲ့လျှင် ထိုမျှ ညများ ပရိဝါသ ကျင့်ရသည်။', r2: 'ပရိဝါသ၏ ရတ္တိစ္ဆေဒ ၃ ပါး: သဟဝါသ၊ ဝိပ္ပဝါသ၊ အနာရောစနာ — ထိုညများ မရေတွက်။',
  r3: 'မာနတ်သည် ၆ ည (ဆာရတ္တံ) ဖြစ်သည်။ ည တစ်ညပင် ပျက်လျှင် အစမှ ပြန်ဖြည့်ရသည်။', r4: 'မာနတ် ပြည့်ပြီးနောက် ရဟန်း ၂၀ ထက်မနည်းသော သံဃာက အဗ္ဘာန ပြုရသည်။', srcCv: 'ဝိနည်းပိဋက၊ စူဠဝါ — ကမ္မ၊ ပါရိဝါသိက၊ သမုစ္စယ ခန္ဓက',
  sH: 'သတ္တာဟကရဏီယ', sD: 'ဝါတွင်း ခုနစ်ရက်အထိ ခရီးထွက်ခြင်း', before: 'ဝါဝင်ရန် {0} ကျန်', beginsOn: '{0} ဝါဆို', ended: 'ယခု ဝါကာလ ကုန်ဆုံးပြီ', endedOn: '{0} ပဝါရဏာဖြင့်', nextOn: 'နောက် ဝါဆို: {0}',
  inV: '{0} ကာလ — {1} ပဝါရဏာအထိ', dEnd: 'ဝါကျွတ်ရန် {0} ရက်', noData: 'ဤနှစ်၏ ဝါရက်များ မရရှိနိုင်', start: 'ထွက်ခွာခြင်း စတင်', earlier: 'အရင် ထွက်ခွာခဲ့သည့် အချိန် ထည့်ရန်', set: 'သတ်မှတ်',
  leftAt: 'ထွက်ခွာ: {0}', dlK: 'ပြန်ရောက်ရမည့် နောက်ဆုံးအချိန်', befT: '{0} မတိုင်မီ', remain: 'ကျန်: {0}', over: 'အချိန် ကျော်လွန်ပြီ', gone: 'ကုန်လွန်ချိန်: {0}', d7n: 'သတ္တမ အရုဏ်သည် ဝါဆိုရာ ကျောင်းနယ်အတွင်း ရှိစဉ် တက်ရမည်',
  tlDep: 'ထွက်ခွာ', tlAway: '{0} ကြိမ်မြောက် အရုဏ် — အပြင်တွင် ရှိနိုင်', tl7: '၇ ကြိမ်မြောက် အရုဏ် — ဝါဆိုရာ ကျောင်းတွင် ကြိုဆိုရမည်', back: 'ပြန်ရောက်ပြီ', backQ: 'ပြန်ရောက်ကြောင်း မှတ်၍ ဤတွက်ချက်မှုကို ပြီးဆုံးစေမလား?',
  lt7: 'ဝါကျွတ်ရန် ၇ ရက်ထက် နည်းကျန်သောအခါ ခုနစ်ရက်အတွင်း ပြန်လာမည်ဟု အဓိဋ္ဌာန်ဖြင့် ထွက်ခွာလျှင် ပြန်မလာသော်လည်း ဝါ မပျက်။',
  s1: 'ခုနစ်ရက်အတွင်း ပြန်လာရမည်။ အဋ္ဌကထာအရ အပြင်တွင် အရုဏ် ၆ ကြိမ် ကုန်လွန်နိုင်ပြီး သတ္တမ အရုဏ်ကို ဝါဆိုရာ ကျောင်းတွင်သာ ကြိုဆိုရမည်။', s2: 'ယေဘုယျအားဖြင့် ပင့်ခေါ်မှသာ (ပဟိတေ) သွားရမည်; သက်ဆိုင်သူများနှင့် အကြောင်းများကို မဟာဝါတွင် ပြထားသည်။', srcMv: 'ဝိနည်းပိဋက၊ မဟာဝါ — ဝဿူပနာယိက ခန္ဓက'
},
th: {
  title: "การนับเวลา / พรรษา", gMT: "มหาเถระ", thVas: "พรรษา", thGr: "ฐานะ", dlXls: "ดาวน์โหลดเป็น Excel", grN: "พรรษา 0–4: นวกะ · 5–9: มัชฌิมะ · 10–19: เถระ · 20 ขึ้นไป: มหาเถระ",
  sub: 'นับสัตตาหะ พรรษา และปริวาส — ตามเวลาอรุณ ณ ที่อยู่ของท่าน', locNot: 'ยังไม่ได้เลือกตำแหน่ง — ใช้โคลัมโบ', dawnToday: 'อรุณวันนี้ {0}',
  tMed: 'เภสัช 7 วัน', tVas: 'นับพรรษา', tPar: 'ปริวาส / มานัต', tSat: 'สัตตาหกรณียะ', uD: 'วัน', uH: 'ชม.', uM: 'นาที',
  time: 'เวลา', add: 'เพิ่ม', added: 'เพิ่มแล้ว', rmQ: 'ลบออก?', byTip: 'ตามพระไตรปิฎก',
  medH: 'สัตตาหกาลิก (เภสัช 5)', medD: 'รับประเคนแล้วเก็บไว้ได้ 7 วัน — เป็นนิสสัคคีย์เมื่ออรุณที่ 8', m_sappi: 'เนยใส', m_nava: 'เนยข้น', m_tela: 'น้ำมัน', m_madhu: 'น้ำผึ้ง', m_phan: 'น้ำอ้อย / น้ำตาล',
  recv: 'วันที่รับประเคน', note: 'หมายเหตุ (ไม่บังคับ)', noteP: 'เช่น จากโยม 1 ขวด', d1: 'อรุณที่ 1 (อรุณที่เริ่มวันที่รับประเคน)', d8: 'อรุณที่เป็นนิสสัคคีย์ (อรุณที่ 8)',
  kept: 'เภสัชที่เก็บไว้', none: 'ยังไม่มีรายการ', rcvd: 'รับประเคน: {0}', left: 'เหลือ {0}', lastB: 'ก่อนอรุณของ {0}', lastK: 'โอกาสสุดท้าย', forf: 'เป็นนิสสัคคีย์แล้ว', forfS: 'ตั้งแต่อรุณของ {0}', dawnN: 'อรุณ',
  medRm: 'ลบเภสัชนี้ออกจากรายการ? (สละให้แล้ว / ฉันหมดแล้ว)',
  hl: '<b>วิธีนับอรุณ:</b> อรุณที่เริ่มวันที่รับประเคนซึ่งผ่านไปแล้ว นับเป็น <b>อรุณที่ 1</b> เก็บเภสัชไว้ได้เพียงจนกว่า <b>อรุณข้างหน้า 6 ครั้ง</b> จะผ่านไป <b>เมื่ออรุณที่ 7 ข้างหน้า — คืออรุณที่ 8 — ขึ้น</b> ก็เป็นนิสสัคคีย์ทันที',
  mb1: 'วันทางพระวินัยเริ่มที่อรุณ — สิ่งที่รับประเคนก่อนอรุณ (เช่น ตี 4) จึงนับเป็นของวันก่อน', mb2: 'ภายใน 7 วัน ถ้าอธิษฐาน สละให้ หาย เสียหาย ไฟไหม้ ถูกลัก หรือถือวิสาสะไป ไม่เป็นอาบัติ', mb3: 'เมื่อเกิน 7 วัน ไม่ว่ารู้หรือไม่รู้ว่าเกิน เป็นนิสสัคคิยปาจิตตีย์',
  srcNp: 'นิสสัคคิยปาจิตตีย์ 23 — เภสัชชสิกขาบท', srcVb: 'บทภาชนีย์ (สุตตวิภังค์)',
  vH: 'นับพรรษาและลำดับอาวุโส', vD: 'ตามวันและเวลาอุปสมบท', name: 'ชื่อ', nameP: 'เช่น พระ …', upaD: 'วันอุปสมบท', needD: 'กรุณาใส่วันอุปสมบท', senH: 'ลำดับอาวุโส', senD: 'จากผู้มีพรรษามากก่อน',
  senE: 'พระที่เพิ่มจะเรียงตามลำดับการอุปสมบทที่นี่', noName: 'ไม่มีชื่อ', upa: 'อุปสมบท: {0}', vasW: 'พรรษา', gN: 'นวกะ', gM: 'มัชฌิมะ', gT: 'เถระ', v5: '5 พรรษา ✓', v10: '10 พรรษา ✓',
  early: 'ปุริมพรรษา', late: 'ปัจฉิมพรรษา', nowIn: 'ขณะนี้อยู่ใน{0} — ครบ {2} พรรษาเมื่อปวารณา {1}', nextV: 'พรรษาถัดไป: ตั้งแต่ {0} ({1})', same: '⚠ อุปสมบทวันเดียวกัน — ต้องใช้เวลาเพื่อลำดับที่ถูกต้อง',
  dlTxt: 'ดาวน์โหลดเป็น TXT', txtMade: 'สร้างเมื่อ: {0}', dlFail: 'ไม่สามารถบันทึกไฟล์ได้',
  howH: 'วิธีนับ', h1: 'ปุริมพรรษาเริ่มวันถัดจากวันเพ็ญอาสาฬหะ สิ้นสุดวันเพ็ญอัสสยุช (ปวารณา); ปัจฉิมพรรษาเริ่มวันถัดจากวันเพ็ญสาวนะ สิ้นสุดวันเพ็ญกัตติกา',
  h2: 'ถ้าอุปสมบทก่อนเข้าปุริมพรรษา นับปุริมพรรษาปีนั้น ถ้าก่อนเข้าปัจฉิมพรรษา นับปัจฉิมพรรษาปีนั้น มิฉะนั้นเริ่มนับปีถัดไป', h3: 'ลำดับอาวุโส: ผู้อุปสมบทก่อนเป็นผู้แก่กว่า ถ้าวันเดียวกันให้ดูตามเวลา',
  h4: '5 พรรษา: ภิกษุผู้ฉลาดอยู่โดยไม่ต้องถือนิสสัยได้; 10 พรรษา: ภิกษุผู้ฉลาดให้อุปสมบท (เป็นอุปัชฌาย์) ได้ — ต้องมีคุณสมบัติอื่นด้วย (มหาวรรค)',
  pNew: 'เริ่มนับใหม่', pNewD: 'ใส่วันและเวลาที่เริ่ม', mPari: 'ปริวาส', mMana: 'มานัต', mPM: 'ปริวาส + มานัต', conc: 'จำนวนวันที่ปิด (ปฏิจฉันนะ)', startD: 'วันที่เริ่ม', go: 'เริ่มนับ',
  began: 'เริ่ม: {0}', nights: 'ราตรี', done: 'ครบแล้ว', finAt: 'ครบเมื่ออรุณของ', pvEnd: 'ปริวาสครบเมื่ออรุณของ {0} — แล้วประพฤติมานัต 6 ราตรี', rest: 'มานัตเริ่มใหม่ตั้งแต่ต้น: {0} ครั้ง',
  lgC: 'ราตรีที่นับแล้ว', lgF: 'ราตรีข้างหน้า', lgX: 'ขาด / สมาทานไม่ได้', lgM: 'ราตรีมานัต', markH: 'ทำเครื่องหมายวันที่ขาด',
  markD: 'ถ้าวันใดปริวาสขาด หรือสมาทานไม่ได้ในวันนั้น ให้เลือกวันนั้นแล้วทำเครื่องหมาย (หรือแตะที่วันด้านล่าง) ราตรีนั้นไม่นับ และวันสิ้นสุดเลื่อนออกไปตามนั้น ในมานัต ถ้าขาดแม้ราตรีเดียว ต้องประพฤติใหม่ทั้ง 6 ราตรีตั้งแต่ต้น',
  markDate: 'วันที่ขาด (วันของอรุณที่สิ้นสุดราตรีนั้น)', mark: 'ทำเครื่องหมาย', marked: 'ทำเครื่องหมายแล้ว', abb: 'อัพภานกรรม', abbD: 'โดยสงฆ์ไม่น้อยกว่า 20 รูป (วีสติวรรค)', resetQ: 'ลบการนับนี้และเริ่มใหม่?',
  r1: 'ถ้าปิดอาบัติสังฆาทิเสสไว้กี่วัน ต้องอยู่ปริวาสเท่านั้นราตรี', r2: 'รัตติเฉท 3 ของปริวาส: สหวาสะ วิปปวาสะ อนาโรจนา — ราตรีเช่นนั้นไม่นับ',
  r3: 'มานัต 6 ราตรี (ฉารัตตัง) ถ้าขาดแม้ราตรีเดียวต้องประพฤติใหม่ตั้งแต่ต้น', r4: 'เมื่อประพฤติมานัตครบ สงฆ์ไม่น้อยกว่า 20 รูปพึงอัพภาน', srcCv: 'พระวินัยปิฎก จูฬวรรค — กัมมขันธกะ ปาริวาสิกขันธกะ สมุจจยขันธกะ',
  sH: 'สัตตาหกรณียะ', sD: 'ไปค้างนอกในพรรษาไม่เกิน 7 วัน', before: 'อีก {0} จะเข้าพรรษา', beginsOn: 'เข้าพรรษา {0}', ended: 'ขณะนี้ออกพรรษาแล้ว', endedOn: 'ด้วยปวารณา {0}', nextOn: 'เข้าพรรษาครั้งถัดไป: {0}',
  inV: 'อยู่ใน{0} — ถึงปวารณา {1}', dEnd: 'อีก {0} วันจะออกพรรษา', noData: 'ไม่มีข้อมูลวันพรรษาของปีนี้', start: 'เริ่มออกเดินทาง', earlier: 'ใส่เวลาที่ออกเดินทางก่อนหน้านี้', set: 'ตั้งค่า',
  leftAt: 'ออกเดินทาง: {0}', dlK: 'เวลาสุดท้ายที่ต้องกลับ', befT: 'ก่อน {0}', remain: 'เหลือ {0}', over: 'เกินเวลาแล้ว', gone: 'ผ่านไป: {0}', d7n: 'อรุณที่ 7 ต้องขึ้นขณะอยู่ภายในเขตอาวาสที่จำพรรษา',
  tlDep: 'ออกเดินทาง', tlAway: 'อรุณที่ {0} — อยู่ข้างนอกได้', tl7: 'อรุณที่ 7 — ต้องรับอรุณที่อาวาสที่จำพรรษา', back: 'กลับมาแล้ว', backQ: 'บันทึกว่ากลับแล้วและจบการนับนี้?',
  lt7: 'เมื่อเหลือไม่ถึง 7 วันจะออกพรรษา ถ้าออกไปด้วยตั้งใจว่าจะกลับภายใน 7 วัน แม้ไม่กลับก็ไม่ขาดพรรษา',
  s1: 'ต้องกลับภายใน 7 วัน ตามอรรถกถา อยู่ข้างนอกได้ 6 อรุณ อรุณที่ 7 ต้องรับที่อาวาสที่จำพรรษา', s2: 'โดยทั่วไปไปได้เมื่อมีผู้ส่งมานิมนต์ (ปหิเต) บุคคลและเหตุที่เกี่ยวข้องมีกล่าวไว้ในมหาวรรค', srcMv: 'พระวินัยปิฎก มหาวรรค — วัสสูปนายิกขันธกะ'
},
zh: {
  title: "时间 / 戒腊计算", gMT: "大长老", thVas: "戒腊", thGr: "地位", dlXls: "下载为 Excel", grN: "戒腊 0–4：新学 · 5–9：中座 · 10–19：上座 · 20 以上：大长老",
  sub: '七日、安居与别住的计算 — 依您所在地的黎明', locNot: '未设定位置 — 以科伦坡计算', dawnToday: '今日黎明 {0}',
  tMed: '七日药', tVas: '戒腊计算', tPar: '别住 / 摩那埵', tSat: '七日事', uD: '天', uH: '小时', uM: '分',
  time: '时间', add: '添加', added: '已添加', rmQ: '删除？', byTip: '依三藏',
  medH: '七日药 (sattāhakālika)', medD: '受后可存放七日 — 第八个黎明时成舍堕', m_sappi: '酥油', m_nava: '生酥（黄油）', m_tela: '油', m_madhu: '蜜', m_phan: '石蜜 / 糖',
  recv: '受取日期', note: '备注（可选）', noteP: '例：施主所供，1瓶', d1: '第一个黎明（开始受取当日的黎明）', d8: '成舍堕的黎明（第八个）',
  kept: '存放中的药', none: '尚未添加', rcvd: '受取：{0}', left: '剩余 {0}', lastB: '{0} 黎明之前', lastK: '最后期限', forf: '已成舍堕', forfS: '自 {0} 黎明起', dawnN: '黎明',
  medRm: '从清单中删除此药？（已舍出 / 已用完）',
  hl: '<b>黎明的计法：</b>开始受取当日、已经过去的黎明算作<b>第一个黎明</b>。只能在其后<b>六个黎明</b>过去之前保存此药。往后的<b>第七个黎明——即第八个黎明——一出现</b>，即成舍堕。',
  mb1: '律中的一日从黎明开始 — 所以黎明前（如凌晨4点）所受之物属于前一日。', mb2: '七日内若作决意、舍出、遗失、毁坏、烧毁、被盗或以亲厚取走，则无罪。', mb3: '超过七日，无论知或不知已超过，皆犯舍堕。',
  srcNp: '舍堕第23条 — 药学处', srcVb: '句分别（经分别）',
  vH: '戒腊与长幼次序', vD: '依受具足戒的日期与时间', name: '名字', nameP: '例：… 法师', upaD: '受具足戒日期', needD: '请输入受具足戒日期', senH: '长幼次序', senD: '由上座开始',
  senE: '添加的比丘将依受戒先后排列于此', noName: '无名', upa: '受具足戒：{0}', vasW: '夏', gN: '新学', gM: '中座', gT: '上座', v5: '5 夏 ✓', v10: '10 夏 ✓',
  early: '前安居', late: '后安居', nowIn: '现正{0} — 于 {1} 自恣时满 {2} 夏', nextV: '下次安居：自 {0}（{1}）', same: '⚠ 同日受戒 — 需要时间才能正确排序',
  dlTxt: '下载为 TXT', txtMade: '生成时间：{0}', dlFail: '无法保存文件',
  howH: '计算方法', h1: '前安居始于阿沙荼月满月的次日，止于阿湿缚庾阇月满月（自恣）；后安居始于室罗伐拏月满月的次日，止于迦提月满月。',
  h2: '若于前安居开始前受具足戒，则计当年前安居；若于后安居开始前，则计当年后安居；否则自次年起算。', h3: '长幼：先受具足戒者为上座；同日者依时间。',
  h4: '5 夏：有能力的比丘可离依止而住；10 夏：有能力的比丘可授具足戒（为和尚）— 尚需其他条件（大品）。',
  pNew: '新的计算', pNewD: '输入开始的日期与时间', mPari: '别住', mMana: '摩那埵', mPM: '别住 + 摩那埵', conc: '覆藏日数', startD: '开始日期', go: '开始计算',
  began: '开始：{0}', nights: '夜', done: '已圆满', finAt: '圆满于黎明', pvEnd: '别住于 {0} 黎明结束 — 之后行摩那埵 6 夜', rest: '摩那埵从头重新开始：{0} 次',
  lgC: '已计之夜', lgF: '未来之夜', lgX: '中断 / 未能受持', lgM: '摩那埵之夜', markH: '标记中断的日子',
  markD: '若某日别住中断，或当日未能受持，请选该日期并标记（或点按下方的日子）。该夜不计入，结束日期相应延后。摩那埵中只要有一夜中断，必须从头重新圆满全部 6 夜。',
  markDate: '中断日（结束该夜之黎明的日期）', mark: '标记', marked: '已标记', abb: '出罪羯磨', abbD: '由不少于 20 位比丘的僧团', resetQ: '删除此计算并重新开始？',
  r1: '若覆藏僧残罪若干日，须行同等夜数的别住。', r2: '别住的三种夜断：同宿、离宿、不告白 — 这样的夜不计入。',
  r3: '摩那埵为 6 夜（六夜）。只要有一夜中断，必须从头重新圆满。', r4: '摩那埵圆满后，须由不少于 20 位比丘的僧团为其出罪。', srcCv: '律藏·小品 — 羯磨犍度、别住犍度、集犍度',
  sH: '七日事', sD: '安居期间外出不超过七日', before: '距安居开始还有 {0}', beginsOn: '{0} 入安居', ended: '安居期已结束', endedOn: '于 {0} 自恣', nextOn: '下次入安居：{0}',
  inV: '现正{0} — 至 {1} 自恣', dEnd: '距安居结束 {0} 天', noData: '无法取得本年的安居日期', start: '开始外出', earlier: '输入较早的出发时间', set: '设定',
  leftAt: '出发：{0}', dlK: '最迟返回时间', befT: '{0} 之前', remain: '剩余 {0}', over: '已超时', gone: '已过：{0}', d7n: '第七个黎明出现时必须身在安居住处的界内',
  tlDep: '出发', tlAway: '第 {0} 个黎明 — 可在外', tl7: '第 7 个黎明 — 必须在安居住处迎接', back: '已返回', backQ: '记录已返回并结束此计算？',
  lt7: '当安居剩余不足 7 日时，若以七日内返回的决意外出，即使未返回也不破安居。',
  s1: '须于七日内返回。依注释书，在外可过 6 个黎明；第 7 个黎明须在安居住处迎接。', s2: '通常须受邀请（被遣唤）方可前往；相关的人与事由见于大品。', srcMv: '律藏·大品 — 入雨安居犍度'
},
vi: {
  title: "Tính thời gian / hạ lạp", gMT: "Đại trưởng lão", thVas: "Hạ", thGr: "Bậc", dlXls: "Tải về dạng Excel", grN: "Hạ 0–4: Tân tỳ-kheo · 5–9: Trung tọa · 10–19: Trưởng lão · từ 20: Đại trưởng lão",
  sub: 'Tính bảy ngày, hạ an cư và biệt trú — theo giờ bình minh tại nơi bạn ở', locNot: 'Chưa chọn vị trí — tính theo Colombo', dawnToday: 'Bình minh hôm nay {0}',
  tMed: 'Thuốc bảy ngày', tVas: 'Tính hạ', tPar: 'Biệt trú / Ma-na-đỏa', tSat: 'Sattāhakaraṇīya', uD: 'ngày', uH: 'giờ', uM: 'phút',
  time: 'Giờ', add: 'Thêm', added: 'Đã thêm', rmQ: 'Xóa?', byTip: 'Theo Tam Tạng',
  medH: 'Thuốc bảy ngày (sattāhakālika)', medD: 'Được giữ bảy ngày sau khi thọ nhận — thành xả đọa vào bình minh thứ 8', m_sappi: 'Bơ lỏng (ghee)', m_nava: 'Bơ tươi', m_tela: 'Dầu', m_madhu: 'Mật ong', m_phan: 'Đường mía / đường',
  recv: 'Ngày thọ nhận', note: 'Ghi chú (tùy chọn)', noteP: 'VD: thí chủ cúng, 1 chai', d1: 'Bình minh thứ 1 (bình minh bắt đầu ngày thọ nhận)', d8: 'Bình minh thành xả đọa (thứ 8)',
  kept: 'Thuốc đang giữ', none: 'Chưa có gì', rcvd: 'Thọ nhận: {0}', left: 'Còn {0}', lastB: 'trước bình minh {0}', lastK: 'Hạn chót', forf: 'Đã thành xả đọa', forfS: 'từ bình minh {0}', dawnN: 'bình minh',
  medRm: 'Xóa thuốc này khỏi danh sách? (đã cho đi / đã dùng hết)',
  hl: '<b>Cách đếm bình minh:</b> bình minh bắt đầu ngày thọ nhận — đã qua — được tính là <b>bình minh thứ 1</b>. Chỉ được giữ thuốc cho đến khi <b>6 bình minh tiếp theo</b> trôi qua. <b>Ngay khi bình minh thứ 7 tính từ nay — tức bình minh thứ 8 — xuất hiện</b>, thuốc thành xả đọa.',
  mb1: 'Ngày theo Luật bắt đầu từ bình minh — vì vậy vật thọ nhận trước bình minh (VD lúc 4 giờ sáng) thuộc về ngày hôm trước.', mb2: 'Trong vòng bảy ngày, nếu đã quyết định (adhiṭṭhāna), cho đi, bị mất, bị hư, bị cháy, bị lấy trộm hay được lấy vì thân tình thì không phạm.', mb3: 'Khi quá bảy ngày, dù biết hay không biết là đã quá, đều phạm ưng xả đối trị (nissaggiya pācittiya).',
  srcNp: 'Ưng xả đối trị 23 — Học giới về thuốc', srcVb: 'Phân tích từ (Suttavibhaṅga)',
  vH: 'Tính hạ và thứ bậc', vD: 'Theo ngày và giờ thọ cụ túc giới', name: 'Tên', nameP: 'VD: Đại đức …', upaD: 'Ngày thọ cụ túc', needD: 'Hãy nhập ngày thọ cụ túc', senH: 'Thứ bậc hạ lạp', senD: 'Từ bậc trưởng thượng',
  senE: 'Các vị tỳ-kheo được thêm sẽ xếp ở đây theo thứ tự thọ cụ túc', noName: 'Chưa có tên', upa: 'Thọ cụ túc: {0}', vasW: 'hạ', gN: 'Tân tỳ-kheo', gM: 'Trung tọa', gT: 'Trưởng lão', v5: '5 hạ ✓', v10: '10 hạ ✓',
  early: 'Tiền an cư', late: 'Hậu an cư', nowIn: 'Đang trong {0} — đủ {2} hạ vào lễ Tự tứ {1}', nextV: 'Hạ kế tiếp: từ {0} ({1})', same: '⚠ Thọ cụ túc cùng ngày — cần giờ để xếp đúng thứ tự',
  dlTxt: 'Tải về dạng TXT', txtMade: 'Tạo lúc: {0}', dlFail: 'Không thể lưu tệp',
  howH: 'Cách tính', h1: 'Tiền an cư bắt đầu ngày sau rằm Āsāḷha và kết thúc rằm Assayuja (Tự tứ); hậu an cư bắt đầu ngày sau rằm Sāvaṇa và kết thúc rằm Kattika.',
  h2: 'Nếu thọ cụ túc trước khi vào tiền an cư thì tính tiền an cư năm đó; nếu trước hậu an cư thì tính hậu an cư năm đó; nếu không thì bắt đầu tính từ năm sau.', h3: 'Thứ bậc: ai thọ cụ túc trước là trưởng; cùng ngày thì theo giờ.',
  h4: '5 hạ: tỳ-kheo có năng lực được sống không cần y chỉ; 10 hạ: tỳ-kheo có năng lực được truyền cụ túc (làm thầy tế độ) — còn cần các phẩm chất khác (Đại phẩm).',
  pNew: 'Lần tính mới', pNewD: 'Nhập ngày và giờ bắt đầu', mPari: 'Biệt trú', mMana: 'Ma-na-đỏa', mPM: 'Biệt trú + Ma-na-đỏa', conc: 'Số ngày che giấu', startD: 'Ngày bắt đầu', go: 'Bắt đầu tính',
  began: 'Bắt đầu: {0}', nights: 'đêm', done: 'Đã viên mãn', finAt: 'Viên mãn vào bình minh', pvEnd: 'Biệt trú xong vào bình minh {0} — sau đó Ma-na-đỏa 6 đêm', rest: 'Ma-na-đỏa làm lại từ đầu: {0} lần',
  lgC: 'Đêm đã tính', lgF: 'Đêm sắp tới', lgX: 'Bị gián đoạn / không thọ trì', lgM: 'Đêm Ma-na-đỏa', markH: 'Đánh dấu ngày bị gián đoạn',
  markD: 'Nếu ngày nào biệt trú bị gián đoạn hoặc ngày đó không thể thọ trì, hãy chọn ngày ấy và đánh dấu (hoặc chạm vào ngày bên dưới). Đêm đó không được tính và ngày kết thúc lùi lại tương ứng. Trong Ma-na-đỏa, chỉ cần một đêm gián đoạn thì phải làm lại đủ 6 đêm từ đầu.',
  markDate: 'Ngày gián đoạn (ngày của bình minh kết thúc đêm đó)', mark: 'Đánh dấu', marked: 'Đã đánh dấu', abb: 'Yết-ma xuất tội', abbD: 'bởi Tăng không ít hơn 20 vị tỳ-kheo', resetQ: 'Xóa lần tính này và bắt đầu lại?',
  r1: 'Nếu che giấu tội tăng tàn trong bao nhiêu ngày thì phải hành biệt trú bấy nhiêu đêm.', r2: 'Ba sự gián đoạn của biệt trú: ở chung, ở xa, không trình báo — những đêm như vậy không được tính.',
  r3: 'Ma-na-đỏa là 6 đêm (chārattaṃ). Chỉ cần một đêm gián đoạn thì phải làm lại từ đầu.', r4: 'Khi Ma-na-đỏa viên mãn, Tăng không ít hơn 20 vị làm yết-ma xuất tội.', srcCv: 'Luật Tạng, Tiểu phẩm — chương Yết-ma, Biệt trú, Tập hợp',
  sH: 'Sattāhakaraṇīya', sD: 'Đi khỏi trú xứ tối đa bảy ngày trong mùa an cư', before: 'Còn {0} nữa vào an cư', beginsOn: 'Vào an cư {0}', ended: 'Mùa an cư đã kết thúc', endedOn: 'với lễ Tự tứ {0}', nextOn: 'Lần vào an cư tới: {0}',
  inV: 'Đang trong {0} — đến lễ Tự tứ {1}', dEnd: 'Còn {0} ngày đến mãn hạ', noData: 'Không có ngày an cư của năm nay', start: 'Bắt đầu — đi ngay', earlier: 'Nhập giờ đã đi trước đó', set: 'Đặt',
  leftAt: 'Đã đi: {0}', dlK: 'Hạn chót phải về', befT: 'trước {0}', remain: 'Còn {0}', over: 'Đã quá hạn', gone: 'Đã qua: {0}', d7n: 'Bình minh thứ 7 phải xuất hiện khi đang ở trong giới hạn trú xứ an cư',
  tlDep: 'Khởi hành', tlAway: 'Bình minh {0} — được ở ngoài', tl7: 'Bình minh 7 — phải đón tại trú xứ an cư', back: 'Đã về', backQ: 'Ghi nhận đã về và kết thúc lần tính này?',
  lt7: 'Khi mùa an cư còn ít hơn 7 ngày, nếu ra đi với quyết ý sẽ trở về trong bảy ngày thì dù không trở về cũng không phá hạ.',
  s1: 'Phải trở về trong bảy ngày. Theo Chú giải, có thể ở ngoài 6 bình minh; bình minh thứ 7 phải đón tại trú xứ an cư.', s2: 'Thông thường chỉ đi khi được mời (pahite); những người và lý do liên quan có trong Đại phẩm.', srcMv: 'Luật Tạng, Đại phẩm — chương An cư'
}
};

function t(k) {
  var e = TX[k]; if (!e) return k; var l = L();
  if (l === 'si') return e[0]; if (l === 'en') return e[1];
  var d = VN_I18N[l]; if (d && d[k] != null) return d[k];
  return typeof tx === 'function' ? tx(e[1]) : e[1];
}
function f(k) { var a = arguments; return String(t(k)).replace(/\{(\d)\}/g, function (m, i) { return a[+i + 1]; }); }
function PL(si, iast) { return L() === 'si' ? si : (typeof paliHi === 'function' ? paliHi(iast) : iast); }

/* ---------------------------------------------------------------- දින / වේලා */
var SIM = ['ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි', 'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්'];
var SIS = ['ජන', 'පෙබ', 'මාර්', 'අප්‍රේ', 'මැයි', 'ජූනි', 'ජූලි', 'අගෝ', 'සැප්', 'ඔක්', 'නොවැ', 'දෙසැ'];
var SID = ['ඉරිදා', 'සඳුදා', 'අඟහරුවාදා', 'බදාදා', 'බ්‍රහස්පතින්දා', 'සිකුරාදා', 'සෙනසුරාදා'];
var LOC = { en: 'en-GB', hi: 'hi-IN', my: 'my-MM', th: 'th-TH-u-ca-gregory', zh: 'zh-CN', vi: 'vi-VN' };
function intl(d, o) { try { return new Intl.DateTimeFormat((LOC[L()] || 'en-GB') + (L() === 'th' ? '' : '-u-nu-latn'), o).format(d); } catch (e) { return d.toDateString(); } }
function tm(d) {
  if (!d) return '—';
  if (L() === 'si') { var h = d.getHours(), m = d.getMinutes(); return (h < 12 ? 'පූ.භා. ' : 'අ.භා. ') + ((h % 12) || 12) + '.' + (m < 10 ? '0' : '') + m; }
  return intl(d, { hour: 'numeric', minute: '2-digit' });
}
function dt(d) { return L() === 'si' ? d.getFullYear() + ' ' + SIM[d.getMonth()] + ' ' + d.getDate() : intl(d, { year: 'numeric', month: 'long', day: 'numeric' }); }
function dts(d) { return L() === 'si' ? SIS[d.getMonth()] + ' ' + d.getDate() : intl(d, { month: 'short', day: 'numeric' }); }
function dtw(d) { return L() === 'si' ? dt(d) + ', ' + SID[d.getDay()] : intl(d, { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' }); }
function full(d) { return dtw(d) + ' · ' + tm(d); }
function p2(n) { return (n < 10 ? '0' : '') + n; }
function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function hm(d) { return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
function parse(ds, ts) { if (!ds) return null; var a = ds.split('-'), b = (ts || '00:00').split(':'); return new Date(+a[0], a[1] - 1, +a[2], +b[0] || 0, +b[1] || 0); }
function mid(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
function dur(ms) {
  ms = Math.max(0, ms); var d = Math.floor(ms / DAY), h = Math.floor(ms % DAY / 36e5), m = Math.floor(ms % 36e5 / 6e4);
  if (L() === 'si') return (d ? 'දින ' + d + ' ' : '') + (d || h ? 'පැය ' + h + ' ' : '') + 'මිනි. ' + m;
  return (d ? d + ' ' + t('uD') + ' ' : '') + (d || h ? h + ' ' + t('uH') + ' ' : '') + m + ' ' + t('uM');
}

/* ---------------------------------------------------------------- අරුණ (යෙදුමේ නීතියම) */
function loc() {
  /* සුරැකි ස්ථානය පමණි (අරුණ පිටුව ස්ථානයක් නැති විට තාවකාලිකව කොළඹ globals ලෙස දමයි — එය "තෝරාගත්" ලෙස නොසලකයි) */
  var la = parseFloat(localStorage.getItem('userLat')), lo = parseFloat(localStorage.getItem('userLng'));
  var ok = isFinite(la) && isFinite(lo); return { lat: ok ? la : 6.9271, lng: ok ? lo : 79.8612, ok: ok };
}
var DC = {};
function rule() { return typeof dawnRule === 'function' ? dawnRule() : { min: 30 }; }
function dawnOf(day) {
  var l = loc(), r = rule(), m = mid(day), k = l.lat + ',' + l.lng + ',' + JSON.stringify(r) + ',' + m.getTime();
  if (DC[k]) return DC[k];
  var A = Astronomy, o = new A.Observer(l.lat, l.lng, 0), sr = A.SearchRiseSet('Sun', o, +1, A.MakeTime(m), 1), d = null;
  if (!sr) return null; sr = sr.date;
  if (r.alt != null) { try { var tw = A.SearchAltitude('Sun', o, +1, A.MakeTime(new Date(sr.getTime() - 3 * 36e5)), 0.2, r.alt); if (tw && tw.date < sr) d = tw.date; } catch (e) {} }
  if (!d) d = new Date(sr.getTime() - (r.min || 30) * 6e4);
  return (DC[k] = d);
}
function dawnsAfter(t0, n) { var out = [], d = mid(t0), g = 0; while (out.length < n && g++ < n + 4000) { var w = dawnOf(d); if (w && w > t0) out.push(w); d = addD(d, 1); } return out; }
function dawnBefore(t0) { var d = mid(t0); for (var i = 0; i < 3; i++) { var w = dawnOf(d); if (w && w <= t0) return w; d = addD(d, -1); } return null; }

/* ---------------------------------------------------------------- වස් දින (උපෝසථ පිටුවේ vasDates() නීතියමයි) */
var VC = {};
function vas(y) {          // [පෙරවස් සමාදන්, පෙරවස් පවාරණ, පසුවස් සමාදන්, පසුවස් පවාරණ] (Date / null)
  var key = y + (typeof poyaRegion !== 'undefined' ? poyaRegion : ''); if (VC[key]) return VC[key];
  if (typeof ensurePoyaDataUpTo === 'function') { try { ensurePoyaDataUpTo(y + 1); } catch (e) {} }
  var s = String(y), list = typeof poyaList !== 'undefined' ? poyaList : [], a = 0, b;
  if (typeof _pLowerBound === 'function') a = _pLowerBound(function (p) { return p.d >= s; }); else while (a < list.length && list[a].d < s) a++;
  for (b = a; b < list.length && list[b].d.indexOf(s) === 0; b++);
  var yp = list.slice(a, b), gim = yp.filter(function (p) { return p.r === 'ගිම්හාන'; }), vs = yp.filter(function (p) { return p.r === 'වස්සාන'; }), r = [null, null, null, null];
  var ld = function (x) { var q = x.split('-'); return new Date(+q[0], q[1] - 1, +q[2]); };
  if (gim.length) r[0] = addD(ld(gim[gim.length - 1].d), 1);
  if (vs.length >= 6) r[1] = ld(vs[5].d);
  if (vs.length >= 2) r[2] = addD(ld(vs[1].d), 1);
  if (vs.length >= 8) r[3] = ld(vs[7].d);
  if (r[0] && r[1] && r[2] && r[3]) VC[key] = r;
  return r;
}

/* ---------------------------------------------------------------- කුඩා අංග */
var IC = {
  med: '<path d="M9 3h6M10 3v3.5L6 12v7.5A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V12l-4-5.5V3"/><path d="M6.5 14h11"/>',
  vassa: '<path d="M4 14a8 8 0 0 1 16 0z"/><path d="M12 14v5a2 2 0 0 0 4 0"/><path d="M12 3v3"/>',
  night: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><path d="M16 4.5l.6 1.4 1.4.6-1.4.6L16 8.5l-.6-1.4-1.4-.6 1.4-.6z"/>',
  walk: '<circle cx="13" cy="4.5" r="2"/><path d="M11 21l2-6 3 3v3M9 11l3-3.5 3 2.5 3 1M12 7.5l-1.5 5.5"/><path d="M3 21h4"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 7.5h7M9 11h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', chev: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  dawn: '<path d="M3 19h18M9 19a3 3 0 0 1 6 0M12 8.5v3.2M6 11l2 2.2M18 11l-2 2.2"/>', pin: '<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  go: '<path d="M8 5v14l11-7z"/>', dl: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'
};
function ic(k, s) { s = s || 20; return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; }
function ring(fr, col, mid, sub, sz) {
  sz = sz || 74; var r = sz / 2 - 6, c = 2 * Math.PI * r, o = c * (1 - Math.max(0, Math.min(1, fr))), h = sz / 2;
  return '<svg class="vn-ring" width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + sz + ' ' + sz + '"><circle cx="' + h + '" cy="' + h + '" r="' + r + '" fill="none" stroke="var(--vbd)" stroke-width="7"/>' +
    '<circle cx="' + h + '" cy="' + h + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + o + '" transform="rotate(-90 ' + h + ' ' + h + ')"/>' +
    '<text x="50%" y="' + (sub ? '47%' : '55%') + '" text-anchor="middle" font-size="' + (sz > 80 ? 20 : 17) + '" font-weight="800" fill="var(--vtx)">' + mid + '</text>' +
    (sub ? '<text x="50%" y="68%" text-anchor="middle" font-size="10" fill="var(--vmu)">' + es(sub) + '</text>' : '') + '</svg>';
}
function head(icon, a, b) { return '<div class="vn-ttl"><div class="vn-ic">' + ic(icon, 22) + '</div><h2>' + es(t(a)) + (b ? '<small>' + es(t(b)) + '</small>' : '') + '</h2></div>'; }
function card(h) { return '<section class="vn-card">' + h + '</section>'; }
function pali(si, iast, src) { return '<div class="vn-pali">' + es(PL(si, iast)) + '<small>' + es(t(src)) + '</small></div>'; }
var toastT = 0;
function toast(s) { var e = $('vnToast'); if (!e) return; e.textContent = s; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove('on'); }, 2000); }

/* ================================================================ 1. සත්තාහකාලික බෙහෙත් */
var MEDS = [
  { k: 'sappi', p: 'සප්පි', pi: 'sappi', c: 'radial-gradient(circle at 35% 30%,#fff1b8,#e7b23c 60%,#b9821a)' },
  { k: 'nava', p: 'නවනීත', pi: 'navanīta', c: 'radial-gradient(circle at 35% 30%,#fffbe8,#f6e6a6 60%,#d9c06a)' },
  { k: 'tela', p: 'තෙල', pi: 'tela', c: 'radial-gradient(circle at 35% 30%,#f4ffb0,#bdc93b 60%,#7d8a12)' },
  { k: 'madhu', p: 'මධු', pi: 'madhu', c: 'radial-gradient(circle at 35% 30%,#ffd28a,#d27b12 60%,#8f4708)' },
  { k: 'phan', p: 'ඵාණිත', pi: 'phāṇita', c: 'radial-gradient(circle at 35% 30%,#e3c39a,#a0622a 60%,#5a2f0c)' }
];
var medSel = 'sappi';
/* 1 වන අරුණ = පිළිගත් මොහොතට පෙර උදාවූ අරුණ; ඉන් ඉදිරියට අරුණු 6 (2–7); ඉදිරි 7 වන අරුණ = 8 වන අරුණ → නිසඟි */
function medState(m) {
  var t0 = new Date(m.t), now = new Date(), D = [dawnBefore(t0)].concat(dawnsAfter(t0, 7)), dead = D[7];
  var passed = 0; for (var i = 1; i < 8; i++) if (D[i] <= now) passed++;
  return { D: D, dead: dead, passed: passed, day: Math.min(8, passed + 1), over: now >= dead };
}
function medName(k) { return t('m_' + k); }
function rMed() {
  var list = ls('vnMeds') || [], now = new Date();
  var items = list.map(function (m, i) {
    var s = medState(m), M = MEDS.filter(function (x) { return x.k === m.k; })[0] || MEDS[0];
    var st = s.over ? 'bad' : s.day >= 6 ? 'warn' : 'ok', col = s.over ? 'var(--vbad)' : s.day >= 6 ? 'var(--vwarn)' : 'var(--vok)';
    var dots = ''; for (var j = 0; j < 8; j++) dots += '<span class="' + (j === 0 || j <= s.passed ? 'd' : '') + (j === 7 ? ' x' : '') + (j === s.passed + 1 && !s.over ? ' n' : '') + '"><i>' + (j + 1) + '</i></span>';
    return '<div class="vn-item st-' + st + '">' + ring(s.over ? 1 : s.day / 7, col, s.over ? '!' : s.day, s.over ? '' : '/ 7') +
      '<div class="vn-inf"><h3><i class="vn-dot" style="background:' + M.c + '"></i>' + es(medName(m.k)) + ' <small>(' + es(PL(M.p, M.pi)) + ')</small></h3>' +
      '<div class="vn-meta">' + es(f('rcvd', full(new Date(m.t)))) + (m.n ? ' · ' + es(m.n) : '') + '</div>' +
      '<div class="vn-due">' + (s.over ? '<span class="vn-tag bad">' + es(t('forf')) + '</span> ' + es(f('forfS', full(s.dead)))
        : '<span class="vn-tag ' + (st === 'warn' ? 'warn' : 'ok') + '">' + es(f('left', dur(s.dead - now))) + '</span><br>' + es(t('lastK')) + ': <b>' + es(f('lastB', full(s.dead))) + '</b>') + '</div>' +
      '<div class="vn-dots">' + dots + '</div></div><button class="vn-x" data-del="' + i + '" type="button" aria-label="✕">✕</button></div>';
  }).join('');
  return card(head('med', 'medH', 'medD') +
      '<div class="vn-meds" id="vnMedPick">' + MEDS.map(function (m) { return '<button type="button" class="vn-med' + (m.k === medSel ? ' on' : '') + '" data-k="' + m.k + '"><i style="background:' + m.c + '"></i><b>' + es(medName(m.k)) + '</b><small>' + es(PL(m.p, m.pi)) + '</small></button>'; }).join('') + '</div>' +
      '<div class="vn-row"><label class="vn-fld"><span>' + es(t('recv')) + '</span><input type="date" id="vnMD" value="' + iso(now) + '"></label><label class="vn-fld"><span>' + es(t('time')) + '</span><input type="time" id="vnMT" value="' + hm(now) + '"></label></div>' +
      '<div class="vn-row"><label class="vn-fld w2"><span>' + es(t('note')) + '</span><input id="vnMN" placeholder="' + es(t('noteP')) + '"></label><button class="vn-btn" id="vnMAdd" type="button">' + ic('plus', 18) + es(t('add')) + '</button></div>' +
      '<div class="vn-prev" id="vnMPrev"></div>' +
      '<div class="vn-hl">' + t('hl') + '</div>') +
    card(head('clock', 'kept') + (items || '<div class="vn-empty">' + es(t('none')) + '</div>')) +
    card(head('book', 'byTip') +
      pali('යානි ඛො පන තානි ගිලානානං භික්ඛූනං පටිසායනීයානි භෙසජ්ජානි, සෙය්‍යථිදං; සප්පි නවනීතං තෙලං මධු ඵාණිතං, තානි පටිග්ගහෙත්වා සත්තාහපරමං සන්නිධිකාරකං පරිභුඤ්ජිතබ්බානි. තං අතික්කාමයතො නිස්සග්ගියං පාචිත්තියං.',
           'Yāni kho pana tāni gilānānaṃ bhikkhūnaṃ paṭisāyanīyāni bhesajjāni, seyyathidaṃ; sappi navanītaṃ telaṃ madhu phāṇitaṃ, tāni paṭiggahetvā sattāhaparamaṃ sannidhikārakaṃ paribhuñjitabbāni. Taṃ atikkāmayato nissaggiyaṃ pācittiyaṃ.', 'srcNp') +
      pali('… අට්ඨමෙ අරුණුග්ගමනෙ නිස්සග්ගියං හොති.', '… aṭṭhame aruṇuggamane nissaggiyaṃ hoti.', 'srcVb') +
      '<ul class="vn-ul"><li>' + es(t('mb1')) + '</li><li>' + es(t('mb2')) + '</li><li>' + es(t('mb3')) + '</li></ul>');
}
function bMed() {
  $('vnMedPick').onclick = function (e) { var b = e.target.closest('.vn-med'); if (!b) return; medSel = b.getAttribute('data-k'); [].forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); }); prev(); };
  function prev() {
    var t0 = parse($('vnMD').value, $('vnMT').value); if (!t0) return;
    var D = dawnsAfter(t0, 7), a = dawnBefore(t0);
    $('vnMPrev').innerHTML = '<div><span>' + es(t('d1')) + '</span><b>' + es(full(a)) + '</b></div><div class="bad"><span>' + es(t('d8')) + '</span><b>' + es(full(D[6])) + '</b></div>';
  }
  $('vnMD').onchange = prev; $('vnMT').onchange = prev; prev();
  $('vnMAdd').onclick = function () {
    var t0 = parse($('vnMD').value, $('vnMT').value); if (!t0) return;
    var l = ls('vnMeds') || []; l.push({ k: medSel, t: t0.getTime(), n: $('vnMN').value.trim() });
    l.sort(function (a, b) { return a.t - b.t; }); ls('vnMeds', l); toast(t('added')); render();
  };
  [].forEach.call(P.ov.querySelectorAll('[data-del]'), function (b) {
    b.onclick = function () { if (!confirm(t('medRm'))) return; var l = ls('vnMeds') || []; l.splice(+b.getAttribute('data-del'), 1); ls('vnMeds', l); render(); };
  });
}

/* ================================================================ 2. වස් ගණන / ජ්‍යෙෂ්ඨත්වය */
function vassaInfo(u, now) {
  var y = u.getFullYear(), count = 0, next = null;
  for (var Y = y; Y <= now.getFullYear() + 1 && Y < y + 120; Y++) {
    var V = vas(Y), kind, start, end; if (!V[0] || !V[2]) continue;
    if (Y === y) {
      if (mid(u) < V[0]) { kind = 'early'; start = V[0]; end = V[1]; }
      else if (mid(u) < V[2]) { kind = 'late'; start = V[2]; end = V[3]; }
      else continue;
    } else { kind = 'early'; start = V[0]; end = V[1]; }
    if (!end) continue;
    if (now >= end) count++;
    else if (!next) next = { kind: kind, start: start, end: end, inside: now >= start };
  }
  return { count: count, next: next };
}
/* නවක 0–4 · මජ්ඣිම 5–9 · ථෙර 10–19 · මහා ථෙර 20+ */
function grade(n) { return n >= 20 ? ['gMT', 'mt'] : n >= 10 ? ['gT', 'g'] : n >= 5 ? ['gM', 'ok'] : ['gN', 'warn']; }
function monks() { return (ls('vnMonks') || []).slice().sort(function (a, b) { return a.t - b.t || (a.nt ? 1 : 0) - (b.nt ? 1 : 0); }); }
/* ජ්‍යෙෂ්ඨත්ව ලැයිස්තුව TXT ලෙස (තෝරාගත් භාෂාවෙන්; Windows Notepad සඳහා BOM + CRLF) */
function dnum(d) { return d.getFullYear() + '.' + p2(d.getMonth() + 1) + '.' + p2(d.getDate()); }
function dshort(d) { return L() === 'si' ? d.getFullYear() + ' ' + SIS[d.getMonth()] + ' ' + d.getDate() : intl(d, { year: 'numeric', month: 'short', day: 'numeric' }); }
/* ---- කුඩා .xlsx ලේඛකය (පුස්තකාලයක් නැතිව): ZIP (store) + SpreadsheetML ---- */
var CRCT = null;
function crc32(b) { if (!CRCT) { CRCT = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRCT[n] = c >>> 0; } } var x = -1; for (var i = 0; i < b.length; i++) x = (x >>> 8) ^ CRCT[(x ^ b[i]) & 255]; return (x ^ -1) >>> 0; }
function zip(files) {                       // [{n:name, s:string}] → Uint8Array
  var enc = new TextEncoder(), parts = [], cen = [], off = 0;
  function u16(v) { return [v & 255, (v >>> 8) & 255]; } function u32(v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }
  files.forEach(function (f) {
    var nm = enc.encode(f.n), d = enc.encode(f.s), c = crc32(d);
    var h = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c), u32(d.length), u32(d.length), u16(nm.length), u16(0));
    parts.push(new Uint8Array(h), nm, d);
    cen.push([].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c), u32(d.length), u32(d.length), u16(nm.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(off)), nm);
    off += h.length + nm.length + d.length;
  });
  var cs = 0; cen.forEach(function (x) { cs += x.length; });
  var cd = []; cen.forEach(function (x, i) { cd.push(i % 2 ? x : new Uint8Array(x)); });
  var end = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(cs), u32(off), u16(0)));
  var all = parts.concat(cd, [end]), len = 0; all.forEach(function (x) { len += x.length; });
  var out = new Uint8Array(len), p = 0; all.forEach(function (x) { out.set(x, p); p += x.length; }); return out;
}
function xe(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function vasXlsx() {
  var now = new Date(), Lm = monks(), r = 1, rows = [], COL = 'ABCDEF';
  function cs(c, v, st) { return '<c r="' + c + r + '" t="inlineStr"' + (st ? ' s="' + st + '"' : '') + '><is><t xml:space="preserve">' + xe(v) + '</t></is></c>'; }
  function cn(c, v, st) { return '<c r="' + c + r + '"' + (st ? ' s="' + st + '"' : '') + '><v>' + v + '</v></c>'; }
  function row(cells, ht) { rows.push('<row r="' + r + '"' + (ht ? ' ht="' + ht + '" customHeight="1"' : '') + '>' + cells + '</row>'); r++; }
  var serial = function (d) { return (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes()) - Date.UTC(1899, 11, 30)) / DAY; };
  row(cs('A', t('title') + ' — ' + t('senH'), 1), 26);
  row(cs('A', f('txtMade', full(now)), 2));
  r++;
  var hdr = ['#', t('name'), t('upaD'), t('time'), t('thVas'), t('thGr')];
  row(hdr.map(function (h, i) { return cs(COL[i], h, 3); }).join(''), 22);
  var first = r;
  Lm.forEach(function (m, i) {
    var u = new Date(m.t), v = vassaInfo(u, now), g = grade(v.count), gs = { warn: 8, ok: 9, g: 10, mt: 11 }[g[1]];
    var sd = serial(u), day = Math.floor(sd);
    row(cn('A', i + 1, 4) + cs('B', m.n || t('noName'), 5) + cn('C', day, 6) + (m.nt ? cs('D', '—', 7) : cn('D', ((u.getHours() * 60 + u.getMinutes()) / 1440).toFixed(10), 7)) + cn('E', v.count, 4) + cs('F', t(g[0]), gs));
  });
  r++; row(cs('A', t('grN'), 2));
  var sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0"><pane ySplit="' + (first - 1) + '" topLeftCell="A' + first + '" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
    '<cols><col min="1" max="1" width="5" customWidth="1"/><col min="2" max="2" width="30" customWidth="1"/><col min="3" max="3" width="14" customWidth="1"/><col min="4" max="4" width="9" customWidth="1"/><col min="5" max="5" width="8" customWidth="1"/><col min="6" max="6" width="16" customWidth="1"/></cols>' +
    '<sheetData>' + rows.join('') + '</sheetData><mergeCells count="3"><mergeCell ref="A1:F1"/><mergeCell ref="A2:F2"/><mergeCell ref="A' + (r - 1) + ':F' + (r - 1) + '"/></mergeCells>' +
    '<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="0"/></worksheet>';
  var B = '<border><left style="thin"><color rgb="FFD9C3A3"/></left><right style="thin"><color rgb="FFD9C3A3"/></right><top style="thin"><color rgb="FFD9C3A3"/></top><bottom style="thin"><color rgb="FFD9C3A3"/></bottom><diagonal/></border>';
  var fill = function (c) { return '<fill><patternFill patternType="solid"><fgColor rgb="FF' + c + '"/><bgColor indexed="64"/></patternFill></fill>'; };
  var xf = function (font, fl, bd, nf, al) { return '<xf numFmtId="' + (nf || 0) + '" fontId="' + font + '" fillId="' + fl + '" borderId="' + bd + '" xfId="0"' + (nf ? ' applyNumberFormat="1"' : '') + (font ? ' applyFont="1"' : '') + (fl ? ' applyFill="1"' : '') + (bd ? ' applyBorder="1"' : '') + ' applyAlignment="1"><alignment vertical="center"' + (al ? ' horizontal="' + al + '"' : '') + ' wrapText="1"/></xf>'; };
  var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<numFmts count="2"><numFmt numFmtId="164" formatCode="yyyy-mm-dd"/><numFmt numFmtId="165" formatCode="hh:mm"/></numFmts>' +
    '<fonts count="6"><font><sz val="11"/><name val="Iskoola Pota"/></font><font><b/><sz val="15"/><color rgb="FF7A2614"/><name val="Iskoola Pota"/></font><font><sz val="10"/><color rgb="FF8D7262"/><name val="Iskoola Pota"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Iskoola Pota"/></font><font><b/><sz val="11"/><name val="Iskoola Pota"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Iskoola Pota"/></font></fonts>' +
    '<fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' + fill('B4471A') + fill('FDF0D5') + fill('DDF3E4') + fill('F7E3A8') + fill('7A2614') + '</fills>' +
    '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>' + B + '</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="12">' + xf(0, 0, 0) + xf(1, 0, 0) + xf(2, 0, 0) + xf(3, 2, 1, 0, 'center') + xf(4, 0, 1, 0, 'center') + xf(0, 0, 1) + xf(0, 0, 1, 164, 'center') + xf(0, 0, 1, 165, 'center') +
      xf(4, 3, 1, 0, 'center') + xf(4, 4, 1, 0, 'center') + xf(4, 5, 1, 0, 'center') + xf(5, 6, 1, 0, 'center') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  var data = zip([
    { n: '[Content_Types].xml', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
    { n: '_rels/.rels', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
    { n: 'xl/workbook.xml', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Vassa" sheetId="1" r:id="rId1"/></sheets></workbook>' },
    { n: 'xl/_rels/workbook.xml.rels', s: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
    { n: 'xl/worksheets/sheet1.xml', s: sheet },
    { n: 'xl/styles.xml', s: styles }
  ]);
  return new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function vasTxt() {
  var now = new Date(), out = [t('title') + ' — ' + t('senH'), f('txtMade', full(now)), '========================================', ''];
  monks().forEach(function (m, i) {
    var u = new Date(m.t), v = vassaInfo(u, now), g = grade(v.count)[0];
    out.push((i + 1) + '. ' + (m.n || t('noName')));
    out.push('   ' + f('upa', dtw(u) + (m.nt ? '' : ' · ' + tm(u))));
    out.push('   ' + (L() === 'si' ? t('vasW') + ' ' + v.count : v.count + ' ' + t('vasW')) + ' · ' + t(g));
    out.push('');
  });
  return out.join('\r\n');
}
function saveFile(blob, name) {
  var fail = function (e) { console.error('vinaya save:', e); toast(t('dlFail')); };
  try {
    if (typeof isNativeApp === 'function' && isNativeApp() && typeof nativeShareFile === 'function') return nativeShareFile(blob, name, name).catch(fail);   /* Android: Share / Save */
    if (typeof isDesktopApp === 'function' && isDesktopApp() && typeof desktopSaveFile === 'function') return desktopSaveFile(blob, name).catch(fail);   /* Windows: Save as */
    var file = null; try { file = new File([blob], name, { type: blob.type }); } catch (e) {}
    if (IOS && file && navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], title: name }).catch(function () {});
    var url = URL.createObjectURL(blob), a = doc.createElement('a');
    a.href = url; a.download = name; doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 60000);
  } catch (e) { fail(e); }
}
var IOS = /iP(hone|ad|od)/.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function rVas() {
  var Lm = monks(), now = new Date();
  var rows = Lm.map(function (m, i) {
    var u = new Date(m.t), v = vassaInfo(u, now), g = grade(v.count);
    var same = Lm.some(function (o) { return o !== m && iso(new Date(o.t)) === iso(u) && (o.nt || m.nt); });
    return '<tr><td class="n">' + (i + 1) + '</td><td class="nm">' + es(m.n || t('noName')) + '</td><td>' + dnum(u) + '</td>' +
      '<td>' + (m.nt ? (same ? '<span title="' + es(t('same')) + '" style="color:var(--vwarn)">⚠</span>' : '—') : p2(u.getHours()) + ':' + p2(u.getMinutes())) + '</td>' +
      '<td class="v">' + v.count + '</td><td><span class="vn-gb ' + g[1] + '">' + es(t(g[0])) + '</span></td>' +
      '<td><button class="vn-x in" data-dm="' + m.id + '" type="button" aria-label="✕">✕</button></td></tr>';
  }).join('');
  if (rows) rows = '<div class="vn-tw"><table class="vn-tb"><thead><tr><th>#</th><th>' + es(t('name')) + '</th><th>' + es(t('upaD')) + '</th><th>' + es(t('time')) + '</th><th>' + es(t('thVas')) + '</th><th>' + es(t('thGr')) + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<div class="vn-meta" style="margin-top:8px">' + es(t('grN')) + '</div>';
  var Y = now.getFullYear(), V = vas(Y);
  var yr = (V[0] && V[1] ? '<div><span>' + Y + ' ' + es(t('early')) + '</span><b>' + es(dts(V[0]) + ' – ' + dts(V[1])) + '</b></div>' : '') +
           (V[2] && V[3] ? '<div><span>' + Y + ' ' + es(t('late')) + '</span><b>' + es(dts(V[2]) + ' – ' + dts(V[3])) + '</b></div>' : '');
  return card(head('vassa', 'vH', 'vD') +
      '<div class="vn-row"><label class="vn-fld w2"><span>' + es(t('name')) + '</span><input id="vnVN" placeholder="' + es(t('nameP')) + '"></label></div>' +
      '<div class="vn-row"><label class="vn-fld"><span>' + es(t('upaD')) + '</span><input type="date" id="vnVD"></label><label class="vn-fld"><span>' + es(t('time')) + '</span><input type="time" id="vnVT"></label></div>' +
      '<div class="vn-row"><button class="vn-btn" id="vnVAdd" type="button">' + ic('plus', 18) + es(t('add')) + '</button></div>') +
    card(head('vassa', 'senH', Lm.length ? 'senD' : '') + (rows || '<div class="vn-empty">' + es(t('senE')) + '</div>') +
      (Lm.length ? '<div class="vn-row"><button class="vn-btn" id="vnVXls" type="button">' + ic('dl', 18) + es(t('dlXls')) + '</button><button class="vn-btn ghost" id="vnVTxt" type="button">' + ic('dl', 18) + es(t('dlTxt')) + '</button></div>' : '')) +
    card(head('book', 'howH') + (yr ? '<div class="vn-kv">' + yr + '</div>' : '') +
      '<ul class="vn-ul"><li>' + es(t('h1')) + '</li><li>' + es(t('h2')) + '</li><li>' + es(t('h3')) + '</li><li>' + es(t('h4')) + '</li></ul>');
}
function bVas() {
  if ($('vnVTxt')) $('vnVTxt').onclick = function () { saveFile(new Blob(['\ufeff' + vasTxt()], { type: 'text/plain;charset=utf-8' }), 'Vassa_' + iso(new Date()) + '.txt'); };
  if ($('vnVXls')) $('vnVXls').onclick = function () { try { saveFile(vasXlsx(), 'Vassa_' + iso(new Date()) + '.xlsx'); } catch (e) { console.error(e); toast(t('dlFail')); } };
  $('vnVAdd').onclick = function () {
    var d = $('vnVD').value; if (!d) { toast(t('needD')); return; }
    var hasT = !!$('vnVT').value, t0 = parse(d, $('vnVT').value || '12:00');
    var l = ls('vnMonks') || []; l.push({ id: Date.now(), n: $('vnVN').value.trim(), t: t0.getTime(), nt: !hasT });
    ls('vnMonks', l); toast(t('added')); render();
  };
  [].forEach.call(P.ov.querySelectorAll('[data-dm]'), function (b) {
    b.onclick = function () { if (!confirm(t('rmQ'))) return; var id = +b.getAttribute('data-dm'); ls('vnMonks', (ls('vnMonks') || []).filter(function (m) { return m.id !== id; })); render(); };
  });
}

/* ================================================================ 3. පරිවාස / මානත්ත */
/* පරිවාසය: කැඩුණු රාත්‍රී ගණනට නොගැනේ (අවසානය ඉදිරියට යයි).
   මානත්තය: එක් රාත්‍රියක් හෝ කැඩුණොත් ගණන 0 ට — මුල සිට නැවත රාත්‍රී 6. */
function parCalc(P0) {
  var pvN = P0.mode === 'mana' ? 0 : P0.days, mnN = P0.mode === 'pari' ? 0 : 6, need = pvN + mnN, X = P0.x || {}, now = new Date();
  var D = dawnsAfter(new Date(P0.t), need + Object.keys(X).length * 7 + 2), cells = [], pv = 0, mn = 0, prog = 0, fin = null, pvEnd = null, restarts = 0;
  for (var i = 0; i < D.length; i++) {
    var k = iso(D[i]), x = !!X[k], past = D[i] <= now, ph = pv < pvN ? 'p' : 'm', lbl;
    if (x) { if (ph === 'm' && mn > 0) { restarts++; mn = 0; } lbl = '✕'; }
    else if (ph === 'p') { pv++; lbl = pv; if (pv === pvN) pvEnd = D[i]; }
    else { mn++; lbl = (pvN ? (L() === 'si' ? 'මා' : 'M') : '') + mn; }
    cells.push({ k: k, d: D[i], x: x, past: past, ph: ph, lbl: lbl });
    if (past) prog = pv + mn;
    if (!x && pv + mn === need && pv === pvN) { fin = D[i]; break; }
  }
  return { cells: cells, need: need, prog: Math.min(prog, need), fin: fin, pvEnd: P0.mode === 'pm' ? pvEnd : null, restarts: restarts, done: fin && now >= fin };
}
function rPar() {
  var P0 = ls('vnPariv'), now = new Date();
  var rules = card(head('book', 'byTip') + '<ul class="vn-ul"><li>' + es(t('r1')) + '</li><li>' + es(t('r2')) + '</li><li>' + es(t('r3')) + '</li><li>' + es(t('r4')) + '</li></ul>' +
    '<div class="vn-pali sm">' + es(t('srcCv')) + '</div>');
  if (!P0) {
    return card(head('night', 'pNew', 'pNewD') +
      '<div class="vn-seg" id="vnPMode"><button type="button" data-m="pari" class="on">' + es(t('mPari')) + '</button><button type="button" data-m="mana">' + es(t('mMana')) + '</button><button type="button" data-m="pm">' + es(t('mPM')) + '</button></div>' +
      '<div class="vn-row"><label class="vn-fld" id="vnPDaysF"><span>' + es(t('conc')) + '</span><input type="number" id="vnPDays" min="1" value="5" inputmode="numeric"></label><label class="vn-fld w2"><span>' + es(t('name')) + '</span><input id="vnPN"></label></div>' +
      '<div class="vn-row"><label class="vn-fld"><span>' + es(t('startD')) + '</span><input type="date" id="vnPD" value="' + iso(now) + '"></label><label class="vn-fld"><span>' + es(t('time')) + '</span><input type="time" id="vnPT" value="' + hm(now) + '"></label></div>' +
      '<div class="vn-row"><button class="vn-btn" id="vnPGo" type="button">' + ic('go', 18) + es(t('go')) + '</button></div>') + rules;
  }
  var R = parCalc(P0), title = t(P0.mode === 'pari' ? 'mPari' : P0.mode === 'mana' ? 'mMana' : 'mPM');
  var cells = R.cells.map(function (c) {
    return '<button type="button" class="vn-nt' + (c.x ? ' x' : c.past ? ' c' : ' f') + (!c.x && c.ph === 'm' ? ' mn' : '') + (R.fin && c.d.getTime() === R.fin.getTime() ? ' last' : '') + '" data-k="' + c.k + '"><b>' + c.lbl + '</b>' + es(dts(c.d)) + '</button>';
  }).join('');
  return card('<div class="vn-ttl"><div class="vn-ic">' + ic('night', 22) + '</div><h2>' + es(title + (P0.n ? ' — ' + P0.n : '')) + '<small>' + es(f('began', full(new Date(P0.t)))) + '</small></h2></div>' +
      '<div class="vn-flex">' + ring(R.prog / R.need, R.done ? 'var(--vok)' : 'var(--vsaf)', R.prog, '/ ' + R.need + ' ' + t('nights'), 96) +
      '<div class="vn-goal sm"><div class="k">' + es(t(R.done ? 'done' : 'finAt')) + '</div><div class="t">' + es(R.fin ? full(R.fin) : '—') + '</div>' +
      (!R.done && R.fin ? '<div class="c">' + es(f('remain', dur(R.fin - now))) + '</div>' : '') + '</div></div>' +
      (R.pvEnd ? '<div class="vn-meta" style="margin-top:8px">' + es(f('pvEnd', full(R.pvEnd))) + '</div>' : '') +
      (R.restarts ? '<div class="vn-meta" style="color:var(--vbad)">' + es(f('rest', R.restarts)) + '</div>' : '') +
      '<div class="vn-nts" id="vnNts">' + cells + '</div>' +
      '<div class="vn-lg"><span><i class="c"></i>' + es(t('lgC')) + '</span><span><i></i>' + es(t('lgF')) + '</span><span><i class="x"></i>' + es(t('lgX')) + '</span>' + (P0.mode !== 'pari' ? '<span><i class="mn"></i>' + es(t('lgM')) + '</span>' : '') + '</div>' +
      (R.done && P0.mode !== 'pari' ? '<div class="vn-goal" style="margin-top:12px"><div class="t">' + es(t('abb')) + '</div><div class="k">' + es(t('abbD')) + '</div></div>' : '') +
      '<div class="vn-row"><button class="vn-btn ghost sm" id="vnPReset" type="button">' + es(t('pNew')) + '</button></div>') +
    card(head('flag', 'markH') + '<div class="vn-meta">' + es(t('markD')) + '</div>' +
      '<div class="vn-row"><label class="vn-fld w2"><span>' + es(t('markDate')) + '</span><input type="date" id="vnXD" value="' + iso(now) + '"></label><button class="vn-btn" id="vnXGo" type="button">' + ic('flag', 18) + es(t('mark')) + '</button></div>') + rules;
}
function bPar() {
  if ($('vnPMode')) {
    var mode = 'pari';
    $('vnPMode').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; mode = b.getAttribute('data-m'); [].forEach.call(this.children, function (c) { c.classList.toggle('on', c === b); }); $('vnPDaysF').style.display = mode === 'mana' ? 'none' : ''; };
    $('vnPGo').onclick = function () {
      var t0 = parse($('vnPD').value, $('vnPT').value), d = Math.max(1, parseInt($('vnPDays').value, 10) || 1); if (!t0) return;
      ls('vnPariv', { mode: mode, days: d, t: t0.getTime(), n: $('vnPN').value.trim(), x: {} }); render();
    };
    return;
  }
  function tog(k) { var P0 = ls('vnPariv'); P0.x = P0.x || {}; if (P0.x[k]) delete P0.x[k]; else P0.x[k] = 1; ls('vnPariv', P0); render(); }
  $('vnNts').onclick = function (e) { var c = e.target.closest('.vn-nt'); if (c) tog(c.getAttribute('data-k')); };
  $('vnXGo').onclick = function () {
    var v = $('vnXD').value; if (!v) return; var P0 = ls('vnPariv'); P0.x = P0.x || {};
    if (!P0.x[v]) { P0.x[v] = 1; ls('vnPariv', P0); toast(t('marked')); render(); }
  };
  $('vnPReset').onclick = function () { if (confirm(t('resetQ'))) { ls('vnPariv', null); render(); } };
}

/* ================================================================ 4. සත්තාහකරණීය */
/* වස් තත්ත්වය යෙදුමේ වස් දින අනුව: වස් එළැඹීමට පෙර → ඉතිරි කාලය; වස් අවසන් → "අවසන්"; වස් තුළ → ගණනය */
function vasState(kind, now) {
  var y = now.getFullYear(), V = vas(y), s = kind === 'early' ? V[0] : V[2], e = kind === 'early' ? V[1] : V[3];
  if (!s || !e) return { st: 'na' };
  var eEnd = addD(e, 1);                                     // පවාරණ දිනය අවසන් වන තුරු වස් කාලය
  if (now < s) return { st: 'before', s: s, e: e };
  if (now >= eEnd) { var N = vas(y + 1); return { st: 'after', s: s, e: e, ns: kind === 'early' ? N[0] : N[2] }; }
  return { st: 'in', s: s, e: e, left: Math.round((mid(e) - mid(now)) / DAY) };
}
function autoKind(now) {
  var V = vas(now.getFullYear());
  if (V[1] && V[3] && now >= addD(V[1], 1) && now < addD(V[3], 1)) return 'late';     // පෙරවස් පවාරණයෙන් පසු — පසුවස් පමණි
  if (V[0] && V[2] && now >= V[0] && now < V[2]) return 'early';
  return ls('vnSK') || 'early';
}
function rSat() {
  var now = new Date(), A0 = ls('vnSat'), kind = (A0 && A0.k) || ls('vnSK') || autoKind(now), S = vasState(kind, now);
  var seg = '<div class="vn-seg" id="vnSK"><button type="button" data-k="early" class="' + (kind === 'early' ? 'on' : '') + '">' + es(t('early')) + '</button><button type="button" data-k="late" class="' + (kind === 'late' ? 'on' : '') + '">' + es(t('late')) + '</button></div>';
  var rules = card(head('book', 'byTip') +
    pali('අනුජානාමි භික්ඛවෙ … සත්තාහකරණීයෙන පහිතෙ ගන්තුං, න ත්වෙව අප්පහිතෙ. සත්තාහං සන්නිවත්තො කාතබ්බො.', 'Anujānāmi bhikkhave … sattāhakaraṇīyena pahite gantuṃ, na tveva appahite. Sattāhaṃ sannivatto kātabbo.', 'srcMv') +
    '<ul class="vn-ul"><li>' + es(t('s1')) + '</li><li>' + es(t('s2')) + '</li><li><b>' + es(t('lt7')) + '</b></li></ul>');
  var body = '';
  if (A0) {                                                    /* --- සක්‍රීයයි --- */
    var t0 = new Date(A0.t), D = dawnsAfter(t0, 7), dead = D[6], tot = dead - t0, gone = Math.min(tot, Math.max(0, now - t0)), pc = gone / tot * 100;
    var SV = vasState(A0.k, t0), lt7 = SV.st === 'in' && SV.left < 7;
    var ticks = D.map(function (d, i) { return '<u class="' + (i === 6 ? 'g' : '') + (d <= now ? ' p' : '') + '" style="left:' + ((d - t0) / tot * 100).toFixed(2) + '%"><em>' + (i + 1) + '</em></u>'; }).join('');
    body = card(head('walk', 'sH', 'sD') +
      '<div class="vn-meta">' + es(f('leftAt', full(t0))) + ' · ' + es(t(A0.k)) + '</div>' +
      '<div class="vn-goal"><div class="k">' + es(t('dlK')) + '</div><div class="t">' + es(dtw(dead)) + '<br>' + es(f('befT', tm(dead))) + '</div>' +
      '<div class="c' + (now >= dead ? ' bad' : '') + '">' + es(now < dead ? f('remain', dur(dead - now)) : t('over')) + '</div><div class="k">' + es(t('d7n')) + '</div></div>' +
      '<div class="vn-prog"><div class="vn-bar"><i style="width:' + pc.toFixed(2) + '%"></i>' + ticks + '<b style="left:' + pc.toFixed(2) + '%"></b></div>' +
      '<div class="vn-pl"><span>' + es(t('tlDep')) + '</span><span>' + es(f('gone', dur(gone))) + '</span><span>7</span></div></div>' +
      (lt7 ? '<div class="vn-hl ok">✓ ' + es(t('lt7')) + '</div>' : '') +
      '<div class="vn-tl"><div class="p">' + es(t('tlDep')) + '<em>' + es(full(t0)) + '</em></div>' +
      D.map(function (d, i) { return '<div class="' + (i === 6 ? 'g' : d <= now ? 'p' : '') + '">' + es(i < 6 ? f('tlAway', i + 1) : t('tl7')) + '<em>' + es(full(d)) + '</em></div>'; }).join('') + '</div>' +
      '<div class="vn-row"><button class="vn-btn" id="vnSBack" type="button">' + ic('ok', 18) + es(t('back')) + '</button></div>');
  } else if (S.st === 'na') {
    body = card(head('walk', 'sH', 'sD') + seg + '<div class="vn-empty">' + es(t('noData')) + '</div>');
  } else if (S.st === 'before') {
    body = card(head('walk', 'sH', 'sD') + seg + '<div class="vn-goal"><div class="t">' + es(f('before', dur(S.s - now))) + '</div><div class="k">' + es(f('beginsOn', dtw(S.s))) + '</div></div>');
  } else if (S.st === 'after') {
    body = card(head('walk', 'sH', 'sD') + seg + '<div class="vn-goal"><div class="t">' + es(t('ended')) + '</div><div class="k">' + es(f('endedOn', dtw(S.e))) + '</div>' +
      (S.ns ? '<div class="c">' + es(f('nextOn', dtw(S.ns))) + '</div>' : '') + '</div>');
  } else {
    var D2 = dawnsAfter(now, 7);
    body = card(head('walk', 'sH', 'sD') + seg +
      '<div class="vn-st"><b>' + es(f('inV', t(kind), dt(S.e))) + '</b><span>' + es(f('dEnd', S.left)) + '</span></div>' +
      (S.left < 7 ? '<div class="vn-hl ok">✓ ' + es(t('lt7')) + '</div>' : '') +
      '<div class="vn-goal sm"><div class="k">' + es(t('dlK')) + '</div><div class="t">' + es(full(D2[6])) + '</div><div class="k">' + es(t('d7n')) + '</div></div>' +
      '<div class="vn-row"><button class="vn-btn big" id="vnSGo" type="button">' + ic('go', 20) + es(t('start')) + '</button></div>' +
      '<details class="vn-det"><summary>' + es(t('earlier')) + '</summary><div class="vn-row"><label class="vn-fld"><span>' + es(t('startD')) + '</span><input type="date" id="vnSD" value="' + iso(now) + '"></label><label class="vn-fld"><span>' + es(t('time')) + '</span><input type="time" id="vnST" value="' + hm(now) + '"></label><button class="vn-btn ghost" id="vnSSet" type="button">' + es(t('set')) + '</button></div></details>');
  }
  return body + rules;
}
function bSat() {
  if ($('vnSK')) $('vnSK').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; ls('vnSK', b.getAttribute('data-k')); render(); };
  var kind = function () { return ls('vnSK') || autoKind(new Date()); };
  if ($('vnSGo')) $('vnSGo').onclick = function () { ls('vnSat', { t: Date.now(), k: kind() }); render(); };
  if ($('vnSSet')) $('vnSSet').onclick = function () { var t0 = parse($('vnSD').value, $('vnST').value); if (t0 && t0 <= new Date()) { ls('vnSat', { t: t0.getTime(), k: kind() }); render(); } };
  if ($('vnSBack')) $('vnSBack').onclick = function () { if (confirm(t('backQ'))) { ls('vnSat', null); render(); } };
}

/* ================================================================ පිටුව */
var TABS = [['med', 'med', 'tMed', rMed, bMed], ['par', 'night', 'tPar', rPar, bPar], ['sat', 'walk', 'tSat', rSat, bSat], ['vas', 'vassa', 'tVas', rVas, bVas]];   /* වස් ගණන අවසානයට */
var P = null, pushed = false;
var CSS = '#vnOverlay{--vbg:#f7efe2;--vcard:rgba(255,252,246,.94);--vc2:#fbf2e2;--vtx:#2b1a0e;--vtx2:#5d4030;--vmu:#8d7262;--vbd:#ead7b8;--vrobe:#b4471a;--vsaf:#e8902b;--vgold:#c9971c;--vgold2:#f3c75a;--vmar:#7a2614;--vok:#2f7d4f;--vwarn:#c27a06;--vbad:#b42318;--vsh:0 10px 28px rgba(107,29,20,.11),0 2px 6px rgba(107,29,20,.07);' +
  'position:fixed;left:0;top:0;right:0;bottom:0;z-index:3200;display:none;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:linear-gradient(180deg,#f3dcc2 0%,#f8efe3 22%,var(--vbg) 100%);color:var(--vtx);font-family:"Noto Serif","Noto Serif Sinhala","Noto Serif Devanagari","Noto Sans Myanmar","Noto Sans Thai","Noto Serif SC",serif;line-height:1.7}' +
  'body.dark-mode #vnOverlay{--vcard:rgba(14,20,52,.7);--vc2:rgba(255,255,255,.05);--vtx:#e8ecf8;--vtx2:#c9d0ea;--vmu:#9ea8cc;--vbd:rgba(242,212,120,.24);--vrobe:#f08a46;--vsaf:#f3a54a;--vgold:#e7b947;--vgold2:#ffd977;--vmar:#ffc7a8;--vok:#5fd08e;--vwarn:#f2b441;--vbad:#ff7a6b;--vsh:0 8px 28px rgba(0,0,0,.45);background:radial-gradient(ellipse at 50% 0%,#1b2554 0%,#0b1030 45%,#04061a 100%)}' +
  '#vnOverlay *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}#vnOverlay button,#vnOverlay input{font-family:inherit;font-size:inherit;color:inherit}' +
  '.vn-wrap{position:relative;max-width:760px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top,0px)) 14px calc(40px + env(safe-area-inset-bottom,0px))}' +
  '.vn-hero{position:relative;overflow:hidden;text-align:center;color:#fff7ea;border-radius:26px;padding:18px 14px 16px;margin:0 0 12px;box-shadow:0 12px 30px rgba(90,25,10,.3);background:radial-gradient(120% 95% at 50% 0%,#e98b2e 0%,#c3561c 40%,#8a2a14 75%,#4a120b 100%)}' +
  '.vn-hero:before{content:"";position:absolute;inset:0;opacity:.16;background:repeating-linear-gradient(115deg,rgba(255,255,255,.55) 0 2px,transparent 2px 26px),repeating-linear-gradient(65deg,rgba(0,0,0,.35) 0 1px,transparent 1px 34px)}.vn-hero>*{position:relative}' +
  '.vn-back{position:absolute;left:12px;top:12px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.16);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}' +
  '.vn-wheel{width:52px;height:52px;display:block;margin:0 auto 2px;filter:drop-shadow(0 0 12px rgba(255,214,120,.8));animation:vnSpin 60s linear infinite}@keyframes vnSpin{to{transform:rotate(360deg)}}' +
  '.vn-hero h1{margin:0 50px;font-size:1.45rem;font-weight:800;line-height:1.3;text-shadow:0 2px 10px rgba(0,0,0,.35)}.vn-hero p{margin:6px 8px 0;font-size:.86rem;opacity:.93;line-height:1.5}' +
  '.vn-pills{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}.vn-pill{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:30px;padding:4px 12px;font-size:.8rem}' +
  '.vn-tabs{position:sticky;top:0;z-index:5;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -14px 12px;padding:8px 14px;background:linear-gradient(var(--vbg) 72%,transparent)}body.dark-mode .vn-tabs{background:linear-gradient(#0b1030 72%,transparent)}.vn-tabs::-webkit-scrollbar{display:none}' +
  '.vn-tab{flex:1 0 auto;min-width:92px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 10px 7px;border-radius:16px;border:1.5px solid var(--vbd);background:var(--vcard);cursor:pointer;color:var(--vrobe)}' +
  '.vn-tab b{font-size:.78rem;color:var(--vtx2);white-space:nowrap}.vn-tab.on{background:linear-gradient(140deg,var(--vrobe),var(--vsaf));border-color:var(--vgold2);color:#fff;box-shadow:0 6px 16px rgba(180,71,26,.35)}.vn-tab.on b{color:#fff}' +
  '.vn-card.na{animation:none}.vn-card{background:var(--vcard);border:1px solid var(--vbd);border-radius:22px;box-shadow:var(--vsh);padding:16px 14px;margin:0 0 14px;animation:vnUp .3s ease}@keyframes vnUp{from{opacity:0;transform:translateY(6px)}}' +
  '.vn-ttl{display:flex;align-items:center;gap:11px;margin:0 0 12px}.vn-ic{width:40px;height:40px;flex:none;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(140deg,var(--vrobe),var(--vsaf))}' +
  '.vn-ttl h2{margin:0;font-size:1.1rem;line-height:1.35;color:var(--vmar)}.vn-ttl small{display:block;font-size:.76rem;font-weight:500;color:var(--vmu)}' +
  '.vn-row{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-top:10px}.vn-fld{flex:1 1 130px;display:flex;flex-direction:column;gap:3px}.vn-fld.w2{flex:3 1 180px}.vn-fld span{font-size:.74rem;font-weight:700;color:var(--vtx2)}' +
  '.vn-fld input{width:100%;min-height:42px;padding:8px 11px;border-radius:12px;border:1.5px solid var(--vbd);background:var(--vc2);outline:none}.vn-fld input:focus{border-color:var(--vsaf)}body.dark-mode .vn-fld input{color-scheme:dark}' +
  '.vn-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:42px;padding:9px 16px;border-radius:14px;border:0;cursor:pointer;font-weight:800;color:#fff;background:linear-gradient(140deg,var(--vrobe),var(--vsaf));box-shadow:0 4px 12px rgba(180,71,26,.3)}' +
  '.vn-btn.ghost{background:var(--vc2);color:var(--vrobe);border:1.5px solid var(--vbd);box-shadow:none}.vn-btn.sm{min-height:34px;padding:5px 12px;font-size:.82rem}.vn-btn.big{flex:1;min-height:54px;font-size:1.05rem;border-radius:18px}.vn-btn:active{transform:scale(.97)}' +
  '.vn-seg{display:flex;background:var(--vc2);border:1.5px solid var(--vbd);border-radius:14px;padding:3px;gap:3px;margin-bottom:4px}.vn-seg button{flex:1;border:0;background:none;padding:7px 8px;border-radius:11px;cursor:pointer;font-weight:700;font-size:.82rem;color:var(--vtx2)}.vn-seg button.on{background:var(--vrobe);color:#fff}' +
  '.vn-meds{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.vn-med{border:1.5px solid var(--vbd);background:var(--vc2);border-radius:14px;padding:7px 2px 5px;text-align:center;cursor:pointer;color:var(--vtx)}' +
  '.vn-med i{display:block;width:26px;height:26px;margin:0 auto 2px;border-radius:50%;box-shadow:inset 0 -3px 6px rgba(0,0,0,.18),0 2px 4px rgba(0,0,0,.12)}.vn-med b{display:block;font-size:.72rem;line-height:1.3}.vn-med small{display:block;font-size:.62rem;color:var(--vmu)}' +
  '.vn-med.on{border-color:var(--vrobe);background:linear-gradient(160deg,var(--vc2),rgba(232,144,43,.2));transform:translateY(-2px)}' +
  '.vn-prev{margin-top:10px;display:grid;gap:6px}.vn-prev div{display:flex;flex-direction:column;padding:7px 11px;border-radius:12px;background:var(--vc2);border:1px solid var(--vbd)}.vn-prev span{font-size:.72rem;color:var(--vmu);font-weight:700}.vn-prev b{font-size:.9rem}.vn-prev .bad b{color:var(--vbad)}' +
  '.vn-hl{margin-top:12px;padding:11px 13px;border-radius:14px;font-size:.88rem;line-height:1.8;border:1.5px solid var(--vgold);border-left-width:6px;background:linear-gradient(135deg,rgba(243,199,90,.32),rgba(243,199,90,.08));color:var(--vtx)}.vn-hl b{color:var(--vmar)}' +
  '.vn-hl.ok{border-color:var(--vok);background:linear-gradient(135deg,rgba(47,125,79,.2),rgba(47,125,79,.05))}' +
  '.vn-item,.vn-monk{position:relative;display:flex;gap:12px;align-items:center;border:1px solid var(--vbd);background:var(--vc2);border-radius:18px;padding:12px 40px 12px 12px;margin:10px 0}' +
  '.vn-item.st-warn{border-color:var(--vwarn)}.vn-item.st-bad{border-color:var(--vbad);background:linear-gradient(160deg,var(--vc2),rgba(180,35,24,.12))}.vn-inf{flex:1;min-width:0}.vn-inf h3{margin:0;font-size:1rem;line-height:1.35}.vn-inf h3 small{color:var(--vmu);font-weight:500}' +
  '.vn-dot{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px}.vn-meta{font-size:.78rem;color:var(--vmu);line-height:1.55;margin-top:2px}.vn-due{font-size:.82rem;margin-top:4px;line-height:1.6}' +
  '.vn-x{position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;border:1px solid var(--vbd);background:var(--vcard);cursor:pointer;display:grid;place-items:center;color:var(--vmu);padding:0;font-size:.8rem}.vn-ring{flex:none}' +
  '.vn-dots{display:flex;gap:3px;margin-top:8px}.vn-dots span{flex:1;height:16px;border-radius:5px;background:var(--vbd);display:grid;place-items:center}.vn-dots i{font-style:normal;font-size:.6rem;font-weight:800;color:var(--vmu)}' +
  '.vn-dots span.d{background:var(--vsaf)}.vn-dots span.d i{color:#fff}.vn-dots span.n{box-shadow:0 0 0 2px var(--vgold)}.vn-dots span.x{background:rgba(180,35,24,.2)}.vn-dots span.x i{color:var(--vbad)}.st-bad .vn-dots span.d{background:var(--vbad)}.vn-dots span.x.d i,.st-bad .vn-dots span.d i{color:#fff}' +
  '.vn-tag{display:inline-block;font-size:.7rem;font-weight:800;border-radius:20px;padding:1px 9px;margin:3px 4px 0 0}.vn-tag.ok{background:rgba(47,125,79,.16);color:var(--vok)}.vn-tag.warn{background:rgba(194,122,6,.16);color:var(--vwarn)}.vn-tag.bad{background:rgba(180,35,24,.16);color:var(--vbad)}.vn-tag.g{background:rgba(201,151,28,.2);color:var(--vgold)}' +
  '.vn-tw{overflow-x:auto;margin:0 -4px;-webkit-overflow-scrolling:touch}.vn-tb{width:100%;border-collapse:separate;border-spacing:0;font-size:.78rem;line-height:1.45;border:1px solid var(--vbd);border-radius:14px;overflow:hidden}' +
  '.vn-tb th{background:linear-gradient(140deg,var(--vrobe),var(--vsaf));color:#fff;font-weight:800;font-size:.68rem;line-height:1.3;padding:7px 3px;text-align:center}' +
  '.vn-tb td{padding:7px 3px;border-top:1px solid var(--vbd);text-align:center;vertical-align:middle;background:var(--vc2)}.vn-tb tr:nth-child(even) td{background:var(--vcard)}' +
  '.vn-tb td.n{color:var(--vmu);font-weight:800}.vn-tb td.nm{text-align:left;font-weight:700;min-width:80px}.vn-tb td.v{font-size:1.15rem;font-weight:800;color:var(--vrobe)}.vn-tb td:nth-child(3),.vn-tb td:nth-child(4){white-space:nowrap}' +
  '.vn-gb{display:inline-block;padding:3px 6px;border-radius:8px;font-size:.74rem;font-weight:800;border:1.5px solid;white-space:nowrap}.vn-gb.warn{color:var(--vwarn);border-color:var(--vwarn);background:rgba(194,122,6,.1)}.vn-gb.ok{color:var(--vok);border-color:var(--vok);background:rgba(47,125,79,.1)}' +
  '.vn-gb.g{color:var(--vgold);border-color:var(--vgold);background:rgba(201,151,28,.14)}.vn-gb.mt{color:#fff;border-color:#7a2614;background:linear-gradient(140deg,#7a2614,var(--vrobe))}.vn-x.in{position:static;width:24px;height:24px;font-size:.7rem}' +
  '.vn-rank{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#fff;background:linear-gradient(140deg,#7a2614,var(--vrobe));border:2px solid var(--vgold2)}' +
  '.vn-vno{flex:none;text-align:center;min-width:56px}.vn-vno b{display:block;font-size:1.6rem;line-height:1;color:var(--vrobe)}.vn-vno span{font-size:.7rem;color:var(--vmu);font-weight:700}' +
  '.vn-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:6px}.vn-kv div{background:var(--vc2);border:1px solid var(--vbd);border-radius:14px;padding:8px 11px}.vn-kv span{display:block;font-size:.72rem;color:var(--vmu);font-weight:700}.vn-kv b{font-size:.96rem}' +
  '.vn-ul{margin:8px 0 0;padding-left:20px;font-size:.84rem;line-height:1.8;color:var(--vtx2)}.vn-ul li{margin-bottom:4px}' +
  '.vn-pali{font-weight:600;color:var(--vmar);background:var(--vc2);border-left:4px solid var(--vgold);border-radius:0 12px 12px 0;padding:9px 12px;margin:8px 0;font-size:.92rem;line-height:1.95}.vn-pali small{display:block;font-weight:500;color:var(--vmu);font-size:.74rem;margin-top:2px}.vn-pali.sm{font-size:.8rem}' +
  '.vn-empty{text-align:center;color:var(--vmu);padding:16px 8px;font-size:.88rem}' +
  '.vn-goal{text-align:center;padding:14px 10px;margin-top:12px;border-radius:18px;border:1.5px solid var(--vgold);background:radial-gradient(120% 120% at 50% 0%,rgba(243,199,90,.35),transparent 70%),var(--vc2)}' +
  '.vn-goal .k{font-size:.78rem;font-weight:700;color:var(--vtx2)}.vn-goal .t{font-size:1.35rem;font-weight:800;color:var(--vmar);line-height:1.4}.vn-goal .c{font-size:.9rem;font-weight:800;color:var(--vrobe)}.vn-goal .c.bad{color:var(--vbad)}' +
  '.vn-goal.sm{margin-top:0}.vn-goal.sm .t{font-size:1rem}.vn-flex{display:flex;gap:14px;align-items:center}.vn-flex .vn-goal{flex:1}' +
  '.vn-st{display:flex;flex-direction:column;gap:2px;padding:10px 12px;margin:8px 0 10px;border-radius:14px;background:rgba(47,125,79,.12);border:1px solid var(--vok)}.vn-st b{color:var(--vok)}.vn-st span{font-size:.82rem;color:var(--vtx2)}' +
  '.vn-prog{margin:16px 2px 4px}.vn-bar{position:relative;height:14px;border-radius:8px;background:var(--vbd);margin-top:18px}.vn-bar>i{position:absolute;left:0;top:0;bottom:0;border-radius:8px;background:linear-gradient(90deg,var(--vok),var(--vgold2),var(--vsaf));transition:width .6s}' +
  '.vn-bar u{position:absolute;top:-4px;width:2px;height:22px;margin-left:-1px;background:var(--vtx2);opacity:.45}.vn-bar u.p{opacity:.9}.vn-bar u.g{width:4px;margin-left:-2px;background:var(--vbad);opacity:1}' +
  '.vn-bar u em{position:absolute;top:-17px;left:50%;transform:translateX(-50%);font-style:normal;font-size:.64rem;font-weight:800;color:var(--vmu)}.vn-bar u.g em{color:var(--vbad)}' +
  '.vn-bar>b{position:absolute;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff;border:4px solid var(--vrobe);box-shadow:0 0 0 4px rgba(232,144,43,.3);animation:vnPulse 2s ease-in-out infinite}@keyframes vnPulse{50%{box-shadow:0 0 0 8px rgba(232,144,43,.1)}}' +
  '.vn-pl{display:flex;justify-content:space-between;font-size:.72rem;color:var(--vmu);margin-top:6px}' +
  '.vn-tl{position:relative;margin:14px 0 0 6px;padding-left:22px}.vn-tl:before{content:"";position:absolute;left:7px;top:6px;bottom:6px;width:2px;background:linear-gradient(var(--vsaf),var(--vgold))}' +
  '.vn-tl div{position:relative;padding:3px 0 7px;font-size:.84rem}.vn-tl div:before{content:"";position:absolute;left:-21px;top:9px;width:12px;height:12px;border-radius:50%;background:var(--vcard);border:2.5px solid var(--vsaf)}' +
  '.vn-tl div.p:before{background:var(--vsaf)}.vn-tl div.g{font-weight:800;color:var(--vmar)}.vn-tl div.g:before{width:16px;height:16px;left:-23px;top:7px;background:var(--vgold2);border-color:var(--vgold);box-shadow:0 0 10px var(--vgold2)}.vn-tl em{display:block;font-style:normal;color:var(--vmu);font-size:.76rem;font-weight:500}' +
  '.vn-nts{display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:6px;margin-top:12px}.vn-nt{border:1.5px solid var(--vbd);border-radius:12px;padding:5px 2px;text-align:center;font-size:.66rem;line-height:1.35;cursor:pointer;background:var(--vc2);color:var(--vtx)}' +
  '.vn-nt b{display:block;font-size:.95rem}.vn-nt.c{background:linear-gradient(150deg,rgba(47,125,79,.24),rgba(47,125,79,.08));border-color:var(--vok)}.vn-nt.mn{border-color:var(--vgold);background-image:linear-gradient(150deg,rgba(201,151,28,.3),transparent)}.vn-nt.mn.c{background-image:linear-gradient(150deg,rgba(201,151,28,.45),rgba(47,125,79,.15))}' +
  '.vn-nt.x{background:repeating-linear-gradient(45deg,rgba(180,35,24,.14) 0 6px,transparent 6px 12px);border-color:var(--vbad);color:var(--vbad)}.vn-nt.f{opacity:.85}.vn-nt.last{box-shadow:0 0 0 2px var(--vgold2)}' +
  '.vn-lg{display:flex;gap:12px;flex-wrap:wrap;font-size:.72rem;color:var(--vmu);margin-top:8px}.vn-lg i{display:inline-block;width:11px;height:11px;border-radius:3px;vertical-align:-1px;margin-right:4px;border:1.5px solid var(--vbd)}.vn-lg i.c{border-color:var(--vok);background:rgba(47,125,79,.25)}.vn-lg i.x{border-color:var(--vbad)}.vn-lg i.mn{border-color:var(--vgold);background:rgba(201,151,28,.3)}' +
  '.vn-det{margin-top:12px}.vn-det summary{cursor:pointer;font-weight:700;color:var(--vrobe);font-size:.84rem}' +
  '#vnToast{position:fixed;left:50%;bottom:calc(28px + env(safe-area-inset-bottom,0px));transform:translateX(-50%) translateY(30px);opacity:0;background:#7a2614;color:#fff;padding:9px 18px;border-radius:30px;font-size:.85rem;transition:.25s;z-index:10;pointer-events:none}#vnToast.on{opacity:1;transform:translateX(-50%)}' +
  '@media (max-width:370px){.vn-meds b{font-size:.64rem}.vn-tab{min-width:84px}}';
function css() { if ($('vnStyle')) return; var s = doc.createElement('style'); s.id = 'vnStyle'; s.textContent = CSS; doc.head.appendChild(s); }
var WHEEL = '<svg class="vn-wheel" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#ffe7a8" stroke-width="4"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="10"/><path stroke-width="3" d="M50 6v34M50 60v34M6 50h34M60 50h34M18.9 18.9l24 24M57.1 57.1l24 24M81.1 18.9l-24 24M42.9 57.1l-24 24"/></g><circle cx="50" cy="50" r="4" fill="#ffe7a8"/></svg>';

function html(tab) {
  var l = loc(), nm = localStorage.getItem('userLocName') || '';
  return '<div class="vn-wrap"><header class="vn-hero"><button class="vn-back" id="vnBack" type="button" aria-label="Back">' + ic('chev', 24) + '</button>' + WHEEL +
    '<h1>' + es(t('title')) + '</h1><p>' + es(t('sub')) + '</p><div class="vn-pills"><span class="vn-pill">' + ic('pin', 15) + es(l.ok ? (nm || l.lat.toFixed(3) + '°, ' + l.lng.toFixed(3) + '°') : t('locNot')) + '</span>' +
    '<span class="vn-pill">' + ic('dawn', 15) + es(f('dawnToday', tm(dawnOf(new Date())))) + '</span></div></header>' +
    '<nav class="vn-tabs">' + TABS.map(function (x) { return '<button type="button" class="vn-tab' + (x === tab ? ' on' : '') + '" data-t="' + x[0] + '">' + ic(x[1], 24) + '<b>' + es(t(x[2])) + '</b></button>'; }).join('') + '</nav>' +
    '<main>' + tab[3]() + '</main></div><div id="vnToast"></div>';
}
function bindAll(tab) {
  $('vnBack').onclick = close;
  P.ov.querySelector('.vn-tabs').onclick = function (e) { var b = e.target.closest('.vn-tab'); if (!b) return; P.tab = b.getAttribute('data-t'); ls('vnTab', P.tab); render(); };
  tab[4]();
}
/* silent = true: කාලය අනුව යාවත්කාලීනය — පිටුව නැවත නොඅඳී, වෙනස් වූ කාඩ්පත් පමණක් (සජීවිකරණයකින් තොරව) මාරු කරයි;
   ටයිප් කළ අගයන්, විවෘත කළ කොටස් සහ scroll ස්ථානය එලෙසම රැඳේ */
function render(silent) {
  if (!P || !P.open) return;
  var ov = P.ov, tab = TABS.filter(function (x) { return x[0] === P.tab; })[0] || TABS[0];
  ov.lang = L();
  if (!silent || !ov.querySelector('.vn-wrap')) { var y = ov.scrollTop; ov.innerHTML = html(tab); bindAll(tab); ov.scrollTop = y; return; }
  var tmp = doc.createElement('div'); tmp.innerHTML = html(tab);
  var oldH = ov.querySelector('.vn-hero'), newH = tmp.querySelector('.vn-hero');
  if (oldH.outerHTML !== newH.outerHTML) oldH.parentNode.replaceChild(newH, oldH);
  var om = ov.querySelector('main'), nm = tmp.querySelector('main'), os = om.children, ns = nm.children, changed = false;
  if (os.length !== ns.length) { om.parentNode.replaceChild(nm, om); [].forEach.call(nm.children, function (c) { c.classList.add('na'); }); changed = true; }
  else for (var i = ns.length - 1; i >= 0; i--) {
    var o = os[i], n = ns[i]; if (o.outerHTML === n.outerHTML) continue;
    [].forEach.call(o.querySelectorAll('input[id]'), function (inp) { var m = n.querySelector('#' + inp.id); if (m) m.value = inp.value; });
    [].forEach.call(o.querySelectorAll('details'), function (d, k) { var m = n.querySelectorAll('details')[k]; if (m) m.open = d.open; });
    if (o.outerHTML === n.outerHTML) continue;
    n.classList.add('na'); om.replaceChild(n, o); changed = true;
  }
  bindAll(tab);
}
function onKey(e) { if (e.key === 'Escape') close(); }
/* Back: මෙම පිටුව පමණක් වසයි (sunpage.js onPop() history.state.sp පරීක්ෂා කර අරුණ පිටුව විවෘතවම තබයි) */
function onPop() { if (pushed && !(history.state && history.state.vn)) { pushed = false; hide(); } }
function hide() { if (!P) return; P.open = false; clearInterval(P.iv); P.ov.style.display = 'none'; doc.removeEventListener('keydown', onKey); }
function close() { if (pushed) history.back(); else hide(); }
function open() {
  css();
  var ov = $('vnOverlay'); if (!ov) { ov = doc.createElement('div'); ov.id = 'vnOverlay'; doc.body.appendChild(ov); }
  P = { ov: ov, open: true, tab: ls('vnTab') || 'med', iv: 0, auto: false };
  ov.style.display = 'block'; ov.scrollTop = 0; doc.addEventListener('keydown', onKey);
  try { history.pushState({ vn: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
  render();
  P.iv = setInterval(function () { if (doc.hidden || !P.open) return; var a = doc.activeElement; if (a && P.ov.contains(a) && /INPUT|SELECT/.test(a.tagName)) return; render(true); }, 30000);
}
W.addEventListener('popstate', onPop);
W.openVinaya = function () { try { open(); } catch (e) { console.error('vinaya:', e); if (P) hide(); } };
})();
