"""Build web/data/sivan_extra.json: Sivan temple groups (well-known traditional lists), temples by
prayer purpose (traditional belief) and the 63 Nayanmars from tools/data/nayanmars.tsv.
Temple numbers are the Paadal Petra numbers in web/data/temples.json."""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
NAK = ["அசுவினி", "பரணி", "கார்த்திகை", "ரோகிணி", "மிருகசீரிடம்", "திருவாதிரை", "புனர்பூசம்", "பூசம்", "ஆயில்யம்", "மகம்", "பூரம்", "உத்திரம்", "அஸ்தம்",
       "சித்திரை", "சுவாதி", "விசாகம்", "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்", "உத்திராடம்", "திருவோணம்", "அவிட்டம்", "சதயம்", "பூரட்டாதி", "உத்திரட்டாதி", "ரேவதி"]
MON = ["சித்திரை", "வைகாசி", "ஆனி", "ஆடி", "ஆவணி", "புரட்டாசி", "ஐப்பசி", "கார்த்திகை", "மார்கழி", "தை", "மாசி", "பங்குனி"]

# [key, members]; a member is a temple number, or [number, sub-label key].
GROUPS = [
    ["pancha_bhoota", [[237, "earth"], [34, "water"], [226, "fire"], [249, "air"], [3, "space"]]],
    ["pancha_sabhai", [[3, "gold"], [201, "silver"], [199, "copper"], [198, "picture"], [258, "gem"]]],
    ["navagraha", [[14, "sun"], [49, "mars"], [44, "mercury"], [71, "jupiter"], [12, "venus"], [66, "saturn"], [87, "rahu"]]],
    ["atta_veerattanam", [59, 95, 156, 163, 185, 221, 230]],
    ["sapta_vidanga", [130, 66, 168, 114, 179, 184, 175]],
    ["saptha_sthanam", [27, 26, 83, 100, 95, 96, 28]],
    ["kashi_equal", [27, 44, 181, 97, 42, 154]],
    ["pancha_aranya", [98, 126, 140, 71, 155]],
    ["maada_koil", [142, 145, 149, 158, 171, 172, 173, 176, 180, 182, 183, 187]],
    ["mukti", [[3, "see"], [130, "born"], [226, "think"]]],
    ["jyotirlinga", [272, 275, 205]],
    ["aadheenam", [15, 170, 190]],
    ["chola_unesco", ["C1", "C2", "C3"]],
]
PURPOSES = [
    ["marriage", [58, 56]], ["child", [98]], ["longevity", [163, 154]], ["health", [49]], ["education", [44]],
    ["rahu_ketu", [87, 128, 249]], ["saturn", [66]], ["mars", [49]], ["jupiter", [71]], ["venus", [12]],
    ["ancestors", [205, 148, 44]], ["sins", [97, 72]], ["wealth", [157, 76, 92]], ["moksha", [3, 130, 226]],
]
T = {str(t[0]) for t in json.loads((root / "web/data/temples.json").read_text(encoding="utf-8"))}
for _, m in GROUPS + PURPOSES:
    for x in m:
        assert str(x[0] if isinstance(x, list) else x) in T, x

nay = []
for line in (root / "tools/data/nayanmars.tsv").read_text(encoding="utf-8").splitlines():
    if not line or line.startswith("#"): continue
    ta, en, kulam, mon, star, pta, pen, sno = (line.split("\t") + [""] * 8)[:8]
    assert str(sno) in T or not sno, sno
    nay.append([ta, en, kulam, MON.index(mon), NAK.index(star), pta, pen, int(sno) if sno else 0])
assert len(nay) == 63
out = {"groups": GROUPS, "purposes": PURPOSES, "nayanmars": nay}
(root / "web/data/sivan_extra.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("groups", len(GROUPS), "purposes", len(PURPOSES), "nayanmars", len(nay))
