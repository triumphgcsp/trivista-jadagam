"""Birth chart and Vimshottari dasa computation.

Uses the Swiss Ephemeris (AGPL) with Lahiri ayanamsa. When the .se1 data files
are absent, Swiss Ephemeris falls back to its built-in Moshier model, which is
accurate to well under one arc-second for planets in historical dates.
"""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import swisseph as swe



def _lahiri() -> None:
    """Swiss Ephemeris keeps settings per thread, and web servers run requests
    on worker threads, so the ayanamsa is set before every calculation."""
    swe.set_sid_mode(swe.SIDM_LAHIRI)

NAK_SPAN = 360 / 27          # 13°20'
PADA_SPAN = NAK_SPAN / 4     # 3°20'
NAVAMSA_SPAN = 30 / 9        # 3°20'
DASA_YEAR_DAYS = 365.25

SWE_IDS = {
    "sun": swe.SUN, "moon": swe.MOON, "mars": swe.MARS, "mercury": swe.MERCURY,
    "jupiter": swe.JUPITER, "venus": swe.VENUS, "saturn": swe.SATURN, "rahu": swe.MEAN_NODE,
}

# Vimshottari order starting from Ashwini's lord, with years.
DASA_ORDER = ["ketu", "venus", "sun", "moon", "mars", "rahu", "jupiter", "saturn", "mercury"]
DASA_YEARS = {"ketu": 7, "venus": 20, "sun": 6, "moon": 10, "mars": 7,
              "rahu": 18, "jupiter": 16, "saturn": 19, "mercury": 17}

FLAGS = swe.FLG_SWIEPH | swe.FLG_SIDEREAL | swe.FLG_SPEED


def to_utc(local: datetime, tz_name: str) -> datetime:
    """Attach the IANA zone (historical offsets included) and convert to UTC."""
    if local.tzinfo is None:
        local = local.replace(tzinfo=ZoneInfo(tz_name))
    return local.astimezone(timezone.utc)


def julian_day(utc: datetime) -> float:
    h = utc.hour + utc.minute / 60 + utc.second / 3600 + utc.microsecond / 3.6e9
    return swe.julday(utc.year, utc.month, utc.day, h, swe.GREG_CAL)


def jd_to_utc(jd: float) -> datetime:
    y, m, d, h = swe.revjul(jd, swe.GREG_CAL)
    return datetime(y, m, d, tzinfo=timezone.utc) + timedelta(hours=h)


def sidereal_longitude(jd: float, planet: str) -> tuple[float, float]:
    if planet == "ketu":
        lon, speed = sidereal_longitude(jd, "rahu")
        return (lon + 180) % 360, speed
    _lahiri()
    pos, _ = swe.calc_ut(jd, SWE_IDS[planet], FLAGS)
    return pos[0] % 360, pos[3]


def ayanamsa(jd: float) -> float:
    _lahiri()
    return swe.get_ayanamsa_ut(jd)


def nakshatra_of(lon: float) -> tuple[int, int]:
    """Return (nakshatra index 0..26, padam 1..4)."""
    idx = int(lon // NAK_SPAN)
    pada = int((lon % NAK_SPAN) // PADA_SPAN) + 1
    return idx, pada


def navamsa_sign(lon: float) -> int:
    """Navamsa sign index: 108 navamsas run Mesha, Rishabha... continuously.

    Equivalent to the classical rule (fire signs start from Mesha, earth from
    Makara, air from Thula, water from Kataka).
    """
    return int(lon // NAVAMSA_SPAN) % 12


@dataclass
class Body:
    key: str
    longitude: float
    speed: float

    @property
    def rasi(self) -> int:
        return int(self.longitude // 30)

    @property
    def degree_in_sign(self) -> float:
        return self.longitude % 30

    @property
    def retrograde(self) -> bool:
        # Rahu and Ketu always move backward; mark only true planets.
        return self.speed < 0 and self.key not in ("rahu", "ketu")


def compute_bodies(jd: float, lat: float, lon: float) -> list[Body]:
    bodies = [Body(p, *sidereal_longitude(jd, p)) for p in
              ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"]]
    _lahiri()
    _cusps, ascmc = swe.houses_ex(jd, lat, lon, b"P", swe.FLG_SIDEREAL)
    bodies.insert(0, Body("lagna", ascmc[0] % 360, 0.0))
    return bodies


def vimshottari(moon_lon: float, birth_utc: datetime, levels: int = 2) -> list[dict]:
    """Full 120-year Vimshottari dasa list with bhuktis.

    The first dasa began before birth; its start is back-dated by the elapsed
    part of the Moon's nakshatra.
    """
    nak = int(moon_lon // NAK_SPAN)
    elapsed_frac = (moon_lon % NAK_SPAN) / NAK_SPAN
    first = nak % 9
    first_lord = DASA_ORDER[first]
    start = birth_utc - timedelta(days=elapsed_frac * DASA_YEARS[first_lord] * DASA_YEAR_DAYS)

    dasas = []
    for i in range(9):
        lord = DASA_ORDER[(first + i) % 9]
        years = DASA_YEARS[lord]
        end = start + timedelta(days=years * DASA_YEAR_DAYS)
        dasa = {"lord": lord, "years": years, "start": start, "end": end, "bhuktis": []}
        if levels >= 2:
            b_start = start
            for j in range(9):
                b_lord = DASA_ORDER[(DASA_ORDER.index(lord) + j) % 9]
                b_days = years * DASA_YEARS[b_lord] / 120 * DASA_YEAR_DAYS
                b_end = b_start + timedelta(days=b_days)
                dasa["bhuktis"].append({"lord": b_lord, "start": b_start, "end": b_end})
                b_start = b_end
        dasas.append(dasa)
        start = end
    return dasas


def birth_balance(moon_lon: float) -> dict:
    """Dasa balance at birth in years, months, days (dasa years of 365.25 days)."""
    nak = int(moon_lon // NAK_SPAN)
    lord = DASA_ORDER[nak % 9]
    remaining_years = (1 - (moon_lon % NAK_SPAN) / NAK_SPAN) * DASA_YEARS[lord]
    y = int(remaining_years)
    months_f = (remaining_years - y) * 12
    m = int(months_f)
    d = int(round((months_f - m) * 30.4375))
    if d >= 30:
        m, d = m + 1, 0
    if m >= 12:
        y, m = y + 1, 0
    return {"lord": lord, "years": y, "months": m, "days": d}


def compute_chart(local: datetime, tz_name: str, lat: float, lon: float) -> dict:
    utc = to_utc(local, tz_name)
    jd = julian_day(utc)
    bodies = compute_bodies(jd, lat, lon)
    by_key = {b.key: b for b in bodies}
    moon = by_key["moon"]
    nak, pada = nakshatra_of(moon.longitude)
    return {
        "utc": utc,
        "utc_offset_hours": (local.replace(tzinfo=ZoneInfo(tz_name)).utcoffset().total_seconds() / 3600
                             if local.tzinfo is None else local.utcoffset().total_seconds() / 3600),
        "julian_day": jd,
        "ayanamsa": ayanamsa(jd),
        "bodies": bodies,
        "lagna_rasi": by_key["lagna"].rasi,
        "moon_rasi": moon.rasi,
        "nakshatra": nak,
        "padam": pada,
        "balance": birth_balance(moon.longitude),
        "dasas": vimshottari(moon.longitude, utc),
    }
