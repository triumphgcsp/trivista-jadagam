"""Regional calendars shown when the site language is not Tamil (or English).

  te, kn: amanta lunar months (Chaitra ... Phalguna), named by the Sun's sign at the new moon
          that starts the month; a month with no solar ingress is Adhika.
  hi:     purnimanta lunar months: the dark half (Krishna paksha) belongs to the next month.
  ml:     Kollam (Malayalam) solar months, named by the Sun's sign; a month starts on the day
          when the ingress happens before 3/5 of daytime has passed, else the next day.
The calculation lives in web/engine.js. Festival rules are a prototype set: the astrologer
and native speakers must confirm names, rules and dates before launch.
"""

LUNAR_MONTH = {
    "te": ["చైత్రం", "వైశాఖం", "జ్యేష్ఠం", "ఆషాఢం", "శ్రావణం", "భాద్రపదం", "ఆశ్వయుజం", "కార్తీకం",
           "మార్గశిరం", "పుష్యం", "మాఘం", "ఫాల్గుణం"],
    "kn": ["ಚೈತ್ರ", "ವೈಶಾಖ", "ಜ್ಯೇಷ್ಠ", "ಆಷಾಢ", "ಶ್ರಾವಣ", "ಭಾದ್ರಪದ", "ಆಶ್ವಯುಜ", "ಕಾರ್ತಿಕ",
           "ಮಾರ್ಗಶಿರ", "ಪುಷ್ಯ", "ಮಾಘ", "ಫಾಲ್ಗುಣ"],
    "hi": ["चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ़", "श्रावण", "भाद्रपद", "आश्विन", "कार्तिक",
           "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन"],
}
ADHIKA = {"te": "అధిక ", "kn": "ಅಧಿಕ ", "hi": "अधिक "}
PAKSHA_SHORT = {"te": ["శు", "బ"], "kn": ["ಶು", "ಬ"], "hi": ["शु", "कृ"]}

# Malayalam solar months use the Malayalam rasi names (Medam ... Meenam).

FESTIVAL = {
    "te": {"ugadi": "ఉగాది", "sri_rama_navami": "శ్రీరామ నవమి", "vinayaka_chavithi": "వినాయక చవితి",
           "dasara": "విజయదశమి (దసరా)", "naraka_chaturdashi": "నరక చతుర్దశి", "deepavali": "దీపావళి",
           "makara_sankranti": "మకర సంక్రాంతి", "maha_shivaratri": "మహా శివరాత్రి"},
    "kn": {"ugadi": "ಯುಗಾದಿ", "sri_rama_navami": "ಶ್ರೀರಾಮ ನವಮಿ", "vinayaka_chavithi": "ಗಣೇಶ ಚತುರ್ಥಿ",
           "dasara": "ವಿಜಯದಶಮಿ (ದಸರಾ)", "naraka_chaturdashi": "ನರಕ ಚತುರ್ದಶಿ", "deepavali": "ದೀಪಾವಳಿ",
           "makara_sankranti": "ಮಕರ ಸಂಕ್ರಾಂತಿ", "maha_shivaratri": "ಮಹಾ ಶಿವರಾತ್ರಿ"},
    "ml": {"vishu": "വിഷു", "onam": "തിരുവോണം", "ml_new_year": "ചിങ്ങം 1 · മലയാള പുതുവർഷം",
           "makaravilakku": "മകരവിളക്ക്", "sivaratri": "ശിവരാത്രി", "deepavali": "ദീപാവലി"},
    "hi": {"ram_navami": "राम नवमी", "raksha_bandhan": "रक्षा बंधन", "janmashtami": "जन्माष्टमी",
           "ganesh_chaturthi": "गणेश चतुर्थी", "navratri": "शारदीय नवरात्रि आरंभ", "dussehra": "दशहरा",
           "diwali": "दीपावली", "makar_sankranti": "मकर संक्रांति", "maha_shivaratri": "महाशिवरात्रि",
           "holika_dahan": "होलिका दहन", "holi": "होली"},
}

