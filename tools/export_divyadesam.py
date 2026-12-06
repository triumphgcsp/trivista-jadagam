"""Build web/data/divyadesam.json: the 108 Divya Desams with factual fields only (names, town,
district, state, region, map position, Perumal, Thayar, posture, facing, tank, Alwars who sang and
pasuram count). Read statically from github.com/gurusubbaraman/DivyaDesams (no code is run).
Usage: python tools/export_divyadesam.py /path/DivyaDesams"""
import json, re, sys
from pathlib import Path

src = Path(sys.argv[1]); web = Path(__file__).resolve().parents[1] / "web/data"
def arr(f, name):
    s = (src / f).read_text(encoding="utf-8"); j = s.index(name) + len(name)
    return json.JSONDecoder().raw_decode(s[j:])[0]
T = arr("dd_v2_base.js", "var DD_TEMPLES = ")
E = arr("dd_v2_enrichment.js", "var DD_ENRICHMENT = ")
def short(v):
    v = re.split(r"\s+[—–-]\s+|;|\(|,|:|\.\s", v or "")[0].strip()
    return v if len(v) <= 45 else ""
ALWAR = ["poigai", "bhoothath", "peyalvar", "thirumazhisai", "nammalvar", "madhurakavi", "kulasekhara", "periyalvar", "andal",
         "thondaradippodi", "thiruppan", "thirumangai"]
POSTURE = {"Kidantha": 0, "Nindra": 1, "Irundha": 2}
out = []
for t in sorted(T, key=lambda t: t["sno"]):
    if t.get("is_abhimana"): continue
    e = E.get(str(t["sno"]), {})
    al = [ALWAR.index(a) for a in (e.get("alwars") or {}) if a in ALWAR]
    out.append([t["sno"], t["temple_name_short"], t.get("temple_name_short_ta", ""), t["town"].split(" (")[0], (t.get("town_ta") or "").split(" (")[0],
                t["district"], t["state"].split(" (")[0], t["region"].split(" (")[0], None if t.get("is_celestial") else round(t["lat"], 5),
                None if t.get("is_celestial") else round(t["lng"], 5), short(e.get("perumal_name")), short(e.get("perumal_name_ta")),
                short(e.get("thayar_name")), short(e.get("thayar_name_ta")), POSTURE.get(t.get("posture_class"), -1),
                short(e.get("pushkarini")), short(e.get("pushkarini_ta")), sorted(al), e.get("total_pasurams") or 0])
(web / "divyadesam.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(out), sum(1 for r in out if r[11]), sum(1 for r in out if r[13]), sum(1 for r in out if r[17]))
for i in (0, 60, len(out) - 1): print(out[i])
