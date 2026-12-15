/* =====================================================================
   patthana-data.js  —  සජ්ඣායනය (Chanting) මොඩියුලය: සමන්ත පට්ඨාන
   ---------------------------------------------------------------------
   * chanting.js විසින් අදාළ tab එක පළමුවරට විවෘත කරන විට පමණක් load කරයි.
   * අලුත් සූත්‍රයක් එක් කිරීමට items තුළට එක් වස්තුවක් (object) එක් කරන්න:
       { id, num?, short?, group?, name:{si,en,tr?}, sub?, pali, translit?, sinhala?, english?, gatha? }
       - pali      : සිංහල අකුරින් පාළි   (සිංහල තිරයේ පෙන්වයි)
       - translit  : Roman / IAST පාළි    (English තිරයේ පෙන්වයි)
       - sinhala   : සිංහල අර්ථය   - english : English meaning   - gatha : ගාථාව
       * pali / translit / sinhala / english: වාක්‍යයක් බැගින් \n\n මගින් වෙන් කර, එකින් එක ගැළපේ —
         පිටුව යටින් ඇති පාවෙන "තේරුම" බොත්තම එබූ විට එක් එක් පාළි වාක්‍යය යටින් එහි තේරුම පෙන්වයි.
   ===================================================================== */
(window.ChantingModules = window.ChantingModules || {}).patthana = {
 "id": "patthana",
 "meaningInline": true,
  "hidePaliLabel": true, 
 "intro": {
  "pali": "නමො තස්ස භගවතො අරහතො සම්මාසම්බුද්ධස්ස පට්ඨානදෙසකස්ස !!!",
  "translit": "Namo tassa bhagavato arahato sammāsambuddhassa paṭṭhānadesakassa !!!",
  "si": [
   "අනන්ත නය සමන්නාගත සමන්ත පට්ඨාන මහා ප්‍රකරණය දේශනා කොට වදාලා වූ ඒ භාග්‍යවත් වූ අරහත් වූ සම්මා සම්බුදුරජාණන් වහන්සේට නමස්කාර වේවා "
  ],
  "en": [
   "Homage to the Arahant, the Fully Enlightened One, who taught the great Samanta Paṭṭhāna Prakaraṇa endowed with infinite modes of conditionality."
  ]
 },
 "vandana": {
  "pali": "විචිත්ත මති ගම්භීර මනන්ත නය මණ්ඩිතං පට්ඨානං සම්මසන්තස්ස විමලාමිත බුද්ධියා \n\nයස්ස දෙහා නික්ඛමිංසු සුභා ඡබ්බණ්ණ රංසියො\nනීල පීතා රත්ත සෙතා මඤ්ඡිට්ඨා ව පභස්සරා\n\nතං ලොකනාථං සුගතං ධම්මඤ්ච ජින සෙවිතං \nසංඝං නිරංගණං සෙට්ඨං නමාමි සිරසාදරං.",
  "translit": "Vicitta mati gambhīra mananta naya maṇḍitaṃ paṭṭhānaṃ sammasantassa vimalāmita buddhiyā \n\nYassa dehā nikkhamiṃsu subhā chabbaṇṇa raṃsiyo\nnīla pītā ratta setā mañjiṭṭhā va pabhassarā\n\nTaṃ lokanāthaṃ sugataṃ  dhammañca jina sevitaṃ \nsaṅghaṃ niraṅgaṇaṃ seṭṭhaṃ namāmi sirasādaraṃ."
 },
 "paccayaList": {
  "pali": "හෙතුපච්චයො, ආරම්මණපච්චයො, අධිපතිපච්චයො, අනන්තරපච්චයො, සමනන්තරපච්චයො, සහජාතපච්චයො, අඤ්ඤමඤ්ඤපච්චයො, නිස්සයපච්චයො, උපනිස්සයපච්චයො, පුරෙජාතපච්චයො, පච්ඡාජාතපච්චයො, ආසෙවනපච්චයො, කම්මපච්චයො, විපාකපච්චයො, ආහාරපච්චයො, ඉන්ද්‍රියපච්චයො, ඣානපච්චයො, මග්ගපච්චයො, සම්පයුත්තපච්චයො, විප්පයුත්තපච්චයො, අත්ථිපච්චයො, නත්ථිපච්චයො, විගතපච්චයො, අවිගතපච්චයො'ති.",
  "translit": "Hetupaccayo, Ārammaṇapaccayo, Adhipatipaccayo, Anantarapaccayo, Samanantarapaccayo, Sahajātapaccayo, Aññamaññapaccayo, Nissayapaccayo, Upanissayapaccayo, Purejātapaccayo, Pacchājātapaccayo, Āsevanapaccayo, Kammapaccayo, Vipākapaccayo, Āhārapaccayo, Indriyapaccayo, Jhānapaccayo, Maggapaccayo, Sampayuttapaccayo, Vippayuttapaccayo, Atthipaccayo, Natthipaccayo, Vigatapaccayo, Avigatapaccayo'ti."
 },
 "items": [
  {
   "id": "p1",
   "num": "1",
   "name": {
    "si": "හෙතුපච්චයො'ති",
    "tr": "Hetu paccayo'ti",
    "en": "Hetupaccayo'ti"
   },
   "pali": "හෙතූ හෙතුසම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං හෙතුපච්චයෙන පච්චයො.",
   "translit": "Hetū hetusampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ hetupaccayena paccayo.",
   "sinhala": "හේතූහු හේතුසම්ප්‍රයුක්ත ධර්මයන්ටද ඒ නිසා හටගන්නා වූ රූපයන්ටද හේතු ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The roots are related to the states associated with them and to the matter produced by them by way of root condition.",
   "gatha": "හෙතු පච්චය ඤාණෙන\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "හෙතු",
   "shortEn": "Hetu",
   "gathaTr": "Hetu paccaya ñāṇena\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p2",
   "num": "2",
   "name": {
    "si": "ආරම්මණපච්චයො'ති",
    "tr": "Ārammaṇa paccayo'ti",
    "en": "Ārammaṇapaccayo'ti"
   },
   "pali": "රූපායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ආරම්මණපච්චයෙන පච්චයො.\n\nසද්දායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ආරම්මණපච්චයෙන පච්චයො.\n\nගන්ධායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ආරම්මණපච්චයෙන පච්චයො.\n\nරසායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ආරම්මණපච්චයෙන පච්චයො.\n\nඵොට්ඨබ්බායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ආරම්මණපච්චයෙන පච්චයො.\n\nරූපායතනං, සද්දායතනං, ගන්ධායතනං, රසායතනං, ඵොට්ඨබ්බායතනං මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ආරම්මණපච්චයෙන පච්චයො.\n\nසබ්බෙ ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ආරම්මණපච්චයෙන පච්චයො.\n\nයං යං ධම්මං ආරබ්භ යෙ යෙ ධම්මා උප්පජ්ජන්ති චිත්තචෙතසිකා ධම්මා, තෙ තෙ ධම්මා තෙසං තෙසං ධම්මානං ආරම්මණපච්චයෙන පච්චයො.",
   "translit": "Rūpāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ ārammaṇapaccayena paccayo.\n\nSaddāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ ārammaṇapaccayena paccayo.\n\nGandhāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ ārammaṇapaccayena paccayo.\n\nRasāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ ārammaṇapaccayena paccayo.\n\nPhoṭṭhabbāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ ārammaṇapaccayena paccayo.\n\nRūpāyatanaṃ, saddāyatanaṃ, gandhāyatanaṃ, rasāyatanaṃ, phoṭṭhabbāyatanaṃ manodhātuyā taṃ sampayuttakānañca dhammānaṃ ārammaṇapaccayena paccayo.\n\nSabbe dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ ārammaṇapaccayena paccayo.\n\nYaṃ yaṃ dhammaṃ ārabbha ye ye dhammā uppajjanti cittacetasikā dhammā, te te dhammā tesaṃ tesaṃ dhammānaṃ ārammaṇapaccayena paccayo.",
   "sinhala": "රූපායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසද්දායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nගන්ධායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරසායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඵොට්ඨබ්බායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපායතනය, සද්දායතනය, ගන්ධායතනය, රසායතනය, ඵොට්ඨබ්බායතනය මනෝධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසියළු ධර්මයෝ මනෝවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් යම් ධර්මයක් අරමුණු කොට යම් යම් චිත්ත චෛතසික ධර්ම උපදිත්ද ඒ ඒ අරමුණ ඒ ඒ ධර්මයන්ට ආරම්මණ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The visible-form base is related to the eye-consciousness element and to the states associated with it by way of object condition.\n\nThe sound base is related to the ear-consciousness element and to the states associated with it by way of object condition.\n\nThe odour base is related to the nose-consciousness element and to the states associated with it by way of object condition.\n\nThe flavour base is related to the tongue-consciousness element and to the states associated with it by way of object condition.\n\nThe tangible base is related to the body-consciousness element and to the states associated with it by way of object condition.\n\nThe visible-form, sound, odour, flavour and tangible bases are related to the mind element and to the states associated with it by way of object condition.\n\nAll states are related to the mind-consciousness element and to the states associated with it by way of object condition.\n\nWhatever states, consciousness and mental factors, arise taking whatever state as object, that state is related to those states by way of object condition.",
   "gatha": "ආරම්මණ ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "ආරම්මණ",
   "shortEn": "Ārammaṇa",
   "gathaTr": "Ārammaṇa ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p3",
   "num": "3",
   "name": {
    "si": "අධිපතිපච්චයො'ති",
    "tr": "Adhipati paccayo'ti",
    "en": "Adhipatipaccayo'ti"
   },
   "pali": "ඡන්දාධිපති ඡන්දසම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං අධිපතිපච්චයෙන පච්චයො.\n\nවිරියාධිපති විරියසම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං අධිපතිපච්චයෙන පච්චයො.\n\nචිත්තාධිපති චිත්තසම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං අධිපතිපච්චයෙන පච්චයො.\n\nවීමංසාධිපති වීමංසසම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං අධිපතිපච්චයෙන පච්චයො.\n\nයං යං ධම්මං ගරුං කත්වා යෙ යෙ ධම්මා උප්පජ්ජන්ති චිත්තචෙතසිකා ධම්මා, තෙ තෙ ධම්මා තෙසං තෙසං ධම්මානං අධිපතිපච්චයෙන පච්චයො.",
   "translit": "Chandādhipati chandasampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ adhipatipaccayena paccayo.\n\nViriyādhipati viriyasampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ adhipatipaccayena paccayo.\n\nCittādhipati cittasampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ adhipatipaccayena paccayo.\n\nVīmaṃsādhipati vīmaṃsasampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ adhipatipaccayena paccayo.\n\nYaṃ yaṃ dhammaṃ garuṃ katvā ye ye dhammā uppajjanti cittacetasikā dhammā, te te dhammā tesaṃ tesaṃ dhammānaṃ adhipatipaccayena paccayo.",
   "sinhala": "ඡන්දාධිපතිය ඡන්දය යෙදුන ධර්මයන්ටද ඒ නිසා උපදින රූපයන්ටද අධිපති ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nවිරියාධිපති වීරිය යෙදුන ධර්මයන්ටද ඒ නිසා උපදින රූපයන්ටද අධිපති ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචිත්තාධිපතිය චිත්තසම්ප්‍රයුක්ත ධර්මයන්ටද ඒ නිසා උපදින රූපයන්ටද අධිපති ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nවීමංසාධිපතිය වීමංසසම්ප්‍රයුක්ත ධර්මයන්ටද ඒ නිසා උපදින රූපයන්ටද අධිපති ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් යම් ධර්මයක් ගරු කොට යම් යම් චිත්ත චෛතසික ධර්ම උපදිත්ද ඒ ඒ අරමුණ ඒ ඒ ධර්මයන්ට අධිපති ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Desire as predominance is related to the states associated with desire and to the matter produced by them by way of predominance condition.\n\nEnergy as predominance is related to the states associated with energy and to the matter produced by them by way of predominance condition.\n\nConsciousness as predominance is related to the states associated with consciousness and to the matter produced by them by way of predominance condition.\n\nInvestigation as predominance is related to the states associated with investigation and to the matter produced by them by way of predominance condition.\n\nWhatever states, consciousness and mental factors, arise giving weight to whatever state, that state is related to those states by way of predominance condition.",
   "gatha": "අධිපති ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "අධිපති",
   "shortEn": "Adhipati",
   "gathaTr": "Adhipati ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p4",
   "num": "4",
   "name": {
    "si": "අනන්තරපච්චයො'ති",
    "tr": "Anantara paccayo'ti",
    "en": "Anantarapaccayo'ti"
   },
   "pali": "චක්ඛුවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nසොතවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nඝානවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nජිව්හාවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nකායවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං අනන්තරපච්චයෙන පච්චයො.\n\nයෙසං යෙසං ධම්මානං අනන්තරා යෙ යෙ ධම්මා උප්පජ්ජන්ති චිත්තචෙතසිකා ධම්මා, තෙ තෙ ධම්මා තෙසං තෙසං ධම්මානං අනන්තරපච්චයෙන පච්චයො.",
   "translit": "Cakkhuviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nSotaviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nGhānaviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nJivhāviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nKāyaviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ anantarapaccayena paccayo.\n\nPurimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ anantarapaccayena paccayo.\n\nPurimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ anantarapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ anantarapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ anantarapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ anantarapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ anantarapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ anantarapaccayena paccayo.\n\nYesaṃ yesaṃ dhammānaṃ anantarā ye ye dhammā uppajjanti cittacetasikā dhammā, te te dhammā tesaṃ tesaṃ dhammānaṃ anantarapaccayena paccayo.",
   "sinhala": "චක්ඛුවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසෝතවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඝානවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nජිව්හාවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nකායවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු කුසල ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු කුසල ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් යම් ධර්මයන්ට අනතුරුව යම් යම් චිත්ත චෛතසික ධර්ම උපදිත්ද ඒ ඒ ධර්මයෝ ඒ ඒ ධර්මයන්ට අනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The eye-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of contiguity condition.\n\nThe ear-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of contiguity condition.\n\nThe nose-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of contiguity condition.\n\nThe tongue-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of contiguity condition.\n\nThe body-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of contiguity condition.\n\nEach preceding wholesome state is related to each subsequent wholesome state by way of contiguity condition.\n\nEach preceding wholesome state is related to each subsequent indeterminate state by way of contiguity condition.\n\nEach preceding unwholesome state is related to each subsequent unwholesome state by way of contiguity condition.\n\nEach preceding unwholesome state is related to each subsequent indeterminate state by way of contiguity condition.\n\nEach preceding indeterminate state is related to each subsequent indeterminate state by way of contiguity condition.\n\nEach preceding indeterminate state is related to each subsequent wholesome state by way of contiguity condition.\n\nEach preceding indeterminate state is related to each subsequent unwholesome state by way of contiguity condition.\n\nWhatever states, consciousness and mental factors, arise immediately after whatever states, those states are related to these states by way of contiguity condition.",
   "gatha": "අනන්තර ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "අනන්තර",
   "shortEn": "Anantara",
   "gathaTr": "Anantara ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p5",
   "num": "5",
   "name": {
    "si": "සමනන්තරපච්චයො'ති",
    "tr": "Samanantara paccayo'ti",
    "en": "Samanantarapaccayo'ti"
   },
   "pali": "චක්ඛුවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nසොතවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nඝානවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nජිව්හාවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nකායවිඤ්ඤාණධාතු තං සම්පයුත්තකා ච ධම්මා මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nමනොධාතු තං සම්පයුත්තකා ච ධම්මා මනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.\n\nයෙසං යෙසං ධම්මානං සමනන්තරා යෙ යෙ ධම්මා උප්පජ්ජන්ති චිත්තචෙතසිකා ධම්මා, තෙ තෙ ධම්මා තෙසං තෙසං ධම්මානං සමනන්තරපච්චයෙන පච්චයො.",
   "translit": "Cakkhuviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nSotaviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nGhānaviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nJivhāviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nKāyaviññāṇadhātu taṃ sampayuttakā ca dhammā manodhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nManodhātu taṃ sampayuttakā ca dhammā manoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ samanantarapaccayena paccayo.\n\nPurimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ samanantarapaccayena paccayo.\n\nPurimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ samanantarapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ samanantarapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ samanantarapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ samanantarapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ samanantarapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ samanantarapaccayena paccayo.\n\nYesaṃ yesaṃ dhammānaṃ samanantarā ye ye dhammā uppajjanti cittacetasikā dhammā, te te dhammā tesaṃ tesaṃ dhammānaṃ samanantarapaccayena paccayo.",
   "sinhala": "චක්ඛුවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසෝතවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඝානවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nජිව්හාවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nකායවිඤ්ඤාණධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමනෝධාතුවද ඒ හා යෙදුන ධර්මයෝද මනෝවිඤ්ඤාණධාතුවට හා යෙදුන ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු කුසල ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු කුසල ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් යම් ධර්මයන්ට අනතුරුව යම් යම් චිත්ත චෛතසික ධර්ම උපදිත්ද ඒ ඒ ධර්මයෝ ඒ ඒ ධර්මයන්ට සමනන්තර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The eye-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of immediate-contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of immediate-contiguity condition.\n\nThe ear-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of immediate-contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of immediate-contiguity condition.\n\nThe nose-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of immediate-contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of immediate-contiguity condition.\n\nThe tongue-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of immediate-contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of immediate-contiguity condition.\n\nThe body-consciousness element and the states associated with it are related to the mind element and to the states associated with it by way of immediate-contiguity condition.\n\nThe mind element and the states associated with it are related to the mind-consciousness element and to the states associated with it by way of immediate-contiguity condition.\n\nEach preceding wholesome state is related to each subsequent wholesome state by way of immediate-contiguity condition.\n\nEach preceding wholesome state is related to each subsequent indeterminate state by way of immediate-contiguity condition.\n\nEach preceding unwholesome state is related to each subsequent unwholesome state by way of immediate-contiguity condition.\n\nEach preceding unwholesome state is related to each subsequent indeterminate state by way of immediate-contiguity condition.\n\nEach preceding indeterminate state is related to each subsequent indeterminate state by way of immediate-contiguity condition.\n\nEach preceding indeterminate state is related to each subsequent wholesome state by way of immediate-contiguity condition.\n\nEach preceding indeterminate state is related to each subsequent unwholesome state by way of immediate-contiguity condition.\n\nWhatever states, consciousness and mental factors, arise immediately after whatever states, those states are related to these states by way of immediate-contiguity condition.",
   "gatha": "සමනන්තර ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "සමනන්තර",
   "shortEn": "Samanantara",
   "gathaTr": "Samanantara ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p6",
   "num": "6",
   "name": {
    "si": "සහජාතපච්චයො'ති",
    "tr": "Sahajāta paccayo'ti",
    "en": "Sahajātapaccayo'ti"
   },
   "pali": "චත්තාරො ඛන්ධා අරූපිනො අඤ්ඤමඤ්ඤං සහජාතපච්චයෙන පච්චයො.\n\nචත්තාරො මහාභූතා අඤ්ඤමඤ්ඤං සහජාතපච්චයෙන පච්චයො.\n\nඔක්කන්තික්ඛණෙ නාමරූපං අඤ්ඤමඤ්ඤං සහජාතපච්චයෙන පච්චයො.\n\nචිත්තචෙතසිකා ධම්මා චිත්තසමුට්ඨානානං රූපානං සහජාතපච්චයෙන පච්චයො.\n\nමහාභූතා උපාදාය රූපානං සහජාතපච්චයෙන පච්චයො.\n\nරූපිනො ධම්මා අරූපීනං ධම්මානං කිඤ්චි කාලෙ සහජාතපච්චයෙන පච්චයො.\n\nකිඤ්චි කාලෙ න සහජාතපච්චයෙන පච්චයො.",
   "translit": "Cattāro khandhā arūpino aññamaññaṃ sahajātapaccayena paccayo.\n\nCattāro mahābhūtā aññamaññaṃ sahajātapaccayena paccayo.\n\nOkkantikkhaṇe nāmarūpaṃ aññamaññaṃ sahajātapaccayena paccayo.\n\nCittacetasikā dhammā cittasamuṭṭhānānaṃ rūpānaṃ sahajātapaccayena paccayo.\n\nMahābhūtā upādāya rūpānaṃ sahajātapaccayena paccayo.\n\nRūpino dhammā arūpīnaṃ dhammānaṃ kiñci kāle sahajātapaccayena paccayo.\n\nKiñci kāle na sahajātapaccayena paccayo.",
   "sinhala": "අරූපී ස්කන්ධ සතර ඔවුනොවුන්ට සහජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසතර මහාධාතූහු ඔවුනොවුන්ට සහජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nප්‍රතිසන්ධික්ෂණයෙහි නාම-රූප ඔවුනොවුන්ට සහජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචිත්ත චෛතසික ධර්මයෝ චිත්තජ රූපයන්ට සහජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමහාභූත සතර උපාදායරූපයන්ට සහජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nවත්ථු රූපය අරූපී ධර්මයන්ට ප්‍රතිසන්ධියේදී සහජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nප්‍රවෘත්තිකාලයේදී සහජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය නොවේ.",
   "english": "The four immaterial aggregates are related to one another by way of co-nascence condition.\n\nThe four great elements are related to one another by way of co-nascence condition.\n\nAt the moment of conception, mind and matter are related to one another by way of co-nascence condition.\n\nMind and mental factors are related to mind-originated matter by way of co-nascence condition.\n\nThe great elements are related to derived matter by way of co-nascence condition.\n\nMaterial states are related to immaterial states by way of co-nascence condition at some times (at rebirth-linking).\n\nAt other times (in the course of life) they are not related by way of co-nascence condition.",
   "gatha": "සහජාත ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "සහජාත",
   "shortEn": "Sahajāta",
   "gathaTr": "Sahajāta ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p7",
   "num": "7",
   "name": {
    "si": "අඤ්ඤමඤ්ඤපච්චයො'ති",
    "tr": "Aññamañña paccayo'ti",
    "en": "Aññamaññapaccayo'ti"
   },
   "pali": "චත්තාරො ඛන්ධා අරූපිනො අඤ්ඤමඤ්ඤපච්චයෙන පච්චයො.\n\nචත්තාරො මහාභූතා අඤ්ඤමඤ්ඤපච්චයෙන පච්චයො.\n\nඔක්කන්තික්ඛණෙ නාමරූපං අඤ්ඤමඤ්ඤපච්චයෙන පච්චයො.",
   "translit": "Cattāro khandhā arūpino aññamaññapaccayena paccayo.\n\nCattāro mahābhūtā aññamaññapaccayena paccayo.\n\nOkkantikkhaṇe nāmarūpaṃ aññamaññapaccayena paccayo.",
   "sinhala": "අරූපී ස්කන්ධ සතර ඔවුනොවුන්ට අඤ්ඤමඤ්ඤ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසතර මහාධාතූහු ඔවුනොවුන්ට අඤ්ඤමඤ්ඤ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nප්‍රතිසන්ධික්ෂණයෙහි නාම-රූප ඔවුනොවුන්ට අඤ්ඤමඤ්ඤ ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The four immaterial aggregates are related to one another by way of mutuality condition.\n\nThe four great elements are related to one another by way of mutuality condition.\n\nAt the moment of conception, mind and matter are related to one another by way of mutuality condition.",
   "gatha": "අඤ්ඤමඤ්ඤ ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "අඤ්ඤමඤ්ඤ",
   "shortEn": "Aññamañña",
   "gathaTr": "Aññamañña ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p8",
   "num": "8",
   "name": {
    "si": "නිස්සයපච්චයො'ති",
    "tr": "Nissaya paccayo'ti",
    "en": "Nissayapaccayo'ti"
   },
   "pali": "චත්තාරො ඛන්ධා අරූපිනො අඤ්ඤමඤ්ඤං නිස්සයපච්චයෙන පච්චයො.\n\nචත්තාරො මහාභූතා අඤ්ඤමඤ්ඤං නිස්සයපච්චයෙන පච්චයො.\n\nඔක්කන්තික්ඛණෙ නාමරූපං අඤ්ඤමඤ්ඤං නිස්සයපච්චයෙන පච්චයො.\n\nචිත්තචෙතසිකා ධම්මා චිත්තසමුට්ඨානානං රූපානං නිස්සයපච්චයෙන පච්චයො.\n\nමහාභූතා උපාදාය රූපානං නිස්සයපච්චයෙන පච්චයො.\n\nචක්ඛායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං නිස්සයපච්චයෙන පච්චයො.\n\nසොතායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං නිස්සයපච්චයෙන පච්චයො.\n\nඝානායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං නිස්සයපච්චයෙන පච්චයො.\n\nජිව්හායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං නිස්සයපච්චයෙන පච්චයො.\n\nකායායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං නිස්සයපච්චයෙන පච්චයො.\n\nයං රූපං නිස්සාය මනොධාතු ච මනොවිඤ්ඤාණධාතු ච වත්තන්ති, තං රූපං මනොධාතුයා ච මනොවිඤ්ඤාණධාතුයා ච තං සම්පයුත්තකානඤ්ච ධම්මානං නිස්සයපච්චයෙන පච්චයො.",
   "translit": "Cattāro khandhā arūpino aññamaññaṃ nissayapaccayena paccayo.\n\nCattāro mahābhūtā aññamaññaṃ nissayapaccayena paccayo.\n\nOkkantikkhaṇe nāmarūpaṃ aññamaññaṃ nissayapaccayena paccayo.\n\nCittacetasikā dhammā cittasamuṭṭhānānaṃ rūpānaṃ nissayapaccayena paccayo.\n\nMahābhūtā upādāya rūpānaṃ nissayapaccayena paccayo.\n\nCakkhāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ nissayapaccayena paccayo.\n\nSotāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ nissayapaccayena paccayo.\n\nGhānāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ nissayapaccayena paccayo.\n\nJivhāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ nissayapaccayena paccayo.\n\nKāyāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ nissayapaccayena paccayo.\n\nYaṃ rūpaṃ nissāya manodhātu ca manoviññāṇadhātu ca vattanti, taṃ rūpaṃ manodhātuyā ca manoviññāṇadhātuyā ca taṃ sampayuttakānañca dhammānaṃ nissayapaccayena paccayo.",
   "sinhala": "අරූපී ස්කන්ධ සතර ඔවුනොවුන්ට නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසතර මහාධාතූහු ඔවුනොවුන්ට නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nප්‍රතිසන්ධික්ෂණයෙහි නාම-රූප ඔවුනොවුන්ට නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචිත්ත චෛතසික ධර්මයෝ චිත්තජ රූපයන්ට නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමහාභූත සතර උපාදායරූපයන්ට නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචක්ඛායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසෝතායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඝානායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nජිව්හායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nකායායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් රූපයක් නිශ්‍රයකොට මනෝධාතුවද මනෝවිඤ්ඤාණධාතුවද පවතිත්ද ඒ රූපය මනෝධාතුවටද මනෝවිඤ්ඤාණධාතුවටද යෙදුන ධර්මයන්ටද නිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The four immaterial aggregates are related to one another by way of dependence condition.\n\nThe four great elements are related to one another by way of dependence condition.\n\nAt the moment of conception, mind and matter are related to one another by way of dependence condition.\n\nMind and mental factors are related to mind-originated matter by way of dependence condition.\n\nThe great elements are related to derived matter by way of dependence condition.\n\nThe eye base is related to the eye-consciousness element and to the states associated with it by way of dependence condition.\n\nThe ear base is related to the ear-consciousness element and to the states associated with it by way of dependence condition.\n\nThe nose base is related to the nose-consciousness element and to the states associated with it by way of dependence condition.\n\nThe tongue base is related to the tongue-consciousness element and to the states associated with it by way of dependence condition.\n\nThe body base is related to the body-consciousness element and to the states associated with it by way of dependence condition.\n\nThe matter dependent on which the mind element and the mind-consciousness element occur is related to the mind element, to the mind-consciousness element and to the states associated with them by way of dependence condition.",
   "gatha": "නිස්සය ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "නිස්සය",
   "shortEn": "Nissaya",
   "gathaTr": "Nissaya ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p9",
   "num": "9",
   "name": {
    "si": "උපනිස්සයපච්චයො'ති",
    "tr": "Upanissaya paccayo'ti",
    "en": "Upanissayapaccayo'ti"
   },
   "pali": "පුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං කෙසඤ්චි උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං කෙසඤ්චි උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං අබ්‍යාකතානං ධම්මානං උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං උපනිස්සයපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං උපනිස්සයපච්චයෙන පච්චයො.\n\nඋතුභොජනම්පි උපනිස්සයපච්චයෙන පච්චයො.\n\nපුග්ගලොපි උපනිස්සයපච්චයෙන පච්චයො.\n\nසෙනාසනම්පි උපනිස්සයපච්චයෙන පච්චයො.",
   "translit": "Purimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ upanissayapaccayena paccayo.\n\nPurimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ kesañci upanissayapaccayena paccayo.\n\nPurimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ upanissayapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ upanissayapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ kesañci upanissayapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ upanissayapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ abyākatānaṃ dhammānaṃ upanissayapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ upanissayapaccayena paccayo.\n\nPurimā purimā abyākatā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ upanissayapaccayena paccayo.\n\nUtubhojanampi upanissayapaccayena paccayo.\n\nPuggalopi upanissayapaccayena paccayo.\n\nSenāsanampi upanissayapaccayena paccayo.",
   "sinhala": "පූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු කුසල ධර්මයන්ට උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට ඇතැම් උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු කුසල ධර්මයන්ට ඇතැම් උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු අබ්‍යාකත ධර්මයන්ට උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු කුසල ධර්මයන්ට උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අබ්‍යාකත ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඍතු භෝජනද උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපුද්ගලයාද උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසේනාසනයද උපනිස්සය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Each preceding wholesome state is related to the subsequent wholesome states by way of decisive-support condition.\n\nEach preceding wholesome state is related to some of the subsequent unwholesome states by way of decisive-support condition.\n\nEach preceding wholesome state is related to the subsequent indeterminate states by way of decisive-support condition.\n\nEach preceding unwholesome state is related to the subsequent unwholesome states by way of decisive-support condition.\n\nEach preceding unwholesome state is related to some of the subsequent wholesome states by way of decisive-support condition.\n\nEach preceding unwholesome state is related to the subsequent indeterminate states by way of decisive-support condition.\n\nEach preceding indeterminate state is related to the subsequent indeterminate states by way of decisive-support condition.\n\nEach preceding indeterminate state is related to the subsequent wholesome states by way of decisive-support condition.\n\nEach preceding indeterminate state is related to the subsequent unwholesome states by way of decisive-support condition.\n\nClimate and food too are related by way of decisive-support condition.\n\nA person too is related by way of decisive-support condition.\n\nA lodging too is related by way of decisive-support condition.",
   "gatha": "උපනිස්සය ඤාණෙන\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "උපනිස්සය",
   "shortEn": "Upanissaya",
   "gathaTr": "Upanissaya ñāṇena\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
    {
   "id": "p10",
   "num": "10",
   "name": {
    "si": "පුරෙජාතපච්චයො'ති",
    "tr": "Purejāta paccayo'ti",
    "en": "Purejātapaccayo'ti"
   },
   "pali": "චක්ඛායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nසොතායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nඝානායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nජිව්හායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nකායායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nරූපායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nසද්දායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nගන්ධායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nරසායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nඵොට්ඨබ්බායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nරූපායතනං, සද්දායතනං, ගන්ධායතනං, රසායතනං, ඵොට්ඨබ්බායතනං මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nයං රූපං නිස්සාය මනොධාතු ච මනොවිඤ්ඤාණධාතු ච වත්තන්ති, තං රූපං මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං පුරෙජාතපච්චයෙන පච්චයො.\n\nමනොවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං කිඤ්චිකාලෙ පුරෙජාතපච්චයෙන පච්චයො.\n\nකිඤ්චිකාලෙ න පුරෙජාතපච්චයෙන පච්චයො.",
   "translit": "Cakkhāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nSotāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nGhānāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nJivhāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nKāyāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nRūpāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nSaddāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nGandhāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nRasāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nPhoṭṭhabbāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nRūpāyatanaṃ, saddāyatanaṃ, gandhāyatanaṃ, rasāyatanaṃ, phoṭṭhabbāyatanaṃ manodhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nYaṃ rūpaṃ nissāya manodhātu ca manoviññāṇadhātu ca vattanti, taṃ rūpaṃ manodhātuyā taṃ sampayuttakānañca dhammānaṃ purejātapaccayena paccayo.\n\nManoviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ kiñcikāle purejātapaccayena paccayo.\n\nKiñcikāle na purejātapaccayena paccayo.",
   "sinhala": "චක්ඛායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසෝතායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඝානායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nජිව්හායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nකායායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසද්දායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nගන්ධායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරසායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඵොට්ඨබ්බායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපායතනය, සද්දායතනය, ගන්ධායතනය, රසායතනය, ඵොට්ඨබ්බායතනය මනෝධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් රූපයක් නිසා මනෝධාතුවද මනෝවිඤ්ඤාණධාතුවද පවතිත්ද ඒ රූපය මනෝධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඒ රූපය මනෝවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ප්‍රවෘත්ති කාලයෙහි පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nප්‍රතිසන්ධික්ෂණයෙහිදී පුරේජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය නොවේ.",
   "english": "The eye base is related to the eye-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe ear base is related to the ear-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe nose base is related to the nose-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe tongue base is related to the tongue-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe body base is related to the body-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe visible-form base is related to the eye-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe sound base is related to the ear-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe odour base is related to the nose-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe flavour base is related to the tongue-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe tangible base is related to the body-consciousness element and to the states associated with it by way of pre-nascence condition.\n\nThe visible-form, sound, odour, flavour and tangible bases are related to the mind element and to the states associated with it by way of pre-nascence condition.\n\nThe matter dependent on which the mind element and the mind-consciousness element occur is related to the mind element and to the states associated with it by way of pre-nascence condition.\n\nIt is related to the mind-consciousness element and to the states associated with it by way of pre-nascence condition at some times (in the course of life).\n\nAt other times (at rebirth-linking) it is not related by way of pre-nascence condition.",
   "gatha": "පුරෙජාත ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "පුරෙජාත",
   "shortEn": "Purejāta",
   "gathaTr": "Purejāta ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p11",
   "num": "11",
   "name": {
    "si": "පච්ඡාජාතපච්චයො'ති",
    "tr": "Pacchājāta paccayo'ti",
    "en": "Pacchājātapaccayo'ti"
   },
   "pali": "පච්ඡාජාතා චිත්තචෙතසිකා ධම්මා පුරෙජාතස්ස ඉමස්ස කායස්ස පච්ඡාජාතපච්චයෙන පච්චයො.",
   "translit": "Pacchājātā cittacetasikā dhammā purejātassa imassa kāyassa pacchājātapaccayena paccayo.",
   "sinhala": "පසුව උපන් චිත්ත චෛතසික ධර්මයෝ කලින් උපන් රූපයන්ට පච්ඡාජාත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Later-arisen consciousness and mental factors are related to this earlier-arisen body by way of post-nascence condition.",
   "gatha": "පච්ඡාජාත ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "පච්ඡාජාත",
   "shortEn": "Pacchājāta",
   "gathaTr": "Pacchājāta ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
    {
   "id": "p12",
   "num": "12",
   "name": {
    "si": "ආසෙවනපච්චයො'ති",
    "tr": "Āsevana paccayo'ti",
    "en": "Āsevanapaccayo'ti"
   },
   "pali": "පුරිමා පුරිමා කුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං කුසලානං ධම්මානං ආසෙවනපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා අකුසලා ධම්මා පච්ඡිමානං පච්ඡිමානං අකුසලානං ධම්මානං ආසෙවනපච්චයෙන පච්චයො.\n\nපුරිමා පුරිමා කිරියාබ්‍යාකතා ධම්මා පච්ඡිමානං පච්ඡිමානං කිරියාබ්‍යාකතානං ධම්මානං ආසෙවනපච්චයෙන පච්චයො.",
   "translit": "Purimā purimā kusalā dhammā pacchimānaṃ pacchimānaṃ kusalānaṃ dhammānaṃ āsevanapaccayena paccayo.\n\nPurimā purimā akusalā dhammā pacchimānaṃ pacchimānaṃ akusalānaṃ dhammānaṃ āsevanapaccayena paccayo.\n\nPurimā purimā kiriyābyākatā dhammā pacchimānaṃ pacchimānaṃ kiriyābyākatānaṃ dhammānaṃ āsevanapaccayena paccayo.",
   "sinhala": "පූර්ව පූර්ව කුසල ධර්මයෝ පසු පසු කුසල ධර්මයන්ට ආසේවන ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව අකුසල ධර්මයෝ පසු පසු අකුසල ධර්මයන්ට ආසේවන ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nපූර්ව පූර්ව වූ ක්‍රියාඅබ්‍යාකත ධර්මයෝ පසු පසු ක්‍රියාඅබ්‍යාකත ධර්මයන්ට ආසේවන ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Each preceding wholesome state is related to each subsequent wholesome state by way of repetition condition.\n\nEach preceding unwholesome state is related to each subsequent unwholesome state by way of repetition condition.\n\nEach preceding functional indeterminate state is related to each subsequent functional indeterminate state by way of repetition condition.",
   "gatha": "ආසෙවන ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "ආසෙවන",
   "shortEn": "Āsevana",
   "gathaTr": "Āsevana ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p13",
   "num": "13",
   "name": {
    "si": "කම්මපච්චයො'ති",
    "tr": "Kamma paccayo'ti",
    "en": "Kammapaccayo'ti"
   },
   "pali": "කුසලාකුසලං කම්මං විපාකානං ඛන්ධානං කටත්තා ච රූපානං කම්මපච්චයෙන පච්චයො.\n\nචෙතනා සම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං කම්මපච්චයෙන පච්චයො.",
   "translit": "Kusalākusalaṃ kammaṃ vipākānaṃ khandhānaṃ kaṭattā ca rūpānaṃ kammapaccayena paccayo.\n\nCetanā sampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ kammapaccayena paccayo.",
   "sinhala": "කුසලාකුසල කර්මය විපාක ස්කන්ධයන්ට හා කර්මජ රූපයන්ට කර්ම ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචේතනාව සම්ප්‍රයුක්ත ධර්මයන්ට හා ඒ නිසා උපදින රූපයන්ට කර්ම ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Wholesome and unwholesome kamma is related to the resultant aggregates and to kamma-born matter by way of kamma condition.\n\nVolition is related to the states associated with it and to the matter produced by them by way of kamma condition.",
   "gatha": "කම්ම පච්චය ඤාණෙන\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "කම්ම",
   "shortEn": "Kamma",
   "gathaTr": "Kamma paccaya ñāṇena\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p14",
   "num": "14",
   "name": {
    "si": "විපාකපච්චයො'ති",
    "tr": "Vipāka paccayo'ti",
    "en": "Vipākapaccayo'ti"
   },
   "pali": "විපාකා චත්තාරො ඛන්ධා අරූපිනො අඤ්ඤමඤ්ඤං විපාකපච්චයෙන පච්චයො.",
   "translit": "Vipākā cattāro khandhā arūpino aññamaññaṃ vipākapaccayena paccayo.",
   "sinhala": "අරූපී විපාක ස්කන්ධ සතර ඔවුනොවුන්ට විපාක ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The four resultant immaterial aggregates are related to one another by way of result condition.",
   "gatha": "විපාක ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "විපාක",
   "shortEn": " Vipāka",
   "gathaTr": "Vipāka ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p15",
   "num": "15",
   "name": {
    "si": "ආහාරපච්චයො'ති",
    "tr": "Āhāra paccayo'ti",
    "en": "Āhārapaccayo'ti"
   },
   "pali": "කබළිඞ්කාරො ආහාරො ඉමස්ස කායස්ස ආහාරපච්චයෙන පච්චයො.\n\nඅරූපිනො ආහාරා සම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං ආහාරපච්චයෙන පච්චයො.",
   "translit": "Kabaḷiṅkāro āhāro imassa kāyassa āhārapaccayena paccayo.\n\nArūpino āhārā sampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ āhārapaccayena paccayo.",
   "sinhala": "කබලිංකාර ආහාරය මේ කයට ආහාර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඅරූපී ආහාර සම්ප්‍රයුක්ත ධර්මයන්ට හා ඒ නිසා උපදින රූපයන්ට ආහාර ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Edible food is related to this body by way of nutriment condition.\n\nThe immaterial nutriments are related to the states associated with them and to the matter produced by them by way of nutriment condition.",
   "gatha": "ආහාර ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "ආහාර",
   "shortEn": "Āhāra",
   "gathaTr": "Āhāra ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p16",
   "num": "16",
   "name": {
    "si": "ඉන්ද්‍රියපච්චයො'ති",
    "tr": "Indriya paccayo'ti",
    "en": "Indriyapaccayo'ti"
   },
   "pali": "චක්ඛුන්ද්‍රියං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ඉන්ද්‍රියපච්චයෙන පච්චයො.\n\nසොතින්ද්‍රියං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ඉන්ද්‍රියපච්චයෙන පච්චයො.\n\nඝානින්ද්‍රියං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ඉන්ද්‍රියපච්චයෙන පච්චයො.\n\nජිව්හින්ද්‍රියං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ඉන්ද්‍රියපච්චයෙන පච්චයො.\n\nකායින්ද්‍රියං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං ඉන්ද්‍රියපච්චයෙන පච්චයො.\n\nරූපජීවිතින්ද්‍රියං කටත්තාරූපානං ඉන්ද්‍රියපච්චයෙන පච්චයො.\n\nඅරූපිනො ඉන්ද්‍රියා සම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං ඉන්ද්‍රියපච්චයෙන පච්චයො.",
   "translit": "Cakkhundriyaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ indriyapaccayena paccayo.\n\nSotindriyaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ indriyapaccayena paccayo.\n\nGhānindriyaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ indriyapaccayena paccayo.\n\nJivhindriyaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ indriyapaccayena paccayo.\n\nKāyindriyaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ indriyapaccayena paccayo.\n\nRūpajīvitindriyaṃ kaṭattārūpānaṃ indriyapaccayena paccayo.\n\nArūpino indriyā sampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ indriyapaccayena paccayo.",
   "sinhala": "චක්ඛුන්ද්‍රිය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ඉන්ද්‍රිය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසෝතින්ද්‍රිය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ඉන්ද්‍රිය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඝානින්ද්‍රිය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ඉන්ද්‍රිය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nජිව්හින්ද්‍රිය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ඉන්ද්‍රිය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nකායින්ද්‍රිය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද ඉන්ද්‍රිය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපජීවිතින්ද්‍රිය කර්මජ රූපයන්ට ඉන්ද්‍රිය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඅරූපී ඉන්ද්‍රියෝ සම්ප්‍රයුක්ත ධර්මයන්ටද ඒ නිසා උපදින රූපයන්ටද ඉන්ද්‍රිය ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The eye faculty is related to the eye-consciousness element and to the states associated with it by way of faculty condition.\n\nThe ear faculty is related to the ear-consciousness element and to the states associated with it by way of faculty condition.\n\nThe nose faculty is related to the nose-consciousness element and to the states associated with it by way of faculty condition.\n\nThe tongue faculty is related to the tongue-consciousness element and to the states associated with it by way of faculty condition.\n\nThe body faculty is related to the body-consciousness element and to the states associated with it by way of faculty condition.\n\nThe material life faculty is related to kamma-born matter by way of faculty condition.\n\nThe immaterial faculties are related to the states associated with them and to the matter produced by them by way of faculty condition.",
   "gatha": "ඉන්ද්‍රිය ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "ඉන්ද්‍රිය",
   "shortEn": "Indriya",
   "gathaTr": "Indriya ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p17",
   "num": "17",
   "name": {
    "si": "ඣානපච්චයො'ති",
    "tr": "Jhāna paccayo'ti",
    "en": "Jhānapaccayo'ti"
   },
   "pali": "ඣානඞ්ගානි ඣානසම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං ඣානපච්චයෙන පච්චයො.",
   "translit": "Jhānaṅgāni jhānasampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ jhānapaccayena paccayo.",
   "sinhala": "ඣාන අංගයෝ ඣානසම්ප්‍රයුක්ත ධර්මයන්ටද ඒ නිසා උපදින රූපයන්ටද ඣාන ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The jhāna factors are related to the states associated with jhāna and to the matter produced by them by way of jhāna condition.",
   "gatha": "ඣාන පච්චය ඤාණෙන\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "ඣාන",
   "shortEn": "Jhāna",
   "gathaTr": "Jhāna paccaya ñāṇena\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p18",
   "num": "18",
   "name": {
    "si": "මග්ගපච්චයො'ති",
    "tr": "Magga paccayo'ti",
    "en": "Maggapaccayo'ti"
   },
   "pali": "මග්ගඞ්ගානි මග්ගසම්පයුත්තකානං ධම්මානං තං සමුට්ඨානානඤ්ච රූපානං මග්ගපච්චයෙන පච්චයො.",
   "translit": "Maggaṅgāni maggasampayuttakānaṃ dhammānaṃ taṃ samuṭṭhānānañca rūpānaṃ maggapaccayena paccayo.",
   "sinhala": "මාර්ග අංගයෝ මාර්ගසම්ප්‍රයුක්ත ධර්මයන්ටද ඒ නිසා උපදින රූපයන්ටද මාර්ග ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The path factors are related to the states associated with the path and to the matter produced by them by way of path condition.",
   "gatha": "මග්ග පච්චය ඤාණෙන\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "මග්ග",
   "shortEn": "Magga",
   "gathaTr": "Magga paccaya ñāṇena\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p19",
   "num": "19",
   "name": {
    "si": "සම්පයුත්තපච්චයො'ති",
    "tr": "Sampayutta paccayo'ti",
    "en": "Sampayuttapaccayo'ti"
   },
   "pali": "චත්තාරො ඛන්ධා අරූපිනො අඤ්ඤමඤ්ඤං සම්පයුත්තපච්චයෙන පච්චයො.",
   "translit": "Cattāro khandhā arūpino aññamaññaṃ sampayuttapaccayena paccayo.",
   "sinhala": "අරූපී ස්කන්ධ සතර ඔවුනොවුන්ට සම්ප්‍රයුක්ත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The four immaterial aggregates are related to one another by way of association condition.",
   "gatha": "සම්පයුත්ත ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "සම්පයුත්ත",
   "shortEn": "Sampayutta",
   "gathaTr": "Sampayutta ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
    {
   "id": "p20",
   "num": "20",
   "name": {
    "si": "විප්පයුත්තපච්චයො'ති",
    "tr": "Vippayutta paccayo'ti",
    "en": "Vippayuttapaccayo'ti"
   },
   "pali": "රූපිනො ධම්මා අරූපීනං ධම්මානං විප්පයුත්තපච්චයෙන පච්චයො.\n\nඅරූපිනො ධම්මා රූපීනං ධම්මානං විප්පයුත්තපච්චයෙන පච්චයො.",
   "translit": "Rūpino dhammā arūpīnaṃ dhammānaṃ vippayuttapaccayena paccayo.\n\nArūpino dhammā rūpīnaṃ dhammānaṃ vippayuttapaccayena paccayo.",
   "sinhala": "රූපී ධර්ම අරූපී ධර්මයන්ට විප්පයුත්ත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඅරූපී ධර්ම රූපී ධර්මයන්ට විප්පයුත්ත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Material states are related to immaterial states by way of dissociation condition.\n\nImmaterial states are related to material states by way of dissociation condition.",
   "gatha": "විප්පයුත්ත ඤාණජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "විප්පයුත්ත",
   "shortEn": "Vippayutta",
   "gathaTr": "Vippayutta ñāṇajāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p21",
   "num": "21",
   "name": {
    "si": "අත්ථිපච්චයො'ති",
    "tr": "Atthi paccayo'ti",
    "en": "Atthipaccayo'ti"
   },
   "pali": "චත්තාරො ඛන්ධා අරූපිනො අඤ්ඤමඤ්ඤං අත්ථිපච්චයෙන පච්චයො.\n\nචත්තාරො මහාභූතා අඤ්ඤමඤ්ඤං අත්ථිපච්චයෙන පච්චයො.\n\nඔක්කන්තික්ඛණෙ නාමරූපං අඤ්ඤමඤ්ඤං අත්ථිපච්චයෙන පච්චයො.\n\nචිත්තචෙතසිකා ධම්මා චිත්තසමුට්ඨානානං රූපානං අත්ථිපච්චයෙන පච්චයො.\n\nමහාභූතා උපාදාය රූපානං අත්ථිපච්චයෙන පච්චයො.\n\nචක්ඛායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nසොතායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nඝානායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nජිව්හායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nකායායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nරූපායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nසද්දායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nගන්ධායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nරසායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nඵොට්ඨබ්බායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nරූපායතනං, සද්දායතනං, ගන්ධායතනං, රසායතනං, ඵොට්ඨබ්බායතනං මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.\n\nයං රූපං නිස්සාය මනොධාතු ච මනොවිඤ්ඤාණධාතු ච වත්තන්ති, තං රූපං මනොධාතුයා ච මනොවිඤ්ඤාණධාතුයා ච තං සම්පයුත්තකානඤ්ච ධම්මානං අත්ථිපච්චයෙන පච්චයො.",
   "translit": "Cattāro khandhā arūpino aññamaññaṃ atthipaccayena paccayo.\n\nCattāro mahābhūtā aññamaññaṃ atthipaccayena paccayo.\n\nOkkantikkhaṇe nāmarūpaṃ aññamaññaṃ atthipaccayena paccayo.\n\nCittacetasikā dhammā cittasamuṭṭhānānaṃ rūpānaṃ atthipaccayena paccayo.\n\nMahābhūtā upādāya rūpānaṃ atthipaccayena paccayo.\n\nCakkhāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nSotāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nGhānāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nJivhāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nKāyāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nRūpāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nSaddāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nGandhāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nRasāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nPhoṭṭhabbāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nRūpāyatanaṃ, saddāyatanaṃ, gandhāyatanaṃ, rasāyatanaṃ, phoṭṭhabbāyatanaṃ manodhātuyā taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.\n\nYaṃ rūpaṃ nissāya manodhātu ca manoviññāṇadhātu ca vattanti, taṃ rūpaṃ manodhātuyā ca manoviññāṇadhātuyā ca taṃ sampayuttakānañca dhammānaṃ atthipaccayena paccayo.",
   "sinhala": "අරූපී ස්කන්ධ සතර ඔවුනොවුන්ට අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසතර මහාධාතූහු ඔවුනොවුන්ට අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nප්‍රතිසන්ධික්ෂණයෙහි නාම-රූප ඔවුනොවුන්ට අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචිත්ත චෛතසික ධර්මයෝ චිත්තජ රූපයන්ට අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමහාභූත සතර උපාදායරූපයන්ට අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචක්ඛායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසෝතායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඝානායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nජිව්හායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nකායායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසද්දායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nගන්ධායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරසායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඵොට්ඨබ්බායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපායතනය, සද්දායතනය, ගන්ධායතනය, රසායතනය, ඵොට්ඨබ්බායතනය මනෝධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් රූපයක් නිශ්‍රයකොට මනෝධාතුවද මනෝවිඤ්ඤාණධාතුවද පවතිත්ද ඒ රූපය මනෝධාතුවටද මනෝවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The four immaterial aggregates are related to one another by way of presence condition.\n\nThe four great elements are related to one another by way of presence condition.\n\nAt the moment of conception, mind and matter are related to one another by way of presence condition.\n\nMind and mental factors are related to mind-originated matter by way of presence condition.\n\nThe great elements are related to derived matter by way of presence condition.\n\nThe eye base is related to the eye-consciousness element and to the states associated with it by way of presence condition.\n\nThe ear base is related to the ear-consciousness element and to the states associated with it by way of presence condition.\n\nThe nose base is related to the nose-consciousness element and to the states associated with it by way of presence condition.\n\nThe tongue base is related to the tongue-consciousness element and to the states associated with it by way of presence condition.\n\nThe body base is related to the body-consciousness element and to the states associated with it by way of presence condition.\n\nThe visible-form base is related to the eye-consciousness element and to the states associated with it by way of presence condition.\n\nThe sound base is related to the ear-consciousness element and to the states associated with it by way of presence condition.\n\nThe odour base is related to the nose-consciousness element and to the states associated with it by way of presence condition.\n\nThe flavour base is related to the tongue-consciousness element and to the states associated with it by way of presence condition.\n\nThe tangible base is related to the body-consciousness element and to the states associated with it by way of presence condition.\n\nThe visible-form, sound, odour, flavour and tangible bases are related to the mind element and to the states associated with it by way of presence condition.\n\nThe matter dependent on which the mind element and the mind-consciousness element occur is related to the mind element, to the mind-consciousness element and to the states associated with them by way of presence condition.",
   "gatha": "අත්ථි පච්චය ඤාණෙන\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "අත්ථි",
   "shortEn": "Atthi",
   "gathaTr": "Atthi paccaya ñāṇena\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p22",
   "num": "22",
   "name": {
    "si": "නත්ථිපච්චයො'ති",
    "tr": "Natthi paccayo'ti",
    "en": "Natthipaccayo'ti"
   },
   "pali": "සමනන්තරනිරුද්ධා චිත්තචෙතසිකා ධම්මා පටුප්පන්නානං චිත්තචෙතසිකානං ධම්මානං නත්ථිපච්චයෙන පච්චයො.",
   "translit": "Samanantaraniruddhā cittacetasikā dhammā paṭuppannānaṃ cittacetasikānaṃ dhammānaṃ natthipaccayena paccayo.",
   "sinhala": "සමනන්තර නිරුද්ධ වූ චිත්ත චෛතසික ධර්මයෝ වර්තමාන චිත්ත චෛතසික ධර්මයන්ට නත්ථි ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Consciousness and mental factors that have ceased immediately before are related to present consciousness and mental factors by way of absence condition.",
   "gatha": "නත්ථි පච්චය ඤාණෙන\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "නත්ථි",
   "shortEn": "Natthi",
   "gathaTr": "Natthi paccaya ñāṇena\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p23",
   "num": "23",
   "name": {
    "si": "විගතපච්චයො'ති",
    "tr": "Vigata paccayo'ti",
    "en": "Vigatapaccayo'ti"
   },
   "pali": "සමනන්තරවිගතා චිත්තචෙතසිකා ධම්මා පටුප්පන්නානං චිත්තචෙතසිකානං ධම්මානං විගතපච්චයෙන පච්චයො.",
   "translit": "Samanantaravigatā cittacetasikā dhammā paṭuppannānaṃ cittacetasikānaṃ dhammānaṃ vigatapaccayena paccayo.",
   "sinhala": "සමනන්තර විගත වූ චිත්ත චෛතසික ධර්මයෝ වර්තමාන චිත්ත චෛතසික ධර්මයන්ට විගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "Consciousness and mental factors that have disappeared immediately before are related to present consciousness and mental factors by way of disappearance condition.",
   "gatha": "විගත ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "විගත",
   "shortEn": "Vigata",
   "gathaTr": "Vigata ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
  {
   "id": "p24",
   "num": "24",
   "name": {
    "si": "අවිගතපච්චයො'ති",
    "tr": "Avigata paccayo'ti",
    "en": "Avigatapaccayo'ti"
   },
   "pali": "චත්තාරො ඛන්ධා අරූපිනො අඤ්ඤමඤ්ඤං අවිගතපච්චයෙන පච්චයො.\n\nචත්තාරො මහාභූතා අඤ්ඤමඤ්ඤං අවිගතපච්චයෙන පච්චයො.\n\nඔක්කන්තික්ඛණෙ නාමරූපං අඤ්ඤමඤ්ඤං අවිගතපච්චයෙන පච්චයො.\n\nචිත්තචෙතසිකා ධම්මා චිත්තසමුට්ඨානානං රූපානං අවිගතපච්චයෙන පච්චයො.\n\nමහාභූතා උපාදාය රූපානං අවිගතපච්චයෙන පච්චයො.\n\nචක්ඛායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nසොතායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nඝානායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nජිව්හායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nකායායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nරූපායතනං චක්ඛුවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nසද්දායතනං සොතවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nගන්ධායතනං ඝානවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nරසායතනං ජිව්හාවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nඵොට්ඨබ්බායතනං කායවිඤ්ඤාණධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nරූපායතනං, සද්දායතනං, ගන්ධායතනං, රසායතනං, ඵොට්ඨබ්බායතනං මනොධාතුයා තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.\n\nයං රූපං නිස්සාය මනොධාතු ච මනොවිඤ්ඤාණධාතු ච වත්තන්ති, තං රූපං මනොධාතුයා ච මනොවිඤ්ඤාණධාතුයා ච තං සම්පයුත්තකානඤ්ච ධම්මානං අවිගතපච්චයෙන පච්චයො.",
   "translit": "Cattāro khandhā arūpino aññamaññaṃ avigatapaccayena paccayo.\n\nCattāro mahābhūtā aññamaññaṃ avigatapaccayena paccayo.\n\nOkkantikkhaṇe nāmarūpaṃ aññamaññaṃ avigatapaccayena paccayo.\n\nCittacetasikā dhammā cittasamuṭṭhānānaṃ rūpānaṃ avigatapaccayena paccayo.\n\nMahābhūtā upādāya rūpānaṃ avigatapaccayena paccayo.\n\nCakkhāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nSotāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nGhānāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nJivhāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nKāyāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nRūpāyatanaṃ cakkhuviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nSaddāyatanaṃ sotaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nGandhāyatanaṃ ghānaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nRasāyatanaṃ jivhāviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nPhoṭṭhabbāyatanaṃ kāyaviññāṇadhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nRūpāyatanaṃ, saddāyatanaṃ, gandhāyatanaṃ, rasāyatanaṃ, phoṭṭhabbāyatanaṃ manodhātuyā taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.\n\nYaṃ rūpaṃ nissāya manodhātu ca manoviññāṇadhātu ca vattanti, taṃ rūpaṃ manodhātuyā ca manoviññāṇadhātuyā ca taṃ sampayuttakānañca dhammānaṃ avigatapaccayena paccayo.",
   "sinhala": "අරූපී ස්කන්ධ සතර ඔවුනොවුන්ට අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසතර මහාධාතූහු ඔවුනොවුන්ට අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nප්‍රතිසන්ධික්ෂණයෙහි නාම-රූප ඔවුනොවුන්ට අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචිත්ත චෛතසික ධර්මයෝ චිත්තජ රූපයන්ට අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nමහාභූත සතර උපාදායරූපයන්ට අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nචක්ඛායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසෝතායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඝානායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nජිව්හායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nකායායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපායතනය චක්ඛුවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nසද්දායතනය සෝතවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nගන්ධායතනය ඝානවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරසායතනය ජිව්හාවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nඵොට්ඨබ්බායතනය කායවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nරූපායතනය, සද්දායතනය, ගන්ධායතනය, රසායතනය, ඵොට්ඨබ්බායතනය මනෝධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.\n\nයම් රූපයක් නිශ්‍රයකොට මනෝධාතුවද මනෝවිඤ්ඤාණධාතුවද පවතිත්ද ඒ රූපය මනෝධාතුවටද මනෝවිඤ්ඤාණධාතුවටද ඒ හා යෙදුන ධර්මයන්ටද අවිගත ප්‍රත්‍යයෙන් ප්‍රත්‍ය වේ.",
   "english": "The four immaterial aggregates are related to one another by way of non-disappearance condition.\n\nThe four great elements are related to one another by way of non-disappearance condition.\n\nAt the moment of conception, mind and matter are related to one another by way of non-disappearance condition.\n\nMind and mental factors are related to mind-originated matter by way of non-disappearance condition.\n\nThe great elements are related to derived matter by way of non-disappearance condition.\n\nThe eye base is related to the eye-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe ear base is related to the ear-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe nose base is related to the nose-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe tongue base is related to the tongue-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe body base is related to the body-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe visible-form base is related to the eye-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe sound base is related to the ear-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe odour base is related to the nose-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe flavour base is related to the tongue-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe tangible base is related to the body-consciousness element and to the states associated with it by way of non-disappearance condition.\n\nThe visible-form, sound, odour, flavour and tangible bases are related to the mind element and to the states associated with it by way of non-disappearance condition.\n\nThe matter dependent on which the mind element and the mind-consciousness element occur is related to the mind element, to the mind-consciousness element and to the states associated with them by way of non-disappearance condition.",
   "gatha": "අවිගත ඤාණ සංජාත\nඡබ්බණ්ණ රංසි භාසුරං සම්බුද්ධං සබ්බ දස්සාවිං\nවන්දාමි පූජයාමහං",
   "short": "අවිගත",
   "shortEn": "Avigata",
   "gathaTr": "Avigata ñāṇa saṃjāta\nChabbaṇṇa raṃsi bhāsuraṃ sambuddhaṃ sabba dassāviṃ\nVandāmi pūjayāmahaṃ"
  },
 ],
 "ending": {
  "pali": "එතෙන සච්චවජ්ජෙන සොත්ථි මෙ හොතු සබ්බදා\nඑතෙන සච්චවජ්ජෙන සොත්ථි  තෙ හොතු සබ්බදා\nඑතෙන සච්චවජ්ජෙන සොත්ථි තෙ හොතු සබ්බදා\n\nසාධු ! සාධු ! සාධු !\n\nබුද්ධසාසනං චිරං තිට්ඨතු !!!",
  "translit": "Etena saccavajjena sotthi me hotu sabbadā\nEtena saccavajjena sotthi me hotu sabbadā\nEtena saccavajjena sotthi me hotu sabbadā\n\nSādhu! Sādhu! Sādhu!\n\nBuddhasāsanaṃ ciraṃ tiṭṭhatu!!!"
 },
 "footer": {
  "bless": {
   "si": "මෙම සමන්ත පට්ඨාන ධර්ම වන්දනාව පරිශීලනය කරන ඔබ සැමට,  චතුරාර්ය සත්‍යය අවබෝධයට නුවණ ලැබේවා!\nසියලු සත්ත්වයෝ සුවපත් වෙත්වා! තෙරුවන් සරණයි 🙏",
   "en": "May all who read this Samanta Paṭṭhāna Dhamma Vandanā attain the wisdom of the infinite modes of conditionality!\nMay all beings be well and happy! 🙏"
  },
  "thanks": {
   "si": "ඉදං මෙ පුඤ්ඤං සබ්බසත්තානං හොතු !",
   "en": "Idaṃ me puññaṃ sabbasattānaṃ hotu"
  }
 },
 "title": {
  "si": "සමන්ත පට්ඨාන ධර්ම වන්දනාව",
  "en": "Samanta Paṭṭhāna Dhamma Vandanā"
 },
 "subtitle": {
  "si": "වතුවීසති පච්චය",
  "en": "The Twenty-Four Conditional Relations"
 },
 "navLabel": {
  "si": "ප්‍රත්‍යය 24",
  "en": "24 Conditions"
 },
 "chipNum": true
};
   