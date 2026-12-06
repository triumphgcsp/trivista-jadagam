from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import pytest
from fastapi.testclient import TestClient

from api.main import app
from engine import astro, panchang

CHENNAI = (13.0827, 80.2707)
IST = ZoneInfo("Asia/Kolkata")
client = TestClient(app)


def test_lahiri_ayanamsa_at_j2000():
    jd = astro.julian_day(datetime(2000, 1, 1, 12, tzinfo=timezone.utc))
    assert astro.ayanamsa(jd) == pytest.approx(23.853, abs=0.01)


def test_same_result_on_worker_threads():
    args = (datetime(1990, 8, 15, 6, 30), "Asia/Kolkata", *CHENNAI)
    main = astro.compute_chart(*args)["bodies"][2].longitude
    with ThreadPoolExecutor(2) as ex:
        other = ex.submit(lambda: astro.compute_chart(*args)["bodies"][2].longitude).result()
    assert other == pytest.approx(main, abs=1e-9)


def test_war_time_and_pre_1906_offsets():
    assert astro.to_utc(datetime(1943, 1, 1, 12), "Asia/Kolkata").hour == 5  # +6:30
    assert astro.to_utc(datetime(1950, 1, 1, 12), "Asia/Kolkata").minute == 30  # +5:30
    off = datetime(1900, 1, 1, 12, tzinfo=IST).utcoffset()
    assert off == timedelta(hours=5, minutes=21, seconds=10)  # Madras time


def test_navamsa_matches_classical_rule():
    start = {0: 0, 1: 9, 2: 6, 3: 3}  # fire->Mesha, earth->Makara, air->Thula, water->Kataka
    for sign in range(12):
        for part in range(9):
            lon = sign * 30 + part * astro.NAVAMSA_SPAN + 0.5
            assert astro.navamsa_sign(lon) == (start[sign % 4] + part) % 12


def test_dasa_covers_120_years_and_bhuktis_fill_each_dasa():
    c = astro.compute_chart(datetime(1990, 8, 15, 6, 30), "Asia/Kolkata", *CHENNAI)
    d = c["dasas"]
    total = (d[-1]["end"] - d[0]["start"]).days / astro.DASA_YEAR_DAYS
    assert total == pytest.approx(120, abs=1e-6)
    assert d[0]["start"] <= c["utc"] < d[0]["end"]
    for dasa in d:
        assert dasa["bhuktis"][0]["lord"] == dasa["lord"]
        assert dasa["bhuktis"][0]["start"] == dasa["start"]
        assert abs((dasa["bhuktis"][-1]["end"] - dasa["end"]).total_seconds()) < 1


def test_dasa_starts_from_moon_nakshatra_lord():
    # Moon at 0° Ashwini -> full 7 years of Ketu; at 0° Bharani -> full 20 years of Venus
    assert astro.birth_balance(0.0) == {"lord": "ketu", "years": 7, "months": 0, "days": 0}
    assert astro.birth_balance(astro.NAK_SPAN)["lord"] == "venus"
    assert astro.birth_balance(astro.NAK_SPAN)["years"] == 20


@pytest.mark.parametrize("d,month,day", [
    (date(2025, 1, 14), 9, 1),   # Thai Pongal 2025
    (date(2025, 4, 14), 0, 1),   # Tamil New Year 2025
    (date(2025, 1, 13), 8, 29),  # last day of Margazhi
])
def test_tamil_month_starts(d, month, day):
    assert panchang.tamil_month_day(d, IST, *CHENNAI) == (month, day)


def test_rahu_kalam_sunday_is_last_eighth_of_daylight():
    p = panchang.daily(date(2026, 12, 6), "Asia/Kolkata", *CHENNAI, with_tamil_date=False)
    assert p["weekday"] == 6
    assert abs((p["rahu_kalam"]["end"] - p["sunset"]).total_seconds()) < 1


def test_chart_api_tamil_default():
    r = client.post("/api/chart", json={"name": "சோதனை", "date": "1990-08-15", "time": "06:30",
                                        "lat": 13.0827, "lon": 80.2707, "tz": "Asia/Kolkata"})
    assert r.status_code == 200
    body = r.json()
    assert body["summary"]["nakshatra"] == "ரோகிணி"
    assert sum(len(v) for v in body["rasi_chart"].values()) == 10   # 9 planets + lagnam
    assert len(body["dasas"]) == 9 and all(len(d["bhuktis"]) == 9 for d in body["dasas"])


def test_month_api_matches_daily():
    days = client.get("/api/month?year=2027&month=1").json()["days"]
    for d in (date(2027, 1, 1), date(2027, 1, 14), date(2027, 1, 15)):
        m, n = panchang.tamil_month_day(d, IST, *CHENNAI)
        assert days[d.day - 1]["tamil_day"] == n


def test_bad_input_rejected():
    r = client.post("/api/chart", json={"name": "x", "date": "1990-08-15", "time": "25:00",
                                        "lat": 13, "lon": 80, "tz": "Asia/Kolkata"})
    assert r.status_code == 400


# ---------- Porutham ----------
from engine import numerology, porutham  # noqa: E402


