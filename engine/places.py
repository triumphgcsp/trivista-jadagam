"""Prototype place list. Production loads the GeoNames cities dataset into
PostgreSQL with names in every supported language."""

PLACES = [
    # (english, tamil, lat, lon, tz)
    ("Chennai", "சென்னை", 13.0827, 80.2707, "Asia/Kolkata"),
    ("Madurai", "மதுரை", 9.9252, 78.1198, "Asia/Kolkata"),
    ("Coimbatore", "கோயம்புத்தூர்", 11.0168, 76.9558, "Asia/Kolkata"),
    ("Tiruchirappalli", "திருச்சிராப்பள்ளி", 10.7905, 78.7047, "Asia/Kolkata"),
    ("Salem", "சேலம்", 11.6643, 78.1460, "Asia/Kolkata"),
    ("Tirunelveli", "திருநெல்வேலி", 8.7139, 77.7567, "Asia/Kolkata"),
    ("Thanjavur", "தஞ்சாவூர்", 10.7870, 79.1378, "Asia/Kolkata"),
    ("Kumbakonam", "கும்பகோணம்", 10.9617, 79.3881, "Asia/Kolkata"),
    ("Vellore", "வேலூர்", 12.9165, 79.1325, "Asia/Kolkata"),
    ("Erode", "ஈரோடு", 11.3410, 77.7172, "Asia/Kolkata"),
    ("Tiruppur", "திருப்பூர்", 11.1085, 77.3411, "Asia/Kolkata"),
    ("Thoothukudi", "தூத்துக்குடி", 8.7642, 78.1348, "Asia/Kolkata"),
    ("Nagercoil", "நாகர்கோவில்", 8.1833, 77.4119, "Asia/Kolkata"),
    ("Kanchipuram", "காஞ்சிபுரம்", 12.8342, 79.7036, "Asia/Kolkata"),
    ("Cuddalore", "கடலூர்", 11.7480, 79.7714, "Asia/Kolkata"),
    ("Dindigul", "திண்டுக்கல்", 10.3673, 77.9803, "Asia/Kolkata"),
    ("Karur", "கரூர்", 10.9601, 78.0766, "Asia/Kolkata"),
    ("Namakkal", "நாமக்கல்", 11.2189, 78.1674, "Asia/Kolkata"),
    ("Pudukkottai", "புதுக்கோட்டை", 10.3797, 78.8205, "Asia/Kolkata"),
    ("Ramanathapuram", "ராமநாதபுரம்", 9.3639, 78.8395, "Asia/Kolkata"),
    ("Sivaganga", "சிவகங்கை", 9.8433, 78.4809, "Asia/Kolkata"),
    ("Virudhunagar", "விருதுநகர்", 9.5680, 77.9624, "Asia/Kolkata"),
    ("Villupuram", "விழுப்புரம்", 11.9401, 79.4861, "Asia/Kolkata"),
    ("Tiruvannamalai", "திருவண்ணாமலை", 12.2253, 79.0747, "Asia/Kolkata"),
    ("Nagapattinam", "நாகப்பட்டினம்", 10.7672, 79.8449, "Asia/Kolkata"),
    ("Karaikudi", "காரைக்குடி", 10.0731, 78.7732, "Asia/Kolkata"),
    ("Hosur", "ஓசூர்", 12.7409, 77.8253, "Asia/Kolkata"),
    ("Ooty", "ஊட்டி", 11.4102, 76.6950, "Asia/Kolkata"),
    ("Puducherry", "புதுச்சேரி", 11.9416, 79.8083, "Asia/Kolkata"),
    ("Bengaluru", "பெங்களூரு", 12.9716, 77.5946, "Asia/Kolkata"),
    ("Hyderabad", "ஹைதராபாத்", 17.3850, 78.4867, "Asia/Kolkata"),
    ("Thiruvananthapuram", "திருவனந்தபுரம்", 8.5241, 76.9366, "Asia/Kolkata"),
    ("Mumbai", "மும்பை", 19.0760, 72.8777, "Asia/Kolkata"),
    ("Delhi", "டெல்லி", 28.6139, 77.2090, "Asia/Kolkata"),
    ("Kolkata", "கொல்கத்தா", 22.5726, 88.3639, "Asia/Kolkata"),
    ("Colombo", "கொழும்பு", 6.9271, 79.8612, "Asia/Colombo"),
    ("Jaffna", "யாழ்ப்பாணம்", 9.6615, 80.0255, "Asia/Colombo"),
    ("Singapore", "சிங்கப்பூர்", 1.3521, 103.8198, "Asia/Singapore"),
    ("Kuala Lumpur", "கோலாலம்பூர்", 3.1390, 101.6869, "Asia/Kuala_Lumpur"),
    ("Dubai", "துபாய்", 25.2048, 55.2708, "Asia/Dubai"),
    ("London", "லண்டன்", 51.5074, -0.1278, "Europe/London"),
    ("Toronto", "டொராண்டோ", 43.6532, -79.3832, "America/Toronto"),
]


def search(q: str, limit: int = 10) -> list[dict]:
    q = q.strip().lower()
    out = []
    for en, ta, lat, lon, tz in PLACES:
        if not q or en.lower().startswith(q) or ta.startswith(q) or q in en.lower():
            out.append({"name_en": en, "name_ta": ta, "lat": lat, "lon": lon, "tz": tz})
        if len(out) >= limit:
            break
    return out
