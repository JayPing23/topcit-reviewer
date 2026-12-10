/* TOPCIT Reviewer: views, routing and progress. Everything runs in the browser;
   progress lives in localStorage, so no server or database is needed. */
(function () {
  'use strict';
  const E = window.Engine;
  const T = window.TOPCIT || { modules: [], questions: [] };
  const app = document.getElementById('app');
  const { esc, md } = E;
  const PASS = 0.7;                 // topic practice and module exams pass at 70%
  const MOD_EXAM = { n: 20, min: 30 };
  const FINAL = { perModule: 15, min: 120 };

  T.modules.sort((a, b) => a.id.localeCompare(b.id));
  const MOD = {}; T.modules.forEach(m => { MOD[m.id] = m; });
  const Q = {}; T.questions.forEach(q => { Q[q.id] = q; });
  const topicQs = (mid, ti) => T.questions.filter(q => q.module === mid && q.topic === MOD[mid].topics[ti]);
  const modQs = mid => T.questions.filter(q => q.module === mid);

  /* ---------- saved progress ---------- */
  const KEY = 'topcit-reviewer-v1';
  const fresh = () => ({ name: '', solved: {}, wrong: {}, topics: {}, modExam: {}, final: null, history: [], unlockAll: false, exam: null });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = fresh(); }
  // Damaged or hand-edited saves: reset any field of the wrong shape instead of crashing later.
  const F0 = fresh();
  for (const k in F0) if (F0[k] && typeof F0[k] === 'object' && (!S[k] || typeof S[k] !== 'object' || Array.isArray(S[k]) !== Array.isArray(F0[k]))) S[k] = F0[k];
  if (S.exam && !(Array.isArray(S.exam.qids) && S.exam.qids.length && S.exam.qids.every(id => Q[id]))) S.exam = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked: progress stays in memory */ } };

  const topicBest = (mid, ti) => S.topics[mid + ':' + ti] || 0;
  const topicDone = (mid, ti) => topicBest(mid, ti) >= PASS;
  const topicsDone = mid => MOD[mid].topics.filter((_, i) => topicDone(mid, i)).length;
  const modReady = mid => S.unlockAll || topicsDone(mid) === MOD[mid].topics.length;
  const modPassed = mid => !!S.modExam[mid] && S.modExam[mid].best >= PASS;
  const finalReady = () => S.unlockAll || T.modules.every(m => modPassed(m.id));
  function recordAnswer(q, g) {
    if (g.correct) { S.solved[q.id] = 1; delete S.wrong[q.id]; } else S.wrong[q.id] = Date.now();
  }

  /* ---------- small helpers ---------- */
  const h = (tag, cls, html) => { const el = document.createElement(tag); if (cls) el.className = cls; if (html != null) el.innerHTML = html; return el; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const pct = x => Math.round(x * 100) + '%';
  const snippet = (s, n) => { const p = E.plain(s); return p.length > n ? p.slice(0, n - 1) + '…' : p; };
  const fmtTime = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60); return (m >= 60 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
  const fmtDate = t => new Date(t).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const bar = (x, mod) => '<span class="bar' + (mod ? ' bar-' + mod : '') + '"><span style="width:' + Math.round(x * 100) + '%"></span></span>';
  let ticker = null;
  const C = window.CREDITS || { makers: [] };
  const makers = (C.makers || []).filter(Boolean);
  const listJoin = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  /* keyboard: A-H or 1-8 picks a choice, Enter checks / moves on (HackerRank-style) */
  let keyHandler = null;
  document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });
  const typing = el => !!(el && el.matches && el.matches('input, textarea, select, [contenteditable]'));
  function choiceKey(e) {
    if (typing(e.target) || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return false;
    const k = e.key.toUpperCase();
    const i = /^[A-H]$/.test(k) ? k.charCodeAt(0) - 65 : /^[1-8]$/.test(k) ? +k - 1 : -1;
    const btns = app.querySelectorAll('.answer .choice:not(:disabled)');
    if (i < 0 || !btns[i]) return false;
    e.preventDefault(); btns[i].click(); return true;
  }
  function enterKey(e, sel) {
    if (e.key !== 'Enter' || typing(e.target) || (e.target.closest && e.target.closest('button, a, [role="button"], summary'))) return false;
    // sel lists buttons in priority order: the first one present wins, not the first in the page.
    const b = sel.split(',').map(x => app.querySelector(x.trim())).find(Boolean);
    if (!b) return false;
    e.preventDefault(); b.click(); return true;
  }
  const kbdHint = q => '<p class="kbd-hint">' + (q.type === 'mcq' || q.type === 'multi' ? 'Press <kbd>A</kbd> to <kbd>' + String.fromCharCode(64 + q.choices.length) + '</kbd> to choose, ' : 'Press ') + '<kbd>Enter</kbd> to check and to move on.</p>';

  function modal(title, body, okLabel, onOk, cancelLabel) {
    const wrap = h('div', 'modal-back', '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">' + esc(title) + '</h2><p>' + body + '</p>' +
      '<div class="actions"><button class="btn" data-x>' + esc(cancelLabel || 'Cancel') + '</button><button class="btn primary" data-ok>' + esc(okLabel) + '</button></div></div>');
    const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    wrap.querySelector('[data-x]').onclick = close;
    wrap.querySelector('[data-ok]').onclick = () => { close(); onOk(); };
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(wrap);
    wrap.querySelector('[data-ok]').focus();
  }

  /* ---------- question workspace (HackerRank-style split) ---------- */
  function problemHTML(q, label, tools) {
    return '<div class="tags"><span class="tag tag-' + q.module + '">' + MOD[q.module].code + '</span><span class="tag">' + esc(q.topic) + '</span>' +
      '<span class="tag">' + E.TYPE_LABEL[q.type] + '</span><span class="tag diff-' + q.difficulty + '">' + cap(q.difficulty) + '</span>' +
      '<span class="tag">' + E.points(q) + ' pts</span></div>' +
      (label || tools ? '<div class="q-top"><p class="qlabel">' + (label || '') + '</p>' + (tools || '') + '</div>' : '') +
      (q.scenario ? '<div class="scenario">' + md(q.scenario) + '</div>' : '') +
      '<div class="prompt">' + md(q.prompt) + '</div>' +
      (q.code ? E.codeBlock(q.code.lang, q.code.text) : '');
  }
  function workspace(q, opts, label, tools) {
    const wide = q.type === 'diagram' || q.type === 'match';
    const el = h('div', 'split' + (wide ? ' stacked' : ''),
      '<section class="pane problem" aria-label="Problem">' + problemHTML(q, label, tools) + '</section>' +
      '<section class="pane work" aria-label="Your answer"><div class="pane-head">Your answer</div><div class="answer-host"></div></section>');
    E.render(q, el.querySelector('.answer-host'), opts);
    return el;
  }
  /* side tracker: a numbered map of the set, grouped by module, showing where you are and what is done */
  function tracker(host, qs, cur, o) {
    const groups = [];
    qs.forEach((q, i) => { const g = groups[groups.length - 1]; if (g && g.m === q.module) g.items.push(i); else groups.push({ m: q.module, items: [i] }); });
    const multi = groups.length > 1;
    const done = qs.filter((q, i) => o.done(q, i)).length;
    host.innerHTML = '<div class="tk-head"><h2>Questions</h2><span class="tk-count">' + done + ' / ' + qs.length + '</span></div>' +
      '<div class="tk-bar" role="progressbar" aria-label="' + o.doneWord + '" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-valuenow="' + done + '"><i style="width:' + (qs.length ? done / qs.length * 100 : 0) + '%"></i></div>' +
      '<p class="tk-sum">' + o.summary + '</p><div class="tk-groups">' + groups.map(g =>
        (multi ? '<p class="tk-group mod-' + g.m + '"><span class="mod-code">' + MOD[g.m].code + '</span>' + esc(MOD[g.m].title) + '</p>' : '') +
        '<div class="qgrid">' + g.items.map(i => {
          const c = o.state(qs[i], i);
          return '<button type="button" class="qn ' + c.cls + (i === cur ? ' current' : '') + '" data-i="' + i + '"' + (i === cur ? ' aria-current="step"' : '') +
            ' aria-label="Question ' + (i + 1) + (c.label ? ', ' + c.label : '') + '">' + (i + 1) + '</button>';
        }).join('') + '</div>').join('') + '</div>' +
      '<ul class="legend">' + o.legend.map(l => '<li><span class="sw qn ' + l[0] + '" aria-hidden="true"></span>' + l[1] + '</li>').join('') + '</ul>' + (o.foot || '');
    host.querySelectorAll('.qn[data-i]').forEach(b => { b.onclick = () => o.go(+b.dataset.i); });
    // keep the current number visible when the tracker is a sideways strip (phones)
    const strip = host.querySelector('.tk-groups'), here = host.querySelector('.qn.current');
    if (strip && here && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = here.offsetLeft - strip.clientWidth / 2 + here.offsetWidth / 2;
  }
  const dock = inner => '<div class="dock">' + inner + '</div>';

  function feedbackHTML(q, g) {
    let verdict = g.correct ? 'Correct' : g.score > 0 ? 'Partly correct (' + pct(g.score) + ')' : 'Not quite';
    if (q.type === 'essay') verdict = (g.correct ? 'Good answer: ' : 'Needs more: ') + 'covers ' + g.marks.filter(Boolean).length + ' of ' + q.keywords.length + ' key ideas';
    return '<div class="feedback ' + (g.correct ? 'ok' : g.score > 0 ? 'part' : 'bad') + '" role="status"><h3>' + verdict + '</h3>' +
      '<p>' + md(q.explanation) + '</p><div class="solution"><h4>' + (q.type === 'essay' ? 'Model answer' : 'Correct answer') + '</h4>' + E.solutionHTML(q) + '</div></div>';
  }

  /* ---------- picking questions for exams ---------- */
  function pickSpread(pool, n, seed) {
    const groups = {};
    pool.forEach(q => { (groups[q.module + q.topic] = groups[q.module + q.topic] || []).push(q); });
    const lists = E.shuffle(Object.values(groups).map((g, i) => E.shuffle(g, seed + i)), seed);
    const out = [];
    for (let round = 0; out.length < n && lists.some(l => l.length > round); round++)
      lists.forEach(l => { if (out.length < n && l[round]) out.push(l[round]); });
    return out;
  }
  function startExam(kind, cfg) {
    const seed = String(Date.now());
    let qs = [], title, min;
    if (kind === 'final') {
      T.modules.forEach(m => { qs = qs.concat(pickSpread(modQs(m.id), FINAL.perModule, seed + m.id)); });
      title = 'Final mock exam'; min = FINAL.min;
    } else if (MOD[kind]) {
      qs = pickSpread(modQs(kind), MOD_EXAM.n, seed);
      title = MOD[kind].code + ' module exam'; min = MOD_EXAM.min;
    } else {
      const pool = T.questions.filter(q => cfg.mods.includes(q.module) && (cfg.essays || q.type !== 'essay') && (!cfg.cases || q.scenario));
      qs = pickSpread(pool, cfg.n, seed);
      qs.sort((a, b) => a.module.localeCompare(b.module));
      title = 'Custom exam'; min = cfg.min;
    }
    if (!qs.length) return;
    S.exam = { id: seed, kind, title, qids: qs.map(q => q.id), resp: {}, flags: {}, cur: 0, started: Date.now(), limit: min * 60 };
    save();
    location.hash = '#/exam/run';
  }
  function submitExam() {
    const ex = S.exam; if (!ex) return;
    clearInterval(ticker);
    let got = 0, max = 0;
    const byMod = {}, byType = {}, scores = {};
    ex.qids.forEach(id => {
      const q = Q[id]; if (!q) return;
      const g = E.grade(q, ex.resp[id]), w = E.weight(q);
      scores[id] = g.score;
      got += w * g.score; max += w;
      (byMod[q.module] = byMod[q.module] || [0, 0]); byMod[q.module][0] += w * g.score; byMod[q.module][1] += w;
      (byType[q.type] = byType[q.type] || [0, 0]); byType[q.type][0] += g.correct ? 1 : 0; byType[q.type][1] += 1;
      recordAnswer(q, g);
    });
    const p = max ? got / max : 0;
    const rec = { id: ex.id, kind: ex.kind, title: ex.title, date: Date.now(), secs: (Date.now() - ex.started) / 1000,
      qids: ex.qids, resp: ex.resp, scores, pct: p, score: Math.round(p * 1000), byMod, byType };
    S.history.unshift(rec);
    S.history = S.history.slice(0, 25);
    if (MOD[ex.kind]) {
      const prev = S.modExam[ex.kind];
      if (!prev || p > prev.best) S.modExam[ex.kind] = { best: p, date: rec.date };
    }
    if (ex.kind === 'final' && (!S.final || rec.score > S.final.score)) S.final = { score: rec.score, date: rec.date };
    S.exam = null;
    save();
    location.hash = '#/result/' + rec.id;
  }

  /* ---------- views ---------- */
  function nextStep() {
    for (const m of T.modules) for (let i = 0; i < m.topics.length; i++)
      if (!topicDone(m.id, i)) return { kind: 'lesson', m, i, href: '#/lesson/' + m.id + '/' + i, label: 'Continue with ' + m.code + ': ' + m.topics[i] };
    for (const m of T.modules) if (!modPassed(m.id)) return { kind: 'exam', m, href: '#/m/' + m.id, label: 'Take the ' + m.code + ' module exam' };
    return { kind: 'final', href: '#/exam', label: 'Take the final mock exam' };
  }

  function metroMap() {
    const rows = T.modules.length, top = 46, gap = 82, endX = 740, termX = 860;
    const midY = top + (rows - 1) * gap / 2;
    let s = '<svg class="metro" viewBox="0 0 1000 ' + (top + (rows - 1) * gap + 50) + '" role="img" aria-label="Route map of the four modules">';
    T.modules.forEach((m, r) => {
      const y = top + r * gap, n = m.topics.length, step = (endX - 60) / n;
      s += '<path class="metro-line line-' + m.id + '" d="M24,' + y + ' L' + endX + ',' + y + ' C' + (endX + 70) + ',' + y + ' ' + (endX + 70) + ',' + midY + ' ' + termX + ',' + midY + '"/>';
      s += '<text class="metro-name" x="24" y="' + (y - 16) + '">' + esc(m.code + '  ' + m.title) + '</text>';
      m.topics.forEach((t, i) => {
        const x = 40 + i * step;
        s += '<a href="#/lesson/' + m.id + '/' + i + '" class="stn' + (topicDone(m.id, i) ? ' done' : '') + ' stn-' + m.id + '"><title>' + esc(m.code + ' topic ' + (i + 1) + ': ' + t) + '</title>' +
          '<circle cx="' + x + '" cy="' + y + '" r="8"/><text x="' + x + '" y="' + (y + 24) + '">' + (i + 1) + '</text></a>';
      });
      s += '<a href="#/m/' + m.id + '" class="stn exam-stn' + (modPassed(m.id) ? ' done' : '') + ' stn-' + m.id + '"><title>' + esc(m.code + ' module exam') + '</title>' +
        '<rect x="' + (endX - 10) + '" y="' + (y - 10) + '" width="20" height="20" rx="4"/><text x="' + endX + '" y="' + (y + 26) + '">Exam</text></a>';
    });
    s += '<a href="#/exam" class="terminal' + (S.final ? ' done' : '') + '"><title>Final mock exam</title><circle cx="' + termX + '" cy="' + midY + '" r="16"/>' +
      '<circle class="inner" cx="' + termX + '" cy="' + midY + '" r="7"/><text x="' + (termX + 26) + '" y="' + (midY + 5) + '">Final mock exam</text></a>';
    return s + '</svg>';
  }

  function nextStopPanel(ns) {
    const solved = Object.keys(S.solved).filter(id => Q[id]).length;
    const certs = T.modules.filter(m => modPassed(m.id)).length;
    const topics = T.modules.reduce((a, m) => a + m.topics.length, 0), passed = T.modules.reduce((a, m) => a + topicsDone(m.id), 0);
    let body;
    if (ns.kind === 'lesson') {
      body = '<p class="ns-where">' + ns.m.code + ' ' + esc(ns.m.title) + ', topic ' + (ns.i + 1) + ' of ' + ns.m.topics.length + '</p>' +
        '<p class="ns-title">' + esc(ns.m.topics[ns.i]) + '</p><p class="muted">Read the lesson, then answer ' + topicQs(ns.m.id, ns.i).length + ' practice questions.</p>' +
        '<a class="btn primary" href="' + ns.href + '">' + (passed ? 'Continue' : 'Start the first lesson') + E.icon('arrow') + '</a>';
    } else if (ns.kind === 'exam') {
      body = '<p class="ns-where">' + ns.m.code + ' ' + esc(ns.m.title) + '</p><p class="ns-title">Module exam</p><p class="muted">Every topic is passed. Score 70% to earn the certificate.</p>' +
        '<a class="btn primary" href="' + ns.href + '">Go to the exam' + E.icon('arrow') + '</a>';
    } else {
      body = '<p class="ns-title">Final mock exam</p><p class="muted">All four module certificates earned. Sit the 60-question exam scored out of 1000.</p>' +
        '<a class="btn primary" href="#/exam">Go to exams' + E.icon('arrow') + '</a>';
    }
    return '<aside class="next-stop' + (ns.m ? ' mod-' + ns.m.id : '') + '" aria-labelledby="ns-h"><h2 id="ns-h">Next stop</h2>' + body +
      '<p class="ns-progress">You have passed ' + passed + ' of ' + topics + ' topics, solved ' + solved + ' of ' + T.questions.length + ' questions and earned ' + certs + ' of ' + T.modules.length + ' module certificates.</p>' +
      (S.name ? '' : '<label class="field ns-name">Your name, for greetings and certificates<input data-hname autocomplete="name" placeholder="Juan Dela Cruz"></label>') + '</aside>';
  }

  function viewHome() {
    const total = T.questions.length;
    const ns = nextStep();
    app.innerHTML =
      '<section class="hero"><div class="hero-text"><h1>Review for TOPCIT, one stop at a time.</h1>' +
      '<p class="lede">' + (S.name ? 'Welcome back, ' + esc(S.name.split(' ')[0]) + '. ' : '') + 'A guided reviewer for the four technical areas of the TOPCIT exam. Read a short lesson for each topic, pass its practice set, ' +
      'earn a certificate for each module, then sit a full mock exam scored out of 1000.</p>' +
      '<div class="actions"><a class="btn" href="#/practice">Browse all ' + total + ' questions</a><a class="btn ghost" href="#/exam">See the exams</a></div></div>' +
      nextStopPanel(ns) + '</section>' +
      '<section class="map-wrap" aria-labelledby="route-h"><h2 id="route-h">Your route</h2><p class="muted">Each line is a module and each stop is a topic. Filled stops are topics you have passed; select a stop to open its lesson. All four lines end at the final mock exam.</p>' +
      '<div class="metro-scroll">' + metroMap() + '</div></section>' +
      '<section aria-labelledby="how-h"><h2 id="how-h">How the path works</h2><ol class="steps">' +
      '<li><b>Read the lesson.</b> Each topic opens with a short reviewer: summary, key points, terms and an exam tip.</li>' +
      '<li><b>Pass the topic practice.</b> Answer the set one question at a time and score 70% or more to pass the stop.</li>' +
      '<li><b>Pass the module exam.</b> When every topic in a module is passed, take its 20-question timed exam. 70% earns the module certificate.</li>' +
      '<li><b>Sit the final mock exam.</b> 60 questions across all four modules, scored out of 1000 and placed in TOPCIT levels 1 to 5.</li></ol></section>' +
      '<section aria-labelledby="mods-h"><h2 id="mods-h">Modules</h2><div class="mod-grid">' +
      T.modules.map(m => {
        const d = topicsDone(m.id);
        return '<a class="mod-card mod-' + m.id + '" href="#/m/' + m.id + '"><h3><span class="mod-code">' + m.code + '</span>' + esc(m.title) + '</h3>' +
          '<p>' + esc(m.desc) + '</p><p class="muted small">' + m.topics.length + ' topics, ' + modQs(m.id).length + ' questions</p>' +
          bar(d / m.topics.length, m.id) + '<p class="small">' + (modPassed(m.id) ? 'Certificate earned' : d + ' of ' + m.topics.length + ' topics passed') + '</p></a>';
      }).join('') + '</div></section>' +
      '<section aria-labelledby="types-h"><h2 id="types-h">Question types</h2><p class="muted">The bank mixes the formats TOPCIT uses with hands-on ones.</p><dl class="type-list">' +
      Object.keys(E.TYPE_LABEL).map(t => '<div><dt>' + E.TYPE_LABEL[t] + '</dt><dd>' + T.questions.filter(q => q.type === t).length + ' questions</dd></div>').join('') + '</dl></section>';
    const hn = app.querySelector('[data-hname]');
    if (hn) hn.addEventListener('change', () => { S.name = hn.value.trim(); save(); viewHome(); });
  }

  function viewModule(mid) {
    const m = MOD[mid]; if (!m) return viewNotFound();
    const d = topicsDone(mid), ready = modReady(mid), ex = S.modExam[mid];
    const firstOpen = m.topics.findIndex((_, i) => !topicDone(mid, i));
    app.innerHTML =
      '<p class="crumbs"><a href="#/">Home</a> / ' + m.code + '</p>' +
      '<header class="mod-head mod-' + mid + '"><h1><span class="mod-code">' + m.code + '</span>' + esc(m.title) + '</h1><p class="lede">' + esc(m.desc) + '</p>' +
      bar(d / m.topics.length, mid) + '<p class="small">' + d + ' of ' + m.topics.length + ' topics passed</p></header>' +
      '<ol class="route mod-' + mid + '">' + m.topics.map((t, i) => {
        const best = topicBest(mid, i), n = topicQs(mid, i).length, done = topicDone(mid, i), next = i === firstOpen;
        return '<li class="stop' + (done ? ' done' : '') + (next ? ' next' : '') + '"><span class="stop-dot" aria-hidden="true">' + (done ? E.icon('check') : i + 1) + '</span>' +
          '<a href="#/lesson/' + mid + '/' + i + '"' + (next ? ' aria-describedby="next-up"' : '') + '><span class="stop-title">' + esc(t) + (next ? ' <span class="badge" id="next-up">Next up</span>' : '') + '</span>' +
          '<span class="stop-meta">Topic ' + (i + 1) + ' of ' + m.topics.length + ', ' + n + ' practice questions' + (done ? ', passed with ' + pct(best) : best ? ', best score ' + pct(best) : '') + '</span></a></li>';
      }).join('') +
      '<li class="stop stop-exam' + (modPassed(mid) ? ' done' : '') + '"><span class="stop-dot" aria-hidden="true">' + (modPassed(mid) ? E.icon('check') : ready ? E.icon('flag') : E.icon('lock')) + '</span><div><span class="stop-title">' + m.code + ' module exam</span>' +
      '<span class="stop-meta">' + MOD_EXAM.n + ' questions from every topic, ' + MOD_EXAM.min + ' minutes, pass at 70%' + (ex ? '. Best score ' + pct(ex.best) : '') + '</span>' +
      '<div class="actions">' + (ready ? '<button class="btn primary" data-start>Start module exam</button>' : '<button class="btn" disabled>Pass every topic to unlock</button>') +
      (modPassed(mid) ? '<a class="btn" href="#/cert/' + mid + '">View certificate</a>' : '') + '</div></div></li></ol>';
    const b = app.querySelector('[data-start]');
    if (b) b.onclick = () => confirmStart(mid);
  }

  function confirmStart(kind) {
    const go = () => startExam(kind);
    if (S.exam) modal('Replace the test in progress?', 'You have an unfinished test (' + esc(S.exam.title) + '). Starting a new one discards it.', 'Start new test', go, 'Keep it');
    else go();
  }

  function lessonNav(mid, ti) {
    const m = MOD[mid];
    const passed = m.topics.filter((t, i) => topicDone(mid, i)).length;
    return '<nav class="side mod-' + mid + '" aria-label="' + esc(m.code) + ' topics"><p class="side-title"><a href="#/m/' + mid + '"><span class="mod-code">' + m.code + '</span>' + esc(m.title) + '</a></p>' +
      '<p class="side-meta">' + passed + ' of ' + m.topics.length + ' topics passed</p><ol class="mini-route">' +
      m.topics.map((t, i) => '<li class="' + (topicDone(mid, i) ? 'done' : '') + (i === ti ? ' here' : '') + '"><a href="#/lesson/' + mid + '/' + i + '"' + (i === ti ? ' aria-current="page"' : '') + '>' +
        esc(t) + (topicDone(mid, i) ? '<span class="sr"> (passed)</span>' : '') + '</a></li>').join('') +
      '<li class="exam' + (modPassed(mid) ? ' done' : '') + '"><a href="#/m/' + mid + '">Module exam' + (modPassed(mid) ? '<span class="sr"> (passed)</span>' : '') + '</a></li></ol></nav>';
  }

  function viewLesson(mid, ti) {
    const m = MOD[mid]; if (!m || !m.topics[ti]) return viewNotFound();
    const n = m.notes[ti], qs = topicQs(mid, ti), best = topicBest(mid, ti);
    const prev = ti > 0 ? '<a class="btn" href="#/lesson/' + mid + '/' + (ti - 1) + '">Previous topic</a>' : '';
    const next = ti < m.topics.length - 1 ? '<a class="btn" href="#/lesson/' + mid + '/' + (ti + 1) + '">Next topic</a>' : '<a class="btn" href="#/m/' + mid + '">Go to module exam</a>';
    app.innerHTML = '<div class="with-side">' + lessonNav(mid, ti) + '<article class="lesson mod-' + mid + '">' +
      '<p class="crumbs"><a href="#/">Home</a> / <a href="#/m/' + mid + '">' + m.code + '</a> / Topic ' + (ti + 1) + ' of ' + m.topics.length + '</p>' +
      '<h1>' + esc(m.topics[ti]) + '</h1>' +
      '<div class="lesson-meta"><span>About ' + Math.max(1, Math.round(E.plain([n.summary].concat(n.points, n.terms.map(t => t.join(' ')), [n.tip]).join(' ')).split(/\s+/).length / 200)) + ' min read</span>' +
      '<span>' + qs.length + ' practice questions</span>' + (best ? '<span class="' + (best >= PASS ? 'ok' : '') + '">Best ' + pct(best) + (best >= PASS ? ', passed' : '') + '</span>' : '') +
      '<a class="btn small" href="#/lesson/' + mid + '/' + ti + '/quiz">Skip to practice' + E.icon('arrow') + '</a></div>' +
      '<p class="lede">' + md(n.summary) + '</p>' +
      '<h2>Key points</h2><ul class="points">' + n.points.map(p => '<li>' + md(p) + '</li>').join('') + '</ul>' +
      '<h2>Terms to know</h2><dl class="terms">' + n.terms.map(t => '<div><dt>' + md(t[0]) + '</dt><dd>' + md(t[1]) + '</dd></div>').join('') + '</dl>' +
      '<aside class="tip"><h2>Exam tip</h2><p>' + md(n.tip) + '</p></aside>' +
      '<div class="lesson-cta"><div><h2>Topic practice</h2><p>' + qs.length + ' questions, one at a time with instant feedback. Score 70% or more to pass this topic.' +
      (best ? ' Your best so far: ' + pct(best) + (best >= PASS ? ' (passed)' : '') + '.' : '') + '</p><ul class="type-chips">' +
      [...new Set(qs.map(q => q.type))].map(t => '<li>' + E.TYPE_LABEL[t] + '</li>').join('') + '</ul></div>' +
      '<a class="btn primary" href="#/lesson/' + mid + '/' + ti + '/quiz">' + (best ? 'Practice again' : 'Start practice') + '</a></div>' +
      '<div class="actions pager">' + prev + next + '</div></article></div>';
  }

  function viewTopicQuiz(mid, ti) {
    const m = MOD[mid]; if (!m || !m.topics[ti]) return viewNotFound();
    const qs = topicQs(mid, ti);
    const st = { i: 0, resp: {}, results: {}, done: false };
    // the next question still to answer, looking forward first and then wrapping around
    const nextOpen = from => { for (let k = 1; k <= qs.length; k++) { const j = (from + k) % qs.length; if (!st.results[qs[j].id]) return j; } return -1; };
    function draw(focusNext) {
      if (st.done) return summary();
      const q = qs[st.i], res = st.results[q.id], checked = !!res;
      const left = nextOpen(st.i);
      app.innerHTML = '<p class="crumbs"><a href="#/">Home</a> / <a href="#/m/' + mid + '">' + m.code + '</a> / <a href="#/lesson/' + mid + '/' + ti + '">' + esc(m.topics[ti]) + '</a> / Practice</p>' +
        '<div class="runner"><aside class="tracker" aria-label="Question tracker"></aside><div class="run-main"><h1 class="run-title">' + esc(m.topics[ti]) + '</h1></div></div>';
      const counts = { correct: 0, 'partly right': 0, wrong: 0, skipped: 0 };
      qs.forEach(x => { const r = st.results[x.id]; if (r) counts[r.skipped ? 'skipped' : r.correct ? 'correct' : r.score > 0 ? 'partly right' : 'wrong']++; });
      const togo = qs.filter(x => !st.results[x.id]).length;
      const sumText = Object.keys(counts).filter(k => counts[k]).map(k => counts[k] + ' ' + k).concat(togo ? [togo + ' to go'] : []).join(', ');
      tracker(app.querySelector('.tracker'), qs, st.i, {
        done: x => !!st.results[x.id], doneWord: 'Questions checked',
        summary: sumText,
        state: x => { const r = st.results[x.id]; if (!r) return { cls: E.isAnswered(x, st.resp[x.id]) ? 'answered' : '', label: 'not checked' };
          return r.skipped ? { cls: 'skipped', label: 'skipped' } : r.correct ? { cls: 'ok', label: 'correct' } : r.score > 0 ? { cls: 'part', label: 'partly right' } : { cls: 'bad', label: 'wrong' }; },
        legend: [['current', 'Current'], ['ok', 'Correct'], ['part', 'Partly right'], ['bad', 'Wrong'], ['skipped', 'Skipped'], ['', 'Not checked']],
        go: i => { st.i = i; draw(); }
      });
      const main = app.querySelector('.run-main');
      main.appendChild(workspace(q, { response: st.resp[q.id], reveal: checked, seed: 'p', onChange: r => { st.resp[q.id] = r; },
        onEnter: () => { if (!checked) check(); } }, 'Question ' + (st.i + 1) + ' of ' + qs.length));
      const bar2 = h('div', 'action-bar');
      keyHandler = e => choiceKey(e) || enterKey(e, '[data-check], [data-next]');
      const prev = '<button class="btn ghost" data-prev' + (st.i === 0 ? ' disabled' : '') + '>Previous</button>';
      if (!checked) {
        bar2.innerHTML = dock(prev + '<button class="btn ghost" data-skip>Skip</button><span class="spacer"></span><button class="btn primary" data-check>Check answer</button>') + kbdHint(q);
        bar2.querySelector('[data-check]').onclick = check;
        bar2.querySelector('[data-skip]').onclick = () => { st.results[q.id] = { score: 0, correct: false, skipped: true }; advance(); };
      } else {
        bar2.innerHTML = feedbackHTML(q, E.grade(q, st.resp[q.id])) +
          dock(prev + '<span class="spacer"></span><button class="btn primary" data-next>' + (left < 0 ? 'See results' : 'Next question') + '</button>');
        bar2.querySelector('[data-next]').onclick = advance;
      }
      bar2.querySelector('[data-prev]').onclick = () => { st.i--; draw(); };
      main.appendChild(bar2);
      const f = bar2.querySelector('.feedback');
      if (f && focusNext) { f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); bar2.querySelector('[data-next]').focus({ preventScroll: true }); }
      else window.scrollTo(0, 0);
    }
    function advance() { const j = nextOpen(st.i); if (j < 0) st.done = true; else st.i = j; draw(); }
    function check() {
      const q = qs[st.i];
      if (!E.isAnswered(q, st.resp[q.id])) {
        const d = app.querySelector('.dock');
        if (!d.querySelector('.need')) d.insertBefore(h('p', 'need', 'Answer first, or press Skip.'), d.querySelector('.spacer'));
        return;
      }
      const g = E.grade(q, st.resp[q.id]);
      st.results[q.id] = g; recordAnswer(q, g); save();
      draw(true);
    }
    function summary() {
      const total = qs.reduce((a, q) => a + (st.results[q.id] ? st.results[q.id].score : 0), 0);
      const p = qs.length ? total / qs.length : 0;
      const key = mid + ':' + ti;
      if (p > (S.topics[key] || 0)) S.topics[key] = p;
      save();
      const passed = p >= PASS;
      const nextHref = ti < m.topics.length - 1 ? '#/lesson/' + mid + '/' + (ti + 1) : '#/m/' + mid;
      app.innerHTML = '<p class="crumbs"><a href="#/">Home</a> / <a href="#/m/' + mid + '">' + m.code + '</a> / ' + esc(m.topics[ti]) + '</p>' +
        '<section class="result-head ' + (passed ? 'ok' : 'bad') + '"><h1>' + (passed ? 'Topic passed' : 'Not passed yet') + '</h1>' +
        '<p class="big">' + pct(p) + '</p><p>' + (passed ? 'This stop is marked as passed on your route.' : 'You need 70% to pass. Reread the lesson, then try again.') + '</p>' +
        '<div class="actions"><a class="btn' + (passed ? ' primary' : '') + '" href="' + nextHref + '">' + (ti < m.topics.length - 1 ? 'Next topic' : 'Back to module') + '</a>' +
        '<button class="btn' + (passed ? '' : ' primary') + '" data-retry>Practice again</button><a class="btn" href="#/lesson/' + mid + '/' + ti + '">Reread lesson</a></div></section>' +
        '<h2>Your answers</h2><ol class="review-list">' + qs.map(q => {
          const r = st.results[q.id] || { score: 0, correct: false };
          return '<li class="' + (r.correct ? 'ok' : 'bad') + '"><a href="#/q/' + q.id + '">' + esc(snippet(q.prompt, 110)) + '</a><span>' + pct(r.score) + '</span></li>';
        }).join('') + '</ol>';
      app.querySelector('[data-retry]').onclick = () => { st.i = 0; st.resp = {}; st.results = {}; st.done = false; draw(); };
    }
    draw();
  }

  /* practice list (HackerRank-style problem table) */
  const PF_DEFAULT = () => ({ mods: T.modules.map(m => m.id), type: '', diff: '', status: '', kind: '', text: '' });
  let PF = PF_DEFAULT();
  let lastList = [];
  const statusOf = id => S.solved[id] ? 'solved' : S.wrong[id] ? 'missed' : 'new';
  function viewPractice() {
    const sel = (name, opts, val) => '<select data-f="' + name + '">' + opts.map(o => '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
    const solvedPts = T.questions.filter(q => S.solved[q.id]).reduce((a, q) => a + E.points(q), 0);
    app.innerHTML = '<div class="practice"><aside class="filters" aria-label="Filters"><h2>Filter</h2>' +
      '<label class="field">Search<input type="search" data-f="text" value="' + esc(PF.text) + '" placeholder="Word in the question"></label>' +
      '<fieldset><legend>Module</legend>' + T.modules.map(m => '<label class="check"><input type="checkbox" data-mod="' + m.id + '"' + (PF.mods.includes(m.id) ? ' checked' : '') + '> ' + m.code + ' ' + esc(m.title) + '</label>').join('') + '</fieldset>' +
      '<label class="field">Type' + sel('type', [['', 'All types']].concat(Object.keys(E.TYPE_LABEL).map(t => [t, E.TYPE_LABEL[t]])), PF.type) + '</label>' +
      '<label class="field">Difficulty' + sel('diff', [['', 'All'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']], PF.diff) + '</label>' +
      '<label class="field">Status' + sel('status', [['', 'All'], ['new', 'Not tried'], ['missed', 'Missed'], ['solved', 'Solved']], PF.status) + '</label>' +
      '<label class="field">Kind' + sel('kind', [['', 'All'], ['case', 'Real-world cases'], ['concept', 'Concepts']], PF.kind) + '</label>' +
      '<button type="button" class="btn ghost small" data-clear>Clear filters</button></aside><section class="problems"><div class="problems-head"><h1>Practice</h1><p class="muted">' + Object.keys(S.solved).length + ' of ' + T.questions.length + ' solved, ' + solvedPts + ' points earned</p>' +
      '<button type="button" class="btn small" data-random>Random unsolved question</button></div>' +
      '<div class="table-wrap"><table class="ptable"><thead><tr><th scope="col"><span class="sr">Status</span></th><th scope="col">Problem</th><th scope="col">Type</th><th scope="col">Difficulty</th><th scope="col">Points</th></tr></thead><tbody></tbody></table></div><p class="muted" data-count></p></section></div>';
    const tbody = app.querySelector('tbody');
    function fill() {
      const t = PF.text.trim().toLowerCase();
      const list = T.questions.filter(q => PF.mods.includes(q.module) && (!PF.type || q.type === PF.type) && (!PF.diff || q.difficulty === PF.diff) &&
        (!PF.status || statusOf(q.id) === PF.status) && (!PF.kind || (PF.kind === 'case') === !!q.scenario) && (!t || (q.prompt + ' ' + q.topic + ' ' + (q.scenario || '')).toLowerCase().includes(t)));
      lastList = list.map(q => q.id);
      tbody.innerHTML = list.map(q => {
        const s = statusOf(q.id);
        return '<tr class="st-' + s + '"><td class="st" title="' + cap(s === 'new' ? 'not tried' : s) + '">' + (s === 'solved' ? E.icon('check') : s === 'missed' ? E.icon('x') : '') + '</td>' +
          '<td><a href="#/q/' + q.id + '">' + esc(snippet(q.prompt, 96)) + '</a><span class="sub"><span class="tag tag-' + q.module + '">' + MOD[q.module].code + '</span> ' + esc(q.topic) + (q.scenario ? '<span class="tag case">Real-world case</span>' : '') + '</span></td>' +
          '<td>' + E.TYPE_LABEL[q.type] + '</td><td class="diff-' + q.difficulty + '">' + cap(q.difficulty) + '</td><td>' + E.points(q) + '</td></tr>';
      }).join('') || '<tr><td colspan="5" class="empty">No questions match these filters. Clear a filter to see more.</td></tr>';
      app.querySelector('[data-count]').textContent = 'Showing ' + list.length + ' of ' + T.questions.length + ' questions.';
      tbody.querySelectorAll('tr').forEach(tr => {
        const a = tr.querySelector('a'); if (!a) return;
        tr.classList.add('row-link');
        tr.addEventListener('click', e => { if (!e.target.closest('a')) location.hash = a.getAttribute('href'); });
      });
    }
    app.querySelectorAll('[data-f]').forEach(el => el.addEventListener('input', () => { PF[el.dataset.f] = el.value; fill(); }));
    app.querySelectorAll('[data-mod]').forEach(el => el.addEventListener('change', () => {
      PF.mods = [...app.querySelectorAll('[data-mod]:checked')].map(x => x.dataset.mod); fill();
    }));
    app.querySelector('[data-clear]').onclick = () => { PF = PF_DEFAULT(); viewPractice(); };
    app.querySelector('[data-random]').onclick = () => {
      const pool = lastList.filter(id => !S.solved[id]), from = pool.length ? pool : lastList;
      if (from.length) location.hash = '#/q/' + from[Math.floor(Math.random() * from.length)];
    };
    fill();
  }

  function viewSolve(qid) {
    const q = Q[qid]; if (!q) return viewNotFound();
    if (!lastList.includes(qid)) lastList = T.questions.map(x => x.id);
    const idx = lastList.indexOf(qid);
    const st = { resp: null, checked: false };
    function draw() {
      const g = st.checked ? E.grade(q, st.resp) : null;
      app.innerHTML = '<p class="crumbs"><a href="#/practice">Practice</a> / ' + MOD[q.module].code + ' / ' + esc(q.topic) + '</p><h1 class="sr-only">Question ' + esc(q.id) + '</h1>';
      app.appendChild(workspace(q, { response: st.resp, reveal: st.checked, seed: 'p', onChange: r => { st.resp = r; }, onEnter: () => { if (!st.checked) check(); } },
        'Problem ' + (idx + 1) + ' of ' + lastList.length));
      const b = h('div', 'action-bar');
      const prevA = idx > 0 ? '<a class="btn ghost" href="#/q/' + lastList[idx - 1] + '">Previous</a>' : '';
      const nextA = cls => idx < lastList.length - 1 ? '<a class="btn ' + cls + '" data-nextp href="#/q/' + lastList[idx + 1] + '">Next problem</a>' : '';
      keyHandler = e => choiceKey(e) || enterKey(e, '[data-check], [data-nextp]');
      if (!st.checked) {
        b.innerHTML = dock(prevA + '<span class="spacer"></span>' + nextA('ghost') + '<button class="btn primary" data-check>Check answer</button>') + kbdHint(q);
        b.querySelector('[data-check]').onclick = check;
      } else {
        b.innerHTML = feedbackHTML(q, g) + dock(prevA + '<span class="spacer"></span><button class="btn" data-again>Try again</button>' + nextA('primary'));
        b.querySelector('[data-again]').onclick = () => { st.resp = null; st.checked = false; draw(); };
      }
      app.appendChild(b);
      const fb = b.querySelector('.feedback');
      if (fb) { fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); (b.querySelector('[data-nextp]') || b.querySelector('[data-again]')).focus({ preventScroll: true }); }
    }
    function check() {
      if (!E.isAnswered(q, st.resp)) {
        const bar3 = app.querySelector('.action-bar');
        if (!bar3.querySelector('.need')) bar3.appendChild(h('p', 'need', 'Answer the question first.'));
        return;
      }
      recordAnswer(q, E.grade(q, st.resp)); save();
      st.checked = true; draw();
    }
    draw();
  }

  /* exams */
  function viewExamHub() {
    const modRows = T.modules.map(m => {
      const ex = S.modExam[m.id], ready = modReady(m.id);
      return '<li class="exam-row mod-' + m.id + '"><div><h3><span class="mod-code">' + m.code + '</span>' + esc(m.title) + '</h3><p class="muted">' +
        (ex ? 'Best score ' + pct(ex.best) + (ex.best >= PASS ? ', certificate earned' : ', not passed yet') : ready ? 'Ready to take' : topicsDone(m.id) + ' of ' + m.topics.length + ' topics passed') + '</p></div>' +
        '<div class="actions">' + (ready ? '<button class="btn' + (modPassed(m.id) ? '' : ' primary') + '" data-start="' + m.id + '">' + (ex ? 'Retake' : 'Start') + '</button>' : '<a class="btn" href="#/m/' + m.id + '">Finish topics first</a>') +
        (modPassed(m.id) ? '<a class="btn ghost" href="#/cert/' + m.id + '">Certificate</a>' : '') + '</div></li>';
    }).join('');
    app.innerHTML = '<h1>Exams</h1>' +
      (S.exam ? '<div class="notice"><p>You have an unfinished test: <b>' + esc(S.exam.title) + '</b>.</p><a class="btn primary" href="#/exam/run">Resume test</a></div>' : '') +
      '<section class="final-card"><div><h2>Final mock exam</h2><p>' + FINAL.perModule * T.modules.length + ' questions, ' + FINAL.perModule + ' from each module in TOPCIT order, all question types. ' +
      FINAL.min + ' minutes. Scored out of 1000 and placed in TOPCIT levels 1 to 5.</p>' +
      (S.final ? '<p class="muted">Best: ' + S.final.score + ' of 1000, Level ' + E.levelOf(S.final.score).level + ' (' + E.levelOf(S.final.score).name + ')</p>' : '') + '</div>' +
      '<div class="actions">' + (finalReady() ? '<button class="btn primary" data-start="final">' + (S.final ? 'Retake final exam' : 'Start final exam') + '</button>' : '<button class="btn" disabled>Earn all four module certificates to unlock</button>') +
      (S.final ? '<a class="btn" href="#/cert/final">Certificate</a>' : '') + '</div></section>' +
      '<h2>Module exams</h2><p class="muted">' + MOD_EXAM.n + ' questions drawn from every topic of the module, ' + MOD_EXAM.min + ' minutes, pass at 70%.</p><ul class="exam-list">' + modRows + '</ul>' +
      '<h2>Custom exam</h2><form class="custom" data-custom><fieldset><legend>Modules</legend>' + T.modules.map(m => '<label class="check"><input type="checkbox" name="mod" value="' + m.id + '" checked> ' + m.code + ' ' + esc(m.title) + '</label>').join('') + '</fieldset>' +
      '<div class="custom-opts"><label class="field">Questions<select name="n"><option>10</option><option selected>20</option><option>30</option><option>40</option><option>60</option></select></label>' +
      '<label class="field">Time limit<select name="min"><option value="0">No limit</option><option value="15">15 minutes</option><option value="30" selected>30 minutes</option><option value="60">60 minutes</option><option value="90">90 minutes</option></select></label>' +
      '<label class="check"><input type="checkbox" name="essays" checked> Include case analysis (essay) questions</label>' +
      '<label class="check"><input type="checkbox" name="cases"> Only questions with a real-world case</label>' +
      '<button class="btn primary" type="submit">Start custom exam</button><p class="need" hidden>Choose at least one module.</p></div></form>' +
      (S.unlockAll ? '' : '<p class="muted small">Teachers checking the site can unlock every exam under <a href="#/progress">Progress, settings</a>.</p>') +
      historyTable();
    app.querySelectorAll('[data-start]').forEach(b => { b.onclick = () => confirmStart(b.dataset.start); });
    app.querySelector('[data-custom]').onsubmit = e => {
      e.preventDefault();
      const f = e.target, mods = [...f.querySelectorAll('[name=mod]:checked')].map(x => x.value);
      if (!mods.length) { f.querySelector('.need').hidden = false; return; }
      const cfg = { mods, n: +f.n.value, min: +f.min.value, essays: f.essays.checked, cases: f.cases.checked };
      const go = () => startExam('custom', cfg);
      if (S.exam) modal('Replace the test in progress?', 'Starting a new test discards your unfinished one.', 'Start new test', go, 'Keep it'); else go();
    };
  }
  function historyTable() {
    if (!S.history.length) return '';
    return '<h2>Past attempts</h2><div class="table-wrap"><table class="ptable"><thead><tr><th scope="col">Test</th><th scope="col">Date</th><th scope="col">Score</th><th scope="col">Level</th><th scope="col"><span class="sr">Review</span></th></tr></thead><tbody>' +
      S.history.map(r => '<tr><td>' + esc(r.title) + '</td><td>' + fmtDate(r.date) + '</td><td>' + r.score + ' / 1000 (' + pct(r.pct) + ')</td><td>Level ' + E.levelOf(r.score).level + '</td><td><a href="#/result/' + r.id + '">Review</a></td></tr>').join('') +
      '</tbody></table></div>';
  }

  function viewExamRun() {
    const ex = S.exam;
    if (!ex) { location.hash = '#/exam'; return; }
    const qs = ex.qids.map(id => Q[id]).filter(Boolean);
    document.body.classList.add('in-exam');
    app.innerHTML = '<div class="exam"><div class="exam-top"><div><b>' + esc(ex.title) + '</b><span class="muted" data-pos></span></div>' +
      '<div class="timer" data-timer aria-live="off"></div><button class="btn primary" data-finish>Finish test</button></div>' +
      '<div class="exam-body runner"><aside class="tracker" aria-label="Question tracker"></aside><div class="exam-main run-main"></div></div></div>';
    const nav = app.querySelector('.tracker'), main = app.querySelector('.exam-main');
    const answered = q => E.isAnswered(q, ex.resp[q.id]);
    const go = i => { ex.cur = i; save(); drawQ(); };
    // first matching question after the current one, wrapping around
    const seek = test => { for (let k = 1; k <= qs.length; k++) { const j = (ex.cur + k) % qs.length; if (test(qs[j])) return j; } return -1; };
    function drawNav() {
      const done = qs.filter(answered).length, flags = qs.filter(q => ex.flags[q.id]).length, left = qs.length - done;
      tracker(nav, qs, ex.cur, {
        done: answered, doneWord: 'Questions answered',
        summary: done + ' answered, ' + left + ' left' + (flags ? ', ' + flags + ' flagged' : ''),
        state: q => ({ cls: (answered(q) ? 'answered' : '') + (ex.flags[q.id] ? ' flagged' : ''),
          label: (answered(q) ? 'answered' : 'not answered') + (ex.flags[q.id] ? ', flagged' : '') }),
        legend: [['current', 'Current'], ['answered', 'Answered'], ['flagged', 'Flagged'], ['', 'Unanswered']],
        foot: '<div class="tk-jump"><button class="btn small" data-seek="open"' + (left && seek(q => !answered(q)) >= 0 ? '' : ' disabled') + '>Next unanswered' + E.icon('arrow') + '</button>' +
          '<button class="btn small" data-seek="flag"' + (flags && seek(q => ex.flags[q.id]) >= 0 ? '' : ' disabled') + '>Next flagged' + E.icon('arrow') + '</button></div>' +
          '<a class="tk-leave" href="#/exam">Save and leave, resume later</a>',
        go
      });
      nav.querySelector('[data-seek="open"]').onclick = () => { const j = seek(q => !answered(q)); if (j >= 0) go(j); };
      nav.querySelector('[data-seek="flag"]').onclick = () => { const j = seek(q => ex.flags[q.id]); if (j >= 0) go(j); };
      app.querySelector('[data-pos]').textContent = 'Question ' + (ex.cur + 1) + ' of ' + qs.length + ', ' + done + ' answered';
    }
    function drawQ() {
      const q = qs[ex.cur];
      main.innerHTML = '';
      const flagged = !!ex.flags[q.id];
      main.appendChild(workspace(q, { response: ex.resp[q.id], seed: ex.id, onChange: r => { ex.resp[q.id] = r; save(); drawNav(); } }, 'Question ' + (ex.cur + 1) + ' of ' + qs.length,
        '<button type="button" class="flag-btn" data-flag aria-pressed="' + flagged + '">' + E.icon('flag') + (flagged ? 'Flagged for review' : 'Flag for review') + '</button>'));
      const b = h('div', 'action-bar', dock('<button class="btn ghost" data-prev' + (ex.cur === 0 ? ' disabled' : '') + '>Previous</button><span class="spacer"></span>' +
        '<span class="dock-pos">' + (ex.cur + 1) + ' of ' + qs.length + '</span><span class="spacer"></span>' +
        (ex.cur < qs.length - 1 ? '<button class="btn primary" data-next>Next</button>' : '<button class="btn primary" data-fin2>Finish test</button>')) +
        '<p class="kbd-hint">Press <kbd>&larr;</kbd> and <kbd>&rarr;</kbd> to move between questions' + (q.type === 'mcq' || q.type === 'multi' ? ', <kbd>A</kbd> to <kbd>' + String.fromCharCode(64 + q.choices.length) + '</kbd> to choose' : '') + '.</p>');
      b.querySelector('[data-prev]').onclick = () => { ex.cur--; save(); drawQ(); };
      main.querySelector('[data-flag]').onclick = () => { ex.flags[q.id] = !ex.flags[q.id]; save(); drawQ(); main.querySelector('[data-flag]').focus(); };
      const nx = b.querySelector('[data-next]'); if (nx) nx.onclick = () => { ex.cur++; save(); drawQ(); };
      const f2 = b.querySelector('[data-fin2]'); if (f2) f2.onclick = finish;
      main.appendChild(b);
      drawNav();
      window.scrollTo(0, 0);
    }
    function finish() {
      const left = qs.filter(q => !E.isAnswered(q, ex.resp[q.id])).length;
      modal('Submit your test?', left ? 'You have ' + left + ' unanswered question' + (left > 1 ? 's' : '') + '. Unanswered questions score zero.' : 'You answered every question.', 'Submit test', submitExam, 'Keep working');
    }
    app.querySelector('[data-finish]').onclick = finish;
    keyHandler = e => {
      if (choiceKey(e) || typing(e.target) || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest && e.target.closest('.answer')) return;
      if (e.key === 'ArrowRight' && ex.cur < qs.length - 1) { ex.cur++; save(); drawQ(); }
      else if (e.key === 'ArrowLeft' && ex.cur > 0) { ex.cur--; save(); drawQ(); }
    };
    const tEl = app.querySelector('[data-timer]');
    const tick = () => {
      const used = (Date.now() - ex.started) / 1000;
      if (!ex.limit) { tEl.textContent = 'Time ' + fmtTime(used); return; }
      const left = ex.limit - used;
      tEl.textContent = fmtTime(left) + ' left';
      tEl.classList.toggle('low', left < 300);
      if (left <= 0) submitExam();
    };
    tick(); ticker = setInterval(tick, 1000);
    drawQ();
  }

  function viewResult(id) {
    const r = S.history.find(x => x.id === id); if (!r) return viewNotFound();
    const lv = E.levelOf(r.score), isMod = !!MOD[r.kind], passed = r.pct >= PASS;
    app.innerHTML = '<p class="crumbs"><a href="#/exam">Exams</a> / Results</p>' +
      '<section class="result-head ' + (isMod ? (passed ? 'ok' : 'bad') : 'neutral') + '"><h1>' + esc(r.title) + '</h1>' +
      '<p class="big">' + r.score + '<span> / 1000</span></p><p>Level ' + lv.level + ': ' + lv.name + '. ' + pct(r.pct) + ' of the weighted points, finished in ' + fmtTime(r.secs) + '.</p>' +
      (isMod ? '<p>' + (passed ? 'You passed the module exam and earned the ' + MOD[r.kind].code + ' certificate.' : 'The pass mark is 70%. Review the questions below, then retake the exam.') + '</p>' : '') +
      '<div class="actions">' + (isMod && passed ? '<a class="btn primary" href="#/cert/' + r.kind + '">View certificate</a>' : '') +
      (r.kind === 'final' ? '<a class="btn primary" href="#/cert/final">View certificate</a>' : '') + '<a class="btn" href="#/exam">Back to exams</a></div></section>' +
      '<div class="breakdown"><section><h2>By module</h2><ul class="bd">' + Object.keys(r.byMod).sort().map(m => {
        const v = r.byMod[m][1] ? r.byMod[m][0] / r.byMod[m][1] : 0;
        return '<li><span>' + MOD[m].code + ' ' + esc(MOD[m].title) + '</span>' + bar(v, m) + '<b>' + pct(v) + '</b></li>';
      }).join('') + '</ul></section><section><h2>By question type</h2><ul class="bd">' + Object.keys(r.byType).map(t =>
        '<li><span>' + E.TYPE_LABEL[t] + '</span>' + bar(r.byType[t][0] / r.byType[t][1]) + '<b>' + r.byType[t][0] + ' / ' + r.byType[t][1] + '</b></li>').join('') + '</ul></section></div>' +
      '<h2>Review your answers</h2><p class="muted">Open a question to see your answer, the correct answer and why.</p><div class="review"></div>';
    const box = app.querySelector('.review');
    r.qids.forEach((qid, i) => {
      const q = Q[qid]; if (!q) return;
      const sc = r.scores[qid] || 0;
      const d = h('details', 'rev ' + (sc > 0.999 ? 'ok' : sc > 0 ? 'part' : 'bad'),
        '<summary><span class="rev-ic">' + E.icon(sc > 0.999 ? 'check' : sc > 0 ? 'arrow' : 'x') + '</span><span class="rev-n">' + (i + 1) + '</span><span class="rev-t">' + esc(snippet(q.prompt, 100)) + '</span><span class="rev-s">' + pct(sc) + '</span></summary>');
      d.addEventListener('toggle', () => {
        if (!d.open || d.dataset.drawn) return;
        d.dataset.drawn = 1;
        d.appendChild(workspace(q, { response: r.resp[qid], reveal: true, seed: r.id }));
        d.appendChild(h('div', 'action-bar', feedbackHTML(q, E.grade(q, r.resp[qid]))));
      });
      box.appendChild(d);
    });
  }

  function viewCert(kind) {
    const isFinal = kind === 'final', m = MOD[kind];
    const earned = isFinal ? S.final : m && modPassed(kind);
    if (!earned) {
      app.innerHTML = '<h1>No certificate yet</h1><p>' + (isFinal ? 'Take the final mock exam to get this certificate.' : 'Pass the module exam with 70% or more to get this certificate.') + '</p><a class="btn primary" href="' + (isFinal || !m ? '#/exam' : '#/m/' + m.id) + '">' + (isFinal ? 'Go to exams' : 'Go to the module') + '</a>';
      return;
    }
    const lv = isFinal ? E.levelOf(S.final.score) : null;
    // Only claim what was actually done: "Unlock all" lets people skip the lessons.
    const allMods = T.modules.every(x => modPassed(x.id));
    const allTopics = m && topicsDone(kind) === m.topics.length;
    const what = isFinal
      ? (allMods ? 'has completed the TOPCIT Reviewer path for all four technical modules and ' : '') +
        'scored <b>' + S.final.score + ' of 1000</b> on the final mock exam, placing at <b>Level ' + lv.level + ' (' + lv.name + ')</b>.'
      : (allTopics ? 'has completed every lesson of <b>' + m.code + ' ' + esc(m.title) + '</b> and passed its module exam'
        : 'has passed the <b>' + m.code + ' ' + esc(m.title) + '</b> module exam') + ' with a score of <b>' + pct(S.modExam[kind].best) + '</b>.';
    const date = isFinal ? S.final.date : S.modExam[kind].date;
    app.innerHTML = '<div class="cert-tools no-print"><a href="' + (isFinal ? '#/exam' : '#/m/' + kind) + '">Back</a><label class="field">Name on the certificate<input data-name value="' + esc(S.name) + '" placeholder="Your full name"></label>' +
      '<button class="btn primary" data-print>Print or save as PDF</button></div>' +
      '<article class="cert"><div class="cert-lines" aria-hidden="true">' + T.modules.map(x => '<span class="bar-' + x.id + '"></span>').join('') + '</div>' +
      '<h1>' + (isFinal ? 'Certificate of Achievement' : 'Certificate of Completion') + '</h1>' +
      '<p>This certifies that</p><p class="cert-name" data-cname>' + esc(S.name || 'Your name') + '</p><p class="cert-what">' + what + '</p>' +
      '<p class="cert-date">' + fmtDate(date) + '</p><p class="cert-issuer">TOPCIT Reviewer for ' + esc(C.course || 'ITE 30') + (C.makers && C.makers.length ? ', made by ' + esc(listJoin(C.makers)) : '') + '</p><p class="cert-note">A practice certificate from a study reviewer. It is not an official TOPCIT result.</p></article>';
    const inp = app.querySelector('[data-name]');
    inp.addEventListener('input', () => { S.name = inp.value; save(); app.querySelector('[data-cname]').textContent = inp.value || 'Your name'; });
    app.querySelector('[data-print]').onclick = () => window.print();
  }

  function viewProgress() {
    const wrong = Object.keys(S.wrong).filter(id => Q[id]).sort((a, b) => S.wrong[b] - S.wrong[a]);
    app.innerHTML = '<h1>Progress</h1><p class="muted">Saved in this browser only. Another browser or device starts fresh.</p>' +
      '<div class="mod-grid">' + T.modules.map(m => {
        const qs = modQs(m.id), solved = qs.filter(q => S.solved[q.id]).length, ex = S.modExam[m.id];
        return '<div class="mod-card static mod-' + m.id + '"><h3><span class="mod-code">' + m.code + '</span>' + esc(m.title) + '</h3>' +
          '<p class="small">Topics passed: ' + topicsDone(m.id) + ' of ' + m.topics.length + '</p>' + bar(topicsDone(m.id) / m.topics.length, m.id) +
          '<p class="small">Questions solved: ' + solved + ' of ' + qs.length + '</p>' + bar(solved / qs.length, m.id) +
          '<p class="small">Module exam: ' + (ex ? 'best ' + pct(ex.best) : 'not taken') + '</p></div>';
      }).join('') + '</div>' +
      '<h2>Questions to review</h2>' + (wrong.length ? '<p class="muted">' + wrong.length + ' question' + (wrong.length > 1 ? 's' : '') + ' where your last answer was wrong, most recent first. Solve one correctly and it leaves this list.</p>' +
        (rows => '<ul class="miss-list">' + rows.slice(0, 10).join('') + '</ul>' + (rows.length > 10 ? '<details class="more"><summary>Show ' + (rows.length - 10) + ' more</summary><ul class="miss-list">' + rows.slice(10).join('') + '</ul></details>' : ''))(
          wrong.slice(0, 80).map(id => '<li><a href="#/q/' + id + '"><span class="tag tag-' + Q[id].module + '">' + MOD[Q[id].module].code + '</span><span class="mt">' + esc(snippet(Q[id].prompt, 110)) +
            '</span><span class="mtopic">' + esc(Q[id].topic) + '</span></a></li>')) +
        '<button class="btn" data-missed>Show all missed questions in Practice</button>' : '<p>No missed questions. Wrong answers from practice and exams will show up here.</p>') +
      historyTable() +
      '<h2>Settings</h2><div class="settings"><label class="field">Name for certificates<input data-name value="' + esc(S.name) + '"></label>' +
      '<label class="check"><input type="checkbox" data-unlock' + (S.unlockAll ? ' checked' : '') + '> Unlock all module exams and the final exam (for teachers or quick review)</label>' +
      '<button class="btn danger" data-reset>Reset all progress</button></div>';
    const n = app.querySelector('[data-name]'); n.addEventListener('input', () => { S.name = n.value; save(); });
    app.querySelector('[data-unlock]').onchange = e => { S.unlockAll = e.target.checked; save(); };
    const mb = app.querySelector('[data-missed]');
    if (mb) mb.onclick = () => { PF.status = 'missed'; PF.mods = T.modules.map(m => m.id); location.hash = '#/practice'; };
    app.querySelector('[data-reset]').onclick = () => modal('Reset all progress?', 'This clears passed topics, solved questions, exam results and certificates in this browser. It cannot be undone.', 'Reset progress', () => {
      S = fresh(); save(); route();
    });
  }

  function viewAbout() {
    const rows = [['Made by', listJoin(makers)], ['Program', C.program], ['Course', C.course], ['Section', C.section], ['Instructor', C.instructor], ['School', C.school], ['Year', C.year]].filter(r => r[1]);
    const count = t => T.questions.filter(q => q.type === t).length;
    app.innerHTML = '<article class="about"><h1>About this reviewer</h1>' +
      '<p class="lede">TOPCIT Reviewer is a guided study site for the four technical areas of the TOPCIT exam (Test of Practical Competency in IT). It was made as a project for ' + esc(C.course || 'ITE 30') + '.</p>' +
      '<h2>Credits</h2><dl class="terms">' + rows.map(r => '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') + '</dl>' +
      '<h2>What is inside</h2><ul class="points">' +
      '<li>' + T.modules.length + ' modules, ' + T.modules.reduce((a, m) => a + m.topics.length, 0) + ' topics, each with a lesson: summary, key points, terms and an exam tip.</li>' +
      '<li>' + T.questions.length + ' questions: ' + Object.keys(E.TYPE_LABEL).map(t => count(t) + ' ' + E.TYPE_LABEL[t].toLowerCase()).join(', ') + '.</li>' +
      '<li>Topic practice with instant feedback, module exams with certificates, a final mock exam scored out of 1000, custom exams, and a review list of missed questions.</li></ul>' +
      '<h2>How it was built</h2><p>Plain HTML, CSS and JavaScript, with no frameworks, libraries, server or database. Open <code>index.html</code> and it runs, even offline. Progress is saved in the browser with localStorage. Headings use the Overpass typeface (SIL Open Font License).</p>' +
      '<h2>Sources</h2><p>Topics follow the TOPCIT ESSENCE technical areas. Details follow standard references: SWEBOK, the Scrum Guide (2020), ISO/IEC 25010, ISO/IEC 27001, NIST SP 800-145 (cloud) and SP 800-61 (incident response), the OWASP Top 10 (2021), the EU GDPR, Korea\'s Personal Information Protection Act (PIPA) and ISMS-P certification, and the Philippine Data Privacy Act of 2012 (RA 10173) and Cybercrime Prevention Act of 2012 (RA 10175). Case questions draw on well-documented incidents such as Ariane 5, Knight Capital, the 2022 Pangyo data center fire, the 2014 Korean card data leak, Equifax and Log4Shell, plus invented cases set in Korea, the Philippines and elsewhere.</p>' +
      '<h2>Disclaimer</h2><p>This is an independent study aid. It is not affiliated with or endorsed by the official TOPCIT program, and its certificates are practice certificates, not TOPCIT results.</p></article>';
  }

  function renderFooter() {
    const f = document.getElementById('foot'); if (!f) return;
    f.innerHTML = '<p><b>TOPCIT Reviewer</b>' + (makers.length ? ', made by ' + esc(listJoin(makers)) : '') + (C.course ? ' for ' + esc(C.course) : '') + (C.school ? ', ' + esc(C.school.split(',')[0]) : '') + (C.year ? ', ' + esc(C.year) : '') + '.</p>' +
      '<p>A study aid for the four technical areas of TOPCIT, not affiliated with the official program. Works offline; progress stays in this browser. <a href="#/about">About and credits</a></p>';
  }

  function viewNotFound() {
    app.innerHTML = '<h1>Page not found</h1><p>This link does not match any page in the reviewer.</p><a class="btn primary" href="#/">Go home</a>';
  }

  /* ---------- router ---------- */
  function route() {
    clearInterval(ticker);
    keyHandler = null;
    document.body.classList.remove('in-exam');
    const p = location.hash.replace(/^#\/?/, '').split('/');
    const section = p[0] || 'home';
    document.querySelectorAll('.nav a').forEach(a => {
      const on = a.dataset.nav === section || (a.dataset.nav === 'home' && ['m', 'lesson', 'cert'].includes(section)) ||
        (a.dataset.nav === 'practice' && section === 'q') || (a.dataset.nav === 'exam' && section === 'result');
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const banner = document.getElementById('resume');
    banner.hidden = !(S.exam && !(section === 'exam' && p[1] === 'run'));
    if (!T.questions.length) { app.innerHTML = '<h1>No questions loaded</h1><p>The files in the <code>data</code> folder did not load. Keep the folder structure as it is and open <code>index.html</code> again.</p>'; return; }
    switch (section) {
      case 'home': viewHome(); break;
      case 'm': viewModule(p[1]); break;
      case 'lesson': p[3] === 'quiz' ? viewTopicQuiz(p[1], +p[2]) : viewLesson(p[1], +p[2]); break;
      case 'practice': viewPractice(); break;
      case 'q': viewSolve(p[1]); break;
      case 'exam': p[1] === 'run' ? viewExamRun() : viewExamHub(); break;
      case 'result': viewResult(p[1]); break;
      case 'cert': viewCert(p[1]); break;
      case 'progress': viewProgress(); break;
      case 'about': viewAbout(); break;
      default: viewNotFound();
    }
    if (!(section === 'exam' && p[1] === 'run')) window.scrollTo(0, 0);
    const h1 = app.querySelector('h1'); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  }

  /* ---------- theme ---------- */
  const themeBtn = document.getElementById('theme');
  const applyTheme = t => {
    document.documentElement.dataset.theme = t;
    themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
    themeBtn.querySelector('span').textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
  };
  applyTheme(document.documentElement.dataset.theme || 'light');
  themeBtn.onclick = () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('topcit-theme', t); } catch (e) { /* ignore */ }
    applyTheme(t);
  };

  window.addEventListener('hashchange', route);
  renderFooter();
  route();
})();
