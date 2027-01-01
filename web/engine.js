// TRIVISTA Jadagam engine for the browser: a line-by-line port of engine/*.py and api/main.py.
// Uses Swiss Ephemeris compiled to WebAssembly (swisseph-wasm, GPL-3.0-or-later) with Lahiri
// ayanamsa and the built-in Moshier ephemeris, the same model the Python server used.
// Texts come from data/tables.json, which tools/export_tables.py writes from the Python tables.
import SwissEph from "./vendor/swisseph/src/swisseph.js";

let swe = null;
let T = null;
let VX = null; // varga-text.js: texts of the divisional-chart predictions

const NAK_SPAN = 360 / 27;
const PADA_SPAN = NAK_SPAN / 4;
const NAVAMSA_SPAN = 30 / 9;
const DASA_YEAR_DAYS = 365.25;
const DAY_MS = 86400000;
const FORECAST_YEARS = 30;
const DASA_ORDER = ["ketu", "venus", "sun", "moon", "mars", "rahu", "jupiter", "saturn", "mercury"];
const DASA_YEARS = { ketu: 7, venus: 20, sun: 6, moon: 10, mars: 7, rahu: 18, jupiter: 16, saturn: 19, mercury: 17 };
const BODY_KEYS = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "rahu", "ketu"];
const RAHU_PART = [2, 7, 5, 6, 4, 3, 8];
const YAMA_PART = [4, 3, 2, 1, 7, 6, 5];
const KULIGAI_PART = [6, 5, 4, 3, 2, 1, 7];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const SOURCE_URL = "https://github.com/triumphgcsp/trivista-jadagam";

export class ApiError extends Error {
  constructor(status, detail) { super(detail); this.status = status; this.detail = detail; }
}

export async function init(tables) {
  if (swe) return;
  T = tables || await fetch(new URL("data/tables.json" + new URL(import.meta.url).search, import.meta.url)).then((r) => r.json());
  VX = await import(new URL("varga-text.js" + new URL(import.meta.url).search, import.meta.url).href);
  const s = new SwissEph();
  await s.initSwissEph();
  swe = s;
}
export const tables = () => T;

// ---------- small helpers ----------
const mod = (a, n) => ((a % n) + n) % n;
const pad = (n, w = 2) => String(n).padStart(w, "0");
function pyRound(x) { // Python round(): halves go to the even neighbour
  const f = Math.floor(x), diff = x - f;
  if (diff > 0.5) return f + 1;
  if (diff < 0.5) return f;
  return f % 2 === 0 ? f : f + 1;
}
const N = (key, lang) => T.names[key][lang];
export const langOrDefault = (l) => (T.names.RASI[l] ? l : "ta");

// ---------- time zones (IANA, with historical offsets from the browser's ICU data) ----------
const fmtCache = {};
function tzParts(ms, tz) {
  const f = fmtCache[tz] ??= new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
    hour: "numeric", minute: "numeric", second: "numeric", weekday: "short",
  });
  const p = {};
  for (const x of f.formatToParts(new Date(Math.floor(ms)))) p[x.type] = x.value;
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second,
           ms: mod(Math.floor(ms), 1000) };
}
function tzOffsetMs(ms, tz) {
  const p = tzParts(ms, tz);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s, p.ms) - Math.floor(ms);
}
function checkTz(tz) {
  try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); } catch (e) { throw new ApiError(400, "Unknown time zone"); }
}
// Local wall time in tz -> UTC epoch ms (earlier offset for ambiguous times, like Python's fold=0).
function wallToUtc(y, m, d, h, mi, s, tz, msPart = 0) {
  const g = Date.UTC(y, m - 1, d, h, mi, s, msPart);
  let t = g - tzOffsetMs(g, tz);
  t = g - tzOffsetMs(t, tz);
  return t;
}
const jdFromMs = (ms) => ms / DAY_MS + 2440587.5;
const msFromJd = (jd) => (jd - 2440587.5) * DAY_MS;
const isoDate = (p) => `${pad(p.y, 4)}-${pad(p.m)}-${pad(p.d)}`;
const localDate = (ms, tz) => isoDate(tzParts(ms, tz));
const pyWeekday = (y, m, d) => mod(new Date(Date.UTC(y, m - 1, d)).getUTCDay() - 1, 7); // Mon=0
function addDays(y, m, d, n) {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}
function parseDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
  if (!m) throw new ApiError(422, "Invalid date");
  const r = { y: +m[1], m: +m[2], d: +m[3] };
  const chk = addDays(r.y, r.m, r.d, 0);
  if (chk.m !== r.m || chk.d !== r.d) throw new ApiError(422, "Invalid date");
  return r;
}
function hm(ms, tz) {
  const p = tzParts(ms, tz);
  return `${p.h % 12 || 12}:${pad(p.mi)} ${p.h < 12 ? "AM" : "PM"}`;
}
function dayHm(ms, tz) {
  const p = tzParts(ms, tz);
  return `${pad(p.d)} ${MON[p.m - 1]} ${pad(p.h % 12 || 12)}:${pad(p.mi)} ${p.h < 12 ? "AM" : "PM"}`;
}

// ---------- astro.py ----------
const FLAGS = () => swe.SEFLG_MOSEPH | swe.SEFLG_SIDEREAL | swe.SEFLG_SPEED;
const SWE_ID = () => ({ sun: swe.SE_SUN, moon: swe.SE_MOON, mars: swe.SE_MARS, mercury: swe.SE_MERCURY,
  jupiter: swe.SE_JUPITER, venus: swe.SE_VENUS, saturn: swe.SE_SATURN, rahu: swe.SE_MEAN_NODE });
const lahiri = () => swe.set_sid_mode(swe.SE_SIDM_LAHIRI, 0, 0);

function sidereal(jd, planet) {
  if (planet === "ketu") {
    const [lon, sp] = sidereal(jd, "rahu");
    return [mod(lon + 180, 360), sp];
  }
  lahiri();
  const r = swe.calc_ut(jd, SWE_ID()[planet], FLAGS());
  return [mod(r[0], 360), r[3]];
}
function nakshatraOf(lon) {
  return [Math.floor(lon / NAK_SPAN), Math.floor(mod(lon, NAK_SPAN) / PADA_SPAN) + 1];
}
const navamsaSign = (lon) => mod(Math.floor(lon / NAVAMSA_SPAN), 12);

function computeBodies(jd, lat, lon) {
  const bodies = BODY_KEYS.map((k) => {
    const [l, sp] = sidereal(jd, k);
    return { key: k, longitude: l, speed: sp };
  });
  lahiri();
  const h = swe.houses_ex(jd, swe.SEFLG_SIDEREAL, lat, lon, "P");
  bodies.unshift({ key: "lagna", longitude: mod(h.ascmc[0], 360), speed: 0 });
  for (const b of bodies) {
    b.rasi = Math.floor(b.longitude / 30);
    b.degInSign = mod(b.longitude, 30);
    b.retrograde = b.speed < 0 && b.key !== "rahu" && b.key !== "ketu";
  }
  return bodies;
}

function vimshottari(moonLon, birthMs) {
  const nak = Math.floor(moonLon / NAK_SPAN);
  const elapsed = mod(moonLon, NAK_SPAN) / NAK_SPAN;
  const first = nak % 9;
  let start = birthMs - elapsed * DASA_YEARS[DASA_ORDER[first]] * DASA_YEAR_DAYS * DAY_MS;
  const dasas = [];
  for (let i = 0; i < 9; i++) {
    const lord = DASA_ORDER[(first + i) % 9], years = DASA_YEARS[lord];
    const end = start + years * DASA_YEAR_DAYS * DAY_MS;
    const dasa = { lord, years, start, end, bhuktis: [] };
    let b = start;
    for (let j = 0; j < 9; j++) {
      const bl = DASA_ORDER[(DASA_ORDER.indexOf(lord) + j) % 9];
      const e = b + years * DASA_YEARS[bl] / 120 * DASA_YEAR_DAYS * DAY_MS;
      dasa.bhuktis.push({ lord: bl, start: b, end: e });
      b = e;
    }
    dasas.push(dasa);
    start = end;
  }
  return dasas;
}

function birthBalance(moonLon) {
  const lord = DASA_ORDER[Math.floor(moonLon / NAK_SPAN) % 9];
  const rem = (1 - mod(moonLon, NAK_SPAN) / NAK_SPAN) * DASA_YEARS[lord];
  let y = Math.trunc(rem);
  const mf = (rem - y) * 12;
  let m = Math.trunc(mf);
  let d = Math.trunc(pyRound((mf - m) * 30.4375));
  if (d >= 30) { m += 1; d = 0; }
  if (m >= 12) { y += 1; m = 0; }
  return { lord, years: y, months: m, days: d };
}

function computeChart(w, tz, lat, lon) {
  const utc = wallToUtc(w.y, w.m, w.d, w.h, w.mi, 0, tz);
  const jd = jdFromMs(utc);
  const bodies = computeBodies(jd, lat, lon);
  const by = Object.fromEntries(bodies.map((b) => [b.key, b]));
  const [nak, pada] = nakshatraOf(by.moon.longitude);
  lahiri();
  return {
    utc, utcOffsetHours: tzOffsetMs(utc, tz) / 3600000, jd,
    ayanamsa: swe.get_ayanamsa_ut(jd), bodies,
    lagnaRasi: by.lagna.rasi, moonRasi: by.moon.rasi, nakshatra: nak, padam: pada,
    balance: birthBalance(by.moon.longitude), dasas: vimshottari(by.moon.longitude, utc),
  };
}

// ---------- api/main.py helpers ----------
export function dms(deg) {
  const d = Math.trunc(deg);
  let m = Math.trunc((deg - d) * 60);
  let s = Math.trunc(pyRound(((deg - d) * 60 - m) * 60));
  if (s === 60) { m += 1; s = 0; }
  return `${d}°${pad(m)}′${pad(s)}″`;
}
function tithiName(i, lang) {
  if (i === 14) return N("FULL_MOON", lang);
  if (i === 29) return N("NEW_MOON", lang);
  return N("TITHI", lang)[i % 15];
}
function karanaName(i, lang) {
  const fixed = N("KARANA_FIXED", lang);
  if (fixed[String(i)] !== undefined) return fixed[String(i)];
  return N("KARANA_MOVABLE", lang)[mod(i - 1, 7)];
}
const fill = (tpl, o) => tpl.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const bhuktiText = (lang, dasa, bhukti, key) => fill(T.bhukti_head[lang], { dasa, bhukti }) + T.bhukti_theme[lang][key];
function details(lang, planet) {
  const d = T.detail[lang][planet];
  return T.areas.map((a) => ({ key: a, label: T.area_label[lang][a], text: d[a] }));
}
const retroLabel = (lang) => (T.report.retro[lang] ?? " (R)");

function parseWall(dateStr, time) {
  const dt = parseDate(dateStr);
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(time || ""));
  if (!m) throw new ApiError(422, "Invalid time");
  const h = +m[1], mi = +m[2];
  if (!(h >= 0 && h < 24 && mi >= 0 && mi < 60)) throw new ApiError(400, "Invalid time");
  return { ...dt, h, mi };
}
function checkBirth(inp) {
  if (!inp.name || String(inp.name).length > 100) throw new ApiError(422, "Invalid name");
  if (!(inp.lat >= -66 && inp.lat <= 66) || !(inp.lon >= -180 && inp.lon <= 180)) throw new ApiError(422, "Invalid place");
  checkTz(inp.tz);
}

