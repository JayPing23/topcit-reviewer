// Self-check for js/engine.js and the answer keys.
// Every question graded with its own key must score 100%; a blank answer must score 0.
// usage: node tools/test-engine.js
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const E = require('../js/engine.js');

const dataDir = path.join(__dirname, '..', 'data');
const ctx = { window: {} };
vm.createContext(ctx);
fs.readdirSync(dataDir).filter(f => /^m\d+\.js$/.test(f)).sort()
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), ctx, { filename: f }));
const T = ctx.window.TOPCIT || { questions: [] };

// unit checks on the grader
assert.ok(E.textMatches('  Group   BY ', ['GROUP BY']));
// essay chips show whole words from the model answer, not the matching stems
assert.strictEqual(E.ideaLabel({ model: 'Use a **load balancer** in front.' }, ['load balanc', 'scale out']), 'load balancer');
assert.strictEqual(E.ideaLabel({ model: 'Values 100 and -1.' }, ['negative', '1']), 'negative');
assert.ok(E.textMatches('COUNT( * ) >5', ['COUNT(*) > 5']));
assert.ok(E.textMatches('62 hosts', ['62']));
assert.ok(E.textMatches('62.0', ['62']));
assert.ok(!E.textMatches('620', ['62']));
assert.ok(!E.textMatches('', ['x']));
assert.ok(E.textMatches('Normalization.', ['normalization']));
assert.ok(E.textMatches('Certificate Revocation List (CRL)', ['CRL']));
assert.ok(E.textMatches('CRL (certificate revocation list)', ['certificate revocation list']));
assert.ok(E.textMatches('PHP50000', ['50000']));
assert.ok(E.textMatches('(low+high) / 2', ['(low + high) / 2'], false, true));
assert.ok(!E.textMatches('(low+high) / 2', ['(low + high) / 3'], false, true));
assert.strictEqual(E.grade({ type: 'essay', keywords: [[' rpo'], ['fail over']], model: '' }, 'Our purpose is a fail-over plan').score, 0.5);
assert.strictEqual(E.grade({ type: 'multi', answer: [0, 2], choices: [] }, [0, 1]).score, 0);
assert.strictEqual(E.grade({ type: 'multi', answer: [0, 2], choices: [] }, [0]).score, 0.5);
assert.strictEqual(E.levelOf(799).level, 4);
assert.strictEqual(E.levelOf(800).level, 5);
assert.strictEqual(E.levelOf(0).level, 1);
assert.ok(E.highlight('SELECT name FROM t -- c', 'sql').includes('t-com'));
assert.ok(!E.highlight('<script>', 'java').includes('<script>'));

const key = q => {
  switch (q.type) {
    case 'mcq': case 'multi': case 'diagram': return q.answer;
    case 'short': return q.answer[0];
    case 'code': { const r = {}; for (const k in q.blanks) r[k] = q.blanks[k][0]; return r; }
    case 'order': return q.items.slice();
    case 'match': return q.items.map(i => i.cat);
    case 'essay': return q.model;
  }
};
const fails = [];
for (const q of T.questions) {
  const g = E.grade(q, key(q));
  if (q.type === 'essay') {
    if (!g.correct) fails.push(`${q.id}: model answer covers only ${g.marks.filter(Boolean).length}/${q.keywords.length} key ideas (missing: ${q.keywords.filter((_, i) => !g.marks[i]).map(k => k[0]).join(', ')})`);
  } else if (g.score !== 1) fails.push(`${q.id}: its own key scores ${g.score}`);
  if (E.grade(q, null).score !== 0) fails.push(`${q.id}: a blank answer scores above 0`);
  // other accepted variants must grade as correct too
  if (q.type === 'short') q.answer.forEach(a => E.textMatches(a, q.answer) || fails.push(`${q.id}: variant "${a}" not accepted`));
  if (q.code) E.highlight(q.code.text, q.code.lang);
  E.solutionHTML(q);
}
console.log(`graded ${T.questions.length} questions with their own keys`);
if (fails.length) { console.error(fails.length + ' problem(s):\n  - ' + fails.join('\n  - ')); process.exit(1); }
console.log('OK');
