"""Turn selected StotraSamhita LaTeX sources (https://github.com/stotrasamhita/stotra-sangrahah,
texts originally from sanskritdocuments.org and prapatti.com) into web/data/stotras.json.
Usage: python tools/export_stotras.py /path/to/stotra-sangrahah/stotras"""
import json, re, sys
from pathlib import Path

PICK = {  # deity id -> files
    "ganesha": ["ganesha/MahaGaneshaPancharatnam", "ganesha/GaneshaBhujangam", "ganesha/Ganashtakam"],
    "murugan": ["subrahmanya/SubrahmanyaAshtakam", "subrahmanya/SubrahmanyaBhujangam", "subrahmanya/SubrahmanyaPancharatnam"],
    "shiva": ["shiva/Lingashtakam", "shiva/Bilvashtakam", "shiva/ShivaPanchaksharaStotram", "shiva/DvadashaJyotirlingaStotram",
              "shiva/ShivaManasapuja", "shiva/ShivaMahimnaStotram", "big/ShivaSahasranamaStotram"],
    "durga": ["shakti/MahishasuramardiniStotram", "shakti/DurgaPancharatnam", "shakti/LalitaPancharatnam", "shakti/AnnapurnaStotram",
              "shakti/MinakshiPancharatnam", "shakti/KamakshiStotram", "big/LalitaTrishati", "big/SaundaryaLahari"],
    "vishnu": ["big/VishnuSahasranamaStotram", "venkatesha/VenkateshaSuprabhatam", "krishna/Achyutashtakam", "krishna/Madhurashtakam",
               "krishna/BhajaGovindam", "krishna/Govindashtakam", "rama/RamarakshaStotram", "rama/Ramashtakam", "vishnu/Ranganathashtakam"],
    "lakshmi": ["lakshmi/KanakadharaStavam", "lakshmi/Mahalakshmyashtakam"],
    "saraswati": ["saraswati/SaraswatiStotram(Agastya)", "big/SaraswatiSahasranamaStotram"],
    "hanuman": ["hanuman/HanumanChalisa", "hanuman/HanumatPancharatnam"],
    "ayyappa": ["shasta/Hariharatmajashtakam", "shasta/ShastaDashakam"],
    "surya": ["navagraha/AdityaHrdayam", "navagraha/SuryaAshtakam"],
    "navagraha": ["navagraha/NavagrahaStotram", "navagraha/NavagrahaPidaharaStotram", "navagraha/ShanaishcharaAshtakam(Dasharatha)"],
    "bhairava": ["shiva/Kalabhairavashtakam"],
    "guru": ["shiva/Totakashtakam", "shiva/DakshinamurtiStotram"],
}
NARGS = {"twolineshloka": 2, "threelineshloka": 3, "fourlineindentedshloka": 4, "onelineshloka": 1,
         "annotwolineshloka": 3, "annofourlineindentedshloka": 5}
HEAD = {"uvacha", "dnsub", "sect"}


def groups(s, i, n):
    out = []
    while len(out) < n:
        while i < len(s) and s[i] in " \t\r\n*": i += 1
        if i >= len(s) or s[i] != "{": break
        d, j = 0, i
        while j < len(s):
            if s[j] == "{": d += 1
            elif s[j] == "}":
                d -= 1
                if d == 0: break
            j += 1
        out.append(s[i + 1:j]); i = j + 1
    return out, i


def clean(t):
    t = re.sub(r"\\[a-zA-Z]+\*?\{[-0-9.]+(ex|em|pt|cm|mm)\}", "", t)
    t = re.sub(r"\\[a-zA-Z]+\*?", "", t).replace("{", "").replace("}", "").replace("~", " ").replace("\\\\", " ")
    return re.sub(r"\s+", " ", t).strip()


def parse(path):
    s = re.sub(r"(?<!\\)%.*", "", path.read_text(encoding="utf-8"))
    title, items, i = None, [], 0
    for m in re.finditer(r"\\([a-zA-Z]+)\*?", s):
        if m.start() < i: continue
        name = m.group(1)
        if name in NARGS:
            g, i = groups(s, m.end(), NARGS[name])
            lines = [clean(x) for x in g[:2 if name == "annotwolineshloka" else 4 if name.startswith("annofour") else len(g)]]
            if any(lines): items.append([l for l in lines if l])
        elif name in HEAD:
            g, i = groups(s, m.end(), 1)
            if g:
                h = clean(g[0])
                if name == "sect" and title is None: title = h
                elif h: items.append(h)
    return title, items


root = Path(sys.argv[1]); out = {}
for deity, files in PICK.items():
    for f in files:
        title, items = parse(root / f"{f}.tex")
        assert title and len(items) > 2, f
        out.setdefault(deity, []).append({"id": f.split("/")[1], "title": title, "body": items})
        print(deity, f, title, len(items))
dest = Path(__file__).resolve().parents[1] / "web/data/stotras.json"
dest.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(dest, dest.stat().st_size)
