// Compare web/engine.js with the Python API (run the API on :8000 first).
// node --experimental-default-type=module tests/parity.mjs
import fs from "fs";
const E = await import("../web/engine.js");
await E.init(JSON.parse(fs.readFileSync(new URL("../web/data/tables.json", import.meta.url))));
const API = "http://localhost:8000";
let fails = 0, checks = 0;
function diff(a, b, path = "") {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-9 ? [] : [`${path}: ${a} != ${b}`];
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return a === b ? [] : [`${path}: ${JSON.stringify(a)} != ${JSON.stringify(b)}`];
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].flatMap((k) => diff(a[k], b[k], `${path}.${k}`));
}
async function cmp(label, py, js) {
  checks++;
  const d = diff(py, js);
  if (d.length) { fails++; console.log("FAIL", label, d.slice(0, 5)); }
}
const post = (p, body) => fetch(API + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then((r) => r.json());
const get = (p) => fetch(API + p).then((r) => r.json());
const births = [
  { name: "TAMILARASAN", date: "1986-10-15", time: "5:30", lat: 11.6643, lon: 78.146, tz: "Asia/Kolkata", place: "Salem" },
  { name: "A", date: "1990-08-15", time: "06:30", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata", place: "Chennai" },
  { name: "B", date: "1943-02-01", time: "23:59", lat: 9.9252, lon: 78.1198, tz: "Asia/Kolkata", place: "Madurai" },
  { name: "C", date: "2001-12-31", time: "0:05", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata", place: "Bengaluru" },
  { name: "D", date: "1975-06-21", time: "14:10", lat: 51.5, lon: -0.12, tz: "Europe/London", place: "London" },
  { name: "E", date: "2024-02-29", time: "12:00", lat: 1.35, lon: 103.82, tz: "Asia/Singapore", place: "Singapore" },
];
const browserOnly = ({ extras, varga_predictions, ...c }) => c;  // parts the Python API does not have
const langs = ["ta", "en", "te", "kn", "ml", "hi"];
for (const b of births) for (const lang of langs) {
  const py = await post("/api/chart", { ...b, lang });
  await cmp(`chart ${b.name} ${lang}`, py, browserOnly(E.buildChart({ ...b, lang })));
}
for (const lang of ["ta", "en"]) {  // other languages use regional calendars (browser only)
  for (const [d, lat, lon] of [["2026-12-06", 13.0827, 80.2707], ["2026-04-14", 11.6643, 78.146], ["2025-01-14", 9.9252, 78.1198], ["2024-08-02", 10.79, 78.7]]) {
    const q = `date=${d}&lat=${lat}&lon=${lon}&tz=Asia/Kolkata&lang=${lang}`;
    await cmp(`panchang ${d} ${lang}`, await get(`/api/panchang?${q}`), E.panchangDay({ date: d, lat, lon, tz: "Asia/Kolkata", lang }));
  }
  await cmp(`panchang today ${lang}`, await get(`/api/panchang?lang=${lang}`), E.panchangDay({ lang }));
}
for (const [y, m, lang] of [[2026, 12, "ta"], [2027, 1, "en"], [2026, 4, "ta"], [2025, 7, "en"]]) {
  await cmp(`month ${y}-${m} ${lang}`, await get(`/api/month?year=${y}&month=${m}&lang=${lang}`), E.panchangMonth({ year: y, month: m, lang }));
}
for (let g = 0; g < 27; g += 2) for (let b = 0; b < 27; b += 3) {
  const gr = Math.trunc(g * 4 / 9), br = Math.trunc((b * 4 + 3) / 9);
  const body = { girl: { name: "G", nakshatra: g, rasi: gr }, boy: { name: "B", nakshatra: b, rasi: br }, lang: langs[(g + b) % 6] };
  await cmp(`porutham ${g}/${b}`, await post("/api/porutham", body), E.porutham(body));
}
const pb = { girl: { name: "G", ...births[0] }, boy: { name: "B", ...births[1] }, lang: "ta" };
await cmp("porutham by birth", await post("/api/porutham", pb), E.porutham(pb));
for (const [name, birth, lang] of [["Tamilarasan", "1986-10-15", "ta"], ["Priya K", "2000-02-29", "en"], ["Raj", "1999-09-09", "hi"]]) {
  await cmp(`numerology ${name}`, await get(`/api/numerology?name=${encodeURIComponent(name)}&birth=${birth}&lang=${lang}`), E.numerology({ name, birth, lang }));
}
for (const lang of langs) await cmp(`lists ${lang}`, await get(`/api/lists?lang=${lang}`), E.lists({ lang }));
for (const q of ["", "sa", "சே", "chen"]) await cmp(`places ${q}`, await get(`/api/places?q=${encodeURIComponent(q)}`), E.places({ q }));
await cmp("places all", await get(`/api/places?q=&limit=50`), E.places({ q: "", limit: 50 }));
console.log(`${checks - fails}/${checks} match`);
process.exit(fails ? 1 : 0);
