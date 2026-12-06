// Murugan tab: Devaraya Swamigal's Kanda Sashti Kavasams (Project Madurai text), Om Saravanabhava
// japa, the coming Murugan viratham days and the main Murugan temples (Arupadai Veedu first).
(() => {
  const TX = {
    ta: { tab: "முருகன்", kav: "கந்த சஷ்டி கவசம்", by: "தேவராய சுவாமிகள் அருளிய ஆறு படைவீட்டுக் கவசங்கள்", which: "கவசம்", kappu: "காப்பு", size: "எழுத்து அளவு",
      japa: "ஓம் சரவணபவ ஜபம்", open: "ஜப எண்ணிக்கை திற", more: "சுப்ரமண்ய புஜங்கம் மற்றும் ஸ்லோகங்கள்: பக்தி பகுதி", vr: "வரும் முருகன் விரத நாட்கள்", ics: "நினைவூட்டல்",
      temples: "முருகன் கோயில்கள்", arupadai: "ஆறுபடை வீடுகள்", others: "பிற முக்கிய கோயில்கள்", search: "தேடு (ஊர், மாவட்டம்)", near: "📍 அருகிலுள்ளவை", map: "வரைபடம்",
      visited: "சென்றுள்ளேன்", km: "கி.மீ", src: "கவசம்: Project Madurai மின்னூல். இருப்பிடங்கள் தோராயமானவை; செல்லும் முன் சரிபார்க்கவும்." },
    en: { tab: "Murugan", kav: "Kanda Sashti Kavasam", by: "Devaraya Swamigal's six kavasams, one for each Arupadai Veedu", which: "Kavasam", kappu: "Kaappu", size: "Text size",
      japa: "Om Saravanabhava japa", open: "Open chant counter", more: "Subramanya Bhujangam and slokas: see the Bhakti tab", vr: "Coming Murugan viratham days", ics: "Reminder",
      temples: "Murugan temples", arupadai: "Arupadai Veedu (six abodes)", others: "Other major temples", search: "Search (town, district)", near: "📍 Near me", map: "Map",
      visited: "Visited", km: "km", src: "Kavasam text: Project Madurai etext. Locations are approximate; please check before you travel." },
    te: { tab: "మురుగన్", kav: "కంద షష్ఠి కవచం", by: "దేవరాయ స్వామిగళ్ ఆరు కవచాలు (తమిళం)", which: "కవచం", kappu: "కాప్పు", size: "అక్షర పరిమాణం",
      japa: "ఓం శరవణభవ జపం", open: "జప గణన తెరవండి", more: "సుబ్రహ్మణ్య భుజంగం: భక్తి విభాగం చూడండి", vr: "రాబోయే మురుగన్ వ్రత దినాలు", ics: "రిమైండర్",
      temples: "మురుగన్ ఆలయాలు", arupadai: "ఆరుపడై వీడు (ఆరు క్షేత్రాలు)", others: "ఇతర ప్రధాన ఆలయాలు", search: "వెతకండి (ఊరు, జిల్లా)", near: "📍 దగ్గరలో", map: "మ్యాప్",
      visited: "దర్శించాను", km: "కి.మీ", src: "కవచం: Project Madurai. స్థానాలు సుమారుగా ఉన్నాయి; ప్రయాణానికి ముందు సరిచూసుకోండి." },
    kn: { tab: "ಮುರುಗನ್", kav: "ಕಂದ ಷಷ್ಠಿ ಕವಚ", by: "ದೇವರಾಯ ಸ್ವಾಮಿಗಳ್ ಆರು ಕವಚಗಳು (ತಮಿಳು)", which: "ಕವಚ", kappu: "ಕಾಪ್ಪು", size: "ಅಕ್ಷರ ಗಾತ್ರ",
      japa: "ಓಂ ಶರವಣಭವ ಜಪ", open: "ಜಪ ಎಣಿಕೆ ತೆರೆಯಿರಿ", more: "ಸುಬ್ರಹ್ಮಣ್ಯ ಭುಜಂಗ: ಭಕ್ತಿ ವಿಭಾಗ ನೋಡಿ", vr: "ಮುಂದಿನ ಮುರುಗನ್ ವ್ರತ ದಿನಗಳು", ics: "ಜ್ಞಾಪನೆ",
      temples: "ಮುರುಗನ್ ದೇವಾಲಯಗಳು", arupadai: "ಆರುಪಡೈ ವೀಡು (ಆರು ಕ್ಷೇತ್ರಗಳು)", others: "ಇತರ ಪ್ರಮುಖ ದೇವಾಲಯಗಳು", search: "ಹುಡುಕಿ (ಊರು, ಜಿಲ್ಲೆ)", near: "📍 ಹತ್ತಿರದ", map: "ನಕ್ಷೆ",
      visited: "ಭೇಟಿ ನೀಡಿದ್ದೇನೆ", km: "ಕಿ.ಮೀ", src: "ಕವಚ: Project Madurai. ಸ್ಥಳಗಳು ಅಂದಾಜು; ಪ್ರಯಾಣದ ಮೊದಲು ಪರಿಶೀಲಿಸಿ." },
    ml: { tab: "മുരുകൻ", kav: "കന്ദ ഷഷ്ഠി കവചം", by: "ദേവരായ സ്വാമികളുടെ ആറ് കവചങ്ങൾ (തമിഴ്)", which: "കവചം", kappu: "കാപ്പ്", size: "അക്ഷര വലുപ്പം",
      japa: "ഓം ശരവണഭവ ജപം", open: "ജപ എണ്ണം തുറക്കുക", more: "സുബ്രഹ്മണ്യ ഭുജംഗം: ഭക്തി വിഭാഗം കാണുക", vr: "വരുന്ന മുരുകൻ വ്രത ദിനങ്ങൾ", ics: "ഓർമ്മപ്പെടുത്തൽ",
      temples: "മുരുകൻ ക്ഷേത്രങ്ങൾ", arupadai: "ആറുപടൈ വീട് (ആറ് ക്ഷേത്രങ്ങൾ)", others: "മറ്റ് പ്രധാന ക്ഷേത്രങ്ങൾ", search: "തിരയുക (ഊര്, ജില്ല)", near: "📍 അടുത്തുള്ളവ", map: "മാപ്പ്",
      visited: "സന്ദർശിച്ചു", km: "കി.മീ", src: "കവചം: Project Madurai. സ്ഥലങ്ങൾ ഏകദേശം; യാത്രയ്ക്ക് മുമ്പ് ഉറപ്പാക്കുക." },
    hi: { tab: "मुरुगन", kav: "कंद षष्ठी कवचम्", by: "देवराय स्वामिगळ के छह कवच (तमिल)", which: "कवच", kappu: "काप्पु", size: "अक्षर आकार",
      japa: "ॐ शरवणभव जप", open: "जप गणना खोलें", more: "सुब्रह्मण्य भुजंगम्: भक्ति भाग देखें", vr: "आगामी मुरुगन व्रत दिन", ics: "रिमाइंडर",
      temples: "मुरुगन मंदिर", arupadai: "आरुपडै वीडु (छह धाम)", others: "अन्य प्रमुख मंदिर", search: "खोजें (नगर, ज़िला)", near: "📍 पास के", map: "नक्शा",
      visited: "दर्शन किए", km: "कि.मी.", src: "कवच: Project Madurai. स्थान अनुमानित हैं; यात्रा से पहले जाँच लें।" },
  };
  // [en name, ta name, town en, town ta, district/place, lat, lng, arupadai?]
  const TEMPLES = [
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Thiruparankundram", "திருப்பரங்குன்றம்", "Madurai", 9.8794, 78.0718, 1],
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Tiruchendur", "திருச்செந்தூர்", "Thoothukudi", 8.4960, 78.1259, 1],
    ["Dhandayuthapani Swamy", "தண்டாயுதபாணி சுவாமி", "Palani", "பழனி", "Dindigul", 10.4386, 77.5207, 1],
    ["Swaminatha Swamy", "சுவாமிநாத சுவாமி", "Swamimalai", "சுவாமிமலை", "Thanjavur", 10.9572, 79.3266, 1],
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Thiruthani", "திருத்தணி", "Tiruvallur", 13.1757, 79.6096, 1],
    ["Pazhamudircholai Murugan", "பழமுதிர்சோலை முருகன்", "Alagar Kovil", "அழகர் கோவில்", "Madurai", 10.0790, 78.2157, 1],
    ["Marudhamalai Subramaniya Swamy", "மருதமலை சுப்பிரமணிய சுவாமி", "Marudhamalai", "மருதமலை", "Coimbatore", 11.0468, 76.8536, 0],
    ["Vadapalani Andavar", "வடபழனி ஆண்டவர்", "Vadapalani", "வடபழனி", "Chennai", 13.0504, 80.2121, 0],
    ["Kandaswamy (Kandakottam)", "கந்தசுவாமி (கந்தகோட்டம்)", "Park Town", "பார்க் டவுன்", "Chennai", 13.0927, 80.2847, 0],
    ["Kandaswamy", "கந்தசுவாமி", "Thiruporur", "திருப்போரூர்", "Chengalpattu", 12.7259, 80.1897, 0],
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Kundrathur", "குன்றத்தூர்", "Chennai", 12.9968, 80.0947, 0],
    ["Kumarakottam", "குமரகோட்டம்", "Kanchipuram", "காஞ்சிபுரம்", "Kanchipuram", 12.8406, 79.7012, 0],
    ["Singaravelar", "சிங்காரவேலர்", "Sikkal", "சிக்கல்", "Nagapattinam", 10.7567, 79.7656, 0],
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Ettukudi", "எட்டுக்குடி", "Nagapattinam", 10.6654, 79.7116, 0],
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Vayalur", "வயலூர்", "Tiruchirappalli", 10.8361, 78.6063, 0],
    ["Shanmuganathar", "சண்முகநாதர்", "Viralimalai", "விராலிமலை", "Pudukkottai", 10.6034, 78.5458, 0],
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Chennimalai", "சென்னிமலை", "Erode", 11.1650, 77.6039, 0],
    ["Subramaniya Swamy", "சுப்பிரமணிய சுவாமி", "Sivanmalai", "சிவன்மலை", "Tiruppur", 11.0218, 77.5046, 0],
    ["Kazhugachalamoorthy", "கழுகாசலமூர்த்தி", "Kazhugumalai", "கழுகுமலை", "Thoothukudi", 9.1485, 77.7066, 0],
    ["Murugan", "முருகன்", "Mayilam", "மயிலம்", "Villupuram", 12.1409, 79.6170, 0],
    ["Murugan (Batu Caves)", "முருகன் (பத்துமலை)", "Batu Caves", "பத்துமலை", "Selangor, Malaysia", 3.2379, 101.6840, 0],
    ["Kathirkamam Murugan", "கதிர்காமம் முருகன்", "Kataragama", "கதிர்காமம்", "Sri Lanka", 6.4134, 81.3346, 0],
    ["Nallur Kandaswamy", "நல்லூர் கந்தசுவாமி", "Nallur, Jaffna", "நல்லூர், யாழ்ப்பாணம்", "Sri Lanka", 9.6747, 80.0293, 0],
  ];
  const KEYS = ["sashti", "karthigai", "aadi_krithigai", "thaipusam", "panguni_uthiram", "vaikasi_visakam", "skanda_sashti"];
  for (const l of Object.keys(T)) T[l].tab_murugan = (TX[l] || TX.en).tab;
  const X = () => TX[lang] || TX.en;
  const root = $("#murugan");
  const v = document.querySelector('script[src^="murugan-ui.js"]')?.src.split("?")[1];
  const get = (f) => fetch(`data/${f}.json${v ? "?" + v : ""}`).then((r) => r.json());
  const ta = (s) => (globalThis.__taScript ? globalThis.__taScript(s, lang) : s);
  let KV = null, TB = null, near = null, VR = null, vrKey = "", part = 1;
  const st = { q: "", size: +(localStorage.getItem("sp_size") || 1.1) };
  const visited = () => new Set(JSON.parse(localStorage.getItem("visited_murugan") || "[]"));
  const km = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  const nm = (t) => (lang === "en" ? `${t[0]}, ${t[2]}` : `${ta(t[1])}, ${ta(t[3])}`);

  function templeList() {
    const x = X(), vis = visited(), q = st.q.toLowerCase();
    let rows = TEMPLES.map((t, i) => [t, i]).filter(([t]) => !q || t.join(" ").toLowerCase().includes(q));
    if (near) rows = rows.map(([t, i]) => [t, i, km(near[0], near[1], t[5], t[6])]).sort((a, b) => a[2] - b[2]);
    const item = ([t, i, d]) => `<li><b>${esc(nm(t))}</b> · <span class="muted small">${esc(t[4])}</span>${d != null ? ` · ${d.toFixed(0)} ${x.km}` : ""}
      <a class="ghost sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t[0] + " temple " + t[2])}">🗺 ${x.map}</a>
      <label class="small"><input type="checkbox" data-vis="${i}" ${vis.has(String(i)) ? "checked" : ""}> ${x.visited}</label></li>`;
    if (near) return `<ol class="mtemples">${rows.map(item).join("")}</ol>`;
    return `<h4>${x.arupadai}</h4><ol class="mtemples">${rows.filter(([t]) => t[7]).map(item).join("")}</ol>
      <h4>${x.others}</h4><ul class="mtemples">${rows.filter(([t]) => !t[7]).map(item).join("")}</ul>`;
  }
  async function virathams() {
    const key = lang + cityParams();
    if (VR && vrKey === key) return VR;
    const ex = TB.regional.festival_extra, base = TB.festival;
    const labels = new Set(KEYS.flatMap((k) => [ex[lang]?.[k], ex.ta[k], ex.en[k], base[lang]?.[k], base.ta?.[k], base.en?.[k]]).filter(Boolean));
    const now = new Date(), out = [];
    for (let i = 0; i < 12; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const m = await fetch(`/api/month?year=${dt.getFullYear()}&month=${dt.getMonth() + 1}&${cityParams()}`).then((r) => r.json());
      for (const d of m.days) {
        const f = d.festivals.filter((x) => labels.has(x));
        if (f.length && d.date >= now.toISOString().slice(0, 10)) out.push([d.date, d.weekday, f.join(" · "), d.tamil_month]);
      }
    }
    VR = out.filter((r, i) => !(i && new Date(r[0]) - new Date(out[i - 1][0]) === 864e5 && r[2] === out[i - 1][2])); vrKey = key; return VR;
  }
  function ics(date, title) {
    const s = date.replace(/-/g, "");
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TRIVISTA//Murugan//EN", "BEGIN:VEVENT", `UID:${s}-${Date.now()}@trivista`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART;VALUE=DATE:${s}`, `SUMMARY:${title}`,
      "BEGIN:VALARM", "TRIGGER:-PT12H", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "murugan.ics"; a.click();
  }

  function render() {
    const x = X();
    if (!KV || !TB) { root.innerHTML = `<div class="leaf-card muted">…</div>`; return; }
    const P = KV.parts[part];
    root.innerHTML = `
      <div class="leaf-card"><h3>${x.kav}</h3><p class="muted small">${x.by}</p>
        <div class="row small"><label>${x.which}<select id="kv-p">${KV.parts.map((p, i) => `<option value="${i}" ${i === part ? "selected" : ""}>${i + 1}. ${esc(ta(p.title))}</option>`).join("")}</select></label>
          ${x.size}: <button class="ghost sm" id="kv-minus">A−</button><button class="ghost sm" id="kv-plus">A+</button></div>
        <div class="kv-text" style="font-size:${st.size}rem">
          ${part === 1 ? `<h4>${x.kappu}</h4><p>${KV.kappu.filter((l) => !/வெண்பா$/.test(l)).map((l) => esc(ta(l))).join("<br>")}</p>` : ""}
          <h4>${esc(ta(P.title))}</h4><ol class="sp-lines">${P.lines.map((l) => `<li>${esc(ta(l))}</li>`).join("")}</ol></div></div>
      <div class="leaf-card"><h3>${x.japa}</h3><p class="bh-text">${esc(lang === "ta" ? "ஓம் சரவணபவ" : globalThis.__conv ? globalThis.__conv("ॐ शरवणभव") : "Om Saravanabhava")}</p>
        <button class="primary" id="kv-japa">📿 ${x.open}</button> <p class="muted small">${x.more}</p></div>
      <div class="leaf-card"><h3>${x.vr}</h3><div id="vr-list" class="muted">…</div></div>
      <div class="leaf-card"><h3>${x.temples}</h3>
        <input id="mt-q" class="tm-q" placeholder="${x.search}" value="${esc(st.q)}"> <button class="ghost" id="mt-near">${x.near}</button>
        <div id="mt-list">${templeList()}</div><p class="muted small">${x.src}</p></div>`;
    $("#kv-p").onchange = (e) => { part = +e.target.value; render(); };
    const fs = (d) => { st.size = Math.min(2, Math.max(0.8, st.size + d)); localStorage.setItem("sp_size", st.size); root.querySelector(".kv-text").style.fontSize = st.size + "rem"; };
    $("#kv-minus").onclick = () => fs(-0.1); $("#kv-plus").onclick = () => fs(0.1);
    $("#kv-japa").onclick = () => document.querySelector('button[data-tab="tools"]').click();
    const redraw = () => { $("#mt-list").innerHTML = templeList(); };
    $("#mt-q").oninput = (e) => { st.q = e.target.value; redraw(); };
    $("#mt-near").onclick = () => navigator.geolocation?.getCurrentPosition((p) => { near = [p.coords.latitude, p.coords.longitude]; redraw(); }, () => {});
    $("#mt-list").onchange = (e) => {
      const id = e.target.dataset.vis; if (id === undefined) return;
      const s = visited(); e.target.checked ? s.add(id) : s.delete(id);
      localStorage.setItem("visited_murugan", JSON.stringify([...s]));
    };
    virathams().then((L) => {
      const box = $("#vr-list"); if (!box) return;
      box.classList.remove("muted");
      box.innerHTML = `<table class="mu"><tbody>${L.map((r, i) => `<tr><td>${esc(r[0])}<br><span class="muted small">${esc(r[1])}</span></td><td><b>${esc(r[2])}</b><br><span class="muted small">${esc(r[3])}</span></td>
        <td><button class="ghost sm" data-vr="${i}">🔔 ${x.ics}</button></td></tr>`).join("")}</tbody></table>`;
      box.onclick = (e) => { const b = e.target.closest("button[data-vr]"); if (b) { const r = L[+b.dataset.vr]; ics(r[0], r[2]); } };
    }).catch(() => { const b = $("#vr-list"); if (b) b.textContent = ""; });
  }
  let loading = null;
  const open = () => { render(); loading ||= Promise.all([get("kavasam"), get("tables")]).then(([k, t]) => { KV = k; TB = t; render(); }); };
  document.querySelector('button[data-tab="murugan"]').addEventListener("click", open);
  new MutationObserver(() => { if (root.classList.contains("on")) render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
