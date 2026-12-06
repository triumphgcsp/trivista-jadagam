"""Build web/data/kavasam.json: Devaraya Swamigal's six Kanda (Sashti) Kavasams, one for each
Arupadai Veedu, from Project Madurai etext pmuni0034_02 (free to distribute with credit).
Usage: python tools/export_kavasam.py /path/pmuni0034_02.html"""
import html, json, re, sys
from pathlib import Path

s = Path(sys.argv[1]).read_text(encoding="utf-8", errors="replace")
L = [l.strip() for l in html.unescape(re.sub(r"<[^>]+>", "\n", s)).split("\n") if l.strip()]
start = L.index("ஸ்ரீ கந்தர் கவசங்கள் ஆறு - தேவராய சுவாமிகள்") + 1
heads = ["திருப்பரங்குன்றம் - தெய்வானை மணாளன்", "திருச்செந்தூர்த் தேவசேனாபதி", "திருவாவினன்குடி தெண்டபாணி",
         "திருவேரகம் - சுவாமிமலைக் குருநாதன்", "குன்று தோறாடும் குமரன்", "பழமுதிர்சோலை - பரமகுரு"]
pos = [L.index(h, start) for h in heads] + [len(L)]
kappu = L[start:pos[0]]
out = {"kappu": kappu, "parts": []}
for i, h in enumerate(heads):
    body = [re.sub(r"\s+", " ", l).strip() for l in L[pos[i] + 1:pos[i + 1]]]
    body = [l for l in body if not l.startswith("This page was") and "Project Madurai" not in l]
    out["parts"].append({"title": h, "lines": body})
    print(h, len(body), body[0], "…", body[-1])
dest = Path(__file__).resolve().parents[1] / "web/data/kavasam.json"
dest.write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8"); print(dest.stat().st_size)
