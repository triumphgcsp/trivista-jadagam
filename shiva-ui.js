// Sivan tab: Sivapuranam (Manikkavasagar), Om Namah Shivaya japa, upcoming Pradosham and
// Masa Sivaratri days, and the Paadal Petra Sivan temples with search, filters and "near me".
(() => {
  const TX = {
    ta: { tab: "சிவன்", sp: "சிவபுராணம்", by: "மாணிக்கவாசகர் அருளிய திருவாசகம்", japa: "ஓம் நமசிவாய ஜபம்", open: "ஜப எண்ணிக்கை திற",
      pr: "வரும் பிரதோஷம் & மாத சிவராத்திரி", ics: "நினைவூட்டல்", temples: "பாடல் பெற்ற சிவத் தலங்கள்", search: "தேடு (ஊர், சுவாமி, மாவட்டம்)",
      dist: "மாவட்டம்", nadu: "நாடு", all: "அனைத்தும்", near: "📍 அருகிலுள்ளவை", visited: "சென்றுள்ளேன்", map: "வரைபடம்", goddess: "அம்பாள்", tree: "தல விருட்சம்",
      tank: "தீர்த்தம்", sung: "பாடியவர்", km: "கி.மீ", shown: "காட்டப்படுகிறது", size: "எழுத்து அளவு",
      saints: ["சம்பந்தர்", "அப்பர்", "சுந்தரர்", "மாணிக்கவாசகர்"], src: "கோயில் விவரங்கள் பொது மூலங்களிலிருந்து; செல்லும் முன் சரிபார்க்கவும்." },
    en: { tab: "Sivan", sp: "Sivapuranam", by: "Thiruvasagam by Manikkavasagar", japa: "Om Namah Shivaya japa", open: "Open chant counter",
      pr: "Coming Pradosham and Masa Sivaratri", ics: "Reminder", temples: "Paadal Petra Sivan temples", search: "Search (town, deity, district)",
      dist: "District", nadu: "Region", all: "All", near: "📍 Near me", visited: "Visited", map: "Map", goddess: "Goddess", tree: "Sacred tree",
      tank: "Temple tank", sung: "Sung by", km: "km", shown: "shown", size: "Text size",
      saints: ["Sambandar", "Appar", "Sundarar", "Manikkavasagar"], src: "Temple details come from public sources; please check before you travel." },
    te: { tab: "శివుడు", sp: "శివపురాణం", by: "మాణిక్యవాచకర్ తిరువాచకం", japa: "ఓం నమః శివాయ జపం", open: "జప గణన తెరవండి",
      pr: "రాబోయే ప్రదోషం & మాస శివరాత్రి", ics: "రిమైండర్", temples: "పాడల్ పెట్ర శివాలయాలు (తమిళనాడు)", search: "వెతకండి (ఊరు, దైవం, జిల్లా)",
      dist: "జిల్లా", nadu: "ప్రాంతం", all: "అన్నీ", near: "📍 దగ్గరలో", visited: "దర్శించాను", map: "మ్యాప్", goddess: "అమ్మవారు", tree: "స్థల వృక్షం",
      tank: "తీర్థం", sung: "గానం చేసినవారు", km: "కి.మీ", shown: "చూపబడుతున్నాయి", size: "అక్షర పరిమాణం",
      saints: ["సంబందర్", "అప్పర్", "సుందరర్", "మాణిక్యవాచకర్"], src: "ఆలయ వివరాలు బహిరంగ మూలాల నుండి; ప్రయాణానికి ముందు సరిచూసుకోండి." },
    kn: { tab: "ಶಿವ", sp: "ಶಿವಪುರಾಣಂ", by: "ಮಾಣಿಕ್ಯವಾಚಕರ ತಿರುವಾಚಕಂ", japa: "ಓಂ ನಮಃ ಶಿವಾಯ ಜಪ", open: "ಜಪ ಎಣಿಕೆ ತೆರೆಯಿರಿ",
      pr: "ಮುಂದಿನ ಪ್ರದೋಷ & ಮಾಸ ಶಿವರಾತ್ರಿ", ics: "ಜ್ಞಾಪನೆ", temples: "ಪಾಡಲ್ ಪೆಟ್ರ ಶಿವ ದೇವಾಲಯಗಳು (ತಮಿಳುನಾಡು)", search: "ಹುಡುಕಿ (ಊರು, ದೇವರು, ಜಿಲ್ಲೆ)",
      dist: "ಜಿಲ್ಲೆ", nadu: "ಪ್ರದೇಶ", all: "ಎಲ್ಲಾ", near: "📍 ಹತ್ತಿರದ", visited: "ಭೇಟಿ ನೀಡಿದ್ದೇನೆ", map: "ನಕ್ಷೆ", goddess: "ಅಮ್ಮನವರು", tree: "ಸ್ಥಳ ವೃಕ್ಷ",
      tank: "ತೀರ್ಥ", sung: "ಹಾಡಿದವರು", km: "ಕಿ.ಮೀ", shown: "ತೋರಿಸಲಾಗಿದೆ", size: "ಅಕ್ಷರ ಗಾತ್ರ",
      saints: ["ಸಂಬಂದರ್", "ಅಪ್ಪರ್", "ಸುಂದರರ್", "ಮಾಣಿಕ್ಯವಾಚಕರ್"], src: "ದೇವಾಲಯದ ವಿವರಗಳು ಸಾರ್ವಜನಿಕ ಮೂಲಗಳಿಂದ; ಪ್ರಯಾಣದ ಮೊದಲು ಪರಿಶೀಲಿಸಿ." },
    ml: { tab: "ശിവൻ", sp: "ശിവപുരാണം", by: "മാണിക്യവാചകരുടെ തിരുവാചകം", japa: "ഓം നമഃ ശിവായ ജപം", open: "ജപ എണ്ണം തുറക്കുക",
      pr: "വരുന്ന പ്രദോഷം & മാസ ശിവരാത്രി", ics: "ഓർമ്മപ്പെടുത്തൽ", temples: "പാടൽ പെറ്റ ശിവക്ഷേത്രങ്ങൾ (തമിഴ്നാട്)", search: "തിരയുക (ഊര്, ദേവൻ, ജില്ല)",
      dist: "ജില്ല", nadu: "പ്രദേശം", all: "എല്ലാം", near: "📍 അടുത്തുള്ളവ", visited: "സന്ദർശിച്ചു", map: "മാപ്പ്", goddess: "ദേവി", tree: "സ്ഥലവൃക്ഷം",
      tank: "തീർത്ഥം", sung: "പാടിയവർ", km: "കി.മീ", shown: "കാണിക്കുന്നു", size: "അക്ഷര വലുപ്പം",
      saints: ["സംബന്ദർ", "അപ്പർ", "സുന്ദരർ", "മാണിക്യവാചകർ"], src: "ക്ഷേത്ര വിവരങ്ങൾ പൊതു സ്രോതസ്സുകളിൽ നിന്ന്; യാത്രയ്ക്ക് മുമ്പ് ഉറപ്പാക്കുക." },
    hi: { tab: "शिव", sp: "शिवपुराणम् (तमिल)", by: "माणिक्कवाचकर का तिरुवाचकम्", japa: "ॐ नमः शिवाय जप", open: "जप गणना खोलें",
      pr: "आगामी प्रदोष व्रत और मासिक शिवरात्रि", ics: "रिमाइंडर", temples: "पाडल पेट्र शिव मंदिर (तमिलनाडु)", search: "खोजें (नगर, देवता, ज़िला)",
      dist: "ज़िला", nadu: "क्षेत्र", all: "सभी", near: "📍 पास के", visited: "दर्शन किए", map: "नक्शा", goddess: "देवी", tree: "स्थल वृक्ष",
      tank: "तीर्थ", sung: "गायक संत", km: "कि.मी.", shown: "दिखाए गए", size: "अक्षर आकार",
      saints: ["संबंदर", "अप्पर", "सुंदरर", "माणिक्कवाचकर"], src: "मंदिर विवरण सार्वजनिक स्रोतों से; यात्रा से पहले जाँच लें।" },
  };
  const FEST = { ta: ["பிரதோஷம்", "மாத சிவராத்திரி"], en: ["Pradosham", "Masa Sivaratri"], te: ["ప్రదోషం", "మాస శివరాత్రి"],
    kn: ["ಪ್ರದೋಷ", "ಮಾಸ ಶಿವರಾತ್ರಿ"], ml: ["പ്രദോഷം", "മാസ ശിവരാത്രി"], hi: ["प्रदोष व्रत", "मासिक शिवरात्रि"] };
  const SHIVARATRI = { ta: "சிவராத்திரி", en: "Shivaratri", te: "శివరాత్రి", kn: "ಶಿವರಾತ್ರಿ", ml: "ശിവരാത്രി", hi: "शिवरात्रि" };
  for (const l of Object.keys(T)) T[l].tab_shiva = (TX[l] || TX.en).tab;
  const X = () => TX[lang] || TX.en;
  const root = $("#shiva");
  // Temple groups, prayer purposes and the 63 Nayanmars (data/sivan_extra.json).
  const GL = {
    pancha_bhoota: ["பஞ்சபூதத் தலங்கள்", "Pancha Bhoota (five elements)", "పంచభూత క్షేత్రాలు", "ಪಂಚಭೂತ ಕ್ಷೇತ್ರಗಳು", "പഞ്ചഭൂത ക്ഷേത്രങ്ങൾ", "पंचभूत स्थल"],
    pancha_sabhai: ["பஞ்ச சபைகள் (நடராஜர்)", "Pancha Sabhai (Nataraja halls)", "పంచ సభలు (నటరాజ)", "ಪಂಚ ಸಭೆಗಳು (ನಟರಾಜ)", "പഞ്ചസഭകൾ (നടരാജൻ)", "पंच सभा (नटराज)"],
    navagraha: ["நவக்கிரகத் தலங்கள்", "Navagraha temples", "నవగ్రహ క్షేత్రాలు", "ನವಗ್ರಹ ಕ್ಷೇತ್ರಗಳು", "നവഗ്രഹ ക്ഷേത്രങ്ങൾ", "नवग्रह मंदिर"],
    atta_veerattanam: ["அட்ட வீரட்டானங்கள்", "Atta Veerattanam (8 heroic deeds)", "అష్ట వీరట్టానాలు", "ಅಷ್ಟ ವೀರಟ್ಟಾನಗಳು", "അഷ്ട വീരട്ടാനങ്ങൾ", "अष्ट वीरट्टानम्"],
    sapta_vidanga: ["சப்த விடங்கத் தலங்கள்", "Sapta Vidanga (7 Thyagaraja)", "సప్త విటంక క్షేత్రాలు", "ಸಪ್ತ ವಿಟಂಕ ಕ್ಷೇತ್ರಗಳು", "സപ്ത വിടങ്ക ക്ഷേത്രങ്ങൾ", "सप्त विटंक स्थल"],
    saptha_sthanam: ["திருவையாறு சப்தஸ்தானம்", "Thiruvaiyaru Saptha Sthanam", "తిరువైయారు సప్తస్థానం", "ತಿರುವೈಯಾರು ಸಪ್ತಸ್ಥಾನ", "തിരുവൈയാറ് സപ്തസ്ഥാനം", "तिरुवैयारु सप्तस्थानम्"],
    kashi_equal: ["காசிக்கு இணையான தலங்கள்", "Equal to Kashi", "కాశీతో సమానమైనవి", "ಕಾಶಿಗೆ ಸಮಾನ", "കാശിക്ക് തുല്യം", "काशी के समान"],
    pancha_aranya: ["பஞ்ச ஆரண்யத் தலங்கள்", "Pancha Aranya (5 forests)", "పంచారణ్య క్షేత్రాలు", "ಪಂಚಾರಣ್ಯ ಕ್ಷೇತ್ರಗಳು", "പഞ്ചാരണ്യ ക്ഷേത്രങ്ങൾ", "पंचारण्य स्थल"],
    maada_koil: ["மாடக் கோயில்கள் (கோச்செங்கட் சோழன்)", "Maada Koil (raised temples of Kochengat Chola)", "మాడ కోవెలలు (కోచ్చెంగట్ చోళ)", "ಮಾಡ ಕೋಯಿಲ್ (ಕೋಚ್ಚೆಂಗಟ್ ಚೋಳ)", "മാടക്കോവിലുകൾ (കോച്ചെങ്കട് ചോളൻ)", "माड कोयिल (कोच्चेंगट चोल)"],
    mukti: ["முக்தித் தலங்கள்", "Mukti sthalams", "ముక్తి క్షేత్రాలు", "ಮುಕ್ತಿ ಕ್ಷೇತ್ರಗಳು", "മുക്തി ക്ഷേത്രങ്ങൾ", "मुक्ति स्थल"],
    jyotirlinga: ["ஜோதிர்லிங்கங்கள்", "Jyotirlingas", "జ్యోతిర్లింగాలు", "ಜ್ಯೋತಿರ್ಲಿಂಗಗಳು", "ജ്യോതിർലിംഗങ്ങൾ", "ज्योतिर्लिंग"],
    aadheenam: ["சைவ ஆதீனத் தலங்கள்", "Saiva Aadheenam seats", "శైవ ఆధీనం పీఠాలు", "ಶೈವ ಆಧೀನಂ ಪೀಠಗಳು", "ശൈവ ആധീനം പീഠങ്ങൾ", "शैव आधीनम पीठ"],
    chola_unesco: ["பெரும் சோழர் கோயில்கள் (யுனெஸ்கோ)", "Great Living Chola Temples (UNESCO)", "గొప్ప చోళ ఆలయాలు (యునెస్కో)", "ಮಹಾ ಚೋಳ ದೇವಾಲಯಗಳು (ಯುನೆಸ್ಕೋ)", "മഹത്തായ ചോള ക്ഷേത്രങ്ങൾ (യുനെസ്കോ)", "महान चोल मंदिर (यूनेस्को)"],
    outside: ["தமிழகத்துக்கு வெளியே", "Outside Tamil Nadu", "తమిళనాడు వెలుపల", "ತಮಿಳುನಾಡಿನ ಹೊರಗೆ", "തമിഴ്നാടിന് പുറത്ത്", "तमिलनाडु के बाहर"],
    // sub-labels
    earth: ["நிலம்", "Earth", "భూమి", "ಭೂಮಿ", "ഭൂമി", "पृथ्वी"], water: ["நீர்", "Water", "జలం", "ಜಲ", "ജലം", "जल"],
    fire: ["நெருப்பு", "Fire", "అగ్ని", "ಅಗ್ನಿ", "അഗ്നി", "अग्नि"], air: ["காற்று", "Air", "వాయువు", "ವಾಯು", "വായു", "वायु"],
    space: ["ஆகாயம்", "Space", "ఆకాశం", "ಆಕಾಶ", "ആകാശം", "आकाश"],
    gold: ["பொற்சபை (கனக சபை)", "Golden hall", "కనక సభ", "ಕನಕ ಸಭೆ", "കനകസഭ", "कनक सभा"], silver: ["வெள்ளி சபை", "Silver hall", "రజత సభ", "ರಜತ ಸಭೆ", "രജതസഭ", "रजत सभा"],
    copper: ["தாமிர சபை", "Copper hall", "తామ్ర సభ", "ತಾಮ್ರ ಸಭೆ", "താമ്രസഭ", "ताम्र सभा"], picture: ["சித்திர சபை", "Picture hall", "చిత్ర సభ", "ಚಿತ್ರ ಸಭೆ", "ചിത്രസഭ", "चित्र सभा"],
    gem: ["ரத்தின சபை", "Gem hall", "రత్న సభ", "ರತ್ನ ಸಭೆ", "രത്നസഭ", "रत्न सभा"],
    sun: ["சூரியன் (அருகில் சூரியனார் கோயில்)", "Sun (Suryanar Kovil is nearby)", "సూర్యుడు (దగ్గరలో సూర్యనార్ కోవిల్)", "ಸೂರ್ಯ (ಹತ್ತಿರ ಸೂರ್ಯನಾರ್ ಕೋಯಿಲ್)", "സൂര്യൻ (സമീപം സൂര്യനാർ കോവിൽ)", "सूर्य (पास में सूर्यनार कोविल)"],
    mars: ["செவ்வாய்", "Mars", "కుజుడు", "ಕುಜ", "ചൊവ്വ", "मंगल"], mercury: ["புதன்", "Mercury", "బుధుడు", "ಬುಧ", "ബുധൻ", "बुध"],
    jupiter: ["குரு", "Jupiter", "గురువు", "ಗುರು", "വ്യാഴം", "गुरु"], venus: ["சுக்கிரன்", "Venus", "శుక్రుడు", "ಶುಕ್ರ", "ശുക്രൻ", "शुक्र"],
    saturn: ["சனி", "Saturn", "శని", "ಶನಿ", "ശനി", "शनि"], rahu: ["ராகு", "Rahu", "రాహువు", "ರಾಹು", "രാഹു", "राहु"],
    see: ["தரிசிக்க முக்தி", "Mukti by seeing", "దర్శనంతో ముక్తి", "ದರ್ಶನದಿಂದ ಮುಕ್ತಿ", "ദർശനത്താൽ മുക്തി", "दर्शन से मुक्ति"],
    born: ["பிறக்க முக்தி", "Mukti by being born", "జన్మతో ముక్తి", "ಜನ್ಮದಿಂದ ಮುಕ್ತಿ", "ജനനത്താൽ മുക്തി", "जन्म से मुक्ति"],
    think: ["நினைக்க முக்தி", "Mukti by thinking", "స్మరణతో ముక్తి", "ಸ್ಮರಣೆಯಿಂದ ಮುಕ್ತಿ", "സ്മരണയാൽ മുക്തി", "स्मरण से मुक्ति"],
  };
  const PL = {
    marriage: ["💍 திருமணம்", "💍 Marriage", "💍 వివాహం", "💍 ವಿವಾಹ", "💍 വിവാഹം", "💍 विवाह"],
    child: ["👶 குழந்தை பாக்கியம், சுகப்பிரசவம்", "👶 Children, safe delivery", "👶 సంతానం, సుఖ ప్రసవం", "👶 ಸಂತಾನ, ಸುಖ ಪ್ರಸವ", "👶 സന്താനം, സുഖപ്രസവം", "👶 संतान, सुरक्षित प्रसव"],
    longevity: ["🕯 ஆயுள் (60, 80 சாந்தி)", "🕯 Long life (60th, 80th shanti)", "🕯 ఆయుష్షు (షష్టిపూర్తి)", "🕯 ಆಯುಷ್ಯ (ಷಷ್ಟ್ಯಬ್ದಿ)", "🕯 ആയുസ്സ് (ഷഷ്ടിപൂർത്തി)", "🕯 दीर्घायु (षष्टिपूर्ति)"],
    health: ["🩺 நோய் தீர", "🩺 Health", "🩺 ఆరోగ్యం", "🩺 ಆರೋಗ್ಯ", "🩺 ആരോഗ്യം", "🩺 स्वास्थ्य"],
    education: ["📚 கல்வி, பேச்சுத் திறன்", "📚 Education, speech", "📚 విద్య, వాక్కు", "📚 ವಿದ್ಯೆ, ವಾಕ್", "📚 വിദ്യ, വാക്ക്", "📚 विद्या, वाणी"],
    rahu_ketu: ["🐍 ராகு-கேது, நாக தோஷம்", "🐍 Rahu-Ketu, naga dosham", "🐍 రాహు-కేతు, నాగ దోషం", "🐍 ರಾಹು-ಕೇತು, ನಾಗ ದೋಷ", "🐍 രാഹു-കേതു, നാഗദോഷം", "🐍 राहु-केतु, नाग दोष"],
    saturn: ["🪐 சனி தோஷம்", "🪐 Saturn (Sani) dosham", "🪐 శని దోషం", "🪐 ಶನಿ ದೋಷ", "🪐 ശനിദോഷം", "🪐 शनि दोष"],
    mars: ["🔴 செவ்வாய் தோஷம்", "🔴 Mars (Sevvai) dosham", "🔴 కుజ దోషం", "🔴 ಕುಜ ದೋಷ", "🔴 ചൊവ്വാദോഷം", "🔴 मंगल दोष"],
    jupiter: ["🟡 குரு பலம்", "🟡 Jupiter (Guru) blessings", "🟡 గురు బలం", "🟡 ಗುರು ಬಲ", "🟡 വ്യാഴ ബലം", "🟡 गुरु बल"],
    venus: ["⚪ சுக்கிர பலம்", "⚪ Venus (Sukran) blessings", "⚪ శుక్ర బలం", "⚪ ಶುಕ್ರ ಬಲ", "⚪ ശുക്ര ബലം", "⚪ शुक्र बल"],
    ancestors: ["🙏 பித்ரு தோஷம், தர்ப்பணம்", "🙏 Ancestors (pitru), tarpanam", "🙏 పితృ దోషం, తర్పణం", "🙏 ಪಿತೃ ದೋಷ, ತರ್ಪಣ", "🙏 പിതൃദോഷം, തർപ്പണം", "🙏 पितृ दोष, तर्पण"],
    sins: ["🌊 பாவ விமோசனம், மன அமைதி", "🌊 Sins removed, peace of mind", "🌊 పాప విమోచనం, మనశ్శాంతి", "🌊 ಪಾಪ ವಿಮೋಚನೆ, ಮನಃಶಾಂತಿ", "🌊 പാപമോചനം, മനഃശാന്തി", "🌊 पाप मुक्ति, मन की शांति"],
    wealth: ["💰 செல்வம், கடன் தீர", "💰 Wealth, debt relief", "💰 సంపద, ఋణ విముక్తి", "💰 ಸಂಪತ್ತು, ಋಣ ಮುಕ್ತಿ", "💰 സമ്പത്ത്, കടം തീരാൻ", "💰 धन, ऋण मुक्ति"],
    moksha: ["🕉 முக்தி", "🕉 Moksha", "🕉 మోక్షం", "🕉 ಮೋಕ್ಷ", "🕉 മോക്ഷം", "🕉 मोक्ष"],
  };
  const TX2 = {
    grp: ["சிறப்புத் தலங்கள்", "Special temple groups", "ప్రత్యేక క్షేత్రాలు", "ವಿಶೇಷ ಕ್ಷೇತ್ರಗಳು", "പ്രത്യേക ക്ഷേത്രങ്ങൾ", "विशेष मंदिर समूह"],
    pur: ["வேண்டுதல் வாரியாக", "By prayer purpose", "కోరిక ప్రకారం", "ಪ್ರಾರ್ಥನೆಯ ಉದ್ದೇಶದಂತೆ", "പ്രാർത്ഥനാ ലക്ഷ്യം അനുസരിച്ച്", "मनोकामना के अनुसार"],
    belief: ["பாரம்பரிய நம்பிக்கைப்படி. உடல்நலம் போன்றவற்றுக்கு உரிய நிபுணரையும் அணுகவும்.", "As per traditional belief. For health and similar needs, please also see the right expert.",
      "సంప్రదాయ నమ్మకం ప్రకారం. ఆరోగ్యం వంటి వాటికి నిపుణులను కూడా సంప్రదించండి.", "ಸಾಂಪ್ರದಾಯಿಕ ನಂಬಿಕೆಯಂತೆ. ಆರೋಗ್ಯ ಮುಂತಾದವಕ್ಕೆ ತಜ್ಞರನ್ನೂ ಸಂಪರ್ಕಿಸಿ.",
      "പരമ്പരാഗത വിശ്വാസപ്രകാരം. ആരോഗ്യം പോലുള്ളവയ്ക്ക് വിദഗ്ധരെയും സമീപിക്കുക.", "पारंपरिक मान्यता के अनुसार। स्वास्थ्य आदि के लिए विशेषज्ञ से भी सलाह लें।"],
    clear: ["✕ நீக்கு", "✕ Clear", "✕ తొలగించు", "✕ ತೆರವು", "✕ മായ്ക്കുക", "✕ हटाएँ"],
    navNote: ["சந்திரன், கேது தலங்கள் (திங்களூர், கீழப்பெரும்பள்ளம்) நவக்கிரகம் பகுதியில் உள்ளன.", "Moon and Ketu temples (Thingalur, Keezhaperumpallam) are in the Navagraha tab.",
      "చంద్ర, కేతు ఆలయాలు (తింగళూర్, కీళపెరుంపళ్ళం) నవగ్రహ విభాగంలో ఉన్నాయి.", "ಚಂದ್ರ, ಕೇತು ದೇವಾಲಯಗಳು (ತಿಂಗಳೂರು, ಕೀಳಪೆರುಂಪಳ್ಳಂ) ನವಗ್ರಹ ವಿಭಾಗದಲ್ಲಿವೆ.",
      "ചന്ദ്രൻ, കേതു ക്ഷേത്രങ്ങൾ (തിങ്കളൂർ, കീഴപ്പെരുമ്പള്ളം) നവഗ്രഹ വിഭാഗത്തിലുണ്ട്.", "चंद्र और केतु मंदिर (तिंगलूर, कीऴपेरुम्पल्लम) नवग्रह टैब में हैं।"],
    nay: ["63 நாயன்மார்கள்", "63 Nayanmars", "63 నాయనార్లు", "63 ನಾಯನ್ಮಾರರು", "63 നായനാർമാർ", "63 नायनार"],
    nayBy: ["சேக்கிழார் பெரிய புராணம் போற்றும் சிவனடியார்கள்", "Saiva saints honoured in Sekkizhar's Periya Puranam", "సేక్కిళార్ పెరియ పురాణం కీర్తించిన శివభక్తులు",
      "ಸೇಕ್ಕಿಳಾರರ ಪೆರಿಯ ಪುರಾಣ ಸ್ತುತಿಸಿದ ಶಿವಭಕ್ತರು", "സേക്കിഴാരുടെ പെരിയപുരാണം വാഴ്ത്തുന്ന ശിവഭക്തർ", "सेक्किऴार के पेरिय पुराणम् में वर्णित शिव भक्त"],
    nayQ: ["பெயர் அல்லது ஊர் தேடு", "Search name or town", "పేరు లేదా ఊరు వెతకండి", "ಹೆಸರು ಅಥವಾ ಊರು ಹುಡುಕಿ", "പേര് അല്ലെങ്കിൽ ഊര് തിരയുക", "नाम या स्थान खोजें"],
    kulam: ["குலம்", "Community", "కులం", "ಕುಲ", "കുലം", "कुल"], place: ["ஊர்", "Home town", "ఊరు", "ಊರು", "ഊര്", "स्थान"],
    pooja: ["குருபூஜை", "Guru Pooja", "గురుపూజ", "ಗುರುಪೂಜೆ", "ഗുരുപൂജ", "गुरु पूजा"],
    next: ["அடுத்த குருபூஜை", "Next Guru Pooja", "తదుపరి గురుపూజ", "ಮುಂದಿನ ಗುರುಪೂಜೆ", "അടുത്ത ഗുരുപൂജ", "अगली गुरु पूजा"],
    hist: ["📖 வரலாறு", "📖 Life story", "📖 చరిత్ర", "📖 ಇತಿಹಾಸ", "📖 ചരിത്രം", "📖 जीवन कथा"],
    temple: ["🛕 கோயில்", "🛕 Temple", "🛕 ఆలయం", "🛕 ದೇವಾಲಯ", "🛕 ക്ഷേത്രം", "🛕 मंदिर"],
    byName: ["பெயர் வரிசை", "By name", "పేరు క్రమం", "ಹೆಸರು ಕ್ರಮ", "പേര് ക്രമം", "नाम क्रम"],
    byNext: ["குருபூஜை வரிசை", "By next Guru Pooja", "గురుపూజ క్రమం", "ಗುರುಪೂಜೆ ಕ್ರಮ", "ഗുരുപൂജ ക്രമം", "गुरु पूजा क्रम"],
    naySrc: ["குருபூஜை மாதம், நட்சத்திரம்: tamil.wiki; ஊர்கள் பெரிய புராணப்படி. கோயில் வழக்கப்படி நாள் மாறலாம்.",
      "Guru Pooja month and star from tamil.wiki; home towns as told in Periya Puranam. A temple may keep a different day.",
      "గురుపూజ మాసం, నక్షత్రం tamil.wiki నుండి; ఊర్లు పెరియ పురాణం ప్రకారం. ఆలయ ఆచారం ప్రకారం రోజు మారవచ్చు.",
      "ಗುರುಪೂಜೆ ಮಾಸ, ನಕ್ಷತ್ರ tamil.wiki ನಿಂದ; ಊರುಗಳು ಪೆರಿಯ ಪುರಾಣದಂತೆ. ದೇವಾಲಯದ ಸಂಪ್ರದಾಯದಂತೆ ದಿನ ಬದಲಾಗಬಹುದು.",
      "ഗുരുപൂജ മാസം, നക്ഷത്രം tamil.wiki-ൽ നിന്ന്; ഊരുകൾ പെരിയപുരാണം അനുസരിച്ച്. ക്ഷേത്ര ആചാരമനുസരിച്ച് ദിവസം മാറാം.",
      "गुरु पूजा मास और नक्षत्र tamil.wiki से; स्थान पेरिय पुराणम् के अनुसार। मंदिर की परंपरा से दिन बदल सकता है।"],
  };
  const LI = () => Math.max(0, ["ta", "en", "te", "kn", "ml", "hi"].indexOf(lang));
  const glp = (k) => PL[k][LI()];
  const gl = (k) => (GL[k] || PL[k] || TX2[k] || [k])[LI()] ?? (GL[k] || PL[k] || TX2[k])[1];
  const MON_EN = ["Chithirai", "Vaikasi", "Aani", "Aadi", "Aavani", "Purattasi", "Aippasi", "Karthigai", "Margazhi", "Thai", "Maasi", "Panguni"];
  const MON_TA = ["சித்திரை", "வைகாசி", "ஆனி", "ஆடி", "ஆவணி", "புரட்டாசி", "ஐப்பசி", "கார்த்திகை", "மார்கழி", "தை", "மாசி", "பங்குனி"];
  const NAK_TA = ["அசுவினி", "பரணி", "கார்த்திகை", "ரோகிணி", "மிருகசீரிடம்", "திருவாதிரை", "புனர்பூசம்", "பூசம்", "ஆயில்யம்", "மகம்", "பூரம்", "உத்திரம்", "அஸ்தம்",
    "சித்திரை", "சுவாதி", "விசாகம்", "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்", "உத்திராடம்", "திருவோணம்", "அவிட்டம்", "சதயம்", "பூரட்டாதி", "உத்திரட்டாதி", "ரேவதி"];

  // Tamil text -> other scripts (same Unicode layout) or a plain Latin reading.
  const OFF = { te: 0x80, kn: 0x100, ml: 0x180, hi: -0x280 };
  const FIX = { te: { "ழ": "ళ", "ன": "న" }, kn: { "ழ": "ಳ", "ன": "ನ" }, ml: { "ன": "ന" }, hi: { "ழ": "ळ", "ன": "न", "ற": "र" } };
  function taScript(s, l) {
    if (l === "ta") return s;
    if (l === "en") return taLatin(s);
    // Tamil spelling hides voiced sounds; restore the usual reading (Rangam, Chandra, Ambal…).
    const VC = { "க": "ங", "ட": "ண", "த": "த", "ப": "ப" };
    const a = [...s], voiced = new Set();
    let prev = "";
    for (let i = 0; i < a.length; i++) {
      const ch = a[i];
      if (LC[ch]) {
        const doubled = a[i - 1] === "்" && a[i - 2] === ch;
        const geminate = a[i + 1] === "்" && a[i + 2] === ch;
        if (!doubled && !geminate && VC[ch] && (prev === "v" || prev === "n")) voiced.add(i);
        if (a[i + 1] === "்") { prev = "ஙஞணநமன".includes(ch) ? "n" : "c"; i++; } else { prev = "v"; if (LS[a[i + 1]]) i++; }
      } else prev = LV[ch] ? "v" : "";
    }
    const VOI = { "க": 0x0b97, "ட": 0x0ba1, "த": 0x0ba6, "ப": 0x0bac };   // ga, dda, da, ba slots (empty in Tamil)
    let o = "";
    for (let i = 0; i < a.length; i++) {
      const ch = a[i];
      const c = voiced.has(i) ? VOI[ch] : ch.codePointAt(0);
      if (FIX[l][ch] && !voiced.has(i)) o += FIX[l][ch];
      else if (c === 0x0b83) o += String.fromCodePoint(0x0903 + (OFF[l] + 0x280));
      else if (c >= 0x0b82 && c <= 0x0bcd) o += String.fromCodePoint(c + OFF[l]);
      else o += ch;
    }
    return o;
  }
  const LC = { "க": "k", "ங": "ng", "ச": "ch", "ஞ": "nj", "ட": "t", "ண": "n", "த": "th", "ந": "n", "ப": "p", "ம": "m", "ய": "y", "ர": "r", "ல": "l", "வ": "v",
    "ழ": "zh", "ள": "l", "ற": "r", "ன": "n", "ஜ": "j", "ஷ": "sh", "ஸ": "s", "ஹ": "h", "ஶ": "sh" };
  const LV = { "அ": "a", "ஆ": "aa", "இ": "i", "ஈ": "ee", "உ": "u", "ஊ": "oo", "எ": "e", "ஏ": "e", "ஐ": "ai", "ஒ": "o", "ஓ": "o", "ஔ": "au" };
  const LS = { "ா": "aa", "ி": "i", "ீ": "ee", "ு": "u", "ூ": "oo", "ெ": "e", "ே": "e", "ை": "ai", "ொ": "o", "ோ": "o", "ௌ": "au" };
  const VOICE = { "க": "g", "ச": "s", "ட": "d", "த": "dh", "ப": "b" };
  function taLatin(s) {
    const a = [...s]; let o = "", prev = "";   // prev: "v" vowel, "n" nasal, "" word start / other
    for (let i = 0; i < a.length; i++) {
      const ch = a[i], nx = a[i + 1];
      if (LC[ch]) {
        let r = LC[ch];
        const doubled = a[i - 1] === "்" && a[i - 2] === ch;
        if (!doubled && VOICE[ch] && (prev === "v" || prev === "n")) r = VOICE[ch];
        if (ch === "ச" && prev === "") r = "s";
        if (ch === "ச" && a[i - 2] === "ஞ") r = "j";
        if (ch === "ற" && doubled) r = "r";
        if (nx === "்" && a[i + 2] === ch) r = ch === "ச" ? "c" : ch === "ற" ? "t" : LC[ch];   // first half of a double letter
        if (nx === "்" && ((ch === "ஞ" && a[i + 2] === "ச") || (ch === "ங" && a[i + 2] === "க"))) r = "n";
        o += r;
        if (nx === "்") { i++; prev = "ஙஞணநமன".includes(ch) ? "n" : "c"; }
        else if (LS[nx]) { o += LS[nx]; i++; prev = "v"; }
        else { o += "a"; prev = "v"; }
      } else if (LV[ch]) { o += LV[ch]; prev = "v"; }
      else if (ch === "ஃ") { o += "h"; prev = "c"; }
      else { o += ch; prev = ""; }
    }
    return o.replace(/(^|[\s(])([a-z])/g, (m, p, c) => p + c.toUpperCase());
  }
  globalThis.__taScript = taScript;

  const v = document.querySelector('script[src^="shiva-ui.js"]')?.src.split("?")[1];
  const get = (f) => fetch(`data/${f}.json${v ? "?" + v : ""}`).then((r) => r.json());
  let SP = null, TM = null, EX = null, near = null, PR = null, prKey = "", GP = null, gpKey = "", NKN = null;
  const st = { q: "", dist: "", nadu: "", grp: "", saint: -1, only: "", nq: "", nsort: "name", size: +(localStorage.getItem("sp_size") || 1.1) };
  const visited = () => new Set(JSON.parse(localStorage.getItem("visited_temples") || "[]"));

  function km(a, b, c, d) {
    const R = 6371, r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  const tName = (t) => (lang === "ta" ? t[2] || t[1] : lang === "en" ? t[1] : t[2] ? taScript(t[2], lang) : t[1]);
  const tTown = (t) => (lang === "ta" ? t[4] || t[3] : lang === "en" ? t[3] : t[4] ? taScript(t[4], lang) : t[3]);
  const pair = (en, ta) => (lang === "ta" ? ta || en : lang === "en" ? en : ta ? taScript(ta, lang) : en);

  function templeList() {
    const x = X(), vis = visited(), q = st.q.toLowerCase();
    let rows = TM.filter((t) => (!st.dist || t[5] === st.dist) && (!st.nadu || t[7] === st.nadu) && (st.saint < 0 || t[10].includes(st.saint)) &&
      (!q || [t[1], t[2], t[3], t[4], t[5], t[11], t[12]].join(" ").toLowerCase().includes(q)));
    const sub = {};   // temple number -> sub-label key inside the chosen group
    let note = "";
    if (st.only) rows = TM.filter((t) => String(t[0]) === st.only);
    else if (st.grp === "g:outside") rows = rows.filter((t) => t[6] !== "Tamil Nadu");
    else if (st.grp && EX) {
      const [kind, key] = st.grp.split(":");
      const m = (kind === "g" ? EX.groups : EX.purposes).find((g) => g[0] === key)?.[1] || [];
      const order = m.map((e) => String(Array.isArray(e) ? e[0] : e));
      m.forEach((e) => { if (Array.isArray(e)) sub[e[0]] = e[1]; });
      rows = rows.filter((t) => order.includes(String(t[0]))).sort((a, b) => order.indexOf(String(a[0])) - order.indexOf(String(b[0])));
      note = `<p class="muted small">${kind === "p" ? gl("belief") : key === "navagraha" ? gl("navNote") : ""}</p>`;
    }
    if (near) rows = rows.map((t) => [t, km(near[0], near[1], t[8], t[9])]).sort((a, b) => a[1] - b[1]).slice(0, 40);
    else rows = rows.map((t) => [t, null]);
    return note + `<p class="muted small">${rows.length} ${x.shown} · ✓ ${vis.size}</p>` + rows.map(([t, d]) => `
      <details class="temple" ${st.only ? "open" : ""}><summary><b>${esc(tName(t))}</b> · ${esc(tTown(t))}${sub[t[0]] ? ` · <span class="pill on">${esc(gl(sub[t[0]]))}</span>` : ""}${d != null ? ` · ${d.toFixed(0)} ${x.km}` : ""}${vis.has(String(t[0])) ? " ✓" : ""}</summary>
        <div class="muted small">${esc(t[5])}, ${esc(t[6])} · ${esc(t[7])}</div>
        ${t[11] ? `<div>${x.goddess}: ${esc(pair(t[11], t[12]))}</div>` : ""}
        ${t[13] ? `<div>${x.tree}: ${esc(pair(t[13], t[14]))}</div>` : ""}
        ${t[15] ? `<div>${x.tank}: ${esc(pair(t[15], t[16]))}</div>` : ""}
        ${t[10].length ? `<div>${x.sung}: ${t[10].map((i) => x.saints[i]).join(", ")}</div>` : ""}
        <div class="row small"><a class="ghost sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${t[8]},${t[9]}">🗺 ${x.map}</a>
          <label><input type="checkbox" data-vis="${t[0]}" ${vis.has(String(t[0])) ? "checked" : ""}> ${x.visited}</label></div></details>`).join("");
  }

  async function pradoshamList() {
    const key = lang + cityParams();
    if (PR && prKey === key) return PR;
    const now = new Date(), out = [], want = FEST[lang] || FEST.en;
    for (let i = 0; i < 12; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const m = await fetch(`/api/month?year=${dt.getFullYear()}&month=${dt.getMonth() + 1}&${cityParams()}`).then((r) => r.json());
      for (const d of m.days) {
        const f = d.festivals.filter((x) => want.includes(x) || x === SHIVARATRI[lang] || /maha.?shiv|மகா சிவ|మహా శివ|ಮಹಾ ಶಿವ|മഹാ ശിവ|महाशिव/i.test(x));
        if (f.length && d.date >= now.toISOString().slice(0, 10)) { const y = new Date(new Date(d.date).getTime() - 864e5).toISOString().slice(0, 10); if (!(out.length && out[out.length - 1][0] === y && out[out.length - 1][3] === f.join(" · "))) out.push([d.date, d.weekday, d.tithi, f.join(" · ")]); }
      }
    }
    PR = out; prKey = key; return out;
  }
  function ics(date, title, file = "pradosham.ics", t0 = "163000", t1 = "183000") {
    const s = date.replace(/-/g, "");
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TRIVISTA//Pradosham//EN", "BEGIN:VEVENT", `UID:${s}-${Date.now()}@trivista`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART:${s}T${t0}`, `DTEND:${s}T${t1}`, `SUMMARY:${title}`,
      "BEGIN:VALARM", "TRIGGER:-P2D", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM",
      "BEGIN:VALARM", "TRIGGER:-PT30M", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = file; a.click();
  }

  // Next Guru Pooja: the first day (Tamil solar month, star at sunrise) from today, over the next 13 months.
  async function guruPoojaDates() {
    const key = cityParams().replace(/lang=\w+/, "");
    if (GP && gpKey === key) return GP;
    const now = new Date(), today = now.toISOString().slice(0, 10), out = {};
    const ps = [];
    for (let i = 0; i < 13; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth() + i, 1);
      ps.push(fetch(`/api/month?year=${dt.getFullYear()}&month=${dt.getMonth() + 1}&${cityParams().replace(/lang=\w+/, "lang=ta")}`).then((r) => r.json()));
    }
    let prev = "";
    const days = (await Promise.all(ps)).flatMap((m) => m.days);
    days.forEach((d, i) => {
      const mi = MON_TA.indexOf(d.tamil_month), n = NAK_TA.indexOf(d.nakshatra), k = mi + "-" + n;
      if (d.date >= today && !(k in out) && k !== prev) out[k] = d.date;
      prev = k;
      // A short star that starts and ends between two sunrises belongs to this day.
      const nx = days[i + 1];
      if (nx && NAK_TA.indexOf(nx.nakshatra) === (n + 2) % 27) {
        const k2 = mi + "-" + (n + 1) % 27;
        if (d.date >= today && !(k2 in out)) out[k2] = d.date;
      }
    });
    GP = out; gpKey = key; return out;
  }
  const fmtDate = (iso) => new Date(iso + "T00:00:00").toLocaleDateString(lang === "en" ? "en-IN" : lang + "-IN", { day: "numeric", month: "short", year: "numeric", weekday: "short" });
  function nayList() {
    const q = st.nq.toLowerCase(), N = EX.nayanmars;
    const nm = (n) => (lang === "ta" ? n[0] : lang === "en" ? n[1] : taScript(n[0], lang));
    let rows = N.map((n, i) => [n, i]).filter(([n]) => !q || [n[0], n[1], n[5], n[6], nm(n)].join(" ").toLowerCase().includes(q));
    const dt = (n) => (GP ? GP[n[3] + "-" + n[4]] || "9999" : "9999");
    if (st.nsort === "next") rows.sort((a, b) => dt(a[0]).localeCompare(dt(b[0])));
    else if (lang !== "ta") rows.sort((a, b) => nm(a[0]).localeCompare(nm(b[0])));
    const month = (i) => (lang === "ta" ? MON_TA[i] : lang === "en" ? MON_EN[i] : taScript(MON_TA[i], lang));
    const star = (i) => (NKN && NKN.lang === lang ? NKN[i] : lang === "ta" ? NAK_TA[i] : lang === "en" ? taLatin(NAK_TA[i]) : taScript(NAK_TA[i], lang));
    const wiki = (n) => lang === "ta" ? `https://ta.wikipedia.org/w/index.php?search=${encodeURIComponent(n[0].replace(/ \(.*/, ""))}`
      : `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(n[1].replace(/ \(.*/, "") + " Nayanar")}`;
    return `<p class="muted small">${rows.length} ${X().shown}</p>` + rows.map(([n, i]) => {
      const d = GP && GP[n[3] + "-" + n[4]];
      return `<details class="temple"><summary><b>${esc(nm(n))}</b> · ${esc(month(n[3]))} ${esc(star(n[4]))}${d ? ` · <span class="muted small">${esc(fmtDate(d))}</span>` : ""}</summary>
        <div>${gl("place")}: ${esc(lang === "ta" ? n[5] : lang === "en" ? n[6] : taScript(n[5], lang))}</div>
        <div>${gl("kulam")}: ${esc(lang === "en" ? taLatin(n[2]) : taScript(n[2], lang))}</div>
        <div>${gl("pooja")}: ${esc(month(n[3]))} · ${esc(star(n[4]))}</div>
        ${d ? `<div>${gl("next")}: <b>${esc(fmtDate(d))}</b></div>` : ""}
        <div class="row small"><a class="ghost sm" target="_blank" rel="noopener" href="${wiki(n)}">${gl("hist")}</a>
          ${n[7] ? `<button class="ghost sm" data-tmp="${n[7]}">${gl("temple")}</button>` : ""}
          ${d ? `<button class="ghost sm" data-gp="${i}">🔔 ${X().ics}</button>` : ""}</div></details>`;
    }).join("");
  }

  function render() {
    const x = X();
    if (!SP || !TM) { root.innerHTML = `<div class="leaf-card muted">…</div>`; return; }
    const dists = [...new Set(TM.map((t) => t[5]))].sort(), nadus = [...new Set(TM.map((t) => t[7]))];
    root.innerHTML = `
      <div class="leaf-card"><h3>${x.sp}</h3><p class="muted small">${x.by}</p>
        <div class="row small">${x.size}: <button class="ghost sm" id="sp-minus">A−</button><button class="ghost sm" id="sp-plus">A+</button></div>
        <ol class="sp-lines" style="font-size:${st.size}rem">${SP.map((l) => `<li>${esc(taScript(l, lang))}</li>`).join("")}</ol></div>
      <div class="leaf-card"><h3>${x.japa}</h3><p class="bh-text">${esc(globalThis.__conv ? globalThis.__conv("ॐ नमः शिवाय") : "ॐ नमः शिवाय")}</p>
        <button class="primary" id="sp-japa">📿 ${x.open}</button></div>
      <div class="leaf-card"><h3>${x.pr}</h3><div id="pr-list" class="muted">…</div></div>
      <div class="leaf-card"><h3>${x.temples}</h3>
        <h4>${gl("pur")}</h4><div class="tagrow">${EX ? EX.purposes.map((g) => `<button class="tag ${st.grp === "p:" + g[0] ? "on" : ""}" data-grp="p:${g[0]}">${esc(glp(g[0]))}</button>`).join("") : ""}</div>
        <h4>${gl("grp")}</h4><div class="tagrow">${EX ? [...EX.groups.map((g) => g[0]), "outside"].map((k) => `<button class="tag ${st.grp === "g:" + k ? "on" : ""}" data-grp="g:${k}">${esc(gl(k))}</button>`).join("") : ""}
          ${st.grp || st.only ? `<button class="tag clr" data-grp="">${gl("clear")}</button>` : ""}</div>
        <input id="tm-q" placeholder="${x.search}" value="${esc(st.q)}">
        <div class="row small"><label>${x.dist}<select id="tm-d"><option value="">${x.all}</option>${dists.map((d) => `<option ${d === st.dist ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
          <label>${x.nadu}<select id="tm-n"><option value="">${x.all}</option>${nadus.map((d) => `<option ${d === st.nadu ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
          <label>${x.sung}<select id="tm-s"><option value="-1">${x.all}</option>${x.saints.map((n, i) => `<option value="${i}" ${i === st.saint ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
          <button class="ghost" id="tm-near">${x.near}</button></div>
        <div id="tm-list">${templeList()}</div><p class="muted small">${x.src}</p></div>
      <div class="leaf-card" id="nay-card"><h3>👑 ${gl("nay")}</h3><p class="muted small">${gl("nayBy")}</p>
        ${EX ? `<input id="ny-q" placeholder="${gl("nayQ")}" value="${esc(st.nq)}">
        <div class="row small"><button class="tag ${st.nsort === "name" ? "on" : ""}" data-ns="name">${gl("byName")}</button><button class="tag ${st.nsort === "next" ? "on" : ""}" data-ns="next">${gl("byNext")}</button></div>
        <div id="ny-list">${nayList()}</div><p class="muted small">${gl("naySrc")}</p>` : "…"}</div>`;
    const fs = (d) => { st.size = Math.min(2, Math.max(0.8, st.size + d)); localStorage.setItem("sp_size", st.size); root.querySelector(".sp-lines").style.fontSize = st.size + "rem"; };
    $("#sp-minus").onclick = () => fs(-0.1); $("#sp-plus").onclick = () => fs(0.1);
    $("#sp-japa").onclick = () => document.querySelector('button[data-tab="tools"]').click();
    const redraw = () => { $("#tm-list").innerHTML = templeList(); };
    $("#tm-q").oninput = (e) => { st.q = e.target.value; st.only = ""; redraw(); };
    $("#tm-d").onchange = (e) => { st.dist = e.target.value; redraw(); };
    $("#tm-n").onchange = (e) => { st.nadu = e.target.value; redraw(); };
    $("#tm-s").onchange = (e) => { st.saint = +e.target.value; redraw(); };
    root.querySelectorAll("[data-grp]").forEach((b) => b.onclick = () => {
      st.only = ""; st.grp = st.grp === b.dataset.grp ? "" : b.dataset.grp; near = null;
      const y = window.scrollY; render(); window.scrollTo(0, y);
    });
    if (EX) {
      const nyRedraw = () => { $("#ny-list").innerHTML = nayList(); };
      $("#ny-q").oninput = (e) => { st.nq = e.target.value; nyRedraw(); };
      root.querySelectorAll("[data-ns]").forEach((b) => b.onclick = () => {
        st.nsort = b.dataset.ns; root.querySelectorAll("[data-ns]").forEach((o) => o.classList.toggle("on", o === b)); nyRedraw();
      });
      $("#ny-list").onclick = (e) => {
        const t = e.target.closest("[data-tmp]"), g = e.target.closest("[data-gp]");
        if (t) { st.only = t.dataset.tmp; st.grp = ""; render(); $("#tm-list").scrollIntoView({ behavior: "smooth", block: "start" }); }
        if (g) { const n = EX.nayanmars[+g.dataset.gp], d = GP[n[3] + "-" + n[4]]; ics(d, `${gl("pooja")}: ${lang === "ta" ? n[0] : n[1]}`, "guru-pooja.ics", "070000", "090000"); }
      };
      const want = lang;
      Promise.all([NKN && NKN.lang === lang ? NKN : fetch(`/api/lists?lang=${lang}`).then((r) => r.json()).then((j) => Object.assign(j.nakshatra, { lang })), guruPoojaDates()])
        .then(([n]) => { if (want !== lang || !$("#ny-list")) return; NKN = n; nyRedraw(); }).catch(() => {});
    }
    $("#tm-near").onclick = () => navigator.geolocation?.getCurrentPosition((p) => { near = [p.coords.latitude, p.coords.longitude]; redraw(); }, () => {});
    $("#tm-list").onchange = (e) => {
      const id = e.target.dataset.vis; if (!id) return;
      const s = visited(); e.target.checked ? s.add(id) : s.delete(id);
      localStorage.setItem("visited_temples", JSON.stringify([...s]));
    };
    pradoshamList().then((L) => {
      const box = $("#pr-list"); if (!box) return;
      box.classList.remove("muted");
      box.innerHTML = `<table class="mu"><tbody>${L.map((r, i) => `<tr><td>${esc(r[0])}<br><span class="muted small">${esc(r[1])}</span></td><td><b>${esc(r[3])}</b><br><span class="muted small">${esc(r[2])}</span></td>
        <td><button class="ghost sm" data-pr="${i}">🔔 ${x.ics}</button></td></tr>`).join("")}</tbody></table>`;
      box.onclick = (e) => { const b = e.target.closest("button[data-pr]"); if (b) { const r = L[+b.dataset.pr]; ics(r[0], r[3]); } };
    }).catch(() => { const b = $("#pr-list"); if (b) b.textContent = ""; });
  }
  let loading = null;
  const open = () => { render(); loading ||= Promise.all([get("sivapuranam"), get("temples"), get("sivan_extra")]).then(([s, t, e]) => { SP = s; TM = t; EX = e; render(); }); };
  document.querySelector('button[data-tab="shiva"]').addEventListener("click", open);
  new MutationObserver(() => { if (root.classList.contains("on")) render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
