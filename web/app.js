// TRIVISTA Jadagam web prototype. Tamil is the default language.
const T = {
  ta: {
    brand: "ட்ரீவிஸ்டா ஜாதகம்", tagline: "ஓலைச்சுவடி மரபில் இன்றைய ஜோதிடம்",
    tab_jadagam: "ஜாதகம்", tab_today: "இன்றைய பஞ்சாங்கம்", tab_calendar: "தமிழ் நாள்காட்டி",
    form_title: "பிறப்பு விவரங்கள்", f_name: "பெயர்", f_date: "பிறந்த தேதி", f_time: "பிறந்த நேரம்",
    f_place: "பிறந்த ஊர்", f_lat: "அட்சரேகை", f_lon: "தீர்க்கரேகை", f_tz: "நேர மண்டலம்",
    f_submit: "ஜாதகம் கணி", planets: "கிரக நிலைகள்", dasa_title: "விம்சோத்தரி தசா புத்தி", more_detail: "விரிவான பலன்", forecast_title: "அடுத்த 30 ஆண்டுகள் · தசா புத்தி பலன்",
    print: "அச்சிடு / PDF", city: "ஊர்", footer: "ட்ரீவிஸ்டா · பிறப்பு விவரங்கள் எங்கும் சேமிக்கப்படுவதில்லை · திறந்த மூல மென்பொருள்",
    rasi: "இராசி", navamsa: "நவாம்சம்", lagnam: "லக்னம்", moon_rasi: "இராசி", star: "நட்சத்திரம்",
    padam: "பாதம்", day: "கிழமை", birth: "பிறப்பு", ayan: "அயனாம்சம்",
    h_planet: "கிரகம்", h_rasi: "இராசி", h_deg: "பாகை", h_star: "நட்சத்திரம்", h_pada: "பாதம்", h_nav: "நவாம்சம்",
    balance: (b) => `பிறப்பில் ${b.lord} தசை இருப்பு: ${b.years} வருடம் ${b.months} மாதம் ${b.days} நாள்`,
    now: "நடப்பு", before: "பிறப்புக்கு முன் தொடங்கியது", years: "வருடம்",
    sunrise: "சூரிய உதயம்", sunset: "சூரிய அஸ்தமனம்", tithi: "திதி", nakshatra: "நட்சத்திரம்",
    yoga: "யோகம்", karana: "கரணம்", rahu: "ராகு காலம்", yama: "எமகண்டம்", kuligai: "குளிகை",
    until: "வரை", paksha: "பட்சம்", tamil_date: "தமிழ் தேதி",
    nalla: "நல்ல நேரம்: ஜோதிடர் உறுதிசெய்த பின் சேர்க்கப்படும்",
    week: ["திங்", "செவ்", "புத", "வியா", "வெள்", "சனி", "ஞாயி"],
    months: ["ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"],
    loading: "கணிக்கிறது…", fail: "கணிக்க முடியவில்லை. விவரங்களைச் சரிபார்க்கவும்.",
    pdf: "ஜாதகம் PDF இலவசமாகப் பதிவிறக்கு", pdf_wait: "PDF தயாராகிறது…",
    tab_porutham: "திருமணப் பொருத்தம்", tab_numerology: "எண் கணிதம்",
    match_title: "ஜாதகப் பொருத்தம்", girl: "பெண்", boy: "ஆண்", match_submit: "பொருத்தம் பார்",
    or_star: "பிறந்த நேரம் தெரியாவிட்டால், நட்சத்திரம் மற்றும் இராசியைத் தேர்ந்தெடுக்கவும்:",
    choose: "தேர்ந்தெடு", porutham: "பொருத்தம்", result: "முடிவு", matched: "பொருத்தங்கள்",
    critical: "முக்கியம்",
    num_title: "பெயர் எண் கணிதம்", num_name: "பெயர் (ஆங்கில எழுத்துகளில்)", num_submit: "எண் பார்",
    name_no: "பெயர் எண்", birth_no: "பிறவி எண்", destiny_no: "விதி எண்", compound: "கூட்டு எண்",
    good_nos: "பெயருக்கு ஏற்ற எண்கள்", good_letters: "அந்த எண்களுக்கான எழுத்துகள்",
    letter_values: "எழுத்து மதிப்புகள் (கல்தேயன் முறை)", source: "மூல நிரல்",
    too_many: "அதிகமான PDF கோரிக்கைகள். ஒரு நிமிடம் கழித்து முயலவும்.",
  },
  en: {
    brand: "TRIVISTA Jadagam", tagline: "Modern astrology in the palm-leaf tradition",
    tab_jadagam: "Horoscope", tab_today: "Today's Panchangam", tab_calendar: "Tamil Calendar",
    form_title: "Birth details", f_name: "Name", f_date: "Date of birth", f_time: "Time of birth",
    f_place: "Place of birth", f_lat: "Latitude", f_lon: "Longitude", f_tz: "Time zone",
    f_submit: "Generate horoscope", planets: "Planet positions", dasa_title: "Vimshottari dasa and bhukti", more_detail: "Detailed reading", forecast_title: "Next 30 years · dasa and bhukti predictions",
    print: "Print / PDF", city: "City", footer: "TRIVISTA · birth details are never stored · open-source software",
    rasi: "Rasi", navamsa: "Navamsa", lagnam: "Lagnam", moon_rasi: "Rasi", star: "Nakshatra",
    padam: "Padam", day: "Day", birth: "Birth", ayan: "Ayanamsa",
    h_planet: "Planet", h_rasi: "Rasi", h_deg: "Degree", h_star: "Nakshatra", h_pada: "Padam", h_nav: "Navamsa",
    balance: (b) => `Balance of ${b.lord} dasa at birth: ${b.years} years ${b.months} months ${b.days} days`,
    now: "Current", before: "began before birth", years: "years",
    sunrise: "Sunrise", sunset: "Sunset", tithi: "Tithi", nakshatra: "Nakshatra",
    yoga: "Yogam", karana: "Karanam", rahu: "Rahu Kalam", yama: "Yamagandam", kuligai: "Kuligai",
    until: "until", paksha: "Paksham", tamil_date: "Tamil date",
    nalla: "Nalla Neram: added once the astrologer confirms the method",
    week: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    loading: "Calculating…", fail: "Could not calculate. Please check the details.",
    pdf: "Download horoscope PDF free", pdf_wait: "Preparing PDF…",
    tab_porutham: "Marriage Porutham", tab_numerology: "Numerology",
    match_title: "Horoscope matching", girl: "Bride", boy: "Groom", match_submit: "Check porutham",
    or_star: "If the birth time is not known, choose the nakshatra and rasi:",
    choose: "Choose", porutham: "Porutham", result: "Result", matched: "poruthams match",
    critical: "critical",
    num_title: "Name numerology", num_name: "Name (in English letters)", num_submit: "Check numbers",
    name_no: "Name number", birth_no: "Birth number", destiny_no: "Destiny number", compound: "Compound",
    good_nos: "Name numbers that suit you", good_letters: "Letters for those numbers",
    letter_values: "Letter values (Chaldean)", source: "Source code",
    too_many: "Too many PDF downloads. Please try again in a minute.",
  },
};

Object.assign(T, window.EXTRA_T || {});
for (const l of Object.keys(T)) T[l] = { ...T.en, ...T[l] };

const LAGNA_MARKS = ["ல", "Asc", "ల", "ಲ", "ല", "ल"];

// South Indian layout: sign index for each of the 16 cells (null = centre)
const LAYOUT = [11, 0, 1, 2, 10, null, null, 3, 9, null, null, 4, 8, 7, 6, 5];

let lang = localStorage.getItem("lang") || "ta";
const BANNER = { ta: "ta", en: "ta", te: "te", kn: "kn", ml: "ml", hi: "hi" };
let lastBirth = null;
let cities = [];
let monthCursor = new Date();

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const t = (k) => T[lang][k];

// Each language has its own regional emblem (rasi names in its script). Inline SVG so the page fonts apply.
const emblemCache = {};
async function loadEmblem(l) {
  const want = l;
  try {
    emblemCache[l] ??= await fetch(`brand/emblem-${l}.svg`).then((r) => (r.ok ? r.text() : Promise.reject()));
    if (want === lang) $(".emblem-stage").innerHTML = emblemCache[l];
  } catch (e) { /* keep the current emblem */ }
}

