"""Build web/data/temples.json: the 276 Paadal Petra Sivan temples (plus three great Chola temples)
with factual fields only (names, town, district, map position, goddess, sacred tree, tank, saints).
Facts are read statically from github.com/gurusubbaraman/paadal-petra-sthalams (no code is run).
Also builds web/data/sivapuranam.json from github.com/gmsvijay/sivapuranam (Manikkavasagar, public domain).
Usage: python tools/export_temples.py /path/paadal-petra-sthalams /path/sivapuranam"""
import json, re, sys
from pathlib import Path

pps, siv = Path(sys.argv[1]), Path(sys.argv[2])
web = Path(__file__).resolve().parents[1] / "web/data"
src = (pps / "index.html").read_text(encoding="utf-8")
T, _ = json.JSONDecoder().raw_decode(src[src.index("const TEMPLES = [") + len("const TEMPLES = "):])
js = (pps / "pps_v3_patch.js").read_text(encoding="utf-8") + (pps / "pps_v3_patch_2c1.js").read_text(encoding="utf-8")
NT, _ = json.JSONDecoder().raw_decode(js[js.index("NAME_TA_MORE = {") + len("NAME_TA_MORE = "):])

marks = [(m.start(), int(m.group(1) or m.group(2))) for m in re.finditer(r'TEMPLE_ENRICHMENT\[(\d+)\]\s*=\s*\{|(?:^|[\s,{])["\']?(\d{1,3})["\']?\s*:\s*\{', js)]
def field(ch, k):
    m = re.search(k + r'["\']?\s*:\s*"((?:[^"\\]|\\.)*)"', ch); return m.group(1) if m else ""
def short(v):  # keep only the name, never the descriptive prose
    v = re.split(r"\s+[—–-]\s+|;|\(|,|:|\.\s", v)[0].strip()
    return v if len(v) <= 40 else ""
E = {}
for i, (p, sno) in enumerate(marks):
    ch = js[p:marks[i + 1][0] if i + 1 < len(marks) else len(js)]
    if not field(ch, "goddess_ta"): continue
    r = E.setdefault(sno, {})
    for k in ("goddess_en", "goddess_ta", "town_ta", "pushkarini_en", "pushkarini_ta"):
        if field(ch, k): r[k] = field(ch, k)
    t = re.search(r'common_name_en["\']?\s*:\s*"([^"]*)"[\s\S]{0,200}?common_name_ta["\']?\s*:\s*"([^"]*)"', ch)
    if t: r["tree_en"], r["tree_ta"] = t.groups()
    n = re.search(r'naalvar_present["\']?\s*:\s*\[([^\]]*)\]', ch)
    if n: r["saints"] = re.findall(r"[a-z]+", n.group(1))

NAME_TA_FIX = {3: "தில்லை நடராஜர்"}  # names missing in the source
SAINT = {"sambandar": 0, "appar": 1, "sundarar": 2, "manickavasakar": 3, "manickavasagar": 3}
out = []
for t in T:
    e = E.get(t["sno"], {})
    sa = sorted({SAINT[s] for s in e.get("saints", []) if s in SAINT})
    if not sa:
        sa = sorted({v for k, v in SAINT.items() if k in t["saints"].lower()}) if "one or more" not in t["saints"] else []
    tree = (short(e.get("tree_en", "")), short(e.get("tree_ta", "")))
    if tree[0].lower().startswith("none"): tree = ("", "")
    out.append([t["sno"], t["name"], NT.get(t["name"], "") or NAME_TA_FIX.get(t["sno"], ""), t["town"], short(e.get("town_ta", "")), t["district"], t["state"], t["region"],
                round(t["lat"], 5), round(t["lng"], 5), sa, short(e.get("goddess_en", "")), short(e.get("goddess_ta", "")),
                tree[0], tree[1], short(e.get("pushkarini_en", "")), short(e.get("pushkarini_ta", ""))])
extra = [  # great Chola temples that are not Paadal Petra Sthalams
    ["Brihadeeswarar (Big Temple)", "பெருவுடையார் (பெரிய கோயில்)", "Thanjavur", "தஞ்சாவூர்", "Thanjavur", 10.7828, 79.1318, "Periyanayaki", "பெரியநாயகி"],
    ["Gangaikonda Choleeswarar", "கங்கைகொண்ட சோழீஸ்வரர்", "Gangaikonda Cholapuram", "கங்கைகொண்ட சோழபுரம்", "Ariyalur", 11.2063, 79.4486, "Periyanayaki", "பெரியநாயகி"],
    ["Airavateswarar", "ஐராவதேஸ்வரர்", "Darasuram", "தாராசுரம்", "Thanjavur", 10.9483, 79.3564, "Deiva Nayaki", "தெய்வநாயகி"],
]
for i, x in enumerate(extra):
    out.append([f"C{i + 1}", x[0], x[1], x[2], x[3], x[4], "Tamil Nadu", "UNESCO", x[5], x[6], [], x[7], x[8], "", "", "", ""])
(web / "temples.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("temples", len(out), sum(1 for r in out if r[2]), sum(1 for r in out if r[4]), sum(1 for r in out if r[10]), sum(1 for r in out if r[12]))

S = json.load(open(siv / "song.json"))
lines = [l.strip().rstrip("!").strip() for sec in S for l in sec["lines"]]
assert len(lines) == 95
(web / "sivapuranam.json").write_text(json.dumps(lines, ensure_ascii=False), encoding="utf-8")
print("sivapuranam", len(lines))