// ---------- chart extras: Saturn cycle (Sade Sati), Kaal Sarp, yogas, divisional charts, Ashtakavarga ----------
// Browser only. Rules are the common textbook (Parashara) forms; results are for guidance and need an astrologer.
const XL = ["ta", "en", "te", "kn", "ml", "hi"];
const XT = {
  head_sat: ["சனி நிலை (ஏழரைச் சனி, அஷ்டமச் சனி)", "Saturn cycle (Sade Sati, Ashtama Sani)", "శని స్థితి (ఏలినాటి శని, అష్టమ శని)", "ಶನಿ ಸ್ಥಿತಿ (ಸಾಡೇಸಾತಿ, ಅಷ್ಟಮ ಶನಿ)", "ശനി സ്ഥിതി (ഏഴരശ്ശനി, അഷ്ടമശ്ശനി)", "शनि स्थिति (साढ़ेसाती, अष्टम शनि)"],
  sade: ["ஏழரைச் சனி", "Sade Sati", "ఏలినాటి శని", "ಸಾಡೇಸಾತಿ", "ഏഴരശ്ശനി", "साढ़ेसाती"],
  ashtama: ["அஷ்டமச் சனி", "Ashtama Sani (8th)", "అష్టమ శని", "ಅಷ್ಟಮ ಶನಿ", "അഷ്ടമശ്ശനി", "अष्टम शनि (ढैया)"],
  ardha: ["அர்த்தாஷ்டமச் சனி", "Ardhashtama Sani (4th)", "అర్ధాష్టమ శని", "ಅರ್ಧಾಷ್ಟಮ ಶನಿ", "അർദ്ധാഷ്ടമശ്ശനി", "अर्धाष्टम शनि (कंटक)"],
  now_in: ["இப்போது நடப்பது", "Running now", "ఇప్పుడు నడుస్తోంది", "ಈಗ ನಡೆಯುತ್ತಿದೆ", "ഇപ്പോൾ നടക്കുന്നു", "अभी चल रहा है"],
  none_now: ["இப்போது ஏழரை, அஷ்டம, அர்த்தாஷ்டமச் சனி எதுவும் இல்லை", "None of these is running now", "ఇప్పుడు ఇవేవీ నడవడం లేదు", "ಈಗ ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ನಡೆಯುತ್ತಿಲ್ಲ", "ഇപ്പോൾ ഇവയൊന്നും നടക്കുന്നില്ല", "अभी इनमें से कोई नहीं चल रहा"],
  phase: [["விரய (12-ஆம்) பகுதி", "ஜென்ம (1-ஆம்) பகுதி", "பாத (2-ஆம்) பகுதி"], ["rising phase (12th)", "peak phase (over Moon)", "setting phase (2nd)"],
    ["వ్యయ (12వ) దశ", "జన్మ (1వ) దశ", "పాద (2వ) దశ"], ["ವ್ಯಯ (12ನೇ) ಹಂತ", "ಜನ್ಮ (1ನೇ) ಹಂತ", "ಪಾದ (2ನೇ) ಹಂತ"], ["വ്യയ (12-ാം) ഘട്ടം", "ജന്മ (1-ാം) ഘട്ടം", "പാദ (2-ാം) ഘട്ടം"], ["उदय चरण (12वाँ)", "शिखर चरण (चंद्र पर)", "अस्त चरण (दूसरा)"]],
  life: ["வாழ்நாளில் ஏழரைச் சனி காலங்கள்", "Sade Sati periods in this life", "జీవితంలో ఏలినాటి శని కాలాలు", "ಜೀವನದ ಸಾಡೇಸಾತಿ ಕಾಲಗಳು", "ജീവിതത്തിലെ ഏഴരശ്ശനി കാലങ്ങൾ", "जीवन में साढ़ेसाती काल"],
  next: ["அடுத்து", "Next", "తదుపరి", "ಮುಂದಿನ", "അടുത്തത്", "अगला"],
  head_ks: ["கால சர்ப்ப தோஷம்", "Kaal Sarp dosham", "కాలసర్ప దోషం", "ಕಾಲಸರ್ಪ ದೋಷ", "കാലസർപ്പ ദോഷം", "कालसर्प दोष"],
  ks_yes: ["உண்டு: ஏழு கிரகங்களும் ராகு-கேது அச்சின் ஒரு பக்கமே உள்ளன", "Present: all seven planets lie on one side of the Rahu-Ketu axis", "ఉంది: ఏడు గ్రహాలూ రాహు-కేతు అక్షానికి ఒకే వైపు ఉన్నాయి", "ಇದೆ: ಏಳು ಗ್ರಹಗಳೂ ರಾಹು-ಕೇತು ಅಕ್ಷದ ಒಂದೇ ಬದಿಯಲ್ಲಿವೆ", "ഉണ്ട്: ഏഴ് ഗ്രഹങ്ങളും രാഹു-കേതു അച്ചുതണ്ടിന്റെ ഒരേ വശത്താണ്", "है: सातों ग्रह राहु-केतु अक्ष के एक ही ओर हैं"],
  ks_part: ["பகுதி: ஒரு கிரகம் மட்டும் வெளியே உள்ளது", "Partial: only one planet is outside", "పాక్షికం: ఒక గ్రహం మాత్రమే బయట ఉంది", "ಭಾಗಶಃ: ಒಂದೇ ಗ್ರಹ ಹೊರಗಿದೆ", "ഭാഗികം: ഒരു ഗ്രഹം മാത്രം പുറത്ത്", "आंशिक: केवल एक ग्रह बाहर है"],
  ks_no: ["இல்லை: கிரகங்கள் ராகு-கேது அச்சின் இரு பக்கமும் உள்ளன", "Not present: planets are on both sides of the Rahu-Ketu axis", "లేదు: గ్రహాలు రాహు-కేతు అక్షానికి రెండు వైపులా ఉన్నాయి", "ಇಲ್ಲ: ಗ್ರಹಗಳು ರಾಹು-ಕೇತು ಅಕ್ಷದ ಎರಡೂ ಬದಿಗಳಲ್ಲಿವೆ", "ഇല്ല: ഗ്രഹങ്ങൾ രാഹു-കേതു അച്ചുതണ്ടിന്റെ ഇരുവശത്തുമുണ്ട്", "नहीं: ग्रह राहु-केतु अक्ष के दोनों ओर हैं"],
  ks_type: ["வகை", "Type", "రకం", "ವಿಧ", "തരം", "प्रकार"],
  ks_note: ["தமிழ் வழக்கில் இது எல்லோராலும் ஏற்கப்படுவதில்லை; ஜோதிடரிடம் கலந்தாலோசிக்கவும்.", "Not every tradition (including many Tamil astrologers) accepts this dosham; please consult an astrologer.",
    "అన్ని సంప్రదాయాలు దీన్ని అంగీకరించవు; జ్యోతిష్కుడిని సంప్రదించండి.", "ಎಲ್ಲಾ ಸಂಪ್ರದಾಯಗಳು ಇದನ್ನು ಒಪ್ಪುವುದಿಲ್ಲ; ಜ್ಯೋತಿಷಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", "എല്ലാ പാരമ്പര്യങ്ങളും ഇത് അംഗീകരിക്കുന്നില്ല; ജ്യോതിഷിയെ സമീപിക്കുക.", "सभी परंपराएँ इस दोष को नहीं मानतीं; ज्योतिषी से परामर्श करें।"],
  head_yoga: ["ஜாதகத்தில் உள்ள யோகங்கள்", "Yogas in this chart", "జాతకంలోని యోగాలు", "ಜಾತಕದ ಯೋಗಗಳು", "ജാതകത്തിലെ യോഗങ്ങൾ", "कुंडली के योग"],
  no_yoga: ["பொதுவான யோகங்கள் எதுவும் காணப்படவில்லை", "None of the common yogas found", "సాధారణ యోగాలు ఏవీ కనబడలేదు", "ಸಾಮಾನ್ಯ ಯೋಗಗಳು ಕಂಡುಬಂದಿಲ್ಲ", "സാധാരണ യോഗങ്ങളൊന്നും കണ്ടില്ല", "कोई सामान्य योग नहीं मिला"],
  head_varga: ["வர்க்கச் சக்கரங்கள்", "Divisional charts", "వర్గ చక్రాలు", "ವರ್ಗ ಚಕ್ರಗಳು", "വർഗ്ഗ ചക്രങ്ങൾ", "वर्ग कुंडलियाँ"],
  head_av: ["அஷ்டகவர்க்கம் (சர்வாஷ்டகவர்க்கப் பரல்கள்)", "Ashtakavarga (Sarvashtakavarga points)", "అష్టకవర్గు (సర్వాష్టకవర్గు బిందువులు)", "ಅಷ್ಟಕವರ್ಗ (ಸರ್ವಾಷ್ಟಕವರ್ಗ ಬಿಂದುಗಳು)", "അഷ്ടകവർഗ്ഗം (സർവ്വാഷ്ടകവർഗ്ഗ ബിന്ദുക്കൾ)", "अष्टकवर्ग (सर्वाष्टकवर्ग बिंदु)"],
  av_note: ["28-க்கு மேல் பரல் உள்ள ராசிகள் வலுவானவை; அந்த ராசிகளில் கோசாரம் நன்மை தரும் என்பது மரபு.", "Signs with more than 28 points are strong; transits through them are traditionally favourable.",
    "28 కంటే ఎక్కువ బిందువులు ఉన్న రాశులు బలమైనవి; వాటిలో గోచారం శుభం అని సంప్రదాయం.", "28ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಿಂದುಗಳ ರಾಶಿಗಳು ಬಲಿಷ್ಠ; ಅವುಗಳಲ್ಲಿ ಗೋಚಾರ ಶುಭ ಎಂಬುದು ಸಂಪ್ರದಾಯ.",
    "28-ൽ കൂടുതൽ ബിന്ദുക്കളുള്ള രാശികൾ ബലമുള്ളവ; അവയിലൂടെയുള്ള ഗോചാരം ശുഭമെന്ന് പാരമ്പര്യം.", "28 से अधिक बिंदु वाली राशियाँ बलवान हैं; उनमें गोचर शुभ माना जाता है।"],
  total: ["மொத்தம்", "Total", "మొత్తం", "ಒಟ್ಟು", "ആകെ", "कुल"],
  own: ["ஆட்சி", "own sign", "స్వక్షేత్రం", "ಸ್ವಕ್ಷೇತ್ರ", "സ്വക്ഷേത്രം", "स्वराशि"], exalt: ["உச்சம்", "exalted", "ఉచ్చ", "ಉಚ್ಚ", "ഉച്ചം", "उच्च"],
  lagna: ["லக்னம்", "Lagnam", "లగ్నం", "ಲಗ್ನ", "ലഗ്നം", "लग्न"],
  note: ["இவை பொதுவான நூல் விதிகளின்படி கணினி கணக்கீடு; முடிவுக்கு ஜோதிடரைக் கலந்தாலோசிக்கவும்.", "Computed by common textbook rules; please consult an astrologer before deciding anything.",
    "సాధారణ గ్రంథ నియమాల ప్రకారం గణన; నిర్ణయానికి ముందు జ్యోతిష్కుడిని సంప్రదించండి.", "ಸಾಮಾನ್ಯ ಗ್ರಂಥ ನಿಯಮಗಳಂತೆ ಲೆಕ್ಕ; ನಿರ್ಧಾರಕ್ಕೆ ಮೊದಲು ಜ್ಯೋತಿಷಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    "സാധാരണ ഗ്രന്ഥനിയമങ്ങൾ പ്രകാരമുള്ള കണക്ക്; തീരുമാനത്തിന് മുമ്പ് ജ്യോതിഷിയെ സമീപിക്കുക.", "सामान्य शास्त्रीय नियमों से गणना; निर्णय से पहले ज्योतिषी से परामर्श करें।"],
};
// Reason templates: {a} {b} planets/points, {n} house number, {s} sign.
const XR = {
  from: ["{a}: {b} முதல் {n}-ஆம் இடம்", "{a} in house {n} from {b}", "{a}: {b} నుండి {n}వ స్థానం", "{a}: {b} ನಿಂದ {n}ನೇ ಮನೆ", "{a}: {b} മുതൽ {n}-ാം ഭാവം", "{a}: {b} से {n}वाँ भाव"],
  together: ["{a}, {b} இருவரும் {s} ராசியில்", "{a} and {b} together in {s}", "{a}, {b} కలిసి {s} రాశిలో", "{a}, {b} ಒಟ್ಟಿಗೆ {s} ರಾಶಿಯಲ್ಲಿ", "{a}, {b} ഒരുമിച്ച് {s} രാശിയിൽ", "{a} और {b} साथ में {s} राशि में"],
  lord: ["{n}-ஆம் அதிபதி {a}", "lord of {n} ({a})", "{n}వ అధిపతి {a}", "{n}ನೇ ಅಧಿಪತಿ {a}", "{n}-ാം ഭാവാധിപൻ {a}", "{n}वें भाव का स्वामी {a}"],
  swap: ["{a} ({s}), {b} ({t}) பரிவர்த்தனை", "{a} in {s} and {b} in {t} exchange signs", "{a} ({s}), {b} ({t}) పరివర్తన", "{a} ({s}), {b} ({t}) ಪರಿವರ್ತನೆ", "{a} ({s}), {b} ({t}) പരിവർത്തനം", "{a} ({s}) और {b} ({t}) का राशि परिवर्तन"],
  empty: ["சந்திரனுக்கு 2, 12-ஆம் இடங்களில் கிரகம் இல்லை", "No planet in the 2nd or 12th from the Moon", "చంద్రునికి 2, 12 స్థానాల్లో గ్రహం లేదు", "ಚಂದ್ರನಿಂದ 2, 12ನೇ ಮನೆಗಳಲ್ಲಿ ಗ್ರಹ ಇಲ್ಲ", "ചന്ദ്രന്റെ 2, 12 ഭാവങ്ങളിൽ ഗ്രഹമില്ല", "चंद्र से 2रे और 12वें भाव में कोई ग्रह नहीं"],
  cancel: ["விலக்கு: சந்திரனுக்குக் கேந்திரத்தில் கிரகம் உள்ளது", "Cancelled: a planet is in a kendra from the Moon", "రద్దు: చంద్రునికి కేంద్రంలో గ్రహం ఉంది", "ರದ್ದು: ಚಂದ್ರನಿಂದ ಕೇಂದ್ರದಲ್ಲಿ ಗ್ರಹವಿದೆ", "റദ്ദ്: ചന്ദ്രന്റെ കേന്ദ്രത്തിൽ ഗ്രഹമുണ്ട്", "भंग: चंद्र से केंद्र में ग्रह है"],
};
// [key, kind(g good / m mixed / c caution), names ta,en,te,kn,ml,hi, meaning ta,en,te,kn,ml,hi]
const YOGA = {
  gaja_kesari: ["g", ["கஜகேசரி யோகம்", "Gaja Kesari yoga", "గజకేసరి యోగం", "ಗಜಕೇಸರಿ ಯೋಗ", "ഗജകേസരി യോഗം", "गजकेसरी योग"],
    ["புகழ், அறிவு, நல்ல பெயர்", "Fame, wisdom and good name", "కీర్తి, జ్ఞానం, మంచి పేరు", "ಕೀರ್ತಿ, ಜ್ಞಾನ, ಒಳ್ಳೆಯ ಹೆಸರು", "കീർത്തി, ജ്ഞാനം, നല്ല പേര്", "यश, बुद्धि और अच्छा नाम"]],
  budha_aditya: ["g", ["புத-ஆதித்ய யோகம்", "Budha-Aditya yoga", "బుధాదిత్య యోగం", "ಬುಧಾದಿತ್ಯ ಯೋಗ", "ബുധാദിത്യ യോഗം", "बुधादित्य योग"],
    ["கூர்மையான அறிவு, பேச்சுத் திறன்", "Sharp intellect and speech", "చురుకైన బుద్ధి, వాక్చాతుర్యం", "ಚುರುಕು ಬುದ್ಧಿ, ಮಾತಿನ ಕೌಶಲ", "മൂർച്ചയുള്ള ബുദ്ധി, സംസാരശേഷി", "तीव्र बुद्धि और वाणी"]],
  chandra_mangala: ["g", ["சந்திர-மங்கள யோகம்", "Chandra-Mangala yoga", "చంద్ర-మంగళ యోగం", "ಚಂದ್ರ-ಮಂಗಳ ಯೋಗ", "ചന്ദ്ര-മംഗള യോഗം", "चंद्र-मंगल योग"],
    ["பொருள் ஈட்டும் முயற்சி", "Drive to earn money", "ధనార్జన పట్టుదల", "ಹಣ ಗಳಿಸುವ ಛಲ", "ധനസമ്പാദന താൽപര്യം", "धन कमाने की लगन"]],
  ruchaka: ["g", ["ருசக யோகம்", "Ruchaka yoga", "రుచక యోగం", "ರುಚಕ ಯೋಗ", "രുചക യോഗം", "रुचक योग"], ["துணிவு, தலைமை", "Courage and leadership", "ధైర్యం, నాయకత్వం", "ಧೈರ್ಯ, ನಾಯಕತ್ವ", "ധൈര്യം, നേതൃത്വം", "साहस और नेतृत्व"]],
  bhadra: ["g", ["பத்ர யோகம்", "Bhadra yoga", "భద్ర యోగం", "ಭದ್ರ ಯೋಗ", "ഭദ്ര യോഗം", "भद्र योग"], ["கல்வி, வணிகத் திறன்", "Learning and business skill", "విద్య, వ్యాపార నైపుణ్యం", "ವಿದ್ಯೆ, ವ್ಯಾಪಾರ ಕೌಶಲ", "വിദ്യ, വ്യാപാര നൈപുണ്യം", "विद्या और व्यापार कौशल"]],
  hamsa: ["g", ["ஹம்ச யோகம்", "Hamsa yoga", "హంస యోగం", "ಹಂಸ ಯೋಗ", "ഹംസ യോഗം", "हंस योग"], ["நல்லொழுக்கம், ஆன்மிகம்", "Good conduct and spirituality", "సత్ప్రవర్తన, ఆధ్యాత్మికత", "ಸದಾಚಾರ, ಆಧ್ಯಾತ್ಮ", "സദാചാരം, ആത്മീയത", "सदाचार और आध्यात्मिकता"]],
  malavya: ["g", ["மாளவ்ய யோகம்", "Malavya yoga", "మాలవ్య యోగం", "ಮಾಲವ್ಯ ಯೋಗ", "മാളവ്യ യോഗം", "मालव्य योग"], ["வசதி, கலை, இனிய வாழ்க்கை", "Comfort, arts and a pleasant life", "సౌఖ్యం, కళలు", "ಸೌಖ್ಯ, ಕಲೆ", "സുഖം, കലകൾ", "सुख-सुविधा और कला"]],
  sasa: ["g", ["சச யோகம்", "Sasa yoga", "శశ యోగం", "ಶಶ ಯೋಗ", "ശശ യോഗം", "शश योग"], ["உழைப்பால் உயர்வு, அதிகாரம்", "Rise through hard work, authority", "శ్రమతో ఉన్నతి, అధికారం", "ಶ್ರಮದಿಂದ ಏಳಿಗೆ, ಅಧಿಕಾರ", "അധ്വാനത്തിലൂടെ ഉയർച്ച, അധികാരം", "परिश्रम से उन्नति, अधिकार"]],
  sunapha: ["g", ["சுனபா யோகம்", "Sunapha yoga", "సునఫా యోగం", "ಸುನಫಾ ಯೋಗ", "സുനഫാ യോഗം", "सुनफा योग"], ["சுய முயற்சியால் செல்வம்", "Wealth by own effort", "స్వయంకృషితో సంపద", "ಸ್ವಪ್ರಯತ್ನದಿಂದ ಸಂಪತ್ತು", "സ്വപ്രയത്നത്താൽ സമ്പത്ത്", "स्वयं के प्रयास से धन"]],
  anapha: ["g", ["அனபா யோகம்", "Anapha yoga", "అనఫా యోగం", "ಅನಫಾ ಯೋಗ", "അനഫാ യോഗം", "अनफा योग"], ["நல்ல உடல்நலம், மதிப்பு", "Good health and respect", "మంచి ఆరోగ్యం, గౌరవం", "ಉತ್ತಮ ಆರೋಗ್ಯ, ಗೌರವ", "നല്ല ആരോഗ്യം, ബഹുമാനം", "अच्छा स्वास्थ्य और सम्मान"]],
  durudhura: ["g", ["துருதுரா யோகம்", "Durudhura yoga", "దురుధుర యోగం", "ದುರುಧುರ ಯೋಗ", "ദുരുധുര യോഗം", "दुरुधरा योग"], ["செல்வம், வாகனம், கொடை", "Wealth, vehicles, generosity", "సంపద, వాహనాలు, దానగుణం", "ಸಂಪತ್ತು, ವಾಹನ, ದಾನಗುಣ", "സമ്പത്ത്, വാഹനം, ദാനശീലം", "धन, वाहन और उदारता"]],
  kemadruma: ["c", ["கேமத்ரும யோகம்", "Kemadruma yoga", "కేమద్రుమ యోగం", "ಕೇಮದ್ರುಮ ಯೋಗ", "കേമദ്രുമ യോഗം", "केमद्रुम योग"], ["மன அழுத்தம், தனிமை உணர்வு (கவனம்)", "Stress or loneliness (caution)", "ఒత్తిడి, ఒంటరితనం (జాగ్రత్త)", "ಒತ್ತಡ, ಏಕಾಂಗಿತನ (ಎಚ್ಚರ)", "സമ്മർദ്ദം, ഏകാന്തത (ശ്രദ്ധ)", "तनाव या अकेलापन (सावधानी)"]],
  vesi: ["g", ["வேசி யோகம்", "Vesi yoga", "వేశి యోగం", "ವೇಶಿ ಯೋಗ", "വേശി യോഗം", "वेशि योग"], ["நேர்மை, சமநிலை", "Honesty and balance", "నిజాయితీ, సమతుల్యం", "ಪ್ರಾಮಾಣಿಕತೆ, ಸಮತೋಲನ", "സത്യസന്ധത, സന്തുലനം", "ईमानदारी और संतुलन"]],
  vasi: ["g", ["வாசி யோகம்", "Vasi yoga", "వాశి యోగం", "ವಾಶಿ ಯೋಗ", "വാശി യോഗം", "वाशि योग"], ["புகழ், தொண்டு மனம்", "Fame and a giving nature", "కీర్తి, దానగుణం", "ಕೀರ್ತಿ, ದಾನಗುಣ", "കീർത്തി, ദാനശീലം", "यश और दानशीलता"]],
  ubhayachari: ["g", ["உபயசாரி யோகம்", "Ubhayachari yoga", "ఉభయచారి యోగం", "ಉಭಯಚಾರಿ ಯೋಗ", "ഉഭയചാരി യോഗം", "उभयचरी योग"], ["செல்வாக்கு, நல்ல வாழ்க்கை", "Influence and a good life", "ప్రభావం, మంచి జీవితం", "ಪ್ರಭಾವ, ಉತ್ತಮ ಜೀವನ", "സ്വാധീനം, നല്ല ജീവിതം", "प्रभाव और अच्छा जीवन"]],
  amala: ["g", ["அமல யோகம்", "Amala yoga", "అమల యోగం", "ಅಮಲ ಯೋಗ", "അമല യോഗം", "अमल योग"], ["களங்கமற்ற புகழ், நற்பணி", "Spotless reputation, good deeds", "నిష్కళంక కీర్తి", "ನಿಷ್ಕಳಂಕ ಕೀರ್ತಿ", "കളങ്കമില്ലാത്ത കീർത്തി", "निष्कलंक यश"]],
  adhi: ["g", ["அதி யோகம்", "Adhi yoga", "అధి యోగం", "ಅಧಿ ಯೋಗ", "അധി യോഗം", "अधि योग"], ["பதவி, வெற்றி", "Position and success", "పదవి, విజయం", "ಪದವಿ, ಯಶಸ್ಸು", "പദവി, വിജയം", "पद और सफलता"]],
  raja: ["g", ["ராஜ யோகம் (கேந்திர-திரிகோண)", "Raja yoga (kendra-trikona)", "రాజ యోగం (కేంద్ర-త్రికోణ)", "ರಾಜ ಯೋಗ (ಕೇಂದ್ರ-ತ್ರಿಕೋಣ)", "രാജ യോഗം (കേന്ദ്ര-ത്രികോണ)", "राज योग (केंद्र-त्रिकोण)"], ["உயர்வு, அதிகாரம்", "Rise and authority", "ఉన్నతి, అధికారం", "ಏಳಿಗೆ, ಅಧಿಕಾರ", "ഉയർച്ച, അധികാരം", "उन्नति और अधिकार"]],
  dharma_karma: ["g", ["தர்ம-கர்மாதிபதி யோகம்", "Dharma-Karmadhipati yoga", "ధర్మ-కర్మాధిపతి యోగం", "ಧರ್ಮ-ಕರ್ಮಾಧಿಪತಿ ಯೋಗ", "ധർമ്മ-കർമ്മാധിപതി യോഗം", "धर्म-कर्माधिपति योग"], ["தொழிலில் உயர்வு, நல்ல வழி", "Career success along the right path", "వృత్తిలో ఉన్నతి", "ವೃತ್ತಿಯಲ್ಲಿ ಏಳಿಗೆ", "തൊഴിലിൽ ഉയർച്ച", "करियर में उन्नति"]],
  dhana: ["g", ["தன யோகம்", "Dhana yoga", "ధన యోగం", "ಧನ ಯೋಗ", "ധന യോഗം", "धन योग"], ["பொருள் வரவு", "Flow of money", "ధన లాభం", "ಧನ ಲಾಭ", "ധനലാഭം", "धन लाभ"]],
  parivartana: ["m", ["பரிவர்த்தனை யோகம்", "Parivartana yoga", "పరివర్తన యోగం", "ಪರಿವರ್ತನೆ ಯೋಗ", "പരിവർത്തന യോഗം", "परिवर्तन योग"], ["இரு வீடுகள் ஒன்றையொன்று வலுப்படுத்தும்", "The two houses support each other", "రెండు భావాలు పరస్పరం బలపరుస్తాయి", "ಎರಡು ಭಾವಗಳು ಪರಸ್ಪರ ಬಲಪಡಿಸುತ್ತವೆ", "രണ്ട് ഭാവങ്ങളും പരസ്പരം ബലപ്പെടുത്തുന്നു", "दोनों भाव एक-दूसरे को बल देते हैं"]],
  viparita: ["m", ["விபரீத ராஜ யோகம்", "Viparita Raja yoga", "విపరీత రాజ యోగం", "ವಿಪರೀತ ರಾಜ ಯೋಗ", "വിപരീത രാജ യോഗം", "विपरीत राज योग"], ["தடைகளுக்குப் பின் எதிர்பாராத உயர்வு", "Unexpected rise after obstacles", "అడ్డంకుల తర్వాత అనుకోని ఉన్నతి", "ಅಡೆತಡೆಗಳ ನಂತರ ಅನಿರೀಕ್ಷಿತ ಏಳಿಗೆ", "തടസ്സങ്ങൾക്ക് ശേഷം അപ്രതീക്ഷിത ഉയർച്ച", "बाधाओं के बाद अप्रत्याशित उन्नति"]],
};
const KS_NAMES = [["அனந்த", "Anant"], ["குளிக", "Kulik"], ["வாசுகி", "Vasuki"], ["சங்கபால", "Shankhpal"], ["பத்ம", "Padma"], ["மகாபத்ம", "Mahapadma"],
  ["தக்ஷக", "Takshak"], ["கார்க்கோடக", "Karkotak"], ["சங்கசூட", "Shankhachud"], ["காதக", "Ghatak"], ["விஷதர", "Vishdhar"], ["சேஷநாக", "Sheshnag"]];
const SIGN_LORD = ["mars", "venus", "mercury", "moon", "sun", "mercury", "venus", "mars", "jupiter", "saturn", "saturn", "jupiter"];
const OWN = { sun: [4], moon: [3], mars: [0, 7], mercury: [2, 5], jupiter: [8, 11], venus: [1, 6], saturn: [9, 10] };
const EXALT = { sun: 0, moon: 1, mars: 9, mercury: 5, jupiter: 3, venus: 11, saturn: 6 };
// Bhinnashtakavarga: for each planet, the houses (counted from each giver) that get a point. Givers: Sun Moon Mars Mercury Jupiter Venus Saturn Lagna.
const BAV = {
  sun: [[1, 2, 4, 7, 8, 9, 10, 11], [3, 6, 10, 11], [1, 2, 4, 7, 8, 9, 10, 11], [3, 5, 6, 9, 10, 11, 12], [5, 6, 9, 11], [6, 7, 12], [1, 2, 4, 7, 8, 9, 10, 11], [3, 4, 6, 10, 11, 12]],
  moon: [[3, 6, 7, 8, 10, 11], [1, 3, 6, 7, 10, 11], [2, 3, 5, 6, 9, 10, 11], [1, 3, 4, 5, 7, 8, 10, 11], [1, 4, 7, 8, 10, 11, 12], [3, 4, 5, 7, 9, 10, 11], [3, 5, 6, 11], [3, 6, 10, 11]],
  mars: [[3, 5, 6, 10, 11], [3, 6, 11], [1, 2, 4, 7, 8, 10, 11], [3, 5, 6, 11], [6, 10, 11, 12], [6, 8, 11, 12], [1, 4, 7, 8, 9, 10, 11], [1, 3, 6, 10, 11]],
  mercury: [[5, 6, 9, 11, 12], [2, 4, 6, 8, 10, 11], [1, 2, 4, 7, 8, 9, 10, 11], [1, 3, 5, 6, 9, 10, 11, 12], [6, 8, 11, 12], [1, 2, 3, 4, 5, 8, 9, 11], [1, 2, 4, 7, 8, 9, 10, 11], [1, 2, 4, 6, 8, 10, 11]],
  jupiter: [[1, 2, 3, 4, 7, 8, 9, 10, 11], [2, 5, 7, 9, 11], [1, 2, 4, 7, 8, 10, 11], [1, 2, 4, 5, 6, 9, 10, 11], [1, 2, 3, 4, 7, 8, 10, 11], [2, 5, 6, 9, 10, 11], [3, 5, 6, 12], [1, 2, 4, 5, 6, 7, 9, 10, 11]],
  venus: [[8, 11, 12], [1, 2, 3, 4, 5, 8, 9, 11, 12], [3, 5, 6, 9, 11, 12], [3, 5, 6, 9, 11], [5, 8, 9, 10, 11], [1, 2, 3, 4, 5, 8, 9, 10, 11], [3, 4, 5, 8, 9, 10, 11], [1, 2, 3, 4, 5, 8, 9, 11]],
  saturn: [[1, 2, 4, 7, 8, 10, 11], [3, 6, 11], [3, 5, 6, 10, 11, 12], [6, 8, 9, 10, 11, 12], [5, 6, 11, 12], [6, 11, 12], [3, 5, 6, 11], [1, 3, 4, 6, 10, 11]],
};
// Divisional sign of a longitude (Parashara).
function vargaSign(lon, n) {
  const s = Math.floor(lon / 30), d = mod(lon, 30), odd = s % 2 === 0, q = s % 3;   // q: 0 movable, 1 fixed, 2 dual
  const part = (w) => Math.floor(d / w);
  switch (n) {
    case 2: return (d < 15) === odd ? 4 : 3;
    case 3: return mod(s + 4 * part(10), 12);
    case 4: return mod(s + 3 * part(7.5), 12);
    case 7: return mod(s + (odd ? 0 : 6) + part(30 / 7), 12);
    case 9: return navamsaSign(lon);
    case 10: return mod(s + (odd ? 0 : 8) + part(3), 12);
    case 12: return mod(s + part(2.5), 12);
    case 16: return mod([0, 4, 8][q] + part(30 / 16), 12);
    case 20: return mod([0, 8, 4][q] + part(1.5), 12);
    case 24: return mod((odd ? 4 : 3) + part(1.25), 12);
    case 30: return odd ? (d < 5 ? 0 : d < 10 ? 10 : d < 18 ? 8 : d < 25 ? 2 : 6) : (d < 5 ? 1 : d < 12 ? 5 : d < 20 ? 11 : d < 25 ? 9 : 7);
    case 60: return mod(s + Math.floor(d * 2), 12);
  }
  return s;
}
const VARGAS = [[2, "D2 Hora"], [3, "D3 Drekkana"], [4, "D4 Chaturthamsa"], [7, "D7 Saptamsa"], [9, "D9 Navamsa"], [10, "D10 Dasamsa"], [12, "D12 Dwadasamsa"], [16, "D16 Shodasamsa"],
  [20, "D20 Vimsamsa"], [24, "D24 Chaturvimsamsa"], [30, "D30 Trimsamsa"], [60, "D60 Shashtyamsa"]];

// Saturn's sign segments between two Julian days (boundaries found to about a minute).
function saturnSegments(jd0, jd1) {
  const sign = (jd) => Math.floor(sidereal(jd, "saturn")[0] / 30);
  const segs = [];
  let cur = sign(jd0), start = jd0;
  for (let jd = jd0 + 3; jd <= jd1; jd += 3) {
    const s = sign(jd);
    if (s === cur) continue;
    let lo = jd - 3, hi = jd;
    for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (sign(m) === cur) lo = m; else hi = m; }
    segs.push([cur, start, hi]); cur = s; start = hi;
  }
  segs.push([cur, start, jd1]);
  return segs;
}
function blocks(segs, signs, gap) {
  const out = [];
  for (const [s, a, b] of segs) {
    if (!signs.includes(s)) continue;
    const last = out[out.length - 1];
    if (last && a - last.end <= gap) { last.end = b; last.parts.push([s, a]); } else out.push({ start: a, end: b, parts: [[s, a]] });
  }
  return out;
}

