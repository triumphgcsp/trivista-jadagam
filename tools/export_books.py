"""Build web/data/kural.json and web/data/gita.json.
Thirukkural: github.com/tk120404/thirukkural (Apache-2.0). Kept: kural, Mu. Varadarasanar Tamil
explanation (works nationalised by Tamil Nadu), English explanation and G.U. Pope couplet.
Gita: github.com/gita/gita (Unlicense). Kept: Sanskrit verse and Swami Sivananda's English translation.
Usage: python tools/export_books.py /path/thirukkural /path/gita"""
import json, re, sys
from pathlib import Path

tk, gg = Path(sys.argv[1]), Path(sys.argv[2])
web = Path(__file__).resolve().parents[1] / "web/data"

K = json.load(open(tk / "thirukkural.json"))["kural"]
D = json.load(open(tk / "detail.json"))[0]["section"]["detail"]
chapters = []
for pal in D:
    for iyal in pal["chapterGroup"]["detail"]:
        for ch in iyal["chapters"]["detail"]:
            chapters.append([ch["number"], ch["name"], ch["translation"], pal["name"], pal["translation"], ch["start"], ch["end"]])
kural = [[k["Line1"], k["Line2"], k["mv"], k["explanation"], k["couplet"], k["transliteration1"] + " / " + k["transliteration2"]] for k in sorted(K, key=lambda k: k["Number"])]
assert len(kural) == 1330 and len(chapters) == 133
(web / "kural.json").write_text(json.dumps({"chapters": chapters, "kural": kural}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

V = json.load(open(gg / "data/verse.json"))
T = {t["verse_id"]: t["description"].strip() for t in json.load(open(gg / "data/translation.json")) if t["authorName"] == "Swami Sivananda"}
C = json.load(open(gg / "data/chapters.json"))
gita = {"chapters": [[c["chapter_number"], c["name"], c["name_meaning"], c["verses_count"]] for c in sorted(C, key=lambda c: c["chapter_number"])], "verses": []}
for v in sorted(V, key=lambda v: v["id"]):
    text = re.sub(r"[।|]{2}\s*[\d.\-]+\s*[।|]{2}", "॥", v["text"]).strip()
    lines = [l.strip() for l in text.split("\n") if l.strip()]
    gita["verses"].append([v["chapter_number"], v["verse_number"], lines, T.get(v["id"], "")])
assert sum(1 for v in gita["verses"] if v[3]) > 690
(web / "gita.json").write_text(json.dumps(gita, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
for f in ("kural.json", "gita.json"): print(f, (web / f).stat().st_size)
