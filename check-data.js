// Structural checks on the course data. Run: node tests/check-data.js
const fs = require("fs"), path = require("path");
function load(f) { const w = {}; new Function("window", fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8"))(w); return w.COURSE; }
const words = t => (t.replace(/<[^>]+>/g, " ").match(/[^\s]+/g) || []).length;
const norm = s => s.toLowerCase().replace(/[‘’]/g, "'");
function found(text, list) { const t = " " + norm(text.replace(/<[^>]+>/g, " ")) + " "; return list.filter(p => new RegExp("(^|[^a-z0-9'])" + p.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^a-z0-9'])").test(t)); }
let errors = 0; const err = m => { errors++; console.log("ERROR:", m); };
for (const f of ["course-cold.js", "course-gentrification.js"]) {
  const C = load(f); console.log("\n==", C.id);
  const ids = new Set(); const secIds = new Set(); let n = 0;
  for (const s of C.sections) {
    if (secIds.has(s.id)) err("dup section " + s.id); secIds.add(s.id);
    for (const it of s.items) {
      if (!it.id && it.type !== "html") err("no id " + it.type + " in " + s.id);
      if (it.id) { if (ids.has(it.id)) err("dup item " + it.id); ids.add(it.id); }
      n++;
      if (it.type === "mcq") {
        const a = it.answer, max = it.options.length;
        (Array.isArray(a) ? a : [a]).forEach(x => { if (!(x >= 0 && x < max)) err(it.id + " bad answer index"); });
      }
      if (it.type === "tfng") it.statements.forEach((s2, i) => { if (!["T", "F", "NG"].includes(s2.a)) err(it.id + " st" + i + " bad a"); });
      if (it.type === "match") { const ds = it.pairs.map(p => p.d); if (new Set(ds).size !== ds.length) err(it.id + " duplicate definitions"); }
      if (it.type === "gap") { const m = it.text.match(/\{\{(.+?)\}\}/g) || []; if (!m.length) err(it.id + " no gaps"); }
      if (it.type === "table") it.rows.forEach(r => { if (!r.model) err(it.id + " row without model"); });
      if (it.type === "open") {
        const r = it.req || {}; const m = it.model;
        if (!m) { console.log("  (no model)", it.id); continue; }
        const w = words(m);
        if (r.words && (w < r.words[0] || w > r.words[1])) err(`${it.id} model has ${w} words, range ${r.words}`);
        if (r.targets) { const f2 = found(m, r.targets.list); if (f2.length < r.targets.need) err(`${it.id} model uses ${f2.length} targets`); }
        if (r.hedges) { const f2 = found(m, C.hedgesAll); if (f2.length < r.hedges) err(`${it.id} model has ${f2.length} hedges`); }
        if (r.hedgesAudio) { const f2 = found(m, C.hedgesAudio); if (f2.length < r.hedgesAudio) err(`${it.id} model has ${f2.length} audio hedges`); }
        if (r.phrases) { const f2 = found(m, r.phrases.list); if (f2.length < r.phrases.need) err(`${it.id} model uses ${f2.length} phrases`); }
        if (r.glossary) { let g = 0; C.glossary.forEach(e => { const ks = e.k || [e.en.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, " ").trim()]; if (found(m, ks).length) g++; }); if (g < r.glossary) err(`${it.id} model uses ${g} glossary terms (needs ${r.glossary})`); }
        console.log("  ok", it.id, w + " words");
      }
    }
  }
  console.log(C.sections.length + " sections, " + n + " items");
}
console.log(errors ? "\n" + errors + " error(s)" : "\nAll checks passed");
process.exit(errors ? 1 : 0);
