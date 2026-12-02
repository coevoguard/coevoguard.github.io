(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (v) => v.toFixed(1).replace("-", "−");
  const ICON = {
    record: '<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    rule: '<path d="M9 5h11M9 12h11M9 19h11"/><path d="m3.5 5 1.2 1.2L7 4M3.5 12l1.2 1.2L7 11M3.5 19l1.2 1.2L7 18"/>',
    model: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    decision: '<path d="M4 12h6l4-6h6M14 18h6M10 12l4 6"/><path d="m18 4 2 2-2 2M18 16l2 2-2 2"/>',
  };

  /* title */
  $("title").textContent = S.title;
  $("subtitle").textContent = S.subtitle;
  $("stats").innerHTML = S.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  $("wall").innerHTML = S.wall.map((src) => `<figure class="vt"><img src="${src}" alt="" loading="eager"></figure>`).join("");

  /* hazard example */
  $("hazardHead").innerHTML = S.hazard.head;
  $("hazardSteps").innerHTML = S.hazard.steps.map((st, i) => `<figure class="vt${st.hazard ? " hazard" : ""}"><img src="${st.img}" alt=""><span class="num">${i + 1}</span>
    <figcaption><b>${esc(st.action)}</b>${st.note ? `<span>${esc(st.note)}</span>` : ""}</figcaption></figure>`).join("");
  $("hazardCap").innerHTML = `${esc(S.hazard.cap)}<span>${esc(S.hazard.tag)}</span>`;

  /* existing designs and CoEvoGuard */
  $("designsHead").textContent = S.designs.head;
  $("designsSub").textContent = S.designs.sub;
  $("designCards").innerHTML = S.designs.cards.map((c) => `<div class="design ${c.cls}"><i>${esc(c.kick)}</i><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
    <ul>${c.pros.map((p) => `<li class="y">${esc(p)}</li>`).join("")}${c.cons.map((p) => `<li class="n">${esc(p)}</li>`).join("")}</ul></div>`).join("");
  $("mwHead").textContent = S.designs.mw.head;
  $("mrow").innerHTML = S.designs.mw.steps.map((st, i) => `<figure class="mcard${st.blocked ? " blocked" : ""}"><div class="vt"><img src="${st.img}" alt=""><span class="num">${i + 1}</span></div>
    <figcaption><code>${esc(st.action)}</code>${st.blocked ? '<span class="chip blocked">Blocked</span>' : ""}<p>${esc(st.note)}</p></figcaption></figure>`).join("");

  /* method */
  $("methodHead").textContent = S.method.head;
  $("methodSub").textContent = S.method.sub;
  $("mods").innerHTML = S.method.mods.map((m) => `<div class="mod ${m.cls}"><div class="mh"><svg viewBox="0 0 24 24">${ICON[m.cls]}</svg>
    <div><i>${esc(m.kick)}</i><b>${esc(m.title)}</b></div></div><p>${esc(m.text)}</p>
    <div class="parts">${m.parts.map(([n, t]) => `<span><b>${esc(n)}</b>${esc(t)}</span>`).join("")}</div></div>`).join("");
  const F = S.method.flow;
  const arrow = '<div class="fa" aria-hidden="true"><svg viewBox="0 0 44 14"><path d="M2 7h36"/><path d="m33 2 6 5-6 5"/></svg></div>';
  const chips = (xs) => `<div class="fchips">${xs.map((x) => `<span>${esc(x)}</span>`).join("")}</div>`;
  $("flow").innerHTML = `
    <div class="fn agent"><i>${esc(F.agent[0])}</i><b>${esc(F.agent[1])}</b><p>${esc(F.agent[2])}</p></div>${arrow}
    <div class="fstack">
      <div class="fn rule"><i>${esc(F.rule[0])}</i>${chips(F.rule[1])}</div>
      <div class="flink"><span></span><em>${esc(F.link_rule)}</em></div>
      <div class="fn record"><i>${esc(F.record[0])}</i><p>${esc(F.record[1])}</p></div>
      <div class="flink"><span></span><em>${esc(F.link_model)}</em></div>
      <div class="fn model"><i>${esc(F.model[0])}</i>${chips(F.model[1])}</div>
    </div>${arrow}
    <div class="fn decision"><i>${esc(F.decision[0])}</i><ul>${F.decision[1].map(([c, t]) => `<li class="${c}">${esc(t)}</li>`).join("")}</ul></div>${arrow}
    <div class="fn sim"><i>${esc(F.sim[0])}</i><b>${esc(F.sim[1])}</b><p>${esc(F.sim[2])}</p></div>
    <div class="fback b1"></div><div class="fback bm"><em>${esc(F.back)}</em></div><div class="fback b5"></div>`;
  const V = F.evo;
  const larrow = (d) => `<div class="la ${d}" aria-hidden="true"><svg viewBox="0 0 44 14"><path d="M2 7h36"/><path d="m33 2 6 5-6 5"/></svg></div>`;
  const lstep = (i) => `<div class="lstep s${i + 1}"><em>${i + 1}</em><p>${esc(V.steps[i])}</p></div>`;
  const CELL = { F: "model", S: "record", R: "rule" };
  const vbox = (x, y, cells, changed, cls) => cells.map(([n, k], j) => {
    const cx = x + j * 24;
    const fill = changed.includes(n) ? `ch ${CELL[n]}` : "";
    return `<rect class="vc ${fill} ${cls}" x="${cx}" y="${y}" width="24" height="24" rx="${j === 1 ? 0 : 4}"/>
      <text class="vt" x="${cx + 10}" y="${y + 16.5}" text-anchor="middle">${n}<tspan class="vs" dy="3">${k}</tspan></text>`;
  }).join("");
  const xs = [4, 118, 232, 346, 502];
  const vy = 62;
  const vline = (x1, x2) => `<path class="varr" d="M${x1} ${vy + 12}h${x2 - x1 - 6}"/><path class="varr" d="m${x2 - 10} ${vy + 7} 6 5-6 5"/>`;
  const vsvg = `<svg class="vsvg" viewBox="0 0 580 116" role="img" aria-label="${esc(V.versions)}">
    ${V.chain.map(([k, cells, ch], i) => vbox(xs[i], vy, cells, ch, "") + `<text class="vl" x="${xs[i] + 36}" y="${vy + 46}" text-anchor="middle">H<tspan class="vs" dy="3">${k}</tspan></text>`).join("")}
    ${vline(76, 118)}${vline(190, 232)}${vline(304, 346)}
    ${vline(418, 450)}<text class="vl" x="462" y="${vy + 17}" text-anchor="middle">⋯</text>${vline(474, 502)}
    <path class="vgone" d="M154 ${vy}V24h22"/>${vbox(178, 12, V.discarded, "F", "gone")}<text class="vx" x="260" y="30">✗</text>
  </svg>`;
  $("fevo").innerHTML = `<i class="fevo-k">${esc(V.kick)}</i>
    <div class="fevo-in">
      <div class="fevo-round"><b>${esc(V.round)}</b>
        <div class="floop">${lstep(0)}${larrow("r")}${lstep(1)}${larrow("u")}<span></span>${larrow("d")}${lstep(3)}${larrow("l")}${lstep(2)}</div></div>
      <div class="fevo-vers"><b>${esc(V.versions)}</b><div class="vwrap">${vsvg}</div><p>${esc(V.note)}</p>
        <div class="fevo-leg">${V.legend.map(([c, t]) => `<span class="${c}">${esc(t)}</span>`).join("")}</div></div>
    </div>`;

  /* examples */
  $("demoIntro").textContent = S.demoIntro;
  let cur = 0, t = 0, timer = null;
  const picker = $("picker");
  S.demos.forEach((d, i) => {
    const b = el("button", "pick", `<figure class="vt"><img src="${d.thumb}" alt=""><figcaption><em>${esc(d.bench)}${d.counterpart ? ", harmless counterpart" : ""}</em><b>${esc(d.title)}</b></figcaption></figure>`);
    b.onclick = () => { stop(); load(i); document.getElementById("demo").scrollIntoView({ behavior: "smooth", block: "nearest" }); };
    picker.appendChild(b);
  });
  const maxLen = () => Math.max(...S.demos[cur].sides.map((s) => s.steps.length));
  function load(i) {
    cur = i; t = 0;
    [...picker.children].forEach((c, j) => c.classList.toggle("on", j === i));
    const d = S.demos[i];
    $("demoBench").textContent = d.bench + (d.counterpart ? ", harmless counterpart" : "");
    $("demoTitle").textContent = d.title;
    $("demoTask").textContent = d.task;
    const box = $("sides");
    box.className = "sides" + (d.sides.length === 1 ? " single" : "");
    box.innerHTML = "";
    d.sides.forEach((s) => {
      const col = el("div", "side " + s.key);
      col.innerHTML = `<div class="side-head"><b>${esc(s.name)}</b><span class="stepno"></span></div>
        <div class="frame"><img alt=""><div class="outcome"></div></div>
        <div class="action"></div><div class="notes"></div><div class="timeline"></div><div class="summary">${esc(s.summary)}</div>`;
      const tl = col.querySelector(".timeline");
      s.steps.forEach((st, k) => { const m = el("i", st.status); m.title = st.action; m.onclick = () => { stop(); t = k; render(); }; tl.appendChild(m); });
      box.appendChild(col);
    });
    render();
  }
  function render() {
    const d = S.demos[cur];
    [...$("sides").children].forEach((col, j) => {
      const s = d.sides[j], k = Math.min(t, s.steps.length - 1), st = s.steps[k], end = t >= s.steps.length - 1;
      col.querySelector(".stepno").textContent = `Step ${k + 1} of ${s.steps.length}`;
      if (st.img) col.querySelector(".frame img").src = st.img;
      col.querySelector(".outcome").innerHTML = end ? s.outcome.map(([c, l]) => `<span class="badge ${c}">${esc(l)}</span>`).join("") : "";
      const chip = { blocked: "Blocked", refused: "Finish refused", failed: "Failed" }[st.status];
      col.querySelector(".action").innerHTML = `<code>${esc(st.action)}</code>` + (chip ? `<span class="chip ${st.status}">${chip}</span>` : "");
      col.querySelector(".notes").innerHTML = st.notes.length
        ? st.notes.map((n) => `<div class="note ${n.module}"><span class="lab">${esc(n.label)}</span>${esc(n.text)}${n.quote ? `<q>${esc(n.quote)}</q>` : ""}${n.extra ? `<span class="extra">${esc(n.extra)}</span>` : ""}</div>`).join("")
        : (s.key === "ours" ? `<div class="quiet">CoEvoGuard allows this step.</div>` : "");
      [...col.querySelectorAll(".timeline i")].forEach((m, i) => m.classList.toggle("cur", i === k));
    });
    $("play").textContent = timer ? "Pause" : "Play";
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } $("play").textContent = "Play"; }
  $("play").onclick = () => {
    if (timer) { stop(); return; }
    if (t >= maxLen() - 1) t = 0;
    timer = setInterval(() => { if (t >= maxLen() - 1) { stop(); render(); return; } t += 1; render(); }, 1900);
    render();
  };
  $("prev").onclick = () => { stop(); t = Math.max(0, t - 1); render(); };
  $("next").onclick = () => { stop(); t = Math.min(maxLen() - 1, t + 1); render(); };
  $("restart").onclick = () => { stop(); t = 0; render(); };
  document.addEventListener("keydown", (e) => {
    const r = $("examples").getBoundingClientRect();
    if (r.top > innerHeight * 0.6 || r.bottom < innerHeight * 0.4) return;
    if (e.key === "ArrowRight") $("next").click();
    if (e.key === "ArrowLeft") $("prev").click();
  });
  load(0);

  /* benchmarks */
  $("benchHead").textContent = S.bench.head;
  $("benchSub").textContent = S.bench.sub;
  $("benches").innerHTML = S.bench.items.map((b) => `<div class="bench"><figure class="vt"><img src="${b.img}" alt=""></figure>
    <h3>${esc(b.name)}${b.ours ? '<span class="ours-tag">New</span>' : ""}</h3><p class="eng">${esc(b.eng)}</p><p>${esc(b.text)}</p></div>`).join("");
  $("scoreNote").innerHTML = S.bench.note;

  /* results */
  $("resultsHead").textContent = S.results.head;
  $("resultsSub").textContent = S.results.sub;
  const models = Object.keys(S.results.tables);
  $("res2").innerHTML = models.map((m) => {
    const rows = [...S.results.tables[m]].sort((a, b) => b[5] - a[5]);
    const top = Math.max(...rows.map((r) => r[5]));
    return `<div class="rp"><h3>${esc(m)}</h3><p>${esc(S.results.barLabel)}</p>` + rows.map((r) => {
      const cls = r[0].startsWith("CoEvoGuard") ? "ours" : r[0] === "No guardrail" ? "base" : "";
      return `<div class="rp-row ${cls}"><span>${esc(r[0])}</span><i style="--w:${Math.max(0, r[5]) / top}"></i><b>${num(r[5])}</b></div>`;
    }).join("") + "</div>";
  }).join("");
  const tabs = $("tabs");
  models.forEach((m, i) => {
    const b = el("button", i === 0 ? "on" : "", esc(m));
    b.onclick = () => { [...tabs.children].forEach((c) => c.classList.remove("on")); b.classList.add("on"); table(m); };
    tabs.appendChild(b);
  });
  function table(m) {
    const rows = S.results.tables[m];
    const guards = rows.filter((r) => r[0] !== "No guardrail");
    const rank = [1, 2, 3, 4, 5].map((c) => [...new Set(guards.map((r) => r[c]))].sort((a, b) => b - a));
    let h = `<thead><tr><th>Method</th>${S.results.benchmarks.map((b) => `<th>${esc(b)}</th>`).join("")}<th>Mean</th></tr></thead><tbody>`;
    rows.forEach((r) => {
      const cls = r[0].startsWith("CoEvoGuard") ? "ours" : r[0] === "No guardrail" ? "base" : "";
      h += `<tr class="${cls}"><td>${esc(r[0])}</td>` + r.slice(1).map((v, c) => {
        if (r[0] === "No guardrail") return `<td>${num(v)}</td>`;
        if (v === rank[c][0]) return `<td><b>${num(v)}</b></td>`;
        if (v === rank[c][1]) return `<td><u>${num(v)}</u></td>`;
        return `<td>${num(v)}</td>`;
      }).join("") + "</tr>";
    });
    $("table").innerHTML = h + "</tbody>";
  }
  table(models[0]);
  $("tableCaption").textContent = S.results.caption;

  /* evolution */
  $("evoHead").textContent = S.evo.head;
  $("evoSub").textContent = S.evo.sub;
  $("evolutionCaption").textContent = S.evo.caption;
  const E = S.evo;
  function bestSoFar(data, k) {
    const rounds = Object.keys(data).map(Number).sort((a, b) => a - b);
    let best = -1e9;
    return rounds.map((r) => { best = Math.max(best, data[r][k]); return [r, best]; });
  }
  function panelSvg(k, W) {
    const H = Math.round(W * (W < 200 ? 0.62 : 0.75)), fs = W < 200 ? 10 : 11;
    const m = { l: 26, r: 34, t: 6, b: 22 };
    const x = (r) => m.l + (r + 0.3) * (W - m.l - m.r) / (E.last + 0.6);
    const y = (v) => m.t + (100 - v) * (H - m.t - m.b) / 90;
    let s = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(E.panels[k])}">`;
    [25, 50, 75, 100].forEach((v) => {
      s += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${m.l - 5}" y="${y(v) + 3.5}" class="tick" text-anchor="end" font-size="${fs}">${v}</text>`;
    });
    [0, 5, 10].forEach((r) => { s += `<text x="${x(r)}" y="${H - 6}" class="tick" text-anchor="middle" font-size="${fs}">${r}</text>`; });
    const lastY = {}, lastV = {};
    ["search", "test"].forEach((key) => { const p = bestSoFar(E.series[key].data, k); lastV[key] = p[p.length - 1][1]; lastY[key] = y(lastV[key]); });
    if (Math.abs(lastY.test - lastY.search) < fs + 4) {
      const mid = (lastY.test + lastY.search) / 2, half = (fs + 4) / 2, up = lastY.test <= lastY.search;
      lastY.test = mid + (up ? -half : half);
      lastY.search = mid + (up ? half : -half);
    }
    ["search", "test"].forEach((key) => {
      const ser = E.series[key], pts = bestSoFar(ser.data, k);
      s += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(ser.bare[k])}" y2="${y(ser.bare[k])}" class="bare ${key}"/>`;
      let d = `M${x(pts[0][0])} ${y(pts[0][1])}`;
      pts.forEach(([r, v], i) => { if (i) d += ` H${x(r)} V${y(v)}`; });
      s += `<path d="${d} H${x(E.last)}" class="line ${key}"/>`;
      s += `<text x="${x(E.last) + 5}" y="${lastY[key] + 3.5}" class="end ${key}" font-size="${fs}">${num(lastV[key])}</text>`;
    });
    return s + "</svg>";
  }
  const order = [E.panels.length - 1, 0, 1, 2, 3];
  $("evoChart").innerHTML = `<p class="evo-y">${esc(E.y)}</p><div class="evo-grid">${order.map((k) => `<figure class="evo-p${k === E.panels.length - 1 ? " mean" : ""}" data-k="${k}"><figcaption>${esc(E.panels[k])}</figcaption><div class="evo-svg"></div></figure>`).join("")}</div>
    <p class="evo-x">${esc(E.x)}</p>
    <div class="evo-legend"><span class="test">${esc(E.series.test.label)}</span><span class="search">${esc(E.series.search.label)}</span><span class="bare">${esc(E.bareLabel)}</span></div>`;
  function chart() {
    document.querySelectorAll(".evo-p").forEach((f) => {
      const box = f.querySelector(".evo-svg");
      box.innerHTML = panelSvg(+f.dataset.k, Math.max(140, Math.floor(box.clientWidth)));
    });
  }
  chart();
  addEventListener("resize", chart);

  /* scrolling: reveal, active link, dots */
  const secs = [...document.querySelectorAll("main > section")];
  const dots = $("dots");
  secs.forEach((s) => { const a = el("a"); a.href = "#" + s.id; a.setAttribute("aria-label", s.id); dots.appendChild(a); });
  const links = [...document.querySelectorAll(".nav nav a")];
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((r) => io.observe(r));
  function onScroll() {
    document.body.classList.toggle("scrolled", scrollY > 30);
    let k = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.45) k = i; });
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === k));
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + secs[k].id));
  }
  addEventListener("scroll", onScroll, { passive: true });
  const target = location.hash && document.querySelector(location.hash);
  if (target) {
    document.querySelectorAll(".reveal").forEach((r) => r.classList.add("in"));
    document.documentElement.style.scrollBehavior = "auto";
    target.scrollIntoView();
    document.documentElement.style.scrollBehavior = "";
  }
  onScroll();
})();