const TARA = {
  head: ["உங்கள் நட்சத்திரம் முதல் 27 நட்சத்திரங்கள் (தாரா பலம்)", "27 stars counted from your star (Tara Bala)", "మీ నక్షత్రం నుండి 27 నక్షత్రాలు (తారాబలం)", "ನಿಮ್ಮ ನಕ್ಷತ್ರದಿಂದ 27 ನಕ್ಷತ್ರಗಳು (ತಾರಾಬಲ)", "നിങ്ങളുടെ നക്ഷത്രം മുതൽ 27 നക്ഷത്രങ്ങൾ (താരാബലം)", "आपके नक्षत्र से 27 नक्षत्र (तारा बल)"],
  cols: [["எண்", "நட்சத்திரம்", "ராசி", "தாரை", "பலன்"], ["No.", "Star", "Rasi", "Tara", "Effect"], ["సం.", "నక్షత్రం", "రాశి", "తార", "ఫలం"], ["ಸಂ.", "ನಕ್ಷತ್ರ", "ರಾಶಿ", "ತಾರೆ", "ಫಲ"], ["നം.", "നക്ഷത്രം", "രാശി", "താര", "ഫലം"], ["क्र.", "नक्षत्र", "राशि", "तारा", "फल"]],
  names: [["ஜென்மம்", "சம்பத்து", "விபத்து", "க்ஷேமம்", "பிரத்யக்", "சாதகம்", "வதம் (நைதனம்)", "மைத்ரம்", "பரம மைத்ரம்"],
    ["Janma", "Sampat", "Vipat", "Kshema", "Pratyak", "Sadhana", "Naidhana", "Mitra", "Parama Mitra"],
    ["జన్మ", "సంపత్", "విపత్", "క్షేమ", "ప్రత్యక్", "సాధన", "నైధన", "మిత్ర", "పరమ మిత్ర"],
    ["ಜನ್ಮ", "ಸಂಪತ್", "ವಿಪತ್", "ಕ್ಷೇಮ", "ಪ್ರತ್ಯಕ್", "ಸಾಧನ", "ನೈಧನ", "ಮಿತ್ರ", "ಪರಮ ಮಿತ್ರ"],
    ["ജന്മം", "സമ്പത്ത്", "വിപത്ത്", "ക്ഷേമം", "പ്രത്യക്", "സാധകം", "നൈധനം", "മിത്രം", "പരമമിത്രം"],
    ["जन्म", "संपत", "विपत", "क्षेम", "प्रत्यरि", "साधक", "वध (नैधन)", "मित्र", "अति मित्र"]],
  effect: [["உங்கள் நட்சத்திரம்: கவனம்", "செல்வம்", "தடை, இழப்பு", "நலம்", "எதிர்ப்பு", "காரிய சித்தி", "ஆபத்து: தவிர்க்கவும்", "நட்பு", "மிக நல்லது"],
    ["Your own star: take care", "Wealth", "Obstacles, loss", "Well-being", "Opposition", "Success in tasks", "Danger: avoid", "Friendship", "Very good"],
    ["స్వనక్షత్రం: జాగ్రత్త", "ధనం", "అడ్డంకులు, నష్టం", "క్షేమం", "వ్యతిరేకత", "కార్యసిద్ధి", "ప్రమాదం: నివారించండి", "స్నేహం", "చాలా మంచిది"],
    ["ಸ್ವನಕ್ಷತ್ರ: ಎಚ್ಚರ", "ಸಂಪತ್ತು", "ಅಡೆತಡೆ, ನಷ್ಟ", "ಕ್ಷೇಮ", "ವಿರೋಧ", "ಕಾರ್ಯಸಿದ್ಧಿ", "ಅಪಾಯ: ತಪ್ಪಿಸಿ", "ಸ್ನೇಹ", "ಬಹಳ ಒಳ್ಳೆಯದು"],
    ["സ്വനക്ഷത്രം: ശ്രദ്ധ", "സമ്പത്ത്", "തടസ്സം, നഷ്ടം", "ക്ഷേമം", "എതിർപ്പ്", "കാര്യസിദ്ധി", "അപകടം: ഒഴിവാക്കുക", "സൗഹൃദം", "വളരെ നല്ലത്"],
    ["जन्म नक्षत्र: सावधानी", "धन", "बाधा, हानि", "कुशल-क्षेम", "विरोध", "कार्य सिद्धि", "संकट: टालें", "मित्रता", "बहुत शुभ"]],
  cycle: [["", "அனுஜென்மம்", "திரிஜென்மம்"], ["", "Anujanma", "Trijanma"], ["", "అనుజన్మ", "త్రిజన్మ"], ["", "ಅನುಜನ್ಮ", "ತ್ರಿಜನ್ಮ"], ["", "അനുജന്മം", "ത്രിജന്മം"], ["", "अनुजन्म", "त्रिजन्म"]],
  now: ["இப்போது", "Now", "ఇప్పుడు", "ಈಗ", "ഇപ്പോൾ", "अभी"],
  note: ["நாள் பார்க்க: அன்றைய (சந்திரன் உள்ள) நட்சத்திரம் பச்சை வரிசையில் இருந்தால் உங்களுக்கு நல்லது; சிவப்பு வரிசை (3, 5, 7-ஆம் தாரை) தவிர்க்கவும்.",
    "To pick a day: if the day's star (where the Moon is) is in a green row, it suits you; avoid the red rows (3rd, 5th, 7th tara).",
    "రోజు ఎంపికకు: ఆ రోజు నక్షత్రం ఆకుపచ్చ వరుసలో ఉంటే మీకు మంచిది; ఎరుపు వరుసలు (3, 5, 7 తారలు) వదిలేయండి.",
    "ದಿನ ಆಯ್ಕೆಗೆ: ಆ ದಿನದ ನಕ್ಷತ್ರ ಹಸಿರು ಸಾಲಿನಲ್ಲಿದ್ದರೆ ನಿಮಗೆ ಒಳ್ಳೆಯದು; ಕೆಂಪು ಸಾಲುಗಳನ್ನು (3, 5, 7ನೇ ತಾರೆ) ತಪ್ಪಿಸಿ.",
    "ദിവസം തിരഞ്ഞെടുക്കാൻ: അന്നത്തെ നക്ഷത്രം പച്ച വരിയിലാണെങ്കിൽ നിങ്ങൾക്ക് നല്ലത്; ചുവന്ന വരികൾ (3, 5, 7 താരകൾ) ഒഴിവാക്കുക.",
    "दिन चुनने के लिए: उस दिन का नक्षत्र हरी पंक्ति में हो तो आपके लिए शुभ; लाल पंक्तियाँ (3, 5, 7वीं तारा) टालें।"],
};
function taraTable(c, lang, nowMs) {
  const li = Math.max(0, XL.indexOf(lang)), NK = N("NAKSHATRA", lang), RS = N("RASI", lang);
  const nowNak = Math.floor(sidereal(jdFromMs(nowMs), "moon")[0] / NAK_SPAN);
  const rows = [];
  for (let k = 0; k < 27; k++) {
    const n = (c.nakshatra + k) % 27, t = k % 9, r1 = Math.floor((n * 4) / 9), r2 = Math.floor((n * 4 + 3) / 9);
    rows.push({ count: k + 1, star: NK[n], rasi: r1 === r2 ? RS[r1] : `${RS[r1]} / ${RS[r2]}`, tara: TARA.names[li][t] + (t === 0 && k ? ` (${TARA.cycle[li][k / 9]})` : ""),
      effect: TARA.effect[li][t], kind: t === 0 ? "m" : [2, 4, 6].includes(t) ? "c" : "g", now: n === nowNak });
  }
  return { title: TARA.head[li], cols: TARA.cols[li], now_label: TARA.now[li], note: TARA.note[li], rows };
}

