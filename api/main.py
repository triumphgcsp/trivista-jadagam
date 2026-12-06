"""TRIVISTA Jadagam API (Phase 1 prototype).

Run:  uvicorn api.main:app --reload
"""
from __future__ import annotations

import asyncio
import calendar
import os
import time as _time
from collections import defaultdict, deque
import datetime as dt
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

from urllib.parse import quote

from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.concurrency import run_in_threadpool
from fastapi.responses import Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from engine import astro, numerology, panchang, places, porutham
from engine.names import (FULL_MOON, KARANA_FIXED, KARANA_MOVABLE, NAKSHATRA, NEW_MOON,
                          PAKSHA, PLANET, PLANET_SHORT, RASI, TAMIL_MONTH, TITHI, WEEKDAY,
                          YOGA, lang_or_default)
from engine.bhukti_text import bhukti_text
from engine.detail_text import details
from engine import dosham as dosham_mod
from engine.predictions import DASA_TEXT, DISCLAIMER, FESTIVAL

from . import report

app = FastAPI(title="TRIVISTA Jadagam API", version="0.2.0",
              docs_url=None if os.environ.get("PRODUCTION") else "/docs", redoc_url=None)

SOURCE_URL = os.environ.get("SOURCE_URL", "https://github.com/triumphgcsp/trivista-jadagam")
PDF_PER_MINUTE = int(os.environ.get("PDF_PER_MINUTE", "6"))
PDF_CONCURRENCY = asyncio.Semaphore(int(os.environ.get("PDF_CONCURRENCY", "2")))
FORECAST_YEARS = 30
_pdf_hits: dict[str, deque] = defaultdict(deque)


def _client_ip(request: Request) -> str:
    fwd = request.headers.get("x-forwarded-for")
    return fwd.split(",")[0].strip() if fwd else (request.client.host if request.client else "?")


def _rate_limit(ip: str) -> None:
    now = _time.monotonic()
    q = _pdf_hits[ip]
    while q and now - q[0] > 60:
        q.popleft()
    if len(q) >= PDF_PER_MINUTE:
        raise HTTPException(429, "Too many PDF downloads. Please wait a minute.")
    q.append(now)


@app.get("/healthz")
def healthz():
    return {"ok": True}


@app.get("/api/config")
def config():
    return {"source_url": SOURCE_URL}


