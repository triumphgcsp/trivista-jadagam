// Navagraha yatra planner: the nine Navagraha temples around Kumbakonam with exact positions
// (Wikipedia), a suggested order from the user's start point, a small route sketch, and Google Maps
// driving links split into legs (phones accept only a few stops per link).
(() => {
  // planet, temple en, temple ta, village en, village ta, lat, lon, colour, grain en, grain ta
  const NV = [
    ["sun", "Suryanar Temple", "சூரியனார் கோயில்", "Suryanar Kovil", "சூரியனார் கோயில்", 11.02972, 79.47778, "#d35400", "Wheat", "கோதுமை"],
    ["moon", "Kailasanathar Temple", "கைலாசநாதர் கோயில்", "Thingalur", "திங்களூர்", 10.88667, 79.12556, "#bdc3c7", "Raw rice", "பச்சரிசி"],
    ["mars", "Vaitheeswaran Temple", "வைத்தீஸ்வரன் கோயில்", "Vaitheeswaran Koil", "வைத்தீஸ்வரன் கோயில்", 11.195, 79.71417, "#c0392b", "Toor dal", "துவரை"],
    ["mercury", "Swetharanyeswarar Temple", "சுவேதாரண்யேஸ்வரர் கோயில்", "Thiruvenkadu", "திருவெண்காடு", 11.17528, 79.80944, "#27ae60", "Green gram", "பச்சைப் பயறு"],
    ["jupiter", "Apatsahayeswarar Temple", "ஆபத்சகாயேஸ்வரர் கோயில்", "Alangudi", "ஆலங்குடி", 10.83, 79.41028, "#f1c40f", "Bengal gram", "கொண்டைக் கடலை"],
    ["venus", "Agneeswarar Temple", "அக்னீஸ்வரர் கோயில்", "Kanjanur", "கஞ்சனூர்", 11.06583, 79.49583, "#ecf0f1", "White beans", "மொச்சை"],
    ["saturn", "Dharbaranyeswarar Temple", "தர்ப்பாரண்யேஸ்வரர் கோயில்", "Thirunallar", "திருநள்ளாறு", 10.92556, 79.79222, "#2c3e50", "Sesame (ellu)", "எள்"],
    ["rahu", "Naganathar Temple", "நாகநாதர் கோயில்", "Thirunageswaram", "திருநாகேஸ்வரம்", 10.964279, 79.429269, "#34495e", "Urad dal", "உளுந்து"],
    ["ketu", "Naganathaswamy Temple", "நாகநாதசுவாமி கோயில்", "Keezhaperumpallam", "கீழப்பெரும்பள்ளம்", 11.1351, 79.8353, "#8e44ad", "Horse gram", "கொள்ளு"],
  ];
  const STARTS = { kumbakonam: [10.9617, 79.3881], mayiladuthurai: [11.1035, 79.6550], thanjavur: [10.7870, 79.1378], chennai: [13.0827, 80.2707],
    trichy: [10.7905, 78.7047], madurai: [9.9252, 78.1198], coimbatore: [11.0168, 76.9558], salem: [11.6643, 78.1460], namakkal: [11.2189, 78.1674] };
  const SN = { ta: { kumbakonam: "கும்பகோணம்", mayiladuthurai: "மயிலாடுதுறை", thanjavur: "தஞ்சாவூர்", chennai: "சென்னை", trichy: "திருச்சி", madurai: "மதுரை", coimbatore: "கோயம்புத்தூர்", salem: "சேலம்", namakkal: "நாமக்கல்", here: "என் இருப்பிடம்" },
    en: { kumbakonam: "Kumbakonam", mayiladuthurai: "Mayiladuthurai", thanjavur: "Thanjavur", chennai: "Chennai", trichy: "Trichy", madurai: "Madurai", coimbatore: "Coimbatore", salem: "Salem", namakkal: "Namakkal", here: "My location" } };
  const TX = {
    ta: { tab: "நவக்கிரக யாத்திரை", title: "நவக்கிரகக் கோயில்கள் யாத்திரைத் திட்டம்", start: "புறப்படும் இடம்", days: "நாட்கள்", one: "ஒரே நாள்", two: "இரண்டு நாள்",
      order: "வரிசை", trad: "சம்பிரதாய வரிசை (சூரியன் முதல்)", short: "குறைந்த தூரம்", plan: "உங்கள் திட்டம்", day: "நாள்", leg: "பகுதி", go: "🧭 வழிகாட்டல் திற", total: "மொத்த சாலை தூரம் (தோராயமாக)",
      km: "கி.மீ", grain: "தானியம்", colour: "நிறம்", nav: "🧭 வழி", visited: "தரிசித்தேன்", hours: "பெரும்பாலான கோயில்கள் காலை 6 – மதியம் 12:30, மாலை 4 – இரவு 8:30 வரை திறந்திருக்கும். செல்லும் முன் சரிபார்க்கவும்.",
      tip: "குறிப்பு: ஒரே நாளில் ஒன்பதையும் தரிசிக்க அதிகாலை கும்பகோணத்திலிருந்து புறப்படுவது நல்லது.", copy: "இருப்பிடம் நகலெடு",
      planet: { sun: "சூரியன்", moon: "சந்திரன்", mars: "செவ்வாய்", mercury: "புதன்", jupiter: "குரு", venus: "சுக்கிரன்", saturn: "சனி", rahu: "ராகு", ketu: "கேது" } },
    en: { tab: "Navagraha yatra", title: "Navagraha temples trip planner", start: "Start from", days: "Days", one: "One day", two: "Two days",
      order: "Order", trad: "Traditional (Sun first)", short: "Shortest drive", plan: "Your plan", day: "Day", leg: "Leg", go: "🧭 Open directions", total: "Total road distance (approx.)",
      km: "km", grain: "Grain", colour: "Colour", nav: "🧭 Navigate", visited: "Visited", hours: "Most temples are open about 6 AM – 12:30 PM and 4 – 8:30 PM. Please check before you go.",
      tip: "Tip: to see all nine in one day, leave Kumbakonam early in the morning.", copy: "Copy location",
      planet: { sun: "Sun", moon: "Moon", mars: "Mars", mercury: "Mercury", jupiter: "Jupiter", venus: "Venus", saturn: "Saturn", rahu: "Rahu", ketu: "Ketu" } },
  };
  const PL = { te: { sun: "సూర్యుడు", moon: "చంద్రుడు", mars: "కుజుడు", mercury: "బుధుడు", jupiter: "గురువు", venus: "శుక్రుడు", saturn: "శని", rahu: "రాహువు", ketu: "కేతువు" },
    kn: { sun: "ಸೂರ್ಯ", moon: "ಚಂದ್ರ", mars: "ಕುಜ", mercury: "ಬುಧ", jupiter: "ಗುರು", venus: "ಶುಕ್ರ", saturn: "ಶನಿ", rahu: "ರಾಹು", ketu: "ಕೇತು" },
    ml: { sun: "സൂര്യൻ", moon: "ചന്ദ്രൻ", mars: "ചൊവ്വ", mercury: "ബുധൻ", jupiter: "വ്യാഴം", venus: "ശുക്രൻ", saturn: "ശനി", rahu: "രാഹു", ketu: "കേതു" },
    hi: { sun: "सूर्य", moon: "चंद्र", mars: "मंगल", mercury: "बुध", jupiter: "गुरु", venus: "शुक्र", saturn: "शनि", rahu: "राहु", ketu: "केतु" } };
  const TAB = { ta: TX.ta.tab, en: TX.en.tab, te: "నవగ్రహ యాత్ర", kn: "ನವಗ್ರಹ ಯಾತ್ರೆ", ml: "നവഗ്രഹ യാത്ര", hi: "नवग्रह यात्रा" };
  for (const l of Object.keys(T)) T[l].tab_navagraha = TAB[l] || TAB.en;
  const X = () => { const b = lang === "ta" ? TX.ta : TX.en; return PL[lang] ? { ...b, planet: PL[lang] } : b; };
  const root = $("#navagraha");
  const ta = (s) => (globalThis.__taScript ? globalThis.__taScript(s, lang) : s);
  const st = { start: "kumbakonam", here: null, days: 1, order: "trad" };
  const visited = () => new Set(JSON.parse(localStorage.getItem("visited_nava") || "[]"));
  const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)) * 1.3; };
  const pos = (t) => [t[5], t[6]];

  // Exact shortest open path (8! or 9! orders: fast enough in a phone browser).
  function route(start) {
    const first = st.order === "trad" ? [0] : [];
    const rest = NV.map((_, i) => i).filter((i) => !first.includes(i));
    const D = NV.map((p) => NV.map((q) => km(pos(p), pos(q))));
    const S = NV.map((p) => km(start, pos(p)));
    let best = Infinity, bestP = null;
    const used = new Array(9).fill(false), path = [...first];
    first.forEach((i) => (used[i] = true));
    const go = (last, cost) => {
      if (cost >= best) return;
      if (path.length === 9) { best = cost; bestP = [...path]; return; }
      for (const i of rest) if (!used[i]) {
        used[i] = true; path.push(i);
        go(i, cost + (last < 0 ? S[i] : D[last][i]));
        path.pop(); used[i] = false;
      }
    };
    go(first.length ? first[0] : -1, first.length ? S[first[0]] : 0);
    return bestP;
  }
  const ll = (p) => `${p[0]},${p[1]}`;
  // Google Maps URL API: phone browsers take up to 3 waypoints, so each leg has at most 5 stops.
  function legs(start, ids) {
    const pts = [start, ...ids.map((i) => pos(NV[i]))], out = [];
    for (let i = 0; i < pts.length - 1; i += 4) {
      const seg = pts.slice(i, i + 5);
      out.push({ from: i, to: i + seg.length - 1, url: `https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${ll(seg[0])}&destination=${ll(seg[seg.length - 1])}` +
        (seg.length > 2 ? `&waypoints=${seg.slice(1, -1).map(ll).join("%7C")}` : "") });
    }
    return out;
  }
  function sketch(start, ids) {
    const pts = [start, ...ids.map((i) => pos(NV[i]))];
    const lat = pts.map((p) => p[0]), lon = pts.map((p) => p[1]);
    const [a, b, c, d] = [Math.min(...lat), Math.max(...lat), Math.min(...lon), Math.max(...lon)];
    const W = 320, H = 220, pad = 18, sx = (W - 2 * pad) / Math.max(d - c, 0.01), sy = (H - 2 * pad) / Math.max(b - a, 0.01), s = Math.min(sx, sy);
    const P = (p) => [pad + (p[1] - c) * s, H - pad - (p[0] - a) * s];
    const line = pts.map((p) => P(p).map((v) => v.toFixed(1)).join(",")).join(" ");
    const x = X();
    return `<svg viewBox="0 0 ${W} ${H}" class="nv-map" role="img"><polyline points="${line}" fill="none" stroke="#8b1a1a" stroke-width="2" stroke-dasharray="5 3"/>
      <circle cx="${P(start)[0]}" cy="${P(start)[1]}" r="5" fill="#000"/>
      ${ids.map((i, k) => { const [px, py] = P(pos(NV[i])); return `<circle cx="${px}" cy="${py}" r="9" fill="${NV[i][7]}" stroke="#5a3a1a"/><text x="${px}" y="${py + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="${["#ecf0f1", "#bdc3c7", "#f1c40f"].includes(NV[i][7]) ? "#000" : "#fff"}">${k + 1}</text>
        <text x="${px + 11}" y="${py + 4}" font-size="9" fill="#3a2a1a">${esc(x.planet[NV[i][0]])}</text>`; }).join("")}</svg>`;
  }

  function render() {
    const x = X(), sn = lang === "ta" ? SN.ta : SN.en, vis = visited();
    const start = st.start === "here" && st.here ? st.here : STARTS[st.start] || STARTS.kumbakonam;
    const ids = route(start);
    const perDay = st.days === 2 ? [ids.slice(0, 5), ids.slice(5)] : [ids];
    let dist = 0, cur = start; ids.forEach((i) => { dist += km(cur, pos(NV[i])); cur = pos(NV[i]); });
    root.innerHTML = `<div class="leaf-card"><h3>${x.title}</h3>
      <div class="row small"><label>${x.start}<select id="nv-start">${[...Object.keys(STARTS), "here"].map((k) => `<option value="${k}" ${k === st.start ? "selected" : ""}>${sn[k]}</option>`).join("")}</select></label>
        <label>${x.days}<select id="nv-days"><option value="1" ${st.days === 1 ? "selected" : ""}>${x.one}</option><option value="2" ${st.days === 2 ? "selected" : ""}>${x.two}</option></select></label>
        <label>${x.order}<select id="nv-order"><option value="trad" ${st.order === "trad" ? "selected" : ""}>${x.trad}</option><option value="short" ${st.order === "short" ? "selected" : ""}>${x.short}</option></select></label></div>
      ${sketch(start, ids)}
      <p class="muted small">${x.total}: ${Math.round(dist)} ${x.km} · ${x.tip}</p>
      <h4>${x.plan}</h4>
      ${perDay.map((dIds, di) => {
        const dStart = di === 0 ? start : pos(NV[perDay[0][perDay[0].length - 1]]);
        return `${st.days === 2 ? `<h4>${x.day} ${di + 1}</h4>` : ""}
        <ol class="nv-list" start="${di === 0 ? 1 : perDay[0].length + 1}">${dIds.map((i) => { const t = NV[i];
          return `<li><span class="nv-dot" style="background:${t[7]}"></span><b>${esc(x.planet[t[0]])}</b> · ${esc(lang === "en" ? t[1] : ta(t[2]))}, ${esc(lang === "en" ? t[3] : ta(t[4]))}
            <div class="muted small">${t[5].toFixed(5)}, ${t[6].toFixed(5)} · ${x.grain}: ${esc(lang === "en" ? t[8] : ta(t[9]))}</div>
            <div class="row small"><a class="ghost sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${t[5]},${t[6]}">${x.nav}</a>
              <button class="ghost sm" data-copy="${t[5]},${t[6]}">📋 ${x.copy}</button>
              <label><input type="checkbox" data-vis="${t[0]}" ${vis.has(t[0]) ? "checked" : ""}> ${x.visited}</label></div></li>`; }).join("")}</ol>
        <div class="row small">${legs(dStart, dIds).map((g, k) => `<a class="primary sm" target="_blank" rel="noopener" href="${g.url}">${x.go}${legs(dStart, dIds).length > 1 ? ` · ${x.leg} ${k + 1}` : ""}</a>`).join(" ")}</div>`;
      }).join("")}
      <p class="muted small">${x.hours}</p>
      <p class="muted small">Coordinates: Wikipedia temple articles.</p></div>`;
    $("#nv-start").onchange = (e) => {
      st.start = e.target.value;
      if (st.start === "here") navigator.geolocation?.getCurrentPosition((p) => { st.here = [p.coords.latitude, p.coords.longitude]; render(); }, () => {});
      render();
    };
    $("#nv-days").onchange = (e) => { st.days = +e.target.value; render(); };
    $("#nv-order").onchange = (e) => { st.order = e.target.value; render(); };
    root.onclick = (e) => { const b = e.target.closest("button[data-copy]"); if (b) { navigator.clipboard?.writeText(b.dataset.copy); b.textContent = "✓"; } };
    root.onchange = (e) => {
      const id = e.target.dataset?.vis; if (!id) return;
      const s = visited(); e.target.checked ? s.add(id) : s.delete(id); localStorage.setItem("visited_nava", JSON.stringify([...s]));
    };
  }
  document.querySelector('button[data-tab="navagraha"]').addEventListener("click", render);
  new MutationObserver(() => { if (root.classList.contains("on")) render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
