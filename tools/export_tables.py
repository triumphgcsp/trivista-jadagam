"""Export every text table and rule table the browser engine needs to web/data/tables.json.
The Python modules stay the single source; run this after changing any text:
    python tools/export_tables.py"""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import engine  # noqa: F401  (merges extra languages)
from engine import names, predictions, porutham, numerology, places, bhukti_text, detail_text
from api import report
from engine import dosham, regional, palan


def sets(d):
    return {k: sorted(v) for k, v in d.items()}


T = {
    "names": {k: getattr(names, k) for k in ["RASI", "PLANET", "PLANET_SHORT", "NAKSHATRA", "TITHI", "FULL_MOON",
                                             "NEW_MOON", "PAKSHA", "YOGA", "KARANA_MOVABLE", "KARANA_FIXED",
                                             "WEEKDAY", "TAMIL_MONTH"]},
    "dasa_text": predictions.DASA_TEXT,
    "disclaimer": predictions.DISCLAIMER,
    "festival": predictions.FESTIVAL,
    "bhukti_head": bhukti_text.HEAD,
    "bhukti_theme": bhukti_text.THEME,
    "areas": detail_text.AREAS,
    "area_label": detail_text.AREA_LABEL,
    "detail": detail_text.DETAIL,
    "porutham": {
        "deva": sorted(porutham.DEVA), "manushya": sorted(porutham.MANUSHYA), "yoni": porutham.YONI,
        "yoni_enemy": [sorted(p) for p in porutham.YONI_ENEMY], "rajju": porutham.RAJJU,
        "vedhai": [sorted(p) for p in porutham.VEDHAI], "rasi_lord": porutham.RASI_LORD,
        "enemies": sets(porutham.ENEMIES), "vasya": sets(porutham.VASYA), "order": porutham.ORDER,
        "critical": sorted(porutham.CRITICAL), "names": porutham.NAMES, "result": porutham.RESULT,
        "verdict": porutham.VERDICT,
    },
    "numerology": {"chaldean": numerology.CHALDEAN, "planet_of": numerology.PLANET_OF,
                   "friendly": sets(numerology.FRIENDLY), "fit": numerology.FIT},
    "places": [{"name_en": en, "name_ta": ta, "lat": lat, "lon": lon, "tz": tz} for en, ta, lat, lon, tz in places.PLACES],
    "dosham": dosham.TEXT,
    "palan": {"rating": palan.RATING, "text": palan.TEXT, "label": palan.LABEL, "muhurtham": palan.MUHURTHAM,
              "syllables": palan.SYLLABLES, "names": palan.NAMES},
    "regional": {"lunar_month": regional.LUNAR_MONTH, "adhika": regional.ADHIKA,
                 "paksha_short": regional.PAKSHA_SHORT, "festival": regional.FESTIVAL,
                 **{k.lower(): getattr(regional, k) for k in ["GOWRI_DAY", "GOWRI_NIGHT", "GOWRI_GOOD", "GOWRI_NAME",
                    "HORAI_ORDER", "WEEKDAY_LORD", "HORAI_GOOD", "LABEL", "YEAR_NAME", "KARI_NAAL", "VASTHU_NAAL",
                    "FESTIVAL_EXTRA", "HORAI_USE", "HOLIDAY"]}},
    "report": {"labels": report.LABELS, "retro": report.RETRO, "layout": report.LAYOUT,
               "css": report.CSS.split("@page")[1].join("@page") if False else "@page" + report.CSS.split("@page", 1)[1]},
}
out = ROOT / "web" / "data" / "tables.json"
out.parent.mkdir(exist_ok=True)
out.write_text(json.dumps(T, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("wrote", out, out.stat().st_size // 1024, "KB")