function chartExtras(c, lang, nowMs, tz) {
  const li = Math.max(0, XL.indexOf(lang)), x = (k) => XT[k][li], PL = N("PLANET", lang), RS = N("RASI", lang);
  const fill2 = (tpl, o) => tpl[li].replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const by = Object.fromEntries(c.bodies.map((b) => [b.key, b]));
  const R = (k) => by[k].rasi, H = (k, ref) => mod(R(k) - ref, 12) + 1;
  const L0 = R("lagna"), M0 = R("moon"), d = (jd) => localDate(msFromJd(jd), tz), nowJd = jdFromMs(nowMs);

  // Saturn cycle
  const segs = saturnSegments(c.jd, c.jd + 365.25 * 90);
  const ss = blocks(segs, [mod(M0 - 1, 12), M0, mod(M0 + 1, 12)], 400);
  const a8 = blocks(segs, [mod(M0 + 7, 12)], 400), a4 = blocks(segs, [mod(M0 + 3, 12)], 400);
  const running = [];
  const pick = (list, key) => {
    const b = list.find((q) => q.start <= nowJd && nowJd < q.end);
    if (b) {
      let ph = "";
      if (key === "sade") { const cs = Math.floor(sidereal(nowJd, "saturn")[0] / 30); ph = x("phase")[[mod(M0 - 1, 12), M0, mod(M0 + 1, 12)].indexOf(cs)] || ""; }
      running.push({ name: x(key), from: d(b.start), to: d(b.end), phase: ph });
    }
    const nx = list.find((q) => q.start > nowJd);
    return nx ? { name: x(key), from: d(nx.start), to: d(nx.end) } : null;
  };
  const nextSade = pick(ss, "sade"), next8 = pick(a8, "ashtama"), next4 = pick(a4, "ardha");
  const saturn = { title: x("head_sat"), running, none_text: x("none_now"), next_label: x("next"), now_label: x("now_in"),
    next: [nextSade, next8, next4].filter(Boolean), life_label: x("life"), life: ss.map((b) => ({ from: d(b.start), to: d(b.end) })) };

  // Kaal Sarp
  const seven = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"];
  const side = seven.map((k) => mod(by[k].longitude - by.rahu.longitude, 360) < 180);
  const inA = side.filter(Boolean).length, status = inA === 7 || inA === 0 ? "yes" : inA === 6 || inA === 1 ? "part" : "no";
  const kh = H("rahu", L0);
  const kaal = { title: x("head_ks"), status, text: x("ks_" + status), note: x("ks_note"),
    type: status === "no" ? "" : `${x("ks_type")}: ${lang === "ta" ? KS_NAMES[kh - 1][0] : KS_NAMES[kh - 1][1]} (${PL.rahu} ${kh})` };

  // Yogas
  const found = [], add = (key, reasons, extra = {}) => found.push({ key, kind: YOGA[key][0], name: YOGA[key][1][li], meaning: YOGA[key][2][li], reasons, ...extra });
  const from = (a, n, bName) => fill2(XR.from, { a: PL[a], n, b: bName });
  const moonN = PL.moon, sunN = PL.sun, lagN = x("lagna");
  const hj = H("jupiter", M0); if ([1, 4, 7, 10].includes(hj)) add("gaja_kesari", [from("jupiter", hj, moonN)]);
  if (R("sun") === R("mercury")) add("budha_aditya", [fill2(XR.together, { a: sunN, b: PL.mercury, s: RS[R("sun")] })]);
  if (R("moon") === R("mars")) add("chandra_mangala", [fill2(XR.together, { a: moonN, b: PL.mars, s: RS[R("moon")] })]);
  for (const [k, y] of [["mars", "ruchaka"], ["mercury", "bhadra"], ["jupiter", "hamsa"], ["venus", "malavya"], ["saturn", "sasa"]]) {
    const h = H(k, L0), dig = OWN[k].includes(R(k)) ? x("own") : EXALT[k] === R(k) ? x("exalt") : null;
    if (dig && [1, 4, 7, 10].includes(h)) add(y, [`${from(k, h, lagN)} · ${RS[R(k)]} (${dig})`]);
  }
  const five = ["mars", "mercury", "jupiter", "venus", "saturn"];
  const m2 = five.filter((k) => H(k, M0) === 2), m12 = five.filter((k) => H(k, M0) === 12);
  if (m2.length && m12.length) add("durudhura", [...m2.map((k) => from(k, 2, moonN)), ...m12.map((k) => from(k, 12, moonN))]);
  else if (m2.length) add("sunapha", m2.map((k) => from(k, 2, moonN)));
  else if (m12.length) add("anapha", m12.map((k) => from(k, 12, moonN)));
  else {
    const kendra = [...five, "sun"].filter((k) => [1, 4, 7, 10].includes(H(k, M0)) && !(k === "sun" && H(k, M0) === 1));
    add("kemadruma", [XR.empty[li], ...(kendra.length ? [XR.cancel[li] + ": " + kendra.map((k) => PL[k]).join(", ")] : [])], { cancelled: kendra.length > 0 });
  }
  const s2 = five.filter((k) => H(k, R("sun")) === 2), s12 = five.filter((k) => H(k, R("sun")) === 12);
  if (s2.length && s12.length) add("ubhayachari", [...s2.map((k) => from(k, 2, sunN)), ...s12.map((k) => from(k, 12, sunN))]);
  else if (s2.length) add("vesi", s2.map((k) => from(k, 2, sunN)));
  else if (s12.length) add("vasi", s12.map((k) => from(k, 12, sunN)));
  const ben = ["jupiter", "venus", "mercury"];
  const am = ben.filter((k) => H(k, L0) === 10 || H(k, M0) === 10);
  if (am.length) add("amala", am.map((k) => (H(k, L0) === 10 ? from(k, 10, lagN) : from(k, 10, moonN))));
  const ad = ben.filter((k) => [6, 7, 8].includes(H(k, M0)));
  if (ad.length >= 2) add("adhi", ad.map((k) => from(k, H(k, M0), moonN)));
  const lordOf = (n) => SIGN_LORD[mod(L0 + n - 1, 12)];
  const lordTxt = (n) => fill2(XR.lord, { n, a: PL[lordOf(n)] });
  const pairs = new Set();
  for (const k of [1, 4, 7, 10]) for (const t of [1, 5, 9]) {
    const a = lordOf(k), b = lordOf(t);
    if (a === b || k === t) continue;
    const id = [a, b].sort().join("-");
    if (R(a) === R(b) && !pairs.has(id)) { pairs.add(id); add("raja", [`${lordTxt(k)} + ${lordTxt(t)} · ${RS[R(a)]}`]); }
  }
  const swap = (a, b) => SIGN_LORD[R(a)] === b && SIGN_LORD[R(b)] === a;
  { const a = lordOf(9), b = lordOf(10); if (a !== b && (R(a) === R(b) || swap(a, b))) add("dharma_karma", [`${lordTxt(9)} + ${lordTxt(10)}`]); }
  { const a = lordOf(2), b = lordOf(11); if (a !== b && (R(a) === R(b) || swap(a, b))) add("dhana", [`${lordTxt(2)} + ${lordTxt(11)}`]); }
  const sev = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"];
  for (let i = 0; i < sev.length; i++) for (let j = i + 1; j < sev.length; j++) {
    const a = sev[i], b = sev[j];
    if (swap(a, b)) add("parivartana", [fill2(XR.swap, { a: PL[a], b: PL[b], s: RS[R(a)], t: RS[R(b)] })]);
  }
  const dus = [6, 8, 12], vr = [];
  for (const n of dus) { const p = lordOf(n), h = H(p, L0); if (dus.includes(h) && h !== n) vr.push(`${lordTxt(n)} → ${from(p, h, lagN)}`); }
  if (vr.length) add("viparita", vr);
  const yogas = { title: x("head_yoga"), none: x("no_yoga"), items: found };

  // Divisional charts
  const PS = N("PLANET_SHORT", lang);
  const vargas = VARGAS.map(([n, label]) => {
    const boxes = {}; for (let i = 0; i < 12; i++) boxes[i] = [];
    for (const b of c.bodies) boxes[vargaSign(b.longitude, n)].push(PS[b.key]);
    return { n, label, chart: Object.fromEntries(Object.entries(boxes).map(([k, v]) => [String(k), v])) };
  });

  // Ashtakavarga
  const givers = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn", "lagna"];
  const bav = {}, sav = Array(12).fill(0);
  for (const p of Object.keys(BAV)) {
    const row = Array(12).fill(0);
    BAV[p].forEach((houses, gi) => { for (const h of houses) row[mod(R(givers[gi]) + h - 1, 12)] += 1; });
    bav[p] = row; row.forEach((v, i) => { sav[i] += v; });
  }
  const ashtakavarga = { title: x("head_av"), note: x("av_note"), total_label: x("total"), sav, bav: Object.entries(bav).map(([k, row]) => ({ name: PL[k], row, total: row.reduce((a, b) => a + b, 0) })) };

  return { tara: taraTable(c, lang, nowMs), saturn, kaal_sarp: kaal, yogas, vargas: { title: x("head_varga"), list: vargas }, ashtakavarga, note: x("note") };
}

