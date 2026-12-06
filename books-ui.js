// Gita & Kural tab: a kural and a Gita verse for each day, plus look-up of any kural or verse.
// Data: data/kural.json (tk120404/thirukkural, Apache-2.0; Mu. Varadarasanar urai, G.U. Pope couplet)
// and data/gita.json (gita/gita, Unlicense; Swami Sivananda's English translation). Loaded on first open.
(() => {
  const TX = {
    ta: { tab: "கீதை · குறள்", kt: "இன்றைய திருக்குறள்", gt: "இன்றைய கீதை ஸ்லோகம்", any: "எந்தக் குறளும் பார்க்க", no: "குறள் எண் (1–1330)", ch: "அதிகாரம்", show: "காட்டு",
      urai: "மு. வரதராசனார் உரை", en: "ஆங்கில விளக்கம்", gita: "பகவத் கீதை", gch: "அத்தியாயம்", gv: "ஸ்லோகம்", mean: "பொருள் (ஆங்கிலம், சுவாமி சிவானந்தர்)", prev: "◀ முந்தையது", next: "அடுத்தது ▶",
      gnote: "கீதை ஸ்லோகங்கள் தமிழ் எழுத்தில் தானாக மாற்றப்பட்டவை. தமிழ்ப் பொருள் விரைவில்." },
    en: { tab: "Gita · Kural", kt: "Thirukkural of the day", gt: "Gita verse of the day", any: "View any kural", no: "Kural number (1–1330)", ch: "Chapter", show: "Show",
      urai: "Tamil commentary (Mu. Varadarasanar)", en: "Explanation", gita: "Bhagavad Gita", gch: "Chapter", gv: "Verse", mean: "Meaning (Swami Sivananda)", prev: "◀ Previous", next: "Next ▶", gnote: "" },
    te: { tab: "గీత · కురళ్", kt: "నేటి తిరుక్కురళ్", gt: "నేటి గీతా శ్లోకం", any: "ఏ కురళ్ అయినా చూడండి", no: "కురళ్ సంఖ్య (1–1330)", ch: "అధ్యాయం", show: "చూపు",
      urai: "తమిళ వ్యాఖ్యానం", en: "వివరణ (ఆంగ్లం)", gita: "భగవద్గీత", gch: "అధ్యాయం", gv: "శ్లోకం", mean: "అర్థం (ఆంగ్లం, స్వామి శివానంద)", prev: "◀ ముందుది", next: "తరువాత ▶",
      gnote: "శ్లోకాలు తెలుగు లిపిలోకి స్వయంచాలకంగా మార్చబడ్డాయి. తెలుగు అర్థం త్వరలో." },
    kn: { tab: "ಗೀತೆ · ಕುರಳ್", kt: "ಇಂದಿನ ತಿರುಕ್ಕುರಳ್", gt: "ಇಂದಿನ ಗೀತಾ ಶ್ಲೋಕ", any: "ಯಾವುದೇ ಕುರಳ್ ನೋಡಿ", no: "ಕುರಳ್ ಸಂಖ್ಯೆ (1–1330)", ch: "ಅಧ್ಯಾಯ", show: "ತೋರಿಸು",
      urai: "ತಮಿಳು ವ್ಯಾಖ್ಯಾನ", en: "ವಿವರಣೆ (ಇಂಗ್ಲಿಷ್)", gita: "ಭಗವದ್ಗೀತೆ", gch: "ಅಧ್ಯಾಯ", gv: "ಶ್ಲೋಕ", mean: "ಅರ್ಥ (ಇಂಗ್ಲಿಷ್, ಸ್ವಾಮಿ ಶಿವಾನಂದ)", prev: "◀ ಹಿಂದಿನದು", next: "ಮುಂದಿನದು ▶",
      gnote: "ಶ್ಲೋಕಗಳನ್ನು ಕನ್ನಡ ಲಿಪಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬದಲಾಯಿಸಲಾಗಿದೆ. ಕನ್ನಡ ಅರ್ಥ ಶೀಘ್ರದಲ್ಲೇ." },
    ml: { tab: "ഗീത · കുറൾ", kt: "ഇന്നത്തെ തിരുക്കുറൾ", gt: "ഇന്നത്തെ ഗീതാ ശ്ലോകം", any: "ഏത് കുറളും കാണുക", no: "കുറൾ നമ്പർ (1–1330)", ch: "അധ്യായം", show: "കാണിക്കുക",
      urai: "തമിഴ് വ്യാഖ്യാനം", en: "വിശദീകരണം (ഇംഗ്ലീഷ്)", gita: "ഭഗവദ്ഗീത", gch: "അധ്യായം", gv: "ശ്ലോകം", mean: "അർത്ഥം (ഇംഗ്ലീഷ്, സ്വാമി ശിവാനന്ദ)", prev: "◀ മുമ്പത്തേത്", next: "അടുത്തത് ▶",
      gnote: "ശ്ലോകങ്ങൾ മലയാള ലിപിയിലേക്ക് സ്വയം മാറ്റിയതാണ്. മലയാള അർത്ഥം ഉടൻ." },
    hi: { tab: "गीता · कुरल", kt: "आज का तिरुक्कुरल", gt: "आज का गीता श्लोक", any: "कोई भी कुरल देखें", no: "कुरल संख्या (1–1330)", ch: "अध्याय", show: "दिखाएँ",
      urai: "तमिल व्याख्या", en: "व्याख्या (अंग्रेज़ी)", gita: "भगवद्गीता", gch: "अध्याय", gv: "श्लोक", mean: "अर्थ (अंग्रेज़ी, स्वामी शिवानंद)", prev: "◀ पिछला", next: "अगला ▶",
      gnote: "हिंदी अर्थ जल्द ही।" },
  };
  for (const l of Object.keys(T)) T[l].tab_books = (TX[l] || TX.en).tab;
  const X = () => TX[lang] || TX.en;
  const root = $("#books");
  const v = document.querySelector('script[src^="books-ui.js"]')?.src.split("?")[1];
  const get = (f) => fetch(`data/${f}.json${v ? "?" + v : ""}`).then((r) => r.json());
  let K = null, G = null;
  const conv = (s) => (globalThis.__conv ? globalThis.__conv(s) : s);
  const day = Math.floor((Date.now() - new Date(2026, 0, 1)) / 864e5);
  const kIdx = ((day % 1330) + 1330) % 1330, gIdx = ((day % 701) + 701) % 701;
  let kSel = kIdx, gSel = gIdx;

  const chapOf = (i) => K.chapters.find((c) => i + 1 >= c[5] && i + 1 <= c[6]);
  function kuralHtml(i) {
    const x = X(), k = K.kural[i], c = chapOf(i);
    return `<div class="kural"><div class="muted small">${i + 1} · ${c[1]} (${c[2]}) · ${c[3]}</div>
      <p class="k-lines">${esc(k[0])}<br>${esc(k[1])}</p>
      ${!["ta", "en"].includes(lang) && globalThis.__taScript ? `<p class="k-lines">${esc(globalThis.__taScript(k[0], lang))}<br>${esc(globalThis.__taScript(k[1], lang))}</p>` : ""}
      ${lang !== "ta" ? `<p class="muted small"><i>${esc(k[5])}</i></p>` : ""}
      ${lang === "ta" ? `<p><b>${x.urai}:</b> ${esc(k[2])}</p>` : ""}
      <p><b>${x.en}:</b> ${esc(k[3])}</p>
      <p class="muted small"><i>${esc(k[4])}</i> (G.U. Pope)</p>
      ${lang === "ta" ? "" : `<details><summary class="muted small">${x.urai}</summary><p>${esc(k[2])}</p></details>`}</div>`;
  }
  function verseHtml(i) {
    const x = X(), [c, n, lines, mean] = G.verses[i], ch = G.chapters[c - 1];
    return `<div class="gverse"><div class="muted small">${x.gch} ${c} · ${esc(conv(ch[1]))} (${esc(ch[2])}) · ${x.gv} ${n}</div>
      <p class="g-lines">${lines.map((l) => esc(conv(l))).join("<br>")}</p>
      <p><b>${x.mean}:</b> ${esc(mean)}</p></div>`;
  }
  function render() {
    const x = X();
    if (!K || !G) { root.innerHTML = `<div class="leaf-card muted">…</div>`; return; }
    const kc = chapOf(kSel), gv = G.verses[gSel];
    root.innerHTML = `
      <div class="leaf-card"><h3>${x.kt}</h3>${kuralHtml(kIdx)}</div>
      <div class="leaf-card"><h3>${x.any}</h3>
        <div class="row small"><label>${x.no}<input id="k-no" type="number" min="1" max="1330" value="${kSel + 1}"></label>
          <label>${x.ch}<select id="k-ch">${K.chapters.map((c) => `<option value="${c[5]}" ${c === kc ? "selected" : ""}>${c[0]}. ${c[1]}${lang === "ta" ? "" : " · " + c[2]}</option>`).join("")}</select></label></div>
        <div id="k-view">${kuralHtml(kSel)}</div>
        <div class="row small"><button class="ghost" id="k-prev">${x.prev}</button><button class="ghost" id="k-next">${x.next}</button></div></div>
      <div class="leaf-card"><h3>${x.gt}</h3>${verseHtml(gIdx)}</div>
      <div class="leaf-card"><h3>${x.gita}</h3>
        <div class="row small"><label>${x.gch}<select id="g-ch">${G.chapters.map((c) => `<option value="${c[0]}" ${c[0] === gv[0] ? "selected" : ""}>${c[0]}. ${esc(conv(c[1]))} · ${esc(c[2])}</option>`).join("")}</select></label>
          <label>${x.gv}<select id="g-v">${G.verses.map((w, i) => (w[0] === gv[0] ? `<option value="${i}" ${i === gSel ? "selected" : ""}>${w[1]}</option>` : "")).join("")}</select></label></div>
        <div id="g-view">${verseHtml(gSel)}</div>
        <div class="row small"><button class="ghost" id="g-prev">${x.prev}</button><button class="ghost" id="g-next">${x.next}</button></div>
        ${x.gnote ? `<p class="muted small">${x.gnote}</p>` : ""}
        <p class="muted small">Sources: tk120404/thirukkural (Apache-2.0), gita/gita (public domain).</p></div>`;
    const setK = (i) => { kSel = Math.max(0, Math.min(1329, i)); render(); };
    const setG = (i) => { gSel = Math.max(0, Math.min(G.verses.length - 1, i)); render(); };
    $("#k-no").onchange = (e) => setK(+e.target.value - 1);
    $("#k-ch").onchange = (e) => setK(+e.target.value - 1);
    $("#k-prev").onclick = () => setK(kSel - 1); $("#k-next").onclick = () => setK(kSel + 1);
    $("#g-ch").onchange = (e) => setG(G.verses.findIndex((w) => w[0] === +e.target.value));
    $("#g-v").onchange = (e) => setG(+e.target.value);
    $("#g-prev").onclick = () => setG(gSel - 1); $("#g-next").onclick = () => setG(gSel + 1);
  }
  let loading = null;
  const open = () => { render(); loading ||= Promise.all([get("kural"), get("gita")]).then(([k, g]) => { K = k; G = g; render(); }); };
  document.querySelector('button[data-tab="books"]').addEventListener("click", open);
  new MutationObserver(() => { if (root.classList.contains("on")) render(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
