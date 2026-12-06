"""Daily Tamil panchangam for a place: sunrise-based day, tithi, nakshatra,
yogam, karanam, Rahu Kalam, Yamagandam, Kuligai and the Tamil solar date."""
from __future__ import annotations

from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import swisseph as swe

from .astro import NAK_SPAN, jd_to_utc, julian_day, sidereal_longitude

# 1-based eighth of daylight, by Python weekday (Mon=0 .. Sun=6).
RAHU_PART = [2, 7, 5, 6, 4, 3, 8]
YAMA_PART = [4, 3, 2, 1, 7, 6, 5]
KULIGAI_PART = [6, 5, 4, 3, 2, 1, 7]


def _rise_set(jd_start: float, lat: float, lon: float, rise: bool) -> float:
    flag = swe.CALC_RISE if rise else swe.CALC_SET
    res, tret = swe.rise_trans(jd_start, swe.SUN, flag, (lon, lat, 0.0))
    if res != 0:
        raise ValueError("Sun does not rise or set at this place on this date")
    return tret[0]


def local_midnight_jd(d: date, tz: ZoneInfo) -> float:
    return julian_day(datetime(d.year, d.month, d.day, tzinfo=tz).astimezone(timezone.utc))


def sun_times(d: date, tz: ZoneInfo, lat: float, lon: float) -> tuple[float, float, float]:
    """Sunrise, sunset and next sunrise (JD UT) for the local civil date d."""
    jd0 = local_midnight_jd(d, tz)
    sunrise = _rise_set(jd0, lat, lon, True)
    sunset = _rise_set(sunrise, lat, lon, False)
    next_sunrise = _rise_set(sunset, lat, lon, True)
    return sunrise, sunset, next_sunrise


def _elong(jd: float) -> float:
    return (sidereal_longitude(jd, "moon")[0] - sidereal_longitude(jd, "sun")[0]) % 360


def _yoga_lon(jd: float) -> float:
    return (sidereal_longitude(jd, "moon")[0] + sidereal_longitude(jd, "sun")[0]) % 360


def _moon(jd: float) -> float:
    return sidereal_longitude(jd, "moon")[0]


def _end_time(fn, jd: float, span: float, max_days: float = 1.5) -> float:
    """JD when fn() next crosses a multiple of span after jd (bisection)."""
    start_idx = int(fn(jd) // span)
    target = (start_idx + 1) * span % 360

    def passed(t: float) -> bool:
        return (fn(t) - target) % 360 < 180

    lo, hi = jd, jd + 0.05
    while not passed(hi) and hi - jd < max_days:
        lo, hi = hi, hi + 0.05
    for _ in range(40):
        mid = (lo + hi) / 2
        if passed(mid):
            hi = mid
        else:
            lo = mid
    return hi


def tamil_month_day(d: date, tz: ZoneInfo, lat: float, lon: float) -> tuple[int, int]:
    """Tamil solar month (0 = Chithirai) and day.

    Rule used: a month starts on the civil day whose sunset finds the Sun
    already in the new sidereal sign (sankranti before sunset). Confirm this
    convention with the project astrologer.
    """
    def sign_at_sunset(day: date) -> int:
        _, sunset, _ = sun_times(day, tz, lat, lon)
        return int(sidereal_longitude(sunset, "sun")[0] // 30)

    sign = sign_at_sunset(d)
    n = 1
    probe = d - timedelta(days=1)
    while sign_at_sunset(probe) == sign and n < 33:
        n += 1
        probe -= timedelta(days=1)
    return sign, n


def _fmt(jd: float, tz: ZoneInfo) -> datetime:
    return jd_to_utc(jd).astimezone(tz)


def daily(d: date, tz_name: str, lat: float, lon: float, with_tamil_date: bool = True) -> dict:
    tz = ZoneInfo(tz_name)
    sunrise, sunset, next_sunrise = sun_times(d, tz, lat, lon)
    part = (sunset - sunrise) / 8
    wd = d.weekday()

    def window(n: int) -> dict:
        s = sunrise + (n - 1) * part
        return {"start": _fmt(s, tz), "end": _fmt(s + part, tz)}

    elong = _elong(sunrise)
    tithi_idx = int(elong // 12)            # 0..29
    karana_idx = int(elong // 6)            # 0..59
    nak_idx = int(_moon(sunrise) // NAK_SPAN)
    yoga_idx = int(_yoga_lon(sunrise) // NAK_SPAN)

    out = {
        "date": d,
        "weekday": wd,
        "sunrise": _fmt(sunrise, tz),
        "sunset": _fmt(sunset, tz),
        "tithi": tithi_idx,
        "tithi_end": _fmt(_end_time(_elong, sunrise, 12), tz),
        "nakshatra": nak_idx,
        "nakshatra_end": _fmt(_end_time(_moon, sunrise, NAK_SPAN), tz),
        "yoga": yoga_idx,
        "yoga_end": _fmt(_end_time(_yoga_lon, sunrise, NAK_SPAN), tz),
        "karana": karana_idx,
        "rahu_kalam": window(RAHU_PART[wd]),
        "yamagandam": window(YAMA_PART[wd]),
        "kuligai": window(KULIGAI_PART[wd]),
        "next_sunrise": _fmt(next_sunrise, tz),
    }
    if with_tamil_date:
        out["tamil_month"], out["tamil_day"] = tamil_month_day(d, tz, lat, lon)
    return out


def festivals_for(p: dict) -> list[str]:
    """Rule-based festival keys for a panchangam day (prototype set)."""
    keys = []
    t, m, day = p["tithi"], p.get("tamil_month"), p.get("tamil_day")
    if t == 14:
        keys.append("pournami")
    if t == 29:
        keys.append("amavasai")
    if t in (10, 25):
        keys.append("ekadasi")
    if t == 5:
        keys.append("sashti")
    if m == 0 and day == 1:
        keys.append("tamil_new_year")
    if m == 9 and day == 1:
        keys.append("thai_pongal")
    if m == 3 and day == 18:
        keys.append("aadi_perukku")
    if m == 7 and p["nakshatra"] == 2:
        keys.append("karthigai_deepam")
    return keys
