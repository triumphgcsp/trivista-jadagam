// Bhakti tab: mantras, Gayatri mantras and slokas by deity. Texts are kept once in Devanagari and
// converted to Telugu, Kannada and Malayalam (same Unicode layout) and to Tamil with Grantha letters.
// English shows a plain transliteration. Today's deity follows the weekday.
(() => {
  const DEITY = [
    // id, names [ta, en, te, kn, ml, hi], weekday (0 = Sunday) or -1
    ["ganesha", ["விநாயகர்", "Vinayagar (Ganesha)", "వినాయకుడు", "ಗಣೇಶ", "ഗണപതി", "गणेश"], -1],
    ["murugan", ["முருகன்", "Murugan", "సుబ్రహ్మణ్యుడు", "ಸುಬ್ರಹ್ಮಣ್ಯ", "മുരുകൻ", "कार्तिकेय"], 2],
    ["shiva", ["சிவன்", "Shiva", "శివుడు", "ಶಿವ", "ശിവൻ", "शिव"], 1],
    ["durga", ["துர்கை அம்மன்", "Durga Amman", "దుర్గా దేవి", "ದುರ್ಗಾ ದೇವಿ", "ദുർഗ്ഗാ ദേവി", "दुर्गा"], 5],
    ["vishnu", ["பெருமாள்", "Perumal (Vishnu)", "విష్ణువు", "ವಿಷ್ಣು", "വിഷ്ണു", "विष्णु"], 6],
    ["lakshmi", ["மகாலட்சுமி", "Mahalakshmi", "మహాలక్ష్మి", "ಮಹಾಲಕ್ಷ್ಮಿ", "മഹാലക്ഷ്മി", "महालक्ष्मी"], 5],
    ["saraswati", ["சரஸ்வதி", "Saraswathi", "సరస్వతి", "ಸರಸ್ವತಿ", "സരസ്വതി", "सरस्वती"], 3],
    ["hanuman", ["ஆஞ்சநேயர்", "Anjaneyar (Hanuman)", "ఆంజనేయుడు", "ಆಂಜನೇಯ", "ഹനുമാൻ", "हनुमान"], 6],
    ["ayyappa", ["ஐயப்பன்", "Ayyappan", "అయ్యప్ప", "ಅಯ್ಯಪ್ಪ", "അയ്യപ്പൻ", "अय्यप्पा"], 6],
    ["surya", ["சூரிய பகவான்", "Surya", "సూర్యుడు", "ಸೂರ್ಯ", "സൂര്യൻ", "सूर्य"], 0],
    ["chandra", ["சந்திர பகவான்", "Chandra", "చంద్రుడు", "ಚಂದ್ರ", "ചന്ദ്രൻ", "चंद्र"], 1],
    ["navagraha", ["நவக்கிரகங்கள்", "Navagraha", "నవగ్రహాలు", "ನವಗ್ರಹಗಳು", "നവഗ്രഹങ്ങൾ", "नवग्रह"], 6],
    ["bhairava", ["கால பைரவர்", "Kala Bhairava", "కాలభైరవుడు", "ಕಾಲಭೈರವ", "കാലഭൈരവൻ", "काल भैरव"], 0],
    ["guru", ["குரு", "Guru", "గురువు", "ಗುರು", "ഗുരു", "गुरु"], 4],
    ["common", ["பொது மந்திரங்கள்", "Universal mantras", "సాధారణ మంత్రాలు", "ಸಾಮಾನ್ಯ ಮಂತ್ರಗಳು", "പൊതു മന്ത്രങ്ങൾ", "सामान्य मंत्र"], -1],
  ];
  // kind: m = moola mantra, g = Gayatri, s = sloka. [deva, english]
  const TEXT = {
    ganesha: [["m", "ॐ गं गणपतये नमः", "Om Gam Ganapataye Namaha"],
      ["g", "ॐ एकदन्ताय विद्महे । वक्रतुण्डाय धीमहि । तन्नो दन्ती प्रचोदयात् ॥", "Om Ekadantaya Vidmahe, Vakratundaya Dhimahi, Tanno Danti Prachodayat"],
      ["s", "शुक्लाम्बरधरं विष्णुं शशिवर्णं चतुर्भुजम् ।\nप्रसन्नवदनं ध्यायेत् सर्वविघ्नोपशान्तये ॥", "Shuklambaradharam Vishnum Shashivarnam Chaturbhujam,\nPrasanna Vadanam Dhyayet Sarva Vighnopa Shantaye"]],
    murugan: [["m", "ॐ शरवणभवाय नमः", "Om Sharavanabhavaya Namaha"],
      ["g", "ॐ तत्पुरुषाय विद्महे । महासेनाय धीमहि । तन्नः षण्मुखः प्रचोदयात् ॥", "Om Tatpurushaya Vidmahe, Mahasenaya Dhimahi, Tannah Shanmukhah Prachodayat"]],
    shiva: [["m", "ॐ नमः शिवाय", "Om Namah Shivaya"],
      ["g", "ॐ तत्पुरुषाय विद्महे । महादेवाय धीमहि । तन्नो रुद्रः प्रचोदयात् ॥", "Om Tatpurushaya Vidmahe, Mahadevaya Dhimahi, Tanno Rudrah Prachodayat"],
      ["s", "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय माऽमृतात् ॥", "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam,\nUrvarukamiva Bandhanan Mrityor Mukshiya Maamritat"]],
    durga: [["m", "ॐ दुं दुर्गायै नमः", "Om Dum Durgayai Namaha"],
      ["g", "ॐ कात्यायनाय विद्महे । कन्यकुमारि धीमहि । तन्नो दुर्गिः प्रचोदयात् ॥", "Om Katyayanaya Vidmahe, Kanyakumari Dhimahi, Tanno Durgih Prachodayat"],
      ["s", "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥", "Sarva Mangala Mangalye Shive Sarvartha Sadhike,\nSharanye Tryambake Gauri Narayani Namostute"]],
    vishnu: [["m", "ॐ नमो नारायणाय", "Om Namo Narayanaya"],
      ["g", "ॐ नारायणाय विद्महे । वासुदेवाय धीमहि । तन्नो विष्णुः प्रचोदयात् ॥", "Om Narayanaya Vidmahe, Vasudevaya Dhimahi, Tanno Vishnuh Prachodayat"],
      ["s", "शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं\nविश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम् ।\nलक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यं\nवन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम् ॥", "Shantakaram Bhujagashayanam Padmanabham Suresham\nVishvadharam Gaganasadrisham Meghavarnam Shubhangam,\nLakshmikantam Kamalanayanam Yogibhirdhyanagamyam\nVande Vishnum Bhavabhayaharam Sarvalokaikanatham"]],
    lakshmi: [["m", "ॐ श्रीं महालक्ष्म्यै नमः", "Om Shreem Mahalakshmyai Namaha"],
      ["g", "ॐ महालक्ष्म्यै च विद्महे । विष्णुपत्न्यै च धीमहि । तन्नो लक्ष्मीः प्रचोदयात् ॥", "Om Mahalakshmyai Cha Vidmahe, Vishnupatnyai Cha Dhimahi, Tanno Lakshmih Prachodayat"]],
    saraswati: [["m", "ॐ ऐं सरस्वत्यै नमः", "Om Aim Saraswatyai Namaha"],
      ["g", "ॐ वाग्देव्यै च विद्महे । विरिञ्चिपत्न्यै च धीमहि । तन्नो वाणी प्रचोदयात् ॥", "Om Vagdevyai Cha Vidmahe, Virinchipatnyai Cha Dhimahi, Tanno Vani Prachodayat"],
      ["s", "सरस्वति नमस्तुभ्यं वरदे कामरूपिणि ।\nविद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा ॥", "Saraswati Namastubhyam Varade Kamarupini,\nVidyarambham Karishyami Siddhirbhavatu Me Sada"]],
    hanuman: [["m", "ॐ श्री हनुमते नमः", "Om Shri Hanumate Namaha"],
      ["g", "ॐ आञ्जनेयाय विद्महे । वायुपुत्राय धीमहि । तन्नो हनुमत् प्रचोदयात् ॥", "Om Anjaneyaya Vidmahe, Vayuputraya Dhimahi, Tanno Hanumat Prachodayat"],
      ["s", "मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम् ।\nवातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये ॥", "Manojavam Marutatulyavegam Jitendriyam Buddhimatam Varishtham,\nVatatmajam Vanarayuthamukhyam Shriramadutam Sharanam Prapadye"]],
    ayyappa: [["m", "स्वामिये शरणम् अय्यप्पा", "Swamiye Saranam Ayyappa"],
      ["g", "ॐ भूतनाथाय विद्महे । भवपुत्राय धीमहि । तन्नः शास्ता प्रचोदयात् ॥", "Om Bhutanathaya Vidmahe, Bhavaputraya Dhimahi, Tannah Shasta Prachodayat"]],
    surya: [["m", "ॐ सूर्याय नमः", "Om Suryaya Namaha"],
      ["g", "ॐ भास्कराय विद्महे । महद्द्युतिकराय धीमहि । तन्नो आदित्यः प्रचोदयात् ॥", "Om Bhaskaraya Vidmahe, Mahadyutikaraya Dhimahi, Tanno Adityah Prachodayat"]],
    chandra: [["m", "ॐ सों सोमाय नमः", "Om Som Somaya Namaha"],
      ["g", "ॐ क्षीरपुत्राय विद्महे । अमृततत्त्वाय धीमहि । तन्नश्चन्द्रः प्रचोदयात् ॥", "Om Kshiraputraya Vidmahe, Amritatattvaya Dhimahi, Tannashchandrah Prachodayat"]],
    bhairava: [["m", "ॐ कालभैरवाय नमः", "Om Kalabhairavaya Namaha"],
      ["g", "ॐ कालकालाय विद्महे । कालातीताय धीमहि । तन्नो भैरवः प्रचोदयात् ॥", "Om Kalakalaya Vidmahe, Kalatitaya Dhimahi, Tanno Bhairavah Prachodayat"]],
    navagraha: [["s", "आरोग्यं प्रददातु नो दिनकरः चन्द्रो यशो निर्मलं\nभूतिं भूमिसुतः सुधांशुतनयः प्रज्ञां गुरुर्गौरवम् ।\nकाव्यः कोमलवाग्विलासमतुलं मन्दो मुदं सर्वदा\nराहुर्बाहुबलं विरोधशमनं केतुः कुलस्योन्नतिम् ॥", "Arogyam Pradadatu No Dinakarah Chandro Yasho Nirmalam\nBhutim Bhumisutah Sudhamshutanayah Prajnam Gururgauravam,\nKavyah Komalavagvilasamatulam Mando Mudam Sarvada\nRahurbahubalam Virodhashamanam Ketuh Kulasyonnatim"]],
    guru: [["s", "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः ।\nगुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः ॥", "Gururbrahma Gururvishnuh Gururdevo Maheshvarah,\nGuruh Sakshat Parabrahma Tasmai Shrigurave Namah"]],
    common: [["g", "ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥", "Om Bhur Bhuvah Svah,\nTat Savitur Varenyam Bhargo Devasya Dhimahi,\nDhiyo Yo Nah Prachodayat"],
      ["s", "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥\nॐ शान्तिः शान्तिः शान्तिः ॥", "Sarve Bhavantu Sukhinah Sarve Santu Niramayah,\nSarve Bhadrani Pashyantu Ma Kashchid Duhkhabhag Bhavet,\nOm Shantih Shantih Shantih"],
      ["s", "असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।\nमृत्योर्मा अमृतं गमय ॥", "Asato Ma Sadgamaya, Tamaso Ma Jyotirgamaya,\nMrityorma Amritam Gamaya"]],
  };
  const TX = {
    ta: { tab: "பக்தி", today: "இன்றைய தெய்வம்", m: "மூல மந்திரம்", g: "காயத்ரி மந்திரம்", s: "ஸ்லோகம்", count: "ஜப எண்ணிக்கையில் சொல்ல", copy: "நகலெடு", copied: "நகலெடுக்கப்பட்டது", all: "அனைத்து தெய்வங்கள்", note: "ஸ்தோத்திரங்கள் பொது மூலங்களிலிருந்து (StotraSamhita / sanskritdocuments.org) எடுக்கப்பட்டு தானாக தமிழ் எழுத்தில் மாற்றப்பட்டவை. தயவுசெய்து குருவிடம் சரிபார்த்துக் கொள்ளுங்கள்.", stotras: "ஸ்தோத்திரங்கள்", none: "இல்லை" },
    en: { tab: "Bhakti", today: "Today's deity", m: "Moola mantra", g: "Gayatri mantra", s: "Sloka", count: "Chant with counter", copy: "Copy", copied: "Copied", all: "All deities", note: "Stotras come from public sources (StotraSamhita / sanskritdocuments.org) and are converted to each script automatically. Please verify with your guru or priest.", stotras: "Stotras", none: "None yet" },
    te: { tab: "భక్తి", today: "నేటి దైవం", m: "మూల మంత్రం", g: "గాయత్రీ మంత్రం", s: "శ్లోకం", count: "జప గణనతో చదవండి", copy: "కాపీ", copied: "కాపీ అయింది", all: "అన్ని దైవాలు", note: "స్తోత్రాలు బహిరంగ మూలాల (StotraSamhita / sanskritdocuments.org) నుండి తీసుకుని స్వయంచాలకంగా తెలుగు లిపిలోకి మార్చబడ్డాయి. దయచేసి గురువుతో సరిచూసుకోండి.", stotras: "స్తోత్రాలు", none: "ఇంకా లేవు" },
    kn: { tab: "ಭಕ್ತಿ", today: "ಇಂದಿನ ದೇವರು", m: "ಮೂಲ ಮಂತ್ರ", g: "ಗಾಯತ್ರಿ ಮಂತ್ರ", s: "ಶ್ಲೋಕ", count: "ಜಪ ಎಣಿಕೆಯೊಂದಿಗೆ ಹೇಳಿ", copy: "ನಕಲಿಸಿ", copied: "ನಕಲಿಸಲಾಗಿದೆ", all: "ಎಲ್ಲಾ ದೇವರುಗಳು", note: "ಸ್ತೋತ್ರಗಳನ್ನು ಸಾರ್ವಜನಿಕ ಮೂಲಗಳಿಂದ (StotraSamhita / sanskritdocuments.org) ಪಡೆದು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕನ್ನಡ ಲಿಪಿಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಗುರುಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.", stotras: "ಸ್ತೋತ್ರಗಳು", none: "ಇನ್ನೂ ಇಲ್ಲ" },
    ml: { tab: "ഭക്തി", today: "ഇന്നത്തെ ദേവൻ", m: "മൂലമന്ത്രം", g: "ഗായത്രി മന്ത്രം", s: "ശ്ലോകം", count: "ജപ എണ്ണത്തോടെ ചൊല്ലുക", copy: "പകർത്തുക", copied: "പകർത്തി", all: "എല്ലാ ദേവതകളും", note: "സ്തോത്രങ്ങൾ പൊതു സ്രോതസ്സുകളിൽ (StotraSamhita / sanskritdocuments.org) നിന്ന് എടുത്ത് സ്വയം മലയാള ലിപിയിലാക്കിയതാണ്. ദയവായി ഗുരുവിനോട് ഉറപ്പാക്കുക.", stotras: "സ്തോത്രങ്ങൾ", none: "ഇതുവരെ ഇല്ല" },
    hi: { tab: "भक्ति", today: "आज के देवता", m: "मूल मंत्र", g: "गायत्री मंत्र", s: "श्लोक", count: "जप गणना के साथ जपें", copy: "कॉपी", copied: "कॉपी हुआ", all: "सभी देवता", note: "स्तोत्र सार्वजनिक स्रोतों (StotraSamhita / sanskritdocuments.org) से लिए गए हैं। कृपया अपने गुरु या पुजारी से जाँच लें।", stotras: "स्तोत्र", none: "अभी नहीं" },
  };
  for (const l of Object.keys(T)) T[l].tab_bhakti = (TX[l] || TX.en).tab;
  const LI = { ta: 0, en: 1, te: 2, kn: 3, ml: 4, hi: 5 };
  // Devotional songs: free to play on YouTube (official temple and music channels). We only link to a
  // search in the chosen language, so nothing is copied and the listener picks the channel.
  const SONG = {
    ta: { title: "பக்திப் பாடல்கள் கேட்க (இலவசம்)", songs: "பாடல்கள்", live: "நேரலை", mantra: "மந்திர ஜபம்", note: "YouTube-இல் இலவசமாகக் கேட்கலாம்; அதிகாரப்பூர்வ கோயில் அல்லது இசை நிறுவனச் சேனல்களைத் தேர்ந்தெடுக்கவும்." },
    en: { title: "Listen to devotional songs (free)", songs: "Songs", live: "Live", mantra: "Mantra chant", note: "Free on YouTube; prefer official temple or music-label channels." },
    te: { title: "భక్తి పాటలు వినండి (ఉచితం)", songs: "పాటలు", live: "ప్రత్యక్షం", mantra: "మంత్ర జపం", note: "YouTube లో ఉచితం; అధికారిక ఆలయ లేదా సంగీత సంస్థ ఛానెళ్లు ఎంచుకోండి." },
    kn: { title: "ಭಕ್ತಿ ಗೀತೆಗಳನ್ನು ಕೇಳಿ (ಉಚಿತ)", songs: "ಗೀತೆಗಳು", live: "ನೇರ ಪ್ರಸಾರ", mantra: "ಮಂತ್ರ ಜಪ", note: "YouTube ನಲ್ಲಿ ಉಚಿತ; ಅಧಿಕೃತ ದೇವಾಲಯ ಅಥವಾ ಸಂಗೀತ ಸಂಸ್ಥೆ ಚಾನೆಲ್‌ಗಳನ್ನು ಆರಿಸಿ." },
    ml: { title: "ഭക്തിഗാനങ്ങൾ കേൾക്കുക (സൗജന്യം)", songs: "ഗാനങ്ങൾ", live: "തത്സമയം", mantra: "മന്ത്ര ജപം", note: "YouTube-ൽ സൗജന്യം; ഔദ്യോഗിക ക്ഷേത്ര അല്ലെങ്കിൽ സംഗീത ചാനലുകൾ തിരഞ്ഞെടുക്കുക." },
    hi: { title: "भक्ति गीत सुनें (निःशुल्क)", songs: "भजन", live: "लाइव", mantra: "मंत्र जाप", note: "YouTube पर निःशुल्क; आधिकारिक मंदिर या संगीत कंपनी के चैनल चुनें।" },
  };
  const LANGNAME = { ta: "Tamil", en: "", te: "Telugu", kn: "Kannada", ml: "Malayalam", hi: "Hindi" };
  const SONGWORD = { ta: "பக்தி பாடல்கள்", te: "భక్తి పాటలు", kn: "ಭಕ್ತಿ ಗೀತೆಗಳು", ml: "ഭക്തിഗാനങ്ങൾ", hi: "भजन", en: "devotional songs" };
  function songs(id) {
    const y = SONG[lang] || SONG.en, d = DEITY.find((q) => q[0] === id), nm = d[1][LI[lang] ?? 1], en = d[1][1].split(" (")[0];
    const yt = (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
    const base = `${nm} ${SONGWORD[lang] || SONGWORD.en} ${LANGNAME[lang]}`.trim();
    const mantra = TEXT[id]?.find((t) => t[0] === "m");
    return `<div class="row small">
      <a class="primary sm" target="_blank" rel="noopener" href="${yt(base)}">▶ ${y.songs}</a>
      <a class="ghost sm" target="_blank" rel="noopener" href="${yt(base + " live")}&sp=EgJAAQ%253D%253D">🔴 ${y.live}</a>
      ${mantra ? `<a class="ghost sm" target="_blank" rel="noopener" href="${yt(mantra[2] + " 108 times")}">📿 ${y.mantra}</a>` : ""}
      <a class="ghost sm" target="_blank" rel="noopener" href="https://music.youtube.com/search?q=${encodeURIComponent(en + " devotional " + LANGNAME[lang])}">YouTube Music</a></div>
      <p class="muted small">${y.note}</p>`;
  }

  // Devanagari -> Telugu / Kannada / Malayalam by Unicode block offset.
  const OFF = { te: 0x300, kn: 0x380, ml: 0x400 };
  const OM = { te: "ఓం", kn: "ಓಂ", ml: "ഓം" };
  function shift(s, l) {
    let o = "";
    for (const ch of s) {
      const c = ch.codePointAt(0);
      if (ch === "ॐ") o += OM[l];
      else if ((c >= 0x0901 && c <= 0x094d) || (c >= 0x0960 && c <= 0x096f && c !== 0x0964 && c !== 0x0965) || c === 0x0950) o += String.fromCodePoint(c + OFF[l]);
      else if (c === 0x093c) { /* nukta */ }
      else o += ch;
    }
    return o;
  }
  // Devanagari -> Tamil (with Grantha letters, the way Tamil prayer books print Sanskrit).
  const TC = { क: "க", ख: "க", ग: "க", घ: "க", ङ: "ங", च: "ச", छ: "ச", ज: "ஜ", झ: "ஜ", ञ: "ஞ", ट: "ட", ठ: "ட", ड: "ட", ढ: "ட", ण: "ண",
    त: "த", थ: "த", ळ: "ள", ऴ: "ழ", "\u095d": "ட", "\u095c": "ட", "ढ़": "ட", "ड़": "ட", "क़": "க", "ज़": "ஜ", "फ़": "ப", ऱ: "ற", ऩ: "ன", द: "த", ध: "த", न: "ந", प: "ப", फ: "ப", ब: "ப", भ: "ப", म: "ம", य: "ய", र: "ர", ल: "ல", व: "வ", श: "ஶ", ष: "ஷ", स: "ஸ", ह: "ஹ" };
  const TV = { अ: "அ", आ: "ஆ", इ: "இ", ई: "ஈ", उ: "உ", ऊ: "ஊ", ऋ: "ரு", ए: "ஏ", ऐ: "ஐ", ओ: "ஓ", औ: "ஔ" };
  const TM = { "ा": "ா", "ि": "ி", "ी": "ீ", "ु": "ு", "ू": "ூ", "ृ": "்ரு", "ॄ": "்ரூ", "ॢ": "்லு", "े": "ே", "ै": "ை", "ो": "ோ", "ौ": "ௌ" };
  function tamil(s) {
    const a = [...s]; let o = "";
    for (let i = 0; i < a.length; i++) {
      const ch = a[i], nx = a[i + 1];
      if (ch === "ॐ") o += "ஓம்";
      else if (TC[ch]) {
        // न at a word start is ந, inside a word ன (Tamil spelling), except before त/द.
        let c = TC[ch];
        if (ch === "न" && i > 0 && /[ऀ-ॿ]/.test(a[i - 1]) && a[i - 1] !== " " && !(nx === "्" && ["त", "द", "थ", "ध"].includes(a[i + 2]))) c = "ன";
        if (ch === "क" && nx === "्" && a[i + 2] === "ष") { o += "க்ஷ"; i += 2; c = null; if (TM[a[i + 1]]) { o += TM[a[++i]]; } else if (a[i + 1] === "्") { o += "்"; i++; } }
        if (c) {
          o += c;
          if (nx === "्") { o += "்"; i++; }
          else if (TM[nx]) { o += TM[nx]; i++; }
        }
      } else if (TV[ch]) o += TV[ch];
      else if (ch === "ं" || ch === "ँ") o += "ம்";
      else if (ch === "ः") o += TC[nx] ? ":" : "ஹ";
      else if (ch === "ऽ" || ch === "़") o += "";
      else if (ch >= "०" && ch <= "९") o += String(ch.charCodeAt(0) - 0x0966);
      else o += ch;
    }
    return o.replace("ஶ்ரீ", "ஸ்ரீ");
  }
  // Devanagari -> IAST for English readers of the long stotras.
  const IC = { क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "ṅ", च: "c", छ: "ch", ज: "j", झ: "jh", ञ: "ñ", ट: "ṭ", ठ: "ṭh", ड: "ḍ", ढ: "ḍh", ण: "ṇ",
    त: "t", थ: "th", द: "d", ध: "dh", न: "n", प: "p", फ: "ph", ब: "b", भ: "bh", म: "m", य: "y", र: "r", ल: "l", ळ: "ḷ", "ढ़": "ṛh", "ड़": "ṛ", व: "v", श: "ś", ष: "ṣ", स: "s", ह: "h" };
  const IV = { अ: "a", आ: "ā", इ: "i", ई: "ī", उ: "u", ऊ: "ū", ऋ: "ṛ", ॠ: "ṝ", ए: "e", ऐ: "ai", ओ: "o", औ: "au" };
  const IM = { "ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū", "ृ": "ṛ", "ॄ": "ṝ", "ॢ": "ḷ", "े": "e", "ै": "ai", "ो": "o", "ौ": "au" };
  function iast(s) {
    const a = [...s]; let o = "";
    for (let i = 0; i < a.length; i++) {
      const ch = a[i], nx = a[i + 1];
      if (ch === "ॐ") o += "oṃ";
      else if (IC[ch]) { o += IC[ch]; if (nx === "्") i++; else if (IM[nx]) { o += IM[nx]; i++; } else if (nx !== "़") o += "a"; }
      else if (IV[ch]) o += IV[ch];
      else if (ch === "ं") o += "ṃ"; else if (ch === "ँ") o += "m̐"; else if (ch === "ः") o += "ḥ";
      else if (ch === "ऽ") o += "'"; else if (ch === "़") { /* nukta */ }
      else if (ch >= "०" && ch <= "९") o += String(ch.charCodeAt(0) - 0x0966);
      else o += ch;
    }
    return o;
  }
  const conv = (deva) => (lang === "en" ? iast(deva) : lang === "hi" ? deva : lang === "ta" ? tamil(deva).replace(/ஶ்ரீ/g, "ஸ்ரீ") : shift(deva, lang));
  const script = (deva, en) => (lang === "en" ? en : lang === "hi" ? deva : lang === "ta" ? tamil(deva).replace(/ஶ்ரீ/g, "ஸ்ரீ") : shift(deva, lang));

  const X = () => TX[lang] || TX.en;
  let stP = null;
  const loadStotras = () => (stP ||= fetch("data/stotras.json" + (document.querySelector('script[src^="bhakti-ui.js"]')?.src.split("?")[1] ? "?" + document.querySelector('script[src^="bhakti-ui.js"]').src.split("?")[1] : "")).then((r) => r.json()));
  const root = $("#bhakti");
  let pick = null;
  function render() {
    const x = X(), wd = new Date().getDay();
    const todays = DEITY.filter((d) => d[2] === wd).map((d) => d[0]);
    const sel = pick || todays[0] || "ganesha";
    const name = (id) => DEITY.find((d) => d[0] === id)[1][LI[lang] ?? 1];
    root.innerHTML = `<div class="leaf-card">
      <p class="muted">${x.today}: ${todays.map((id) => `<button class="pill ${id === sel ? "on" : ""}" data-d="${id}">${name(id)}</button>`).join(" ")}</p>
      <label>${x.all} <select id="bh-sel">${DEITY.map((d) => `<option value="${d[0]}" ${d[0] === sel ? "selected" : ""}>${d[1][LI[lang] ?? 1]}</option>`).join("")}</select></label>
      <h3 class="bh-title">${name(sel)}</h3>
      ${TEXT[sel].map(([k, dv, en], i) => `<div class="mantra"><div class="muted small">${x[k]}</div>
        <p class="bh-text">${esc(script(dv, en)).replace(/\n/g, "<br>")}</p>
        ${lang !== "en" ? `<p class="muted small bh-en">${esc(en).replace(/\n/g, "<br>")}</p>` : ""}
        <button class="ghost sm" data-copy="${i}">${x.copy}</button> <button class="ghost sm" data-japa="1">📿 ${x.count}</button></div>`).join("")}
      <h3 class="bh-title">🎵 ${SONG[lang]?.title || SONG.en.title}</h3>${songs(sel)}
      <h3 class="bh-title">${x.stotras}</h3><div id="bh-st" class="muted">…</div>
      <p class="muted small">${x.note}</p></div>`;
    loadStotras().then((all) => {
      const list = all[sel] || [], box = root.querySelector("#bh-st"); if (!box) return;
      box.innerHTML = list.length ? list.map((st, i) => `<details class="stotra" data-i="${i}"><summary>${esc(conv(st.title))}</summary><div class="st-body"></div></details>`).join("") : x.none;
      box.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", () => {
        const body = d.querySelector(".st-body"); if (!d.open || body.dataset.done) return;
        let n = 0;
        body.innerHTML = list[+d.dataset.i].body.map((v) => typeof v === "string"
          ? `<h4>${esc(conv(v))}</h4>` : `<p class="verse">${v.map((l) => esc(conv(l))).join("<br>")} <span class="vn">${++n}</span></p>`).join("");
        body.dataset.done = 1;
      }));
    }).catch(() => { const b = root.querySelector("#bh-st"); if (b) b.textContent = ""; });
    root.querySelector("#bh-sel").onchange = (e) => { pick = e.target.value; render(); };
    root.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.d) { pick = b.dataset.d; render(); }
      else if (b.dataset.copy !== undefined) {
        const [, dv, en] = TEXT[sel][+b.dataset.copy];
        navigator.clipboard?.writeText(script(dv, en)); b.textContent = "✓ " + x.copied;
      } else if (b.dataset.japa) document.querySelector('button[data-tab="tools"]').click();
    };
  }
  let rendered = null;
  document.querySelector('button[data-tab="bhakti"]').addEventListener("click", () => { if (rendered !== lang) { render(); rendered = lang; } });
  new MutationObserver(() => { if (root.classList.contains("on")) { render(); rendered = lang; } else rendered = null; })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  globalThis.__bhaktiTamil = tamil;
  globalThis.__conv = conv;
})();
