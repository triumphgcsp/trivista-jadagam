"""Draw the TRIVISTA emblem for each language: rasi names in the regional script,
regional colours, South Indian chart (ta/te/kn/ml/en) or North Indian chart (hi).
Run:  python tools/make_emblems.py   -> web/brand/emblem-{lang}.svg"""
import math, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from engine.names import RASI

OUT = Path(__file__).resolve().parents[1] / "web" / "brand"
CX, CY, R_OUT, R_IN, R_HUB = 200, 182, 172, 114, 104
FONT = {"ta": "Noto Sans Tamil", "te": "Noto Sans Telugu", "kn": "Noto Sans Kannada",
        "ml": "Noto Sans Malayalam", "hi": "Noto Sans Devanagari", "en": "Cinzel"}
# band colours (light, dark), accent for text, chart style
STYLE = {
    "ta": ("#a3201b", "#5c0909", "#ffd76a", "south"),   # temple maroon and gold
    "en": ("#a3201b", "#5c0909", "#ffd76a", "south"),
    "te": ("#b8320f", "#6a1405", "#ffe08a", "south"),   # vermilion and gold
    "kn": ("#b0151a", "#5e0508", "#ffd21f", "south"),   # red with bright yellow
    "ml": ("#17603a", "#0a3320", "#f6d77a", "south"),   # Kerala green with kasavu gold
    "hi": ("#c25a0a", "#7a2a03", "#fff0b0", "north"),   # saffron
}


MAX_W = 56  # usable arc length per sector, in SVG units
FONT_FILE = {"ta": "NotoSansTamil-600.ttf", "te": "NotoSansTelugu-600.ttf", "kn": "NotoSansKannada-600.ttf",
             "ml": "NotoSansMalayalam-600.ttf", "hi": "NotoSansDevanagari-600.ttf", "en": "Cinzel-800.ttf"}


def text_width(text, lang, size):
    """Approximate rendered width, so long names are squeezed to fit their sector."""
    from PIL import ImageFont
    font = ImageFont.truetype(str(OUT.parent / "fonts" / FONT_FILE[lang]), size)
    return font.getlength(text)


def pt(r, deg):
    a = math.radians(deg)
    return CX + r * math.cos(a), CY + r * math.sin(a)


def chart(kind):
    S = 128; x0, y0 = CX - S / 2, CY - S / 2; c = S / 4
    g = [f'<rect x="{x0}" y="{y0}" width="{S}" height="{S}" rx="4" fill="url(#cream)" stroke="#b8860b" stroke-width="3"/>']
    if kind == "south":
        for k in (1, 2, 3):
            g.append(f'<path d="M{x0+k*c} {y0}V{y0+c}M{x0+k*c} {y0+3*c}V{y0+S}M{x0} {y0+k*c}H{x0+c}M{x0+3*c} {y0+k*c}H{x0+S}" class="gl"/>')
        g.append(f'<rect x="{x0+c}" y="{y0+c}" width="{2*c}" height="{2*c}" fill="none" class="gl"/>')
        dots = ((0.5, 0.5), (3.5, 0.5), (0.5, 3.5), (3.5, 3.5))
    else:  # North Indian: both diagonals and the inner diamond
        g.append(f'<path d="M{x0} {y0}L{x0+S} {y0+S}M{x0+S} {y0}L{x0} {y0+S}M{CX} {y0}L{x0+S} {CY}L{CX} {y0+S}L{x0} {CY}Z" class="gl" fill="none"/>')
        dots = ((0.5, 2), (3.5, 2), (2, 0.45), (2, 3.55))
    rays = "".join(f'<path d="M{CX} {CY-26} L{CX+4} {CY-15} L{CX-4} {CY-15}Z" transform="rotate({i*30} {CX} {CY})"/>' for i in range(12))
    g.append(f'<g fill="#b3121a">{rays}<circle cx="{CX}" cy="{CY}" r="12.5"/></g><circle cx="{CX}" cy="{CY}" r="5.5" fill="#ffcf5a"/>')
    for dx, dy in dots:
        g.append(f'<circle cx="{x0+dx*c:.1f}" cy="{y0+dy*c:.1f}" r="4.5" fill="#5a1a0a"/>')
    return "\n".join(g)


def leaves():
    out = []
    for dy, dx in [(54, 10), (40, 4), (26, -2), (12, 0)]:
        y, x = 300 + dy, 26 + dx
        out.append(f'<rect x="{x}" y="{y}" width="{352-dx}" height="40" rx="14" fill="url(#leaf)" stroke="#8a5a12" stroke-width="2"/>')
        out.append(f'<path d="M{x+12} {y+33} H{x+340-dx}" stroke="#b07a1f" stroke-width="1.5" opacity=".6"/>')
    rnd = random.Random(7)
    for row in range(2):
        xx, y = 62, 322 + row * 11
        while xx < 360:
            w = rnd.randint(8, 22)
            out.append(f'<path d="M{xx} {y} q{w/3:.0f} -5 {w} 0" stroke="#7a3a10" stroke-width="1.6" fill="none" opacity=".75"/>')
            xx += w + rnd.randint(4, 9)
    return "\n".join(out)