// ---------- predictions from D9, D10 and the related divisional charts ----------
// Each graha gets a strength in a varga: house from the varga lagna (kendra/trikona/2/11 = +1, 8/12 = -1,
// 6 = -1 except D10, where the 6th is service), dignity (exalted +2, own +1, debilitated -2), vargottama +1 in D9.
// A bhukti scores 2 x bhukti lord + 1 x dasa lord: >= 3 favourable, <= -2 careful, else mixed.
const VARGA_PRED = [9, 10, 3, 4, 7, 12, 20, 24];
const YEAR_MS = DASA_YEAR_DAYS * DAY_MS;
function vargaStrength(key, n, by) {
  const s = vargaSign(by[key].longitude, n), house = mod(s - vargaSign(by.lagna.longitude, n), 12) + 1;
  let score = [1, 2, 4, 5, 7, 9, 10, 11].includes(house) ? 1 : house === 3 || (house === 6 && n === 10) || (house === 12 && n === 20) ? 0 : -1;
  let dignity = null;
  if (EXALT[key] === s) { dignity = "exalt"; score += 2; }
  else if (OWN[key]?.includes(s)) { dignity = "own"; score += 1; }
  else if (EXALT[key] !== undefined && mod(EXALT[key] + 6, 12) === s) { dignity = "debil"; score -= 2; }
  const vargottama = n === 9 && s === by[key].rasi;
  if (vargottama) score += 1;
  return { sign: s, house, dignity, vargottama, score };
}
// Smallest change of birth time (1 to 5 minutes, either way) that moves the varga lagna to another sign.
function lagnaMargins(c, lat, lon) {
  const asc = (jd) => { lahiri(); return mod(swe.houses_ex(jd, swe.SEFLG_SIDEREAL, lat, lon, "P").ascmc[0], 360); };
  const base = asc(c.jd), out = {};
  for (let m = 1; m <= 5; m++) for (const sg of [-1, 1]) {
    const l = asc(c.jd + sg * m / 1440);
    for (const n of VARGA_PRED) if (!out[n] && vargaSign(l, n) !== vargaSign(base, n)) out[n] = m;
  }
  return out;
}
function vargaPredictions(c, lang, nowMs, horizon, tz, lat, lon) {
  const li = Math.max(0, XL.indexOf(lang)), { VT, VP, PARTNER, FIELD } = VX;
  const t = (k, o) => (o ? fill(VT[k][li], o) : VT[k][li]);
  const PL = N("PLANET", lang), RS = N("RASI", lang), PS = N("PLANET_SHORT", lang);
  const by = Object.fromEntries(c.bodies.map((b) => [b.key, b])), margins = lagnaMargins(c, lat, lon);
  const charts = VARGA_PRED.map((n) => {
    const P = VP[n], st = Object.fromEntries(BODY_KEYS.map((k) => [k, vargaStrength(k, n, by)]));
    const L = vargaSign(by.lagna.longitude, n), lordOf = (h) => SIGN_LORD[mod(L + h - 1, 12)];
    const place = (k) => `${PL[k]}: ${t("house", { n: st[k].house })}, ${RS[st[k].sign]}`
      + [st[k].dignity, st[k].vargottama && "vargottama"].filter(Boolean).map((d) => ` (${t(d)})`).join("");
    const inHouse = (h) => BODY_KEYS.filter((k) => st[k].house === h);
    const facts = [{ label: t("lagna"), text: `${RS[L]} · ${t("lord")} ${place(lordOf(1))}` }];
    for (const h of P.keys) {
      const here = inHouse(h);
      facts.push({ label: t("house", { n: h }).replace(/^./, (ch) => ch.toUpperCase()), text: `${RS[mod(L + h - 1, 12)]} · ${t("lord")} ${place(lordOf(h))}`
        + (here.length ? ` · ${t("in_house")}: ${here.map((k) => PL[k]).join(", ")}` : "") });
    }
    facts.push({ label: t("karaka"), text: P.karaka.map(place).join(" · ") });
    // Strongest planet in the main house, else its lord.
    const main = inHouse(P.keys[0]).sort((a, b) => st[b].score - st[a].score)[0] || lordOf(P.keys[0]);
    if (n === 9) facts.push({ label: t("partner"), text: `${PARTNER[main][li]} (${PL[main]})` });
    if (n === 10) facts.push({ label: t("field"), text: `${FIELD[main][li]} (${PL[main]})` });
    const judges = [...new Set([lordOf(1), ...P.keys.map(lordOf), ...P.karaka])];
    const avg = judges.reduce((a, k) => a + st[k].score, 0) / judges.length;
    const kind = avg >= 1 ? "g" : avg < 0 ? "c" : "m";
    const linked = new Set([...P.keys.map(lordOf), ...P.keys.flatMap(inHouse), ...P.karaka]);
    const from = c.utc + P.ages[0] * YEAR_MS, to = c.utc + P.ages[1] * YEAR_MS, periods = [];
    for (const d of c.dasas) for (const b of d.bhuktis) {
      const s = Math.max(b.start, from, nowMs), e = Math.min(b.end, to, horizon);
      if (s >= e) continue;
      const score = 2 * st[b.lord].score + st[d.lord].score, k = score >= 3 ? "g" : score <= -2 ? "c" : "m";
      const age = (ms) => Math.floor((ms - c.utc) / YEAR_MS), a0 = age(s), a1 = age(e);
      periods.push({ dasa: PL[d.lord], lord: PL[b.lord], start: localDate(Math.max(b.start, from), tz), end: localDate(Math.min(b.end, to), tz),
        age: t("age", { a: a0 === a1 ? a0 : `${a0}–${a1}` }), current: b.start <= nowMs && nowMs < b.end, kind: k, kind_text: t(k), score,
        key: linked.has(b.lord), why: [...new Set([d.lord, b.lord])].map(place).join(" · "), text: k === "m" ? t("mixed") : P.per[k][li] });
    }
    const boxes = Object.fromEntries([...Array(12).keys()].map((i) => [String(i), []]));
    for (const b of c.bodies) boxes[vargaSign(b.longitude, n)].push(PS[b.key]);
    return { n, label: VARGAS.find((v) => v[0] === n)[1], area: P.area[li], chart: boxes, facts, kind, kind_text: t(kind), text: P.read[kind][li],
      margin: margins[n] ? t("margin", { m: margins[n] }) : "", none: periods.length ? "" : t("none"), periods };
  });
  const labels = Object.fromEntries(["period", "dates", "result", "key", "all", "now"].map((k) => [k, t(k)]));
  return { title: t("title"), intro: t("intro"), note: t("note"), labels, charts };
}

export function buildChart(inp, nowMs = Date.now()) {
  checkBirth(inp);
  const lang = langOrDefault(inp.lang || "ta");
  const w = parseWall(inp.date, inp.time);
  const tz = inp.tz;
  const c = computeChart(w, tz, +inp.lat, +inp.lon);
  const PL = N("PLANET", lang), PS = N("PLANET_SHORT", lang), RS = N("RASI", lang), NK = N("NAKSHATRA", lang);

  const rasiBoxes = {}, navBoxes = {};
  for (let i = 0; i < 12; i++) { rasiBoxes[i] = []; navBoxes[i] = []; }
  const planets = [];
  for (const b of c.bodies) {
    const nav = navamsaSign(b.longitude);
    const [nak, pada] = nakshatraOf(b.longitude);
    rasiBoxes[b.rasi].push(PS[b.key] + (b.retrograde ? retroLabel(lang).trim() : ""));
    navBoxes[nav].push(PS[b.key]);
    planets.push({ key: b.key, name: PL[b.key], rasi: RS[b.rasi], degree: dms(b.degInSign),
                   nakshatra: NK[nak], padam: pada, navamsa: RS[nav], retrograde: b.retrograde });
  }

  const np = tzParts(nowMs, tz);
  const hd = np.m === 2 && np.d === 29 ? 28 : np.d;
  const horizon = wallToUtc(np.y + FORECAST_YEARS, np.m, hd, np.h, np.mi, np.s, tz, np.ms);
  const dasas = [], forecast = [];
  for (const d of c.dasas) {
    const bhuktis = [];
    for (const bk of d.bhuktis) {
      const item = { lord: PL[bk.lord], start: localDate(bk.start, tz), end: localDate(bk.end, tz),
                     current: bk.start <= nowMs && nowMs < bk.end,
                     text: bhuktiText(lang, PL[d.lord], PL[bk.lord], bk.lord) };
      bhuktis.push(item);
      if (bk.end > nowMs && bk.start < horizon) forecast.push({ ...item, dasa: PL[d.lord], details: details(lang, bk.lord) });
    }
    dasas.push({ lord: PL[d.lord], years: d.years, start: localDate(d.start, tz), end: localDate(d.end, tz),
                 current: d.start <= nowMs && nowMs < d.end, before_birth: d.start < c.utc,
                 text: T.dasa_text[lang][d.lord], details: details(lang, d.lord), bhuktis });
  }
  const bal = c.balance;
  const str = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [String(k), v]));
  return {
    name: inp.name,
    birth: { date: isoDate(w), time: inp.time, place: inp.place || "", lat: +inp.lat, lon: +inp.lon, tz,
             utc_offset: c.utcOffsetHours, weekday: N("WEEKDAY", lang)[pyWeekday(w.y, w.m, w.d)] },
    settings: { ayanamsa: "Lahiri", ayanamsa_value: dms(c.ayanamsa), dasa_year_days: DASA_YEAR_DAYS },
    summary: { lagnam: RS[c.lagnaRasi], rasi: RS[c.moonRasi], nakshatra: NK[c.nakshatra], padam: c.padam },
    balance: { lord: PL[bal.lord], years: bal.years, months: bal.months, days: bal.days },
    rasi_chart: str(rasiBoxes), navamsa_chart: str(navBoxes), rasi_names: RS, planets, dasas,
    forecast: { years: FORECAST_YEARS, from: localDate(nowMs, tz), to: localDate(horizon, tz), periods: forecast },
    dosham: doshamCheck(Object.fromEntries(c.bodies.map((b) => [b.key, b.rasi])), lang, PL, RS),
    extras: chartExtras(c, lang, nowMs, tz),
    varga_predictions: vargaPredictions(c, lang, nowMs, horizon, tz, +inp.lat, +inp.lon),
    disclaimer: T.disclaimer[lang],
  };
}

// ---------- dosham.py ----------
const MARS_HOUSES = [2, 4, 7, 8, 12], NODE_HOUSES = [1, 2, 7, 8], MARS_OWN = [0, 7, 9], MARS_FREE_LAGNA = [3, 4];
const HOUSE_SIGN_EXCEPTION = { 2: [2, 5], 4: [0, 7], 7: [3, 9], 8: [8, 11], 12: [1, 6] };
const houseFrom = (p, ref) => mod(p - ref, 12) + 1;
const guruTouches = (t, g) => (t === g ? "with" : [5, 7, 9].includes(houseFrom(t, g)) ? "aspect" : null);
function doshamCheck(R0, lang, P, R) {
  const X = T.dosham[lang] || T.dosham.ta;
  const f = (k, o) => fill(X[k], o);
  const item = (key, found, reasons, cancels, noneKey) => {
    const status = !found.length ? "none" : cancels.length ? "cancelled" : "present";
    return { key, name: X[key], status, status_text: X[status], reasons: found.length ? reasons : [X[noneKey]], cancellations: cancels };
  };
  const mars = R0.mars, guru = R0.jupiter;
  let found = [], reasons = [], cancels = [];
  for (const ref of ["lagna", "moon", "venus"]) {
    const n = houseFrom(mars, R0[ref]);
    if (MARS_HOUSES.includes(n)) { found.push([ref, n]); reasons.push(f("house", { ref: P[ref], n, planet: P.mars })); }
  }
  if (found.length) {
    if (MARS_FREE_LAGNA.includes(R0.lagna)) cancels.push(f("c_lagna", { sign: R[R0.lagna] }));
    if (MARS_OWN.includes(mars)) cancels.push(f("c_own", { planet: P.mars, sign: R[mars] }));
    for (const o of ["jupiter", "moon"]) if (mars === R0[o]) cancels.push(f("c_with", { planet: P.mars, other: P[o] }));
    if (guruTouches(mars, guru) === "aspect") cancels.push(f("c_aspect", { planet: P.mars, other: P.jupiter }));
    if (!cancels.length) {
      for (const [ref, n] of found) if (HOUSE_SIGN_EXCEPTION[n].includes(mars)) cancels.push(f("c_house_sign", { ref: P[ref], n, sign: R[mars] }));
      if (cancels.length < found.length) cancels = [];
    }
  }
  const sevvai = item("sevvai", found, reasons, cancels, "none_sevvai");
  found = []; reasons = []; cancels = [];
  for (const node of ["rahu", "ketu"]) for (const ref of ["lagna", "moon"]) {
    const n = houseFrom(R0[node], R0[ref]);
    if (NODE_HOUSES.includes(n)) { found.push([node, ref, n]); reasons.push(f("house", { ref: P[ref], n, planet: P[node] })); }
  }
  if (found.length) {
    const nodes = ["rahu", "ketu"].filter((k) => found.some((x) => x[0] === k));
    for (const node of nodes) {
      const how = guruTouches(R0[node], guru);
      if (how === "with") cancels.push(f("c_with", { planet: P[node], other: P.jupiter }));
      else if (how === "aspect") cancels.push(f("c_aspect", { planet: P[node], other: P.jupiter }));
    }
    if (cancels.length < nodes.length) cancels = [];
  }
  return { title: X.title, items: [sevvai, item("rahu_ketu", found, reasons, cancels, "none_rahu_ketu")], note: X.note };
}

// ---------- panchang.py ----------
function riseSet(jdStart, lat, lon, rise) {
  const tret = swe.rise_trans(jdStart, swe.SE_SUN, "", swe.SEFLG_MOSEPH, rise ? swe.SE_CALC_RISE : swe.SE_CALC_SET,
                              [lon, lat, 0], 0, 0);
  if (!tret) throw new ApiError(400, "Sun does not rise or set at this place on this date");
  return tret[0];
}
function sunTimes(day, tz, lat, lon) {
  const jd0 = jdFromMs(wallToUtc(day.y, day.m, day.d, 0, 0, 0, tz));
  const sunrise = riseSet(jd0, lat, lon, true);
  const sunset = riseSet(sunrise, lat, lon, false);
  return [sunrise, sunset, riseSet(sunset, lat, lon, true)];
}
const elong = (jd) => mod(sidereal(jd, "moon")[0] - sidereal(jd, "sun")[0], 360);
const yogaLon = (jd) => mod(sidereal(jd, "moon")[0] + sidereal(jd, "sun")[0], 360);
const moonLon = (jd) => sidereal(jd, "moon")[0];
function endTime(fn, jd, span, maxDays = 1.5) {
  const target = mod((Math.floor(fn(jd) / span) + 1) * span, 360);
  const passed = (t) => mod(fn(t) - target, 360) < 180;
  let lo = jd, hi = jd + 0.05;
  while (!passed(hi) && hi - jd < maxDays) { lo = hi; hi += 0.05; }
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (passed(mid)) hi = mid; else lo = mid;
  }
  return hi;
}
// Sun's sign at a point of the civil day: frac 1 = sunset (Tamil rule), 0.6 = 3/5 of daytime (Kerala rule).
function signAt(day, tz, lat, lon, frac = 1) {
  const [sr, ss] = sunTimes(day, tz, lat, lon);
  return Math.floor(sidereal(sr + frac * (ss - sr), "sun")[0] / 30);
}
function solarMonthDay(day, tz, lat, lon, frac = 1) {
  const sign = signAt(day, tz, lat, lon, frac);
  let n = 1, probe = addDays(day.y, day.m, day.d, -1);
  while (signAt(probe, tz, lat, lon, frac) === sign && n < 33) { n += 1; probe = addDays(probe.y, probe.m, probe.d, -1); }
  return [sign, n];
}
const tamilMonthDay = (day, tz, lat, lon) => solarMonthDay(day, tz, lat, lon, 1);

// New moon nearest to a guess (elongation 0), by Newton steps on the Moon-Sun elongation.
function newMoonNear(t) {
  for (let i = 0; i < 8; i++) {
    let d = elong(t);
    if (d > 180) d -= 360;
    t -= d / 12.19;
    if (Math.abs(d) < 1e-7) break;
  }
  return t;
}
// Amanta lunar month for a moment: 0 = Chaitra. Named by the Sun's sign at the new moon that
// begins it; Adhika when the Sun does not change sign before the next new moon.
function lunarMonth(jd) {
  let nm0 = newMoonNear(jd - elong(jd) / 12.19);
  if (nm0 > jd) nm0 = newMoonNear(nm0 - 29.53);
  let nm1 = newMoonNear(nm0 + 29.53);
  if (nm1 <= jd) { nm0 = nm1; nm1 = newMoonNear(nm0 + 29.53); }
  const s0 = Math.floor(sidereal(nm0, "sun")[0] / 30), s1 = Math.floor(sidereal(nm1, "sun")[0] / 30);
  return { masa: (s0 + 1) % 12, adhika: s0 === s1 };
}
const REGION = { ta: "tamil", en: "tamil", te: "amanta", kn: "amanta", ml: "kerala", hi: "purnimanta" };
const solarFrac = (lang) => (REGION[lang] === "kerala" ? 0.6 : 1);

