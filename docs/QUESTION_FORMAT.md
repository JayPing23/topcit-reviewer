# Question bank format

Each module lives in one file, `data/mN.js`, loaded with a plain `<script>` tag (no fetch, no modules),
so the site runs straight from `index.html` with no server or database.

Check every bank after editing it:

```
node tools/validate.js            # all banks
node tools/validate.js data/m1.js # one bank
```

## File shape

```js
(function (T) {
  T.modules.push({
    id: 'm1',                 // m1..m4
    code: 'M1',
    title: 'Software Development',
    desc: 'One sentence about the module.',
    topics: ['SDLC & Process Models', 'Requirements Engineering', /* ... */],
    notes: [                  // the lesson ("brief reviewer") for each topic: exactly one entry per topic, same order
      { topic: 'SDLC & Process Models',
        summary: 'Two or three sentences that frame the topic.',
        points: [             // 5-10 key points
          '**Waterfall**: sequential phases; good when requirements are stable.',
          'Use `backticks` for code and **double stars** for bold. No raw HTML.'
        ],
        terms: [['Sprint', 'A fixed 1-4 week Scrum iteration.']],   // 3-8 key terms [term, definition]
        tip: 'One exam tip: a common trap or how TOPCIT tends to ask this.' }
    ]
  });

  T.questions.push(
    /* question objects, see below */
  );
})(window.TOPCIT = window.TOPCIT || { modules: [], questions: [] });
```

## Fields every question has

| field | value |
|---|---|
| `id` | unique, e.g. `'m1-001'` |
| `module` | `'m1'`..`'m4'` |
| `topic` | must be one of the module's `topics` |
| `difficulty` | `'easy'`, `'medium'` or `'hard'` |
| `type` | one of the types below |
| `prompt` | the question. Plain text; `backticks` and `**bold**` allowed; `\n` makes a line break |
| `explanation` | why the answer is right (and why tempting wrong answers are wrong) |
| `scenario` | optional case text shown above the prompt (critical-thinking style) |
| `code` | optional `{ lang: 'java', text: '...' }` shown as a code block above the answer area |

## Types

### `mcq` — one correct choice
```js
{ type: 'mcq', choices: ['A', 'B', 'C', 'D'], answer: 2 }   // answer = index
```

### `multi` — select all that apply (2+ correct)
```js
{ type: 'multi', choices: ['A', 'B', 'C', 'D', 'E'], answer: [0, 3] }
```

### `short` — type a word, term, number or the output of code
```js
{ type: 'short', answer: ['normalization', 'normalisation'] }  // any listed form is accepted;
// case, spaces and a trailing period are ignored
```

### `code` — code completion: fill the `{{n}}` blanks
```js
{ type: 'code', lang: 'sql',
  template: 'SELECT dept_id, COUNT(*)\nFROM employee\n{{1}} dept_id\n{{2}} COUNT(*) > 5;',
  blanks: { 1: ['GROUP BY'], 2: ['HAVING'] },     // accepted answers per blank
  bank: ['GROUP BY', 'HAVING', 'WHERE', 'ORDER BY'] // optional: turns each blank into a dropdown
}
// typed blanks ignore case and extra spaces unless caseSensitive: true
```

### `order` — drag the items into the correct order
```js
{ type: 'order', items: ['Requirements', 'Design', 'Implementation', 'Testing'] } // listed in the CORRECT order; the app shuffles
```

### `match` — drag each item into its bucket (also used for term ↔ definition pairs)
```js
{ type: 'match',
  categories: ['IaaS', 'PaaS', 'SaaS'],
  items: [ { text: 'Amazon EC2', cat: 0 }, { text: 'Google App Engine', cat: 1 }, { text: 'Gmail', cat: 2 } ] }
```

### `diagram` — drag labels from the bank into the numbered blanks of a diagram
Nodes sit on a grid (`cols` x `rows`, each cell about 180 x 100 px). A node or an edge label with
`slot: n` is a blank.
```js
{ type: 'diagram',
  diagram: {
    cols: 4, rows: 2,
    nodes: [
      { id: 'c', col: 0, row: 0, shape: 'actor', text: 'User' },
      { id: 'f', col: 1, row: 0, shape: 'rect', slot: 1 },
      { id: 'w', col: 2, row: 0, shape: 'rect', text: 'Web server', w: 1 },   // w = width in cells (default 1)
      { id: 'd', col: 3, row: 0, shape: 'db', text: 'Database' },
      { id: 'k', col: 2, row: 1, shape: 'class', title: 'Order', lines: ['- id: int', '+ total(): float'] }
    ],
    edges: [
      { from: 'c', to: 'f', label: 'HTTPS' },
      { from: 'f', to: 'w' },
      { from: 'w', to: 'd', slot: 2 },              // edge label is a blank
      { from: 'w', to: 'k', arrow: 'none', dashed: true }
    ]
  },
  bank: ['Firewall', 'SQL', 'Router', 'FTP'],   // correct labels plus distractors
  answer: { 1: 'Firewall', 2: 'SQL' } }
```
Shapes: `rect`, `round`, `diamond`, `oval`, `db`, `actor`, `cloud`, `class`, `note`, `circle`.
Edge `arrow`: `'end'` (default), `'both'`, `'none'`.

### `essay` — description / critical thinking, auto-checked by key ideas
```js
{ type: 'essay',
  keywords: [['confidentiality', 'secrecy'], ['integrity'], ['availability']], // each inner list = one idea, any synonym counts
  model: 'A model answer shown after submitting.' }
```