# ---------- Daily extras: Gowri panchangam, horai, nalla neram, vratham, year names ----------
# Gowri panchangam order by weekday (Mon=0 .. Sun=6), as published by common Tamil panchangams
# (checked against drikpanchang.com and prokerala.com, 2026). Astrologer to confirm.
GOWRI_DAY = [
    ["amirdha", "visham", "rogam", "laabam", "dhanam", "sugam", "soram", "uthi"],
    ["rogam", "laabam", "dhanam", "sugam", "soram", "uthi", "visham", "amirdha"],
    ["laabam", "dhanam", "sugam", "soram", "visham", "uthi", "amirdha", "rogam"],
    ["dhanam", "sugam", "soram", "uthi", "amirdha", "visham", "rogam", "laabam"],
    ["sugam", "soram", "uthi", "visham", "amirdha", "rogam", "laabam", "dhanam"],
    ["soram", "uthi", "visham", "amirdha", "rogam", "laabam", "dhanam", "sugam"],
    ["uthi", "amirdha", "rogam", "laabam", "dhanam", "sugam", "soram", "visham"],
]
GOWRI_NIGHT = [
    ["sugam", "soram", "uthi", "amirdha", "visham", "rogam", "laabam", "dhanam"],
    ["soram", "uthi", "visham", "amirdha", "rogam", "laabam", "dhanam", "sugam"],
    ["uthi", "amirdha", "rogam", "laabam", "dhanam", "sugam", "soram", "visham"],
    ["amirdha", "visham", "rogam", "laabam", "dhanam", "sugam", "soram", "uthi"],
    ["rogam", "laabam", "dhanam", "sugam", "soram", "uthi", "visham", "amirdha"],
    ["laabam", "dhanam", "sugam", "soram", "uthi", "visham", "amirdha", "soram"],
    ["dhanam", "sugam", "soram", "visham", "uthi", "amirdha", "rogam", "laabam"],
]
GOWRI_GOOD = ["amirdha", "uthi", "laabam", "dhanam", "sugam"]
GOWRI_NAME = {
    "ta": {"amirdha": "அமிர்தம்", "uthi": "உத்தி", "rogam": "ரோகம்", "laabam": "லாபம்", "dhanam": "தனம்", "sugam": "சுகம்", "soram": "சோரம்", "visham": "விஷம்"},
    "en": {"amirdha": "Amirdha", "uthi": "Uthi", "rogam": "Rogam", "laabam": "Laabam", "dhanam": "Dhanam", "sugam": "Sugam", "soram": "Soram", "visham": "Visham"},
    "te": {"amirdha": "అమృత", "uthi": "ఉద్యోగ", "rogam": "రోగ", "laabam": "లాభ", "dhanam": "ధన", "sugam": "సుఖ", "soram": "చోర", "visham": "విష"},
    "kn": {"amirdha": "ಅಮೃತ", "uthi": "ಉದ್ಯೋಗ", "rogam": "ರೋಗ", "laabam": "ಲಾಭ", "dhanam": "ಧನ", "sugam": "ಸುಖ", "soram": "ಚೋರ", "visham": "ವಿಷ"},
    "ml": {"amirdha": "അമൃതം", "uthi": "ഉദ്യോഗം", "rogam": "രോഗം", "laabam": "ലാഭം", "dhanam": "ധനം", "sugam": "സുഖം", "soram": "ചോരം", "visham": "വിഷം"},
    "hi": {"amirdha": "अमृत", "uthi": "उद्योग", "rogam": "रोग", "laabam": "लाभ", "dhanam": "धन", "sugam": "सुख", "soram": "चोर", "visham": "विष"},
}
# Horai (planetary hours): first hour of the day belongs to the weekday lord, then this order.
HORAI_ORDER = ["sun", "venus", "mercury", "moon", "saturn", "jupiter", "mars"]
WEEKDAY_LORD = ["moon", "mars", "mercury", "jupiter", "venus", "saturn", "sun"]  # Mon..Sun
HORAI_GOOD = ["jupiter", "venus", "mercury", "moon"]

