// Tools tab: chant counter, reminders (added to the phone's own calendar), diary, compass and
// BMI / EMI / GST / age calculators. Everything stays on the visitor's device (localStorage).
(() => {
  const TX = {
    ta: { tab: "கருவிகள்", counter: "ஜப எண்ணிக்கை", tap: "தட்டவும்", reset: "மீண்டும் தொடங்கு", target: "இலக்கு", rounds: "சுற்றுகள்",
      remind: "நினைவூட்டல்கள்", r_title: "எதற்காக", r_when: "எப்போது", add: "சேர்", ics: "தொலைபேசி நாட்காட்டியில் சேர்", del: "நீக்கு",
      diary: "நாட்குறிப்பு", diary_ph: "இன்றைய குறிப்பு…", save: "சேமி", saved: "சேமிக்கப்பட்டது", compass: "திசைகாட்டி", c_start: "திசைகாட்டியைத் தொடங்கு",
      c_na: "இந்தச் சாதனத்தில் திசை உணரி இல்லை", bmi: "BMI கணக்கீடு", weight: "எடை (கிலோ)", height: "உயரம் (செ.மீ)",
      bmi_r: ["குறைந்த எடை", "சரியான எடை", "அதிக எடை", "உடல் பருமன்"], emi: "EMI கணக்கீடு", amount: "கடன் தொகை (₹)", rate: "வட்டி (% ஆண்டுக்கு)",
      months: "மாதங்கள்", emi_r: "மாதத் தவணை", interest: "மொத்த வட்டி", total: "மொத்தம்", gst: "GST கணக்கீடு", price: "விலை (₹)", gst_rate: "GST %",
      add_gst: "GST சேர்த்து", remove_gst: "GST உள்ளடக்கிய விலையிலிருந்து", age: "வயது கணக்கீடு", birth: "பிறந்த தேதி", y: "ஆண்டு", m: "மாதம்", d: "நாள்",
      local: "இவை அனைத்தும் உங்கள் கைபேசியில் மட்டுமே சேமிக்கப்படும்." },
    en: { tab: "Tools", counter: "Chant counter", tap: "Tap", reset: "Reset", target: "Target", rounds: "Rounds",
      remind: "Reminders", r_title: "What", r_when: "When", add: "Add", ics: "Add to phone calendar", del: "Delete",
      diary: "Diary", diary_ph: "Today's note…", save: "Save", saved: "Saved", compass: "Compass", c_start: "Start compass",
      c_na: "This device has no direction sensor", bmi: "BMI calculator", weight: "Weight (kg)", height: "Height (cm)",
      bmi_r: ["Underweight", "Normal", "Overweight", "Obese"], emi: "EMI calculator", amount: "Loan amount (₹)", rate: "Interest (% a year)",
      months: "Months", emi_r: "Monthly EMI", interest: "Total interest", total: "Total", gst: "GST calculator", price: "Price (₹)", gst_rate: "GST %",
      add_gst: "Adding GST", remove_gst: "From a GST-inclusive price", age: "Age calculator", birth: "Date of birth", y: "years", m: "months", d: "days",
      local: "Everything here is saved only on your phone." },
    te: { tab: "సాధనాలు", counter: "జప గణన", tap: "తట్టండి", reset: "మళ్లీ ప్రారంభం", target: "లక్ష్యం", rounds: "ఆవృత్తులు",
      remind: "రిమైండర్లు", r_title: "దేనికి", r_when: "ఎప్పుడు", add: "జోడించు", ics: "ఫోన్ క్యాలెండర్‌కు జోడించు", del: "తొలగించు",
      diary: "డైరీ", diary_ph: "నేటి గమనిక…", save: "సేవ్", saved: "సేవ్ అయింది", compass: "దిక్సూచి", c_start: "దిక్సూచి ప్రారంభించు",
      c_na: "ఈ పరికరంలో దిశ సెన్సార్ లేదు", bmi: "BMI లెక్క", weight: "బరువు (కి.గ్రా)", height: "ఎత్తు (సెం.మీ)",
      bmi_r: ["తక్కువ బరువు", "సాధారణం", "అధిక బరువు", "స్థూలకాయం"], emi: "EMI లెక్క", amount: "రుణ మొత్తం (₹)", rate: "వడ్డీ (% సంవత్సరానికి)",
      months: "నెలలు", emi_r: "నెలవారీ EMI", interest: "మొత్తం వడ్డీ", total: "మొత్తం", gst: "GST లెక్క", price: "ధర (₹)", gst_rate: "GST %",
      add_gst: "GST కలిపి", remove_gst: "GST సహిత ధర నుండి", age: "వయస్సు లెక్క", birth: "పుట్టిన తేదీ", y: "సం", m: "నెలలు", d: "రోజులు",
      local: "ఇవన్నీ మీ ఫోన్‌లో మాత్రమే సేవ్ అవుతాయి." },
    kn: { tab: "ಸಾಧನಗಳು", counter: "ಜಪ ಎಣಿಕೆ", tap: "ತಟ್ಟಿ", reset: "ಮರುಪ್ರಾರಂಭ", target: "ಗುರಿ", rounds: "ಸುತ್ತುಗಳು",
      remind: "ಜ್ಞಾಪನೆಗಳು", r_title: "ಯಾವುದಕ್ಕೆ", r_when: "ಯಾವಾಗ", add: "ಸೇರಿಸಿ", ics: "ಫೋನ್ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ", del: "ಅಳಿಸಿ",
      diary: "ದಿನಚರಿ", diary_ph: "ಇಂದಿನ ಟಿಪ್ಪಣಿ…", save: "ಉಳಿಸಿ", saved: "ಉಳಿಸಲಾಗಿದೆ", compass: "ದಿಕ್ಸೂಚಿ", c_start: "ದಿಕ್ಸೂಚಿ ಆರಂಭಿಸಿ",
      c_na: "ಈ ಸಾಧನದಲ್ಲಿ ದಿಕ್ಕು ಸಂವೇದಕ ಇಲ್ಲ", bmi: "BMI ಲೆಕ್ಕ", weight: "ತೂಕ (ಕೆಜಿ)", height: "ಎತ್ತರ (ಸೆಂ.ಮೀ)",
      bmi_r: ["ಕಡಿಮೆ ತೂಕ", "ಸಾಮಾನ್ಯ", "ಹೆಚ್ಚು ತೂಕ", "ಸ್ಥೂಲಕಾಯ"], emi: "EMI ಲೆಕ್ಕ", amount: "ಸಾಲದ ಮೊತ್ತ (₹)", rate: "ಬಡ್ಡಿ (% ವರ್ಷಕ್ಕೆ)",
      months: "ತಿಂಗಳು", emi_r: "ಮಾಸಿಕ EMI", interest: "ಒಟ್ಟು ಬಡ್ಡಿ", total: "ಒಟ್ಟು", gst: "GST ಲೆಕ್ಕ", price: "ಬೆಲೆ (₹)", gst_rate: "GST %",
      add_gst: "GST ಸೇರಿಸಿ", remove_gst: "GST ಸಹಿತ ಬೆಲೆಯಿಂದ", age: "ವಯಸ್ಸಿನ ಲೆಕ್ಕ", birth: "ಹುಟ್ಟಿದ ದಿನಾಂಕ", y: "ವರ್ಷ", m: "ತಿಂಗಳು", d: "ದಿನ",
      local: "ಇವೆಲ್ಲವೂ ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ." },
    ml: { tab: "ഉപകരണങ്ങൾ", counter: "ജപ എണ്ണം", tap: "തൊടുക", reset: "വീണ്ടും തുടങ്ങുക", target: "ലക്ഷ്യം", rounds: "ചുറ്റുകൾ",
      remind: "ഓർമ്മപ്പെടുത്തലുകൾ", r_title: "എന്തിന്", r_when: "എപ്പോൾ", add: "ചേർക്കുക", ics: "ഫോൺ കലണ്ടറിൽ ചേർക്കുക", del: "നീക്കുക",
      diary: "ഡയറി", diary_ph: "ഇന്നത്തെ കുറിപ്പ്…", save: "സേവ്", saved: "സേവ് ചെയ്തു", compass: "വടക്കുനോക്കി", c_start: "വടക്കുനോക്കി തുടങ്ങുക",
      c_na: "ഈ ഉപകരണത്തിൽ ദിശാ സെൻസർ ഇല്ല", bmi: "BMI കണക്ക്", weight: "ഭാരം (കി.ഗ്രാം)", height: "ഉയരം (സെ.മീ)",
      bmi_r: ["ഭാരക്കുറവ്", "സാധാരണ", "അമിതഭാരം", "പൊണ്ണത്തടി"], emi: "EMI കണക്ക്", amount: "വായ്പ തുക (₹)", rate: "പലിശ (% വർഷം)",
      months: "മാസം", emi_r: "മാസ EMI", interest: "ആകെ പലിശ", total: "ആകെ", gst: "GST കണക്ക്", price: "വില (₹)", gst_rate: "GST %",
      add_gst: "GST ചേർത്ത്", remove_gst: "GST ഉൾപ്പെടെയുള്ള വിലയിൽ നിന്ന്", age: "പ്രായം കണക്ക്", birth: "ജനനത്തീയതി", y: "വർഷം", m: "മാസം", d: "ദിവസം",
      local: "ഇവയെല്ലാം നിങ്ങളുടെ ഫോണിൽ മാത്രം സൂക്ഷിക്കും." },
    hi: { tab: "उपकरण", counter: "जप गणना", tap: "टैप करें", reset: "फिर से शुरू", target: "लक्ष्य", rounds: "माला",
      remind: "रिमाइंडर", r_title: "किसलिए", r_when: "कब", add: "जोड़ें", ics: "फ़ोन कैलेंडर में जोड़ें", del: "हटाएँ",
      diary: "डायरी", diary_ph: "आज का नोट…", save: "सहेजें", saved: "सहेजा गया", compass: "कम्पास", c_start: "कम्पास शुरू करें",
      c_na: "इस उपकरण में दिशा सेंसर नहीं है", bmi: "BMI गणना", weight: "वज़न (किग्रा)", height: "ऊँचाई (सेमी)",
      bmi_r: ["कम वज़न", "सामान्य", "अधिक वज़न", "मोटापा"], emi: "EMI गणना", amount: "ऋण राशि (₹)", rate: "ब्याज (% वार्षिक)",
      months: "महीने", emi_r: "मासिक EMI", interest: "कुल ब्याज", total: "कुल", gst: "GST गणना", price: "मूल्य (₹)", gst_rate: "GST %",
      add_gst: "GST जोड़कर", remove_gst: "GST सहित मूल्य से", age: "आयु गणना", birth: "जन्म तिथि", y: "वर्ष", m: "महीने", d: "दिन",
      local: "यह सब केवल आपके फ़ोन में सहेजा जाता है।" },
  };
  for (const l of Object.keys(T)) T[l].tab_tools = (TX[l] || TX.en).tab;
  const X = () => TX[lang] || TX.en;
  const TT = {   // My Tithi card
    head: ["திதி நினைவு (திவசம்)", "My Tithi (yearly thevasam)", "తిథి స్మరణ (ఆబ్దీకం)", "ತಿಥಿ ಸ್ಮರಣೆ (ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ)", "തിഥി ഓർമ്മ (ശ്രാദ്ധം)", "तिथि स्मरण (वार्षिक श्राद्ध)"],
    help: ["மறைந்தவரின் பெயர், மறைந்த தேதி (நேரம் தெரிந்தால்) கொடுங்கள். ஒவ்வொரு ஆண்டும் அதே தமிழ் மாதத்தில் அதே திதி வரும் நாளைக் காட்டும்.",
      "Enter the name and the date of passing (and the time, if known). It shows the day each year with the same tithi in the same Tamil month.",
      "పేరు, మరణించిన తేదీ (సమయం తెలిస్తే) ఇవ్వండి. ప్రతి సంవత్సరం అదే తమిళ మాసంలో అదే తిథి వచ్చే రోజు చూపిస్తుంది.",
      "ಹೆಸರು, ನಿಧನದ ದಿನಾಂಕ (ಸಮಯ ಗೊತ್ತಿದ್ದರೆ) ನೀಡಿ. ಪ್ರತಿ ವರ್ಷ ಅದೇ ತಮಿಳು ಮಾಸದಲ್ಲಿ ಅದೇ ತಿಥಿ ಬರುವ ದಿನ ತೋರಿಸುತ್ತದೆ.",
      "പേരും മരണ തീയതിയും (സമയം അറിയാമെങ്കിൽ) നൽകുക. ഓരോ വർഷവും അതേ തമിഴ് മാസത്തിൽ അതേ തിഥി വരുന്ന ദിവസം കാണിക്കും.",
      "नाम और देहांत की तारीख (समय पता हो तो) दें। हर वर्ष उसी तमिल मास में वही तिथि वाला दिन दिखेगा।"],
    name: ["பெயர்", "Name", "పేరు", "ಹೆಸರು", "പേര്", "नाम"],
    date: ["மறைந்த தேதி", "Date of passing", "మరణించిన తేదీ", "ನಿಧನದ ದಿನಾಂಕ", "മരണ തീയതി", "देहांत की तारीख"],
    time: ["நேரம் (தெரிந்தால்)", "Time (if known)", "సమయం (తెలిస్తే)", "ಸಮಯ (ಗೊತ್ತಿದ್ದರೆ)", "സമയം (അറിയാമെങ്കിൽ)", "समय (यदि पता हो)"],
    next: ["அடுத்த திவசம்", "Next thevasam", "తదుపరి ఆబ్దీకం", "ಮುಂದಿನ ಶ್ರಾದ್ಧ", "അടുത്ത ശ്രാദ്ധം", "अगला श्राद्ध"],
    rule: ["திதி மதிய (அபராஹ்ண) நேரப்படி கணக்கிடப்படுகிறது; உங்கள் குடும்ப வழக்கம் அல்லது புரோகிதரிடம் உறுதி செய்யவும்.",
      "Uses the tithi in the afternoon (aparahna) and the Tamil solar month; please confirm with your family priest.",
      "అపరాహ్ణ కాల తిథి, తమిళ సౌర మాసం ప్రకారం; మీ పురోహితునితో నిర్ధారించుకోండి.", "ಅಪರಾಹ್ಣ ಕಾಲದ ತಿಥಿ, ತಮಿಳು ಸೌರ ಮಾಸದಂತೆ; ನಿಮ್ಮ ಪುರೋಹಿತರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿ.",
      "അപരാഹ്ന സമയത്തെ തിഥി, തമിഴ് സൗരമാസം പ്രകാരം; നിങ്ങളുടെ പുരോഹിതനോട് ഉറപ്പാക്കുക.", "अपराह्न काल की तिथि और तमिल सौर मास के अनुसार; अपने पुरोहित से पुष्टि करें।"],
  };
  const tt = (k) => TT[k][Math.max(0, ["ta", "en", "te", "kn", "ml", "hi"].indexOf(lang))];
  const store = (k, v) => (v === undefined ? JSON.parse(localStorage.getItem(k) || "null") : localStorage.setItem(k, JSON.stringify(v)));
  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const root = $("#tools");

  function render() {
    const x = X(), c = store("japa") || { n: 0, target: 108, rounds: 0 };
    root.innerHTML = `
    <div class="tools-grid">
      <div class="leaf-card tool"><h3>${x.counter}</h3>
        <button class="japa" id="japa-btn"><span id="japa-n">${c.n}</span><small>/ <span id="japa-t">${c.target}</span></small></button>
        <p class="muted">${x.rounds}: <b id="japa-r">${c.rounds}</b></p>
        <div class="row small"><label>${x.target}<select id="japa-target">${[5, 11, 27, 54, 108, 1008].map((v) => `<option ${v === c.target ? "selected" : ""}>${v}</option>`).join("")}</select></label>
          <button class="ghost" id="japa-reset">${x.reset}</button></div></div>
      <div class="leaf-card tool"><h3>🪔 ${tt("head")}</h3><p class="muted small">${tt("help")}</p>
        <div class="row small"><label>${tt("name")}<input id="tt-name" maxlength="60"></label><label>${tt("date")}<input id="tt-date" type="date"></label>
          <label>${tt("time")}<input id="tt-time" type="time"></label></div>
        <button class="primary" id="tt-add">${x.add}</button><ul class="rm-list" id="tt-list"></ul><p class="muted small">${tt("rule")}</p></div>
      <div class="leaf-card tool"><h3>${x.remind}</h3>
        <div class="row small"><label>${x.r_title}<input id="rm-title" maxlength="80"></label><label>${x.r_when}<input id="rm-when" type="datetime-local"></label></div>
        <button class="primary" id="rm-add">${x.add}</button><ul class="rm-list" id="rm-list"></ul></div>
      <div class="leaf-card tool"><h3>${x.diary}</h3>
        <input type="date" id="dy-date" value="${new Date().toISOString().slice(0, 10)}">
        <textarea id="dy-text" rows="5" placeholder="${x.diary_ph}"></textarea>
        <button class="primary" id="dy-save">${x.save}</button> <span class="muted" id="dy-ok"></span></div>
      <div class="leaf-card tool"><h3>${x.compass}</h3>
        <div class="compass"><div class="dial" id="cp-dial"><span>N</span><span>E</span><span>S</span><span>W</span></div><div class="needle"></div></div>
        <p class="muted" id="cp-deg"></p><button class="ghost" id="cp-start">${x.c_start}</button></div>
      <div class="leaf-card tool"><h3>${x.bmi}</h3>
        <div class="row small"><label>${x.weight}<input id="bmi-w" type="number" min="1" step="0.1"></label><label>${x.height}<input id="bmi-h" type="number" min="30" step="0.5"></label></div>
        <p class="result" id="bmi-r"></p></div>
      <div class="leaf-card tool"><h3>${x.emi}</h3>
        <div class="row small"><label>${x.amount}<input id="emi-p" type="number" min="0"></label><label>${x.rate}<input id="emi-r" type="number" min="0" step="0.05"></label>
          <label>${x.months}<input id="emi-n" type="number" min="1"></label></div><p class="result" id="emi-out"></p></div>
      <div class="leaf-card tool"><h3>${x.gst}</h3>
        <div class="row small"><label>${x.price}<input id="gst-p" type="number" min="0"></label><label>${x.gst_rate}<select id="gst-r">${[0, 3, 5, 12, 18, 28].map((v) => `<option ${v === 18 ? "selected" : ""}>${v}</option>`).join("")}</select></label></div>
        <p class="result" id="gst-out"></p></div>
      <div class="leaf-card tool"><h3>${x.age}</h3>
        <label>${x.birth}<input id="age-b" type="date"></label><p class="result" id="age-out"></p></div>
    </div><p class="muted small">${x.local}</p>`;
    wire();
  }

  function wire() {
    const x = X();
    // Chant counter
    const c = store("japa") || { n: 0, target: 108, rounds: 0 };
    const show = () => { $("#japa-n").textContent = c.n; $("#japa-t").textContent = c.target; $("#japa-r").textContent = c.rounds; store("japa", c); };
    $("#japa-btn").onclick = () => {
      c.n += 1;
      if (c.n >= c.target) { c.n = 0; c.rounds += 1; navigator.vibrate?.([80, 60, 80]); } else navigator.vibrate?.(15);
      show();
    };
    $("#japa-target").onchange = (e) => { c.target = +e.target.value; c.n = 0; show(); };
    $("#japa-reset").onclick = () => { c.n = 0; c.rounds = 0; show(); };
    // Reminders: kept on the device and offered as a calendar file, so the phone's own calendar alerts.
    const list = () => store("reminders") || [];
    const drawRm = () => {
      $("#rm-list").innerHTML = list().map((r, i) => `<li><b>${esc(r.title)}</b> · ${esc(r.when.replace("T", " "))}
        <button class="ghost sm" data-ics="${i}">📅 ${x.ics}</button> <button class="ghost sm" data-del="${i}">${x.del}</button></li>`).join("");
    };
    $("#rm-add").onclick = () => {
      const title = $("#rm-title").value.trim(), when = $("#rm-when").value;
      if (!title || !when) return;
      store("reminders", [...list(), { title, when }].sort((a, b) => a.when.localeCompare(b.when)));
      $("#rm-title").value = ""; drawRm();
    };
    $("#rm-list").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const L = list();
      if (b.dataset.del !== undefined) { L.splice(+b.dataset.del, 1); store("reminders", L); drawRm(); return; }
      const r = L[+b.dataset.ics], s = r.when.replace(/[-:]/g, "") + "00";
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TRIVISTA//Reminder//EN", "BEGIN:VEVENT",
        `UID:${Date.now()}@trivista`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
        `DTSTART:${s}`, `SUMMARY:${r.title.replace(/[,;\\]/g, " ")}`, "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY",
        `DESCRIPTION:${r.title.replace(/[,;\\]/g, " ")}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "reminder.ics"; a.click();
    };
    drawRm();
    // My Tithi: entries stay on the phone; dates are worked out in the browser each time.
    const ttList = () => store("my_tithi") || [];
    const fmt = (iso) => new Date(iso + "T00:00:00").toLocaleDateString(lang === "en" ? "en-IN" : lang + "-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const city = () => (typeof cityParams === "function" ? cityParams() : "");
    const drawTt = async () => {
      const L = ttList(), box = $("#tt-list"); if (!box) return;
      box.innerHTML = L.map((r, i) => `<li id="tt-${i}"><b>${esc(r.name)}</b> · <span class="muted small">${esc(r.date)}${r.time ? " " + esc(r.time) : ""}</span> …</li>`).join("");
      const want = lang;
      for (let i = 0; i < L.length; i++) {
        const r = L[i];
        const j = await fetch(`/api/tithi_year?date=${r.date}&time=${encodeURIComponent(r.time || "")}&${city()}`).then((x) => x.json()).catch(() => null);
        const li = $("#tt-" + i); if (!li || want !== lang || !j || !j.next) continue;
        const ti = j.tithi_index === 14 || j.tithi_index === 29 ? j.tithi : `${j.paksha} ${j.tithi}`;
        r.next = j.next; r.label = `${j.month} · ${ti}`;
        li.innerHTML = `<b>${esc(r.name)}</b> · ${esc(j.month)} ${esc(ti)}<br>${tt("next")}: <b>${esc(j.next.map(fmt).join(" · "))}</b>
          <br><button class="ghost sm" data-tics="${i}">📅 ${x.ics}</button> <button class="ghost sm" data-tdel="${i}">${x.del}</button>`;
      }
      box.onclick = (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.tdel !== undefined) { const M = ttList(); M.splice(+b.dataset.tdel, 1); store("my_tithi", M); drawTt(); return; }
        const r = L[+b.dataset.tics]; if (!r?.next) return;
        const title = `${tt("head")}: ${r.name} (${r.label})`.replace(/[,;\\]/g, " ");
        const ev = r.next.flatMap((d, k) => ["BEGIN:VEVENT", `UID:tithi-${d}-${k}-${Date.now()}@trivista`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
          `DTSTART;VALUE=DATE:${d.replace(/-/g, "")}`, `SUMMARY:${title}`, "BEGIN:VALARM", "TRIGGER:-P3D", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM",
          "BEGIN:VALARM", "TRIGGER:-PT12H", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM", "END:VEVENT"]);
        const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TRIVISTA//Tithi//EN", ...ev, "END:VCALENDAR"].join("\r\n");
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "tithi.ics"; a.click();
      };
    };
    $("#tt-add").onclick = () => {
      const name = $("#tt-name").value.trim(), date = $("#tt-date").value, time = $("#tt-time").value;
      if (!name || !date) return;
      store("my_tithi", [...ttList(), { name, date, time }]); $("#tt-name").value = ""; drawTt();
    };
    drawTt();
    // Diary
    const diary = () => store("diary") || {};
    const loadDy = () => { $("#dy-text").value = diary()[$("#dy-date").value] || ""; $("#dy-ok").textContent = ""; };
    $("#dy-date").onchange = loadDy;
    $("#dy-save").onclick = () => { const d = diary(); d[$("#dy-date").value] = $("#dy-text").value; store("diary", d); $("#dy-ok").textContent = "✓ " + x.saved; };
    loadDy();
    // Compass
    $("#cp-start").onclick = async () => {
      try { if (typeof DeviceOrientationEvent?.requestPermission === "function") await DeviceOrientationEvent.requestPermission(); } catch (e) { /* ignore */ }
      let got = false;
      const on = (ev) => {
        const h = ev.webkitCompassHeading ?? (ev.absolute || ev.type === "deviceorientationabsolute" ? 360 - ev.alpha : null);
        if (h == null || Number.isNaN(h)) return;
        got = true;
        $("#cp-dial").style.transform = `rotate(${-h}deg)`;
        $("#cp-deg").textContent = `${Math.round(h)}°`;
      };
      window.addEventListener("deviceorientationabsolute", on);
      window.addEventListener("deviceorientation", on);
      setTimeout(() => { if (!got) $("#cp-deg").textContent = x.c_na; }, 2500);
    };
    // BMI
    const bmi = () => {
      const w = +$("#bmi-w").value, h = +$("#bmi-h").value / 100;
      if (!w || !h) { $("#bmi-r").textContent = ""; return; }
      const v = w / (h * h), i = v < 18.5 ? 0 : v < 23 ? 1 : v < 25 ? 2 : 3;   // Asian cut-offs
      $("#bmi-r").textContent = `${v.toFixed(1)} · ${x.bmi_r[i]}`;
    };
    $("#bmi-w").oninput = $("#bmi-h").oninput = bmi;
    // EMI
    const emi = () => {
      const P = +$("#emi-p").value, r = +$("#emi-r").value / 1200, n = +$("#emi-n").value;
      if (!P || !n) { $("#emi-out").textContent = ""; return; }
      const e = r ? P * r * (1 + r) ** n / ((1 + r) ** n - 1) : P / n;
      $("#emi-out").innerHTML = `${x.emi_r}: <b>${inr(e)}</b><br>${x.interest}: ${inr(e * n - P)} · ${x.total}: ${inr(e * n)}`;
    };
    $("#emi-p").oninput = $("#emi-r").oninput = $("#emi-n").oninput = emi;
    // GST
    const gst = () => {
      const p = +$("#gst-p").value, g = +$("#gst-r").value;
      if (!p) { $("#gst-out").textContent = ""; return; }
      const add = p * g / 100, base = p * 100 / (100 + g);
      $("#gst-out").innerHTML = `${x.add_gst}: ${inr(p)} + ${inr(add)} = <b>${inr(p + add)}</b><br>${x.remove_gst}: ${inr(base)} + ${inr(p - base)}`;
    };
    $("#gst-p").oninput = $("#gst-r").onchange = gst;
    // Age
    $("#age-b").onchange = () => {
      const v = $("#age-b").value; if (!v) return;
      const b = new Date(v + "T00:00"), n = new Date();
      let y = n.getFullYear() - b.getFullYear(), m = n.getMonth() - b.getMonth(), d = n.getDate() - b.getDate();
      if (d < 0) { m -= 1; d += new Date(n.getFullYear(), n.getMonth(), 0).getDate(); }
      if (m < 0) { y -= 1; m += 12; }
      $("#age-out").textContent = `${y} ${x.y} ${m} ${x.m} ${d} ${x.d}`;
    };
  }

  let rendered = null;
  document.querySelector('button[data-tab="tools"]').addEventListener("click", () => { if (rendered !== lang) { render(); rendered = lang; } });
  new MutationObserver(() => { if ($("#tools").classList.contains("on")) { render(); rendered = lang; } else rendered = null; })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
