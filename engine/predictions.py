"""SAMPLE prediction texts for the prototype only.

These are placeholders so the page can be reviewed end to end. The real texts
must be written and reviewed by TRIVISTA's contracted astrologer and loaded
into the prediction_texts table. They are kept as data, separate from code.
"""

DASA_TEXT = {
    "ta": {
        "sun": "சூரிய தசையில் தன்னம்பிக்கை, அரசு தொடர்புகள், தந்தை வழி விஷயங்கள் முன்னிலை பெறும். உடல் சக்தியையும் ஓய்வையும் சமநிலையில் வைத்துக் கொள்வது நல்லது.",
        "moon": "சந்திர தசையில் மனம், குடும்பம், தாய் வழி உறவுகள் முக்கியமாகும். பயணங்களும் புதிய தொடர்புகளும் ஏற்படலாம்; மன அமைதிக்கு நேரம் ஒதுக்குவது நல்லது.",
        "mars": "செவ்வாய் தசையில் உழைப்பு, துணிச்சல், நிலம் மற்றும் சகோதரர் தொடர்பான விஷயங்கள் வேகம் பெறும். அவசர முடிவுகளைத் தவிர்ப்பது நன்மை தரும்.",
        "mercury": "புதன் தசையில் கல்வி, வணிகம், எழுத்து, பேச்சுத் திறன் வளரும். கணக்கு மற்றும் ஒப்பந்தங்களில் கவனமாக இருப்பது நல்லது.",
        "jupiter": "குரு தசையில் அறிவு, ஆன்மிகம், குழந்தைகள், நல்ல ஆலோசனைகள் சார்ந்த வாய்ப்புகள் வரும். பெரியோர் வழிகாட்டல் பயன் தரும்.",
        "venus": "சுக்கிர தசையில் கலை, வசதி, வாகனம், திருமண வாழ்க்கை சார்ந்த விஷயங்கள் முன்னேறும். செலவுகளைத் திட்டமிட்டுக் கொள்வது நல்லது.",
        "saturn": "சனி தசையில் பொறுமை, கடின உழைப்பு, நீண்டகால பொறுப்புகள் முக்கியமாகும். தொடர்ந்த முயற்சிக்கு நிலையான பலன் கிடைக்கும்.",
        "rahu": "ராகு தசையில் எதிர்பாராத மாற்றங்கள், வெளிநாட்டு தொடர்புகள், புதிய துறைகள் வரலாம். ஆலோசனை பெற்று முடிவெடுப்பது நல்லது.",
        "ketu": "கேது தசையில் ஆன்மிக நாட்டம், தனிமை விருப்பம், ஆழ்ந்த சிந்தனை அதிகரிக்கும். உடல்நலத்திலும் பொருள் விஷயங்களிலும் கவனம் தேவை.",
    },
    "en": {
        "sun": "Sun dasa brings self-confidence, government links and matters of the father to the fore. Balance energy with rest.",
        "moon": "Moon dasa highlights the mind, family and the mother's side. Travel and new contacts are possible; make time for calm.",
        "mars": "Mars dasa speeds up effort, courage, land and sibling matters. Avoid hasty decisions.",
        "mercury": "Mercury dasa grows learning, trade, writing and speech. Take care with accounts and contracts.",
        "jupiter": "Jupiter dasa opens chances in knowledge, spirituality, children and good counsel. Elders' guidance helps.",
        "venus": "Venus dasa advances art, comfort, vehicles and married life. Plan expenses.",
        "saturn": "Saturn dasa calls for patience, hard work and long-term duties. Steady effort brings lasting results.",
        "rahu": "Rahu dasa can bring sudden change, foreign links and new fields. Decide after taking advice.",
        "ketu": "Ketu dasa deepens spiritual interest and reflection. Watch health and material matters.",
    },
}

BHUKTI_TEMPLATE = {
    "ta": "{dasa} தசையில் {bhukti} புத்தி: {dasa} தசையின் பொதுப் பலன்களுடன் {bhukti} கிரகத்தின் தன்மையும் இக்காலத்தில் கலந்து செயல்படும்.",
    "en": "{dasa} dasa, {bhukti} bhukti: the general themes of {dasa} dasa blend with the nature of {bhukti} in this period.",
}

DISCLAIMER = {
    "ta": "இவை மாதிரி பலன்கள் மட்டுமே. இறுதி பலன்கள் ஜோதிடரால் எழுதப்பட்டு சரிபார்க்கப்படும். வழிகாட்டலுக்காக மட்டும்.",
    "en": "These are sample predictions only. Final texts will be written and reviewed by an astrologer. For guidance only.",
}

FESTIVAL = {
    "ta": {"pournami": "பௌர்ணமி", "amavasai": "அமாவாசை", "ekadasi": "ஏகாதசி விரதம்",
           "sashti": "சஷ்டி விரதம்", "tamil_new_year": "தமிழ்ப் புத்தாண்டு",
           "thai_pongal": "தைப் பொங்கல்", "aadi_perukku": "ஆடிப் பெருக்கு",
           "karthigai_deepam": "கார்த்திகை தீபம்"},
    "en": {"pournami": "Pournami", "amavasai": "Amavasai", "ekadasi": "Ekadasi fast",
           "sashti": "Sashti fast", "tamil_new_year": "Tamil New Year",
           "thai_pongal": "Thai Pongal", "aadi_perukku": "Aadi Perukku",
           "karthigai_deepam": "Karthigai Deepam"},
}