LABEL = {
    "ta": {"gowri": "கௌரி பஞ்சாங்கம்", "day": "பகல்", "night": "இரவு", "nalla": "நல்ல நேரம் (கௌரி, ராகு/எமகண்டம் நீக்கி)",
           "horai": "சுப ஹோரை", "good": "நல்லது", "transit": "கிரகப் பெயர்ச்சி (திருக்கணிதம்)", "year": "{name} ஆண்டு"},
    "en": {"gowri": "Gowri panchangam", "day": "Day", "night": "Night", "nalla": "Nalla neram (Gowri, without Rahu/Yama)",
           "horai": "Horai (planetary hours)", "good": "good", "transit": "Planet transits (Thirukanitham)", "year": "{name} year"},
    "te": {"gowri": "గౌరీ పంచాంగం", "day": "పగలు", "night": "రాత్రి", "nalla": "మంచి సమయం (గౌరీ, రాహు/యమ మినహా)",
           "horai": "హోర", "good": "శుభం", "transit": "గ్రహ గోచారం", "year": "శ్రీ {name} నామ సంవత్సరం"},
    "kn": {"gowri": "ಗೌರಿ ಪಂಚಾಂಗ", "day": "ಹಗಲು", "night": "ರಾತ್ರಿ", "nalla": "ಶುಭ ಸಮಯ (ಗೌರಿ, ರಾಹು/ಯಮ ಹೊರತು)",
           "horai": "ಹೋರಾ", "good": "ಶುಭ", "transit": "ಗ್ರಹ ಗೋಚಾರ", "year": "ಶ್ರೀ {name} ನಾಮ ಸಂವತ್ಸರ"},
    "ml": {"gowri": "ഗൗരി പഞ്ചാംഗം", "day": "പകൽ", "night": "രാത്രി", "nalla": "നല്ല സമയം (ഗൗരി, രാഹു/യമ ഒഴികെ)",
           "horai": "ഹോര", "good": "ശുഭം", "transit": "ഗ്രഹമാറ്റം", "year": "കൊല്ലവർഷം {name}"},
    "hi": {"gowri": "गौरी पंचांग", "day": "दिन", "night": "रात", "nalla": "शुभ समय (गौरी, राहु/यम छोड़कर)",
           "horai": "होरा", "good": "शुभ", "transit": "ग्रह गोचर (राशि परिवर्तन)", "year": "विक्रम संवत् {name}"},
}