function applyLang() {
  document.documentElement.lang = lang;
  const b = BANNER[lang] || "ta";
  $("#banner-src").srcset = `brand/text-${b}.webp`;
  $("#banner-img").src = `brand/text-${b}.png`;
  loadEmblem(lang);
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  document.title = `TRIVISTA · ${t("tab_jadagam")}`;
  fillCities().then(fillMatchSelects);
  if (lastBirth) submitBirth(lastBirth);
  runMatch(); runNum();
  loadToday();
  loadMonth();
}

document.querySelectorAll(".lang button").forEach((b) =>
  b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("lang", lang); applyLang(); }));

document.querySelectorAll(".tabs button").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("on", x === b));
    document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("on", p.id === b.dataset.tab));
  }));

// ---------- Place search ----------
const placeInput = $("#place");
const placeList = $("#place-list");
const form = $("#birth");
placeInput.addEventListener("input", async () => {
  const q = placeInput.value.trim();
  if (!q) { placeList.innerHTML = ""; return; }
  const res = await fetch(`/api/places?q=${encodeURIComponent(q)}`).then((r) => r.json());
  placeList.innerHTML = res.map((p, i) =>
    `<li data-i="${i}">${esc(lang === "ta" ? p.name_ta : p.name_en)} <small>(${esc(p.name_en)})</small></li>`).join("");
  placeList.querySelectorAll("li").forEach((li) => li.addEventListener("click", () => {
    const p = res[li.dataset.i];
    placeInput.value = lang === "ta" ? p.name_ta : p.name_en;
    form.lat.value = p.lat; form.lon.value = p.lon; form.tz.value = p.tz;
    placeList.innerHTML = "";
  }));
});
document.addEventListener("click", (e) => { if (!e.target.closest(".place")) placeList.innerHTML = ""; });

// ---------- Horoscope ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(form);
  submitBirth({
    name: f.get("name"), date: f.get("date"), time: f.get("time"), place: f.get("place"),
    lat: parseFloat(f.get("lat")), lon: parseFloat(f.get("lon")), tz: f.get("tz"),
  });
});

async function submitBirth(b) {
  lastBirth = b;
  const err = $("#birth-err");
  err.hidden = true;
  try {
    const r = await fetch("/api/chart", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...b, lang }),
    });
    if (!r.ok) throw new Error(await r.text());
    renderChart(await r.json());
  } catch (x) {
    err.textContent = t("fail"); err.hidden = false;
  }
}

function chartGrid(el, boxes, names, title, sub) {
  let html = "";
  LAYOUT.forEach((sign, i) => {
    if (sign === null) {
      if (i === 5) html += `<div class="center"><b>${esc(title)}</b><small>${esc(sub)}</small></div>`;
      return;
    }
    const ps = (boxes[sign] || []).map((p) =>
      `<span class="p ${LAGNA_MARKS.includes(p) ? "lagna" : ""}">${esc(p)}</span>`).join("");
    html += `<div class="cell">${ps}<span class="sign">${esc(names[sign])}</span></div>`;
  });
  el.innerHTML = html;
}

// "23:00" -> "11:00 PM"
function ampm(hhmm) {
  const [h, m] = String(hhmm).split(":").map(Number);
  if (Number.isNaN(h)) return hhmm;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
function renderChart(d) {
  lastChart = d; $("#ai-btn-top").textContent = chatTitle(); $("#ai-btn-top").hidden = false; $("#ai-box").hidden = true; aiChatReset();
  $("#result").hidden = false;
  const s = d.summary;
  $("#summary").innerHTML = `
    <div class="title">${esc(d.name)}</div>
    <div><div class="k">${t("birth")}</div><div class="v">${esc(d.birth.date)} · ${esc(ampm(d.birth.time))} · ${esc(d.birth.weekday)}</div></div>
    <div><div class="k">${t("f_place")}</div><div class="v">${esc(d.birth.place)} (UTC+${d.birth.utc_offset})</div></div>
    <div><div class="k">${t("lagnam")}</div><div class="v">${esc(s.lagnam)}</div></div>
    <div><div class="k">${t("moon_rasi")}</div><div class="v">${esc(s.rasi)}</div></div>
    <div><div class="k">${t("star")}</div><div class="v">${esc(s.nakshatra)} · ${t("padam")} ${s.padam}</div></div>
    <div><div class="k">${t("ayan")}</div><div class="v">${esc(d.settings.ayanamsa)} ${esc(d.settings.ayanamsa_value)}</div></div>`;
  chartGrid($("#rasi-chart"), d.rasi_chart, d.rasi_names, t("rasi"), d.name);
  chartGrid($("#nav-chart"), d.navamsa_chart, d.rasi_names, t("navamsa"), d.name);
  $("#planet-table").innerHTML =
    `<tr><th>${t("h_planet")}</th><th>${t("h_rasi")}</th><th>${t("h_deg")}</th><th>${t("h_star")}</th><th>${t("h_pada")}</th><th>${t("h_nav")}</th></tr>` +
    d.planets.map((p) => `<tr><td>${esc(p.name)}${p.retrograde ? (({ ta: " (வ)", te: " (వ)", kn: " (ವ)", ml: " (വ)", hi: " (व)" })[lang] || " (R)") : ""}</td><td>${esc(p.rasi)}</td><td>${esc(p.degree)}</td><td>${esc(p.nakshatra)}</td><td>${p.padam}</td><td>${esc(p.navamsa)}</td></tr>`).join("");
  $("#balance").textContent = t("balance")(d.balance);
  const ds0 = d.dosham;
  $("#dosham").innerHTML = `<h3>${esc(ds0.title)}</h3>` + ds0.items.map((it) => `
    <div class="dosham dosham-${it.status}"><div class="dosham-head"><b>${esc(it.name)}</b><span class="dosham-badge">${esc(it.status_text)}</span></div>
      <ul>${it.reasons.map((r) => `<li>${esc(r)}</li>`).join("")}${it.cancellations.map((r) => `<li class="ok">✓ ${esc(r)}</li>`).join("")}</ul></div>`).join("")
    + `<p class="dosham-note">⚠ ${esc(ds0.note)}</p>`;
  renderExtrasChart(d);
  renderVargaPredictions(d);
  const areas = (list) => `<div class="areas">${list.map((a) =>
    `<div class="area area-${a.key}"><div class="k">${esc(a.label)}</div><p>${esc(a.text)}</p></div>`).join("")}</div>`;
  const fc = d.forecast;
  let lastDasa = null;
  $("#forecast-range").textContent = `${fc.from} → ${fc.to}`;
  $("#forecast").innerHTML = fc.periods.map((p) => {
    const ds = d.dasas.find((x) => x.lord === p.dasa && x.end > fc.from);
    const head = p.dasa !== lastDasa ? `<h4 class="fc-dasa">${esc(p.dasa)} (${ds.years} ${t("years")}) <small>${esc(ds.start)} → ${esc(ds.end)}</small></h4>
      <p class="fc-dasa-text">${esc(ds.text)}</p>${areas(ds.details)}` : "";
    lastDasa = p.dasa;
    return `${head}<div class="fc-item ${p.current ? "now" : ""}">
      <div class="fc-when"><b>${esc(p.dasa)} / ${esc(p.lord)}${p.current ? ` <span class="badge">${t("now")}</span>` : ""}</b>
        <span>${esc(p.start)} → ${esc(p.end)}</span></div>
      <p>${esc(p.text.split(": ").slice(1).join(": ") || p.text)}</p>
      <details ${p.current ? "open" : ""}><summary>${t("more_detail")}</summary>${areas(p.details)}</details></div>`;
  }).join("");
  $("#dasas").innerHTML = d.dasas.map((ds) => `
    <details class="dasa ${ds.current ? "now" : ""}" ${ds.current ? "open" : ""}>
      <summary><span>${esc(ds.lord)} (${ds.years} ${t("years")})${ds.current ? `<span class="badge">${t("now")}</span>` : ""}</span>
        <span>${esc(ds.start)} → ${esc(ds.end)}</span></summary>
      <p>${esc(ds.text)}</p>
      <details class="dasa-areas"><summary>${t("more_detail")}</summary>${areas(ds.details)}</details>
      ${ds.bhuktis.map((b) => `<div class="bhukti ${b.current ? "now" : ""}">
        <span>${esc(ds.lord)} / ${esc(b.lord)}${b.current ? `<span class="badge">${t("now")}</span>` : ""}</span>
        <span>${esc(b.start)} → ${esc(b.end)}</span>
        <small class="bh-text">${esc(b.text.split(": ").slice(1).join(": ") || b.text)}</small></div>`).join("")}
    </details>`).join("");
  $("#disclaimer").textContent = d.disclaimer;
  $("#result").scrollIntoView({ behavior: "smooth" });
}

$("#pdf-btn").addEventListener("click", async () => {
  if (!lastBirth) return;
  const btn = $("#pdf-btn");
  btn.disabled = true; btn.textContent = t("pdf_wait");
  try {
    const r = await fetch("/api/chart/pdf", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lastBirth, lang }),
    });
    if (r.status === 429) { alert(t("too_many")); throw null; }
    if (!r.ok) throw new Error();
    const url = URL.createObjectURL(await r.blob());
    const a = document.createElement("a");
    a.href = url; a.download = `jadagam-${lastBirth.name}.pdf`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  } catch (x) { if (x !== null) alert(t("fail")); }
  btn.disabled = false; btn.textContent = t("pdf");
});



