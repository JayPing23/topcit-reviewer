// Checks the question banks against docs/QUESTION_FORMAT.md.
// usage: node tools/validate.js [data/m1.js ...]   (default: every data/m*.js)
const fs = require('fs'), path = require('path'), vm = require('vm');

const dataDir = path.join(__dirname, '..', 'data');
const files = process.argv.length > 2 ? process.argv.slice(2)
  : fs.readdirSync(dataDir).filter(f => /^m\d+\.js$/.test(f)).sort().map(f => path.join(dataDir, f));

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
const T = ctx.window.TOPCIT;

const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const isStr = s => typeof s === 'string' && s.trim().length > 0;
const isIdx = (n, len) => Number.isInteger(n) && n >= 0 && n < len;
const TYPES = ['mcq', 'multi', 'short', 'code', 'order', 'match', 'diagram', 'essay'];
const SHAPES = ['rect', 'round', 'diamond', 'oval', 'db', 'actor', 'cloud', 'class', 'note', 'circle'];

if (!T) { console.error('No window.TOPCIT found.'); process.exit(1); }

const mods = {};
for (const m of T.modules) {
  const w = `module ${m.id}`;
  if (mods[m.id]) err(w, 'duplicate module id');
  mods[m.id] = m;
  ['id', 'code', 'title', 'desc'].forEach(k => isStr(m[k]) || err(w, `missing ${k}`));
  if (!Array.isArray(m.topics) || m.topics.length < 5) err(w, 'needs 5+ topics');
  if (!Array.isArray(m.notes) || m.notes.length !== (m.topics || []).length) err(w, 'needs exactly one notes entry per topic');
  (m.notes || []).forEach((n, i) => {
    const nw = `${w} notes[${i}]`;
    if (n.topic !== m.topics[i]) err(nw, `topic "${n.topic}" should be "${m.topics[i]}" (same order as topics)`);
    isStr(n.summary) || err(nw, 'missing summary');
    (Array.isArray(n.points) && n.points.length >= 4 && n.points.every(isStr)) || err(nw, 'needs 4+ points');
    (Array.isArray(n.terms) && n.terms.length >= 2 && n.terms.every(t => Array.isArray(t) && t.length === 2 && t.every(isStr))) || err(nw, 'needs 2+ terms as [term, definition]');
    isStr(n.tip) || err(nw, 'missing tip');
  });
}

