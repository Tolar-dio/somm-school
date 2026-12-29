// ===== The reading side. The same lessons with nothing to pass: no quiz, no track, no score. =====
// A story is a lesson under a reader's title. Its tables, recaps and field notes are folded, so the prose runs on
// and the detail is a tap away. The study version of every page is one link from its foot.
const STORIES = STORY_SHELVES.flatMap(([shelf, , items]) => items.map(([id, title, hook, place]) => ({ id, title, hook, place, shelf }))).filter(s => LBY[s.id]);
const STBY = Object.fromEntries(STORIES.map(s => [s.id, s]));
const studying = () => S.mode === "study" || (!S.mode && (S.xp > 0 || Object.keys(S.done).length > 0));
const homeView = () => studying() ? "progress" : "read";
const NAV_READ = [["read", "Stories"], ["apps", "Places"], ["night", "Tasting Night"], ["library", "Library"]];
const navItems = () => studying() ? [NAV[0], ["read", "Stories"], ...NAV.slice(1)] : NAV_READ;

const storyMins = {};
function minsOf(id) { return storyMins[id] || (storyMins[id] = Math.max(3, Math.round(LBY[id].body.replace(/<table[\s\S]*?<\/table>|<div class="(?:glance|fine)">[\s\S]*?<\/div>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).length / 230))); }
const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const readOf = () => S.read || (S.read = {});

function storyCard(s) { const r = readOf()[s.id]; return `<a class="story" href="#story-${s.id}"><b>${esc(s.title)}</b><span class="sh">${esc(s.hook)}</span><span class="sm">${s.place === "Everywhere" ? "" : esc(s.place) + " · "}${minsOf(s.id)} min${r ? " · read" : ""}</span></a>`; }

