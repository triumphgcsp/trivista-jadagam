// Serves the site's /api/* calls inside the browser, so the site runs as plain static files
// (GitHub Pages) with no server. app.js keeps calling fetch("/api/...") unchanged.
(() => {
  const realFetch = window.fetch.bind(window);
  const base = document.currentScript ? document.currentScript.src : location.href;
  let ready = null;
  const engine = () => (ready ??= import(new URL("engine.js" + new URL(base).search, base).href).then(async (E) => { await E.init(); return E; }));
  let pdfMod = null;
  const pdf = () => (pdfMod ??= import(new URL("pdf.js" + new URL(base).search, base).href));

  const json = (data, status = 200) => new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json" } });

  async function handle(path, q, body) {
    const E = await engine();
    switch (path) {
      case "config": return { source_url: E.SOURCE_URL };
      case "places": return E.places(q);
      case "lists": return E.lists(q);
      case "chart": return E.buildChart(body);
      case "porutham": return E.porutham(body);
      case "numerology": return E.numerology(q);
      case "panchang": return E.panchangDay(q);
      case "month": return E.panchangMonth(q);
      case "tithi_year": return E.tithiYear(q);
      case "transits": return E.transits(q);
      case "palan": return E.rasiPalan(q);
      case "muhurtham": return E.muhurtham(q);
      case "names": return E.babyNames(q);
      case "palan_labels": return E.palanLabels(q);
      case "chart/pdf": {
        const data = E.buildChart(body);
        const blob = await (await pdf()).makePdf(data, E.langOrDefault(body.lang || "ta"), E.tables());
        return new Response(blob, { status: 200, headers: { "Content-Type": "application/pdf" } });
      }
      default: return null;
    }
  }

  window.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === "string" ? input : input.url, location.href);
    const m = /\/api\/(.+)$/.exec(url.pathname);
    if (!m || url.origin !== location.origin) return realFetch(input, init);
    const q = Object.fromEntries(url.searchParams);
    let body = {};
    try { if (init.body) body = JSON.parse(init.body); } catch (e) { return json({ detail: "Bad request" }, 400); }
    try {
      const out = await handle(m[1], q, body);
      if (out === null) return json({ detail: "Not Found" }, 404);
      return out instanceof Response ? out : json(out);
    } catch (e) {
      console.error(e);
      return json({ detail: e.detail || "Server error" }, e.status || 500);
    }
  };
})();
