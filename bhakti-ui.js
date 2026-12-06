// Bhakti tab: mantras, Gayatri mantras and slokas by deity. Texts are kept once in Devanagari and
// converted to Telugu, Kannada and Malayalam (same Unicode layout) and to Tamil with Grantha letters.
// English shows a plain transliteration. Today's deity follows the weekday.
(() => {
  const DEITY = [
    // id, names [ta, en, te, kn, ml, hi], weekday (0 = Sunday) or -1
    ["ganesha", ["விநாயகர்", "Vinayagar (Ganesha)", "వినాయకుడు", "ಗಣೇಶ", "ഗണപതി", "गणेश"], -1],
    ["murugan", ["முருகன்", "Murugan", "సుబ్రహ్మణ్యుడు", "ಸುಬ್ರಹ್ಮಣ್ಯ", "മുരുകൻ", "कार्तिकेय"], 2],
    ["shiva", ["சிவன்", "Shiva", "శివుడు", "ಶಿವ", "ശിവൻ", "शिव"], 1],
    ["durga", ["துர்கை அம்மன்", "Durga Amman", "దుర్గా దేవి", "ದುರ್ಗಾ ದೇವಿ", "ദുർഗ്ഗാ ദേവി", "दुर्गा"], 5],
    ["vishnu", ["பெருமாள்", "Perumal (Vishnu)", "విష్ణువు", "ವಿಷ್ಣು", "വിഷ്ണു", "विष्णु"], 6],
    ["lakshmi", ["மகாலட்சுமி", "Mahalakshmi", "మహాలక్ష్మి", "ಮಹಾಲಕ್ಷ್ಮಿ", "മഹാലക്ഷ്മി", "महालक्ष्मी"], 5],
    ["saraswati", ["சரஸ்வதி", "Saraswathi", "సరస్వతి", "ಸರಸ್ವತಿ", "സരസ്വതി", "सरस्वती"], 3],
    ["hanuman", ["ஆஞ்சநேயர்", "Anjaneyar (Hanuman)", "ఆంజనేయుడు", "ಆಂಜನೇಯ", "ഹനുമാൻ", "हनुमान"], 6],
    ["ayyappa", ["ஐயப்பன்", "Ayyappan", "అయ్యప్ప", "ಅಯ್ಯಪ್ಪ", "അയ്യപ്പൻ", "अय्यप्पा"], 6],
    ["surya", ["சூரிய பகவான்", "Surya", "సూర్యుడు", "ಸೂರ್ಯ", "സൂര്യൻ", "सूर्य"], 0],
    ["chandra", ["சந்திர பகவான்", "Chandra", "చంద్రుడు", "ಚಂದ್ರ", "ചന്ദ്രൻ", "चंद्र"], 1],
    ["bhairava", ["கால பைரவர்", "Kala Bhairava", "కాలభైరవుడు", "ಕಾಲಭೈರವ", "കാലഭൈരവൻ", "काल भैरव"], 0],
    ["guru", ["குரு", "Guru", "గురువు", "ಗುರು", "ഗുരു", "गुरु"], 4],
    ["common", ["பொது மந்திரங்கள்", "Universal mantras", "సాధారణ మంత్రాలు", "ಸಾಮಾನ್ಯ ಮಂತ್ರಗಳು", "പൊതു മന്ത്രങ്ങൾ", "सामान्य मंत्र"], -1],
  ];
  // kind: m = moola mantra, g = Gayatri, s = sloka. [deva, english]
  const TEXT = {
    ganesha: [["m", "ॐ गं गणपतये नमः", "Om Gam Ganapataye Namaha"],
      ["g", "ॐ एकदन्ताय विद्महे । वक्रतुण्डाय धीमहि । तन्नो दन्ती प्रचोदयात् ॥", "Om Ekadantaya Vidmahe, Vakratundaya Dhimahi, Tanno Danti Prachodayat"],
      ["s", "शुक्लाम्बरधरं विष्णुं शशिवर्णं चतुर्भुजम् ।\nप्रसन्नवदनं ध्यायेत् सर्वविघ्नोपशान्तये ॥", "Shuklambaradharam Vishnum Shashivarnam Chaturbhujam,\nPrasanna Vadanam Dhyayet Sarva Vighnopa Shantaye"]],
    murugan: [["m", "ॐ शरवणभवाय नमः", "Om Sharavanabhavaya Namaha"],
      ["g", "ॐ तत्पुरुषाय विद्महे । महासेनाय धीमहि । तन्नः षण्मुखः प्रचोदयात् ॥", "Om Tatpurushaya Vidmahe, Mahasenaya Dhimahi, Tannah Shanmukhah Prachodayat"]],
    shiva: [["m", "ॐ नमः शिवाय", "Om Namah Shivaya"],
      ["g", "ॐ तत्पुरुषाय विद्महे । महादेवाय धीमहि । तन्नो रुद्रः प्रचोदयात् ॥", "Om Tatpurushaya Vidmahe, Mahadevaya Dhimahi, Tanno Rudrah Prachodayat"],
      ["s", "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय माऽमृतात् ॥", "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam,\nUrvarukamiva Bandhanan Mrityor Mukshiya Maamritat"]],
    durga: [["m", "ॐ दुं दुर्गायै नमः", "Om Dum Durgayai Namaha"],
      ["g", "ॐ कात्यायनाय विद्महे । कन्यकुमारि धीमहि । तन्नो दुर्गिः प्रचोदयात् ॥", "Om Katyayanaya Vidmahe, Kanyakumari Dhimahi, Tanno Durgih Prachodayat"],
      ["s", "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥", "Sarva Mangala Mangalye Shive Sarvartha Sadhike,\nSharanye Tryambake Gauri Narayani Namostute"]],
    vishnu: [["m", "ॐ नमो नारायणाय", "Om Namo Narayanaya"],
      ["g", "ॐ नारायणाय विद्महे । वासुदेवाय धीमहि । तन्नो विष्णुः प्रचोदयात् ॥", "Om Narayanaya Vidmahe, Vasudevaya Dhimahi, Tanno Vishnuh Prachodayat"],
      ["s", "शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं\nविश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम् ।\nलक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यं\nवन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम् ॥", "Shantakaram Bhujagashayanam Padmanabham Suresham\nVishvadharam Gaganasadrisham Meghavarnam Shubhangam,\nLakshmikantam Kamalanayanam Yogibhirdhyanagamyam\nVande Vishnum Bhavabhayaharam Sarvalokaikanatham"]],
    lakshmi: [["m", "ॐ श्रीं महालक्ष्म्यै नमः", "Om Shreem Mahalakshmyai Namaha"],
      ["g", "ॐ महालक्ष्म्यै च विद्महे । विष्णुपत्न्यै च धीमहि । तन्नो लक्ष्मीः प्रचोदयात् ॥", "Om Mahalakshmyai Cha Vidmahe, Vishnupatnyai Cha Dhimahi, Tanno Lakshmih Prachodayat"]],
    saraswati: [["m", "ॐ ऐं सरस्वत्यै नमः", "Om Aim Saraswatyai Namaha"],
      ["g", "ॐ वाग्देव्यै च विद्महे । विरिञ्चिपत्न्यै च धीमहि । तन्नो वाणी प्रचोदयात् ॥", "Om Vagdevyai Cha Vidmahe, Virinchipatnyai Cha Dhimahi, Tanno Vani Prachodayat"],
      ["s", "सरस्वति नमस्तुभ्यं वरदे कामरूपिणि ।\nविद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा ॥", "Saraswati Namastubhyam Varade Kamarupini,\nVidyarambham Karishyami Siddhirbhavatu Me Sada"]],
    hanuman: [["m", "ॐ श्री हनुमते नमः", "Om Shri Hanumate Namaha"],
      ["g", "ॐ आञ्जनेयाय विद्महे । वायुपुत्राय धीमहि । तन्नो हनुमत् प्रचोदयात् ॥", "Om Anjaneyaya Vidmahe, Vayuputraya Dhimahi, Tanno Hanumat Prachodayat"],
      ["s", "मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम् ।\nवातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये ॥", "Manojavam Marutatulyavegam Jitendriyam Buddhimatam Varishtham,\nVatatmajam Vanarayuthamukhyam Shriramadutam Sharanam Prapadye"]],
    ayyappa: [["m", "स्वामिये शरणम् अय्यप्पा", "Swamiye Saranam Ayyappa"],
      ["g", "ॐ भूतनाथाय विद्महे । भवपुत्राय धीमहि । तन्नः शास्ता प्रचोदयात् ॥", "Om Bhutanathaya Vidmahe, Bhavaputraya Dhimahi, Tannah Shasta Prachodayat"]],
    surya: [["m", "ॐ सूर्याय नमः", "Om Suryaya Namaha"],
      ["g", "ॐ भास्कराय विद्महे । महद्द्युतिकराय धीमहि । तन्नो आदित्यः प्रचोदयात् ॥", "Om Bhaskaraya Vidmahe, Mahadyutikaraya Dhimahi, Tanno Adityah Prachodayat"]],
    chandra: [["m", "ॐ सों सोमाय नमः", "Om Som Somaya Namaha"],
      ["g", "ॐ क्षीरपुत्राय विद्महे । अमृततत्त्वाय धीमहि । तन्नश्चन्द्रः प्रचोदयात् ॥", "Om Kshiraputraya Vidmahe, Amritatattvaya Dhimahi, Tannashchandrah Prachodayat"]],
    bhairava: [["m", "ॐ कालभैरवाय नमः", "Om Kalabhairavaya Namaha"],
      ["g", "ॐ कालकालाय विद्महे । कालातीताय धीमहि । तन्नो भैरवः प्रचोदयात् ॥", "Om Kalakalaya Vidmahe, Kalatitaya Dhimahi, Tanno Bhairavah Prachodayat"]],
    guru: [["s", "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः ।\nगुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः ॥", "Gururbrahma Gururvishnuh Gururdevo Maheshvarah,\nGuruh Sakshat Parabrahma Tasmai Shrigurave Namah"]],
    common: [["g", "ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥", "Om Bhur Bhuvah Svah,\nTat Savitur Varenyam Bhargo Devasya Dhimahi,\nDhiyo Yo Nah Prachodayat"],
      ["s", "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥\nॐ शान्तिः शान्तिः शान्तिः ॥", "Sarve Bhavantu Sukhinah Sarve Santu Niramayah,\nSarve Bhadrani Pashyantu Ma Kashchid Duhkhabhag Bhavet,\nOm Shantih Shantih Shantih"],
      ["s", "असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।\nमृत्योर्मा अमृतं गमय ॥", "Asato Ma Sadgamaya, Tamaso Ma Jyotirgamaya,\nMrityorma Amritam Gamaya"]],
  };
  const TX = {
    ta: { tab: "பக்தி", today: "இன்றைய தெய்வம்", m: "மூல மந்திரம்", g: "காயத்ரி மந்திரம்", s: "ஸ்லோகம்", count: "ஜப எண்ணிக்கையில் சொல்ல", copy: "நகலெடு", copied: "நகலெடுக்கப்பட்டது", all: "அனைத்து தெய்வங்கள்", note: "ஒலிப்பதிவுகள் மற்றும் நீண்ட ஸ்தோத்திரங்கள் (விஷ்ணு சகஸ்ரநாமம் போன்றவை) சரிபார்த்த பின் சேர்க்கப்படும்." },
    en: { tab: "Bhakti", today: "Today's deity", m: "Moola mantra", g: "Gayatri mantra", s: "Sloka", count: "Chant with counter", copy: "Copy", copied: "Copied", all: "All deities", note: "Audio and long stotras (such as Vishnu Sahasranamam) will be added after proofreading." },
    te: { tab: "భక్తి", today: "నేటి దైవం", m: "మూల మంత్రం", g: "గాయత్రీ మంత్రం", s: "శ్లోకం", count: "జప గణనతో చదవండి", copy: "కాపీ", copied: "కాపీ అయింది", all: "అన్ని దైవాలు", note: "ఆడియో మరియు పెద్ద స్తోత్రాలు సరిచూసిన తర్వాత జోడిస్తాం." },
    kn: { tab: "ಭಕ್ತಿ", today: "ಇಂದಿನ ದೇವರು", m: "ಮೂಲ ಮಂತ್ರ", g: "ಗಾಯತ್ರಿ ಮಂತ್ರ", s: "ಶ್ಲೋಕ", count: "ಜಪ ಎಣಿಕೆಯೊಂದಿಗೆ ಹೇಳಿ", copy: "ನಕಲಿಸಿ", copied: "ನಕಲಿಸಲಾಗಿದೆ", all: "ಎಲ್ಲಾ ದೇವರುಗಳು", note: "ಧ್ವನಿ ಮತ್ತು ದೊಡ್ಡ ಸ್ತೋತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ ನಂತರ ಸೇರಿಸಲಾಗುವುದು." },
    ml: { tab: "ഭക്തി", today: "ഇന്നത്തെ ദേവൻ", m: "മൂലമന്ത്രം", g: "ഗായത്രി മന്ത്രം", s: "ശ്ലോകം", count: "ജപ എണ്ണത്തോടെ ചൊല്ലുക", copy: "പകർത്തുക", copied: "പകർത്തി", all: "എല്ലാ ദേവതകളും", note: "ശബ്ദരേഖകളും വലിയ സ്തോത്രങ്ങളും പരിശോധിച്ച ശേഷം ചേർക്കും." },
    hi: { tab: "भक्ति", today: "आज के देवता", m: "मूल मंत्र", g: "गायत्री मंत्र", s: "श्लोक", count: "जप गणना के साथ जपें", copy: "कॉपी", copied: "कॉपी हुआ", all: "सभी देवता", note: "ऑडियो और लंबे स्तोत्र (जैसे विष्णु सहस्रनाम) जाँच के बाद जोड़े जाएँगे।" },
  };
  for (const l of Object.keys(T)) T[l].tab_bhakti = (TX[l] || TX.en).tab;
  const LI = { ta: 0, en: 1, te: 2, kn: 3, ml: 4, hi: 5 };

  // Devanagari -> Telugu / Kannada / Malayalam by Unicode block offset.
  const OFF = { te: 0x300, kn: 0x380, ml: 0x400 };
  const OM = { te: "ఓం", kn: "ಓಂ", ml: "ഓം" };
  function shift(s, l) {
    let o = "";
    for (const ch of s) {
      const c = ch.codePointAt(0);
      if (ch === "ॐ") o += OM[l];
      else if (c >= 0x0901 && c <= 0x094d) o += String.fromCodePoint(c + OFF[l]);
      else o += ch;
    }
    return o;
  }
  // Devanagari -> Tamil (with Grantha letters, the way Tamil prayer books print Sanskrit).
  const TC = { क: "க", ख: "க", ग: "க", घ: "க", ङ: "ங", च: "ச", छ: "ச", ज: "ஜ", झ: "ஜ", ञ: "ஞ", ट: "ட", ठ: "ட", ड: "ட", ढ: "ட", ण: "ண",
    त: "த", थ: "த", द: "த", ध: "த", न: "ந", प: "ப", फ: "ப", ब: "ப", भ: "ப", म: "ம", य: "ய", र: "ர", ल: "ல", व: "வ", श: "ஶ", ष: "ஷ", स: "ஸ", ह: "ஹ" };
  const TV = { अ: "அ", आ: "ஆ", इ: "இ", ई: "ஈ", उ: "உ", ऊ: "ஊ", ऋ: "ரு", ए: "ஏ", ऐ: "ஐ", ओ: "ஓ", औ: "ஔ" };
  const TM = { "ा": "ா", "ि": "ி", "ी": "ீ", "ु": "ு", "ू": "ூ", "ृ": "்ரு", "े": "ே", "ै": "ை", "ो": "ோ", "ौ": "ௌ" };
  function tamil(s) {
    const a = [...s]; let o = "";
    for (let i = 0; i < a.length; i++) {
      const ch = a[i], nx = a[i + 1];
      if (ch === "ॐ") o += "ஓம்";
      else if (TC[ch]) {
        // न at a word start is ந, inside a word ன (Tamil spelling), except before त/द.
        let c = TC[ch];
        if (ch === "न" && i > 0 && /[ऀ-ॿ]/.test(a[i - 1]) && a[i - 1] !== " " && !(nx === "्" && ["त", "द", "थ", "ध"].includes(a[i + 2]))) c = "ன";
        if (ch === "क" && nx === "्" && a[i + 2] === "ष") { o += "க்ஷ"; i += 2; c = null; if (TM[a[i + 1]]) { o += TM[a[++i]]; } else if (a[i + 1] === "्") { o += "்"; i++; } }
        if (c) {
          o += c;
          if (nx === "्") { o += "்"; i++; }
          else if (TM[nx]) { o += TM[nx]; i++; }
        }
      } else if (TV[ch]) o += TV[ch];
      else if (ch === "ं" || ch === "ँ") o += "ம்";
      else if (ch === "ः") o += TC[nx] ? ":" : "ஹ";
      else if (ch === "ऽ") o += "";
      else o += ch;
    }
    return o.replace("ஶ்ரீ", "ஸ்ரீ");
  }
  const script = (deva, en) => (lang === "en" ? en : lang === "hi" ? deva : lang === "ta" ? tamil(deva).replace(/ஶ்ரீ/g, "ஸ்ரீ") : shift(deva, lang));

  const X = () => TX[lang] || TX.en;
  const root = $("#bhakti");
  let pick = null;
  function render() {
    const x = X(), wd = new Date().getDay();
    const todays = DEITY.filter((d) => d[2] === wd).map((d) => d[0]);
    const sel = pick || todays[0] || "ganesha";
    const name = (id) => DEITY.find((d) => d[0] === id)[1][LI[lang] ?? 1];
    root.innerHTML = `<div class="leaf-card">
      <p class="muted">${x.today}: ${todays.map((id) => `<button class="pill ${id === sel ? "on" : ""}" data-d="${id}">${name(id)}</button>`).join(" ")}</p>
      <label>${x.all} <select id="bh-sel">${DEITY.map((d) => `<option value="${d[0]}" ${d[0] === sel ? "selected" : ""}>${d[1][LI[lang] ?? 1]}</option>`).join("")}</select></label>
      <h3 class="bh-title">${name(sel)}</h3>
      ${TEXT[sel].map(([k, dv, en], i) => `<div class="mantra"><div class="muted small">${x[k]}</div>
        <p class="bh-text">${esc(script(dv, en)).replace(/\n/g, "<br>")}</p>
        ${lang !== "en" ? `<p class="muted small bh-en">${esc(en).replace(/\n/g, "<br>")}</p>` : ""}
        <button class="ghost sm" data-copy="${i}">${x.copy}</button> <button class="ghost sm" data-japa="1">📿 ${x.count}</button></div>`).join("")}
      <p class="muted small">${x.note}</p></div>`;
    root.querySelector("#bh-sel").onchange = (e) => { pick = e.target.value; render(); };
    root.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.d) { pick = b.dataset.d; render(); }
      else if (b.dataset.copy !== undefined) {
        const [, dv, en] = TEXT[sel][+b.dataset.copy];
        navigator.clipboard?.writeText(script(dv, en)); b.textContent = "✓ " + x.copied;
      } else if (b.dataset.japa) document.querySelector('button[data-tab="tools"]').click();
    };
  }
  let rendered = null;
  document.querySelector('button[data-tab="bhakti"]').addEventListener("click", () => { if (rendered !== lang) { render(); rendered = lang; } });
  new MutationObserver(() => { if (root.classList.contains("on")) { render(); rendered = lang; } else rendered = null; })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  window.__bhaktiTamil = tamil;
})();
