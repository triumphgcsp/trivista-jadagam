// Answers questions about the jadagam in the browser: no AI service, key, token or daily limit.
// It recognises the topic (and year) of a question and replies from the calculated chart (renderChart's lastChart).
// Not a language model: a question outside these topics gets the topic list. Lists are in the order ta, en, te, kn, ml, hi.
const ASK_LANGS = ["ta", "en", "te", "kn", "ml", "hi"];
const ASK_TX = {
  title: ["💬 ஜாதகத்திடம் கேளுங்கள்", "💬 Ask your Jadagam", "💬 మీ జాతకాన్ని అడగండి", "💬 ನಿಮ್ಮ ಜಾತಕವನ್ನು ಕೇಳಿ", "💬 നിങ്ങളുടെ ജാതകത്തോട് ചോദിക്കൂ", "💬 अपनी कुंडली से पूछें"],
  note: ["இலவசம், வரம்பில்லை. பதில்கள் உங்கள் ஜாதகக் கணக்கிலிருந்து தானாக வருகின்றன; எதுவும் வெளியே அனுப்பப்படுவதில்லை. மாதிரிப் பலன்கள், வழிகாட்டலுக்கு மட்டும்.", "Free, with no limit. Answers come automatically from your calculated chart and nothing is sent out. Sample readings, for guidance only.", "ఉచితం, పరిమితి లేదు. సమాధానాలు మీ జాతక గణన నుండి వస్తాయి; ఏదీ బయటకు పంపబడదు. నమూనా ఫలితాలు, మార్గదర్శనం కోసం మాత్రమే.", "ಉಚಿತ, ಮಿತಿ ಇಲ್ಲ. ಉತ್ತರಗಳು ನಿಮ್ಮ ಜಾತಕ ಲೆಕ್ಕದಿಂದ ಬರುತ್ತವೆ; ಏನೂ ಹೊರಗೆ ಕಳುಹಿಸುವುದಿಲ್ಲ. ಮಾದರಿ ಫಲಗಳು, ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಮಾತ್ರ.", "സൗജന്യം, പരിധിയില്ല. ഉത്തരങ്ങൾ നിങ്ങളുടെ ജാതക കണക്കിൽ നിന്നാണ്; ഒന്നും പുറത്തേക്ക് അയയ്ക്കുന്നില്ല. മാതൃകാ ഫലങ്ങൾ, മാർഗ്ഗനിർദ്ദേശത്തിന് മാത്രം.", "मुफ़्त, कोई सीमा नहीं। उत्तर आपकी कुंडली की गणना से आते हैं; कुछ भी बाहर नहीं भेजा जाता। नमूना फल, केवल मार्गदर्शन के लिए।"],
  more: ["தொடரவும்", "Continue", "కొనసాగించు", "ಮುಂದುವರಿಸಿ", "തുടരുക", "जारी रखें"],
  best: ["சாதகமான காலங்கள்", "Favourable periods", "అనుకూల కాలాలు", "ಅನುಕೂಲ ಕಾಲಗಳು", "അനുകൂല കാലങ്ങൾ", "अनुकूल समय"],
  care: ["கவனம் தேவைப்படும் காலங்கள்", "Periods that need care", "జాగ్రత్త అవసరమైన కాలాలు", "ಎಚ್ಚರ ಬೇಕಾದ ಕಾಲಗಳು", "ശ്രദ്ധ വേണ്ട കാലങ്ങൾ", "सावधानी का समय"],
  now: ["இப்போது நடப்பது", "Running now", "ఇప్పుడు నడుస్తున్నది", "ಈಗ ನಡೆಯುತ್ತಿರುವುದು", "ഇപ്പോൾ നടക്കുന്നത്", "अभी चल रहा है"],
  next: ["அடுத்து", "Next", "తదుపరి", "ಮುಂದೆ", "അടുത്തത്", "आगे"],
  end: ["30 ஆண்டுக் காலங்கள் முழுவதும் சொல்லப்பட்டன. வேறு தலைப்பைக் கேளுங்கள்.", "That covers all the periods of the 30 years. Ask about another topic.", "30 ఏళ్ల కాలాలన్నీ చెప్పబడ్డాయి. మరో అంశం అడగండి.", "30 ವರ್ಷಗಳ ಎಲ್ಲಾ ಕಾಲಗಳನ್ನು ಹೇಳಲಾಗಿದೆ. ಬೇರೆ ವಿಷಯ ಕೇಳಿ.", "30 വർഷത്തെ എല്ലാ കാലങ്ങളും പറഞ്ഞു. മറ്റൊരു വിഷയം ചോദിക്കുക.", "30 वर्षों की सभी अवधियाँ बता दी गईं। कोई और विषय पूछें।"],
  out: ["அந்த ஆண்டு இந்த 30 ஆண்டுப் பலனுக்குள் இல்லை:", "That year is outside this 30-year forecast:", "ఆ సంవత్సరం ఈ 30 ఏళ్ల ఫలితాల్లో లేదు:", "ಆ ವರ್ಷ ಈ 30 ವರ್ಷಗಳ ಫಲದಲ್ಲಿ ಇಲ್ಲ:", "ആ വർഷം ഈ 30 വർഷ ഫലത്തിൽ ഇല്ല:", "वह वर्ष इस 30 वर्ष के फल में नहीं है:"],
  unknown: ["இந்தக் கேள்விக்கான பதில் ஜாதகக் கணக்கில் இல்லை. இவற்றைப் பற்றிக் கேட்கலாம்: திருமணம், தொழில், பணம், உடல்நலம், கல்வி, குழந்தைகள், வீடு, பெற்றோர், சகோதரர், ஆன்மிகம், தோஷம், சனி, பரிகாரம், அல்லது ஒரு ஆண்டு (உதாரணம்: 2030).", "The chart does not answer that question. You can ask about marriage, career, money, health, education, children, house, parents, brothers and sisters, spiritual life, dosham, Saturn, remedies, or a year (for example 2030).", "ఈ ప్రశ్నకు జాతక గణనలో సమాధానం లేదు. వీటి గురించి అడగవచ్చు: వివాహం, వృత్తి, ధనం, ఆరోగ్యం, విద్య, సంతానం, ఇల్లు, తల్లిదండ్రులు, తోబుట్టువులు, ఆధ్యాత్మికత, దోషం, శని, పరిహారం, లేదా ఒక సంవత్సరం (ఉదా: 2030).", "ಈ ಪ್ರಶ್ನೆಗೆ ಜಾತಕ ಲೆಕ್ಕದಲ್ಲಿ ಉತ್ತರವಿಲ್ಲ. ಇವುಗಳ ಬಗ್ಗೆ ಕೇಳಬಹುದು: ಮದುವೆ, ವೃತ್ತಿ, ಹಣ, ಆರೋಗ್ಯ, ವಿದ್ಯೆ, ಮಕ್ಕಳು, ಮನೆ, ತಂದೆ-ತಾಯಿ, ಒಡಹುಟ್ಟಿದವರು, ಆಧ್ಯಾತ್ಮ, ದೋಷ, ಶನಿ, ಪರಿಹಾರ, ಅಥವಾ ಒಂದು ವರ್ಷ (ಉದಾ: 2030).", "ഈ ചോദ്യത്തിന് ജാതക കണക്കിൽ ഉത്തരമില്ല. ഇവയെക്കുറിച്ച് ചോദിക്കാം: വിവാഹം, തൊഴിൽ, പണം, ആരോഗ്യം, വിദ്യാഭ്യാസം, മക്കൾ, വീട്, മാതാപിതാക്കൾ, സഹോദരങ്ങൾ, ആത്മീയത, ദോഷം, ശനി, പരിഹാരം, അല്ലെങ്കിൽ ഒരു വർഷം (ഉദാ: 2030).", "इस प्रश्न का उत्तर कुंडली की गणना में नहीं है। इनके बारे में पूछ सकते हैं: विवाह, करियर, धन, स्वास्थ्य, शिक्षा, संतान, घर, माता-पिता, भाई-बहन, आध्यात्मिकता, दोष, शनि, उपाय, या कोई वर्ष (जैसे 2030)।"],
  life: ["ஆயுள், இறப்பு பற்றி இங்கே கணிப்பதில்லை. மனக் கவலை இருந்தால் நெருங்கியவரிடமோ மருத்துவரிடமோ பேசுங்கள்.", "We do not predict lifespan or death here. If something is worrying you, please talk to someone close or to a doctor.", "ఆయుష్షు, మరణం గురించి ఇక్కడ చెప్పము. ఆందోళన ఉంటే ఆత్మీయులతో లేదా వైద్యుడితో మాట్లాడండి.", "ಆಯಸ್ಸು, ಸಾವಿನ ಬಗ್ಗೆ ಇಲ್ಲಿ ಹೇಳುವುದಿಲ್ಲ. ಚಿಂತೆ ಇದ್ದರೆ ಆತ್ಮೀಯರೊಂದಿಗೆ ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.", "ആയുസ്സ്, മരണം എന്നിവ ഇവിടെ പ്രവചിക്കുന്നില്ല. വിഷമമുണ്ടെങ്കിൽ അടുത്തവരോടോ ഡോക്ടറോടോ സംസാരിക്കുക.", "आयु या मृत्यु की भविष्यवाणी यहाँ नहीं की जाती। चिंता हो तो किसी अपने से या डॉक्टर से बात करें।"],
  doctor: ["உடல்நலப் பிரச்சினைக்கு மருத்துவரை அணுகவும்.", "For any health problem, please see a doctor.", "ఆరోగ్య సమస్యకు వైద్యుడిని సంప్రదించండి.", "ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.", "ആരോഗ്യ പ്രശ്നങ്ങൾക്ക് ഡോക്ടറെ കാണുക.", "स्वास्थ्य समस्या के लिए डॉक्टर से मिलें।"],
};
// topic -> words. Latin words match from the start of a word; Indian scripts match anywhere.
const ASK_TOPICS = {
  life: "death die dying lifespan longevity suicide maranam ayul ஆயுள் மரண இறப்ப சாவு தற்கொலை మరణ ఆయుష్ చావు ಸಾವು ಮರಣ ಆಯಸ್ಸು ആയുസ്സ് മരണ मृत्यु मौत आयु",
  now: "current now present dasa dasha bhukti bukthi putthi இப்போ தற்போ தசை புத்தி புக்தி இன்றைய ప్రస్తుత ఇప్పుడు దశ భుక్తి ಈಗ ಪ್ರಸ್ತುತ ದಶೆ ಭುಕ್ತಿ ഇപ്പോ ദശ ഭുക്തി അപഹാര वर्तमान अभी दशा भुक्ति",
  remedy: "remedy remedies pariharam parikaram worship பரிகார பரிஹார పరిహార ಪರಿಹಾರ പരിഹാര उपाय परिहार",
  money: "money wealth finance financial income salary rich loan debt panam பணம் பண செல்வ வருமான கடன் பொருளாதார நிதி ధన డబ్బు ఆదాయ అప్పు సంపద ಹಣ ಧನ ಆದಾಯ ಸಾಲ ಸಂಪತ್ತು പണ ധന വരുമാന കടം സമ്പത്ത് धन पैसा पैसे आय कर्ज",
  health: "health disease illness sick udal உடல்நல உடல் ஆரோக்கிய நோய் ఆరోగ్య జబ్బు ಆರೋಗ್ಯ ಕಾಯಿಲೆ ആരോഗ്യ രോഗ स्वास्थ्य सेहत रोग बीमारी",
  dosham: "dosham dosha sevvai manglik mangal kuja sarpa தோஷ செவ்வாய் சர்ப்ப దోష కుజ ಕುಜ ದೋಷ ദോഷ ചൊവ്വ दोष मांगलिक",
  saturn: "saturn sani shani sade ezharai ashtama சனி ఏలినాటి శని ಸಾಡೇ ಶನಿ ശനി साढ़े शनि",
  9: "marriage marry married wedding wife husband spouse partner love divorce thirumanam kalyanam d9 navamsa திருமண கல்யாண கணவ மனைவி துணைவ காதல் நவாம்ச వివాహ పెళ్ళి పెళ్లి భార్య భర్త ప్రేమ నవాంశ ಮದುವೆ ವಿವಾಹ ಪತ್ನಿ ಹೆಂಡತಿ ಗಂಡ ಪ್ರೀತಿ ನವಾಂಶ വിവാഹ കല്യാണ ഭാര്യ ഭർത്താ പ്രണയ നവാംശ विवाह शादी पत्नी पति प्रेम नवांश",
  10: "career job work business profession promotion employment velai thozhil d10 dasamsa தொழில் வேலை பதவி உத்தியோக வியாபார தசாம்ச వృత్తి ఉద్యోగ వ్యాపార పదవి ವೃತ್ತಿ ಕೆಲಸ ಉದ್ಯೋಗ ವ್ಯಾಪಾರ തൊഴിൽ ജോലി ഉദ്യോഗ ബിസിനസ करियर नौकरी व्यापार काम पदोन्नति",
  7: "child children baby son daughter pregnancy kuzhandhai d7 குழந்தை பிள்ளை மகன் மகள் புத்திர సంతాన పిల్లల కొడుకు కూతురు ಮಕ್ಕಳ ಮಗು ಸಂತಾನ മക്കൾ കുട്ടി കുഞ്ഞ് സന്താന संतान बच्च बेटा बेटी",
  4: "house home land property flat plot veedu d4 வீடு வீட்டு நிலம் மனை சொத்து ఇల్లు ఇంటి భూమి ఆస్తి ಮನೆ ಭೂಮಿ ಆಸ್ತಿ ವೀಡು വീട് ഭൂമി സ്വത്ത് घर मकान ज़मीन जमीन भूमि संपत्ति",
  12: "parent parents mother father amma appa d12 பெற்றோ தாய் தந்தை அம்மா அப்பா తల్లి తండ్రి అమ్మ నాన్న ತಾಯಿ ತಂದೆ ಅಮ್ಮ ಅಪ್ಪ അമ്മ അച്ഛൻ മാതാപിതാ माता पिता माँ",
  3: "brother sister sibling siblings courage d3 சகோதர அண்ண தம்பி அக்கா தங்கை తోబుట్టు అన్న తమ్ముడు అక్క చెల్లి ಒಡಹುಟ್ಟಿದ ಅಣ್ಣ ತಮ್ಮ ಅಕ್ಕ ತಂಗಿ സഹോദര ചേട്ട അനിയ ചേച്ചി भाई बहन",
  24: "education study studies exam college school padippu kalvi d24 கல்வி படிப்பு தேர்வு చదువు విద్య పరీక్ష ಓದು ವಿದ್ಯೆ ಶಿಕ್ಷಣ ಪರೀಕ್ಷೆ പഠന പഠിത്ത വിദ്യാഭ്യാസ പരീക്ഷ शिक्षा पढ़ाई परीक्षा",
  20: "spiritual god temple prayer bhakti d20 ஆன்மிக ஆன்மீக கோயில் கோவில் வழிபாடு ఆధ్యాత్మిక దేవాలయ గుడి ಆಧ್ಯಾತ್ಮ ದೇವಾಲಯ ആത്മീയ ക്ഷേത്ര आध्यात्म मंदिर",
  more: "continue more next thodar தொடர மேலும் కొనసాగ మరింత ಮುಂದುವರಿ ಇನ್ನಷ್ಟು തുടര കൂടുതൽ जारी और",
};
const ASK_RE = Object.fromEntries(Object.entries(ASK_TOPICS).map(([k, words]) => {
  const w = words.split(" "), latin = w.filter((x) => /^[a-z0-9]+$/.test(x)), other = w.filter((x) => !/^[a-z0-9]+$/.test(x));
  return [k, new RegExp(`\\b(?:${latin.join("|")})\\b|${other.join("|")}`, "g")];
}));
function askTopics(q) {
  const s = q.toLowerCase().normalize("NFC"), hits = [];
  for (const [k, re] of Object.entries(ASK_RE)) { re.lastIndex = 0; const m = re.exec(s); if (m) hits.push([k, m.index]); }
  const keys = hits.sort((a, b) => a[1] - b[1]).map((h) => h[0]);
  if (keys.includes("life")) return ["life"];
  // "now", "remedy" and "more" only lead when nothing more specific was asked.
  const main = keys.filter((k) => !["now", "more"].includes(k));
  return (main.length ? main : keys).slice(0, 2);
}
let askState = { topic: null, shown: 0 };
function askAnswer(q, d = lastChart) {
  const li = Math.max(0, ASK_LANGS.indexOf(lang)), x = (k) => ASK_TX[k][li], V = d.varga_predictions, fc = d.forecast.periods;
  const line = (p) => `• ${p.dasa} / ${p.lord}: ${p.start} → ${p.end}${p.age ? ` (${p.age})` : ""}`;
  const year = (/\b(?:19|20)\d\d\b/.exec(q) || [])[0], inYear = (p) => p.start.slice(0, 4) <= year && year <= p.end.slice(0, 4);
  let topics = askTopics(q);
  if (year && !fc.some(inYear)) return `${x("out")} ${d.forecast.from} → ${d.forecast.to}`;
  const area = (key, list) => list.map((p) => `**${p.dasa} / ${p.lord}** (${p.start} → ${p.end}): ${p.details.find((a) => a.key === key).text}`).join("\n");
  const head = (key) => `**${fc[0].details.find((a) => a.key === key).label}**\n`;

  if (topics[0] === "more" && askState.topic) {
    const v = V.charts.find((c) => c.n === askState.topic), part = v.periods.slice(askState.shown, askState.shown + 4);
    askState.shown += part.length;
    return part.length ? `**${v.label} · ${v.area}**\n` + part.map((p) => `${line(p)}: **${p.kind_text}**. ${p.text}`).join("\n") : x("end");
  }
  if (!topics.length && year) topics = ["year"];
  if (!topics.length || topics[0] === "more") return x("unknown");
  return topics.map((k) => {
    if (k === "life") return x("life");
    if (k === "year") {
      return fc.filter(inYear).map((p) => `**${p.dasa} / ${p.lord}** (${p.start} → ${p.end})\n${p.text.split(": ").slice(1).join(": ") || p.text}`).join("\n")
        + "\n" + V.charts.slice(0, 2).map((v) => v.periods.filter(inYear).map((p) => `${v.label} (${v.area}), ${p.start} → ${p.end}: **${p.kind_text}**. ${p.text}`).join("\n")).filter(Boolean).join("\n");
    }
    if (k === "now") {
      const p = fc[0], nx = fc[1];
      return `${x("now")}: **${p.dasa} / ${p.lord}** (${p.start} → ${p.end})\n${p.details.map((a) => `**${a.label}:** ${a.text}`).join("\n")}` + (nx ? `\n${x("next")}: ${line(nx).slice(2)}` : "");
    }
    if (k === "money" || k === "health" || k === "remedy") {
      const key = { money: "finance", health: "health", remedy: "remedy" }[k];
      return head(key) + area(key, year ? fc.filter(inYear) : fc.slice(0, k === "remedy" ? 1 : 3)) + (k === "health" ? `\n${x("doctor")}` : "");
    }
    if (k === "dosham") return d.dosham.items.map((i) => `**${i.name}: ${i.status_text}**\n${[...i.reasons, ...i.cancellations].map((r) => `• ${r}`).join("\n")}`).join("\n") + `\n${d.dosham.note}`;
    if (k === "saturn") {
      const s = d.extras.saturn;
      return `**${s.title}**\n${s.running.map((r) => `${s.now_label}: ${r.name}${r.phase ? `, ${r.phase}` : ""} (${r.from} → ${r.to})`).join("\n") || s.none_text}\n${s.next.map((n) => `• ${s.next_label} ${n.name}: ${n.from} → ${n.to}`).join("\n")}`;
    }
    const v = V.charts.find((c) => String(c.n) === k);
    askState = { topic: v.n, shown: 0 };
    const top = `**${v.label} · ${v.area}: ${v.kind_text}**\n${v.text}`;
    const extra = v.facts.slice(0, -1).length && (v.n === 9 || v.n === 10) ? `\n**${v.facts.at(-1).label}:** ${v.facts.at(-1).text}` : "";
    const tail = v.margin ? `\n⚠ ${v.margin}` : "";
    if (v.none) return `${top}${extra}\n${v.none}${tail}`;
    if (year) return `${top}\n${v.periods.filter(inYear).map((p) => `${line(p)}: **${p.kind_text}**. ${p.text}`).join("\n")}${tail}`;
    const pick = (kind, n) => v.periods.filter((p) => p.kind === kind).slice(0, n);   // the nearest ones, in date order
    const good = pick("g", 3), bad = pick("c", 2);
    return top + extra + (good.length ? `\n**${x("best")}**\n${good.map(line).join("\n")}\n${good[0].text}` : "") + (bad.length ? `\n**${x("care")}**\n${bad.map(line).join("\n")}\n${bad[0].text}` : "") + tail;
  }).join("\n\n");
}