class BirthInput(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    date: date
    time: str = Field(pattern=r"^\d{1,2}:\d{2}$")
    lat: float = Field(ge=-66, le=66)
    lon: float = Field(ge=-180, le=180)
    tz: str
    place: str = ""
    lang: str = "ta"


def dms(deg: float) -> str:
    d = int(deg)
    m = int((deg - d) * 60)
    s = int(round(((deg - d) * 60 - m) * 60))
    if s == 60:
        m, s = m + 1, 0
    return f"{d}°{m:02d}′{s:02d}″"


def tithi_name(i: int, lang: str) -> str:
    if i == 14:
        return FULL_MOON[lang]
    if i == 29:
        return NEW_MOON[lang]
    return TITHI[lang][i % 15]


def karana_name(i: int, lang: str) -> str:
    if i in KARANA_FIXED[lang]:
        return KARANA_FIXED[lang][i]
    return KARANA_MOVABLE[lang][(i - 1) % 7]


def hm(dt: datetime) -> str:
    return dt.strftime("%I:%M %p").lstrip("0")


@app.post("/api/chart")
def chart(inp: BirthInput):
    return build_chart(inp)


@app.post("/api/chart/pdf")
async def chart_pdf(inp: BirthInput, request: Request):
    _rate_limit(_client_ip(request))
    data = await run_in_threadpool(build_chart, inp)
    async with PDF_CONCURRENCY:
        try:
            pdf = await run_in_threadpool(report.html_to_pdf, report.build_html(data, lang_or_default(inp.lang)))
        except Exception:
            raise HTTPException(503, "PDF service is not available right now")
    fname = f"jadagam-{inp.name}.pdf"
    return Response(pdf, media_type="application/pdf", headers={
        "Content-Disposition": f"attachment; filename=\"jadagam.pdf\"; filename*=UTF-8''{quote(fname)}"})


def _local(inp: BirthInput) -> datetime:
    try:
        ZoneInfo(inp.tz)
    except Exception:
        raise HTTPException(400, "Unknown time zone")
    h, m = map(int, inp.time.split(":"))
    if not (0 <= h < 24 and 0 <= m < 60):
        raise HTTPException(400, "Invalid time")
    return datetime(inp.date.year, inp.date.month, inp.date.day, h, m)


def build_chart(inp: BirthInput) -> dict:
    lang = lang_or_default(inp.lang)
    local = _local(inp)
    tz = ZoneInfo(inp.tz)
    c = astro.compute_chart(local, inp.tz, inp.lat, inp.lon)

    rasi_boxes = {i: [] for i in range(12)}
    nav_boxes = {i: [] for i in range(12)}
    planets = []
    for b in c["bodies"]:
        nav = astro.navamsa_sign(b.longitude)
        nak, pada = astro.nakshatra_of(b.longitude)
        label = PLANET_SHORT[lang][b.key] + (report.RETRO.get(lang, " (R)").strip() if b.retrograde else "")
        rasi_boxes[b.rasi].append(label)
        nav_boxes[nav].append(PLANET_SHORT[lang][b.key])
        planets.append({
            "key": b.key, "name": PLANET[lang][b.key], "rasi": RASI[lang][b.rasi],
            "degree": dms(b.degree_in_sign), "nakshatra": NAKSHATRA[lang][nak], "padam": pada,
            "navamsa": RASI[lang][nav], "retrograde": b.retrograde,
        })

    now = datetime.now(tz)
    horizon = now.replace(year=now.year + FORECAST_YEARS) if not (now.month == 2 and now.day == 29) \
        else now.replace(year=now.year + FORECAST_YEARS, day=28)
    dasas, forecast = [], []
    for d in c["dasas"]:
        bhuktis = []
        for bk in d["bhuktis"]:
            s, e = bk["start"].astimezone(tz), bk["end"].astimezone(tz)
            item = {
                "lord": PLANET[lang][bk["lord"]], "start": s.date().isoformat(), "end": e.date().isoformat(),
                "current": s <= now < e,
                "text": bhukti_text(lang, PLANET[lang][d["lord"]], PLANET[lang][bk["lord"]], bk["lord"]),
            }
            bhuktis.append(item)
            if e > now and s < horizon:
                forecast.append({**item, "dasa": PLANET[lang][d["lord"]], "details": details(lang, bk["lord"])})
        s, e = d["start"].astimezone(tz), d["end"].astimezone(tz)
        dasas.append({
            "lord": PLANET[lang][d["lord"]], "years": d["years"], "start": s.date().isoformat(),
            "end": e.date().isoformat(), "current": s <= now < e,
            "before_birth": s < c["utc"].astimezone(tz),
            "text": DASA_TEXT[lang][d["lord"]], "details": details(lang, d["lord"]), "bhuktis": bhuktis,
        })
    forecast_from, forecast_to = now.date().isoformat(), horizon.date().isoformat()

    bal = c["balance"]
    return {
        "name": inp.name,
        "birth": {"date": inp.date.isoformat(), "time": inp.time, "place": inp.place,
                  "lat": inp.lat, "lon": inp.lon, "tz": inp.tz,
                  "utc_offset": c["utc_offset_hours"], "weekday": WEEKDAY[lang][inp.date.weekday()]},
        "settings": {"ayanamsa": "Lahiri", "ayanamsa_value": dms(c["ayanamsa"]),
                     "dasa_year_days": astro.DASA_YEAR_DAYS},
        "summary": {"lagnam": RASI[lang][c["lagna_rasi"]], "rasi": RASI[lang][c["moon_rasi"]],
                    "nakshatra": NAKSHATRA[lang][c["nakshatra"]], "padam": c["padam"]},
        "balance": {"lord": PLANET[lang][bal["lord"]], "years": bal["years"],
                    "months": bal["months"], "days": bal["days"]},
        "rasi_chart": {str(k): v for k, v in rasi_boxes.items()},
        "navamsa_chart": {str(k): v for k, v in nav_boxes.items()},
        "rasi_names": RASI[lang],
        "planets": planets,
        "dasas": dasas,
        "forecast": {"years": FORECAST_YEARS, "from": forecast_from, "to": forecast_to, "periods": forecast},
        "dosham": dosham_mod.check({b.key: b.rasi for b in c["bodies"]}, lang, PLANET[lang], RASI[lang]),
        "disclaimer": DISCLAIMER[lang],
    }


def _panchang_json(p: dict, lang: str) -> dict:
    t = p["tithi"]
    out = {
        "date": p["date"].isoformat(),
        "weekday": WEEKDAY[lang][p["weekday"]],
        "sunrise": hm(p["sunrise"]), "sunset": hm(p["sunset"]),
        "paksha": PAKSHA[lang][0 if t < 15 else 1],
        "tithi": tithi_name(t, lang), "tithi_end": p["tithi_end"].strftime("%d %b %I:%M %p"),
        "nakshatra": NAKSHATRA[lang][p["nakshatra"]],
        "nakshatra_end": p["nakshatra_end"].strftime("%d %b %I:%M %p"),
        "yoga": YOGA[lang][p["yoga"]], "karana": karana_name(p["karana"], lang),
        "rahu_kalam": f'{hm(p["rahu_kalam"]["start"])} – {hm(p["rahu_kalam"]["end"])}',
        "yamagandam": f'{hm(p["yamagandam"]["start"])} – {hm(p["yamagandam"]["end"])}',
        "kuligai": f'{hm(p["kuligai"]["start"])} – {hm(p["kuligai"]["end"])}',
        "festivals": [FESTIVAL[lang][k] for k in panchang.festivals_for(p)],
    }
    if "tamil_month" in p:
        out["tamil_month"] = TAMIL_MONTH[lang][p["tamil_month"]]
        out["tamil_day"] = p["tamil_day"]
    return out


@app.get("/api/panchang")
def panchang_day(d: date = Query(None, alias="date"), lat: float = 13.0827, lon: float = 80.2707,
                 tz: str = "Asia/Kolkata", lang: str = "ta"):
    lang = lang_or_default(lang)
    d = d or datetime.now(ZoneInfo(tz)).date()
    return _panchang_json(panchang.daily(d, tz, lat, lon), lang)


@app.get("/api/month")
def panchang_month(year: int, month: int, lat: float = 13.0827, lon: float = 80.2707,
                   tz: str = "Asia/Kolkata", lang: str = "ta"):
    lang = lang_or_default(lang)
    if not (1 <= month <= 12 and 1900 <= year <= 2100):
        raise HTTPException(400, "Out of range")
    first = date(year, month, 1)
    zone = ZoneInfo(tz)
    t_month, t_day = panchang.tamil_month_day(first, zone, lat, lon)
    days = []
    for i in range(calendar.monthrange(year, month)[1]):
        d = first + timedelta(days=i)
        p = panchang.daily(d, tz, lat, lon, with_tamil_date=False)
        if i > 0:
            _, sunset, _ = panchang.sun_times(d, zone, lat, lon)
            sign = int(astro.sidereal_longitude(sunset, "sun")[0] // 30)
            if sign != t_month:
                t_month, t_day = sign, 1
            else:
                t_day += 1
        p["tamil_month"], p["tamil_day"] = t_month, t_day
        days.append(_panchang_json(p, lang))
    return {"year": year, "month": month, "first_weekday": first.weekday(), "days": days}


class Person(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    nakshatra: int | None = Field(None, ge=0, le=26)
    rasi: int | None = Field(None, ge=0, le=11)
    date: dt.date | None = None
    time: str | None = Field(None, pattern=r"^\d{1,2}:\d{2}$")
    lat: float | None = None
    lon: float | None = None
    tz: str = "Asia/Kolkata"


class MatchInput(BaseModel):
    girl: Person
    boy: Person
    lang: str = "ta"


def _star_rasi(p: Person) -> tuple[int, int]:
    if p.nakshatra is not None and p.rasi is not None:
        nak_rasis = {int(p.nakshatra * 4 / 9), int((p.nakshatra * 4 + 3) / 9)}
        if p.rasi not in nak_rasis:
            raise HTTPException(400, f"{p.name}: this rasi does not contain this nakshatra")
        return p.nakshatra, p.rasi
    if None in (p.date, p.time, p.lat, p.lon):
        raise HTTPException(400, f"{p.name}: give birth details or nakshatra and rasi")
    local = _local(BirthInput(name=p.name, date=p.date, time=p.time, lat=p.lat, lon=p.lon, tz=p.tz))
    c = astro.compute_chart(local, p.tz, p.lat, p.lon)
    return c["nakshatra"], c["moon_rasi"]


@app.post("/api/porutham")
def porutham_match(inp: MatchInput):
    lang = lang_or_default(inp.lang)
    gs, gr = _star_rasi(inp.girl)
    bs, br = _star_rasi(inp.boy)
    m = porutham.match(gs, gr, bs, br)
    return {
        "girl": {"name": inp.girl.name, "nakshatra": NAKSHATRA[lang][gs], "rasi": RASI[lang][gr]},
        "boy": {"name": inp.boy.name, "nakshatra": NAKSHATRA[lang][bs], "rasi": RASI[lang][br]},
        "items": [{"key": k, "name": porutham.NAMES[lang][k], "score": m["scores"][k],
                   "result": porutham.RESULT[lang][m["scores"][k]], "critical": k in porutham.CRITICAL}
                  for k in porutham.ORDER],
        "matched": m["matched"], "total": 10, "verdict": porutham.VERDICT[lang][m["verdict"]],
        "verdict_key": m["verdict"], "disclaimer": DISCLAIMER[lang],
    }


@app.get("/api/numerology")
def numerology_check(name: str = Query(min_length=1, max_length=100), birth: date = Query(...),
                     lang: str = "ta"):
    lang = lang_or_default(lang)
    try:
        r = numerology.analyse(name, birth)
    except ValueError as e:
        raise HTTPException(400, str(e))
    r["planet_names"] = {k: PLANET[lang][v] for k, v in r["planets"].items()}
    r["fit_text"] = numerology.FIT[lang][r["fit"]]
    return r


@app.get("/api/lists")
def lists(lang: str = "ta"):
    lang = lang_or_default(lang)
    return {"nakshatra": NAKSHATRA[lang], "rasi": RASI[lang]}


@app.get("/api/places")
def place_search(q: str = "", limit: int = Query(10, ge=1, le=50)):
    return places.search(q, limit)


WEB = Path(__file__).resolve().parent.parent / "web"
app.mount("/", StaticFiles(directory=WEB, html=True), name="web")
