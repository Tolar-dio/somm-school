// ===== Seminars: one stated fact, argued properly. Content lives in assets/js/seminars/. =====
const SBY = Object.fromEntries(SEM.map(s => [s.id, s]));
const SEM_FOR = {}; SEM.forEach(s => s.les.forEach(id => (SEM_FOR[id] = SEM_FOR[id] || []).push(s.id)));
const SHELVES = [["Tasting", "What a palate can and cannot tell you."], ["The vineyard", "Claims about soil, crops, age and farming, set against field trials."], ["The cellar", "Yeast, corks, oxygen, and the line between character and fault."], ["Place and law", "Who draws the lines, and what a name is worth."], ["The market and the table", "Price, vintage, pairing and the guest in front of you."]];
const LEVELS = { settled: "Settled", likely: "Likely", contested: "Contested", open: "Open" };
const semMins = s => Math.max(5, Math.round((s.body.map(b => b[1]).join(" ") + s.verdict.map(v => v[1]).join(" ")).replace(/<[^>]+>/g, " ").split(/\s+/).length / 180) + 3);
const semState = id => (S.sem = S.sem || {})[id] || {};
// Judgment questions join the exam pool at the hardest grade, filed under the seminar's home lesson.
SEM.forEach(s => s.judge.forEach((q, i) => QS.push({ id: `sem-${s.id}-${i}`, lesson: s.les[0], unit: LBY[s.les[0]].unit, d: 3, q: q[0], a: q[1], dist: q[2], x: q[3] })));

function semRow(s) { const st = semState(s.id); return `<a class="lrow" href="#seminar-${s.id}"><span class="st ${st.done ? "done" : ""}">${st.done ? "✓" : ""}</span><span style="min-width:0"><b>${esc(s.q)}</b><span class="s">${esc(s.claim)}</span></span><span class="small muted mono">${st.paper != null ? st.paper + "%" : semMins(s) + " min"}</span></a>`; }
function viewSeminars() {
  const n = SEM.filter(s => semState(s.id).done).length;
  return `<div class="wrap"><div class="eyebrow">Seminars</div><h1>Argue <em>with it.</em></h1>
  <p class="lede">The lessons teach what is known. These ${SEM.length} seminars take one stated fact each and test it: where it came from, what the evidence says, and how sure you should be. Each ends with wines to compare and a case to argue on paper.</p>
  <div class="row" style="margin-bottom:12px"><span class="small muted">${n} of ${SEM.length} completed</span><button class="btn sm" data-act="exstart" data-arg="case:random">Write a random case · 25 min</button></div>
  ${SHELVES.map(([k, d]) => `<h2>${k}</h2><p class="muted small" style="margin:-8px 0 12px">${d}</p><div class="unitlist">${SEM.filter(s => s.unit === k).map(semRow).join("")}</div>`).join("")}</div>`;
}

let SQ = null;
function viewSeminar(id) {
  const s = SBY[id]; if (!s) return `<div class="wrap"><h1>Seminar not found</h1><a class="btn" href="#seminars">All seminars</a></div>`;
  if (!SQ || SQ.id !== id) SQ = { id, items: s.judge.map(q => ({ q, opts: shuffle([q[1], ...q[2]]), pick: null })) };
  const i = SEM.indexOf(s), next = SEM[(i + 1) % SEM.length], marks = s.sa.parts.reduce((n, p) => n + p[1].length, 0), st = semState(id);
  const paras = t => t.split(/\n\s*\n/).map(p => `<p>${p.trim()}</p>`).join("").replace(/<p><\/p>/g, "");
  return `<div class="wrap read sem"><div class="eyebrow"><a href="#seminars">Seminars</a> · ${esc(s.unit)} · about ${semMins(s)} min${st.done ? ' · <span style="color:var(--good)">completed</span>' : ""}</div>
  <h1>${esc(s.q)}</h1>
  <div class="claim"><span>The usual answer</span><p>${esc(s.claim)}</p></div>
  <div class="prose">${s.body.map(([h, t]) => `<h3>${esc(h)}</h3>${paras(t)}`).join("")}</div>
  <h2>How sure should you be?</h2><ul class="verdict">${s.verdict.map(([l, t]) => `<li><b class="lv ${l}">${LEVELS[l]}</b><span>${esc(t)}</span></li>`).join("")}</ul>
  <h2>Taste it yourself</h2><div class="card"><dl class="exp"><dt>Pour</dt><dd>${esc(s.taste.w)}</dd><dt>Do</dt><dd>${esc(s.taste.d)}</dd><dt>Look for</dt><dd>${esc(s.taste.l)}</dd></dl></div>
  <h2>Judgment</h2><p class="muted small">Every option is something a sensible person might say. Pick the one the evidence supports.</p><div id="sq">${renderSQ()}</div>
  <h2>The case</h2><div class="card"><p style="margin-top:0;font-weight:600">${esc(s.sa.q)}</p><ol class="casep">${s.sa.parts.map(p => `<li>${esc(p[0].replace(/^\([a-z]\)\s*/, ""))} <span class="muted small">(${p[1].length} marks)</span></li>`).join("")}</ol>
  <div class="row"><button class="btn pri" data-act="exstart" data-arg="case:${id}">Write the answer · 25 min</button>${st.paper != null ? `<span class="pill ${st.paper >= 55 ? "good" : "bad"}">best ${st.paper}%</span>` : ""}</div><p class="small muted" style="margin:12px 0 0">${marks} marks. The marking points and a model answer open after you submit.</p></div>
  ${s.src.length ? `<h2>Sources</h2><ul class="small srcs">${s.src.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>` : `<p class="small muted" style="margin-top:34px">This seminar argues from reasoning and general trade knowledge. It cites no study, so weigh it accordingly.</p>`}
  <div class="related"><div class="eyebrow">Lessons it bears on</div><ul>${s.les.map(x => `<li><a href="#lesson-${x}">${esc(LBY[x].title)}</a></li>`).join("")}</ul></div>
  <div class="row between" style="margin-top:36px"><a class="btn" href="#seminars">All seminars</a><a class="btn" href="#seminar-${next.id}">${esc(next.q)} →</a></div></div>`;
}
function renderSQ() {
  return SQ.items.map((it, qi) => { const on = it.pick !== null; return `<div class="q"><div class="qt">${qi + 1}. ${esc(it.q[0])}</div><div class="opts">${it.opts.map((o, oi) => `<button class="opt ${on ? (o === it.q[1] ? "right" : it.pick === oi ? "wrong" : "") : ""}" data-act="sqpick" data-arg="${qi}:${oi}" ${on ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>${on ? `<div class="expl">${esc(it.q[3])}</div>` : ""}</div>`; }).join("")
    + (SQ.items.every(x => x.pick !== null) ? `<button class="btn sm" data-act="sqagain">Try again</button>` : "");
}
// The box a lesson carries, just before its two lenses.
function seminarBox(id) {
  const list = (SEM_FOR[id] || []).map(x => SBY[x]); if (!list.length) return "";
  return `<div class="sembox"><div class="eyebrow">Argued in seminar</div>${list.map(s => `<a href="#seminar-${s.id}"><b>${esc(s.q)}</b><span>${semState(s.id).done ? "Completed" : esc(s.body[0][0])}</span></a>`).join("")}</div>`;
}
