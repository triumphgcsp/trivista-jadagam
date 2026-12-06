"""Name and birth numerology using the Chaldean system, which is the one most
used for name numerology in Tamil Nadu. Names are read from their English
spelling. Friendship rules are a prototype set for the astrologer to confirm.
"""
from __future__ import annotations

from datetime import date

CHALDEAN = {
    **dict.fromkeys("AIJQY", 1), **dict.fromkeys("BKR", 2), **dict.fromkeys("CGLS", 3),
    **dict.fromkeys("DMT", 4), **dict.fromkeys("EHNX", 5), **dict.fromkeys("UVW", 6),
    **dict.fromkeys("OZ", 7), **dict.fromkeys("FP", 8),
}
PLANET_OF = {1: "sun", 2: "moon", 3: "jupiter", 4: "rahu", 5: "mercury",
             6: "venus", 7: "ketu", 8: "saturn", 9: "mars"}

# Numbers that sit well with each birth number (prototype table).
FRIENDLY = {1: {1, 2, 3, 4, 5, 9}, 2: {1, 2, 3, 5}, 3: {1, 2, 3, 5, 6, 9},
            4: {1, 4, 5, 6, 8}, 5: {1, 3, 4, 5, 6}, 6: {3, 4, 5, 6, 8, 9},
            7: {1, 2, 5, 6}, 8: {4, 5, 6, 8}, 9: {1, 3, 6, 9}}


def reduce(n: int) -> int:
    while n > 9:
        n = sum(int(c) for c in str(n))
    return n


def letters_for(n: int) -> list[str]:
    return sorted(k for k, v in CHALDEAN.items() if v == n)


def analyse(name: str, birth: date) -> dict:
    clean = "".join(c for c in name.upper() if c.isalpha() and c.isascii())
    if not clean:
        raise ValueError("Name must contain English letters")
    breakdown = [{"letter": c, "value": CHALDEAN[c]} for c in clean]
    compound = sum(d["value"] for d in breakdown)
    name_no = reduce(compound)
    birth_no = reduce(birth.day)
    destiny_no = reduce(sum(int(c) for c in birth.strftime("%d%m%Y")))
    friendly = FRIENDLY[birth_no]
    if name_no in friendly and name_no in FRIENDLY[destiny_no]:
        fit = "good"
    elif name_no in friendly or name_no in FRIENDLY[destiny_no]:
        fit = "average"
    else:
        fit = "change"
    return {
        "name_letters": clean, "breakdown": breakdown, "compound": compound,
        "name_number": name_no, "birth_number": birth_no, "destiny_number": destiny_no,
        "planets": {"name": PLANET_OF[name_no], "birth": PLANET_OF[birth_no],
                    "destiny": PLANET_OF[destiny_no]},
        "fit": fit,
        "suggested_name_numbers": sorted(friendly & FRIENDLY[destiny_no]),
        "lucky_letters": {n: letters_for(n) for n in sorted(friendly & FRIENDLY[destiny_no]) if letters_for(n)},
    }


FIT = {
    "ta": {"good": "பெயர் எண் பிறவி எண்ணுக்கும் விதி எண்ணுக்கும் இணக்கமாக உள்ளது",
           "average": "பெயர் எண் ஓரளவு இணக்கமாக உள்ளது",
           "change": "பெயர் எண் இணக்கமாக இல்லை; எழுத்துக்களை மாற்றிப் பார்க்கலாம்"},
    "en": {"good": "The name number suits both the birth and destiny numbers",
           "average": "The name number partly suits the birth and destiny numbers",
           "change": "The name number does not suit; a spelling change can be tried"},
}
