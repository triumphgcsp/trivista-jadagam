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
    ${p.festivals.length ? `<div class="fest">${p.festivals.map(esc).join(" · ")}</div>` : ""}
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
    </details>`;
  box.hidden = false;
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
      ${d.festivals.map((f) => `<div class="f">${esc(f)}</div>`).join("")}
    </div>`).join("");
  grid.innerHTML = html;
  $("#month-year").textContent = [...new Set(data.days.map((d) => d.year).filter(Boolean))].join(" / ");
  const detail = $("#day-detail");
  const show = (i) => {
    const d = data.days[i];
    grid.querySelectorAll(".day.sel").forEach((x) => x.classList.remove("sel"));
    grid.querySelector(`.day[data-i="${i}"]`)?.classList.add("sel");
    detail.innerHTML = `<b>${esc(d.date)} · ${esc(d.weekday)}</b> <span class="muted">${esc(d.tamil_month)} ${esc(d.tamil_day)}</span>
      <div>${t("tithi")}: ${esc(d.tithi)} · ${t("nakshatra")}: ${esc(d.nakshatra)}</div>
      <div>${t("rahu")}: ${esc(d.rahu_kalam)}</div>
      ${d.festivals.length ? `<div class="f">${d.festivals.map(esc).join(" · ")}</div>` : ""}`;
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
