/* English for Geography — course engine.
   Reads window.COURSE (see js/course-*.js), renders sections and exercises,
   autosaves answers in this browser only (localStorage), no network calls. */
(function () {
  "use strict";
  var C = window.COURSE;
  if (!C) return;

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, attrs) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") n.className = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      if (Array.isArray(c)) { c.forEach(function (x) { n.appendChild(x); }); continue; }
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return n;
  }
  function strip(html) { var d = document.createElement("div"); d.innerHTML = html || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); }
  function words(t) { var m = (t || "").trim().match(/[^\s]+/g); return m ? m.length : 0; }
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[‘’]/g, "'").replace(/[–—]/g, "-")
      .replace(/\s+/g, " ").replace(/^[\s.,;:!?"']+|[\s.,;:!?"']+$/g, "").trim();
  }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function shuffled(n, seed) {
    var a = [], i; for (i = 0; i < n; i++) a.push(i);
    var s = hash(seed) || 1;
    for (i = n - 1; i > 0; i--) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; var j = s % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    // never leave the identity order
    var same = a.every(function (v, k) { return v === k; });
    if (same && n > 1) { var x = a[0]; a[0] = a[1]; a[1] = x; }
    return a;
  }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function countFound(text, list) {
    var t = " " + String(text || "").toLowerCase().replace(/[‘’]/g, "'") + " ";
    var found = [];
    list.forEach(function (p) {
      var re = new RegExp("(^|[^a-z0-9'])" + esc(p.toLowerCase()) + "($|[^a-z0-9'])");
      if (re.test(t)) found.push(p);
    });
    return found;
  }

  /* ---------- state ---------- */
  var KEY = "geoeng.v1." + C.id;
  var S = { name: "", a: {}, ck: {}, rv: {} };
  try { var raw = localStorage.getItem(KEY); if (raw) { var p = JSON.parse(raw); S.name = p.name || ""; S.a = p.a || {}; S.ck = p.ck || {}; S.rv = p.rv || {}; } } catch (e) { /* storage unavailable */ }

  var items = [];            // flat list of interactive items {item, sec}
  var secInfo = [];          // per-section {el, tocLink, items:[]}
  var scoreFns = {};         // id -> function returning {got,max}
  var doneFns = {};          // id -> function returning boolean

  function save() {
    var pr = progress();
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
      localStorage.setItem(KEY + ".sum", JSON.stringify({ pct: pr.pct, got: pr.got, max: pr.max, ts: Date.now() }));
    } catch (e) { /* ignore */ }
    paintProgress(pr);
  }

  function progress() {
    var done = 0, got = 0, max = 0;
    items.forEach(function (o) {
      var id = o.item.id;
      if (doneFns[id] && doneFns[id]()) done++;
      if (scoreFns[id] && S.ck[id]) { var s = scoreFns[id](); got += s.got; max += s.max; }
    });
    var total = items.length;
    return { pct: total ? Math.round(done * 100 / total) : 0, done: done, total: total, got: got, max: max };
  }

  function paintProgress(pr) {
    pr = pr || progress();
    var bar = $("#bar"); if (bar) { bar.firstElementChild.style.width = pr.pct + "%"; bar.setAttribute("aria-valuenow", pr.pct); }
    var pc = $("#pct"); if (pc) pc.textContent = pr.pct + "%";
    var sc = $("#score"); if (sc) sc.innerHTML = "<strong>" + pr.got + " / " + pr.max + "</strong> points<br><span class=\"counter\">on the exercises you have checked · " + pr.done + " of " + pr.total + " tasks started</span>";
    secInfo.forEach(function (si) {
      var all = si.items.length > 0 && si.items.every(function (it) { return doneFns[it.id] && doneFns[it.id](); });
      si.toc.classList.toggle("done", all);
    });
  }

  /* ---------- exercise renderers ---------- */
  function actions(item, node, opts) {
    // opts: {check: fn, retry: fn, reveal: fn}
    var box = el("div", { class: "actions" });
    var res = el("span", { class: "result", "aria-live": "polite" });
    if (opts.check) box.appendChild(el("button", { class: "btn primary", type: "button", onclick: function () { S.ck[item.id] = true; opts.check(); save(); } }, "Check my answers"));
    if (opts.retry) box.appendChild(el("button", { class: "btn", type: "button", onclick: function () { delete S.ck[item.id]; opts.retry(); save(); } }, "Try again"));
    box.appendChild(res);
    return { box: box, res: res };
  }
  function setResult(res, got, max) {
    res.textContent = got + " / " + max;
    res.className = "result " + (got === max ? "good" : got >= max / 2 ? "mid" : "");
  }
  function itemShell(item, cls) {
    var n = el("article", { class: "item " + (cls || ""), id: "it-" + item.id });
    if (item.title) n.appendChild(el("h3", { text: item.title }));
    return n;
  }
  function addExplain(node, html) {
    var old = $(".explain", node); if (old) old.remove();
    if (html) node.appendChild(el("div", { class: "explain", html: html }));
  }

  var R = {};

  R.html = function (item) { return el("div", { class: "item static", html: item.html }); };

  R.match = function (item) {
    var node = itemShell(item);
    if (item.q) node.appendChild(el("p", { class: "q", html: item.q }));
    var order = shuffled(item.pairs.length, item.id);
    var rows = [], sels = [];
    var st = S.a[item.id] = S.a[item.id] || item.pairs.map(function () { return -1; });
    item.pairs.forEach(function (pr, i) {
      var sel = el("select", { "aria-label": "Definition for " + pr.t, onchange: function () { st[i] = parseInt(sel.value, 10); S.ck[item.id] && (delete S.ck[item.id], paint()); save(); } });
      sel.appendChild(el("option", { value: "-1", text: "— choose —" }));
      order.forEach(function (oi) { sel.appendChild(el("option", { value: String(oi), text: item.pairs[oi].d })); });
      sel.value = String(st[i]);
      var row = el("div", { class: "row" }, el("strong", { html: pr.t }), sel);
      var fb = el("div", { class: "why", hidden: true });
      row.appendChild(fb);
      row.style.gridTemplateColumns = "";
      rows.push({ row: row, fb: fb }); sels.push(sel); node.appendChild(row);
    });
    var act = actions(item, node, { check: paint, retry: function () { st.forEach(function (_, i) { st[i] = -1; sels[i].value = "-1"; }); paint(); } });
    node.appendChild(act.box);
    scoreFns[item.id] = function () { var g = 0; item.pairs.forEach(function (_, i) { if (st[i] === i) g++; }); return { got: g, max: item.pairs.length }; };
    doneFns[item.id] = function () { return st.every(function (v) { return v >= 0; }); };
    function paint() {
      var on = !!S.ck[item.id];
      rows.forEach(function (r, i) {
        r.row.classList.toggle("right", on && st[i] === i);
        r.row.classList.toggle("wrong", on && st[i] !== i);
        r.fb.hidden = !(on && st[i] !== i);
        if (on && st[i] !== i) r.fb.textContent = "Correct definition: " + item.pairs[i].d;
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); } else act.res.textContent = "";
    }
    paint();
    return node;
  };

  R.mcq = function (item) {
    var node = itemShell(item);
    var multi = Array.isArray(item.answer);
    var right = multi ? item.answer.slice().sort() : [item.answer];
    var st = S.a[item.id] = S.a[item.id] || [];
    var fs = el("fieldset", null, el("legend", { html: item.q + (multi ? " <small>(Tick all that apply.)</small>" : "") }));
    var labels = [];
    item.options.forEach(function (o, i) {
      var inp = el("input", { type: multi ? "checkbox" : "radio", name: item.id, value: String(i) });
      inp.checked = st.indexOf(i) >= 0;
      inp.addEventListener("change", function () {
        if (multi) { st.length = 0; $$("input", fs).forEach(function (x) { if (x.checked) st.push(parseInt(x.value, 10)); }); }
        else { st.length = 0; st.push(i); }
        if (S.ck[item.id]) { delete S.ck[item.id]; paint(); }
        save();
      });
      var lab = el("label", { class: "opt" }, inp, el("span", { html: o }));
      labels.push(lab); fs.appendChild(lab);
    });
    node.appendChild(fs);
    var act = actions(item, node, { check: paint, retry: function () { st.length = 0; $$("input", fs).forEach(function (x) { x.checked = false; }); paint(); } });
    node.appendChild(act.box);
    scoreFns[item.id] = function () { var s = st.slice().sort(); return { got: (s.length === right.length && s.every(function (v, k) { return v === right[k]; })) ? 1 : 0, max: 1 }; };
    doneFns[item.id] = function () { return st.length > 0; };
    function paint() {
      var on = !!S.ck[item.id];
      labels.forEach(function (lab, i) {
        var isRight = right.indexOf(i) >= 0, chosen = st.indexOf(i) >= 0;
        lab.classList.toggle("right", on && isRight && (chosen || multi));
        lab.classList.toggle("wrong", on && chosen && !isRight);
      });
      if (on) {
        var s = scoreFns[item.id](); setResult(act.res, s.got, s.max);
        addExplain(node, (s.got ? "<b>Correct.</b> " : "<b>Not quite.</b> ") + (item.explain || ""));
        node.appendChild(act.box);
      } else { act.res.textContent = ""; addExplain(node, ""); }
    }
    paint();
    return node;
  };

  R.tfng = function (item) {
    var node = itemShell(item);
    if (item.q) node.appendChild(el("p", { class: "q", html: item.q }));
    var st = S.a[item.id] = S.a[item.id] || item.statements.map(function () { return ""; });
    var fx = S.a[item.id + "#fix"] = S.a[item.id + "#fix"] || item.statements.map(function () { return ""; });
    var rows = [];
    item.statements.forEach(function (s, i) {
      var row = el("div", { class: "tf" });
      row.appendChild(el("p", { class: "stm", html: (i + 1) + ". " + s.s }));
      var ch = el("div", { class: "choices", role: "radiogroup", "aria-label": "Statement " + (i + 1) });
      [["T", "True"], ["F", "False"], ["NG", "Not given"]].forEach(function (v) {
        var inp = el("input", { type: "radio", name: item.id + "-" + i, value: v[0] });
        inp.checked = st[i] === v[0];
        inp.addEventListener("change", function () {
          st[i] = v[0]; fixWrap.hidden = v[0] !== "F";
          if (S.ck[item.id]) { delete S.ck[item.id]; paint(); }
          save();
        });
        ch.appendChild(el("label", null, inp, el("span", { text: v[1] })));
      });
      row.appendChild(ch);
      var fixWrap = el("div", { class: "fix", hidden: st[i] !== "F" });
      var fixIn = el("input", { type: "text", placeholder: "If it is false, correct the statement here.", "aria-label": "Correction for statement " + (i + 1), value: fx[i] });
      fixIn.addEventListener("input", function () { fx[i] = fixIn.value; save(); });
      fixWrap.appendChild(fixIn);
      row.appendChild(fixWrap);
      var why = el("div", { class: "why", hidden: true });
      row.appendChild(why);
      rows.push({ row: row, why: why }); node.appendChild(row);
    });
    var act = actions(item, node, { check: paint, retry: function () { st.forEach(function (_, i) { st[i] = ""; fx[i] = ""; }); $$("input[type=radio]", node).forEach(function (x) { x.checked = false; }); $$("input[type=text]", node).forEach(function (x) { x.value = ""; }); $$(".fix", node).forEach(function (x) { x.hidden = true; }); paint(); } });
    node.appendChild(act.box);
    scoreFns[item.id] = function () { var g = 0; item.statements.forEach(function (s, i) { if (st[i] === s.a) g++; }); return { got: g, max: item.statements.length }; };
    doneFns[item.id] = function () { return st.every(function (v) { return v !== ""; }); };
    function paint() {
      var on = !!S.ck[item.id];
      rows.forEach(function (r, i) {
        var ok = st[i] === item.statements[i].a;
        r.row.classList.toggle("right", on && ok);
        r.row.classList.toggle("wrong", on && !ok);
        r.why.hidden = !on;
        if (on) r.why.innerHTML = "<b>" + (ok ? "✓ " : "✗ ") + "Answer: " + ({ T: "True", F: "False", NG: "Not given" })[item.statements[i].a] + ".</b> " + (item.statements[i].why || "");
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); } else act.res.textContent = "";
    }
    paint();
    return node;
  };

  R.gap = function (item) {
    var node = itemShell(item);
    if (item.q) node.appendChild(el("p", { class: "q", html: item.q }));
    if (item.bank) node.appendChild(el("div", { class: "bank", "aria-label": "Word bank" }, item.bank.map(function (w) { return el("span", { text: w }); })));
    var gaps = [];
    var st = S.a[item.id] = S.a[item.id] || [];
    var wrap = el("div", { class: "gaptext" });
    var defs = [];
    wrap.innerHTML = item.text.replace(/\{\{(.+?)\}\}/g, function (m, seg) { defs.push(seg.split("|")); return "<span class=\"gp\" data-g=\"" + (defs.length - 1) + "\"></span>"; });
    $$(".gp", wrap).forEach(function (ph) {
      var gi = parseInt(ph.getAttribute("data-g"), 10), alts = defs[gi];
      var longest = alts.reduce(function (m, a) { return Math.max(m, a.length); }, 4);
      var inp = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", size: Math.max(5, Math.min(24, longest + 1)), "aria-label": "Gap " + (gi + 1), value: st[gi] || "" });
      inp.value = st[gi] || "";
      var fix = el("span", { class: "fixans", hidden: true });
      inp.addEventListener("input", function () { st[gi] = inp.value; if (S.ck[item.id]) { delete S.ck[item.id]; paint(); } save(); });
      gaps[gi] = { inp: inp, fix: fix, alts: alts.map(function (a) { return norm(a).replace(/,(\d)/g, ".$1"); }), shown: alts[0] };
      ph.parentNode.insertBefore(inp, ph); ph.parentNode.insertBefore(fix, ph); ph.parentNode.removeChild(ph);
    });
    node.appendChild(wrap);
    var act = actions(item, node, { check: paint, retry: function () { gaps.forEach(function (g, i) { st[i] = ""; g.inp.value = ""; }); paint(); } });
    node.appendChild(act.box);
    function isOk(i) { var v = norm(st[i] || "").replace(/,(\d)/g, ".$1"); return !!v && gaps[i].alts.indexOf(v) >= 0; }
    scoreFns[item.id] = function () { var g = 0; gaps.forEach(function (_, i) { if (isOk(i)) g++; }); return { got: g, max: gaps.length }; };
    doneFns[item.id] = function () { return gaps.every(function (_, i) { return norm(st[i] || "") !== ""; }); };
    function paint() {
      var on = !!S.ck[item.id];
      gaps.forEach(function (g, i) {
        var ok = isOk(i);
        g.inp.classList.toggle("right", on && ok);
        g.inp.classList.toggle("wrong", on && !ok);
        g.fix.hidden = !(on && !ok);
        if (on && !ok) g.fix.textContent = "→ " + g.shown;
      });
      if (on) { var s = scoreFns[item.id](); setResult(act.res, s.got, s.max); addExplain(node, item.explain); node.appendChild(act.box); } else { act.res.textContent = ""; addExplain(node, ""); }
    }
    paint();
    return node;
  };

  R.open = function (item) {
    var node = itemShell(item);
    node.appendChild(el("p", { class: "q", html: item.q }));
    if (item.hint) node.appendChild(el("p", { class: "counter", html: item.hint }));
    var ta = el("textarea", { rows: item.rows || 4, "aria-label": strip(item.q).slice(0, 80), value: S.a[item.id] || "" });
    ta.value = S.a[item.id] || "";
    node.appendChild(ta);
    var counter = el("div", { class: "counter", "aria-live": "off" });
    node.appendChild(counter);
    var chipBox = el("div", { class: "chips" });
    var reqs = item.req || {};
    var chipList = (reqs.targets && reqs.targets.list) || (reqs.hedges && C.hedgesAll) || (reqs.hedgesAudio && C.hedgesAudio) || null;
    if (reqs.targets) node.appendChild(el("p", { class: "counter", text: reqs.targets.label || "Target words:" }));
    if (chipList && (reqs.targets || reqs.hedgesAudio)) node.appendChild(chipBox);
    var status = el("div", { class: "counter" });
    node.appendChild(status);
    var modelBox = null;
    var revealBtn = null;
    if (item.model) {
      modelBox = el("div", { class: "model", hidden: true }, el("b", { class: "lbl", text: item.modelLabel || "Model answer (one possibility)" }), el("div", { html: item.model }));
      revealBtn = el("button", { class: "btn", type: "button", onclick: function () {
        if (words(ta.value) < (item.minReveal || 5)) { msg.textContent = "Write your own answer first, then compare."; return; }
        S.rv[item.id] = !S.rv[item.id]; paintModel(); save();
      } }, "Show / hide a model answer");
      var msg = el("span", { class: "counter", "aria-live": "polite" });
      node.appendChild(el("div", { class: "actions" }, revealBtn, msg));
      node.appendChild(modelBox);
    }
    function paintModel() { if (modelBox) { modelBox.hidden = !S.rv[item.id]; } }
    function update() {
      var n = words(ta.value), t = ta.value;
      var parts = [];
      if (reqs.words) {
        var lo = reqs.words[0], hi = reqs.words[1];
        var good = n >= lo && n <= hi;
        counter.innerHTML = "<span class=\"" + (good ? "ok" : "no") + "\">" + n + " words</span> · target: " + lo + "–" + hi;
      } else counter.textContent = n + " words";
      var found;
      if (reqs.targets) {
        found = countFound(t, reqs.targets.list);
        $$(".chip", chipBox).forEach(function (c) { c.classList.toggle("used", found.indexOf(c.getAttribute("data-w")) >= 0); });
        parts.push("<span class=\"" + (found.length >= reqs.targets.need ? "ok" : "no") + "\">" + found.length + " of " + reqs.targets.list.length + " target words used</span> (at least " + reqs.targets.need + " required)");
      }
      if (reqs.hedgesAudio) {
        found = countFound(t, C.hedgesAudio);
        $$(".chip", chipBox).forEach(function (c) { c.classList.toggle("used", found.indexOf(c.getAttribute("data-w")) >= 0); });
        parts.push("<span class=\"" + (found.length >= reqs.hedgesAudio ? "ok" : "no") + "\">" + found.length + " expressions recognised</span> (at least " + reqs.hedgesAudio + " expected; spelling must match what you hear)");
      }
      if (reqs.hedges) {
        found = countFound(t, C.hedgesAll);
        parts.push("<span class=\"" + (found.length >= reqs.hedges ? "ok" : "no") + "\">" + found.length + " cautious expression(s)</span> (at least " + reqs.hedges + " required: perhaps, probably, often, may, might, seems…)");
      }
      if (reqs.glossary) {
        var gl = [];
        C.glossary.forEach(function (g) { var ks = g.k || [g.en.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, " ").trim()]; if (countFound(t, ks).length) gl.push(g.en); });
        parts.push("<span class=\"" + (gl.length >= reqs.glossary ? "ok" : "no") + "\">" + gl.length + " glossary term(s)</span> (at least " + reqs.glossary + " required)");
      }
      if (reqs.phrases) {
        found = countFound(t, reqs.phrases.list);
        parts.push("<span class=\"" + (found.length >= reqs.phrases.need ? "ok" : "no") + "\">" + found.length + " useful phrase(s)</span> (at least " + reqs.phrases.need + " required)");
      }
      status.innerHTML = parts.join("<br>");
    }
    if (reqs.targets) reqs.targets.list.forEach(function (w) { chipBox.appendChild(el("span", { class: "chip", "data-w": w, text: w })); });
    if (reqs.hedgesAudio) C.hedgesAudio.forEach(function (w) { chipBox.appendChild(el("span", { class: "chip", "data-w": w, text: w })); });
    ta.addEventListener("input", function () { S.a[item.id] = ta.value; update(); save(); });
    doneFns[item.id] = function () { var need = reqs.words ? Math.max(3, Math.floor(reqs.words[0] * 0.6)) : (item.minDone || 3); return words(S.a[item.id] || "") >= need; };
    update(); paintModel();
    return node;
  };

  R.table = function (item) {
    var node = itemShell(item);
    node.appendChild(el("p", { class: "q", html: item.q }));
    var st = S.a[item.id] = S.a[item.id] || item.rows.map(function () { return ""; });
    var models = [];
    item.rows.forEach(function (r, i) {
      var id = item.id + "-" + i;
      var ta = el("textarea", { id: id, rows: 3, value: st[i] }); ta.value = st[i] || "";
      ta.addEventListener("input", function () { st[i] = ta.value; save(); });
      var m = el("div", { class: "model", hidden: true }, el("b", { class: "lbl", text: "Model answer" }), el("div", { html: r.model }));
      models.push(m);
      node.appendChild(el("div", { class: "tablerow" }, el("label", { for: id, html: r.l }), ta, m));
    });
    var msg = el("span", { class: "counter", "aria-live": "polite" });
    node.appendChild(el("div", { class: "actions" }, el("button", { class: "btn", type: "button", onclick: function () {
      var started = st.filter(function (v) { return words(v) >= 3; }).length;
      if (started < Math.ceil(item.rows.length / 2)) { msg.textContent = "Fill in at least half of the rows first, then compare."; return; }
      S.rv[item.id] = !S.rv[item.id]; paint(); save();
    } }, "Show / hide model answers"), msg));
    function paint() { models.forEach(function (m) { m.hidden = !S.rv[item.id]; }); }
    doneFns[item.id] = function () { return st.every(function (v) { return words(v) >= 3; }); };
    paint();
    return node;
  };

  R.audio = function (item) {
    var fig = el("figure", { class: "player" });
    fig.appendChild(el("figcaption", { text: item.title || "Audio" }));
    var a = el("audio", { controls: true, preload: "metadata", src: item.src });
    fig.appendChild(a);
    var sp = el("div", { class: "speed" }, el("span", { text: "Speed:" }));
    [0.75, 1, 1.25].forEach(function (r) {
      var b = el("button", { class: "btn", type: "button", "aria-pressed": r === 1 ? "true" : "false", onclick: function () {
        a.playbackRate = r; $$(".btn", sp).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      } }, r + "×");
      sp.appendChild(b);
    });
    fig.appendChild(sp);
    var fb = el("p", { class: "fallback", hidden: true, html: "The audio file could not be loaded. " + (item.fallback || "") });
    a.addEventListener("error", function () { fb.hidden = false; });
    fig.appendChild(fb);
    if (item.credit) fig.appendChild(el("p", { class: "counter", html: item.credit }));
    return fig;
  };

  R.video = function (item) {
    var fig = el("figure", { class: "player" });
    fig.appendChild(el("figcaption", { text: item.title || "Video" }));
    var wrap = el("div", { class: "vwrap" });
    var v = el("video", { controls: true, playsinline: true, preload: item.preload || "metadata", src: item.src, poster: item.poster || false });
    wrap.appendChild(v);
    wrap.appendChild(el("div", { class: "cover", html: "<div><strong>Picture hidden</strong><br>Listen only. Untick the box below to see the video again.</div>" }));
    fig.appendChild(wrap);
    var hideId = "hide-" + Math.random().toString(36).slice(2, 7);
    var cb = el("input", { type: "checkbox", id: hideId, onchange: function () { wrap.classList.toggle("hidden-pic", cb.checked); } });
    fig.appendChild(el("p", { class: "speed" }, cb, el("label", { for: hideId, text: "Hide the picture and the on-screen subtitles (listening challenge)" })));
    var segEnd = null, segBtn = null;
    function fmt(t) { var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ":" + (s < 10 ? "0" : "") + s; }
    var segs = el("div", { class: "segs", role: "group", "aria-label": "Video extracts" });
    (item.segments || []).forEach(function (sg) {
      var b = el("button", { class: "btn", type: "button", "aria-pressed": "false", onclick: function () {
        segEnd = sg.end; segBtn && segBtn.setAttribute("aria-pressed", "false"); segBtn = b; b.setAttribute("aria-pressed", "true");
        var go = function () { v.currentTime = sg.start; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); };
        if (v.readyState >= 1) go(); else { v.addEventListener("loadedmetadata", go, { once: true }); v.load(); }
      } }, sg.label + " (" + fmt(sg.start) + "–" + fmt(sg.end) + ")");
      segs.appendChild(b);
    });
    v.addEventListener("timeupdate", function () { if (segEnd != null && v.currentTime >= segEnd) { v.pause(); segEnd = null; } });
    v.addEventListener("seeking", function () { /* manual seeking cancels auto-stop only if outside the extract */ });
    v.addEventListener("pause", function () { /* keep */ });
    fig.appendChild(segs);
    var sp = el("div", { class: "speed" }, el("span", { text: "Speed:" }));
    [0.75, 1].forEach(function (r) {
      var b = el("button", { class: "btn", type: "button", "aria-pressed": r === 1 ? "true" : "false", onclick: function () {
        v.playbackRate = r; $$(".btn", sp).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      } }, r + "×");
      sp.appendChild(b);
    });
    fig.appendChild(sp);
    var fb = el("p", { class: "fallback", hidden: true, html: "The video file could not be loaded. " + (item.fallback || "") });
    v.addEventListener("error", function () { fb.hidden = false; });
    fig.appendChild(fb);
    if (item.credit) fig.appendChild(el("p", { class: "counter", html: item.credit }));
    return fig;
  };

  /* ---------- page build ---------- */
  function build() {
    document.title = C.title + " · English for Geography";
    var layout = $("#layout");
    var main = $("#main"), tocList = $("#toc-list");

    // hero
    var hero = el("section", { class: "hero" },
      el("p", { class: "kicker", text: C.kicker }),
      el("h1", { text: C.title }),
      el("p", { html: C.subtitle }));
    var meta = el("div", { class: "meta" }); C.meta.forEach(function (m) { meta.appendChild(el("span", { class: "pill", text: m })); });
    hero.appendChild(meta);
    main.appendChild(hero);

    C.sections.forEach(function (sec, si) {
      var s = el("section", { class: "sec", id: sec.id, "aria-labelledby": sec.id + "-h" });
      var head = el("header", null, el("span", { class: "num", text: String(si + 1) }), el("h2", { id: sec.id + "-h", text: sec.title }));
      if (sec.time) head.appendChild(el("span", { class: "time", text: "⏱ " + sec.time }));
      s.appendChild(head);
      if (sec.intro) s.appendChild(el("div", { class: "intro", html: sec.intro }));
      var info = { el: s, items: [] };
      (sec.items || []).forEach(function (it) {
        if (!R[it.type]) throw new Error("Unknown item type " + it.type);
        if (it.type === "name") return;
        var node = R[it.type](it);
        s.appendChild(node);
        if (doneFns[it.id]) { items.push({ item: it, sec: sec }); info.items.push(it); }
      });
      if (sec.id === "start") s.appendChild(startTools());
      main.appendChild(s);
      var a = el("a", { href: "#" + sec.id, text: sec.short || sec.title });
      tocList.appendChild(el("li", null, a));
      info.toc = a; secInfo.push(info);
    });

    var fin = el("section", { class: "sec finish item", "aria-label": "Finish" },
      el("h2", { class: "", style: "font-family:var(--serif)", text: "All done?" }),
      el("p", { html: "Press the button to download your answers as a text file, then send it to your teacher by e-mail: <a href=\"mailto:" + C.teacherEmail + "\">" + C.teacherEmail + "</a>. You can also copy them to the clipboard and paste them into your message." }),
      el("div", { class: "actions", style: "justify-content:center" }, el("button", { class: "btn primary", type: "button", onclick: download }, "Download my answers"), el("button", { class: "btn", type: "button", onclick: copyAnswers }, "Copy my answers"), el("span", { id: "copymsg", class: "counter", "aria-live": "polite" })),
      el("p", { class: "counter", text: "If the download does not start (some in-app browsers block it), use “Copy my answers” and paste them into an e-mail." }));
    main.appendChild(fin);
  }

  function startTools() {
    var box = el("div", { class: "item" });
    box.appendChild(el("h3", { text: "Your name" }));
    var inp = el("input", { type: "text", id: "student-name", autocomplete: "name", "aria-label": "Your name", value: S.name, placeholder: "First name and surname" });
    inp.value = S.name;
    inp.addEventListener("input", function () { S.name = inp.value; save(); });
    box.appendChild(el("div", { class: "namebox" }, inp));
    box.appendChild(el("p", { class: "counter", text: "Your name is saved only in this browser. It appears in the file you download." }));
    return box;
  }

  /* ---------- export ---------- */
  function buildText() {
    var pr = progress();
    var L = [];
    L.push("ENGLISH FOR GEOGRAPHY — " + C.title);
    L.push("Name: " + (S.name || "(not given)"));
    L.push("To be sent to: " + C.teacherEmail);
    L.push("Date: " + new Date().toLocaleString());
    L.push("Progress: " + pr.pct + "% (" + pr.done + "/" + pr.total + " tasks) · Auto-checked score: " + pr.got + "/" + pr.max);
    L.push("");
    C.sections.forEach(function (sec, si) {
      var out = [];
      (sec.items || []).forEach(function (it) {
        var a = S.a[it.id];
        if (!doneFns[it.id]) return;
        var sc = (scoreFns[it.id] && S.ck[it.id]) ? scoreFns[it.id]() : null;
        var tag = sc ? " [" + sc.got + "/" + sc.max + "]" : "";
        if (it.type === "open") {
          out.push(strip(it.q) + tag); out.push((a || "(no answer)")); out.push("");
        } else if (it.type === "table") {
          out.push(strip(it.q)); it.rows.forEach(function (r, i) { out.push("  - " + strip(r.l) + ": " + ((a && a[i]) || "(no answer)")); }); out.push("");
        } else if (it.type === "match") {
          out.push((it.q ? strip(it.q) : it.title || "Matching") + tag);
          it.pairs.forEach(function (p, i) { out.push("  - " + strip(p.t) + " → " + (a && a[i] >= 0 ? it.pairs[a[i]].d : "(no answer)")); }); out.push("");
        } else if (it.type === "mcq") {
          out.push(strip(it.q) + tag); out.push("  → " + ((a && a.length) ? a.map(function (i) { return strip(it.options[i]); }).join(" / ") : "(no answer)")); out.push("");
        } else if (it.type === "tfng") {
          out.push((it.title || "True / False / Not given") + tag);
          var fx = S.a[it.id + "#fix"] || [];
          it.statements.forEach(function (s, i) { out.push("  " + (i + 1) + ". " + strip(s.s) + " → " + ((a && a[i]) || "(no answer)") + (a && a[i] === "F" && fx[i] ? " | correction: " + fx[i] : "")); }); out.push("");
        } else if (it.type === "gap") {
          var k = 0; var txt = strip(it.text.replace(/\{\{(.+?)\}\}/g, function () { var v = (a && a[k]) || "…"; k++; return "[" + v + "]"; }));
          out.push((it.q ? strip(it.q) + " " : "") + tag); out.push("  " + txt); out.push("");
        }
      });
      if (out.length) { L.push("== " + (si + 1) + ". " + sec.title + " =="); L = L.concat(out); }
    });
    return L.join("\n");
  }
  function download() {
    try {
      var blob = new Blob([buildText()], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = el("a", { href: url, download: "answers-" + C.id + ((S.name ? "-" + S.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "")) + ".txt" });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    } catch (e) { copyAnswers(); }
  }
  function copyAnswers() {
    var m = $("#copymsg");
    function ok() { if (m) m.textContent = "Copied to the clipboard."; }
    function ko() { if (m) m.textContent = "Copy failed: use the download button instead."; }
    try { navigator.clipboard.writeText(buildText()).then(ok, ko); } catch (e) { ko(); }
  }

  /* ---------- glossary, menu, reset ---------- */
  function glossary() {
    var dlg = $("#gloss"), list = $("#gl-list"), q = $("#gl-q"), cnt = $("#gl-count"), frTog = $("#gl-fr");
    var sorted = C.glossary.slice().sort(function (a, b) { return a.en.replace(/^\(be\)\s*/, "").localeCompare(b.en.replace(/^\(be\)\s*/, ""), "en"); });
    function render() {
      var t = norm(q.value); list.textContent = "";
      var n = 0;
      sorted.forEach(function (g) {
        if (t && (norm(g.en) + " " + norm(g.def) + " " + norm(g.fr)).indexOf(t) < 0) return;
        n++;
        list.appendChild(el("dt", { text: g.en }));
        list.appendChild(el("dd", { text: g.def }));
        list.appendChild(el("dd", { class: "fr", lang: "fr", text: g.fr }));
      });
      cnt.textContent = n + " term" + (n === 1 ? "" : "s");
      if (!n) list.appendChild(el("dd", { text: "No term found." }));
    }
    q.addEventListener("input", render);
    frTog.addEventListener("change", function () { list.classList.toggle("nofr", !frTog.checked); });
    $("#open-gloss").addEventListener("click", function () { render(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); q.focus(); });
    $("#close-gloss").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    render();
  }
  function menu() {
    var btn = $("#menu-btn");
    function setOpen(o) { document.body.classList.toggle("nav-open", o); btn.setAttribute("aria-expanded", o ? "true" : "false"); }
    btn.addEventListener("click", function () { setOpen(!document.body.classList.contains("nav-open")); });
    $("#toc").addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", function (e) { if (document.body.classList.contains("nav-open") && !e.target.closest("#toc") && !e.target.closest("#menu-btn")) setOpen(false); });
  }
  function resetUI() {
    var dlg = $("#reset-dlg");
    $("#reset-btn").addEventListener("click", function () { dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", ""); });
    $("#reset-no").addEventListener("click", function () { dlg.close(); });
    $("#reset-yes").addEventListener("click", function () {
      try { localStorage.removeItem(KEY); localStorage.removeItem(KEY + ".sum"); } catch (e) { /* ignore */ }
      location.reload();
    });
    $("#dl-btn").addEventListener("click", download);
  }
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { secInfo.forEach(function (si) { si.toc.classList.toggle("active", si.el === e.target); }); }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    secInfo.forEach(function (si) { io.observe(si.el); });
  }

  build();
  glossary(); menu(); resetUI(); spy();
  paintProgress();
})();