def svg(lang):
    light, dark, ink, kind = STYLE[lang]
    names = RASI[lang]
    r_text = (R_OUT - 10 + R_IN) / 2
    parts = []
    for i in range(12):
        a0 = -90 - 15 + 30 * i
        x1, y1 = pt(R_IN, a0); x2, y2 = pt(R_OUT - 10, a0)
        parts.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="url(#gold)" stroke-width="2.2"/>')
        # each name on its own arc, centred in the sector, reading clockwise
        s0, s1 = a0 + 2, a0 + 28
        (ax, ay), (bx, by) = pt(r_text, s0), pt(r_text, s1)
        parts.append(f'<path id="a{i}" d="M{ax:.1f} {ay:.1f} A{r_text:.1f} {r_text:.1f} 0 0 1 {bx:.1f} {by:.1f}" fill="none"/>')
        n = names[i]
        fs = 16 if lang == "en" else 18
        w = text_width(n, lang, fs)
        fit = f' textLength="{MAX_W}" lengthAdjust="spacingAndGlyphs"' if w > MAX_W else ""
        parts.append(f'<text class="nm" font-size="{fs}" dy="{fs*0.35:.1f}"{fit}><textPath href="#a{i}" startOffset="50%">{n}</textPath></text>')
    for i in range(72):
        x, y = pt(R_OUT - 5, i * 5)
        parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{1.6 if i % 6 else 2.6}" fill="#fff1b8"/>')
    ring = "\n".join(parts)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 412" class="emblem emblem-{lang}">
<defs>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#e2a52b"/><stop offset=".7" stop-color="#b57610"/><stop offset="1" stop-color="#ffe08a"/></linearGradient>
  <radialGradient id="band" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="{light}"/><stop offset="1" stop-color="{dark}"/></radialGradient>
  <radialGradient id="cream" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#fffdf3"/><stop offset="1" stop-color="#fbe9bf"/></radialGradient>
  <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9de8f"/><stop offset=".55" stop-color="#e4b558"/><stop offset="1" stop-color="#b9842c"/></linearGradient>
  <linearGradient id="pen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a12"/><stop offset=".5" stop-color="#ffe9a3"/><stop offset="1" stop-color="#a86d14"/></linearGradient>
  <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#3a1505" flood-opacity=".35"/></filter>
</defs>
<style>
  .emblem-{lang} .nm {{ font-family: "{FONT[lang]}", sans-serif; font-weight: 700; fill: {ink}; text-anchor: middle; }}
  .emblem-{lang} .gl {{ stroke: #c0392b; stroke-width: 1.6; }}
  .emblem-{lang} .wheel {{ transform-origin: {CX}px {CY}px; animation: emblem-turn 30s linear infinite; }}
  @keyframes emblem-turn {{ to {{ transform: rotate(360deg); }} }}
</style>
<g filter="url(#shadow)">
  <g class="wheel">
    <circle cx="{CX}" cy="{CY}" r="{R_OUT}" fill="url(#gold)"/>
    <circle cx="{CX}" cy="{CY}" r="{R_OUT-10}" fill="url(#band)" stroke="{dark}" stroke-width="1.5"/>
    {ring}
    <circle cx="{CX}" cy="{CY}" r="{R_IN}" fill="none" stroke="url(#gold)" stroke-width="4"/>
  </g>
  <circle cx="{CX}" cy="{CY}" r="{R_HUB}" fill="{dark}" stroke="url(#gold)" stroke-width="6"/>
  {chart(kind)}
</g>
<g filter="url(#shadow)">
  {leaves()}
  <path d="M112 306 C104 330 104 368 114 398 M124 306 C118 330 118 368 126 398" stroke="#c4161c" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="119" cy="352" r="8" fill="#d9262b" stroke="#8d0c10" stroke-width="2"/>
  <path d="M116 358 L104 392 M119 360 L113 398 M122 360 L126 398 M124 358 L136 392" stroke="#d9262b" stroke-width="3.2" stroke-linecap="round"/>
  <g transform="translate(-6 -16) rotate(-26 300 360)">
    <rect x="170" y="352" width="200" height="11" rx="5" fill="url(#pen)" stroke="#7a4d0c" stroke-width="1.2"/>
    <path d="M370 352 L392 357.5 L370 363Z" fill="#c98f2a" stroke="#7a4d0c" stroke-width="1.2"/>
    <rect x="196" y="350" width="7" height="15" rx="2" fill="#a86d14"/><rect x="214" y="350" width="7" height="15" rx="2" fill="#a86d14"/>
  </g>
</g>
</svg>
'''


if __name__ == "__main__":
    for lang in STYLE:
        (OUT / f"emblem-{lang}.svg").write_text(svg(lang), encoding="utf-8")
        print("wrote", lang)