# 60-year cycle starting with Prabhava (Tamil year from Chithirai 1, Telugu/Kannada from Ugadi).
YEAR_NAME = {
    "ta": "பிரபவ விபவ சுக்ல பிரமோதூத பிரசோற்பத்தி ஆங்கீரச ஸ்ரீமுக பவ யுவ தாது ஈஸ்வர வெகுதானிய பிரமாதி விக்கிரம விஷு சித்திரபானு சுபானு தாரண பார்த்திப விய சர்வசித்து சர்வதாரி விரோதி விக்ருதி கர நந்தன விஜய ஜய மன்மத துன்முகி ஹேவிளம்பி விளம்பி விகாரி சார்வரி பிலவ சுபகிருது சோபகிருது குரோதி விசுவாவசு பராபவ பிலவங்க கீலக சௌமிய சாதாரண விரோதகிருது பரிதாபி பிரமாதீச ஆனந்த ராட்சச நள பிங்கள காளயுக்தி சித்தார்த்தி ரௌத்திரி துன்மதி துந்துபி ருத்ரோத்காரி ரக்தாட்சி குரோதன அட்சய".split(),
    "en": "Prabhava Vibhava Sukla Pramodhootha Prajorpathi Aangirasa Srimukha Bhava Yuva Dhaathu Eswara Vehudhanya Pramathi Vikrama Vishu Chitrabhanu Subhanu Dharana Parthiba Viya Sarvajith Sarvadhari Virodhi Vikruthi Kara Nandhana Vijaya Jaya Manmatha Dhunmuki Hevilambi Vilambi Vikari Sarvari Plava Subakrith Sobakrith Krodhi Visuvaavasu Parabhava Plavanga Keelaka Saumya Sadharana Virodhakrith Paridhabi Pramadheesa Aanandha Rakshasa Nala Pingala Kalayukthi Siddharthi Raudhri Dhunmathi Dhundubhi Rudhrodhgari Raktakshi Krodhana Akshaya".split(),
    "te": "ప్రభవ విభవ శుక్ల ప్రమోదూత ప్రజోత్పత్తి ఆంగీరస శ్రీముఖ భావ యువ ధాత ఈశ్వర బహుధాన్య ప్రమాది విక్రమ వృష చిత్రభాను స్వభాను తారణ పార్థివ వ్యయ సర్వజిత్ సర్వధారి విరోధి వికృతి ఖర నందన విజయ జయ మన్మథ దుర్ముఖి హేవిళంబి విళంబి వికారి శార్వరి ప్లవ శుభకృత్ శోభకృత్ క్రోధి విశ్వావసు పరాభవ ప్లవంగ కీలక సౌమ్య సాధారణ విరోధికృత్ పరీధావి ప్రమాదీచ ఆనంద రాక్షస నల పింగళ కాళయుక్తి సిద్ధార్థి రౌద్రి దుర్మతి దుందుభి రుధిరోద్గారి రక్తాక్షి క్రోధన అక్షయ".split(),
    "kn": "ಪ್ರಭವ ವಿಭವ ಶುಕ್ಲ ಪ್ರಮೋದೂತ ಪ್ರಜೋತ್ಪತ್ತಿ ಆಂಗೀರಸ ಶ್ರೀಮುಖ ಭಾವ ಯುವ ಧಾತು ಈಶ್ವರ ಬಹುಧಾನ್ಯ ಪ್ರಮಾಥಿ ವಿಕ್ರಮ ವೃಷ ಚಿತ್ರಭಾನು ಸ್ವಭಾನು ತಾರಣ ಪಾರ್ಥಿವ ವ್ಯಯ ಸರ್ವಜಿತ್ ಸರ್ವಧಾರಿ ವಿರೋಧಿ ವಿಕೃತಿ ಖರ ನಂದನ ವಿಜಯ ಜಯ ಮನ್ಮಥ ದುರ್ಮುಖಿ ಹೇವಿಳಂಬಿ ವಿಳಂಬಿ ವಿಕಾರಿ ಶಾರ್ವರಿ ಪ್ಲವ ಶುಭಕೃತ್ ಶೋಭಕೃತ್ ಕ್ರೋಧಿ ವಿಶ್ವಾವಸು ಪರಾಭವ ಪ್ಲವಂಗ ಕೀಲಕ ಸೌಮ್ಯ ಸಾಧಾರಣ ವಿರೋಧಿಕೃತ್ ಪರಿಧಾವಿ ಪ್ರಮಾದೀಚ ಆನಂದ ರಾಕ್ಷಸ ನಳ ಪಿಂಗಳ ಕಾಳಯುಕ್ತಿ ಸಿದ್ಧಾರ್ಥಿ ರೌದ್ರಿ ದುರ್ಮತಿ ದುಂದುಭಿ ರುಧಿರೋದ್ಗಾರಿ ರಕ್ತಾಕ್ಷಿ ಕ್ರೋಧನ ಅಕ್ಷಯ".split(),
}
assert all(len(v) == 60 for v in YEAR_NAME.values())

# Fixed days in Tamil solar months (index 0 = Chithirai). Astrologer to confirm.
KARI_NAAL = {0: [6, 15], 1: [7, 16, 17], 2: [1, 6], 3: [2, 10, 20], 4: [2, 9, 28], 5: [16, 29], 6: [6, 20],
             7: [1, 6, 10, 17], 8: [6, 9, 11], 9: [1, 2, 3, 11, 17], 10: [15, 16, 17], 11: [6, 15, 19]}
