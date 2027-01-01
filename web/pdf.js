// Jadagam PDF made in the browser: a port of api/report.build_html, laid out into A4 pages
// in a hidden frame, drawn with html2canvas (the browser shapes Tamil and other scripts) and
// saved with jsPDF. Both libraries are MIT licensed and vendored in vendor/.
const BASE = new URL(".", import.meta.url).href;
const PAGE_W = 794, PAGE_H = 1123, PAD_X = 45, PAD_Y = 50, FOOT = 18;

function loadScript(src) {
  return new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = new URL(src, BASE).href; s.onload = ok; s.onerror = fail;
    document.head.appendChild(s);
  });
}
let libs = null;
const loadLibs = () => (libs ??= Promise.all([
  window.html2canvas || loadScript("vendor/html2canvas.min.js"),
  window.jspdf || loadScript("vendor/jspdf.umd.min.js"),
]));

const e = (x) => String(x).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" }[c]));
const ampm = (t) => { const [h, m] = String(t).split(":").map(Number); return Number.isNaN(h) ? t : `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const LEAD = ["ல", "Asc", "ల", "ಲ", "ല", "ल"];

function chart(T, boxes, names, title, sub) {
  let out = "";
  T.report.layout.forEach((sign, i) => {
    if (sign === null) {
      if (i === 5) out += `<div class="center">${e(title)}<small>${e(sub)}</small></div>`;
      return;
    }
    const ps = boxes[String(sign)].map((p) => `<span class="${LEAD.includes(p) ? "l" : ""}">${e(p)}</span>`).join(" ");
    out += `<div class="cell">${ps}<span class="s">${e(names[sign])}</span></div>`;
  });
  return `<div class="chart">${out}</div>`;
}

function doshamHtml(D) {
  return `<h2>${e(D.title)}</h2>` + D.items.map((it) => `<div class="dsm ${it.status}"><b>${e(it.name)}</b> <span class="dsb">${e(it.status_text)}</span>`
    + `<ul>${it.reasons.map((r) => `<li>${e(r)}</li>`).join("")}${it.cancellations.map((r) => `<li class="ok">✓ ${e(r)}</li>`).join("")}</ul></div>`).join("")
    + `<p class="dnote">⚠ ${e(D.note)}</p>`;
}

// Predictions from D9, D10 and the related charts: D9 and D10 in full, the others with their marked periods.
function vargaHtml(V, c, T) {
  const colour = { g: "#1f5a28", m: "#7a5208", c: "#8a1c15" };
  const kind = (x) => `<b style="color:${colour[x.kind]}">${e(x.kind_text)}</b>`;
  const title = (v) => `${v.label.split(" ")[0]} · ${v.area}`;
  const table = (v, list) => `<table><tr><th style="width:34%">${e(V.labels.period)}</th><th>${e(V.labels.result)}</th></tr>${list.map((p) => `<tr><td${p.current ? ' class="now"' : ""}><b>${p.key ? "★ " : ""}${e(p.dasa)} / ${e(p.lord)}</b><br>${e(p.start)} – ${e(p.end)} · ${e(p.age)}</td>`
    + `<td>${kind(p)} ${e(p.text)}</td></tr>`).join("")}</table>`;
  const pair = (a, b) => `<div class="charts">${[a, b].filter(Boolean).map((v) => chart(T, v.chart, c.rasi_names, v.label.split(" ")[0], c.name)).join("")}</div>`;
  const body = (v, i) => `<h3 class="fcd">${e(title(v))} · ${kind(v)}</h3><p><b>${e(v.text)}</b></p>`
    + `<table class="areas">${v.facts.map((f) => `<tr><th>${e(f.label)}</th><td>${e(f.text)}</td></tr>`).join("")}</table>`
    + (v.margin ? `<p class="dnote">${e(v.margin)}</p>` : "")
    + (v.none ? `<p>${e(v.none)}</p>` : table(v, i < 2 ? v.periods : v.periods.filter((p) => p.kind !== "m" && p.key).slice(0, 6)));
  let out = `<h2>${e(V.title)}</h2><p>${e(V.intro)}</p><p>★ ${e(V.labels.key)}</p>`;
  V.charts.forEach((v, i) => { out += (i % 2 === 0 ? pair(v, V.charts[i + 1]) : "") + body(v, i); });
  return `${out}<p class="dnote">⚠ ${e(V.note)}</p>`;
}

export function buildHtml(c, lang, T) {
  const L = T.report.labels[lang] || T.report.labels.ta;
  const RETRO = T.report.retro[lang] ?? " (R)";
  const banner = `brand/text-${["te", "kn", "ml", "hi"].includes(lang) ? lang : "ta"}.png`;
  const b = c.birth, s = c.summary, bal = c.balance, fc = c.forecast;
  const planets = c.planets.map((p) => `<tr><td>${e(p.name)}${p.retrograde ? RETRO : ""}</td><td>${e(p.rasi)}</td>`
    + `<td>${e(p.degree)}</td><td>${e(p.nakshatra)}</td><td>${p.padam}</td><td>${e(p.navamsa)}</td></tr>`).join("");
  const dasaRows = c.dasas.map((d) => {
    const rows = d.bhuktis.map((bk) => `<tr class="${bk.current ? "now" : ""}"><td>${e(d.lord)} / ${e(bk.lord)}</td>`
      + `<td>${e(bk.start)}</td><td>${e(bk.end)}</td></tr>`).join("");
    return `<div class="dasa"><h3 class="${d.current ? "now" : ""}">${e(d.lord)} (${d.years} ${L.years}) · ${e(d.start)} – ${e(d.end)}</h3>`
      + `<p>${e(d.text)}</p><table><tr><th>${L.dasa}</th><th>${L.from}</th><th>${L.to}</th></tr>${rows}</table></div>`;
  }).join("");
  const areas = (lst) => `<table class="areas">${lst.map((a) => `<tr><th>${e(a.label)}</th><td>${e(a.text)}</td></tr>`).join("")}</table>`;
  let fcRows = "", last = null;
  for (const p of fc.periods) {
    if (p.dasa !== last) {
      const ds = c.dasas.find((x) => x.lord === p.dasa && x.end > fc.from);
      fcRows += `<h3 class="fcd">${e(ds.lord)} (${ds.years} ${L.years}) · ${e(ds.start)} – ${e(ds.end)}</h3>`
        + `<p>${e(ds.text)}</p>${areas(ds.details)}`;
      last = p.dasa;
    }
    const i = p.text.indexOf(": ");
    fcRows += `<div class="fc${p.current ? " now" : ""}"><b>${e(p.dasa)} / ${e(p.lord)}</b>`
      + `<span>${e(p.start)} – ${e(p.end)}</span><p>${e(i >= 0 ? p.text.slice(i + 2) : p.text)}</p>${areas(p.details)}</div>`;
  }
  return `
<div class="head"><div class="emb"><img src="brand/emblem-${lang}.png" alt=""></div><img class="banner" src="${banner}" alt="TRIVISTA"></div>
<h1>${e(c.name)} · ${L.title}</h1>
<div class="leaf grid">
 <div><div class="k">${L.date}</div><div class="v">${e(b.date)} · ${e(b.weekday)}</div></div>
 <div><div class="k">${L.time}</div><div class="v">${e(ampm(b.time))} (UTC+${b.utc_offset})</div></div>
 <div><div class="k">${L.place}</div><div class="v">${e(b.place)} (${(+b.lat).toFixed(4)}, ${(+b.lon).toFixed(4)})</div></div>
 <div><div class="k">${L.lagnam}</div><div class="v">${e(s.lagnam)}</div></div>
 <div><div class="k">${L.rasi}</div><div class="v">${e(s.rasi)}</div></div>
 <div><div class="k">${L.star}</div><div class="v">${e(s.nakshatra)} · ${L.padam} ${s.padam}</div></div>
</div>
<h2>${L.rasi} · ${L.navamsa}</h2>
<div class="charts">${chart(T, c.rasi_chart, c.rasi_names, L.rasi, c.name)}
${chart(T, c.navamsa_chart, c.rasi_names, L.navamsa, c.name)}</div>
<h2>${L.planets}</h2>
<table><tr><th>${L.planet}</th><th>${L.rasi}</th><th>${L.degree}</th><th>${L.star}</th><th>${L.padam}</th><th>${L.navamsa}</th></tr>${planets}</table>
${doshamHtml(c.dosham)}
${vargaHtml(c.varga_predictions, c, T)}
<h2>${L.forecast}</h2>
<p>${fc.from} – ${fc.to}</p>
${fcRows}
<h2>${L.dasa}</h2>
<p>${L.balance}: <b>${e(bal.lord)}</b> ${bal.years} ${L.years} ${bal.months} ${L.months} ${bal.days} ${L.days}</p>
${dasaRows}
<p class="foot">${L.settings}: ${e(c.settings.ayanamsa)} ${e(c.settings.ayanamsa_value)} · Swiss Ephemeris · ${e(c.disclaimer)}<br>
${L.generated} TRIVISTA · AGPL-3.0</p>`;
}

// Build the report in a hidden frame and pour it into A4 pages without splitting a block.
async function layoutPages(c, lang, T) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = `position:fixed;left:-${PAGE_W * 2}px;top:0;width:${PAGE_W}px;height:${PAGE_H}px;border:0;visibility:hidden`;
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  doc.open();
  doc.write(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><base href="${BASE}">
<link rel="stylesheet" href="fonts/fonts.css"><style>${T.report.css}
body{margin:0;background:#fff}
.page{width:${PAGE_W}px;height:${PAGE_H}px;padding:${PAD_Y}px ${PAD_X}px ${PAD_Y - FOOT}px;position:relative;overflow:hidden;background:#fff}
.page .body{height:${PAGE_H - 2 * PAD_Y}px;overflow:hidden}
.page .body > :first-child{margin-top:0}
.page .pno{position:absolute;bottom:${PAD_Y - FOOT - 4}px;left:${PAD_X}px;right:${PAD_X}px;font-size:8pt;color:#8a6a3a;text-align:right;border-top:0.6px solid #e3cf9c;padding-top:3px}
.head .emb img{width:100%;height:auto;display:block}
#flow{width:${PAGE_W - 2 * PAD_X}px}
</style></head><body><div id="flow">${buildHtml(c, lang, T)}</div><div id="pages"></div></body></html>`);
  doc.close();
  await new Promise((ok) => (doc.readyState === "complete" ? ok() : frame.addEventListener("load", ok, { once: true })));
  await Promise.all([...doc.images].map((im) => (im.complete ? 0 : new Promise((ok) => { im.onload = im.onerror = ok; }))));
  await Promise.all([...doc.fonts].map((f) => f.load().catch(() => {})));
  await doc.fonts.ready;

  const flow = doc.getElementById("flow"), host = doc.getElementById("pages");
  const pages = [];
  let body = null;
  const newPage = () => {
    const pg = doc.createElement("div");
    pg.className = "page";
    pg.innerHTML = '<div class="body"></div><div class="pno"></div>';
    host.appendChild(pg);
    pages.push(pg);
    body = pg.firstChild;
  };
  const fits = () => body.scrollHeight <= body.clientHeight + 1;
  const movable = (el) => el && /^(H1|H2|H3|P)$/.test(el.tagName) && !el.classList.contains("foot");
  // Start a new page, taking along headings or short intro lines left at the bottom of the old one.
  const breakPage = () => {
    const carry = [];
    while (carry.length < 3 && body.children.length > carry.length + 1 && movable(body.children[body.children.length - 1 - carry.length]))
      carry.unshift(body.children[body.children.length - 1 - carry.length]);
    newPage();
    carry.forEach((el) => body.appendChild(el));
  };
  newPage();
  for (const el of [...flow.children]) {
    if (el.tagName === "TABLE") {
      const rows = [...el.rows];
      const head = rows[0].querySelector("th") && rows[0].cells[0].tagName === "TH" && rows.length > 1 && !el.classList.contains("areas") ? rows[0] : null;
      const mkTable = () => { const t = el.cloneNode(false); t.appendChild(doc.createElement("tbody")); body.appendChild(t); if (head) t.tBodies[0].appendChild(head.cloneNode(true)); return t; };
      let t = mkTable();
      for (const r of rows) {
        if (r === head) continue;
        t.tBodies[0].appendChild(r);
        if (!fits()) {
          r.remove();
          const onlyHead = t.tBodies[0].rows.length <= (head ? 1 : 0);
          if (onlyHead) t.remove();
          breakPage();
          t = mkTable();
          t.tBodies[0].appendChild(r);
        }
      }
      continue;
    }
    body.appendChild(el);
    if (!fits() && body.children.length > 1) {
      el.remove();
      breakPage();
      body.appendChild(el);
    }
  }
  pages.forEach((pg, i) => { pg.lastChild.textContent = `TRIVISTA · ${c.name} · ${i + 1} / ${pages.length}`; });
  flow.remove();
  return { frame, pages };
}

export async function makePdf(c, lang, T) {
  await loadLibs();
  const { frame, pages } = await layoutPages(c, lang, T);
  frame.style.visibility = "visible";
  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
    pdf.setProperties({ title: `${c.name} · Jadagam`, creator: "TRIVISTA" });
    for (let i = 0; i < pages.length; i++) {
      const canvas = await window.html2canvas(pages[i], {
        scale: 1.75, backgroundColor: "#ffffff", logging: false, useCORS: true,
        windowWidth: PAGE_W, windowHeight: PAGE_H,
      });
      if (i > 0) pdf.addPage();
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.8), "JPEG", 0, 0, 210, 297, undefined, "FAST");
    }
    return pdf.output("blob");
  } finally {
    frame.remove();
  }
}
