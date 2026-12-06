"""Tamil and English names used across the engine.

Each other language is added as another dict with the same keys.
"""

RASI = {
    "ta": ["மேஷம்", "ரிஷபம்", "மிதுனம்", "கடகம்", "சிம்மம்", "கன்னி",
           "துலாம்", "விருச்சிகம்", "தனுசு", "மகரம்", "கும்பம்", "மீனம்"],
    "en": ["Mesha", "Rishabha", "Mithuna", "Kataka", "Simha", "Kanni",
           "Thula", "Vrischika", "Dhanus", "Makara", "Kumbha", "Meena"],
}

# Planet keys in display order.
PLANETS = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"]

PLANET = {
    "ta": {"sun": "சூரியன்", "moon": "சந்திரன்", "mars": "செவ்வாய்", "mercury": "புதன்",
           "jupiter": "குரு", "venus": "சுக்கிரன்", "saturn": "சனி", "rahu": "ராகு",
           "ketu": "கேது", "lagna": "லக்னம்"},
    "en": {"sun": "Sun", "moon": "Moon", "mars": "Mars", "mercury": "Mercury",
           "jupiter": "Jupiter", "venus": "Venus", "saturn": "Saturn", "rahu": "Rahu",
           "ketu": "Ketu", "lagna": "Lagnam"},
}

PLANET_SHORT = {
    "ta": {"sun": "சூ", "moon": "சந்", "mars": "செ", "mercury": "பு", "jupiter": "கு",
           "venus": "சு", "saturn": "சனி", "rahu": "ரா", "ketu": "கே", "lagna": "ல"},
    "en": {"sun": "Su", "moon": "Mo", "mars": "Ma", "mercury": "Me", "jupiter": "Ju",
           "venus": "Ve", "saturn": "Sa", "rahu": "Ra", "ketu": "Ke", "lagna": "Asc"},
}

NAKSHATRA = {
    "ta": ["அசுவினி", "பரணி", "கார்த்திகை", "ரோகிணி", "மிருகசீரிடம்", "திருவாதிரை",
           "புனர்பூசம்", "பூசம்", "ஆயில்யம்", "மகம்", "பூரம்", "உத்திரம்", "அஸ்தம்",
           "சித்திரை", "சுவாதி", "விசாகம்", "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்",
           "உத்திராடம்", "திருவோணம்", "அவிட்டம்", "சதயம்", "பூரட்டாதி", "உத்திரட்டாதி",
           "ரேவதி"],
    "en": ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha", "Ardra",
           "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
           "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula",
           "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
           "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"],
}

TITHI = {
    "ta": ["பிரதமை", "துவிதியை", "திருதியை", "சதுர்த்தி", "பஞ்சமி", "சஷ்டி", "சப்தமி",
           "அஷ்டமி", "நவமி", "தசமி", "ஏகாதசி", "துவாதசி", "திரயோதசி", "சதுர்த்தசி"],
    "en": ["Prathamai", "Dwitiyai", "Tritiyai", "Chaturthi", "Panchami", "Sashti", "Saptami",
           "Ashtami", "Navami", "Dasami", "Ekadasi", "Dwadasi", "Trayodasi", "Chaturdasi"],
}
FULL_MOON = {"ta": "பௌர்ணமி", "en": "Pournami"}
NEW_MOON = {"ta": "அமாவாசை", "en": "Amavasai"}
PAKSHA = {"ta": ["வளர்பிறை", "தேய்பிறை"], "en": ["Valarpirai", "Theipirai"]}

YOGA = {
    "ta": ["விஷ்கம்பம்", "ப்ரீதி", "ஆயுஷ்மான்", "சௌபாக்கியம்", "சோபனம்", "அதிகண்டம்",
           "சுகர்மம்", "திருதி", "சூலம்", "கண்டம்", "விருத்தி", "துருவம்", "வியாகாதம்",
           "ஹர்ஷணம்", "வஜ்ரம்", "சித்தி", "வியதீபாதம்", "வரியான்", "பரிகம்", "சிவம்",
           "சித்தம்", "சாத்தியம்", "சுபம்", "சுப்பிரம்", "பிராம்மம்", "ஐந்திரம்", "வைதிருதி"],
    "en": ["Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda",
           "Sukarma", "Dhriti", "Shula", "Ganda", "Vriddhi", "Dhruva", "Vyaghata",
           "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan", "Parigha", "Shiva",
           "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"],
}

KARANA_MOVABLE = {
    "ta": ["பவம்", "பாலவம்", "கௌலவம்", "தைதுலம்", "கரசை", "வணிசை", "பத்திரை"],
    "en": ["Bava", "Balava", "Kaulava", "Taitila", "Garaja", "Vanija", "Vishti"],
}
KARANA_FIXED = {
    "ta": {0: "கிம்ஸ்துக்னம்", 57: "சகுனி", 58: "சதுஷ்பாதம்", 59: "நாகவம்"},
    "en": {0: "Kimstughna", 57: "Shakuni", 58: "Chatushpada", 59: "Naga"},
}

WEEKDAY = {  # Python weekday(): Monday = 0
    "ta": ["திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி", "ஞாயிறு"],
    "en": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
}

TAMIL_MONTH = {  # index = sidereal sign of the Sun (Mesha = Chithirai)
    "ta": ["சித்திரை", "வைகாசி", "ஆனி", "ஆடி", "ஆவணி", "புரட்டாசி",
           "ஐப்பசி", "கார்த்திகை", "மார்கழி", "தை", "மாசி", "பங்குனி"],
    "en": ["Chithirai", "Vaikasi", "Aani", "Aadi", "Aavani", "Purattasi",
           "Aippasi", "Karthigai", "Margazhi", "Thai", "Maasi", "Panguni"],
}


def lang_or_default(lang: str) -> str:
    return lang if lang in RASI else "ta"
