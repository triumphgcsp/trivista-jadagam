"""Thirumana porutham: the 10 Tamil marriage-matching checks.

Inputs are the Moon nakshatra (0..26) and Moon rasi (0..11) of the girl and
the boy. Rules follow the common Tamil tradition. Some families and
astrologers use variations; the project astrologer must confirm each rule
before launch.
"""
from __future__ import annotations

DEVA = {0, 4, 6, 7, 12, 14, 16, 21, 26}
MANUSHYA = {1, 3, 5, 10, 11, 19, 20, 24, 25}
RAKSHASA = {2, 8, 9, 13, 15, 17, 18, 22, 23}

YONI = ["horse", "elephant", "goat", "serpent", "serpent", "dog", "cat", "goat", "cat",
        "rat", "rat", "cow", "buffalo", "tiger", "buffalo", "tiger", "deer", "deer", "dog",
        "monkey", "mongoose", "monkey", "lion", "horse", "lion", "cow", "elephant"]
YONI_ENEMY = {frozenset(p) for p in [("horse", "buffalo"), ("elephant", "lion"), ("goat", "monkey"),
                                     ("serpent", "mongoose"), ("dog", "deer"), ("cat", "rat"),
                                     ("cow", "tiger")]}

RAJJU = {}  # nakshatra -> group
for group, stars in {"siro": (4, 13, 22), "kanta": (3, 5, 12, 14, 21, 23),
                     "udara": (2, 6, 11, 15, 20, 24), "kati": (1, 7, 10, 16, 19, 25),
                     "pada": (0, 8, 9, 17, 18, 26)}.items():
    for s in stars:
        RAJJU[s] = group

VEDHAI = {frozenset(p) for p in [(0, 17), (1, 16), (2, 15), (3, 14), (5, 21), (6, 20), (7, 19),
                                 (8, 18), (9, 26), (10, 25), (11, 24), (12, 23),
                                 (4, 13), (13, 22), (4, 22)]}

RASI_LORD = ["mars", "venus", "mercury", "moon", "sun", "mercury",
             "venus", "mars", "jupiter", "saturn", "saturn", "jupiter"]
ENEMIES = {"sun": {"venus", "saturn"}, "moon": set(), "mars": {"mercury"},
           "mercury": {"moon"}, "jupiter": {"mercury", "venus"},
           "venus": {"sun", "moon"}, "saturn": {"sun", "moon", "mars"}}

VASYA = {0: {4, 7}, 1: {3, 6}, 2: {5}, 3: {7, 8}, 4: {6}, 5: {1, 11},
         6: {9, 5}, 7: {3}, 8: {11}, 9: {0, 10}, 10: {0}, 11: {9}}

ORDER = ["dina", "gana", "mahendra", "stree_deergham", "yoni",
         "rasi", "rasi_adhipathi", "vasya", "rajju", "vedhai"]
CRITICAL = {"rajju", "vedhai"}

NAMES = {
    "ta": {"dina": "தினப் பொருத்தம்", "gana": "கணப் பொருத்தம்", "mahendra": "மகேந்திரப் பொருத்தம்",
           "stree_deergham": "ஸ்திரீ தீர்க்கப் பொருத்தம்", "yoni": "யோனிப் பொருத்தம்",
           "rasi": "ராசிப் பொருத்தம்", "rasi_adhipathi": "ராசி அதிபதிப் பொருத்தம்",
           "vasya": "வசியப் பொருத்தம்", "rajju": "ரஜ்ஜுப் பொருத்தம்", "vedhai": "வேதைப் பொருத்தம்"},
    "en": {"dina": "Dina", "gana": "Gana", "mahendra": "Mahendra", "stree_deergham": "Stree Deergham",
           "yoni": "Yoni", "rasi": "Rasi", "rasi_adhipathi": "Rasi Adhipathi", "vasya": "Vasya",
           "rajju": "Rajju", "vedhai": "Vedhai"},
}
RESULT = {"ta": {2: "உத்தமம்", 1: "மத்திமம்", 0: "பொருத்தம் இல்லை"},
          "en": {2: "Good", 1: "Average", 0: "Not matching"}}


def _gana(n: int) -> str:
    return "deva" if n in DEVA else "manushya" if n in MANUSHYA else "rakshasa"


def match(girl_star: int, girl_rasi: int, boy_star: int, boy_rasi: int) -> dict:
    """Return a score per porutham: 2 good, 1 average, 0 not matching."""
    n = (boy_star - girl_star) % 27 + 1          # count girl -> boy, inclusive
    r = (boy_rasi - girl_rasi) % 12 + 1
    s: dict[str, int] = {}

    s["dina"] = 2 if n % 9 in (0, 2, 4, 6, 8) else 0

    g, b = _gana(girl_star), _gana(boy_star)
    if g == b:
        s["gana"] = 2
    elif {g, b} == {"deva", "manushya"}:
        s["gana"] = 1
    else:
        s["gana"] = 0

    s["mahendra"] = 2 if n in (4, 7, 10, 13, 16, 19, 22, 25) else 0
    s["stree_deergham"] = 2 if n >= 13 else 1 if n >= 7 else 0
    s["yoni"] = 0 if frozenset((YONI[girl_star], YONI[boy_star])) in YONI_ENEMY else (
        2 if YONI[girl_star] == YONI[boy_star] else 1)

    if r in (1, 7, 9, 10, 11):
        s["rasi"] = 2
    elif r in (2, 6, 8, 12):
        s["rasi"] = 0
    else:
        s["rasi"] = 1

    lg, lb = RASI_LORD[girl_rasi], RASI_LORD[boy_rasi]
    if lg == lb:
        s["rasi_adhipathi"] = 2
    elif lb in ENEMIES[lg] or lg in ENEMIES[lb]:
        s["rasi_adhipathi"] = 0
    else:
        s["rasi_adhipathi"] = 2

    s["vasya"] = 2 if boy_rasi in VASYA[girl_rasi] or girl_rasi in VASYA[boy_rasi] else 0
    s["rajju"] = 0 if RAJJU[girl_star] == RAJJU[boy_star] else 2
    s["vedhai"] = 0 if frozenset((girl_star, boy_star)) in VEDHAI else 2

    matched = sum(1 for k in ORDER if s[k] > 0)
    critical_ok = all(s[k] > 0 for k in CRITICAL)
    if not critical_ok:
        verdict = "critical_fail"
    elif matched >= 7:
        verdict = "good"
    elif matched >= 5:
        verdict = "average"
    else:
        verdict = "weak"
    return {"scores": s, "matched": matched, "critical_ok": critical_ok, "verdict": verdict,
            "count_girl_to_boy": n}


VERDICT = {
    "ta": {"good": "நல்ல பொருத்தம்", "average": "சராசரி பொருத்தம்", "weak": "குறைந்த பொருத்தம்",
           "critical_fail": "ரஜ்ஜு அல்லது வேதை பொருந்தவில்லை: ஜோதிடரை அணுகவும்"},
    "en": {"good": "Good match", "average": "Average match", "weak": "Weak match",
           "critical_fail": "Rajju or Vedhai does not match: consult an astrologer"},
}