VASTHU_NAAL = {0: 10, 1: 21, 3: 11, 4: 6, 6: 11, 7: 8, 9: 12, 10: 22}

FESTIVAL_EXTRA = {
    "ta": {"pradosham": "பிரதோஷம்", "sankatahara": "சங்கடஹர சதுர்த்தி", "masa_sivaratri": "மாத சிவராத்திரி",
           "karthigai": "கார்த்திகை விரதம்", "kari_naal": "கரி நாள்", "vasthu_naal": "வாஸ்து நாள்",
           "thaipusam": "தைப்பூசம்", "panguni_uthiram": "பங்குனி உத்திரம்", "vaikasi_visakam": "வைகாசி விசாகம்", "skanda_sashti": "கந்த சஷ்டி (சூரசம்ஹாரம்)", "aadi_krithigai": "ஆடிக் கிருத்திகை"},
    "en": {"pradosham": "Pradosham", "sankatahara": "Sankatahara Chaturthi", "masa_sivaratri": "Masa Sivaratri",
           "karthigai": "Karthigai fast", "kari_naal": "Kari naal", "vasthu_naal": "Vasthu naal",
           "thaipusam": "Thaipusam", "panguni_uthiram": "Panguni Uthiram", "vaikasi_visakam": "Vaikasi Visakam", "skanda_sashti": "Skanda Sashti (Soorasamharam)", "aadi_krithigai": "Aadi Krithigai"},
    "te": {"pradosham": "ప్రదోషం", "sankatahara": "సంకష్టహర చతుర్థి", "masa_sivaratri": "మాస శివరాత్రి"},
    "kn": {"pradosham": "ಪ್ರದೋಷ", "sankatahara": "ಸಂಕಷ್ಟಹರ ಚತುರ್ಥಿ", "masa_sivaratri": "ಮಾಸ ಶಿವರಾತ್ರಿ"},
    "ml": {"pradosham": "പ്രദോഷം", "sankatahara": "സങ്കഷ്ടി ചതുർത്ഥി", "masa_sivaratri": "മാസ ശിവരാത്രി"},
    "hi": {"pradosham": "प्रदोष व्रत", "sankatahara": "संकष्टी चतुर्थी", "masa_sivaratri": "मासिक शिवरात्रि"},
}

