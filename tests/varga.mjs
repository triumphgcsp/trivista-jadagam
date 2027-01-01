// Divisional-chart predictions and the question box (no server needed).
// node --experimental-default-type=module tests/varga.mjs
import assert from "assert";
import fs from "fs";
import vm from "vm";
const web = new URL("../web/", import.meta.url);
const E = await import(new URL("engine.js", web));
await E.init(JSON.parse(fs.readFileSync(new URL("data/tables.json", web))));
const T = await import(new URL("varga-text.js", web));
const now = Date.UTC(2027, 0, 1, 6), langs = ["ta", "en", "te", "kn", "ml", "hi"];
const birth = { name: "T", date: "1990-08-15", time: "06:30", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata" };
const make = (o = {}) => E.buildChart({ ...birth, lang: "en", ...o }, now);

// Every text exists in all six languages.
const walk = (o, path) => {
  if (Array.isArray(o)) { if (!/keys|karaka$|ages/.test(path) || path === "VT.karaka") assert(o.length === 6 && o.every(Boolean), path); }
  else if (o && typeof o === "object") for (const k in o) walk(o[k], `${path}.${k}`);
};
walk(T.VT, "VT"); walk(T.VP, "VP"); walk(T.PARTNER, "PARTNER"); walk(T.FIELD, "FIELD");

const c = make(), V = c.varga_predictions, get = (n, x = V) => x.charts.find((v) => v.n === n);
assert.deepEqual(V.charts.map((v) => v.n), [9, 10, 3, 4, 7, 12, 20, 24]);
assert.deepEqual(get(9).chart, c.navamsa_chart);
// Worked by hand: lagna Simha 5°22' -> D10 2nd part from Simha = Kanni; Venus Kataka 7°38' (even) -> 3rd part from the 9th sign = Rishabha.
assert(get(10).chart[5].includes("Asc") && get(10).chart[1].includes("Ve"));
// D4: Mars Mesha 27°23' -> 4th part -> 10th sign = Makara (exalted).
assert(get(4).chart[9].includes("Ma"));
// D10, Jupiter dasa / Mars bhukti: 2 x (5th +1, exalted +2) + (8th -1) = 5, favourable.
const jm = get(10).periods.find((p) => p.dasa === "Jupiter" && p.lord === "Mars");
assert.equal(jm.score, 5); assert.equal(jm.kind, "g");
for (const v of V.charts) for (const p of v.periods) assert.equal(p.kind, p.score >= 3 ? "g" : p.score <= -2 ? "c" : "m");
// Age limits: no marriage or children periods for a small child, no children periods for an elder.
const child = make({ date: "2020-05-05" }).varga_predictions, elder = make({ date: "1950-05-05" }).varga_predictions;
assert(get(9, child).periods.every((p) => +/\d+/.exec(p.age)[0] >= 20) && get(7, elder).none);

// Question box: every language's ready-made questions find their topic; odd ones are declined.
const ctx = vm.createContext({ lang: "en", lastChart: c });
vm.runInContext(fs.readFileSync(new URL("ask-ui.js", web), "utf8") + ";globalThis.ask=askAnswer;globalThis.topics=askTopics;", ctx);
const app = fs.readFileSync(new URL("app.js", web), "utf8");
const sets = [...app.matchAll(/^\s+q: (\[.*?\])/gm)].map((m) => JSON.parse(m[1]));
assert.equal(sets.length, 6);
sets.forEach((qs, i) => { ctx.lang = langs[i]; ctx.lastChart = make({ lang: langs[i] });
  assert.deepEqual(qs.map((q) => ctx.topics(q)[0]), ["10", "9", "now", "remedy"], langs[i]);
  for (const q of qs) assert(ctx.ask(q).length > 20 && !/undefined|null/.test(ctx.ask(q))); });
ctx.lang = "en"; ctx.lastChart = c;
const topic = (q) => ctx.topics(q)[0];
assert.equal(topic("will I be a good person?"), undefined);
assert.equal(topic("when will I have a son"), "7");
assert.equal(topic("when will I die"), "life");
assert.match(ctx.ask("who wins the match"), /does not answer/);
assert.match(ctx.ask("2090"), /outside/);
ctx.ask("career"); let seen = 0, r;
while (!/covers all/.test(r = ctx.ask("continue"))) { seen += r.split("\n").length - 1; assert(seen < 100); }
assert.equal(seen, get(10).periods.length);
console.log("varga: all checks passed");
