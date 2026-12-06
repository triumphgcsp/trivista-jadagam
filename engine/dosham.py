"""Dosham check: Sevvai (Mars) dosham and Rahu-Kethu (sarpa) dosham.

Rules follow the common Tamil tradition. Families and astrologers differ on the cancellation
(parihara) rules, so every rule here must be confirmed by the project astrologer.

Sevvai dosham: Mars in house 2, 4, 7, 8 or 12 counted from Lagnam, Chandran or Sukran.
  Cancelled when any of these holds:
  - Lagnam is Kadagam or Simmam (Mars is yogakaraka for these lagnams);
  - Mars is in its own sign (Mesham, Viruchikam) or exalted (Makaram);
  - Mars sits with Guru or Chandran;
  - Guru aspects Mars (Mars in house 5, 7 or 9 from Guru);
  - for each reference point, the house-sign exception: house 2 in Mithunam/Kanni, house 4 in
    Mesham/Viruchikam, house 7 in Kadagam/Makaram, house 8 in Dhanusu/Meenam, house 12 in
    Rishabam/Thulam.
Rahu-Kethu dosham: Rahu or Kethu in house 1, 2, 7 or 8 counted from Lagnam or Chandran.
  Cancelled when Guru sits with or aspects that node.
"""
from __future__ import annotations

MARS_HOUSES = (2, 4, 7, 8, 12)
NODE_HOUSES = (1, 2, 7, 8)
MARS_OWN = (0, 7, 9)                      # Mesham, Viruchikam, Makaram
MARS_FREE_LAGNA = (3, 4)                  # Kadagam, Simmam
HOUSE_SIGN_EXCEPTION = {2: (2, 5), 4: (0, 7), 7: (3, 9), 8: (8, 11), 12: (1, 6)}

