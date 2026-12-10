/* Question engine: renders and grades the 8 question types.
   grade() and the helpers are pure, so tools/test-engine.js can run them in Node. */
(function (root) {
  'use strict';
  const E = {};

  /* ---------- text helpers ---------- */
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ESC[c]);
  E.esc = esc;
  // Authored text allows `code`, **bold** and \n only.
  E.md = s => esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\n/g, '<br>');
  E.plain = s => String(s || '').replace(/[`*]/g, '').replace(/\s+/g, ' ').trim();

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = seed || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  E.shuffle = function (arr, seed) {
    const r = rng(hash(String(seed)));
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  // Lowercase, collapse spaces, drop spaces around operators and a trailing . or ;
  const norm = s => String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim()
    .replace(/\s*([(),;=<>+\-*/:])\s*/g, '$1').replace(/[.;]+$/, '');
  E.norm = norm;
  const num = s => {
    const m = String(s).trim().replace(/^(php|p|₱|\$)\s*/i, '').replace(/[,₱$%\s]/g, ' ').trim().match(/^-?\d*\.?\d+/);
    return m ? parseFloat(m[0]) : NaN;
  };
  // loose: code blanks, where spacing never changes meaning, ignore all whitespace
  function textMatches(resp, accepted, caseSensitive, loose) {
    if (resp == null || String(resp).trim() === '') return false;
    const fix = v => { v = caseSensitive ? String(v).replace(/\s+/g, ' ').trim() : norm(v); return loose ? v.replace(/\s+/g, '') : v; };
    // "Certificate revocation list (CRL)" counts if either the term or the abbreviation is accepted
    const raw = String(resp), paren = raw.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
    const forms = [fix(raw)].concat(!loose && paren && paren[1].trim().length > 2 ? [fix(paren[1]), fix(paren[2])] : []);
    return accepted.some(a => {
      const want = fix(a);
      if (forms.includes(want)) return true;
      // numeric answers: "62", "62.0" and "62 hosts" all match 62
      if (/^-?\d*\.?\d+$/.test(String(a).trim())) {
        const n = num(resp);
        return !isNaN(n) && Math.abs(n - parseFloat(a)) < 1e-6;
      }
      return false;
    });
  }
  E.textMatches = textMatches;

  /* ---------- icons (authored SVG, one stroke weight) ---------- */
  const ICONS = {
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    grip: '<path class="dots" d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>'
  };
  E.icon = (n, cls) => '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[n] + '</svg>';

  /* ---------- grading ---------- */
  E.isAnswered = function (q, r) {
    if (r == null) return false;
    switch (q.type) {
      case 'mcq': return Number.isInteger(r);
      case 'multi': return r.length > 0;
      case 'short': case 'essay': return String(r).trim() !== '';
      case 'code': return Object.values(r).some(v => String(v || '').trim() !== '');
      case 'order': return Array.isArray(r);
      case 'match': return r.some(v => v != null);
      case 'diagram': return Object.keys(r).length > 0;
    }
    return false;
  };

  // returns { score: 0..1, correct: bool, marks } ; marks feed the reveal styling
  E.grade = function (q, r) {
    let score = 0, marks = null;
    switch (q.type) {
      case 'mcq':
        score = r === q.answer ? 1 : 0; break;
      case 'multi': {
        const sel = new Set(r || []);
        const good = q.answer.filter(i => sel.has(i)).length;
        const bad = [...sel].filter(i => !q.answer.includes(i)).length;
        score = Math.max(0, (good - bad) / q.answer.length); break;
      }
      case 'short':
        score = textMatches(r, q.answer, q.caseSensitive) ? 1 : 0; break;
      case 'code': {
        const keys = Object.keys(q.blanks);
        marks = {};
        keys.forEach(k => { marks[k] = textMatches((r || {})[k], q.blanks[k], q.caseSensitive, true); });
        score = keys.filter(k => marks[k]).length / keys.length; break;
      }
      case 'order': {
        const a = Array.isArray(r) ? r : [];
        marks = a.map((it, i) => it === q.items[i]);
        score = marks.filter(Boolean).length / q.items.length; break;
      }
      case 'match': {
        const a = Array.isArray(r) ? r : [];
        marks = q.items.map((it, i) => a[i] === it.cat);
        score = marks.filter(Boolean).length / q.items.length; break;
      }
      case 'diagram': {
        const keys = Object.keys(q.answer);
        marks = {};
        keys.forEach(k => { marks[k] = (r || {})[k] === q.answer[k]; });
        score = keys.filter(k => marks[k]).length / keys.length; break;
      }
      case 'essay': {
        // hyphens count as spaces and the text is padded, so ' rpo' matches "RPO" but not "purpose"
        const soft = v => String(v || '').toLowerCase().replace(/[-‐–]/g, ' ').replace(/\s+/g, ' ');
        const text = ' ' + soft(r) + ' ';
        marks = q.keywords.map(g => g.some(k => text.includes(soft(k))));
        score = marks.filter(Boolean).length / q.keywords.length; break;
      }
    }
    const correct = q.type === 'essay' ? score >= 0.6 : score > 0.999;
    return { score, correct, marks };
  };

  /* ---------- weights and labels ---------- */
  E.TYPE_LABEL = { mcq: 'Multiple choice', multi: 'Multiple answer', short: 'Short answer', code: 'Code completion',
    order: 'Ordering', match: 'Drag and drop', diagram: 'Diagram', essay: 'Case analysis' };
  const TYPE_W = { mcq: 1, multi: 1.25, short: 1.25, code: 1.5, order: 1.25, match: 1.5, diagram: 1.75, essay: 2 };
  const DIFF_W = { easy: 1, medium: 1.25, hard: 1.5 };
  // Essay keywords are stems ("load balanc"); show the whole word as the model answer writes it.
  E.ideaLabel = (q, grp) => {
    const stems = grp.map(k => String(k).trim()).filter(Boolean), text = E.plain(q.model || '');
    for (const k of stems) {
      if (k.length < 3) continue;
      const m = text.match(new RegExp('(?<![\\w])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\w-]*', 'i'));
      if (m) return m[0];
    }
    return stems[0];
  };
  E.weight = q => TYPE_W[q.type] * DIFF_W[q.difficulty];
  E.points = q => Math.round(10 * E.weight(q));
  // TOPCIT reports a 0-1000 score in five levels
  E.LEVELS = [
    { min: 800, level: 5, name: 'Advanced' }, { min: 600, level: 4, name: 'Proficient' },
    { min: 400, level: 3, name: 'Competent' }, { min: 200, level: 2, name: 'Developing' },
    { min: 0, level: 1, name: 'Beginning' }];
  E.levelOf = s => E.LEVELS.find(l => s >= l.min);

  /* ---------- code highlighting (display only) ---------- */
  const KW = new Set(('abstract and as assert async await boolean break byte case catch char class const continue def default del do ' +
    'double elif else enum except extends False false final finally float for from function global if implements import in ' +
    'instanceof int interface is lambda let long new None not null or package pass print private protected public raise ' +
    'return self short static String super switch synchronized this throw throws True true try var void while with yield ' +
    'echo fi then sudo FROM RUN CMD EXPOSE COPY WORKDIR ENV ENTRYPOINT').split(' '));
  const SQLKW = new Set(('select from where group by having order join inner left right full outer cross on as and or not in ' +
    'exists between like is null insert into values update set delete create table alter drop truncate primary key foreign ' +
    'references grant revoke commit rollback begin transaction distinct union all count sum avg min max view index unique ' +
    'default check constraint asc desc limit case when then else end int integer varchar char date decimal to with add column ' +
    'savepoint isolation level read committed serializable cascade').split(' '));
  const CM = { sql: /(--.*$)/.source, hash: /(#.*$)/.source, c: /(\/\/.*$|\/\*.*?\*\/)/.source, none: /(\b\B)/.source };
  const TOK = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/.source;
  function highlight(text, lang) {
    const l = String(lang || '').toLowerCase();
    const sql = /sql/.test(l);
    const kind = sql ? 'sql' : /^(python|py|bash|sh|shell|yaml|yml|dockerfile|docker|ruby|r|powershell|conf|ini|text)$/.test(l) ? 'hash'
      : /^(java|c|cpp|c\+\+|js|javascript|ts|typescript|php|go|csharp|c#|kotlin|swift|rust|pseudo|pseudocode)$/.test(l) ? 'c' : 'none';
    const re = new RegExp(CM[kind] + '|' + TOK, 'g');
    let out = '', last = 0, m;
    while ((m = re.exec(text))) {
      if (m[0] === '') { re.lastIndex++; continue; }
      out += esc(text.slice(last, m.index));
      last = m.index + m[0].length;
      const [w, com, str, n, word] = m;
      if (com) out += '<span class="t-com">' + esc(w) + '</span>';
      else if (str) out += '<span class="t-str">' + esc(w) + '</span>';
      else if (n) out += '<span class="t-num">' + esc(w) + '</span>';
      else if (word && (sql ? SQLKW.has(word.toLowerCase()) : KW.has(word))) out += '<span class="t-kw">' + esc(w) + '</span>';
      else out += esc(w);
    }
    return out + esc(text.slice(last));
  }
  E.highlight = highlight;
  const langLabel = l => { l = String(l || ''); return esc(l.length <= 4 ? l.toUpperCase() : l.charAt(0).toUpperCase() + l.slice(1)); };
  E.codeBlock = (lang, text) => '<div class="editor"><div class="editor-bar"><span class="lang">' + langLabel(lang) + '</span></div>' +
    '<pre class="editor-body">' + String(text).split('\n').map((ln, i) =>
      '<div class="ln"><span class="ln-no">' + (i + 1) + '</span><span class="ln-code">' + (highlight(ln, lang) || ' ') + '</span></div>'
    ).join('') + '</pre></div>';

  /* ---------- solution summary (shown after checking) ---------- */
  E.solutionHTML = function (q) {
    switch (q.type) {
      case 'mcq': return '<p>' + String.fromCharCode(65 + q.answer) + '. ' + E.md(q.choices[q.answer]) + '</p>';
      case 'multi': return '<ul>' + q.answer.slice().sort((a, b) => a - b).map(i =>
        '<li>' + String.fromCharCode(65 + i) + '. ' + E.md(q.choices[i]) + '</li>').join('') + '</ul>';
      case 'short': return '<p><b>' + esc(q.answer[0]) + '</b>' +
        (q.answer.length > 1 ? ' <span class="muted">(also accepted: ' + q.answer.slice(1).map(esc).join(', ') + ')</span>' : '') + '</p>';
      case 'code': {
        const filled = q.template.replace(/\{\{(\d+)\}\}/g, (_, k) => '\u0000' + q.blanks[k][0] + '\u0001');
        return '<div class="editor"><div class="editor-bar"><span class="lang">' + langLabel(q.lang) + '</span></div><pre class="editor-body">' +
          filled.split('\n').map((ln, i) => '<div class="ln"><span class="ln-no">' + (i + 1) + '</span><span class="ln-code">' +
            ln.split(/(\u0000[^\u0001]*\u0001)/).map(p => p[0] === '\u0000' ? '<mark>' + esc(p.slice(1, -1)) + '</mark>' : highlight(p, q.lang)).join('') +
            '</span></div>').join('') + '</pre></div>';
      }
      case 'order': return '<ol>' + q.items.map(i => '<li>' + E.md(i) + '</li>').join('') + '</ol>';
      case 'match': return '<ul>' + q.categories.map((c, ci) => '<li><b>' + E.md(c) + '</b>: ' +
        q.items.filter(it => it.cat === ci).map(it => E.md(it.text)).join('; ') + '</li>').join('') + '</ul>';
      case 'diagram': return '<ul>' + Object.keys(q.answer).sort((a, b) => a - b).map(k =>
        '<li>Blank ' + esc(k) + ': <b>' + esc(q.answer[k]) + '</b></li>').join('') + '</ul>';
      case 'essay': return '<p>' + E.md(q.model) + '</p><p class="muted">Key ideas checked: ' +
        q.keywords.map(g => esc(E.ideaLabel(q, g))).join(', ') + '</p>';
    }
    return '';
  };

  /* ---------- rendering (browser only) ---------- */
  const h = (tag, attrs, html) => {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'class') el.className = attrs[k];
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    if (html != null) el.innerHTML = html;
    return el;
  };
  const pressable = el => el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });

  // Shared drag-and-drop with a tap/keyboard fallback: pick a chip, then pick a target.
  function wireDnd(rootEl, st, onDrop, locked) {
    const chips = rootEl.querySelectorAll('[data-chip]');
    const targets = rootEl.querySelectorAll('[data-target]');
    const refresh = () => {
      chips.forEach(c => c.classList.toggle('selected', c.dataset.chip === st.sel));
      rootEl.classList.toggle('has-sel', st.sel != null);
    };
    if (locked) return;
    chips.forEach(ch => {
      ch.setAttribute('draggable', 'true');
      ch.setAttribute('tabindex', '0');
      ch.setAttribute('role', 'button');
      pressable(ch);
      ch.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', ch.dataset.chip);
        e.dataTransfer.effectAllowed = 'move';
        ch.classList.add('dragging');
      });
      ch.addEventListener('dragend', () => ch.classList.remove('dragging'));
      ch.addEventListener('click', e => {
        e.stopPropagation();
        const t = ch.closest('[data-target]');
        if (st.sel != null && st.sel !== ch.dataset.chip && t) { const s = st.sel; st.sel = null; onDrop(s, t.dataset.target); return; }
        st.sel = st.sel === ch.dataset.chip ? null : ch.dataset.chip;
        refresh();
      });
    });
    targets.forEach(t => {
      t.setAttribute('tabindex', '0');
      pressable(t);
      t.addEventListener('dragover', e => { e.preventDefault(); t.classList.add('over'); });
      t.addEventListener('dragleave', () => t.classList.remove('over'));
      t.addEventListener('drop', e => {
        e.preventDefault(); t.classList.remove('over');
        const k = e.dataTransfer.getData('text/plain');
        if (k) { st.sel = null; onDrop(k, t.dataset.target); }
      });
      t.addEventListener('click', () => { if (st.sel != null) { const s = st.sel; st.sel = null; onDrop(s, t.dataset.target); } });
    });
    refresh();
  }

  /* opts: { response, onChange(resp), reveal: bool, seed, onEnter() } */
  E.render = function (q, host, opts) {
    opts = opts || {};
    const seed = q.id + ':' + (opts.seed || '');
    let r = opts.response == null ? null : JSON.parse(JSON.stringify(opts.response));
    const reveal = !!opts.reveal;
    const g = reveal ? E.grade(q, r) : null;
    const st = { sel: null };
    const set = v => { r = v; if (opts.onChange) opts.onChange(JSON.parse(JSON.stringify(v))); };
    host.innerHTML = '';
    host.className = 'answer answer-' + q.type + (reveal ? ' revealed' : '');

    const R = {
      mcq() {
        const list = h('div', { class: 'choices', role: 'radiogroup', 'aria-label': 'Choices' });
        q.choices.forEach((c, i) => {
          let cls = 'choice';
          if (r === i) cls += ' picked';
          if (reveal && i === q.answer) cls += ' ok';
          if (reveal && r === i && i !== q.answer) cls += ' bad';
          const b = h('button', { type: 'button', class: cls, role: 'radio', 'aria-checked': String(r === i) },
            '<span class="key">' + String.fromCharCode(65 + i) + '</span><span class="txt">' + E.md(c) + '</span>');
          if (reveal) b.disabled = true;
          else b.addEventListener('click', () => { set(i); draw(); });
          list.appendChild(b);
        });
        host.appendChild(list);
      },
      multi() {
        host.appendChild(h('p', { class: 'hint' }, 'Select all that apply.'));
        const sel = new Set(r || []);
        const list = h('div', { class: 'choices', role: 'group', 'aria-label': 'Choices' });
        q.choices.forEach((c, i) => {
          let cls = 'choice multi';
          if (sel.has(i)) cls += ' picked';
          if (reveal && q.answer.includes(i)) cls += ' ok';
          if (reveal && sel.has(i) && !q.answer.includes(i)) cls += ' bad';
          const b = h('button', { type: 'button', class: cls, role: 'checkbox', 'aria-checked': String(sel.has(i)) },
            '<span class="key">' + String.fromCharCode(65 + i) + '</span><span class="txt">' + E.md(c) + '</span>');
          if (reveal) b.disabled = true;
          else b.addEventListener('click', () => {
            sel.has(i) ? sel.delete(i) : sel.add(i);
            set([...sel].sort((a, b2) => a - b2)); draw();
          });
          list.appendChild(b);
        });
        host.appendChild(list);
      },
      short() {
        const inp = h('input', { type: 'text', class: 'text-in' + (reveal ? (g.correct ? ' ok' : ' bad') : ''),
          'aria-label': 'Your answer', placeholder: 'Type your answer', autocomplete: 'off', spellcheck: 'false' });
        inp.value = r || '';
        if (reveal) inp.disabled = true;
        inp.addEventListener('input', () => set(inp.value));
        inp.addEventListener('keydown', e => { if (e.key === 'Enter' && opts.onEnter) opts.onEnter(); });
        host.appendChild(inp);
        host.appendChild(h('p', { class: 'hint' }, 'Capital letters and extra spaces are ignored; spelling counts.'));
      },
      essay() {
        const ta = h('textarea', { class: 'text-in essay-in', rows: '8', 'aria-label': 'Your answer',
          placeholder: 'Write your analysis in full sentences. Name the concepts you would apply and why.' });
        ta.value = r || '';
        if (reveal) ta.disabled = true;
        const wc = h('p', { class: 'hint' });
        const count = () => { wc.textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + ' words. Checked for the key ideas a full answer covers.'; };
        ta.addEventListener('input', () => { set(ta.value); count(); });
        count();
        host.appendChild(ta);
        host.appendChild(wc);
        if (reveal) {
          const ul = h('ul', { class: 'idea-list' });
          q.keywords.forEach((grp, i) => ul.appendChild(h('li', { class: g.marks[i] ? 'ok' : 'bad' },
            E.icon(g.marks[i] ? 'check' : 'x') + (g.marks[i] ? 'Covered: ' : 'Missing: ') + esc(E.ideaLabel(q, grp)))));
          host.appendChild(ul);
        }
      },
      code() {
        const vals = r || {};
        const ed = h('div', { class: 'editor' });
        ed.appendChild(h('div', { class: 'editor-bar' }, '<span class="lang">' + langLabel(q.lang) + '</span><span>Fill in the blanks</span>'));
        const pre = h('pre', { class: 'editor-body' });
        const bank = q.bank ? E.shuffle(q.bank, seed) : null;
        q.template.split('\n').forEach((line, li) => {
          const row = h('div', { class: 'ln' }, '<span class="ln-no">' + (li + 1) + '</span>');
          const codeEl = h('span', { class: 'ln-code' });
          line.split(/(\{\{\d+\}\})/).forEach(part => {
            const m = part.match(/^\{\{(\d+)\}\}$/);
            if (!m) { codeEl.insertAdjacentHTML('beforeend', highlight(part, q.lang)); return; }
            const k = m[1];
            const state = reveal ? (g.marks[k] ? ' ok' : ' bad') : '';
            let el;
            if (bank) {
              el = h('select', { class: 'blank' + state, 'aria-label': 'Blank ' + k },
                '<option value="">[' + k + '] choose</option>' + bank.map(b => '<option' + (vals[k] === b ? ' selected' : '') + '>' + esc(b) + '</option>').join(''));
              el.addEventListener('change', () => { vals[k] = el.value; set(Object.assign({}, vals)); });
            } else {
              const longest = Math.max(4, ...q.blanks[k].map(a => a.length)) + 2;
              el = h('input', { type: 'text', class: 'blank' + state, 'aria-label': 'Blank ' + k, placeholder: k,
                autocomplete: 'off', spellcheck: 'false', style: 'width:' + longest + 'ch' });
              el.value = vals[k] || '';
              el.addEventListener('input', () => { vals[k] = el.value; set(Object.assign({}, vals)); });
            }
            if (reveal) el.disabled = true;
            codeEl.appendChild(el);
          });
          if (!line) codeEl.textContent = ' ';
          row.appendChild(codeEl);
          pre.appendChild(row);
        });
        ed.appendChild(pre);
        host.appendChild(ed);
      },
      order() {
        let items = r;
        if (!items) {
          items = E.shuffle(q.items, seed);
          if (items.every((it, i) => it === q.items[i])) items.push(items.shift());
        }
        host.appendChild(h('p', { class: 'hint' }, reveal ? 'Green items are in the right position.' : 'Drag the items into the correct order, or use the arrow buttons.'));
        const ol = h('ol', { class: 'order-list' });
        let from = null;
        const move = (a, b) => { const n = items.slice(); const [x] = n.splice(a, 1); n.splice(b, 0, x); set(n); draw(); };
        items.forEach((it, i) => {
          const cls = 'order-item' + (reveal ? (g.marks[i] ? ' ok' : ' bad') : '');
          const li = h('li', { class: cls }, '<span class="grip">' + E.icon('grip') + '</span><span class="txt">' + E.md(it) + '</span>');
          if (!reveal) {
            li.setAttribute('draggable', 'true');
            li.addEventListener('dragstart', e => { from = i; e.dataTransfer.setData('text/plain', String(i)); li.classList.add('dragging'); });
            li.addEventListener('dragend', () => li.classList.remove('dragging'));
            li.addEventListener('dragover', e => { e.preventDefault(); li.classList.add('over'); });
            li.addEventListener('dragleave', () => li.classList.remove('over'));
            li.addEventListener('drop', e => { e.preventDefault(); if (from != null && from !== i) move(from, i); });
            const up = h('button', { type: 'button', class: 'mini', 'aria-label': 'Move up' }, E.icon('up'));
            const dn = h('button', { type: 'button', class: 'mini', 'aria-label': 'Move down' }, E.icon('down'));
            up.disabled = i === 0; dn.disabled = i === items.length - 1;
            up.addEventListener('click', () => move(i, i - 1));
            dn.addEventListener('click', () => move(i, i + 1));
            const btns = h('span', { class: 'order-btns' }); btns.append(up, dn); li.appendChild(btns);
          }
          ol.appendChild(li);
        });
        host.appendChild(ol);
      },
      match() {
        const a = r || q.items.map(() => null);
        const wrap = h('div', { class: 'dnd' });
        const chip = i => {
          const cls = 'chip' + (reveal ? (g.marks[i] ? ' ok' : ' bad') : '');
          return '<span class="' + cls + '" data-chip="' + i + '">' + E.md(q.items[i].text) + '</span>';
        };
        const order = E.shuffle(q.items.map((_, i) => i), seed);
        const pool = order.filter(i => a[i] == null);
        wrap.appendChild(h('div', { class: 'pool', 'data-target': 'pool', 'aria-label': 'Unplaced items' },
          pool.length ? pool.map(chip).join('') : '<span class="pool-empty">All items placed</span>'));
        const buckets = h('div', { class: 'buckets' });
        q.categories.forEach((c, ci) => {
          const inside = order.filter(i => a[i] === ci);
          buckets.appendChild(h('div', { class: 'bucket', 'data-target': 'c' + ci, role: 'button', 'aria-label': 'Drop into ' + E.plain(c) },
            '<div class="bucket-title">' + E.md(c) + '</div><div class="bucket-body">' + inside.map(chip).join('') + '</div>'));
        });
        wrap.appendChild(buckets);
        host.appendChild(h('p', { class: 'hint' }, reveal ? 'Green items are in the right place.' : 'Drag each item into its box. On a phone, tap an item and then tap a box.'));
        host.appendChild(wrap);
        wireDnd(wrap, st, (chipKey, target) => {
          const n = a.slice();
          n[+chipKey] = target === 'pool' ? null : +target.slice(1);
          set(n); draw();
        }, reveal);
      },
      diagram() {
        const a = r || {};
        host.appendChild(h('p', { class: 'hint' }, reveal ? 'Green blanks are correct.' : 'Drag a label into each numbered blank. On a phone, tap a label and then tap a blank.'));
        const wrap = h('div', { class: 'dnd' });
        const used = new Set(Object.values(a));
        const bank = E.shuffle(q.bank, seed).filter(b => !used.has(b));
        wrap.appendChild(h('div', { class: 'pool', 'data-target': 'pool', 'aria-label': 'Label bank' },
          bank.length ? bank.map(b => '<span class="chip" data-chip="' + esc(b) + '">' + esc(b) + '</span>').join('') : '<span class="pool-empty">All labels placed</span>'));
        const scroller = h('div', { class: 'dg-scroll' });
        scroller.appendChild(drawDiagram(q, a, reveal ? g.marks : null));
        wrap.appendChild(scroller);
        host.appendChild(wrap);
        wireDnd(wrap, st, (label, target) => {
          const n = Object.assign({}, a);
          for (const k in n) if (n[k] === label) delete n[k];
          if (target !== 'pool') n[target.slice(1)] = label;
          set(n); draw();
        }, reveal);
      }
    };
    function draw() {
      host.innerHTML = '';
      st.sel = null;
      R[q.type]();
    }
    R[q.type]();
  };

  /* ---------- diagram drawing ---------- */
  const CW = 180, CH = 100;
  let dgUid = 0;
  function drawDiagram(q, a, marks) {
    const d = q.diagram, W = d.cols * CW, H = d.rows * CH, uid = 'dg' + (++dgUid);
    const G = {};
    d.nodes.forEach(n => {
      const w = (n.w || 1) * CW;
      let bw = w - 40, bh = 56;
      if (n.shape === 'class') { bw = w - 14; bh = Math.min(92, 34 + 15 * (n.lines || []).length); }
      if (n.shape === 'diamond') { bw = Math.min(bw, 132); bh = 72; }
      if (n.shape === 'circle') { bw = 66; bh = 66; }
      if (n.shape === 'actor') { bw = 110; bh = 84; }
      if (n.shape === 'cloud') bh = 66;
      G[n.id] = { cx: n.col * CW + w / 2, cy: n.row * CH + CH / 2, bw, bh };
    });
    const clip = (g, tx, ty) => {
      const dx = tx - g.cx, dy = ty - g.cy;
      if (!dx && !dy) return [g.cx, g.cy];
      const sx = dx ? (g.bw / 2 + 4) / Math.abs(dx) : Infinity, sy = dy ? (g.bh / 2 + 4) / Math.abs(dy) : Infinity;
      const s = Math.min(sx, sy, 1);
      return [g.cx + dx * s, g.cy + dy * s];
    };
    let svg = '<svg class="dg-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true"><defs>' +
      '<marker id="' + uid + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">' +
      '<path d="M0,0 L10,5 L0,10 z" class="dg-head"/></marker></defs>';
    let html = '';
    const pct = (v, t) => (v / t * 100).toFixed(3) + '%';
    const box = (x, y, w, hh, cls, inner, extra) => '<div class="' + cls + '" style="left:' + pct(x, W) + ';top:' + pct(y, H) +
      ';width:' + pct(w, W) + ';height:' + pct(hh, H) + '"' + (extra || '') + '>' + inner + '</div>';
    const slotHTML = (k, small) => {
      const v = a[k];
      const st = marks ? (marks[k] ? ' ok' : ' bad') : '';
      return '<div class="slot' + (small ? ' slot-sm' : '') + st + (v ? ' filled' : '') + '" data-target="s' + k + '" role="button" aria-label="Blank ' + k + '">' +
        (v ? '<span class="chip' + st + '" data-chip="' + esc(v) + '">' + esc(v) + '</span>' : '<span class="slot-no">' + k + '</span>') + '</div>';
    };
    (d.edges || []).forEach(e => {
      const A = G[e.from], B = G[e.to];
      const [x1, y1] = clip(A, B.cx, B.cy), [x2, y2] = clip(B, A.cx, A.cy);
      const arrow = e.arrow || 'end';
      svg += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="dg-edge' + (e.dashed ? ' dashed' : '') + '"' +
        (arrow === 'end' || arrow === 'both' ? ' marker-end="url(#' + uid + ')"' : '') +
        (arrow === 'both' ? ' marker-start="url(#' + uid + ')"' : '') + '/>';
      if (e.slot != null || e.label) {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const inner = e.slot != null ? slotHTML(e.slot, true) : '<span class="dg-elabel">' + E.md(e.label) + '</span>';
        html += '<div class="dg-mid" style="left:' + pct(mx, W) + ';top:' + pct(my, H) + '">' + inner + '</div>';
      }
    });
    d.nodes.forEach(n => {
      const g = G[n.id], x = g.cx - g.bw / 2, y = g.cy - g.bh / 2, cls = 'dg-shape' + (n.slot != null ? ' is-slot' : '');
      switch (n.shape) {
        case 'diamond': svg += '<polygon class="' + cls + '" points="' + g.cx + ',' + y + ' ' + (x + g.bw) + ',' + g.cy + ' ' + g.cx + ',' + (y + g.bh) + ' ' + x + ',' + g.cy + '"/>'; break;
        case 'oval': svg += '<ellipse class="' + cls + '" cx="' + g.cx + '" cy="' + g.cy + '" rx="' + g.bw / 2 + '" ry="' + g.bh / 2 + '"/>'; break;
        case 'circle': svg += '<circle class="' + cls + '" cx="' + g.cx + '" cy="' + g.cy + '" r="' + g.bw / 2 + '"/>'; break;
        case 'db': {
          const ry = 9, body = g.bh - 2 * ry;
          svg += '<path class="' + cls + '" d="M' + x + ',' + (y + ry) + ' v' + body + ' a' + g.bw / 2 + ',' + ry + ' 0 0,0 ' + g.bw + ',0 v' + (-body) + '"/>' +
            '<ellipse class="' + cls + '" cx="' + g.cx + '" cy="' + (y + ry) + '" rx="' + g.bw / 2 + '" ry="' + ry + '"/>';
          break;
        }
        case 'cloud':
          svg += '<path class="' + cls + '" vector-effect="non-scaling-stroke" transform="translate(' + x + ',' + y + ') scale(' + g.bw / 100 + ',' + g.bh / 60 + ')" ' +
            'd="M25,56 C9,56 4,42 15,35 C8,24 20,11 33,17 C39,4 61,4 67,15 C79,7 96,18 88,32 C100,38 95,56 80,56 Z"/>'; break;
        case 'actor': {
          const hx = g.cx, hy = y + 10;
          svg += '<g class="dg-actor"><circle cx="' + hx + '" cy="' + hy + '" r="9"/><line x1="' + hx + '" y1="' + (hy + 9) + '" x2="' + hx + '" y2="' + (hy + 34) + '"/>' +
            '<line x1="' + (hx - 15) + '" y1="' + (hy + 18) + '" x2="' + (hx + 15) + '" y2="' + (hy + 18) + '"/>' +
            '<line x1="' + hx + '" y1="' + (hy + 34) + '" x2="' + (hx - 12) + '" y2="' + (hy + 50) + '"/><line x1="' + hx + '" y1="' + (hy + 34) + '" x2="' + (hx + 12) + '" y2="' + (hy + 50) + '"/></g>';
          break;
        }
        case 'class':
          svg += '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + g.bw + '" height="' + g.bh + '" rx="2"/>' +
            '<line class="dg-div" x1="' + x + '" y1="' + (y + 26) + '" x2="' + (x + g.bw) + '" y2="' + (y + 26) + '"/>'; break;
        case 'note':
          svg += '<path class="' + cls + '" d="M' + x + ',' + y + ' h' + (g.bw - 14) + ' l14,14 v' + (g.bh - 14) + ' h' + (-g.bw) + ' z"/>'; break;
        default:
          svg += '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + g.bw + '" height="' + g.bh + '" rx="' + (n.shape === 'round' ? 16 : 3) + '"/>';
      }
      if (n.shape === 'actor') {
        const ly = y + 62;
        html += box(g.cx - 70, ly, 140, 24, 'dg-label', n.slot != null ? slotHTML(n.slot) : '<span>' + E.md(n.text) + '</span>');
      } else if (n.shape === 'class' && n.slot == null) {
        html += box(x, y, g.bw, g.bh, 'dg-class', '<div class="dg-class-title">' + E.md(n.title) + '</div><div class="dg-class-body">' +
          (n.lines || []).map(l => '<div>' + esc(l) + '</div>').join('') + '</div>');
      } else {
        html += box(x, y, g.bw, g.bh, 'dg-label', n.slot != null ? slotHTML(n.slot) : '<span>' + E.md(n.shape === 'class' ? n.title : n.text) + '</span>');
      }
    });
    svg += '</svg>';
    const el = document.createElement('div');
    el.className = 'dg';
    el.style.aspectRatio = W + ' / ' + H;
    el.style.minWidth = (d.cols * 140) + 'px';
    el.style.maxWidth = W + 'px';
    el.innerHTML = svg + html;
    return el;
  }

  root.Engine = E;
  if (typeof module !== 'undefined' && module.exports) module.exports = E;
})(typeof window !== 'undefined' ? window : globalThis);