let READBY = "shelf";
function viewRead() {
  const at = S.at && STBY[S.at.id] && S.at.p > 3 && S.at.p < 92 ? STBY[S.at.id] : null, rd = readOf(), n = STORIES.filter(s => rd[s.id]).length;
  const pool = STORIES.filter(s => /^(r|h)/.test(s.id)); let k = (dayNo() * 7) % pool.length;  // same story all day, moving on only past ones already read
  for (let i = 0; i < pool.length && (rd[pool[k].id] || (at && at.id === pool[k].id)); i++) k = (k + 1) % pool.length;
  const tonight = pool[k];
  const places = [...new Set(STORIES.map(s => s.place))].filter(p => p !== "Everywhere").sort(); places.push("Everywhere");
  const groups = READBY === "place" ? places.map(p => [p, "", STORIES.filter(s => s.place === p)]) : STORY_SHELVES.map(([k, d, it]) => [k, d, it.map(x => STBY[x[0]]).filter(Boolean)]);
  return `<div class="wrap readhome"><section class="hero">${STAIN}<div>
    <div class="eyebrow">Vitis Mundi</div>
    <div class="display">Come in and <em>read.</em></div>
    <p class="lede" style="margin-top:18px">Flying saucers banned from a vineyard. Live toads buried under the vines. A cow with her front legs in one country and her back legs in another. Start anywhere. There's nothing to pass and nobody's keeping score.</p>
    <div class="row">${at ? `<button class="btn pri" data-act="resume" data-arg="${at.id}">Carry on: ${esc(at.title)}</button>` : ""}<button class="btn${at ? "" : " pri"}" data-act="surprise">Surprise me</button></div>
    ${studying() ? "" : `<p class="studydoor">Training to be a sommelier? <button type="button" data-act="mode" data-arg="study">Go to the study side</button></p>`}
  </div></section>
  <a class="tonight" href="#story-${tonight.id}"><span class="eyebrow">Tonight</span><b>${esc(tonight.title)}</b><span class="sh">${esc(tonight.hook)}</span><span class="sm">${tonight.place === "Everywhere" ? "" : esc(tonight.place) + " · "}${minsOf(tonight.id)} min</span></a>
  <div class="tabs" role="group" aria-label="Arrange the stories"><button class="${READBY === "shelf" ? "on" : ""}" aria-pressed="${READBY === "shelf"}" data-act="readby" data-arg="shelf">By story</button><button class="${READBY === "place" ? "on" : ""}" aria-pressed="${READBY === "place"}" data-act="readby" data-arg="place">By place</button></div>
  ${groups.map(([k, d, it]) => `<section class="shelf"><h2>${esc(k)}</h2>${d ? `<p class="muted">${esc(d)}</p>` : ""}<div class="stories">${it.map(storyCard).join("")}</div></section>`).join("")}
  <p class="small muted" style="margin-top:40px">${n ? `You've read ${n} of ${STORIES.length}. ` : ""}${studying() ? `Rather have only this side? <button type="button" class="linkish" data-act="mode" data-arg="read">Put the study tools away</button>. Your progress stays where it is.` : ""}</p>
  </div>`;
}

// Fold what is reference, keep what is prose. Works on a detached copy, never on the lesson itself.
function storyBody(l) {
  const t = document.createElement("template"); t.innerHTML = l.body; const R = t.content;
  [...R.querySelectorAll("h3")].filter(h => /\bexam|examiner/i.test(h.textContent)).forEach(h => { let n = h; do { const x = n.nextElementSibling; n.remove(); n = x; } while (n && n.tagName !== "H3"); });
  const fold = (el, label) => { const d = document.createElement("details"); d.className = "aside"; const s = document.createElement("summary"); s.textContent = label; el.replaceWith(d); d.append(s, el); };
  R.querySelectorAll(".glance").forEach(e => { const h = e.querySelector("h4"); if (h) h.remove(); fold(e, "The bare facts"); });
  R.querySelectorAll(".fine").forEach(e => { const b = e.querySelector("b,strong"); fold(e, "A side road" + (b ? ": " + b.textContent.trim().replace(/[.:]$/, "").replace(/^(The|A|An) (?=[a-z])/, m => m.toLowerCase()) : "")); });
  R.querySelectorAll("table").forEach(e => { e.className = "t"; if (e.closest("details")) return; const th = [...e.querySelectorAll("tr:first-child th")].map(x => x.textContent.trim()).filter(Boolean); fold(e, "A table: " + (th.length ? th.join(", ").toLowerCase() : "the details")); });
  return t.innerHTML.replace(/<table class="t">/g, '<div class="tw"><table class="t">').replace(/<\/table>/g, "</table></div>");
}
function nextStories(s) {
  const rd = readOf(), sh = STORIES.filter(x => x.shelf === s.shelf), i = sh.findIndex(x => x.id === s.id), out = [];
  const add = x => { if (x && x.id !== s.id && !out.includes(x)) out.push(x); };
  add(sh[(i + 1) % sh.length]);
  add(STORIES.find(x => x.place === s.place && s.place !== "Everywhere" && x.id !== s.id && !rd[x.id] && !out.includes(x)));
  const far = STORIES.filter(x => x.place !== s.place && x.shelf !== s.shelf && !rd[x.id]); if (far.length) add(far[(dayNo() + i * 5) % far.length]);
  return out;
}
let RESUME = null;
function viewStory(id) {
  const s = STBY[id], l = LBY[id]; if (!s) return l ? viewLesson(id) : viewRead();
  if (atlasScope(l)) postHooks.push(() => annotateLesson(id));
  if (typeof LESSON_MAPS !== "undefined" && LESSON_MAPS[id]) postHooks.push(() => showLessonMaps(id));
  postHooks.push(() => {
    const prose = $(".prose"), pb = $("#pb"); if (!prose || !pb) return; let last = 0;
    const f = () => { const r = prose.getBoundingClientRect(), p = Math.max(0, Math.min(100, 100 * (innerHeight * .6 - r.top) / Math.max(1, r.height))); pb.style.width = p + "%";
      if (Math.abs(p - last) > 2) { last = p; S.at = { id, p: Math.round(p) }; if (p > 94 && !readOf()[id]) S.read[id] = today(); save(); } };
    if (RESUME === id && S.at && S.at.id === id) { const p = S.at.p; RESUME = null; setTimeout(() => { const r = prose.getBoundingClientRect(); window.scrollTo(0, r.top + scrollY + r.height * p / 100 - innerHeight * .6); window.onscroll = f; }, 350); }
    else window.onscroll = f;
  });
  return `<div class="progressbar" id="pb"></div><div class="wrap read storypage">
  <div class="eyebrow"><a href="#read">${esc(s.shelf)}</a> · ${minsOf(id)} min</div>
  <h1>${esc(s.title)}</h1><p class="lede">${esc(s.hook)}</p><div class="rule" style="margin:8px 0 30px"></div>
  <div class="lmaps" id="lmaps" hidden></div>
  <div class="prose">${storyBody(l)}</div>
  <div class="atlas-strip" id="atlasstrip" style="margin:36px 0 0" hidden></div>
  <h2>Where to now?</h2><div class="stories">${nextStories(s).map(storyCard).join("")}</div>
  <p class="studyfoot">This is also a lesson, <a href="#lesson-${id}">${esc(l.title.replace(/^Deep Dive: /, ""))}</a>, with key terms, the full rules and a quiz, if you ever want them.</p>
  </div>`;
}