# What each horai suits (sample guidance; astrologer to confirm).
HORAI_USE = {
    "ta": {"sun": "அரசு காரியங்கள், அதிகாரிகளைச் சந்திக்க", "moon": "பயணம், மக்கள் சந்திப்பு, வீட்டுப் பொருட்கள் வாங்க",
           "mars": "நிலம், சொத்து விஷயங்கள், விளையாட்டு; வாக்குவாதம் தவிர்க்கவும்", "mercury": "கல்வி, எழுத்து, வியாபாரம், ஒப்பந்தம்",
           "jupiter": "சுப காரியங்கள், தங்கம் வாங்க, வழிபாடு, புதிய தொடக்கம்", "venus": "திருமணப் பேச்சு, ஆடை, நகை, வாகனம் வாங்க, கலை",
           "saturn": "உழைப்பு, பழுது பார்த்தல்; சுப காரியத் தொடக்கம் தவிர்க்கவும்"},
    "en": {"sun": "Government work, meeting officials", "moon": "Travel, meeting people, buying household items",
           "mars": "Land and property matters, sport; avoid quarrels", "mercury": "Study, writing, trade, agreements",
           "jupiter": "Auspicious events, buying gold, worship, new beginnings", "venus": "Marriage talks, clothes, jewellery, vehicles, arts",
           "saturn": "Labour and repairs; avoid starting auspicious work"},
    "te": {"sun": "ప్రభుత్వ పనులు, అధికారులను కలవడం", "moon": "ప్రయాణం, వ్యక్తులను కలవడం, గృహోపకరణాల కొనుగోలు",
           "mars": "భూమి, ఆస్తి వ్యవహారాలు, క్రీడలు; గొడవలు వద్దు", "mercury": "చదువు, రచన, వ్యాపారం, ఒప్పందాలు",
           "jupiter": "శుభకార్యాలు, బంగారం కొనుగోలు, పూజ, కొత్త ప్రారంభాలు", "venus": "వివాహ చర్చలు, బట్టలు, ఆభరణాలు, వాహనాలు, కళలు",
           "saturn": "శ్రమ, మరమ్మతులు; శుభకార్యాల ప్రారంభం వద్దు"},
    "kn": {"sun": "ಸರ್ಕಾರಿ ಕೆಲಸ, ಅಧಿಕಾರಿಗಳ ಭೇಟಿ", "moon": "ಪ್ರಯಾಣ, ಜನರ ಭೇಟಿ, ಗೃಹೋಪಯೋಗಿ ವಸ್ತು ಖರೀದಿ",
           "mars": "ಭೂಮಿ, ಆಸ್ತಿ ವ್ಯವಹಾರ, ಕ್ರೀಡೆ; ಜಗಳ ಬೇಡ", "mercury": "ಓದು, ಬರವಣಿಗೆ, ವ್ಯಾಪಾರ, ಒಪ್ಪಂದ",
           "jupiter": "ಶುಭಕಾರ್ಯ, ಚಿನ್ನ ಖರೀದಿ, ಪೂಜೆ, ಹೊಸ ಆರಂಭ", "venus": "ವಿವಾಹ ಮಾತುಕತೆ, ಬಟ್ಟೆ, ಆಭರಣ, ವಾಹನ, ಕಲೆ",
           "saturn": "ಶ್ರಮ, ದುರಸ್ತಿ; ಶುಭಕಾರ್ಯ ಆರಂಭ ಬೇಡ"},
    "ml": {"sun": "സർക്കാർ കാര്യങ്ങൾ, ഉദ്യോഗസ്ഥരെ കാണാൻ", "moon": "യാത്ര, ആളുകളെ കാണൽ, വീട്ടുസാധനങ്ങൾ വാങ്ങാൻ",
           "mars": "ഭൂമി, സ്വത്ത് കാര്യങ്ങൾ, കായികം; വഴക്ക് ഒഴിവാക്കുക", "mercury": "പഠനം, എഴുത്ത്, കച്ചവടം, കരാർ",
           "jupiter": "ശുഭകാര്യങ്ങൾ, സ്വർണം വാങ്ങൽ, പൂജ, പുതിയ തുടക്കം", "venus": "വിവാഹ ചർച്ച, വസ്ത്രം, ആഭരണം, വാഹനം, കല",
           "saturn": "അധ്വാനം, അറ്റകുറ്റപ്പണി; ശുഭകാര്യ തുടക്കം ഒഴിവാക്കുക"},
    "hi": {"sun": "सरकारी काम, अधिकारियों से मिलना", "moon": "यात्रा, लोगों से मिलना, घरेलू सामान खरीदना",
           "mars": "भूमि, संपत्ति के काम, खेल; विवाद से बचें", "mercury": "पढ़ाई, लेखन, व्यापार, अनुबंध",
           "jupiter": "शुभ कार्य, सोना खरीदना, पूजा, नई शुरुआत", "venus": "विवाह की बात, वस्त्र, आभूषण, वाहन, कला",
           "saturn": "परिश्रम, मरम्मत; शुभ कार्य की शुरुआत न करें"},
}