// Future predictions from D9, D10 and the related divisional charts (engine vargaPredictions).
function renderVargaPredictions(d) {
  const box = $("#varga-pred"), V = d.varga_predictions, L = V.labels;
  const row = (p) => `<tr class="vp-${p.kind}${p.current ? " vp-now" : ""}"><td><b>${p.key ? "★ " : ""}${esc(p.dasa)} / ${esc(p.lord)}</b>${p.current ? ` <span class="badge">${esc(L.now)}</span>` : ""}<br>
    <small>${esc(p.start)} → ${esc(p.end)}<br>${esc(p.age)}</small></td><td><b class="vp-kind">${esc(p.kind_text)}</b> ${esc(p.text)}<br><small>${esc(p.why)}</small></td></tr>`;
  const head = `<tr><th>${esc(L.period)}</th><th>${esc(L.result)}</th></tr>`;
  box.innerHTML = `<div class="leaf-card"><h3>🔮 ${esc(V.title)}</h3><p class="muted">${esc(V.intro)}</p><p class="muted small">★ ${esc(L.key)}</p>
    ${V.charts.map((v, i) => `<details class="vp" ${i < 2 ? "open" : ""}><summary><span><b>${esc(v.label)}</b> · ${esc(v.area)}</span><span class="vp-tag vp-tag-${v.kind}">${esc(v.kind_text)}</span></summary>
      <div class="vp-top"><div class="chart vp-chart" data-i="${i}"></div><div><p><b>${esc(v.text)}</b></p>
        <ul>${v.facts.map((f) => `<li><b>${esc(f.label)}:</b> ${esc(f.text)}</li>`).join("")}</ul></div></div>
      ${v.margin ? `<p class="dosham-note">⏱ ${esc(v.margin)}</p>` : ""}
      ${v.none ? `<p class="muted">${esc(v.none)}</p>` : `<table class="vp-table">${head}${v.periods.slice(0, 8).map(row).join("")}</table>
        ${v.periods.length > 8 ? `<details class="vp-more"><summary>${esc(L.all)} (${v.periods.length})</summary><table class="vp-table">${head}${v.periods.slice(8).map(row).join("")}</table></details>` : ""}`}
    </details>`).join("")}
    <p class="dosham-note">⚠ ${esc(V.note)}</p></div>`;
  box.querySelectorAll(".vp-chart").forEach((el) => { const v = V.charts[el.dataset.i]; chartGrid(el, v.chart, d.rasi_names, v.label.split(" ")[0], d.name); });
}