const ids = new Set();
const counts = {};
for (const q of T.questions) {
  const w = `question ${q.id}`;
  if (!isStr(q.id)) { err('question ?', 'missing id'); continue; }
  if (ids.has(q.id)) err(w, 'duplicate id');
  ids.add(q.id);
  const m = mods[q.module];
  if (!m) { err(w, `unknown module ${q.module}`); continue; }
  if (!m.topics.includes(q.topic)) err(w, `topic "${q.topic}" is not in ${m.id}.topics`);
  if (!['easy', 'medium', 'hard'].includes(q.difficulty)) err(w, 'bad difficulty');
  if (!TYPES.includes(q.type)) { err(w, `bad type ${q.type}`); continue; }
  isStr(q.prompt) || err(w, 'missing prompt');
  isStr(q.explanation) || err(w, 'missing explanation');
  if (q.code && !(isStr(q.code.lang) && isStr(q.code.text))) err(w, 'code needs lang and text');
  counts[q.module] = counts[q.module] || {};
  counts[q.module][q.type] = (counts[q.module][q.type] || 0) + 1;

  const uniq = a => new Set(a.map(s => String(s).trim().toLowerCase())).size === a.length;
  switch (q.type) {
    case 'mcq':
      (Array.isArray(q.choices) && q.choices.length >= 3 && q.choices.every(isStr) && uniq(q.choices)) || err(w, 'needs 3+ unique choices');
      isIdx(q.answer, (q.choices || []).length) || err(w, 'answer must be a choice index');
      break;
    case 'multi':
      (Array.isArray(q.choices) && q.choices.length >= 4 && q.choices.every(isStr) && uniq(q.choices)) || err(w, 'needs 4+ unique choices');
      (Array.isArray(q.answer) && q.answer.length >= 2 && q.answer.length < q.choices.length &&
        q.answer.every(a => isIdx(a, q.choices.length)) && new Set(q.answer).size === q.answer.length) || err(w, 'answer must be 2+ distinct indexes, not all');
      break;
    case 'short':
      (Array.isArray(q.answer) && q.answer.length >= 1 && q.answer.every(isStr)) || err(w, 'answer must be a list of accepted strings');
      break;
    case 'code': {
      if (!isStr(q.lang) || !isStr(q.template)) { err(w, 'needs lang and template'); break; }
      const marks = [...q.template.matchAll(/\{\{(\d+)\}\}/g)].map(x => x[1]);
      const keys = Object.keys(q.blanks || {});
      if (!marks.length) err(w, 'template has no {{n}} blanks');
      if (new Set(marks).size !== marks.length) err(w, 'a blank number is used twice');
      if (marks.slice().sort().join() !== keys.slice().sort().join()) err(w, `blanks keys ${keys} do not match template ${marks}`);
      keys.forEach(k => (Array.isArray(q.blanks[k]) && q.blanks[k].length && q.blanks[k].every(isStr)) || err(w, `blank ${k} needs accepted answers`));
      if (q.bank) {
        (Array.isArray(q.bank) && uniq(q.bank)) || err(w, 'bank must be unique strings');
        keys.forEach(k => q.bank.includes(q.blanks[k][0]) || err(w, `blank ${k} answer "${q.blanks[k][0]}" not in bank`));
      }
      break;
    }
    case 'order':
      (Array.isArray(q.items) && q.items.length >= 3 && q.items.every(isStr) && uniq(q.items)) || err(w, 'needs 3+ unique items');
      break;
    case 'match':
      (Array.isArray(q.categories) && q.categories.length >= 2 && q.categories.every(isStr) && uniq(q.categories)) || err(w, 'needs 2+ unique categories');
      if (!Array.isArray(q.items) || q.items.length < 3) { err(w, 'needs 3+ items'); break; }
      q.items.forEach((it, i) => (isStr(it.text) && isIdx(it.cat, q.categories.length)) || err(w, `item ${i} needs text and a valid cat`));
      uniq(q.items.map(i => i.text)) || err(w, 'item texts must be unique');
      q.categories.forEach((c, i) => q.items.some(it => it.cat === i) || err(w, `category "${c}" has no item`));
      break;
    case 'diagram': {
      const d = q.diagram || {};
      if (!Number.isInteger(d.cols) || !Number.isInteger(d.rows) || d.cols > 6 || d.rows > 7) err(w, 'diagram needs cols (<=6) and rows (<=7)');
      const nodeIds = new Set(), slots = [], cells = new Set();
      (d.nodes || []).forEach(n => {
        if (nodeIds.has(n.id)) err(w, `duplicate node ${n.id}`);
        nodeIds.add(n.id);
        if (!SHAPES.includes(n.shape)) err(w, `node ${n.id} bad shape ${n.shape}`);
        if (!isIdx(n.col, d.cols) || !isIdx(n.row, d.rows) || n.col + (n.w || 1) > d.cols) err(w, `node ${n.id} outside the grid`);
        for (let c = n.col; c < n.col + (n.w || 1); c++) {
          const key = c + ',' + n.row;
          if (cells.has(key)) err(w, `node ${n.id} overlaps another node at ${key}`);
          cells.add(key);
        }
        if (n.slot != null) slots.push(String(n.slot));
        else if (n.shape === 'class' ? !isStr(n.title) : !isStr(n.text)) err(w, `node ${n.id} needs text (or title for class) or a slot`);
      });
      (d.edges || []).forEach((e, i) => {
        if (!nodeIds.has(e.from) || !nodeIds.has(e.to)) err(w, `edge ${i} refers to a missing node`);
        if (e.slot != null) slots.push(String(e.slot));
      });
      if (!slots.length) err(w, 'diagram has no slots');
      if (new Set(slots).size !== slots.length) err(w, 'a slot number is used twice');
      const ans = Object.keys(q.answer || {});
      if (ans.sort().join() !== slots.slice().sort().join()) err(w, `answer keys ${ans} do not match slots ${slots}`);
      (Array.isArray(q.bank) && uniq(q.bank)) || err(w, 'bank must be unique strings');
      ans.forEach(k => (q.bank || []).includes(q.answer[k]) || err(w, `answer "${q.answer[k]}" not in bank`));
      if ((q.bank || []).length <= slots.length) err(w, 'bank needs at least one distractor');
      break;
    }
    case 'essay':
      (Array.isArray(q.keywords) && q.keywords.length >= 2 && q.keywords.every(g => Array.isArray(g) && g.length && g.every(isStr))) || err(w, 'keywords must be 2+ synonym lists');
      isStr(q.model) || err(w, 'missing model answer');
      break;
  }
}

// every topic should have enough questions for its lesson
for (const m of Object.values(mods)) for (const t of m.topics) {
  const n = T.questions.filter(q => q.module === m.id && q.topic === t).length;
  if (n < 4) err(`module ${m.id}`, `topic "${t}" has only ${n} questions (need 4+)`);
}

for (const [mid, c] of Object.entries(counts)) {
  const total = Object.values(c).reduce((a, b) => a + b, 0);
  console.log(`${mid}: ${total} questions  ` + TYPES.map(t => `${t}=${c[t] || 0}`).join(' '));
}
console.log(`total: ${T.questions.length} questions in ${T.modules.length} modules`);
if (errors.length) { console.error(`\n${errors.length} problem(s):\n` + errors.map(e => '  - ' + e).join('\n')); process.exit(1); }
console.log('OK');
