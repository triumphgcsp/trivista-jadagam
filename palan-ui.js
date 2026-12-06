// Rasi palan, muhurtham days and baby names tab. Uses app.js globals (lang, $, esc, T, cityParams).
(() => {
  const TAB = { ta: "ராசி பலன்", en: "Rasi Palan", te: "రాశి ఫలాలు", kn: "ರಾಶಿ ಭವಿಷ್ಯ", ml: "രാശിഫലം", hi: "राशिफल" };
  for (const l of Object.keys(T)) T[l].tab_palan = TAB[l] || TAB.en;
  const get = (path) => fetch(path).then((r) => (r.ok ? r.json() : Promise.reject(r)));
  const cls = (r) => (r === 2 ? "ok" : r === 1 ? "mid" : "bad");
  const city = () => (typeof cityParams === "function" ? cityParams() : "");
  let L = null, muCursor = new Date(), rendered = null;

  async function render() {
    L = await get(`/api/palan_labels?lang=${lang}`);
    const lists = await get(`/api/lists?lang=${lang}`);
    $("#pl-choose").textContent = L.choose;
    $("#bn-choose").textContent = L.star;
    $("#bn-title").textContent = L.names;
    const sel = $("#pl-rasi"), saved = localStorage.getItem("rasi") ?? "";
    sel.innerHTML = `<option value="">—</option>` + lists.rasi.map((r, i) => `<option value="${i}">${esc(r)}</option>`).join("");
    sel.value = saved;
    const st = $("#bn-star"), savedStar = localStorage.getItem("star") ?? "";
    st.innerHTML = `<option value="">—</option>` + lists.nakshatra.map((r, i) => `<option value="${i}">${esc(r)}</option>`).join("");
    st.value = savedStar;
    await Promise.all([loadPalan(), loadMuhurtham(), loadNames()]);
    rendered = lang;
  }

  async function loadPalan() {
    const v = $("#pl-rasi").value, box = $("#pl-result");
    if (v === "") { box.innerHTML = ""; return; }
    box.innerHTML = `<p class="muted">…</p>`;
    const d = await get(`/api/palan?rasi=${v}&lang=${lang}&${city()}`);
    const lb = d.labels;
    box.innerHTML = `
      <h3>${esc(lb.today)} · ${esc(d.rasi)} <span class="pill ${cls(d.today.rating)}">${esc(d.today.rating_text)}</span></h3>
      ${d.today.chandrashtamam ? `<p class="warnbox">⚠ ${esc(lb.chandrashtamam)}</p>` : ""}
      <p class="muted">${esc(d.today.where)}</p><p>${esc(d.today.text)}</p>
      <h3>${esc(lb.week)}</h3>
      <div class="week">${d.week.map((w) => `<div class="wd ${cls(w.rating)}"><b>${esc(w.weekday)}</b><span>${esc(w.date.slice(5))}</span>
        <span class="pill ${cls(w.rating)}">${esc(w.rating_text)}</span>${w.chandrashtamam ? `<small class="warn">${esc(lb.chandrashtamam)}</small>` : ""}</div>`).join("")}</div>
      <h3>${esc(lb.year)}</h3>
      ${d.year.map((y) => `<div class="gochara ${cls(y.rating)}"><div class="gh"><b>${esc(y.where)}</b><span class="pill ${cls(y.rating)}">${esc(y.rating_text)}</span></div>
        <p>${esc(y.text)}</p>${y.next ? `<p class="next">→ ${esc(y.next.text)}: <span class="pill ${cls(y.next.rating)}">${esc(y.next.rating_text)}</span> ${esc(y.next.palan)}</p>` : ""}</div>`).join("")}
      <p class="dosham-note">⚠ ${esc(lb.sample)} ${esc(d.disclaimer)}</p>`;
  }

  async function loadMuhurtham() {
    const y = muCursor.getFullYear(), m = muCursor.getMonth() + 1;
    const d = await get(`/api/muhurtham?year=${y}&month=${m}&lang=${lang}&${city()}`);
    $("#mu-title").textContent = `${d.title} · ${t("months")[m - 1]} ${y}`;
    $("#mu-list").innerHTML = (d.days.length ? `<div class="table-wrap"><table class="mu">${d.days.map((x) =>
      `<tr><td><b>${esc(x.date.slice(8))}</b> ${esc(x.weekday)}<br><small class="muted">${esc(x.month_day)}</small></td>
       <td>${esc(x.paksha)} · ${esc(x.tithi)}<br>${esc(x.nakshatra)}</td><td><small>${t("rahu")}: ${esc(x.rahu_kalam)}</small></td></tr>`).join("")}</table></div>`
      : `<p class="muted">—</p>`) + `<p class="muted small">${esc(d.note)}</p>`;
  }

  async function loadNames() {
    const v = $("#bn-star").value, box = $("#bn-result");
    if (v === "") { box.innerHTML = ""; return; }
    const d = await get(`/api/names?nakshatra=${v}&lang=${lang}`);
    const list = (arr) => arr.length ? arr.map((n) => `<span class="nm">${esc(n.en)}<small>${esc(n.ta)}</small></span>`).join("") : "<span class='muted'>—</span>";
    box.innerHTML = `<p><b>${esc(d.labels.syllables)}:</b> ${d.syllables.map((s) => `${s.padam}: <b>${esc(s.sound)}</b>`).join(" · ")}</p>
      <h4>${esc(d.labels.boy)}</h4><div class="names">${list(d.boy)}</div>
      <h4>${esc(d.labels.girl)}</h4><div class="names">${list(d.girl)}</div>`;
  }

  $("#pl-rasi").addEventListener("change", () => { localStorage.setItem("rasi", $("#pl-rasi").value); loadPalan(); });
  $("#bn-star").addEventListener("change", () => { localStorage.setItem("star", $("#bn-star").value); loadNames(); });
  $("#mu-prev").addEventListener("click", () => { muCursor.setMonth(muCursor.getMonth() - 1); loadMuhurtham(); });
  $("#mu-next").addEventListener("click", () => { muCursor.setMonth(muCursor.getMonth() + 1); loadMuhurtham(); });
  document.querySelector('button[data-tab="palan"]').addEventListener("click", () => { if (rendered !== lang) render(); });
  new MutationObserver(() => { if ($("#palan").classList.contains("on")) render(); else rendered = null; })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.querySelector('button[data-tab="palan"]').textContent = T[lang].tab_palan;
})();