TEXT = {
    "ta": {
        "title": "தோஷ ஆய்வு", "sevvai": "செவ்வாய் தோஷம்", "rahu_ketu": "ராகு கேது தோஷம்",
        "present": "தோஷம் உள்ளது", "cancelled": "தோஷம் உண்டு, ஆனால் விலக்கு (பரிகாரம்) உள்ளது", "none": "தோஷம் இல்லை",
        "house": "{ref} → {n}-ஆம் இடம்: {planet}",
        "none_sevvai": "செவ்வாய் லக்னம், சந்திரன், சுக்கிரன் இவற்றிலிருந்து 2, 4, 7, 8, 12-ஆம் இடங்களில் இல்லை",
        "none_rahu_ketu": "ராகு, கேது லக்னம், சந்திரன் இவற்றிலிருந்து 1, 2, 7, 8-ஆம் இடங்களில் இல்லை",
        "c_lagna": "லக்னம் {sign}: இந்த லக்னத்திற்கு செவ்வாய் தோஷம் இல்லை",
        "c_own": "{planet} {sign} ராசியில் (ஆட்சி அல்லது உச்சம்) உள்ளது",
        "c_with": "{planet} {other} உடன் சேர்ந்துள்ளது",
        "c_aspect": "{other} பார்வை {planet} மீது உள்ளது",
        "c_house_sign": "{ref} → {n}-ஆம் இடம் {sign} ஆனதால் விலக்கு",
        "note": "தோஷ விதிகளும் விலக்குகளும் குடும்பத்திற்கும் ஜோதிடருக்கும் வேறுபடும். திருமண முடிவுக்கு முன் ஜோதிடரிடம் உறுதி செய்யவும்.",
    },
    "en": {
        "title": "Dosham check", "sevvai": "Sevvai (Mars) dosham", "rahu_ketu": "Rahu-Ketu dosham",
        "present": "Dosham present", "cancelled": "Dosham present but cancelled (parihara)", "none": "No dosham",
        "house": "{planet} in house {n} from {ref}",
        "none_sevvai": "Mars is not in house 2, 4, 7, 8 or 12 from Lagnam, Moon or Venus",
        "none_rahu_ketu": "Rahu and Ketu are not in house 1, 2, 7 or 8 from Lagnam or Moon",
        "c_lagna": "Lagnam is {sign}: Sevvai dosham does not apply to this lagnam",
        "c_own": "{planet} is in {sign} (own or exalted sign)",
        "c_with": "{planet} is together with {other}",
        "c_aspect": "{other} aspects {planet}",
        "c_house_sign": "House {n} from {ref} is {sign}, which cancels it",
        "note": "Dosham rules and cancellations differ between families and astrologers. Confirm with an astrologer before any marriage decision.",
    },
    "te": {
        "title": "దోష పరిశీలన", "sevvai": "కుజ దోషం", "rahu_ketu": "రాహు కేతు దోషం",
        "present": "దోషం ఉంది", "cancelled": "దోషం ఉంది, కానీ పరిహారం (రద్దు) ఉంది", "none": "దోషం లేదు",
        "house": "{ref} నుండి {n}వ స్థానంలో {planet}",
        "none_sevvai": "కుజుడు లగ్నం, చంద్రుడు, శుక్రుడు నుండి 2, 4, 7, 8, 12 స్థానాల్లో లేడు",
        "none_rahu_ketu": "రాహు కేతువులు లగ్నం, చంద్రుడు నుండి 1, 2, 7, 8 స్థానాల్లో లేవు",
        "c_lagna": "లగ్నం {sign}: ఈ లగ్నానికి కుజ దోషం వర్తించదు",
        "c_own": "{planet} {sign} రాశిలో (స్వక్షేత్రం లేదా ఉచ్చ) ఉన్నాడు",
        "c_with": "{planet} {other}తో కలిసి ఉన్నాడు",
        "c_aspect": "{planet}పై {other} దృష్టి ఉంది",
        "c_house_sign": "{ref} నుండి {n}వ స్థానం {sign} కావడంతో రద్దు",
        "note": "దోష నియమాలు, పరిహారాలు కుటుంబానికి, జ్యోతిష్యునికి మారుతాయి. వివాహ నిర్ణయానికి ముందు జ్యోతిష్యునితో నిర్ధారించుకోండి.",
    },
    "kn": {
        "title": "ದೋಷ ಪರಿಶೀಲನೆ", "sevvai": "ಕುಜ ದೋಷ", "rahu_ketu": "ರಾಹು ಕೇತು ದೋಷ",
        "present": "ದೋಷ ಇದೆ", "cancelled": "ದೋಷ ಇದೆ, ಆದರೆ ಪರಿಹಾರ (ರದ್ದು) ಇದೆ", "none": "ದೋಷ ಇಲ್ಲ",
        "house": "{ref}ದಿಂದ {n}ನೇ ಮನೆಯಲ್ಲಿ {planet}",
        "none_sevvai": "ಕುಜ ಲಗ್ನ, ಚಂದ್ರ, ಶುಕ್ರರಿಂದ 2, 4, 7, 8, 12ನೇ ಮನೆಗಳಲ್ಲಿ ಇಲ್ಲ",
        "none_rahu_ketu": "ರಾಹು ಕೇತು ಲಗ್ನ, ಚಂದ್ರರಿಂದ 1, 2, 7, 8ನೇ ಮನೆಗಳಲ್ಲಿ ಇಲ್ಲ",
        "c_lagna": "ಲಗ್ನ {sign}: ಈ ಲಗ್ನಕ್ಕೆ ಕುಜ ದೋಷ ಅನ್ವಯಿಸುವುದಿಲ್ಲ",
        "c_own": "{planet} {sign} ರಾಶಿಯಲ್ಲಿ (ಸ್ವಕ್ಷೇತ್ರ ಅಥವಾ ಉಚ್ಚ) ಇದೆ",
        "c_with": "{planet} {other} ಜೊತೆ ಇದೆ",
        "c_aspect": "{planet} ಮೇಲೆ {other} ದೃಷ್ಟಿ ಇದೆ",
        "c_house_sign": "{ref}ದಿಂದ {n}ನೇ ಮನೆ {sign} ಆಗಿರುವುದರಿಂದ ರದ್ದು",
        "note": "ದೋಷ ನಿಯಮಗಳು ಮತ್ತು ಪರಿಹಾರಗಳು ಕುಟುಂಬ ಮತ್ತು ಜ್ಯೋತಿಷಿಯಿಂದ ಬದಲಾಗುತ್ತವೆ. ವಿವಾಹ ನಿರ್ಧಾರಕ್ಕೆ ಮೊದಲು ಜ್ಯೋತಿಷಿಯಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    },
    "ml": {
        "title": "ദോഷ പരിശോധന", "sevvai": "ചൊവ്വാ ദോഷം", "rahu_ketu": "രാഹു കേതു ദോഷം",
        "present": "ദോഷം ഉണ്ട്", "cancelled": "ദോഷം ഉണ്ട്, പക്ഷേ പരിഹാരം (ദോഷസാമ്യം) ഉണ്ട്", "none": "ദോഷം ഇല്ല",
        "house": "{ref}ൽ നിന്ന് {n}-ാം ഭാവത്തിൽ {planet}",
        "none_sevvai": "ചൊവ്വ ലഗ്നം, ചന്ദ്രൻ, ശുക്രൻ എന്നിവയിൽ നിന്ന് 2, 4, 7, 8, 12 ഭാവങ്ങളിൽ ഇല്ല",
        "none_rahu_ketu": "രാഹു കേതുക്കൾ ലഗ്നം, ചന്ദ്രൻ എന്നിവയിൽ നിന്ന് 1, 2, 7, 8 ഭാവങ്ങളിൽ ഇല്ല",
        "c_lagna": "ലഗ്നം {sign}: ഈ ലഗ്നത്തിന് ചൊവ്വാ ദോഷം ബാധകമല്ല",
        "c_own": "{planet} {sign} രാശിയിൽ (സ്വക്ഷേത്രം അല്ലെങ്കിൽ ഉച്ചം)",
        "c_with": "{planet} {other} യോടൊപ്പം",
        "c_aspect": "{planet}യിൽ {other} ദൃഷ്ടി",
        "c_house_sign": "{ref}ൽ നിന്ന് {n}-ാം ഭാവം {sign} ആയതിനാൽ ഒഴിവ്",
        "note": "ദോഷ നിയമങ്ങളും പരിഹാരങ്ങളും കുടുംബത്തിനും ജ്യോതിഷിക്കും അനുസരിച്ച് മാറും. വിവാഹ തീരുമാനത്തിന് മുമ്പ് ജ്യോതിഷിയുമായി ഉറപ്പാക്കുക.",
    },
    "hi": {
        "title": "दोष जाँच", "sevvai": "मंगल दोष (मांगलिक)", "rahu_ketu": "राहु-केतु दोष",
        "present": "दोष है", "cancelled": "दोष है, पर परिहार (निरस्त) है", "none": "दोष नहीं है",
        "house": "{ref} से {n}वें भाव में {planet}",
        "none_sevvai": "मंगल लग्न, चंद्र या शुक्र से 2, 4, 7, 8, 12वें भाव में नहीं है",
        "none_rahu_ketu": "राहु-केतु लग्न या चंद्र से 1, 2, 7, 8वें भाव में नहीं हैं",
        "c_lagna": "लग्न {sign}: इस लग्न पर मंगल दोष लागू नहीं होता",
        "c_own": "{planet} {sign} राशि में (स्वराशि या उच्च) है",
        "c_with": "{planet} {other} के साथ है",
        "c_aspect": "{planet} पर {other} की दृष्टि है",
        "c_house_sign": "{ref} से {n}वाँ भाव {sign} होने से परिहार",
        "note": "दोष के नियम और परिहार परिवार और ज्योतिषी के अनुसार बदलते हैं। विवाह निर्णय से पहले ज्योतिषी से पुष्टि करें।",
    },
}


def _house(planet_rasi: int, ref_rasi: int) -> int:
    return (planet_rasi - ref_rasi) % 12 + 1


def _guru_touches(target: int, guru: int) -> str | None:
    if target == guru:
        return "with"
    if _house(target, guru) in (5, 7, 9):
        return "aspect"
    return None


def check(rasi_of: dict, lang: str, planet_names: dict, rasi_names: list) -> dict:
    """rasi_of: body key -> sign index (lagna, moon, venus, mars, jupiter, rahu, ketu)."""
    T = TEXT.get(lang, TEXT["ta"])
    P, R = planet_names, rasi_names
    f = lambda key, **kw: T[key].format(**kw)

    # Sevvai
    mars, guru = rasi_of["mars"], rasi_of["jupiter"]
    found, reasons, cancels = [], [], []
    for ref in ("lagna", "moon", "venus"):
        n = _house(mars, rasi_of[ref])
        if n in MARS_HOUSES:
            found.append((ref, n))
            reasons.append(f("house", ref=P[ref], n=n, planet=P["mars"]))
    if found:
        if rasi_of["lagna"] in MARS_FREE_LAGNA:
            cancels.append(f("c_lagna", sign=R[rasi_of["lagna"]]))
        if mars in MARS_OWN:
            cancels.append(f("c_own", planet=P["mars"], sign=R[mars]))
        for other in ("jupiter", "moon"):
            if mars == rasi_of[other]:
                cancels.append(f("c_with", planet=P["mars"], other=P[other]))
        if _guru_touches(mars, guru) == "aspect":
            cancels.append(f("c_aspect", planet=P["mars"], other=P["jupiter"]))
        if not cancels:
            for ref, n in found:
                if mars in HOUSE_SIGN_EXCEPTION[n]:
                    cancels.append(f("c_house_sign", ref=P[ref], n=n, sign=R[mars]))
            if len(cancels) < len(found):   # every reference point must be excepted
                cancels = []
    sevvai = _item("sevvai", T, found, reasons, cancels, "none_sevvai")

    # Rahu-Kethu
    found, reasons, cancels = [], [], []
    for node in ("rahu", "ketu"):
        for ref in ("lagna", "moon"):
            n = _house(rasi_of[node], rasi_of[ref])
            if n in NODE_HOUSES:
                found.append((node, ref, n))
                reasons.append(f("house", ref=P[ref], n=n, planet=P[node]))
    if found:
        nodes = sorted({x[0] for x in found}, key=("rahu", "ketu").index)
        for node in nodes:
            how = _guru_touches(rasi_of[node], guru)
            if how == "with":
                cancels.append(f("c_with", planet=P[node], other=P["jupiter"]))
            elif how == "aspect":
                cancels.append(f("c_aspect", planet=P[node], other=P["jupiter"]))
        if len(cancels) < len(nodes):
            cancels = []
    rahu_ketu = _item("rahu_ketu", T, found, reasons, cancels, "none_rahu_ketu")
    return {"title": T["title"], "items": [sevvai, rahu_ketu], "note": T["note"]}


def _item(key: str, T: dict, found: list, reasons: list, cancels: list, none_key: str) -> dict:
    status = "none" if not found else "cancelled" if cancels else "present"
    return {"key": key, "name": T[key], "status": status, "status_text": T[status],
            "reasons": reasons if found else [T[none_key]], "cancellations": cancels}