// Sade Sati, Kaal Sarp, yogas, divisional charts and Ashtakavarga (engine chartExtras).
let vargaPick = 10;
function renderExtrasChart(d) {
  const box = $("#extras"), x = d.extras;
  if (!x) { box.innerHTML = ""; return; }
  const sa = x.saturn, ks = x.kaal_sarp, yg = x.yogas, av = x.ashtakavarga;
  const satHtml = `<div class="leaf-card"><h3>🪐 ${esc(sa.title)}</h3>
    ${sa.running.length ? sa.running.map((r) => `<div class="dosham dosham-present"><b>${esc(sa.now_label)}: ${esc(r.name)}</b>${r.phase ? ` · ${esc(r.phase)}` : ""}<br>${esc(r.from)} → ${esc(r.to)}</div>`).join("")
      : `<div class="dosham dosham-absent">${esc(sa.none_text)}</div>`}
    <ul>${sa.next.map((n) => `<li>${esc(sa.next_label)} ${esc(n.name)}: ${esc(n.from)} → ${esc(n.to)}</li>`).join("")}</ul>
    <details><summary>${esc(sa.life_label)}</summary><ul>${sa.life.map((b) => `<li>${esc(b.from)} → ${esc(b.to)}</li>`).join("")}</ul></details></div>`;
  const ksHtml = `<div class="leaf-card"><h3>🐍 ${esc(ks.title)}</h3>
    <div class="dosham ${ks.status === "no" ? "dosham-absent" : "dosham-present"}"><b>${esc(ks.text)}</b>${ks.type ? `<br>${esc(ks.type)}` : ""}</div>
    <p class="dosham-note">⚠ ${esc(ks.note)}</p></div>`;
  const ygHtml = `<div class="leaf-card"><h3>✨ ${esc(yg.title)}</h3>${yg.items.length ? yg.items.map((y) => `
    <div class="dosham yoga-${y.kind}${y.cancelled ? " yoga-cancel" : ""}"><b>${esc(y.name)}</b> · ${esc(y.meaning)}
      <ul>${y.reasons.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>`).join("") : `<p>${esc(yg.none)}</p>`}</div>`;
  const vHtml = `<div class="leaf-card"><h3>🔢 ${esc(x.vargas.title)}</h3>
    <select id="varga-pick">${x.vargas.list.map((v) => `<option value="${v.n}" ${v.n === vargaPick ? "selected" : ""}>${esc(v.label)}</option>`).join("")}</select>
    <div class="chart" id="varga-chart"></div></div>`;
  const avHtml = `<div class="leaf-card"><h3>📊 ${esc(av.title)}</h3><div class="chart" id="sav-chart"></div>
    <details><summary>${esc(av.total_label)}: ${av.sav.reduce((a, b) => a + b, 0)}</summary><div class="tablewrap"><table class="av"><tr><th></th>${d.rasi_names.map((r) => `<th>${esc(r.slice(0, 3))}</th>`).join("")}<th>${esc(av.total_label)}</th></tr>
      ${av.bav.map((b) => `<tr><td>${esc(b.name)}</td>${b.row.map((v) => `<td>${v}</td>`).join("")}<td><b>${b.total}</b></td></tr>`).join("")}
      <tr><td><b>SAV</b></td>${av.sav.map((v) => `<td><b>${v}</b></td>`).join("")}<td><b>${av.sav.reduce((a, b) => a + b, 0)}</b></td></tr></table></div></details>
    <p class="dosham-note">${esc(av.note)}</p></div>`;
  const tr = x.tara;
  const trHtml = tr ? `<div class="leaf-card"><h3>⭐ ${esc(tr.title)}</h3><div class="tablewrap"><table class="tara"><tr><th>${esc(tr.cols[0])}</th><th>${esc(tr.cols[1])} · ${esc(tr.cols[2])}</th><th>${esc(tr.cols[3])} · ${esc(tr.cols[4])}</th></tr>
    ${tr.rows.map((r) => `<tr class="tara-${r.kind}${r.now ? " tara-now" : ""}"><td>${r.count}</td><td><b>${esc(r.star)}</b>${r.now ? ` <span class="badge">${esc(tr.now_label)}</span>` : ""}<br><small>${esc(r.rasi)}</small></td><td><b>${esc(r.tara)}</b><br><small>${esc(r.effect)}</small></td></tr>`).join("")}</table></div>
    <p class="dosham-note">${esc(tr.note)}</p></div>` : "";
  box.innerHTML = trHtml + satHtml + ksHtml + ygHtml + `<div class="charts">${vHtml}${avHtml}</div><p class="dosham-note">⚠ ${esc(x.note)}</p>`;
  const drawV = () => { const v = x.vargas.list.find((q) => q.n === vargaPick); chartGrid($("#varga-chart"), v.chart, d.rasi_names, v.label.split(" ")[0], d.name); };
  drawV();
  $("#varga-pick").onchange = (e) => { vargaPick = +e.target.value; drawV(); };
  chartGrid($("#sav-chart"), Object.fromEntries(av.sav.map((v, i) => [i, [String(v)]])), d.rasi_names, "SAV", String(av.sav.reduce((a, b) => a + b, 0)));
  $("#sav-chart").querySelectorAll(".cell .p").forEach((el) => { const n = +el.textContent; el.classList.add(n >= 28 ? "av-hi" : "av-lo"); });
}
// ---------- Ask AI: the chart is calculated here; any AI app only explains it ----------
let lastChart = null;
const AI_TX = () => ({
  ta: ["🤖 AI ஜோதிடரிடம் கேள்", "உங்கள் ஜாதகத் தகவல் நகலெடுக்கப்பட்டது. கீழே உள்ள AI-யைத் திறந்து ஒட்டவும் (paste), பிறகு உங்கள் கேள்வியைக் கேளுங்கள்.", "இவை வெளி AI சேவைகள்; உங்கள் பிறப்பு விவரம் அவர்களுக்குச் செல்லும். AI பதில்கள் வழிகாட்டல் மட்டுமே.", "மீண்டும் நகலெடு", "Tamil"],
  en: ["🤖 Ask an AI astrologer", "Your chart details are copied. Open an AI below, paste, then ask your question.", "These are outside AI services; your birth details go to them. AI answers are guidance only.", "Copy again", "English"],
  te: ["🤖 AI జ్యోతిష్కుడిని అడగండి", "మీ జాతక వివరాలు కాపీ అయ్యాయి. క్రింది AI తెరిచి పేస్ట్ చేసి, మీ ప్రశ్న అడగండి.", "ఇవి బయటి AI సేవలు; మీ జనన వివరాలు వారికి వెళ్తాయి. AI సమాధానాలు మార్గదర్శనం మాత్రమే.", "మళ్లీ కాపీ", "Telugu"],
  kn: ["🤖 AI ಜ್ಯೋತಿಷಿಯನ್ನು ಕೇಳಿ", "ನಿಮ್ಮ ಜಾತಕ ವಿವರ ನಕಲಾಗಿದೆ. ಕೆಳಗಿನ AI ತೆರೆಯಿರಿ, ಪೇಸ್ಟ್ ಮಾಡಿ, ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ.", "ಇವು ಹೊರಗಿನ AI ಸೇವೆಗಳು; ನಿಮ್ಮ ಜನನ ವಿವರ ಅವರಿಗೆ ಹೋಗುತ್ತದೆ. AI ಉತ್ತರಗಳು ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ.", "ಮತ್ತೆ ನಕಲಿಸಿ", "Kannada"],
  ml: ["🤖 AI ജ്യോതിഷിയോട് ചോദിക്കുക", "നിങ്ങളുടെ ജാതക വിവരങ്ങൾ പകർത്തി. താഴെയുള്ള AI തുറന്ന് പേസ്റ്റ് ചെയ്ത് ചോദ്യം ചോദിക്കുക.", "ഇവ പുറത്തുള്ള AI സേവനങ്ങളാണ്; നിങ്ങളുടെ ജനന വിവരങ്ങൾ അവർക്ക് പോകും. AI ഉത്തരങ്ങൾ മാർഗ്ഗനിർദ്ദേശം മാത്രം.", "വീണ്ടും പകർത്തുക", "Malayalam"],
  hi: ["🤖 AI ज्योतिषी से पूछें", "आपकी कुंडली का विवरण कॉपी हो गया। नीचे AI खोलें, पेस्ट करें, फिर अपना प्रश्न पूछें।", "ये बाहरी AI सेवाएँ हैं; आपका जन्म विवरण उन्हें जाएगा। AI के उत्तर केवल मार्गदर्शन हैं।", "फिर से कॉपी करें", "Hindi"],
})[lang] || null;
function aiPrompt(d) {
  const L = AI_TX()[4];
  const cur = d.dasas.find((x) => x.current), bh = cur?.bhuktis.find((b) => b.current);
  const lines = [
    `You are a careful South Indian (Tamil) Vedic astrologer. Below is a birth chart already calculated by the TRIVISTA site (sidereal, ${d.settings.ayanamsa} ayanamsa, Swiss Ephemeris).`,
    "Rules: use ONLY this data; never recalculate positions or dates; if the data does not answer a question, say so. Name the chart factors behind each answer.",
    "Give guidance, not certainty; no medical, legal or financial advice; suggest simple traditional remedies only (prayer, temple visit, charity).",
    `Answer in ${L}. First give a short reading of the lagnam, Moon rasi, star and current dasa/bhukti, then wait for my questions.`,
    "", `Name: ${d.name}`, `Birth: ${d.birth.date} ${d.birth.time} (${d.birth.weekday}), ${d.birth.place}, UTC+${d.birth.utc_offset}`,
    `Lagnam: ${d.summary.lagnam} | Moon rasi: ${d.summary.rasi} | Star: ${d.summary.nakshatra} pada ${d.summary.padam}`,
    "Planets (rasi, degree, star, pada, navamsa):",
    ...d.planets.map((p) => `- ${p.name}${p.retrograde ? " (R)" : ""}: ${p.rasi} ${p.degree}, ${p.nakshatra} ${p.padam}, navamsa ${p.navamsa}`),
    `Dasa balance at birth: ${t("balance")(d.balance)}`,
    `Current: ${cur ? `${cur.lord} dasa (${cur.start} to ${cur.end})` : "-"}${bh ? `, ${bh.lord} bhukti (${bh.start} to ${bh.end})` : ""}`,
    "Coming periods:", ...d.forecast.periods.slice(0, 12).map((p) => `- ${p.dasa}/${p.lord}: ${p.start} to ${p.end}`),
    "Dosham check:", ...d.dosham.items.map((it) => `- ${it.name}: ${it.status_text}${it.reasons.length ? " (" + it.reasons.join("; ") + ")" : ""}${it.cancellations.length ? " cancellations: " + it.cancellations.join("; ") : ""}`),
  ];
  return lines.join("\n");
}
$("#ai-btn-top").addEventListener("click", () => {
  $("#ai-chat").scrollIntoView({ behavior: "smooth" });
});
$("#ai-btn").addEventListener("click", async () => {
  if (!lastChart) return;
  const x = AI_TX(), text = aiPrompt(lastChart), box = $("#ai-box");
  const copy = async () => { try { await navigator.clipboard.writeText(text); } catch (e) { /* shown in the box */ } };
  await copy();
  const q = encodeURIComponent(text.length < 6000 ? text : "");
  box.hidden = false;
  box.innerHTML = `<p><b>✓ ${esc(x[1])}</b></p>
    <div class="row small"><a class="primary" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${q}">ChatGPT</a>
      <a class="primary" target="_blank" rel="noopener" href="https://claude.ai/new?q=${q}">Claude</a>
      <a class="primary" target="_blank" rel="noopener" href="https://gemini.google.com/app">Gemini</a>
      <button class="ghost" id="ai-copy">${esc(x[3])}</button></div>
    <textarea readonly rows="6" style="width:100%">${esc(text)}</textarea><p class="muted small">⚠ ${esc(x[2])}</p>`;
  $("#ai-copy").onclick = copy;
});

// ---------- Question box: answered in the browser by ask-ui.js, with no token or limit. When the TRIVISTA AI
// worker address (worker/trivista-ai.js) is set, the AI answers first and ask-ui.js takes over if it fails. ----------
const TRIVISTA_AI_URL = "";
const CHAT_TX = {
  ta: { title: "🤖 TRIVISTA AI ஜோதிடர்", ph: "உங்கள் கேள்வியை எழுதுங்கள்…", send: "அனுப்பு", wait: "யோசிக்கிறது…", you: "நீங்கள்",
    limit: "இன்றைய இலவச AI அளவு முடிந்தது. இந்தப் பதில் ஜாதகக் கணக்கிலிருந்து:", fail: "AI இப்போது பதில் தரவில்லை. இந்தப் பதில் ஜாதகக் கணக்கிலிருந்து:",
    note: "பதில் தயாரிக்க உங்கள் கேள்வியும் ஜாதகக் கணக்கும் Cloudflare AI சேவைக்கு அனுப்பப்படும்; பெயர், பிறந்த தேதி, நேரம், இடம் அனுப்பப்படாது. TRIVISTA எதையும் சேமிப்பதில்லை. AI தவறு செய்யலாம்; பதில்கள் வழிகாட்டல் மட்டுமே.",
    q: ["என் தொழில் எப்படி இருக்கும்?", "திருமணம் எப்போது நடக்கும்?", "இப்போதைய தசை-புக்தி பலன் என்ன?", "எனக்கு ஏற்ற பரிகாரம் என்ன?"] },
  en: { title: "🤖 TRIVISTA AI astrologer", ph: "Type your question…", send: "Send", wait: "Thinking…", you: "You",
    limit: "Today's free AI limit is used up. This answer comes from the chart calculation:", fail: "The AI did not answer just now. This answer comes from the chart calculation:",
    note: "To make an answer, your question and chart results go to Cloudflare's AI service; your name and birth date, time and place are not sent. TRIVISTA saves nothing. AI can make mistakes; answers are guidance only.",
    q: ["How will my career go?", "When will I marry?", "What does my current dasa-bhukti bring?", "Which remedy suits me?"] },
  te: { title: "🤖 TRIVISTA AI జ్యోతిష్కుడు", ph: "మీ ప్రశ్న రాయండి…", send: "పంపు", wait: "ఆలోచిస్తోంది…", you: "మీరు",
    limit: "నేటి ఉచిత AI పరిమితి ముగిసింది. ఈ సమాధానం జాతక గణన నుండి:", fail: "AI ఇప్పుడు సమాధానం ఇవ్వలేదు. ఈ సమాధానం జాతక గణన నుండి:",
    note: "సమాధానం కోసం మీ ప్రశ్న, జాతక గణన Cloudflare AI సేవకు వెళ్తాయి; పేరు, పుట్టిన తేదీ, సమయం, స్థలం పంపబడవు. TRIVISTA ఏదీ సేవ్ చేయదు. AI తప్పులు చేయవచ్చు; సమాధానాలు మార్గదర్శనం మాత్రమే.",
    q: ["నా వృత్తి ఎలా ఉంటుంది?", "వివాహం ఎప్పుడు?", "ప్రస్తుత దశ-భుక్తి ఫలితం ఏమిటి?", "నాకు తగిన పరిహారం ఏమిటి?"] },
  kn: { title: "🤖 TRIVISTA AI ಜ್ಯೋತಿಷಿ", ph: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ…", send: "ಕಳುಹಿಸಿ", wait: "ಯೋಚಿಸುತ್ತಿದೆ…", you: "ನೀವು",
    limit: "ಇಂದಿನ ಉಚಿತ AI ಮಿತಿ ಮುಗಿದಿದೆ. ಈ ಉತ್ತರ ಜಾತಕ ಲೆಕ್ಕದಿಂದ:", fail: "AI ಈಗ ಉತ್ತರಿಸಲಿಲ್ಲ. ಈ ಉತ್ತರ ಜಾತಕ ಲೆಕ್ಕದಿಂದ:",
    note: "ಉತ್ತರಕ್ಕಾಗಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಮತ್ತು ಜಾತಕ ಲೆಕ್ಕ Cloudflare AI ಸೇವೆಗೆ ಹೋಗುತ್ತವೆ; ಹೆಸರು, ಹುಟ್ಟಿದ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ ಕಳುಹಿಸುವುದಿಲ್ಲ. TRIVISTA ಏನನ್ನೂ ಉಳಿಸುವುದಿಲ್ಲ. AI ತಪ್ಪು ಮಾಡಬಹುದು; ಉತ್ತರಗಳು ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ.",
    q: ["ನನ್ನ ವೃತ್ತಿ ಹೇಗಿರುತ್ತದೆ?", "ಮದುವೆ ಯಾವಾಗ?", "ಈಗಿನ ದಶೆ-ಭುಕ್ತಿ ಫಲ ಏನು?", "ನನಗೆ ಸೂಕ್ತ ಪರಿಹಾರ ಯಾವುದು?"] },
  ml: { title: "🤖 TRIVISTA AI ജ്യോതിഷി", ph: "നിങ്ങളുടെ ചോദ്യം എഴുതുക…", send: "അയയ്ക്കുക", wait: "ചിന്തിക്കുന്നു…", you: "നിങ്ങൾ",
    limit: "ഇന്നത്തെ സൗജന്യ AI പരിധി കഴിഞ്ഞു. ഈ മറുപടി ജാതക കണക്കിൽ നിന്ന്:", fail: "AI ഇപ്പോൾ മറുപടി തന്നില്ല. ഈ മറുപടി ജാതക കണക്കിൽ നിന്ന്:",
    note: "മറുപടിക്കായി നിങ്ങളുടെ ചോദ്യവും ജാതക കണക്കും Cloudflare AI സേവനത്തിലേക്ക് പോകും; പേര്, ജനന തീയതി, സമയം, സ്ഥലം അയയ്ക്കില്ല. TRIVISTA ഒന്നും സൂക്ഷിക്കുന്നില്ല. AI-ക്ക് തെറ്റുപറ്റാം; മറുപടികൾ മാർഗ്ഗനിർദ്ദേശം മാത്രം.",
    q: ["എന്റെ തൊഴിൽ എങ്ങനെയാകും?", "വിവാഹം എപ്പോൾ?", "ഇപ്പോഴത്തെ ദശ-അപഹാര ഫലം എന്ത്?", "എനിക്ക് യോജിച്ച പരിഹാരം എന്ത്?"] },
  hi: { title: "🤖 TRIVISTA AI ज्योतिषी", ph: "अपना प्रश्न लिखें…", send: "भेजें", wait: "सोच रहा है…", you: "आप",
    limit: "आज की मुफ़्त AI सीमा समाप्त हो गई। यह उत्तर कुंडली की गणना से है:", fail: "AI ने अभी उत्तर नहीं दिया। यह उत्तर कुंडली की गणना से है:",
    note: "उत्तर के लिए आपका प्रश्न और कुंडली की गणना Cloudflare AI सेवा को जाती है; नाम, जन्म तिथि, समय और स्थान नहीं भेजे जाते। TRIVISTA कुछ नहीं सहेजता। AI से गलती हो सकती है; उत्तर केवल मार्गदर्शन हैं।",
    q: ["मेरा करियर कैसा रहेगा?", "मेरा विवाह कब होगा?", "वर्तमान दशा-अंतर्दशा का फल क्या है?", "मेरे लिए कौन सा उपाय ठीक है?"] },
};
let chatLog = [];
const askText = (k) => ASK_TX[k][Math.max(0, ASK_LANGS.indexOf(lang))];
const chatTitle = () => (TRIVISTA_AI_URL ? (CHAT_TX[lang] || CHAT_TX.en).title : askText("title"));
function aiChatReset() {
  const box = $("#ai-chat");
  chatLog = []; askState = { topic: null, shown: 0 };
  if (!lastChart) { box.hidden = true; return; }
  const c = CHAT_TX[lang] || CHAT_TX.en;
  box.hidden = false;
  box.innerHTML = `<h3>${chatTitle()}</h3><div class="chat-log" id="chat-log"></div>
    <div class="tagrow">${c.q.map((q) => `<button class="tag" data-q="${esc(q)}">${esc(q)}</button>`).join("")}<button class="tag" data-q="${esc(askText("more"))}">${esc(askText("more"))} ▸</button></div>
    <form class="chat-form" id="chat-form"><input id="chat-in" maxlength="400" placeholder="${esc(c.ph)}" autocomplete="off"><button class="primary" id="chat-send">${c.send}</button></form>
    <p class="muted small">⚠ ${esc(TRIVISTA_AI_URL ? c.note : askText("note"))}</p>`;
  box.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => aiAsk(b.dataset.q)));
  $("#chat-form").onsubmit = (e) => { e.preventDefault(); const v = $("#chat-in").value.trim(); if (v) { $("#chat-in").value = ""; aiAsk(v); } };
}
function drawChat(pending) {
  const c = CHAT_TX[lang] || CHAT_TX.en;
  $("#chat-log").innerHTML = chatLog.map((m) => `<div class="msg ${m.role}">${m.role === "user" ? `<b>${c.you}:</b> ` : ""}${esc(m.content).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>")}</div>`).join("")
    + (pending ? `<div class="msg assistant muted">${c.wait}</div>` : "");
  const log = $("#chat-log"), asked = [...log.querySelectorAll(".msg.user")].at(-1);   // show a long answer from its start
  log.scrollTop = asked ? asked.offsetTop - log.offsetTop : 1e9;
}
// What the AI gets: calculated chart results only. Name and birth date, time and place stay in the browser.
function aiFacts(d) {
  const cur = d.dasas.find((x) => x.current), bh = cur?.bhuktis.find((b) => b.current);
  return [
    `Today: ${new Date().toLocaleDateString("en-CA")}`,
    `Lagnam: ${d.summary.lagnam} | Moon rasi: ${d.summary.rasi} | Star: ${d.summary.nakshatra} pada ${d.summary.padam}`,
    "Planets (rasi, degree, star, pada, navamsa):",
    ...d.planets.map((p) => `- ${p.name}${p.retrograde ? " (R)" : ""}: ${p.rasi} ${p.degree}, ${p.nakshatra} ${p.padam}, navamsa ${p.navamsa}`),
    `Current: ${cur ? `${cur.lord} dasa (until ${cur.end})` : "-"}${bh ? `, ${bh.lord} bhukti (${bh.start} to ${bh.end})` : ""}`,
    "Coming periods:", ...d.forecast.periods.slice(0, 12).map((p) => `- ${p.dasa}/${p.lord}: ${p.start} to ${p.end}${p.age ? ` (${p.age})` : ""}`),
    "Dosham check:", ...d.dosham.items.map((it) => `- ${it.name}: ${it.status_text}`),
  ].join("\n");
}
async function aiAsk(q) {
  const c = CHAT_TX[lang] || CHAT_TX.en, btn = $("#chat-send"), log = chatLog;
  if (btn.disabled) return;
  const own = askAnswer(q), ask = { role: "user", content: q };   // the site's own reading: facts for the AI, and the fallback
  log.push(ask);
  // Lifespan and self-harm questions always get the fixed, careful reply.
  if (!TRIVISTA_AI_URL || askTopics(q)[0] === "life") { ask.local = true; log.push({ role: "assistant", content: own, local: true }); drawChat(false); return; }
  drawChat(true); btn.disabled = true;
  let reply = "", why = c.fail;
  try {
    const r = await fetch(TRIVISTA_AI_URL, { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(40000),
      body: JSON.stringify({ lang, chart: aiFacts(lastChart), reading: own === askText("unknown") ? "" : own,
        messages: log.filter((m) => !m.local).slice(-5).map(({ role, content }) => ({ role, content })) }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.reply) reply = j.reply;
    else if (j.error === "limit") why = c.limit;
  } catch (e) { /* offline or timed out: the site's own reading is shown */ }
  if (log !== chatLog) return;   // a new jadagam was opened while waiting
  if (reply) log.push({ role: "assistant", content: reply });
  else { ask.local = true; log.push({ role: "assistant", content: `${why}\n${own}`, local: true }); }
  btn.disabled = false; drawChat(false);
}
// ---------- Porutham ----------
let lists = null;
async function fillMatchSelects() {
  lists = await fetch(`/api/lists?lang=${lang}`).then((r) => r.json());
  const opt0 = `<option value="">${t("choose")}</option>`;
  document.querySelectorAll(".star-select").forEach((sel) => {
    const v = sel.value;
    sel.innerHTML = opt0 + lists.nakshatra.map((n, i) => `<option value="${i}">${esc(n)}</option>`).join("");
    sel.value = v;
  });
  document.querySelectorAll(".rasi-select").forEach((sel) => {
    const v = sel.value;
    sel.innerHTML = opt0 + lists.rasi.map((n, i) => `<option value="${i}">${esc(n)}</option>`).join("");
    sel.value = v;
  });
  document.querySelectorAll(".city-select").forEach((sel) => {
    const v = sel.value || "0";
    sel.innerHTML = cities.map((c, i) => `<option value="${i}">${esc(lang === "ta" ? c.name_ta : c.name_en)}</option>`).join("");
    sel.value = v;
  });
}

function personFrom(f, who) {
  const p = { name: f.get(`${who}_name`) };
  const star = f.get(`${who}_star`), rasi = f.get(`${who}_rasi`);
  if (star !== "" && rasi !== "") return { ...p, nakshatra: +star, rasi: +rasi };
  const c = cities[f.get(`${who}_city`) || 0];
  return { ...p, date: f.get(`${who}_date`), time: f.get(`${who}_time`), lat: c.lat, lon: c.lon, tz: c.tz };
}

let lastMatch = null;
$("#match").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  lastMatch = { girl: personFrom(f, "girl"), boy: personFrom(f, "boy") };
  runMatch();
});

