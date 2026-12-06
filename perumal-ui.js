// Perumal tab: the 108 Divya Desams (search, region and state filters, near me, visited ticks)
// and the coming Ekadasi days with phone-calendar reminders.
(() => {
  const TX = {
    ta: { tab: "திவ்ய தேசம்", title: "108 திவ்ய தேசங்கள்", ek: "வரும் ஏகாதசி", ics: "நினைவூட்டல்", search: "தேடு (ஊர், பெருமாள், மாவட்டம்)",
      nadu: "நாடு", state: "மாநிலம்", all: "அனைத்தும்", near: "📍 அருகிலுள்ளவை", visited: "சேவித்துள்ளேன்", map: "வரைபடம்", perumal: "பெருமாள்", thayar: "தாயார்",
      posture: "திருக்கோலம்", pos: ["கிடந்த", "நின்ற", "இருந்த"], tank: "தீர்த்தம்", sung: "மங்களாசாசனம்", pas: "பாசுரங்கள்", km: "கி.மீ", shown: "காட்டப்படுகிறது",
      celestial: "விண்ணுலகத் தலம் (வரைபடம் இல்லை)",
      alwars: ["பொய்கையாழ்வார்", "பூதத்தாழ்வார்", "பேயாழ்வார்", "திருமழிசையாழ்வார்", "நம்மாழ்வார்", "மதுரகவியாழ்வார்", "குலசேகராழ்வார்", "பெரியாழ்வார்", "ஆண்டாள்", "தொண்டரடிப்பொடியாழ்வார்", "திருப்பாணாழ்வார்", "திருமங்கையாழ்வார்"],
      src: "கோயில் விவரங்கள் பொது மூலங்களிலிருந்து; செல்லும் முன் சரிபார்க்கவும்." },
    en: { tab: "Divya Desam", title: "108 Divya Desams", ek: "Coming Ekadasi", ics: "Reminder", search: "Search (town, Perumal, district)",
      nadu: "Region", state: "State", all: "All", near: "📍 Near me", visited: "Visited", map: "Map", perumal: "Perumal", thayar: "Thayar",
      posture: "Posture", pos: ["Reclining", "Standing", "Seated"], tank: "Temple tank", sung: "Sung by", pas: "pasurams", km: "km", shown: "shown",
      celestial: "Celestial abode (no map)",
      alwars: ["Poigai", "Bhoothath", "Pey", "Thirumazhisai", "Nammalvar", "Madhurakavi", "Kulasekhara", "Periyalvar", "Andal", "Thondaradippodi", "Thiruppan", "Thirumangai"],
      src: "Temple details come from public sources; please check before you travel." },
    te: { tab: "దివ్య దేశాలు", title: "108 దివ్య దేశాలు", ek: "రాబోయే ఏకాదశి", ics: "రిమైండర్", search: "వెతకండి (ఊరు, పెరుమాళ్, జిల్లా)",
      nadu: "ప్రాంతం", state: "రాష్ట్రం", all: "అన్నీ", near: "📍 దగ్గరలో", visited: "దర్శించాను", map: "మ్యాప్", perumal: "పెరుమాళ్", thayar: "తాయార్",
      posture: "భంగిమ", pos: ["శయన", "స్థానక", "ఆసీన"], tank: "తీర్థం", sung: "మంగళాశాసనం", pas: "పాశురాలు", km: "కి.మీ", shown: "చూపబడుతున్నాయి",
      celestial: "దివ్య లోకం (మ్యాప్ లేదు)", alwars: null, src: "ఆలయ వివరాలు బహిరంగ మూలాల నుండి; ప్రయాణానికి ముందు సరిచూసుకోండి." },
    kn: { tab: "ದಿವ್ಯ ದೇಶ", title: "108 ದಿವ್ಯ ದೇಶಗಳು", ek: "ಮುಂದಿನ ಏಕಾದಶಿ", ics: "ಜ್ಞಾಪನೆ", search: "ಹುಡುಕಿ (ಊರು, ಪೆರುಮಾಳ್, ಜಿಲ್ಲೆ)",
      nadu: "ಪ್ರದೇಶ", state: "ರಾಜ್ಯ", all: "ಎಲ್ಲಾ", near: "📍 ಹತ್ತಿರದ", visited: "ಭೇಟಿ ನೀಡಿದ್ದೇನೆ", map: "ನಕ್ಷೆ", perumal: "ಪೆರುಮಾಳ್", thayar: "ತಾಯಾರ್",
      posture: "ಭಂಗಿ", pos: ["ಶಯನ", "ನಿಂತ", "ಕುಳಿತ"], tank: "ತೀರ್ಥ", sung: "ಮಂಗಳಾಶಾಸನ", pas: "ಪಾಶುರಗಳು", km: "ಕಿ.ಮೀ", shown: "ತೋರಿಸಲಾಗಿದೆ",
      celestial: "ದಿವ್ಯ ಲೋಕ (ನಕ್ಷೆ ಇಲ್ಲ)", alwars: null, src: "ದೇವಾಲಯದ ವಿವರಗಳು ಸಾರ್ವಜನಿಕ ಮೂಲಗಳಿಂದ; ಪ್ರಯಾಣದ ಮೊದಲು ಪರಿಶೀಲಿಸಿ." },
    ml: { tab: "ദിവ്യ ദേശം", title: "108 ദിവ്യ ദേശങ്ങൾ", ek: "വരുന്ന ഏകാദശി", ics: "ഓർമ്മപ്പെടുത്തൽ", search: "തിരയുക (ഊര്, പെരുമാൾ, ജില്ല)",
      nadu: "പ്രദേശം", state: "സംസ്ഥാനം", all: "എല്ലാം", near: "📍 അടുത്തുള്ളവ", visited: "സന്ദർശിച്ചു", map: "മാപ്പ്", perumal: "പെരുമാൾ", thayar: "തായാർ",
      posture: "ഭാവം", pos: ["ശയനം", "നിൽക്കുന്ന", "ഇരിക്കുന്ന"], tank: "തീർത്ഥം", sung: "മംഗളാശാസനം", pas: "പാശുരങ്ങൾ", km: "കി.മീ", shown: "കാണിക്കുന്നു",
      celestial: "ദിവ്യ ലോകം (മാപ്പ് ഇല്ല)", alwars: null, src: "ക്ഷേത്ര വിവരങ്ങൾ പൊതു സ്രോതസ്സുകളിൽ നിന്ന്; യാത്രയ്ക്ക് മുമ്പ് ഉറപ്പാക്കുക." },
    hi: { tab: "दिव्य देशम", title: "108 दिव्य देशम", ek: "आगामी एकादशी", ics: "रिमाइंडर", search: "खोजें (नगर, पेरुमाल, ज़िला)",
      nadu: "क्षेत्र", state: "राज्य", all: "सभी", near: "📍 पास के", visited: "दर्शन किए", map: "नक्शा", perumal: "पेरुमाल", thayar: "तायार",
      posture: "मुद्रा", pos: ["शयन", "खड़े", "बैठे"], tank: "तीर्थ", sung: "मंगलाशासनम्", pas: "पाशुरम्", km: "कि.मी.", shown: "दिखाए गए",
      celestial: "दिव्य लोक (नक्शा नहीं)", alwars: null, src: "मंदिर विवरण सार्वजनिक स्रोतों से; यात्रा से पहले जाँच लें।" },
  };
  for (const l of Object.keys(T)) T[l].tab_perumal = (TX[l] || TX.en).tab;
  const X = () => TX[lang] || TX.en;
  const root = $("#perumal");
  const v = document.querySelector('script[src^="perumal-ui.js"]')?.src.split("?")[1];
  const get = (f) => fetch(`data/${f}.json${v ? "?" + v : ""}`).then((r) => r.json());
  const conv = (ta) => (globalThis.__taScript ? globalThis.__taScript(ta, lang) : ta);
  let DD = null, TB = null, near = null, EK = null, ekKey = "";
  const st = { q: "", nadu: "", state: "" };
  const visited = () => new Set(JSON.parse(localStorage.getItem("visited_dd") || "[]"));
  const km = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  const pair = (en, ta) => (lang === "ta" ? ta || en : lang === "en" ? en || ta : ta ? conv(ta) : en);
  const alwarNames = () => X().alwars || (lang === "en" ? TX.en.alwars : TX.ta.alwars.map(conv));

  function list() {
    const x = X(), vis = visited(), q = st.q.toLowerCase(), AL = alwarNames();
    let rows = DD.filter((t) => (!st.nadu || t[7] === st.nadu) && (!st.state || t[6] === st.state) &&
      (!q || [t[1], t[2], t[3], t[4], t[5], t[10], t[11], t[12], t[13]].join(" ").toLowerCase().includes(q)));
    rows = near ? rows.filter((t) => t[8] != null).map((t) => [t, km(near[0], near[1], t[8], t[9])]).sort((a, b) => a[1] - b[1]).slice(0, 30) : rows.map((t) => [t, null]);
    return `<p class="muted small">${rows.length} ${x.shown} · ✓ ${vis.size}/108</p>` + rows.map(([t, d]) => `
      <details class="temple"><summary><b>${t[0] <= 108 ? t[0] + ". " : ""}${esc(pair(t[1], t[2]))}</b>${d != null ? ` · ${d.toFixed(0)} ${x.km}` : ""}${vis.has(String(t[0])) ? " ✓" : ""}</summary>
        <div class="muted small">${esc(pair(t[3], t[4]))} · ${esc(t[5])}, ${esc(t[6])} · ${esc(t[7])}</div>
        ${t[10] ? `<div>${x.perumal}: ${esc(pair(t[10], t[11]))}${t[14] >= 0 ? ` · ${x.posture}: ${x.pos[t[14]]}` : ""}</div>` : ""}
        ${t[12] ? `<div>${x.thayar}: ${esc(pair(t[12], t[13]))}</div>` : ""}
        ${t[15] || t[16] ? `<div>${x.tank}: ${esc(pair(t[15], t[16]))}</div>` : ""}
        ${t[17].length ? `<div>${x.sung}: ${t[17].map((i) => AL[i]).join(", ")}${t[18] ? ` · ${t[18]} ${x.pas}` : ""}</div>` : ""}
        <div class="row small">${t[8] != null ? `<a class="ghost sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${t[8]},${t[9]}">🗺 ${x.map}</a>` : `<span class="muted">${x.celestial}</span>`}
          <label><input type="checkbox" data-vis="${t[0]}" ${vis.has(String(t[0])) ? "checked" : ""}> ${x.visited}</label></div></details>`).join("");
  }

  async function ekadasi() {
    const key = lang + cityParams();
    if (EK && ekKey === key) return EK;
    const label = TB.festival[lang]?.ekadasi || TB.festival.en.ekadasi, now = new Date(), out = [];
    for (let i = 0; i < 12; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const m = await fetch(`/api/month?year=${dt.getFullYear()}&month=${dt.getMonth() + 1}&${cityParams()}`).then((r) => r.json());
      for (const d of m.days) if (d.date >= now.toISOString().slice(0, 10) && d.festivals.some((f) => f === label || /vaikun|வைகுண்ட|వైకుంఠ|ವೈಕುಂಠ|വൈകുണ്ഠ|वैकुंठ/i.test(f)))
        out.push([d.date, d.weekday, d.festivals.filter((f) => f === label || /vaikun|வைகுண்ட|వైకుంఠ|ವೈಕುಂಠ|വൈകുണ്ഠ|वैकुंठ/i.test(f)).join(" · "), d.tamil_month]);
    }
    EK = out.filter((r, i) => !(i && new Date(r[0]) - new Date(out[i - 1][0]) === 864e5 && r[2] === out[i - 1][2])); ekKey = key; return EK;
  }
  function ics(date, title) {
    const s = date.replace(/-/g, "");
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TRIVISTA//Ekadasi//EN", "BEGIN:VEVENT", `UID:${s}-${Date.now()}@trivista`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART;VALUE=DATE:${s}`, `SUMMARY:${title}`,
      "BEGIN:VALARM", "TRIGGER:-PT12H", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "ekadasi.ics"; a.click();
  }

  function render() {
    const x = X();
    if (!DD) { root.innerHTML = `<div class="leaf-card muted">…</div>`; return; }
    const nadus = [...new Set(DD.map((t) => t[7]))], states = [...new Set(DD.map((t) => t[6]))];
    root.innerHTML = `
      <div class="leaf-card"><h3>${x.ek}</h3><div id="ek-list" class="muted">…</div></div>
      <div class="leaf-card"><h3>${x.title}</h3>
        <input id="dd-q" class="tm-q" placeholder="${x.search}" value="${esc(st.q)}">
        <div class="row small"><label>${x.nadu}<select id="dd-n"><option value="">${x.all}</option>${nadus.map((d) => `<option ${d === st.nadu ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
          <label>${x.state}<select id="dd-s"><option value="">${x.all}</option>${states.map((d) => `<option ${d === st.state ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
          <button class="ghost" id="dd-near">${x.near}</button></div>
        <div id="dd-list">${list()}</div><p class="muted small">${x.src}</p></div>`;
    const redraw = () => { $("#dd-list").innerHTML = list(); };
    $("#dd-q").oninput = (e) => { st.q = e.target.value; redraw(); };
    $("#dd-n").onchange = (e) => { st.nadu = e.target.value; redraw(); };
    $("#dd-s").onchange = (e) => { st.state = e.target.value; redraw(); };
    $("#dd-near").onclick = () => navigator.geolocation?.getCurrentPosition((p) => { near = [p.coords.latitude, p.coords.longitude]; redraw(); }, () => {});
    $("#dd-list").onchange = (e) => {
      const id = e.target.dataset.vis; if (!id) return;
      const s = visited(); e.target.checked ? s.add(id) : s.delete(id);
      localStorage.setItem("visited_dd", JSON.stringify([...s]));
    };
    ekadasi().then((L) => {
      const box = $("#ek-list"); if (!box) return;
      box.classList.remove("muted");
      box.innerHTML = `<table class="mu"><tbody>${L.map((r, i) => `<tr><td>${esc(r[0])}<br><span class="muted small">${esc(r[1])}</span></td><td><b>${esc(r[2])}</b><br><span class="muted small">${esc(r[3])}</span></td>
        <td><button class="ghost sm" data-ek="${i}">🔔 ${x.ics}</button></td></tr>`).join("")}</tbody></table>`;
      box.onclick = (e) => { const b = e.target.closest("button[data-ek]"); if (b) { const r = L[+b.dataset.ek]; ics(r[0], r[2]); } };
    }).catch(() => { const b = $("#ek-list"); if (b) b.textContent = ""; });
  }
  let loading = null;
  const open = () => { render(); loading ||= Promise.all([get("divyadesam"), get("tables")]).then(([d, t]) => { DD = d; TB = t; render(); }); };
  document.querySelector('button[data-tab="perumal"]').addEventListener("click", open);
  new MutationObserver(() => { if (root.classList.contains("on")) render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
