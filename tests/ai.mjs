// The TRIVISTA AI worker, with a stand-in for the Cloudflare model. node --experimental-default-type=module tests/ai.mjs
import assert from "assert";
const { default: W } = await import(new URL("../worker/trivista-ai.js", import.meta.url));
const site = "https://triumphgcsp.github.io";
const call = async (body, { origin = site, run, ok = true } = {}) => {
  let sent = null;
  const env = { AI: { run: async (m, o) => { sent = o; return run ? run() : { choices: [{ message: { content: " hi " } }] }; } }, LIMITER: { limit: async () => ({ success: ok }) } };
  const r = await W.fetch(new Request("https://x.workers.dev", { method: "POST", headers: { Origin: origin }, body: JSON.stringify(body) }), env);
  return { status: r.status, cors: r.headers.get("Access-Control-Allow-Origin"), ...(await r.json()), sent };
};
const good = { lang: "ta", chart: "Lagnam: X", reading: "D10 reading", messages: [{ role: "assistant", content: "old" }, { role: "user", content: "career?" }] };
let r = await call(good);
assert.equal(r.reply, "hi"); assert.equal(r.cors, site);
assert.match(r.sent.messages[0].content, /reply in Tamil[\s\S]*Lagnam: X[\s\S]*D10 reading/);
assert.deepEqual(r.sent.messages.slice(1), [{ role: "user", content: "career?" }]);
assert.equal((await call(good, { origin: "https://evil.example" })).status, 403);
assert.equal((await call({ ...good, messages: [] })).status, 400);
r = await call(good, { ok: false }); assert.deepEqual([r.status, r.error, r.sent], [429, "slow down", null]);
r = await call(good, { run: () => { throw new Error("4006: you have used up your daily free allocation of 10,000 neurons"); } });
assert.deepEqual([r.status, r.error], [429, "limit"]);
r = await call(good, { run: () => { throw new Error("3040: capacity temporarily exceeded"); } }); assert.equal(r.error, "failed");
r = await call(good, { run: () => ({ response: "" }) }); assert.equal(r.status, 502);
console.log("ai: all checks passed");