async function runMatch() {
  if (!lastMatch) return;
  const err = $("#match-err"); err.hidden = true;
  const r = await fetch("/api/porutham", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lastMatch, lang }),
  });
  if (!r.ok) {
    let msg = t("fail");
    try { const j = await r.json(); if (typeof j.detail === "string") msg = j.detail; } catch (x) {}
    err.textContent = msg; err.hidden = false; return;
  }
  const d = await r.json();
  const cls = (sc) => (sc === 2 ? "ok" : sc === 1 ? "mid" : "bad");
  const box = $("#match-result");
  box.hidden = false;
  box.innerHTML = `
    <div class="score"><span class="big">${d.matched}/${d.total}</span>
      <span>${t("matched")}</span>
      <strong class="${d.verdict_key === "good" ? "ok" : d.verdict_key === "average" ? "mid" : "bad"}">${esc(d.verdict)}</strong></div>
    <p>${t("girl")}: <b>${esc(d.girl.name)}</b> · ${esc(d.girl.nakshatra)} · ${esc(d.girl.rasi)}<br>
       ${t("boy")}: <b>${esc(d.boy.name)}</b> · ${esc(d.boy.nakshatra)} · ${esc(d.boy.rasi)}</p>
    <div class="table-wrap"><table><tr><th>${t("porutham")}</th><th>${t("result")}</th></tr>
      ${d.items.map((i) => `<tr><td>${esc(i.name)}${i.critical ? ` <span class="badge">${t("critical")}</span>` : ""}</td>
        <td class="${cls(i.score)}">${esc(i.result)}</td></tr>`).join("")}</table></div>
    ${d.ashtakoota ? `<h3>${esc(d.ashtakoota.title)}</h3>
      <div class="score"><span class="big">${d.ashtakoota.total}/36</span><strong class="${d.ashtakoota.ok ? "ok" : "bad"}">${esc(d.ashtakoota.verdict)}</strong></div>
      <div class="table-wrap"><table>${d.ashtakoota.items.map((i) => `<tr><td>${esc(i.name)}</td>
        <td class="${i.score === i.max ? "ok" : i.score === 0 ? "bad" : "mid"}">${i.score} / ${i.max}</td></tr>`).join("")}</table></div>` : ""}
    <p class="disclaimer">${esc(d.disclaimer)}</p>`;
  box.scrollIntoView({ behavior: "smooth" });
}

