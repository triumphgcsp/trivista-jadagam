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