# National days, Christian and Muslim festivals (all languages). Muslim dates use the tabular
# Hijri calendar and are marked approximate: the real day depends on moon sighting.
HOLIDAY = {
    "ta": {"new_year": "ஆங்கிலப் புத்தாண்டு", "republic": "குடியரசு தினம்", "may_day": "மே தினம்", "ambedkar": "அம்பேத்கர் ஜெயந்தி",
           "independence": "சுதந்திர தினம்", "gandhi": "காந்தி ஜெயந்தி", "christmas": "கிறிஸ்துமஸ்", "good_friday": "புனித வெள்ளி",
           "easter": "ஈஸ்டர்", "ramzan": "ரம்ஜான்", "bakrid": "பக்ரீத்", "muharram": "மொஹரம்", "milad": "மிலாது நபி", "approx": " (தோராயம்)"},
    "en": {"new_year": "New Year's Day", "republic": "Republic Day", "may_day": "May Day", "ambedkar": "Ambedkar Jayanti",
           "independence": "Independence Day", "gandhi": "Gandhi Jayanti", "christmas": "Christmas", "good_friday": "Good Friday",
           "easter": "Easter", "ramzan": "Ramzan (Eid ul-Fitr)", "bakrid": "Bakrid (Eid ul-Adha)", "muharram": "Muharram",
           "milad": "Milad-un-Nabi", "approx": " (approx.)"},
    "te": {"new_year": "ఆంగ్ల నూతన సంవత్సరం", "republic": "గణతంత్ర దినోత్సవం", "may_day": "మే డే", "ambedkar": "అంబేద్కర్ జయంతి",
           "independence": "స్వాతంత్ర్య దినోత్సవం", "gandhi": "గాంధీ జయంతి", "christmas": "క్రిస్మస్", "good_friday": "గుడ్ ఫ్రైడే",
           "easter": "ఈస్టర్", "ramzan": "రంజాన్", "bakrid": "బక్రీద్", "muharram": "మొహర్రం", "milad": "మిలాద్ ఉన్ నబీ", "approx": " (సుమారు)"},
    "kn": {"new_year": "ಇಂಗ್ಲಿಷ್ ಹೊಸ ವರ್ಷ", "republic": "ಗಣರಾಜ್ಯೋತ್ಸವ", "may_day": "ಕಾರ್ಮಿಕರ ದಿನ", "ambedkar": "ಅಂಬೇಡ್ಕರ್ ಜಯಂತಿ",
           "independence": "ಸ್ವಾತಂತ್ರ್ಯ ದಿನಾಚರಣೆ", "gandhi": "ಗಾಂಧಿ ಜಯಂತಿ", "christmas": "ಕ್ರಿಸ್‌ಮಸ್", "good_friday": "ಗುಡ್ ಫ್ರೈಡೇ",
           "easter": "ಈಸ್ಟರ್", "ramzan": "ರಂಜಾನ್", "bakrid": "ಬಕ್ರೀದ್", "muharram": "ಮೊಹರಂ", "milad": "ಮಿಲಾದ್ ಉನ್ ನಬಿ", "approx": " (ಅಂದಾಜು)"},
    "ml": {"new_year": "പുതുവത്സരം", "republic": "റിപ്പബ്ലിക് ദിനം", "may_day": "മേയ് ദിനം", "ambedkar": "അംബേദ്കർ ജയന്തി",
           "independence": "സ്വാതന്ത്ര്യ ദിനം", "gandhi": "ഗാന്ധി ജയന്തി", "christmas": "ക്രിസ്മസ്", "good_friday": "ദുഃഖവെള്ളി",
           "easter": "ഈസ്റ്റർ", "ramzan": "ചെറിയ പെരുന്നാൾ", "bakrid": "ബലി പെരുന്നാൾ", "muharram": "മുഹറം", "milad": "നബിദിനം", "approx": " (ഏകദേശം)"},
    "hi": {"new_year": "अंग्रेज़ी नववर्ष", "republic": "गणतंत्र दिवस", "may_day": "मज़दूर दिवस", "ambedkar": "आंबेडकर जयंती",
           "independence": "स्वतंत्रता दिवस", "gandhi": "गांधी जयंती", "christmas": "क्रिसमस", "good_friday": "गुड फ्राइडे",
           "easter": "ईस्टर", "ramzan": "ईद-उल-फ़ित्र", "bakrid": "ईद-उल-अज़हा", "muharram": "मुहर्रम", "milad": "मिलाद-उन-नबी", "approx": " (अनुमानित)"},
}
