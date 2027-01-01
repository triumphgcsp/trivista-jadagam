# TRIVISTA Jadagam Portal (Phase 1 prototype)

A Tamil-first web portal for horoscopes (jadagam) and the daily Tamil panchangam, in a modern palm-leaf (olai suvadi) style.

Plan: https://claude.ai/artifact/8dEnczRbg63fZ4VK6FpbwY

## What works

- Birth details form with a place search (prototype list of 42 cities, plus manual latitude, longitude and time zone)
- Rasi and Navamsa charts in South Indian style
- Planet table: rasi, degree, nakshatra, padam and navamsa, with retrograde planets marked
- Lagnam, Rasi, Nakshatram and Padam
- Vimshottari dasa balance at birth, all 9 dasas over 120 years, and 81 bhuktis, with the current period highlighted
- Daily panchangam for a city: sunrise, sunset, tithi, nakshatra, yogam and karanam with end times; Rahu Kalam, Yamagandam and Kuligai; Tamil month and date
- Monthly Tamil calendar with festivals worked out from rules (Pongal, Tamil New Year, Aadi Perukku, Karthigai Deepam, Amavasai, Pournami, Ekadasi, Sashti)
- Tamil by default, plus English, Telugu, Kannada, Malayalam and Hindi across the site, PDF, panchangam, porutham and numerology. The texts for the last four are in `engine/lang_extra.py` and `web/lang-extra.js`, and are drafts for native-speaker review
- Light and dark themes
- A free jadagam PDF download, made by headless Chrome or Chromium so that Tamil text displays correctly (`POST /api/chart/pdf`)
- Marriage porutham with all 10 checks; Rajju and Vedhai are marked as critical. Each person can be entered by birth details, or by nakshatra and rasi when the birth time is unknown (`POST /api/porutham`)
- Future predictions from D9 Navamsa and D10 Dasamsa, plus D3, D4, D7, D12, D20 and D24, for every dasa-bhukti of the next 30 years, on the site and in the browser PDF (rules in `web/engine.js`, sample texts in `web/varga-text.js`)
- TRIVISTA AI: a question box answered by an AI model on Cloudflare Workers AI (`worker/`). It gets the calculated chart results, never the name or birth date, time and place. Visitors need no token. It is on when `TRIVISTA_AI_URL` in `web/app.js` holds the worker's address
- When the AI is off, fails or has used its free daily allowance, the same box answers from the calculated chart in the browser (`web/ask-ui.js`)
- Name numerology using the Chaldean system: name, birth and destiny numbers, letter values, and the numbers and letters that suit the person (`GET /api/numerology`)
- Bundled fonts (Cinzel, Noto Sans Tamil, Noto Serif Tamil) and the TRIVISTA / ட்ரீவிஸ்டா logo in `web/brand/`

## Not done yet

- **The prediction texts are SAMPLES in all six languages.** An astrologer must write and review the real ones (`engine/predictions.py` and `engine/lang_extra.py`).
- Nalla Neram is left out until the astrologer confirms which method to follow.
- The place search uses a small built-in list; it is replaced by GeoNames in PostgreSQL.
- There are no user accounts, saved charts or database yet.
- The porutham rules and the numerology friendship table are common Tamil practice. The astrologer should confirm them.
- Deployment: see DEPLOY.md (Docker + Caddy HTTPS, or Render).
- PDF output needs Chrome or Chromium on the server. Set `CHROME_PATH` if it is not on the PATH.

## Run

```bash
python3 -m venv venv && . venv/bin/activate
pip install -r requirements.txt
uvicorn api.main:app --reload       # open http://localhost:8000
pytest -q                           # 27 tests
node --experimental-default-type=module tests/varga.mjs    # divisional-chart predictions and question box
node --experimental-default-type=module tests/ai.mjs       # TRIVISTA AI worker, with a stand-in model
```

If pyswisseph fails to build with an `install_layout` error, upgrade pip, setuptools and wheel inside the virtual environment first.

## Calculation settings

- Swiss Ephemeris using its built-in Moshier model. Adding the `.se1` data files with `swe.set_ephe_path` gives the full precision.
- Lahiri (Chitrapaksha) ayanamsa, mean node for Rahu, and Placidus only to find the ascendant.
- Dasa years are 365.25 days long.
- A Tamil month starts on the day the Sun enters a new sidereal sign before sunset. **The astrologer should confirm this rule.**
- Historical time zones come from the IANA database: Madras time before 1906 and war time (UTC+6:30) from 1942 to 1945.
- Swiss Ephemeris stores its settings per thread, so the ayanamsa is set before every calculation. A test covers this.

## Layout

```
engine/   astro.py (chart, dasa) · panchang.py · names.py (ta, en) · predictions.py (samples) · places.py
api/      main.py (FastAPI: /api/chart, /api/panchang, /api/month, /api/places; serves web/)
web/      index.html · styles.css · app.js (olai suvadi theme)
tests/    test_engine.py
```

## Licence

AGPL-3.0, as required by the Swiss Ephemeris AGPL licence that TRIVISTA chose. The full source must be published, and the site footer must link to it.

## Publishing the source

See [GITHUB.md](GITHUB.md) for step-by-step instructions to publish this code on GitHub and link it from the site footer. The licence is in [LICENSE](LICENSE) (GNU AGPL v3).