def test_same_star_fails_rajju():
    m = porutham.match(3, 1, 3, 1)
    assert m["scores"]["rajju"] == 0 and m["verdict"] == "critical_fail"


def test_vedhai_pair_fails():
    assert porutham.match(0, 0, 17, 7)["scores"]["vedhai"] == 0


def test_every_star_has_rajju_and_yoni():
    assert len(porutham.RAJJU) == 27 and len(porutham.YONI) == 27
    assert porutham.DEVA | porutham.MANUSHYA | porutham.RAKSHASA == set(range(27))


def test_porutham_api_with_stars_and_with_birth_details():
    r = client.post("/api/porutham", json={
        "girl": {"name": "A", "nakshatra": 3, "rasi": 1},
        "boy": {"name": "B", "date": "1990-08-15", "time": "06:30", "lat": 13.08, "lon": 80.27}})
    assert r.status_code == 200
    assert len(r.json()["items"]) == 10


def test_porutham_rejects_star_outside_rasi():
    r = client.post("/api/porutham", json={
        "girl": {"name": "A", "nakshatra": 3, "rasi": 5}, "boy": {"name": "B", "nakshatra": 0, "rasi": 0}})
    assert r.status_code == 400


# ---------- Numerology ----------
def test_chaldean_numbers():
    r = numerology.analyse("Arun", date(1990, 8, 15))
    assert r["compound"] == 14 and r["name_number"] == 5
    assert r["birth_number"] == 6 and r["destiny_number"] == 6


def test_numerology_needs_english_letters():
    assert client.get("/api/numerology?name=அருண்&birth=1990-08-15").status_code == 400


# ---------- PDF ----------
def test_pdf_download():
    import shutil
    if not any(shutil.which(c) for c in ("chromium", "chromium-browser", "google-chrome")):
        pytest.skip("no Chrome or Chromium installed")
    r = client.post("/api/chart/pdf", json={"name": "சோதனை", "date": "1990-08-15", "time": "06:30",
                                            "lat": 13.0827, "lon": 80.2707, "tz": "Asia/Kolkata"})
    assert r.status_code == 200 and r.content[:4] == b"%PDF"


@pytest.mark.parametrize("lang", ["ta", "en", "te", "kn", "ml", "hi"])
def test_every_language_has_full_text(lang):
    r = client.post("/api/chart", json={"name": "x", "date": "1990-08-15", "time": "06:30", "lat": 13.0827,
                                        "lon": 80.2707, "tz": "Asia/Kolkata", "lang": lang}).json()
    assert all(d["text"] and d["bhuktis"][0]["text"] for d in r["dasas"]) and r["disclaimer"]
    p = client.get(f"/api/panchang?date=2026-12-06&lang={lang}").json()
    assert p["tithi"] and p["tamil_month"] and p["yoga"] and p["karana"]
    m = client.post("/api/porutham", json={"girl": {"name": "a", "nakshatra": 3, "rasi": 1},
                                           "boy": {"name": "b", "nakshatra": 16, "rasi": 7}, "lang": lang}).json()
    assert m["verdict"] and all(i["name"] for i in m["items"])


def test_forecast_next_30_years():
    from fastapi.testclient import TestClient
    from api.main import app
    r = TestClient(app).post("/api/chart", json={"name": "T", "date": "1990-08-15", "time": "06:30",
                                                 "lat": 13.08, "lon": 80.27, "tz": "Asia/Kolkata", "lang": "te"})
    fc = r.json()["forecast"]
    assert fc["years"] == 30 and fc["periods"]
    assert sum(p["current"] for p in fc["periods"]) == 1
    assert fc["periods"][0]["end"] > fc["from"] and fc["periods"][-1]["start"] < fc["to"]
    assert "భుక్తి" in fc["periods"][0]["text"]


def test_detailed_areas_all_languages():
    from engine.detail_text import AREAS, DETAIL, details
    from engine.names import RASI
    for lang in RASI:
        for planet in ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"]:
            assert [a["key"] for a in details(lang, planet)] == AREAS
            assert all(DETAIL[lang][planet][a].strip() for a in AREAS)


def test_dosham_check():
    from engine import dosham
    from engine.names import PLANET, RASI
    # Taradevi 28-06-2017 23:00 Namakkal: Kumbam lagnam, Ketu in lagnam, Rahu in 7th, Mars in Mithunam
    r = {"lagna": 10, "moon": 4, "venus": 0, "mars": 2, "jupiter": 5, "rahu": 4, "ketu": 10}
    d = dosham.check(r, "en", PLANET["en"], RASI["en"])
    assert [i["status"] for i in d["items"]] == ["none", "present"]
    # Mars in 7th from Mesham lagnam in Thulam, Jupiter in Kumbam aspects it (7th from Jupiter? no: 9th) -> cancelled
    r2 = {"lagna": 0, "moon": 3, "venus": 3, "mars": 6, "jupiter": 10, "rahu": 2, "ketu": 8}
    d2 = dosham.check(r2, "ta", PLANET["ta"], RASI["ta"])
    assert d2["items"][0]["status"] == "cancelled"
    assert all(set(dosham.TEXT[l]) == set(dosham.TEXT["en"]) for l in dosham.TEXT)