function dayTimes(day, tz, lat, lon) {
  const [sr, ss, nsr] = sunTimes(day, tz, lat, lon);
  return { sunrise_jd: sr, sunset_jd: ss, next_sunrise_jd: nsr, lat, lon };
}
function attachPrev(p, day, tz, lat, lon) {
  const d1 = addDays(day.y, day.m, day.d, -1), d2 = addDays(day.y, day.m, day.d, -2);
  p.prev = dayTimes(d1, tz, lat, lon);
  p.prev.prev = dayTimes(d2, tz, lat, lon);
}
function daily(day, tz, lat, lon, withTamil = true) {
  const [sunrise, sunset, nextSunrise] = sunTimes(day, tz, lat, lon);
  const part = (sunset - sunrise) / 8;
  const wd = pyWeekday(day.y, day.m, day.d);
  const ms = msFromJd;
  const win = (n) => { const s = sunrise + (n - 1) * part; return { start: ms(s), end: ms(s + part) }; };
  const e = elong(sunrise);
  const out = {
    date: day, weekday: wd, sunrise: ms(sunrise), sunset: ms(sunset),
    tithi: Math.floor(e / 12), tithi_end: ms(endTime(elong, sunrise, 12)),
    nakshatra: Math.floor(moonLon(sunrise) / NAK_SPAN), nakshatra_end: ms(endTime(moonLon, sunrise, NAK_SPAN)),
    yoga: Math.floor(yogaLon(sunrise) / NAK_SPAN), yoga_end: ms(endTime(yogaLon, sunrise, NAK_SPAN)),
    karana: Math.floor(e / 6),
    rahu_kalam: win(RAHU_PART[wd]), yamagandam: win(YAMA_PART[wd]), kuligai: win(KULIGAI_PART[wd]),
    next_sunrise: ms(nextSunrise), sunrise_jd: sunrise, sunset_jd: sunset, next_sunrise_jd: nextSunrise, lat, lon,
  };
  if (withTamil) [out.tamil_month, out.tamil_day] = solarMonthDay(day, tz, lat, lon, withTamil === true ? 1 : withTamil);
  return out;
}
function festivalsFor(p, region = "tamil", lunar = null) {
  const k = [], t = p.tithi, m = p.tamil_month, d = p.tamil_day;
  // When one tithi holds at two sunrises, mark only the first day.
  const once = (x) => t === x && !(p.prev && p.prev.tithi === x);
  if (once(14)) k.push("pournami");
  if (once(29)) k.push("amavasai");
  if (once(10) || once(25)) k.push("ekadasi");
  if (region === "tamil") {
    if (once(5)) k.push("sashti");
    if (m === 0 && d === 1) k.push("tamil_new_year");
    if (m === 9 && d === 1) k.push("thai_pongal");
    if (m === 3 && d === 18) k.push("aadi_perukku");
    if (m === 7 && p.nakshatra === 2) k.push("karthigai_deepam");
  }
  // Lunar festivals follow the tithi that holds at the time of day the observance needs
  // (midday, afternoon, evening, midnight...). When it holds on two days, the first is taken.
  const prev = p.prev;
  const kala = (q, kind) => {
    const sr = q.sunrise_jd, ss = q.sunset_jd;
    return { sunrise: sr, arunodaya: sr - 0.06, madhyahna: sr + 0.5 * (ss - sr), aparahna: sr + 0.7 * (ss - sr),
             pradosha: ss + 0.06, nishita: (ss + q.next_sunrise_jd) / 2 }[kind];
  };
  const state = (q, kind) => {
    q._kala ??= {};
    if (!q._kala[kind]) {
      const jd = kala(q, kind), lm = lunarMonth(jd);
      q._kala[kind] = { t: Math.floor(elong(jd) / 12), L: lm.adhika ? -1 : lm.masa };
    }
    return q._kala[kind];
  };
  const hit = (q, mm, tt, kind) => { const st = state(q, kind); return st.L === mm && st.t === tt; };
  const on = (mm, tt, kind) => hit(p, mm, tt, kind) && !(prev && hit(prev, mm, tt, kind));
  const tithiAt = (q, kind) => state(q, kind).t;
  const onT = (tt, kind) => tithiAt(p, kind) === tt && !(prev && tithiAt(prev, kind) === tt);
  // Pratipada at sunrise, or skipped entirely between this sunrise and the next.
  const pratipada = (mm) => {
    const a = state(p, "sunrise");
    if (a.t === 0) return a.L === mm;
    if (a.t !== 29) return false;
    const jd = p.next_sunrise_jd, lm = lunarMonth(jd);
    return Math.floor(elong(jd) / 12) === 1 && !lm.adhika && lm.masa === mm;
  };
  if (region === "amanta") {
    if (pratipada(0)) k.push("ugadi");
    if (on(0, 8, "madhyahna")) k.push("sri_rama_navami");
    if (on(5, 3, "madhyahna")) k.push("vinayaka_chavithi");
    if (on(6, 9, "aparahna")) k.push("dasara");
    if (on(6, 28, "arunodaya")) k.push("naraka_chaturdashi");
    if (on(6, 29, "pradosha")) k.push("deepavali");
    if (on(10, 28, "nishita")) k.push("maha_shivaratri");
    if (m === 9 && d === 1) k.push("makara_sankranti");
  } else if (region === "purnimanta") {
    if (on(0, 8, "madhyahna")) k.push("ram_navami");
    if (on(4, 14, "sunrise")) k.push("raksha_bandhan");
    if (on(4, 22, "nishita")) k.push("janmashtami");
    if (on(5, 3, "madhyahna")) k.push("ganesh_chaturthi");
    if (pratipada(6)) k.push("navratri");
    if (on(6, 9, "aparahna")) k.push("dussehra");
    if (on(6, 29, "pradosha")) k.push("diwali");
    if (on(10, 28, "nishita")) k.push("maha_shivaratri");
    if (on(11, 14, "sunrise")) k.push("holika_dahan");
    if (prev && hit(prev, 11, 14, "sunrise") && !(prev.prev && hit(prev.prev, 11, 14, "sunrise"))) k.push("holi");
    if (m === 9 && d === 1) k.push("makar_sankranti");
  } else if (region === "kerala") {
    if (m === 0 && d === 1) k.push("vishu");
    if (m === 4 && d === 1) k.push("ml_new_year");
    if (m === 4 && p.nakshatra === 21) k.push("onam");
    if (m === 9 && d === 1) k.push("makaravilakku");
    if (on(10, 28, "nishita")) k.push("sivaratri");
    if (on(6, 28, "arunodaya")) k.push("deepavali");
  }
  // Monthly vratham days (every region).
  if (onT(12, "pradosha") || onT(27, "pradosha")) k.push("pradosham");
  if (!k.includes("maha_shivaratri") && !k.includes("sivaratri") && onT(28, "nishita")) k.push("masa_sivaratri");
  const mr = (q) => (q._mr ??= (() => {
    const r = swe.rise_trans(q.sunrise_jd, swe.SE_MOON, "", swe.SEFLG_MOSEPH, swe.SE_CALC_RISE, [p.lon, p.lat, 0], 0, 0);
    return r ? Math.floor(elong(r[0]) / 12) : -1;
  })());
  if (mr(p) === 18 && !(prev && mr(prev) === 18)) k.push("sankatahara");
  if (region === "tamil") {
    const nk = (q) => Math.floor(moonLon(q.sunrise_jd) / NAK_SPAN);
    if (nk(p) === 2 && !(prev && nk(prev) === 2) && !k.includes("karthigai_deepam")) k.push(m === 3 ? "aadi_krithigai" : "karthigai");
    // Star festivals follow the nakshatra at midday (Thaipusam 2027 falls on 22 Jan this way).
    const nkM = (q) => Math.floor(moonLon(q.sunrise_jd + 0.5 * (q.sunset_jd - q.sunrise_jd)) / NAK_SPAN);
    // …and must fall at the full moon (chaturdasi or pournami), as these are full-moon festivals.
    const full = (q) => q.tithi >= 12 && q.tithi <= 14;
    const star = (n) => full(p) && nkM(p) === n && !(prev && full(prev) && nkM(prev) === n);
    if (m === 9 && star(7)) k.push("thaipusam");
    if (m === 11 && star(11)) k.push("panguni_uthiram");
    if (m === 1 && star(15)) k.push("vaikasi_visakam");
    if (m === 6 && onT(5, "aparahna")) k.push("skanda_sashti");   // Soorasamharam is in the evening
    if ((T.regional.kari_naal[String(m)] || []).includes(d)) k.push("kari_naal");
    if (T.regional.vasthu_naal[String(m)] === d) k.push("vasthu_naal");
  }
  return k;
}
// ---------- national days, Christian and Muslim festivals ----------
function easter(y) { // anonymous Gregorian algorithm
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return { y, m: month, d: day };
}
function hijri(day) { // tabular Islamic calendar from a civil date
  const jd = Math.floor(jdFromMs(Date.UTC(day.y, day.m - 1, day.d, 12))) + 0.5;
  const toJd = (y, m, d) => d + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + 1948439.5 - 1;
  const y = Math.floor((30 * (jd - 1948439.5) + 10646) / 10631);
  const m = Math.min(12, Math.ceil((jd - (29 + toJd(y, 1, 1))) / 29.5) + 1);
  return { y, m, d: jd - toJd(y, m, 1) + 1 };
}
function holidays(day, lang) {
  const H = T.regional.holiday[lang] || T.regional.holiday.en, k = [], md = `${day.m}-${day.d}`;
  const fixed = { "1-1": "new_year", "1-26": "republic", "4-14": "ambedkar", "5-1": "may_day", "8-15": "independence", "10-2": "gandhi", "12-25": "christmas" };
  if (fixed[md]) k.push([fixed[md], H[fixed[md]]]);
  const e = easter(day.y), es = Date.UTC(e.y, e.m - 1, e.d), cur = Date.UTC(day.y, day.m - 1, day.d);
  if (cur === es - 2 * DAY_MS) k.push(["good_friday", H.good_friday]);
  if (cur === es) k.push(["easter", H.easter]);
  // In India the new crescent is usually seen a day after the tabular date, so shift by one day.
  const h = hijri(addDays(day.y, day.m, day.d, -1)), hk = { "10-1": "ramzan", "12-10": "bakrid", "1-10": "muharram", "3-12": "milad" }[`${h.m}-${h.d}`];
  if (hk) k.push([hk, H[hk] + H.approx]);
  return k;   // [key, name] pairs
}

function yearLabel(p, lang, region, lunar) {
  const R = T.regional, y = p.date.y, gm = p.date.m, sm = p.tamil_month;
  if (sm === undefined) return "";
  const fillY = (name) => R.label[lang].year.replace("{name}", name);
  if (region === "tamil") {
    const gy = gm < 4 || (gm === 4 && sm >= 9) ? y - 1 : y;
    return fillY(R.year_name[lang][mod(gy - 1987, 60)]);
  }
  if (region === "kerala") return fillY(String(gm >= 8 && sm >= 4 ? y - 824 : y - 825));
  const gy = gm <= 4 && lunar.masa >= 8 ? y - 1 : y;
  if (region === "purnimanta") return fillY(String(gy + 57));
  return fillY(R.year_name[lang][mod(gy - 1987, 60)]);
}

// Gowri panchangam, nalla neram and horai for one day (only for the single-day view).
const EXTRA_TX = {
  ta: { chog: { udveg: "உத்வேகம்", char: "சரம்", labh: "லாபம்", amrit: "அமிர்தம்", kaal: "காலம்", shubh: "சுபம்", rog: "ரோகம்" },
        guru_pushya: "குரு புஷ்ய யோகம்", ravi_pushya: "ரவி புஷ்ய யோகம்", amrita_siddhi: "அமிர்த சித்த யோகம்", uttarayana: "உத்தராயணம்", dakshinayana: "தட்சிணாயனம்",
        label: { chog: "சௌகடியா", special: "சிறப்பு நேரங்கள்", brahma: "பிரம்ம முகூர்த்தம்", abhijit: "அபிஜித் முகூர்த்தம்", moonrise: "சந்திர உதயம்", moonset: "சந்திர அஸ்தமனம்",
          ayana: "அயனம்", panchak: "பஞ்சகம் (புதிய வேலை தவிர்க்கவும்)", yogas: "சிறப்பு யோகம்", ghati: "நாழிகை (சூரிய உதயம் முதல்)" } },
  en: { chog: { udveg: "Udveg", char: "Char", labh: "Labh", amrit: "Amrit", kaal: "Kaal", shubh: "Shubh", rog: "Rog" },
        guru_pushya: "Guru Pushya yoga", ravi_pushya: "Ravi Pushya yoga", amrita_siddhi: "Amrita Siddhi yoga", uttarayana: "Uttarayana", dakshinayana: "Dakshinayana",
        label: { chog: "Choghadiya", special: "Special times", brahma: "Brahma muhurta", abhijit: "Abhijit muhurta", moonrise: "Moonrise", moonset: "Moonset",
          ayana: "Ayana", panchak: "Panchak (avoid new work)", yogas: "Special yoga", ghati: "Ghati since sunrise" } },
  te: { chog: { udveg: "ఉద్వేగ", char: "చర", labh: "లాభ", amrit: "అమృత", kaal: "కాల", shubh: "శుభ", rog: "రోగ" },
        guru_pushya: "గురు పుష్య యోగం", ravi_pushya: "రవి పుష్య యోగం", amrita_siddhi: "అమృత సిద్ధి యోగం", uttarayana: "ఉత్తరాయణం", dakshinayana: "దక్షిణాయనం",
        label: { chog: "చౌఘడియా", special: "ప్రత్యేక సమయాలు", brahma: "బ్రహ్మ ముహూర్తం", abhijit: "అభిజిత్ ముహూర్తం", moonrise: "చంద్రోదయం", moonset: "చంద్రాస్తమయం",
          ayana: "అయనం", panchak: "పంచకం (కొత్త పనులు వద్దు)", yogas: "ప్రత్యేక యోగం", ghati: "ఘడియలు (సూర్యోదయం నుండి)" } },
  kn: { chog: { udveg: "ಉದ್ವೇಗ", char: "ಚರ", labh: "ಲಾಭ", amrit: "ಅಮೃತ", kaal: "ಕಾಲ", shubh: "ಶುಭ", rog: "ರೋಗ" },
        guru_pushya: "ಗುರು ಪುಷ್ಯ ಯೋಗ", ravi_pushya: "ರವಿ ಪುಷ್ಯ ಯೋಗ", amrita_siddhi: "ಅಮೃತ ಸಿದ್ಧಿ ಯೋಗ", uttarayana: "ಉತ್ತರಾಯಣ", dakshinayana: "ದಕ್ಷಿಣಾಯನ",
        label: { chog: "ಚೌಘಡಿಯಾ", special: "ವಿಶೇಷ ಸಮಯಗಳು", brahma: "ಬ್ರಹ್ಮ ಮುಹೂರ್ತ", abhijit: "ಅಭಿಜಿತ್ ಮುಹೂರ್ತ", moonrise: "ಚಂದ್ರೋದಯ", moonset: "ಚಂದ್ರಾಸ್ತ",
          ayana: "ಅಯನ", panchak: "ಪಂಚಕ (ಹೊಸ ಕೆಲಸ ಬೇಡ)", yogas: "ವಿಶೇಷ ಯೋಗ", ghati: "ಘಳಿಗೆ (ಸೂರ್ಯೋದಯದಿಂದ)" } },
  ml: { chog: { udveg: "ഉദ്വേഗം", char: "ചരം", labh: "ലാഭം", amrit: "അമൃതം", kaal: "കാലം", shubh: "ശുഭം", rog: "രോഗം" },
        guru_pushya: "ഗുരു പുഷ്യ യോഗം", ravi_pushya: "രവി പുഷ്യ യോഗം", amrita_siddhi: "അമൃത സിദ്ധി യോഗം", uttarayana: "ഉത്തരായണം", dakshinayana: "ദക്ഷിണായനം",
        label: { chog: "ചൗഘഡിയ", special: "പ്രത്യേക സമയങ്ങൾ", brahma: "ബ്രഹ്മ മുഹൂർത്തം", abhijit: "അഭിജിത് മുഹൂർത്തം", moonrise: "ചന്ദ്രോദയം", moonset: "ചന്ദ്രാസ്തമയം",
          ayana: "അയനം", panchak: "പഞ്ചകം (പുതിയ ജോലി ഒഴിവാക്കുക)", yogas: "പ്രത്യേക യോഗം", ghati: "നാഴിക (സൂര്യോദയം മുതൽ)" } },
  hi: { chog: { udveg: "उद्वेग", char: "चर", labh: "लाभ", amrit: "अमृत", kaal: "काल", shubh: "शुभ", rog: "रोग" },
        guru_pushya: "गुरु पुष्य योग", ravi_pushya: "रवि पुष्य योग", amrita_siddhi: "अमृत सिद्धि योग", uttarayana: "उत्तरायण", dakshinayana: "दक्षिणायन",
        label: { chog: "चौघड़िया", special: "विशेष समय", brahma: "ब्रह्म मुहूर्त", abhijit: "अभिजित मुहूर्त", moonrise: "चंद्रोदय", moonset: "चंद्रास्त",
          ayana: "अयन", panchak: "पंचक (नया काम टालें)", yogas: "विशेष योग", ghati: "घटी (सूर्योदय से)" } },
};
function dayExtras(p, lang, tz) {
  const R = T.regional, L = R.label[lang], wd = p.weekday;
  const { sunrise_jd: sr, sunset_jd: ss, next_sunrise_jd: nsr } = p;
  const parts = (a, b, n) => Array.from({ length: n }, (_, i) => [a + (b - a) * i / n, a + (b - a) * (i + 1) / n]);
  const fmt = (jd) => hm(msFromJd(jd), tz);
  const gw = (names, spans) => names.map((g, i) => ({ name: R.gowri_name[lang][g], start: fmt(spans[i][0]), end: fmt(spans[i][1]),
                                                       good: R.gowri_good.includes(g), s: spans[i][0], e: spans[i][1] }));
  const day = gw(R.gowri_day[wd], parts(sr, ss, 8)), night = gw(R.gowri_night[wd], parts(ss, nsr, 8));
  // Nalla neram: good Gowri periods, with Rahu kalam and Yamagandam cut out.
  const jd = (ms) => jdFromMs(ms);
  const bad = [p.rahu_kalam, p.yamagandam].map((w) => [jd(w.start), jd(w.end)]);
  let good = [...day, ...night].filter((g) => g.good).map((g) => [g.s, g.e]);
  for (const [bs, be] of bad) good = good.flatMap(([a, b]) => (be <= a || bs >= b ? [[a, b]] : [[a, Math.min(b, bs)], [Math.max(a, be), b]]).filter(([x, y]) => y - x > 1 / 1440));
  good.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const g of good) { const l = merged[merged.length - 1]; if (l && g[0] - l[1] < 1 / 1440) l[1] = g[1]; else merged.push([...g]); }
  const order = R.horai_order, first = order.indexOf(R.weekday_lord[wd]);
  const hspans = [...parts(sr, ss, 12), ...parts(ss, nsr, 12)];
  const horai = hspans.map(([a, b], i) => { const lord = order[(first + i) % 7];
    return { name: N("PLANET", lang)[lord], start: fmt(a), end: fmt(b), good: R.horai_good.includes(lord),
             use: R.horai_use[lang][lord], night: i >= 12, from_ms: msFromJd(a), to_ms: msFromJd(b) }; });
  const clean = (arr) => arr.map(({ s, e, ...r }) => r);
  // Choghadiya (North and West India): 8 day and 8 night parts, starting from the weekday's lord.
  const X2 = EXTRA_TX[lang] || EXTRA_TX.en;
  const CD = ["udveg", "char", "labh", "amrit", "kaal", "shubh", "rog"], CN = ["shubh", "amrit", "char", "rog", "kaal", "labh", "udveg"];
  // wd counts from Monday (0) to Sunday (6), as in the Gowri tables.
  const dStart = ["amrit", "rog", "labh", "shubh", "char", "kaal", "udveg"][wd], nStart = ["char", "kaal", "udveg", "amrit", "rog", "labh", "shubh"][wd];
  const chog = (seq, st, spans) => spans.map(([a, b], i) => { const k = seq[(seq.indexOf(st) + i) % 7];
    return { name: X2.chog[k], start: fmt(a), end: fmt(b), good: ["amrit", "shubh", "labh"].includes(k), mid: k === "char", from_ms: msFromJd(a), to_ms: msFromJd(b) }; });
  const choghadiya = { day: chog(CD, dStart, parts(sr, ss, 8)), night: chog(CN, nStart, parts(ss, nsr, 8)) };
  // Moonrise and moonset within this day (from about midnight before sunrise).
  const moonEv = (flag) => { const r = swe.rise_trans(sr - 0.25, swe.SE_MOON, "", swe.SEFLG_MOSEPH, flag, [p.lon, p.lat, 0], 0, 0);
    return r && r[0] < sr + 0.75 ? fmt(r[0]) : "—"; };
  const mu = (ss - sr) / 15;
  const moonNow = moonLon(sr), nkNow = Math.floor(moonNow / NAK_SPAN);
  const yogas = [];
  if (nkNow === 7 && wd === 3) yogas.push(X2.guru_pushya);
  if (nkNow === 7 && wd === 6) yogas.push(X2.ravi_pushya);
  if ([4, 0, 16, 7, 26, 3, 12][wd] === nkNow) yogas.push(X2.amrita_siddhi);
  const sunSid = sidereal(sr, "sun")[0];
  const special = {
    brahma: `${fmt(sr - 96 / 1440)} – ${fmt(sr - 48 / 1440)}`,
    abhijit: wd === 2 ? "—" : `${fmt(sr + 7 * mu)} – ${fmt(sr + 8 * mu)}`,
    moonrise: moonEv(swe.SE_CALC_RISE), moonset: moonEv(swe.SE_CALC_SET),
    ayana: sunSid >= 270 || sunSid < 90 ? X2.uttarayana : X2.dakshinayana,
    panchak: moonNow >= 300, yogas, sunrise_ms: msFromJd(sr), next_sunrise_ms: msFromJd(nsr),
  };
  return { labels: { gowri: L.gowri, day: L.day, night: L.night, nalla: L.nalla, horai: L.horai, good: L.good, ...X2.label },
           gowri: { day: clean(day), night: clean(night) },
           nalla_neram: merged.map(([a, b]) => `${fmt(a)} – ${fmt(b)}`), horai, choghadiya, special };
}