// ---------- Numerology ----------
let lastNum = null;
$("#numero").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  lastNum = { name: f.get("name"), birth: f.get("birth") };
  runNum();
});

async function runNum() {
  if (!lastNum) return;
  const err = $("#num-err"); err.hidden = true;
  const r = await fetch(`/api/numerology?name=${encodeURIComponent(lastNum.name)}&birth=${lastNum.birth}&lang=${lang}`);
  if (!r.ok) { err.textContent = t("fail"); err.hidden = false; return; }
  const d = await r.json();
  const box = $("#num-result");
  box.hidden = false;
  const fitCls = d.fit === "good" ? "ok" : d.fit === "average" ? "mid" : "bad";
  box.innerHTML = `
    <div class="pgrid">
      <div><div class="k">${t("name_no")}</div><div class="v">${d.name_number} · ${esc(d.planet_names.name)} <small class="muted">(${t("compound")} ${d.compound})</small></div></div>
      <div><div class="k">${t("birth_no")}</div><div class="v">${d.birth_number} · ${esc(d.planet_names.birth)}</div></div>
      <div><div class="k">${t("destiny_no")}</div><div class="v">${d.destiny_number} · ${esc(d.planet_names.destiny)}</div></div>
    </div>
    <p class="${fitCls}"><b>${esc(d.fit_text)}</b></p>
    <h3>${t("letter_values")}</h3>
    <div class="letters">${d.breakdown.map((b) => `<span>${esc(b.letter)}<small>${b.value}</small></span>`).join("")}</div>
    <h3>${t("good_nos")}: ${d.suggested_name_numbers.join(", ")}</h3>
    <p>${t("good_letters")}:</p>
    <div>${Object.entries(d.lucky_letters).map(([n, ls]) => `<div><b>${n}</b>: ${ls.join(" ")}</div>`).join("")}</div>`;
}

