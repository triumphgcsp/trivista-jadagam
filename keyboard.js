// On-screen letter keyboard for name boxes, in Tamil, Telugu, Kannada, Malayalam, Hindi or English.
(function () {
  const sp = (s) => s.split(" ");
  const KB = {
    ta: { label: "தமிழ்", rows: [
      sp("அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ ஃ"),
      sp("க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன"),
      sp("ஜ ஷ ஸ ஹ க்ஷ ஸ்ரீ"),
      sp("ா ி ீ ு ூ ெ ே ை ொ ோ ௌ ்")] },
    te: { label: "తెలుగు", rows: [
      sp("అ ఆ ఇ ఈ ఉ ఊ ఋ ఎ ఏ ఐ ఒ ఓ ఔ ం ః"),
      sp("క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ ట ఠ డ ఢ ణ"),
      sp("త థ ద ధ న ప ఫ బ భ మ య ర ల వ శ ష స హ ళ క్ష ఱ"),
      sp("ా ి ీ ు ూ ృ ె ే ై ొ ో ౌ ్")] },
    kn: { label: "ಕನ್ನಡ", rows: [
      sp("ಅ ಆ ಇ ಈ ಉ ಊ ಋ ಎ ಏ ಐ ಒ ಓ ಔ ಂ ಃ"),
      sp("ಕ ಖ ಗ ಘ ಙ ಚ ಛ ಜ ಝ ಞ ಟ ಠ ಡ ಢ ಣ"),
      sp("ತ ಥ ದ ಧ ನ ಪ ಫ ಬ ಭ ಮ ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ ಕ್ಷ"),
      sp("ಾ ಿ ೀ ು ೂ ೃ ೆ ೇ ೈ ೊ ೋ ೌ ್")] },
    ml: { label: "മലയാളം", rows: [
      sp("അ ആ ഇ ഈ ഉ ഊ ഋ എ ഏ ഐ ഒ ഓ ഔ ം ഃ"),
      sp("ക ഖ ഗ ഘ ങ ച ഛ ജ ഝ ഞ ട ഠ ഡ ഢ ണ"),
      sp("ത ഥ ദ ധ ന പ ഫ ബ ഭ മ യ ര ല വ ശ ഷ സ ഹ ള ഴ റ"),
      sp("ൺ ൻ ർ ൽ ൾ ാ ി ീ ു ൂ ൃ െ േ ൈ ൊ ോ ൌ ്")] },
    hi: { label: "हिन्दी", rows: [
      sp("अ आ इ ई उ ऊ ऋ ए ऐ ओ औ ं ः ँ"),
      sp("क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण"),
      sp("त थ द ध न प फ ब भ म य र ल व श ष स ह क्ष त्र ज्ञ"),
      sp("ा ि ी ु ू ृ े ै ो ौ ् ़")] },
    en: { label: "ABC", rows: [
      sp("A B C D E F G H I J K L M"),
      sp("N O P Q R S T U V W X Y Z"),
      [".", "-"]] },
  };
  // Vowel signs and marks are shown on a dotted circle so they are visible.
  const isMark = (k) => /^[\p{M}]+$/u.test(k);
  const SPACE = { ta: "இடைவெளி", te: "ఖాళీ", kn: "ಸ್ಪೇಸ್", ml: "സ്പേസ്", hi: "स्पेस", en: "Space" };
  const CLOSE = { ta: "மூடு", te: "మూసివేయి", kn: "ಮುಚ್ಚಿ", ml: "അടയ്ക്കുക", hi: "बंद करें", en: "Close" };
  const siteLang = () => document.documentElement.lang || "ta";
  const pickFor = (input) => input.dataset.kbd === "en" ? "en" : (KB[siteLang()] && siteLang() !== "en" ? siteLang() : "ta");

  let panel = null, target = null, cur = "ta";

  function insert(text) {
    const s = target.selectionStart ?? target.value.length, e = target.selectionEnd ?? s;
    target.value = target.value.slice(0, s) + text + target.value.slice(e);
    const p = s + text.length;
    target.setSelectionRange?.(p, p);
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function backspace() {
    let s = target.selectionStart ?? target.value.length, e = target.selectionEnd ?? s;
    if (s === e) {
      if (!s) return;
      // remove one whole code point (Indic letters are single code points; signs are separate)
      const before = Array.from(target.value.slice(0, s));
      before.pop(); s = before.join("").length;
    }
    target.value = target.value.slice(0, s) + target.value.slice(e);
    target.setSelectionRange?.(s, s);
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function render() {
    const onlyEn = target.dataset.kbd === "en";
    const tabs = onlyEn ? "" : `<div class="kb-tabs">${Object.entries(KB).filter(([k]) => k !== "en" || true)
      .map(([k, v]) => `<button type="button" data-kl="${k}" class="${k === cur ? "on" : ""}">${v.label}</button>`).join("")}</div>`;
    panel.innerHTML = tabs + KB[cur].rows.map((r) => `<div class="kb-row">${r.map((k) =>
      `<button type="button" class="kb-key${isMark(k) ? " mark" : ""}" data-k="${k}">${isMark(k) ? "◌" + k : k}</button>`).join("")}</div>`).join("") +
      `<div class="kb-row kb-ctl">
        <button type="button" class="kb-key wide" data-act="space">${SPACE[siteLang()] || SPACE.en}</button>
        <button type="button" class="kb-key" data-act="back" aria-label="Backspace">⌫</button>
        <button type="button" class="kb-key" data-act="close">${CLOSE[siteLang()] || CLOSE.en}</button>
      </div>`;
  }

  function open(input) {
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "kb-panel"; panel.setAttribute("role", "group"); panel.setAttribute("aria-label", "Keyboard");
      // keep focus in the text box while tapping keys
      panel.addEventListener("mousedown", (e) => e.preventDefault());
      panel.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.kl) { cur = b.dataset.kl; render(); return; }
        if (b.dataset.k) insert(b.dataset.k);
        else if (b.dataset.act === "space") insert(" ");
        else if (b.dataset.act === "back") backspace();
        else if (b.dataset.act === "close") return close();
        target.focus({ preventScroll: true });
      });
    }
    if (target === input && panel.isConnected) return close();
    target = input; cur = pickFor(input);
    input.closest("label").after(panel);
    render();
    document.querySelectorAll(".kb-toggle").forEach((t) => t.classList.toggle("on", t._input === input));
  }
  function close() {
    panel?.remove();
    document.querySelectorAll(".kb-toggle").forEach((t) => t.classList.remove("on"));
    target = null;
  }

  document.querySelectorAll("input[data-kbd]").forEach((input) => {
    const wrap = document.createElement("span"); wrap.className = "kb-field";
    input.replaceWith(wrap); wrap.appendChild(input);
    const t = document.createElement("button");
    t.type = "button"; t.className = "kb-toggle"; t.title = "Keyboard"; t.setAttribute("aria-label", "Keyboard");
    t.textContent = "⌨"; t._input = input;
    t.addEventListener("click", () => open(input));
    wrap.appendChild(t);
  });
  // Follow the site language when it changes.
  new MutationObserver(() => { if (target && target.dataset.kbd !== "en") { cur = pickFor(target); render(); } })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