// Sign changes of the slow planets around a date (Thirukanitham, Lahiri).
export function transits(q) {
  const lang = langOrDefault(q.lang || "ta"), tz = q.tz || "Asia/Kolkata";
  const base = q.date ? parseDate(q.date) : tzParts(Date.now(), tz);
  const jd0 = jdFromMs(Date.UTC(base.y, base.m - 1, base.d));
  const signOf = (pl, jd) => Math.floor(sidereal(jd, pl)[0] / 30);
  const out = [];
  for (const pl of ["jupiter", "saturn", "rahu"]) {
    let prev = signOf(pl, jd0 - 400);
    for (let jd = jd0 - 399; jd <= jd0 + 1100; jd += 1) {
      const s = signOf(pl, jd);
      if (s === prev) continue;
      let lo = jd - 1, hi = jd;
      for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (signOf(pl, mid) === prev) lo = mid; else hi = mid; }
      out.push({ key: pl, planet: N("PLANET", lang)[pl] + (pl === "rahu" ? " · " + N("PLANET", lang).ketu : ""),
                 date: localDate(msFromJd(hi), tz), when: dayHm(msFromJd(hi), tz),
                 from: N("RASI", lang)[prev] + (pl === "rahu" ? " · " + N("RASI", lang)[(prev + 6) % 12] : ""),
                 to: N("RASI", lang)[s] + (pl === "rahu" ? " · " + N("RASI", lang)[(s + 6) % 12] : ""),
                 retro: sidereal(hi, pl)[1] < 0 && pl !== "rahu", past: hi < jd0 });
      prev = s;
    }
  }
  out.sort((a, b) => a.date.localeCompare(b.date));
  return { title: T.regional.label[lang].transit, items: out };
}

function panchangJson(p, lang, tz) {
  const t = p.tithi, rng = (w) => `${hm(w.start, tz)} – ${hm(w.end, tz)}`;
  const out = {
    date: isoDate(p.date), weekday: N("WEEKDAY", lang)[p.weekday],
    sunrise: hm(p.sunrise, tz), sunset: hm(p.sunset, tz),
    paksha: N("PAKSHA", lang)[t < 15 ? 0 : 1],
    tithi: tithiName(t, lang), tithi_end: dayHm(p.tithi_end, tz),
    nakshatra: N("NAKSHATRA", lang)[p.nakshatra], nakshatra_end: dayHm(p.nakshatra_end, tz),
    yoga: N("YOGA", lang)[p.yoga], karana: karanaName(p.karana, lang),
    rahu_kalam: rng(p.rahu_kalam), yamagandam: rng(p.yamagandam), kuligai: rng(p.kuligai),
  };
  const region = REGION[lang] || "tamil";
  const lunar = region === "amanta" || region === "purnimanta" || region === "kerala" ? lunarMonth(p.sunrise_jd) : null;
  const fk = festivalsFor(p, region, lunar);
  out.festivals = fk.map((k) => (T.regional.festival[lang] || {})[k] ?? (T.regional.festival_extra[lang] || {})[k] ?? T.festival[lang][k]);
  out.year = yearLabel(p, lang, region, lunar);
  const hol = holidays(p.date, lang);
  out.festivals.push(...hol.map((h) => h[1]));
  out.fkeys = [...fk, ...hol.map((h) => h[0])];   // keys for the calendar symbols
  if (p.tamil_month !== undefined) {
    if (region === "tamil") {
      out.tamil_month = N("TAMIL_MONTH", lang)[p.tamil_month];
      out.tamil_day = p.tamil_day;
    } else if (region === "kerala") {
      out.tamil_month = N("RASI", lang)[p.tamil_month];
      out.tamil_day = p.tamil_day;
    } else {
      const krishna = t >= 15;
      const masa = region === "purnimanta" && krishna ? (lunar.masa + 1) % 12 : lunar.masa;
      out.tamil_month = (lunar.adhika ? T.regional.adhika[lang] : "") + T.regional.lunar_month[lang][masa];
      out.tamil_day = `${T.regional.paksha_short[lang][krishna ? 1 : 0]} ${(t % 15) + 1}`;
    }
  }
  return out;
}
const num = (v, d) => (v === null || v === undefined || v === "" ? d : +v);

export function panchangDay(q, nowMs = Date.now()) {
  const lang = langOrDefault(q.lang || "ta"), tz = q.tz || "Asia/Kolkata";
  checkTz(tz);
  const day = q.date ? parseDate(q.date) : tzParts(nowMs, tz);
  const dd = { y: day.y, m: day.m, d: day.d }, lat = num(q.lat, 13.0827), lon = num(q.lon, 80.2707);
  const p = daily(dd, tz, lat, lon, solarFrac(lang));
  attachPrev(p, dd, tz, lat, lon);
  return { ...panchangJson(p, lang, tz), ...dayExtras(p, lang, tz) };
}

export function panchangMonth(q) {
  const lang = langOrDefault(q.lang || "ta"), tz = q.tz || "Asia/Kolkata";
  checkTz(tz);
  const year = +q.year, month = +q.month, lat = num(q.lat, 13.0827), lon = num(q.lon, 80.2707);
  if (!(month >= 1 && month <= 12 && year >= 1900 && year <= 2100)) throw new ApiError(400, "Out of range");
  const first = { y: year, m: month, d: 1 };
  const frac = solarFrac(lang);
  let [tm, td] = solarMonthDay(first, tz, lat, lon, frac);
  const nDays = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const days = [];
  let prevDay = null;
  for (let i = 0; i < nDays; i++) {
    const d = addDays(year, month, 1, i);
    const p = daily(d, tz, lat, lon, false);
    if (i === 0) attachPrev(p, d, tz, lat, lon); else p.prev = prevDay;
    prevDay = p;
    if (i > 0) {
      const sign = signAt(d, tz, lat, lon, frac);
      if (sign !== tm) { tm = sign; td = 1; } else td += 1;
    }
    p.tamil_month = tm; p.tamil_day = td;
    const pj = panchangJson(p, lang, tz);
    Object.defineProperty(pj, "_raw", { value: { tithi: p.tithi, nakshatra: p.nakshatra, tamil_month: tm }, enumerable: false });
    days.push(pj);
  }
  return { year, month, first_weekday: pyWeekday(year, month, 1), days };
}

// ---------- porutham.py ----------
function porMatch(gs, gr, bs, br) {
  const P = T.porutham;
  const inSet = (arr, x) => arr.includes(x);
  const pairIn = (pairs, a, b) => pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const gana = (n) => (inSet(P.deva, n) ? "deva" : inSet(P.manushya, n) ? "manushya" : "rakshasa");
  const n = mod(bs - gs, 27) + 1, r = mod(br - gr, 12) + 1, s = {};
  s.dina = [0, 2, 4, 6, 8].includes(n % 9) ? 2 : 0;
  const g = gana(gs), b = gana(bs);
  s.gana = g === b ? 2 : (new Set([g, b]).has("deva") && new Set([g, b]).has("manushya")) ? 1 : 0;
  s.mahendra = [4, 7, 10, 13, 16, 19, 22, 25].includes(n) ? 2 : 0;
  s.stree_deergham = n >= 13 ? 2 : n >= 7 ? 1 : 0;
  const yg = P.yoni[gs], yb = P.yoni[bs];
  s.yoni = pairIn(P.yoni_enemy, yg, yb) && yg !== yb ? 0 : (yg === yb ? 2 : 1);
  s.rasi = [1, 7, 9, 10, 11].includes(r) ? 2 : [2, 6, 8, 12].includes(r) ? 0 : 1;
  const lg = P.rasi_lord[gr], lb = P.rasi_lord[br];
  s.rasi_adhipathi = lg === lb ? 2 : (P.enemies[lg].includes(lb) || P.enemies[lb].includes(lg)) ? 0 : 2;
  s.vasya = P.vasya[gr].includes(br) || P.vasya[br].includes(gr) ? 2 : 0;
  s.rajju = P.rajju[gs] === P.rajju[bs] ? 0 : 2;
  s.vedhai = pairIn(P.vedhai, gs, bs) && gs !== bs ? 0 : 2;
  const matched = P.order.filter((k) => s[k] > 0).length;
  const criticalOk = P.critical.every((k) => s[k] > 0);
  const verdict = !criticalOk ? "critical_fail" : matched >= 7 ? "good" : matched >= 5 ? "average" : "weak";
  return { scores: s, matched, verdict };
}
function starRasi(p) {
  if (!p || !p.name) throw new ApiError(422, "Name is required");
  const has = (v) => v !== null && v !== undefined && v !== "";
  if (has(p.nakshatra) && has(p.rasi)) {
    const n = +p.nakshatra, r = +p.rasi;
    if (!(n >= 0 && n <= 26 && r >= 0 && r <= 11)) throw new ApiError(422, "Invalid nakshatra or rasi");
    if (r !== Math.trunc(n * 4 / 9) && r !== Math.trunc((n * 4 + 3) / 9))
      throw new ApiError(400, `${p.name}: this rasi does not contain this nakshatra`);
    return [n, r];
  }
  if (![p.date, p.time, p.lat, p.lon].every(has)) throw new ApiError(400, `${p.name}: give birth details or nakshatra and rasi`);
  const tz = p.tz || "Asia/Kolkata";
  checkTz(tz);
  const c = computeChart(parseWall(p.date, p.time), tz, +p.lat, +p.lon);
  return [c.nakshatra, c.moonRasi];
}
// Ashtakoota (36 guna) matching used in North India, with the standard tables (astrologer to confirm).
const AK_NAMES = {
  ta: ["வர்ணம்", "வசியம்", "தாரை", "யோனி", "கிரக மைத்ரம்", "கணம்", "பகூட் (ராசி)", "நாடி"], en: ["Varna", "Vashya", "Tara", "Yoni", "Graha Maitri", "Gana", "Bhakoot", "Nadi"],
  te: ["వర్ణం", "వశ్యం", "తార", "యోని", "గ్రహ మైత్రి", "గణం", "భకూట్", "నాడి"], kn: ["ವರ್ಣ", "ವಶ್ಯ", "ತಾರಾ", "ಯೋನಿ", "ಗ್ರಹ ಮೈತ್ರಿ", "ಗಣ", "ಭಕೂಟ", "ನಾಡಿ"],
  ml: ["വർണ്ണം", "വശ്യം", "താര", "യോനി", "ഗ്രഹമൈത്രി", "ഗണം", "ഭകൂടം", "നാഡി"], hi: ["वर्ण", "वश्य", "तारा", "योनि", "ग्रह मैत्री", "गण", "भकूट", "नाड़ी"] };
const AK_TITLE = { ta: "அஷ்டகூட பொருத்தம் (36 குணம்)", en: "Ashtakoota matching (36 gunas)", te: "అష్టకూట మేళనం (36 గుణాలు)", kn: "ಅಷ್ಟಕೂಟ ಹೊಂದಾಣಿಕೆ (36 ಗುಣ)",
  ml: "അഷ്ടകൂട പൊരുത്തം (36 ഗുണം)", hi: "अष्टकूट मिलान (36 गुण)" };
