// Sivan tab: Sivapuranam (Manikkavasagar), Om Namah Shivaya japa, upcoming Pradosham and
// Masa Sivaratri days, and the Paadal Petra Sivan temples with search, filters and "near me".
(() => {
  const TX = {
    ta: { tab: "சிவன்", sp: "சிவபுராணம்", by: "மாணிக்கவாசகர் அருளிய திருவாசகம்", japa: "ஓம் நமசிவாய ஜபம்", open: "ஜப எண்ணிக்கை திற",
      pr: "வரும் பிரதோஷம் & மாத சிவராத்திரி", ics: "நினைவூட்டல்", temples: "பாடல் பெற்ற சிவத் தலங்கள்", search: "தேடு (ஊர், சுவாமி, மாவட்டம்)",
      dist: "மாவட்டம்", nadu: "நாடு", all: "அனைத்தும்", near: "📍 அருகிலுள்ளவை", visited: "சென்றுள்ளேன்", map: "வரைபடம்", goddess: "அம்பாள்", tree: "தல விருட்சம்",
      tank: "தீர்த்தம்", sung: "பாடியவர்", km: "கி.மீ", shown: "காட்டப்படுகிறது", size: "எழுத்து அளவு",
      saints: ["சம்பந்தர்", "அப்பர்", "சுந்தரர்", "மாணிக்கவாசகர்"], src: "கோயில் விவரங்கள் பொது மூலங்களிலிருந்து; செல்லும் முன் சரிபார்க்கவும்." },
    en: { tab: "Sivan", sp: "Sivapuranam", by: "Thiruvasagam by Manikkavasagar", japa: "Om Namah Shivaya japa", open: "Open chant counter",
      pr: "Coming Pradosham and Masa Sivaratri", ics: "Reminder", temples: "Paadal Petra Sivan temples", search: "Search (town, deity, district)",
      dist: "District", nadu: "Region", all: "All", near: "📍 Near me", visited: "Visited", map: "Map", goddess: "Goddess", tree: "Sacred tree",
      tank: "Temple tank", sung: "Sung by", km: "km", shown: "shown", size: "Text size",
      saints: ["Sambandar", "Appar", "Sundarar", "Manikkavasagar"], src: "Temple details come from public sources; please check before you travel." },
    te: { tab: "శివుడు", sp: "శివపురాణం", by: "మాణిక్యవాచకర్ తిరువాచకం", japa: "ఓం నమః శివాయ జపం", open: "జప గణన తెరవండి",
      pr: "రాబోయే ప్రదోషం & మాస శివరాత్రి", ics: "రిమైండర్", temples: "పాడల్ పెట్ర శివాలయాలు (తమిళనాడు)", search: "వెతకండి (ఊరు, దైవం, జిల్లా)",
      dist: "జిల్లా", nadu: "ప్రాంతం", all: "అన్నీ", near: "📍 దగ్గరలో", visited: "దర్శించాను", map: "మ్యాప్", goddess: "అమ్మవారు", tree: "స్థల వృక్షం",
      tank: "తీర్థం", sung: "గానం చేసినవారు", km: "కి.మీ", shown: "చూపబడుతున్నాయి", size: "అక్షర పరిమాణం",
      saints: ["సంబందర్", "అప్పర్", "సుందరర్", "మాణిక్యవాచకర్"], src: "ఆలయ వివరాలు బహిరంగ మూలాల నుండి; ప్రయాణానికి ముందు సరిచూసుకోండి." },
    kn: { tab: "ಶಿವ", sp: "ಶಿವಪುರಾಣಂ", by: "ಮಾಣಿಕ್ಯವಾಚಕರ ತಿರುವಾಚಕಂ", japa: "ಓಂ ನಮಃ ಶಿವಾಯ ಜಪ", open: "ಜಪ ಎಣಿಕೆ ತೆರೆಯಿರಿ",
      pr: "ಮುಂದಿನ ಪ್ರದೋಷ & ಮಾಸ ಶಿವರಾತ್ರಿ", ics: "ಜ್ಞಾಪನೆ", temples: "ಪಾಡಲ್ ಪೆಟ್ರ ಶಿವ ದೇವಾಲಯಗಳು (ತಮಿಳುನಾಡು)", search: "ಹುಡುಕಿ (ಊರು, ದೇವರು, ಜಿಲ್ಲೆ)",
      dist: "ಜಿಲ್ಲೆ", nadu: "ಪ್ರದೇಶ", all: "ಎಲ್ಲಾ", near: "📍 ಹತ್ತಿರದ", visited: "ಭೇಟಿ ನೀಡಿದ್ದೇನೆ", map: "ನಕ್ಷೆ", goddess: "ಅಮ್ಮನವರು", tree: "ಸ್ಥಳ ವೃಕ್ಷ",
      tank: "ತೀರ್ಥ", sung: "ಹಾಡಿದವರು", km: "ಕಿ.ಮೀ", shown: "ತೋರಿಸಲಾಗಿದೆ", size: "ಅಕ್ಷರ ಗಾತ್ರ",
      saints: ["ಸಂಬಂದರ್", "ಅಪ್ಪರ್", "ಸುಂದರರ್", "ಮಾಣಿಕ್ಯವಾಚಕರ್"], src: "ದೇವಾಲಯದ ವಿವರಗಳು ಸಾರ್ವಜನಿಕ ಮೂಲಗಳಿಂದ; ಪ್ರಯಾಣದ ಮೊದಲು ಪರಿಶೀಲಿಸಿ." },
    ml: { tab: "ശിവൻ", sp: "ശിവപുരാണം", by: "മാണിക്യവാചകരുടെ തിരുവാചകം", japa: "ഓം നമഃ ശിവായ ജപം", open: "ജപ എണ്ണം തുറക്കുക",
      pr: "വരുന്ന പ്രദോഷം & മാസ ശിവരാത്രി", ics: "ഓർമ്മപ്പെടുത്തൽ", temples: "പാടൽ പെറ്റ ശിവക്ഷേത്രങ്ങൾ (തമിഴ്നാട്)", search: "തിരയുക (ഊര്, ദേവൻ, ജില്ല)",
      dist: "ജില്ല", nadu: "പ്രദേശം", all: "എല്ലാം", near: "📍 അടുത്തുള്ളവ", visited: "സന്ദർശിച്ചു", map: "മാപ്പ്", goddess: "ദേവി", tree: "സ്ഥലവൃക്ഷം",
      tank: "തീർത്ഥം", sung: "പാടിയവർ", km: "കി.മീ", shown: "കാണിക്കുന്നു", size: "അക്ഷര വലുപ്പം",
      saints: ["സംബന്ദർ", "അപ്പർ", "സുന്ദരർ", "മാണിക്യവാചകർ"], src: "ക്ഷേത്ര വിവരങ്ങൾ പൊതു സ്രോതസ്സുകളിൽ നിന്ന്; യാത്രയ്ക്ക് മുമ്പ് ഉറപ്പാക്കുക." },
    hi: { tab: "शिव", sp: "शिवपुराणम् (तमिल)", by: "माणिक्कवाचकर का तिरुवाचकम्", japa: "ॐ नमः शिवाय जप", open: "जप गणना खोलें",
      pr: "आगामी प्रदोष व्रत और मासिक शिवरात्रि", ics: "रिमाइंडर", temples: "पाडल पेट्र शिव मंदिर (तमिलनाडु)", search: "खोजें (नगर, देवता, ज़िला)",
      dist: "ज़िला", nadu: "क्षेत्र", all: "सभी", near: "📍 पास के", visited: "दर्शन किए", map: "नक्शा", goddess: "देवी", tree: "स्थल वृक्ष",
      tank: "तीर्थ", sung: "गायक संत", km: "कि.मी.", shown: "दिखाए गए", size: "अक्षर आकार",
      saints: ["संबंदर", "अप्पर", "सुंदरर", "माणिक्कवाचकर"], src: "मंदिर विवरण सार्वजनिक स्रोतों से; यात्रा से पहले जाँच लें।" },
  };
  const FEST = { ta: ["பிரதோஷம்", "மாத சிவராத்திரி"], en: ["Pradosham", "Masa Sivaratri"], te: ["ప్రదోషం", "మాస శివరాత్రి"],
    kn: ["ಪ್ರದೋಷ", "ಮಾಸ ಶಿವರಾತ್ರಿ"], ml: ["പ്രദോഷം", "മാസ ശിവരാത്രി"], hi: ["प्रदोष व्रत", "मासिक शिवरात्रि"] };
  const SHIVARATRI = { ta: "சிவராத்திரி", en: "Shivaratri", te: "శివరాత్రి", kn: "ಶಿವರಾತ್ರಿ", ml: "ശിവരാത്രി", hi: "शिवरात्रि" };
  for (const l of Object.keys(T)) T[l].tab_shiva = (TX[l] || TX.en).tab;
  const X = () => TX[lang] || TX.en;
  const root = $("#shiva");

  // Tamil text -> other scripts (same Unicode layout) or a plain Latin reading.
  const OFF = { te: 0x80, kn: 0x100, ml: 0x180, hi: -0x280 };
  const FIX = { te: { "ழ": "ళ", "ன": "న" }, kn: { "ழ": "ಳ", "ன": "ನ" }, ml: { "ன": "ന" }, hi: {} };
  function taScript(s, l) {
    if (l === "ta") return s;
    if (l === "en") return taLatin(s);
    // Tamil spelling hides voiced sounds; restore the usual reading (Rangam, Chandra, Ambal…).
    const VC = { "க": "ங", "ட": "ண", "த": "த", "ப": "ப" };
    const a = [...s], voiced = new Set();
    let prev = "";
    for (let i = 0; i < a.length; i++) {
      const ch = a[i];
      if (LC[ch]) {
        const doubled = a[i - 1] === "்" && a[i - 2] === ch;
        const geminate = a[i + 1] === "்" && a[i + 2] === ch;
        if (!doubled && !geminate && VC[ch] && (prev === "v" || prev === "n")) voiced.add(i);
        if (a[i + 1] === "்") { prev = "ஙஞணநமன".includes(ch) ? "n" : "c"; i++; } else { prev = "v"; if (LS[a[i + 1]]) i++; }
      } else prev = LV[ch] ? "v" : "";
    }
    const VOI = { "க": 0x0b97, "ட": 0x0ba1, "த": 0x0ba6, "ப": 0x0bac };   // ga, dda, da, ba slots (empty in Tamil)
    let o = "";
    for (let i = 0; i < a.length; i++) {
      const ch = a[i];
      const c = voiced.has(i) ? VOI[ch] : ch.codePointAt(0);
      if (FIX[l][ch] && !voiced.has(i)) o += FIX[l][ch];
      else if (c === 0x0b83) o += String.fromCodePoint(0x0903 + (OFF[l] + 0x280));
      else if (c >= 0x0b82 && c <= 0x0bcd) o += String.fromCodePoint(c + OFF[l]);
      else o += ch;
    }
    return o;
  }
  const LC = { "க": "k", "ங": "ng", "ச": "ch", "ஞ": "nj", "ட": "t", "ண": "n", "த": "th", "ந": "n", "ப": "p", "ம": "m", "ய": "y", "ர": "r", "ல": "l", "வ": "v",
    "ழ": "zh", "ள": "l", "ற": "r", "ன": "n", "ஜ": "j", "ஷ": "sh", "ஸ": "s", "ஹ": "h", "ஶ": "sh" };
  const LV = { "அ": "a", "ஆ": "aa", "இ": "i", "ஈ": "ee", "உ": "u", "ஊ": "oo", "எ": "e", "ஏ": "e", "ஐ": "ai", "ஒ": "o", "ஓ": "o", "ஔ": "au" };
  const LS = { "ா": "aa", "ி": "i", "ீ": "ee", "ு": "u", "ூ": "oo", "ெ": "e", "ே": "e", "ை": "ai", "ொ": "o", "ோ": "o", "ௌ": "au" };
  const VOICE = { "க": "g", "ச": "s", "ட": "d", "த": "dh", "ப": "b" };
  function taLatin(s) {
    const a = [...s]; let o = "", prev = "";   // prev: "v" vowel, "n" nasal, "" word start / other
    for (let i = 0; i < a.length; i++) {
      const ch = a[i], nx = a[i + 1];
      if (LC[ch]) {
        let r = LC[ch];
        const doubled = a[i - 1] === "்" && a[i - 2] === ch;
        if (!doubled && VOICE[ch] && (prev === "v" || prev === "n")) r = VOICE[ch];
        if (ch === "ச" && prev === "") r = "s";
        if (ch === "ச" && a[i - 2] === "ஞ") r = "j";
        if (ch === "ற" && doubled) r = "r";
        if (nx === "்" && a[i + 2] === ch) r = ch === "ச" ? "c" : ch === "ற" ? "t" : LC[ch];   // first half of a double letter
        if (nx === "்" && ((ch === "ஞ" && a[i + 2] === "ச") || (ch === "ங" && a[i + 2] === "க"))) r = "n";
        o += r;
        if (nx === "்") { i++; prev = "ஙஞணநமன".includes(ch) ? "n" : "c"; }
        else if (LS[nx]) { o += LS[nx]; i++; prev = "v"; }
        else { o += "a"; prev = "v"; }
      } else if (LV[ch]) { o += LV[ch]; prev = "v"; }
      else if (ch === "ஃ") { o += "h"; prev = "c"; }
      else { o += ch; prev = ""; }
    }
    return o.replace(/(^|[\s(])([a-z])/g, (m, p, c) => p + c.toUpperCase());
  }
  globalThis.__taScript = taScript;

  const v = document.querySelector('script[src^="shiva-ui.js"]')?.src.split("?")[1];
  const get = (f) => fetch(`data/${f}.json${v ? "?" + v : ""}`).then((r) => r.json());
  let SP = null, TM = null, near = null, PR = null, prKey = "";
  const st = { q: "", dist: "", nadu: "", size: +(localStorage.getItem("sp_size") || 1.1) };
  const visited = () => new Set(JSON.parse(localStorage.getItem("visited_temples") || "[]"));

  function km(a, b, c, d) {
    const R = 6371, r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  const tName = (t) => (lang === "ta" ? t[2] || t[1] : lang === "en" ? t[1] : t[2] ? taScript(t[2], lang) : t[1]);
  const tTown = (t) => (lang === "ta" ? t[4] || t[3] : lang === "en" ? t[3] : t[4] ? taScript(t[4], lang) : t[3]);
  const pair = (en, ta) => (lang === "ta" ? ta || en : lang === "en" ? en : ta ? taScript(ta, lang) : en);

  function templeList() {
    const x = X(), vis = visited(), q = st.q.toLowerCase();
    let rows = TM.filter((t) => (!st.dist || t[5] === st.dist) && (!st.nadu || t[7] === st.nadu) &&
      (!q || [t[1], t[2], t[3], t[4], t[5], t[11], t[12]].join(" ").toLowerCase().includes(q)));
    if (near) rows = rows.map((t) => [t, km(near[0], near[1], t[8], t[9])]).sort((a, b) => a[1] - b[1]).slice(0, 40);
    else rows = rows.map((t) => [t, null]);
    return `<p class="muted small">${rows.length} ${x.shown} · ✓ ${vis.size}</p>` + rows.map(([t, d]) => `
      <details class="temple"><summary><b>${esc(tName(t))}</b> · ${esc(tTown(t))}${d != null ? ` · ${d.toFixed(0)} ${x.km}` : ""}${vis.has(String(t[0])) ? " ✓" : ""}</summary>
        <div class="muted small">${esc(t[5])}, ${esc(t[6])} · ${esc(t[7])}</div>
        ${t[11] ? `<div>${x.goddess}: ${esc(pair(t[11], t[12]))}</div>` : ""}
        ${t[13] ? `<div>${x.tree}: ${esc(pair(t[13], t[14]))}</div>` : ""}
        ${t[15] ? `<div>${x.tank}: ${esc(pair(t[15], t[16]))}</div>` : ""}
        ${t[10].length ? `<div>${x.sung}: ${t[10].map((i) => x.saints[i]).join(", ")}</div>` : ""}
        <div class="row small"><a class="ghost sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${t[8]},${t[9]}">🗺 ${x.map}</a>
          <label><input type="checkbox" data-vis="${t[0]}" ${vis.has(String(t[0])) ? "checked" : ""}> ${x.visited}</label></div></details>`).join("");
  }

  async function pradoshamList() {
    const key = lang + cityParams();
    if (PR && prKey === key) return PR;
    const now = new Date(), out = [], want = FEST[lang] || FEST.en;
    for (let i = 0; i < 12; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const m = await fetch(`/api/month?year=${dt.getFullYear()}&month=${dt.getMonth() + 1}&${cityParams()}`).then((r) => r.json());
      for (const d of m.days) {
        const f = d.festivals.filter((x) => want.includes(x) || x === SHIVARATRI[lang] || /maha.?shiv|மகா சிவ|మహా శివ|ಮಹಾ ಶಿವ|മഹാ ശിവ|महाशिव/i.test(x));
        if (f.length && d.date >= now.toISOString().slice(0, 10)) { const y = new Date(new Date(d.date).getTime() - 864e5).toISOString().slice(0, 10); if (!(out.length && out[out.length - 1][0] === y && out[out.length - 1][3] === f.join(" · "))) out.push([d.date, d.weekday, d.tithi, f.join(" · ")]); }
      }
    }
    PR = out; prKey = key; return out;
  }
  function ics(date, title) {
    const s = date.replace(/-/g, "");
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TRIVISTA//Pradosham//EN", "BEGIN:VEVENT", `UID:${s}-${Date.now()}@trivista`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART:${s}T163000`, `DTEND:${s}T183000`, `SUMMARY:${title}`,
      "BEGIN:VALARM", "TRIGGER:-P2D", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM",
      "BEGIN:VALARM", "TRIGGER:-PT30M", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "pradosham.ics"; a.click();
  }

  function render() {
    const x = X();
    if (!SP || !TM) { root.innerHTML = `<div class="leaf-card muted">…</div>`; return; }
    const dists = [...new Set(TM.map((t) => t[5]))].sort(), nadus = [...new Set(TM.map((t) => t[7]))];
    root.innerHTML = `
      <div class="leaf-card"><h3>${x.sp}</h3><p class="muted small">${x.by}</p>
        <div class="row small">${x.size}: <button class="ghost sm" id="sp-minus">A−</button><button class="ghost sm" id="sp-plus">A+</button></div>
        <ol class="sp-lines" style="font-size:${st.size}rem">${SP.map((l) => `<li>${esc(taScript(l, lang))}</li>`).join("")}</ol></div>
      <div class="leaf-card"><h3>${x.japa}</h3><p class="bh-text">${esc(globalThis.__conv ? globalThis.__conv("ॐ नमः शिवाय") : "ॐ नमः शिवाय")}</p>
        <button class="primary" id="sp-japa">📿 ${x.open}</button></div>
      <div class="leaf-card"><h3>${x.pr}</h3><div id="pr-list" class="muted">…</div></div>
      <div class="leaf-card"><h3>${x.temples}</h3>
        <input id="tm-q" placeholder="${x.search}" value="${esc(st.q)}">
        <div class="row small"><label>${x.dist}<select id="tm-d"><option value="">${x.all}</option>${dists.map((d) => `<option ${d === st.dist ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
          <label>${x.nadu}<select id="tm-n"><option value="">${x.all}</option>${nadus.map((d) => `<option ${d === st.nadu ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
          <button class="ghost" id="tm-near">${x.near}</button></div>
        <div id="tm-list">${templeList()}</div><p class="muted small">${x.src}</p></div>`;
    const fs = (d) => { st.size = Math.min(2, Math.max(0.8, st.size + d)); localStorage.setItem("sp_size", st.size); root.querySelector(".sp-lines").style.fontSize = st.size + "rem"; };
    $("#sp-minus").onclick = () => fs(-0.1); $("#sp-plus").onclick = () => fs(0.1);
    $("#sp-japa").onclick = () => document.querySelector('button[data-tab="tools"]').click();
    const redraw = () => { $("#tm-list").innerHTML = templeList(); };
    $("#tm-q").oninput = (e) => { st.q = e.target.value; redraw(); };
    $("#tm-d").onchange = (e) => { st.dist = e.target.value; redraw(); };
    $("#tm-n").onchange = (e) => { st.nadu = e.target.value; redraw(); };
    $("#tm-near").onclick = () => navigator.geolocation?.getCurrentPosition((p) => { near = [p.coords.latitude, p.coords.longitude]; redraw(); }, () => {});
    $("#tm-list").onchange = (e) => {
      const id = e.target.dataset.vis; if (!id) return;
      const s = visited(); e.target.checked ? s.add(id) : s.delete(id);
      localStorage.setItem("visited_temples", JSON.stringify([...s]));
    };
    pradoshamList().then((L) => {
      const box = $("#pr-list"); if (!box) return;
      box.classList.remove("muted");
      box.innerHTML = `<table class="mu"><tbody>${L.map((r, i) => `<tr><td>${esc(r[0])}<br><span class="muted small">${esc(r[1])}</span></td><td><b>${esc(r[3])}</b><br><span class="muted small">${esc(r[2])}</span></td>
        <td><button class="ghost sm" data-pr="${i}">🔔 ${x.ics}</button></td></tr>`).join("")}</tbody></table>`;
      box.onclick = (e) => { const b = e.target.closest("button[data-pr]"); if (b) { const r = L[+b.dataset.pr]; ics(r[0], r[3]); } };
    }).catch(() => { const b = $("#pr-list"); if (b) b.textContent = ""; });
  }
  let loading = null;
  const open = () => { render(); loading ||= Promise.all([get("sivapuranam"), get("temples")]).then(([s, t]) => { SP = s; TM = t; render(); }); };
  document.querySelector('button[data-tab="shiva"]').addEventListener("click", open);
  new MutationObserver(() => { if (root.classList.contains("on")) render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