// ---------- Today ----------
async function fillCities() {
  const sel = $("#city");
  const keep = sel.value || "0";
  const all = await fetch("/api/places?q=&limit=50").then((r) => r.json());
  cities = all;
  sel.innerHTML = cities.map((c, i) => `<option value="${i}">${esc(lang === "ta" ? c.name_ta : c.name_en)}</option>`).join("");
  sel.value = keep;
}

function cityParams() {
  const c = cities[$("#city").value || 0] || { lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata" };
  return `lat=${c.lat}&lon=${c.lon}&tz=${encodeURIComponent(c.tz)}&lang=${lang}`;
}

const untilText = (name, end) => lang !== "en" ? `${name} · ${end} ${t("until")}` : `${name} · ${t("until")} ${end}`;

async function loadToday() {
  if (!cities.length) await fillCities();
  const dt = $("#today-date").value;
  const card = $("#today-card");
  card.innerHTML = `<p class="muted">${t("loading")}</p>`;
  const p = await fetch(`/api/panchang?${cityParams()}${dt ? `&date=${dt}` : ""}`).then((r) => r.json());
  const item = (k, v, warn) => `<div class="${warn ? "warn" : ""}"><div class="k">${t(k)}</div><div class="v">${esc(v)}</div></div>`;
  card.innerHTML = `<h2>${esc(p.tamil_month)} ${p.tamil_day} · ${esc(p.weekday)} <small class="muted">(${esc(p.date)})</small></h2>
    ${p.year ? `<p class="year-name">${esc(p.year)}</p>` : ""}
    <div class="pgrid">
      ${item("sunrise", p.sunrise)}${item("sunset", p.sunset)}
      ${item("paksha", p.paksha)}${item("tithi", untilText(p.tithi, p.tithi_end))}
      ${item("nakshatra", untilText(p.nakshatra, p.nakshatra_end))}
      ${item("yoga", p.yoga)}${item("karana", p.karana)}
      ${item("rahu", p.rahu_kalam, true)}${item("yama", p.yamagandam, true)}${item("kuligai", p.kuligai, true)}
    </div>
    ${p.festivals.length ? `<div class="fest">${p.festivals.map((f, k) => `${p.fkeys?.[k] ? ficon(p.fkeys[k])[1] + " " : ""}${esc(f)}`).join(" · ")}</div>` : ""}
    `;
  renderExtras(p);
  loadTransits(dt);
}
function renderExtras(p) {
  const box = $("#today-extra");
  if (!p.gowri) { box.hidden = true; return; }
  const L = p.labels;
  const rows = (list) => list.map((g) => `<tr class="${g.good ? "good" : "bad"}"><td>${esc(g.name)}</td><td>${esc(g.start)} – ${esc(g.end)}</td></tr>`).join("");
  box.innerHTML = `<h3>${esc(L.nalla)}</h3><div class="nalla">${p.nalla_neram.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
    <h3>${esc(L.gowri)}</h3>
    <div class="gowri"><table><tr><th colspan="2">${esc(L.day)}</th></tr>${rows(p.gowri.day)}</table>
      <table><tr><th colspan="2">${esc(L.night)}</th></tr>${rows(p.gowri.night)}</table></div>
    <details class="horai" open><summary>${esc(L.horai)}</summary>
      ${[false, true].map((night) => `<h4>${esc(night ? L.night : L.day)}</h4><div class="horai-grid">${p.horai.filter((h) => h.night === night).map((h) => {
        const now = Date.now() >= h.from_ms && Date.now() < h.to_ms;
        return `<div class="${h.good ? "good" : ""} ${now ? "now" : ""}"><b>${esc(h.name)}${now ? ` <span class="badge">${t("now")}</span>` : ""}</b>
          <span>${esc(h.start)} – ${esc(h.end)}</span><small>${esc(h.use)}</small></div>`; }).join("")}</div>`).join("")}
    </details>
    ${p.special ? `<h3>${esc(L.special)}</h3><div class="special-grid">
      <div><b>${esc(L.brahma)}</b><span>${esc(p.special.brahma)}</span></div>
      <div><b>${esc(L.abhijit)}</b><span>${esc(p.special.abhijit)}</span></div>
      <div><b>${esc(L.moonrise)}</b><span>${esc(p.special.moonrise)}</span></div>
      <div><b>${esc(L.moonset)}</b><span>${esc(p.special.moonset)}</span></div>
      <div><b>${esc(L.ayana)}</b><span>${esc(p.special.ayana)}</span></div>
      <div><b>${esc(L.ghati)}</b><span id="ghati-clock" data-sr="${p.special.sunrise_ms}" data-nsr="${p.special.next_sunrise_ms}">—</span></div>
      ${p.special.yogas.length ? `<div class="good"><b>${esc(L.yogas)}</b><span>${p.special.yogas.map(esc).join(", ")}</span></div>` : ""}
      ${p.special.panchak ? `<div class="bad"><b>⚠</b><span>${esc(L.panchak)}</span></div>` : ""}</div>` : ""}
    ${p.choghadiya ? `<details class="horai"><summary>${esc(L.chog)}</summary>
      ${[["day", L.day], ["night", L.night]].map(([k, lab]) => `<h4>${esc(lab)}</h4><div class="horai-grid">${p.choghadiya[k].map((h) => {
        const now = Date.now() >= h.from_ms && Date.now() < h.to_ms;
        return `<div class="${h.good ? "good" : h.mid ? "" : "badc"} ${now ? "now" : ""}"><b>${esc(h.name)}${now ? ` <span class="badge">${t("now")}</span>` : ""}</b><span>${esc(h.start)} – ${esc(h.end)}</span></div>`; }).join("")}</div>`).join("")}
    </details>` : ""}`;
  box.hidden = false;
  tickGhati();
}
// Live ghati · vighati clock: a day (sunrise to sunrise) is 60 ghati; one ghati is 60 vighati.
let ghatiTimer = null;
function tickGhati() {
  clearInterval(ghatiTimer);
  const el = $("#ghati-clock"); if (!el) return;
  const sr = +el.dataset.sr, nsr = +el.dataset.nsr;
  const draw = () => { const now = Date.now(); if (now < sr || now > nsr) { el.textContent = "—"; return; }
    const g = (now - sr) / (nsr - sr) * 60, gi = Math.floor(g), v = Math.floor((g - gi) * 60);
    el.textContent = `${gi} : ${String(v).padStart(2, "0")}`; };
  draw(); ghatiTimer = setInterval(draw, 4000);
}
let transitKey = null;
async function loadTransits(dt) {
  const key = `${lang}|${dt || ""}`;
  if (key === transitKey) return;
  transitKey = key;
  const box = $("#transit-card");
  const d = await fetch(`/api/transits?lang=${lang}${dt ? `&date=${dt}` : ""}`).then((r) => r.json());
  box.innerHTML = `<h3>${esc(d.title)}</h3><div class="table-wrap"><table class="transits">${d.items.map((x) =>
    `<tr class="${x.past ? "past" : ""}"><td>${esc(x.date)}</td><td><b>${esc(x.planet)}</b></td><td>${esc(x.from)} → ${esc(x.to)}${x.retro ? " ↺" : ""}</td></tr>`).join("")}</table></div>`;
  box.hidden = false;
}
$("#city").addEventListener("change", () => { loadToday(); loadMonth(); });
$("#today-date").addEventListener("change", loadToday);

// ---------- Month calendar ----------
// Coloured symbols for festival and vratham days.
const FICON = [
  [/^pournami$/, "🌕", "#f6d55c"], [/^amavasai$/, "🌑", "#34495e"], [/sashti|karthigai$|krithigai|thaipusam|uthiram|visakam/, "🦚", "#e67e22"],
  [/ekadasi|vaikunta/, "🐚", "#3498db"], [/pradosham|sivaratri|shivaratri/, "🔱", "#8e44ad"], [/sankatahara|vinayaka|ganesh/, "🐘", "#27ae60"],
  [/deepavali|deepam|diwali|naraka/, "🪔", "#e74c3c"], [/pongal|sankranti|makar/, "🌾", "#d35400"], [/new_year|ugadi|vishu|gudi/, "🎉", "#16a085"],
  [/navaratri|dasara|durga|vijaya/, "🪷", "#c0392b"], [/rama|krishna|janmashtami|onam|holi/, "🙏", "#2980b9"], [/kari_naal/, "⚫", "#7f8c8d"],
  [/vasthu/, "🏠", "#16a085"], [/republic|independence|gandhi|ambedkar|may_day/, "🇮🇳", "#ecf0f1"], [/christmas|easter|good_friday/, "✝️", "#ecf0f1"],
  [/ramzan|bakrid|muharram|milad/, "🌙", "#ecf0f1"], [/.*/, "✨", "#f39c12"],
];
const ficon = (k) => FICON.find(([re]) => re.test(k));
const LEGEND = {
  ta: ["பௌர்ணமி", "அமாவாசை", "முருகன் (சஷ்டி, கிருத்திகை)", "ஏகாதசி", "சிவன் (பிரதோஷம், சிவராத்திரி)", "விநாயகர் (சங்கடஹர)", "தீபம்", "பொங்கல்", "புத்தாண்டு", "நவராத்திரி", "பிற பண்டிகை", "கரி நாள்", "வாஸ்து நாள்", "தேசிய விடுமுறை", "கிறிஸ்தவ", "இஸ்லாமிய"],
  en: ["Pournami", "Amavasai", "Murugan (Sashti, Krithigai)", "Ekadasi", "Shiva (Pradosham, Sivaratri)", "Ganesha (Sankatahara)", "Deepam", "Pongal / Sankranti", "New year", "Navaratri", "Other festival", "Kari naal", "Vasthu naal", "National holiday", "Christian", "Islamic"],
  te: ["పౌర్ణమి", "అమావాస్య", "సుబ్రహ్మణ్య (షష్ఠి)", "ఏకాదశి", "శివుడు (ప్రదోషం, శివరాత్రి)", "వినాయకుడు (సంకష్టి)", "దీపం", "సంక్రాంతి", "ఉగాది / కొత్త సంవత్సరం", "నవరాత్రి", "ఇతర పండుగ", "కరి నాళ్", "వాస్తు", "జాతీయ సెలవు", "క్రైస్తవ", "ఇస్లామిక్"],
  kn: ["ಹುಣ್ಣಿಮೆ", "ಅಮಾವಾಸ್ಯೆ", "ಸುಬ್ರಹ್ಮಣ್ಯ (ಷಷ್ಠಿ)", "ಏಕಾದಶಿ", "ಶಿವ (ಪ್ರದೋಷ, ಶಿವರಾತ್ರಿ)", "ಗಣೇಶ (ಸಂಕಷ್ಟಿ)", "ದೀಪ", "ಸಂಕ್ರಾಂತಿ", "ಯುಗಾದಿ / ಹೊಸ ವರ್ಷ", "ನವರಾತ್ರಿ", "ಇತರ ಹಬ್ಬ", "ಕರಿ ನಾಳ್", "ವಾಸ್ತು", "ರಾಷ್ಟ್ರೀಯ ರಜೆ", "ಕ್ರೈಸ್ತ", "ಇಸ್ಲಾಮಿಕ್"],
  ml: ["പൗർണ്ണമി", "അമാവാസി", "സുബ്രഹ്മണ്യൻ (ഷഷ്ഠി)", "ഏകാദശി", "ശിവൻ (പ്രദോഷം, ശിവരാത്രി)", "ഗണപതി (സങ്കഷ്ടി)", "ദീപം", "സംക്രാന്തി", "വിഷു / പുതുവർഷം", "നവരാത്രി", "മറ്റ് ഉത്സവം", "കരി നാൾ", "വാസ്തു", "ദേശീയ അവധി", "ക്രിസ്ത്യൻ", "ഇസ്ലാമിക്"],
  hi: ["पूर्णिमा", "अमावस्या", "स्कंद (षष्ठी)", "एकादशी", "शिव (प्रदोष, शिवरात्रि)", "गणेश (संकष्टी)", "दीप", "संक्रांति", "नव वर्ष", "नवरात्रि", "अन्य पर्व", "करि नाल", "वास्तु", "राष्ट्रीय अवकाश", "ईसाई", "इस्लामी"],
};
const LEGEND_IDX = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
const iconsHtml = (keys = [], cls = "ficons") => keys.length ? `<span class="${cls}">${[...new Set(keys.map((k) => ficon(k)))].map(([, e, c]) => `<i style="background:${c}">${e}</i>`).join("")}</span>` : "";
async function loadMonth() {
  if (!cities.length) await fillCities();
  const y = monthCursor.getFullYear(), m = monthCursor.getMonth() + 1;
  $("#month-title").textContent = `${t("months")[m - 1]} ${y}`;
  $("#month-year").textContent = "";
  const grid = $("#month-grid");
  grid.innerHTML = `<p class="muted">${t("loading")}</p>`;
  const data = await fetch(`/api/month?year=${y}&month=${m}&${cityParams()}`).then((r) => r.json());
  const today = new Date().toISOString().slice(0, 10);
  let html = t("week").map((w) => `<div class="hd">${w}</div>`).join("");
  for (let i = 0; i < data.first_weekday; i++) html += "<div></div>";
  html += data.days.map((d, i) => `<div class="day ${d.date === today ? "today" : ""} ${d.festivals.length ? "has-f" : ""}" data-i="${i}">
      <span class="n">${Number(d.date.slice(8))}</span><span class="td"><span class="tm">${esc(d.tamil_month)} </span>${esc(d.tamil_day)}</span>
      <div class="ti">${esc(d.tithi)}</div><div class="nk">${esc(d.nakshatra)}</div>
      <div class="rk">${t("rahu")}: ${esc(d.rahu_kalam)}</div>
      ${d.festivals.map((f, k) => `<div class="f">${d.fkeys?.[k] ? ficon(d.fkeys[k])[1] + " " : ""}${esc(f)}</div>`).join("")}${iconsHtml(d.fkeys)}
    </div>`).join("");
  grid.innerHTML = html;
  const shown = new Set(data.days.flatMap((d) => (d.fkeys || []).map((k) => ficon(k))));
  const LG = LEGEND[lang] || LEGEND.en;
  $("#cal-legend").innerHTML = LEGEND_IDX.map((fi, li) => [FICON[fi], LG[Math.min(li, 15) === 15 && fi === 16 ? 10 : li]]).filter(([f]) => shown.has(f))
    .map(([[, e, c], label]) => `<span><i style="background:${c}">${e}</i>${esc(label)}</span>`).join("");
  $("#month-year").textContent = [...new Set(data.days.map((d) => d.year).filter(Boolean))].join(" / ");
  const detail = $("#day-detail");
  const show = (i) => {
    const d = data.days[i];
    grid.querySelectorAll(".day.sel").forEach((x) => x.classList.remove("sel"));
    grid.querySelector(`.day[data-i="${i}"]`)?.classList.add("sel");
    detail.innerHTML = `<b>${esc(d.date)} · ${esc(d.weekday)}</b> <span class="muted">${esc(d.tamil_month)} ${esc(d.tamil_day)}</span>
      <div>${t("tithi")}: ${esc(d.tithi)} · ${t("nakshatra")}: ${esc(d.nakshatra)}</div>
      <div>${t("rahu")}: ${esc(d.rahu_kalam)}</div>
      ${d.festivals.length ? `<div class="f">${d.festivals.map((f, k) => `${d.fkeys?.[k] ? ficon(d.fkeys[k])[1] + " " : ""}${esc(f)}`).join(" · ")}</div>` : ""}`;
    detail.hidden = false;
  };
  grid.onclick = (ev) => { const c = ev.target.closest(".day[data-i]"); if (c) show(+c.dataset.i); };
  const ti = data.days.findIndex((d) => d.date === today);
  show(ti >= 0 ? ti : 0);
}
$("#prev-month").addEventListener("click", () => { monthCursor.setMonth(monthCursor.getMonth() - 1); loadMonth(); });
$("#next-month").addEventListener("click", () => { monthCursor.setMonth(monthCursor.getMonth() + 1); loadMonth(); });

fetch("/api/config").then((r) => r.json()).then((c) => {
  if (c.source_url) {
    $("#source-link a").href = c.source_url;
    $("#source-link").hidden = false;
  }
}).catch(() => {}).finally(applyLang);

// Keep the chosen section button in view on phones.
document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () =>
  b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" })));

// Under every time box, spell the chosen time out with AM/PM, whatever clock the phone uses.
document.querySelectorAll('input[type="time"]').forEach((inp) => {
  const hint = document.createElement("small");
  hint.className = "ampm-hint";
  inp.insertAdjacentElement("afterend", hint);
  const upd = () => { hint.textContent = inp.value ? `= ${ampm(inp.value)}` : ""; };
  inp.addEventListener("input", upd); inp.addEventListener("change", upd); upd();
});