const AK_VERDICT = { ta: ["குறைவு (18-க்குக் கீழ்)", "ஏற்கத்தக்கது", "நல்லது", "மிக நல்லது"], en: ["Low (below 18)", "Acceptable", "Good", "Very good"],
  te: ["తక్కువ (18 కంటే తక్కువ)", "ఆమోదయోగ్యం", "మంచిది", "చాలా మంచిది"], kn: ["ಕಡಿಮೆ (18 ಕ್ಕಿಂತ ಕಡಿಮೆ)", "ಸ್ವೀಕಾರಾರ್ಹ", "ಒಳ್ಳೆಯದು", "ಬಹಳ ಒಳ್ಳೆಯದು"],
  ml: ["കുറവ് (18-ൽ താഴെ)", "സ്വീകാര്യം", "നല്ലത്", "വളരെ നല്ലത്"], hi: ["कम (18 से कम)", "स्वीकार्य", "अच्छा", "बहुत अच्छा"] };
function ashtakoota(gs, gr, bs, br, lang) {
  const varna = [3, 2, 1, 4, 3, 2, 1, 4, 3, 2, 1, 4];
  const vashyaOf = [[4, 7], [3, 6], [5], [7, 8], [6], [11, 2], [9, 5], [3], [11], [0, 10], [0], [9]];
  const tara = (a, b) => [3, 5, 7].includes(((b - a + 27) % 27 + 1) % 9) ? 0 : 1.5;
  const yoniOf = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
  const enemyY = [[0, 8], [1, 13], [2, 11], [3, 12], [4, 10], [5, 6], [7, 9]];
  const lord = ["mars", "venus", "mercury", "moon", "sun", "mercury", "venus", "mars", "jupiter", "saturn", "saturn", "jupiter"];
  const REL = { sun: { f: ["moon", "mars", "jupiter"], e: ["venus", "saturn"] }, moon: { f: ["sun", "mercury"], e: [] },
    mars: { f: ["sun", "moon", "jupiter"], e: ["mercury"] }, mercury: { f: ["sun", "venus"], e: ["moon"] },
    jupiter: { f: ["sun", "moon", "mars"], e: ["mercury", "venus"] }, venus: { f: ["mercury", "saturn"], e: ["sun", "moon"] },
    saturn: { f: ["mercury", "venus"], e: ["sun", "moon", "mars"] } };
  const rel = (a, b) => (a === b ? "f" : REL[a].f.includes(b) ? "f" : REL[a].e.includes(b) ? "e" : "n");
  const gana = (n) => ([0, 4, 6, 7, 12, 14, 16, 21, 26].includes(n) ? 0 : [1, 3, 5, 10, 11, 19, 20, 24, 25].includes(n) ? 1 : 2);
  const nadi = (n) => [0, 1, 2, 2, 1, 0][n % 6];
  const v = varna[br] >= varna[gr] ? 1 : 0;
  const vb = vashyaOf[gr].includes(br), vg = vashyaOf[br].includes(gr);
  const vs = gr === br || (vb && vg) ? 2 : vb || vg ? 1 : 0;
  const ts = tara(gs, bs) + tara(bs, gs);
  const yg = yoniOf[gs], yb = yoniOf[bs];
  const ys = yg === yb ? 4 : enemyY.some(([a, b]) => (a === yg && b === yb) || (a === yb && b === yg)) ? 0 : 2;
  const r1 = rel(lord[gr], lord[br]), r2 = rel(lord[br], lord[gr]), pair = [r1, r2].sort().join("");
  const gm = lord[gr] === lord[br] ? 5 : { ff: 5, fn: 4, nn: 3, ef: 1, en: 0.5, ee: 0 }[pair];
  const GT = [[6, 5, 1], [6, 6, 0], [1, 0, 6]];   // [girl gana][boy gana]: deva, manushya, rakshasa
  const gs6 = GT[gana(gs)][gana(bs)];
  const d = (br - gr + 12) % 12 + 1;
  const bk = [2, 12, 5, 9, 6, 8].includes(d) ? 0 : 7;
  const nd = nadi(gs) === nadi(bs) ? 0 : 8;
  const scores = [v, vs, ts, ys, gm, gs6, bk, nd], max = [1, 2, 3, 4, 5, 6, 7, 8];
  const total = scores.reduce((a, b) => a + b, 0);
  const names = AK_NAMES[lang] || AK_NAMES.en;
  return { title: AK_TITLE[lang] || AK_TITLE.en, items: names.map((n, i) => ({ name: n, score: scores[i], max: max[i] })), total, out_of: 36,
           verdict: (AK_VERDICT[lang] || AK_VERDICT.en)[total < 18 ? 0 : total < 25 ? 1 : total < 32 ? 2 : 3], ok: total >= 18 };
}
export function porutham(inp) {
  const lang = langOrDefault(inp.lang || "ta"), P = T.porutham;
  const [gs, gr] = starRasi(inp.girl);
  const [bs, br] = starRasi(inp.boy);
  const m = porMatch(gs, gr, bs, br);
  const NK = N("NAKSHATRA", lang), RS = N("RASI", lang);
  return {
    girl: { name: inp.girl.name, nakshatra: NK[gs], rasi: RS[gr] },
    boy: { name: inp.boy.name, nakshatra: NK[bs], rasi: RS[br] },
    items: P.order.map((k) => ({ key: k, name: P.names[lang][k], score: m.scores[k],
                                 result: P.result[lang][String(m.scores[k])], critical: P.critical.includes(k) })),
    matched: m.matched, total: 10, verdict: P.verdict[lang][m.verdict], verdict_key: m.verdict,
    ashtakoota: ashtakoota(gs, gr, bs, br, lang),
    disclaimer: T.disclaimer[lang],
  };
}

// ---------- numerology.py ----------
export function numerology(q) {
  const lang = langOrDefault(q.lang || "ta"), U = T.numerology;
  if (!q.name || String(q.name).length > 100) throw new ApiError(422, "Invalid name");
  const birth = parseDate(q.birth);
  const clean = String(q.name).toUpperCase().replace(/[^A-Z]/g, "");
  if (!clean) throw new ApiError(400, "Name must contain English letters");
  const reduce = (n) => { while (n > 9) n = [...String(n)].reduce((a, c) => a + +c, 0); return n; };
  const lettersFor = (n) => Object.keys(U.chaldean).filter((k) => U.chaldean[k] === n).sort();
  const breakdown = [...clean].map((c) => ({ letter: c, value: U.chaldean[c] }));
  const compound = breakdown.reduce((a, d) => a + d.value, 0);
  const nameNo = reduce(compound), birthNo = reduce(birth.d);
  const destinyNo = reduce([...`${pad(birth.d)}${pad(birth.m)}${pad(birth.y, 4)}`].reduce((a, c) => a + +c, 0));
  const fr = U.friendly[String(birthNo)], fd = U.friendly[String(destinyNo)];
  const fit = fr.includes(nameNo) && fd.includes(nameNo) ? "good" : fr.includes(nameNo) || fd.includes(nameNo) ? "average" : "change";
  const both = fr.filter((x) => fd.includes(x)).sort((a, b) => a - b);
  const planets = { name: U.planet_of[String(nameNo)], birth: U.planet_of[String(birthNo)], destiny: U.planet_of[String(destinyNo)] };
  const lucky = {};
  for (const n of both) { const l = lettersFor(n); if (l.length) lucky[n] = l; }
  const PL = N("PLANET", lang);
  return {
    name_letters: clean, breakdown, compound, name_number: nameNo, birth_number: birthNo, destiny_number: destinyNo,
    planets, fit, suggested_name_numbers: both, lucky_letters: lucky,
    planet_names: { name: PL[planets.name], birth: PL[planets.birth], destiny: PL[planets.destiny] },
    fit_text: U.fit[lang][fit],
  };
}

// ---------- yearly tithi (thevasam / sraddham) ----------
// The tithi of a past day (at the given time, else at sunrise) and its Tamil solar month; then the day in each coming
// year when that tithi holds at aparahna (afternoon) in that month. If it holds on two days of the month, the later
// one is taken; if it never holds at aparahna, the day on which the tithi runs is taken.
export function tithiYear(q) {
  const lang = langOrDefault(q.lang || "ta"), tz = q.tz || "Asia/Kolkata";
  checkTz(tz);
  const lat = num(q.lat, 13.0827), lon = num(q.lon, 80.2707);
  let day = parseDate(q.date);
  let [sr] = sunTimes(day, tz, lat, lon), jd = sr;
  const tm = /^(\d{1,2}):(\d{2})$/.exec(q.time || "");
  if (tm) {
    jd = jdFromMs(wallToUtc(day.y, day.m, day.d, +tm[1], +tm[2], 0, tz));
    if (jd < sr) day = addDays(day.y, day.m, day.d, -1);   // before sunrise belongs to the previous Hindu day
  }
  const T0 = Math.floor(elong(jd) / 12), M = signAt(day, tz, lat, lon, 1);
  const from = q.from ? parseDate(q.from) : tzParts(Date.now(), tz);
  const runs = [];
  let run = null;
  for (let i = 0; i < 800 && runs.length < (+q.count || 2); i++) {
    const d = addDays(from.y, from.m, from.d, i);
    const [a, b, c] = sunTimes(d, tz, lat, lon);
    const sign = Math.floor(sidereal(b, "sun")[0] / 30);
    if (sign !== M) { if (run) { runs.push(run.pick || run.any); run = null; } continue; }
    run ||= { pick: null, any: null };
    const iso = isoDate(d);
    if (Math.floor(elong(a + 0.7 * (b - a)) / 12) === T0) run.pick = iso;
    const t1 = Math.floor(elong(a) / 12), t2 = Math.floor(elong(c) / 12);
    if (!run.any && (t1 === T0 || t2 === T0 || mod(T0 - t1, 30) < mod(t2 - t1, 30))) run.any = iso;
  }
  return { tithi_index: T0, tithi: tithiName(T0, lang), paksha: N("PAKSHA", lang)[T0 < 15 ? 0 : 1], month_index: M,
    month: N("TAMIL_MONTH", lang)[M], next: runs.filter(Boolean) };
}

// ---------- lists and places ----------
export function lists(q) {
  const lang = langOrDefault(q.lang || "ta");
  return { nakshatra: N("NAKSHATRA", lang), rasi: N("RASI", lang) };
}
export function places(q) {
  const s = String(q.q || "").trim().toLowerCase();
  const limit = Math.min(50, Math.max(1, num(q.limit, 10)));
  const out = [];
  for (const p of T.places) {
    if (!s || p.name_en.toLowerCase().startsWith(s) || p.name_ta.startsWith(s) || p.name_en.toLowerCase().includes(s)) out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}

// ---------- palan.py: rasi palan (gochara), muhurtham days, baby names ----------
const houseOf = (planetSign, rasi) => mod(planetSign - rasi, 12) + 1;
function gochara(lang, planet, sign, rasi) {
  const P = T.palan, n = houseOf(sign, rasi);
  return { n, sign: N("RASI", lang)[sign], rating: P.rating[planet][n - 1], text: P.text[lang][planet][n - 1] };
}
export function rasiPalan(q, nowMs = Date.now()) {
  const lang = langOrDefault(q.lang || "ta"), tz = q.tz || "Asia/Kolkata", L = T.palan.label[lang];
  const rasi = +q.rasi;
  if (!(rasi >= 0 && rasi <= 11)) throw new ApiError(422, "Choose a rasi");
  checkTz(tz);
  const lat = num(q.lat, 13.0827), lon = num(q.lon, 80.2707);
  const base = q.date ? parseDate(q.date) : tzParts(nowMs, tz);
  const RS = N("RASI", lang), PL = N("PLANET", lang), R = T.palan.label[lang].rating;
  const moonSign = (day) => Math.floor(sidereal(sunTimes(day, tz, lat, lon)[0], "moon")[0] / 30);
  const today = gochara(lang, "moon", moonSign(base), rasi);
  const week = [];
  for (let i = 0; i < 7; i++) {
    const d = addDays(base.y, base.m, base.d, i), g = gochara(lang, "moon", moonSign(d), rasi);
    week.push({ date: isoDate(d), weekday: N("WEEKDAY", lang)[pyWeekday(d.y, d.m, d.d)], house: g.n, sign: g.sign,
                rating: g.rating, rating_text: R[g.rating], chandrashtamam: g.n === 8 });
  }
  const jd = jdFromMs(Date.UTC(base.y, base.m - 1, base.d, 6));
  const tr = transits({ lang, tz, date: isoDate(base) }).items;
  const slow = ["jupiter", "saturn", "rahu"].map((pl) => {
    const sign = Math.floor(sidereal(jd, pl)[0] / 30), g = gochara(lang, pl, sign, rasi);
    const nx = tr.find((x) => x.key === pl && !x.past);
    let next = null;
    if (nx) {
      const ns = RS.indexOf(nx.to.split(" · ")[0]), gn = gochara(lang, pl, ns, rasi);
      next = { date: nx.date, text: fill(L.next, { date: nx.date, sign: gn.sign, n: gn.n }), palan: gn.text, rating: gn.rating, rating_text: R[gn.rating] };
    }
    return { key: pl, planet: PL[pl] + (pl === "rahu" ? " · " + PL.ketu : ""), house: g.n,
             where: fill(L.planet_in, { planet: PL[pl], n: g.n, sign: g.sign }), text: g.text, rating: g.rating, rating_text: R[g.rating], next };
  });
  return {
    rasi: RS[rasi], labels: { today: L.today, week: L.week, year: L.year, chandrashtamam: L.chandrashtamam, sample: L.sample },
    today: { where: fill(L.moon_in, { n: today.n, sign: today.sign }), text: today.text, rating: today.rating,
             rating_text: R[today.rating], chandrashtamam: today.n === 8 },
    week, year: slow, disclaimer: T.disclaimer[lang],
  };
}
export function muhurtham(q) {
  const lang = langOrDefault(q.lang || "ta"), tz = q.tz || "Asia/Kolkata", M = T.palan.muhurtham;
  const m = panchangMonth({ ...q, lang: "ta" });           // rules use the Tamil solar month
  const loc = lang === "ta" ? m : panchangMonth(q);
  const days = [];
  m.days.forEach((d, i) => {
    const day = parseDate(d.date), wd = pyWeekday(day.y, day.m, day.d);
    const raw = d._raw;
    if (!M.weekdays.includes(wd) || !M.tithi.includes(raw.tithi) || !M.nakshatra.includes(raw.nakshatra)) return;
    if (M.skip_tamil_month.includes(raw.tamil_month)) return;
    if (d.festivals.includes(T.regional.festival_extra.ta.kari_naal)) return;
    const l = loc.days[i];
    days.push({ date: d.date, weekday: l.weekday, tithi: l.tithi, nakshatra: l.nakshatra, paksha: l.paksha,
                month_day: `${l.tamil_month} ${l.tamil_day}`, rahu_kalam: l.rahu_kalam, yamagandam: l.yamagandam });
  });
  return { title: T.palan.label[lang].muhurtham, note: T.palan.label[lang].muhurtham_note, days };
}
export function babyNames(q) {
  const lang = langOrDefault(q.lang || "ta"), n = +q.nakshatra, L = T.palan.label[lang];
  if (!(n >= 0 && n <= 26)) throw new ApiError(422, "Choose a nakshatra");
  const syl = T.palan.syllables[n];
  const starts = (name, s) => name.toLowerCase().replace(/\s/g, "").startsWith(s.toLowerCase());
  const pick = (g) => T.palan.names.filter(([en, , gg]) => gg === g && syl.some((s) => starts(en, s)))
    .map(([en, ta]) => ({ en, ta }));
  return { nakshatra: N("NAKSHATRA", lang)[n], syllables: syl.map((s, i) => ({ padam: i + 1, sound: s })),
           labels: { syllables: L.syllables, boy: L.boy, girl: L.girl }, boy: pick("b"), girl: pick("g") };
}
export const palanLabels = (q) => T.palan.label[langOrDefault(q.lang || "ta")];
