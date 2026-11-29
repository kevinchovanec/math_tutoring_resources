// Checks every content pack against the Test Day Trainer engine.
// Usage (from the repo root):  node test_prep/content/validate.js
//
// For every item it builds the "answer key" response and confirms the engine
// grades it correct, builds a wrong response and confirms it grades wrong, and
// checks the schema rules described in content/README.md.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = __dirname;
const html = fs.readFileSync(path.join(dir, '..', 'test-day-trainer.html'), 'utf8');
const engineSrc = html.split('<script id="engine">')[1].split('</script>')[0];

const ctx = { console, Math, JSON, Date, Object, Array, String, Number, Set, Map, isNaN, parseInt, parseFloat };
ctx.window = { addEventListener() {} };
ctx.TDT = { packs: {}, registerPack(p) { this.packs[p.grade] = p; } };
ctx.window.TDT = ctx.TDT;
vm.createContext(ctx);

const packFiles = fs.readdirSync(dir).filter(f => /^grade\d+\.js$/.test(f));
for (const f of packFiles) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
vm.runInContext(engineSrc, ctx, { filename: 'engine' });
const { Types, gradeItem, TOOLS } = ctx.window.TDTEngine;

// Make sure every grade pack has a script tag in the HTML.
for (const f of packFiles) {
  if (!html.includes(`src="content/${f}"`)) console.warn(`WARN  ${f} is not loaded by test-day-trainer.html — add <script src="content/${f}"></script>`);
}

let errors = 0, warnings = 0, checked = 0;
const err = (id, msg) => { errors++; console.log(`ERROR ${id}: ${msg}`); };
const warn = (id, msg) => { warnings++; console.log(`WARN  ${id}: ${msg}`); };

// Build a response object that should grade as correct.
function keyResponse(it) {
  switch (it.type) {
    case 'mc': return { sel: it.options.findIndex(o => o.ok) };
    case 'ms': return { sel: it.options.map((o, i) => o.ok ? i : -1).filter(i => i >= 0) };
    case 'short': {
      const a = it.answer[0];
      if (it.format === 'fraction') { const m = a.match(/^(?:(\d+) )?(\d+)\/(\d+)$/); return { w: m[1] || '', n: m[2], d: m[3] }; }
      return { v: a };
    }
    case 'dropdown': return { sel: it.menus.map(m => m.answer) };
    case 'drag': { const place = {}; it.tokens.forEach((t, i) => { if (t.zone != null) place[i] = t.zone; }); return { place }; }
    case 'numberline': return { idx: Math.round((it.answer - it.min) / ((it.max - it.min) / it.ticks)) };
    case 'clock': return { h: it.answer.h, m: it.answer.m, touched: true };
    case 'bargraph': return { vals: it.answer.slice(), touched: true };
    case 'lineplot': return { counts: it.answer.slice() };
    case 'angle': return { deg: it.answer, touched: true };
    case 'highlight': return { sel: it.answer.slice() };
    case 'table': return { sel: it.rows.map(r => r.answer) };
    case 'multipart': return { parts: it.parts.map(keyResponse) };
    default: return {};
  }
}
// Build a response that should grade as wrong.
function wrongResponse(it) {
  switch (it.type) {
    case 'mc': return { sel: it.options.findIndex(o => !o.ok) };
    case 'ms': return { sel: [it.options.findIndex(o => !o.ok)] };
    case 'short': return it.format === 'fraction' ? { n: '99', d: '100' } : { v: '987654' };
    case 'dropdown': return { sel: it.menus.map(m => (m.answer + 1) % m.options.length) };
    case 'drag': return { place: {} };
    case 'numberline': { const k = keyResponse(it).idx; return { idx: k === 0 ? 1 : k - 1 }; }
    case 'clock': return { h: it.answer.h, m: (it.answer.m + 5) % 60, touched: true };
    case 'bargraph': return { vals: it.answer.map(v => v + 1), touched: true };
    case 'lineplot': return { counts: it.answer.map(v => v + 1) };
    case 'angle': return { deg: it.answer === 90 ? 45 : 90, touched: true };
    case 'highlight': return { sel: [it.sentences.findIndex((_, i) => !it.answer.includes(i))] };
    case 'table': return { sel: it.rows.map((r, i) => i === 0 ? (r.answer + 1) % it.columns.length : r.answer) };
    case 'multipart': return { parts: [wrongResponse(it.parts[0]), ...it.parts.slice(1).map(keyResponse)] };
    default: return {};
  }
}

function checkShape(it, id, isPart) {
  if (!Types[it.type]) return err(id, `unknown type "${it.type}"`);
  if (!it.prompt) err(id, 'missing prompt');
  if (it.type === 'mc') {
    const ok = it.options.filter(o => o.ok).length;
    if (ok !== 1) err(id, `mc needs exactly 1 correct option (has ${ok})`);
    it.options.filter(o => !o.ok && !o.why).forEach(o => warn(id, `wrong option "${o.t}" has no "why" (needed for feedback & Mistake Detective)`));
  }
  if (it.type === 'ms') {
    const ok = it.options.filter(o => o.ok).length;
    if (it.pick && it.pick !== ok) err(id, `pick is ${it.pick} but ${ok} options are marked ok`);
  }
  if (it.type === 'highlight' && it.pick && it.pick !== it.answer.length) err(id, `pick is ${it.pick} but answer has ${it.answer.length}`);
  if (it.type === 'numberline') {
    const k = (it.answer - it.min) / ((it.max - it.min) / it.ticks);
    if (Math.abs(k - Math.round(k)) > 1e-9) err(id, 'answer does not land on a tick mark');
  }
  if (it.type === 'drag') {
    it.tokens.forEach(t => { if (t.zone != null && !(t.zone >= 0 && t.zone < it.zones.length)) err(id, `token "${t.t}" has bad zone ${t.zone}`); });
    if (it.cap) it.zones.forEach((_, zi) => { const n = it.tokens.filter(t => t.zone === zi).length; if (n > it.cap) err(id, `zone ${zi} needs ${n} tokens but cap is ${it.cap}`); });
  }
  if (it.type === 'dropdown') {
    const slots = (it.text.match(/\{\d+\}/g) || []).length;
    if (slots !== it.menus.length) err(id, `text has ${slots} slots but ${it.menus.length} menus`);
  }
  if (it.type === 'bargraph' && it.answer.some(v => v > it.max)) err(id, 'answer exceeds max');
  if (it.type === 'table') it.rows.forEach(r => { if (!(r.answer >= 0 && r.answer < it.columns.length)) err(id, `table row "${r.t}" has a bad answer`); });
  if (it.type === 'multipart') it.parts.forEach((p, k) => checkShape(p, `${id} part ${'ABCD'[k]}`, true));
  if (!isPart && it.type !== 'write') {
    const good = gradeItem(it, keyResponse(it)), bad = gradeItem(it, wrongResponse(it));
    if (good !== true) err(id, 'answer key does not grade as correct');
    if (bad !== false) err(id, 'a wrong response grades as correct');
  }
}

// Reading-fluency word lists and the pages generated from them.
function checkFluency(grade, fl) {
  const id = `grade ${grade} fluency`;
  const { MEASURES, SOUND_POOL, buildForm } = ctx.window.TDTEngine;
  // Official maximum scores / items per form (math: Early Numeracy guide; NCF-T and MCF: Development Manual Tables 7–8).
  const sizes = { lnf: 100, lwsf: 75, nwf: 220, wrf: 99, ps: 49, av: 25, ncfp: 50, mff1: 40, mfft: 32, ncft: 40, mcf: 42 };
  const { DECKS, factValue } = ctx.window.TDTEngine;
  for (const k of fl.decks || []) {
    if (!DECKS[k]) { err(id, `unknown deck "${k}" (known: ${Object.keys(DECKS).join(', ')})`); continue; }
    if (DECKS[k].subject === 'math') DECKS[k].keys().filter(x => x.startsWith('fact:')).forEach(x => { const v = factValue(x.slice(5)); if (!(v >= 0)) err(id, `deck ${k}: "${x}" has no sensible answer`); });
  }
  const used = new Set((fl.measures || []).map(m => m.id));
  if (used.has('ps')) {
    const ph = (fl.psWords || []).map(x => x.split(':'));
    ph.forEach(([w, s]) => { if (!w || !s || !s.trim()) err(id, `psWords: "${w}" needs the form "word: s o u n d s"`); });
    const n = k => ph.filter(([, s]) => s && s.trim().split(/\s+/).length === k).length;
    if (n(3) < 11 || n(4) < 4) err(id, `psWords needs at least 11 three-sound and 4 four-sound words (has ${n(3)} and ${n(4)})`);
  }
  if (used.has('av')) {
    const av = fl.avWords || [];
    for (const pos of new Set(av.map(a => a[2]))) if (av.filter(a => a[2] === pos).length < 4) err(id, `avWords: need at least 4 "${pos}" words for wrong choices`);
    [[1, 8], [2, 9], [3, 8]].forEach(([lv, k]) => { if (av.filter(a => a[3] === lv).length < k) err(id, `avWords: need at least ${k} level-${lv} words`); });
    if (new Set(av.map(a => a[1])).size !== av.length) err(id, 'avWords: two words share the same picture');
  }
  if (used.has('orf')) {
    if ((fl.stories || []).length < 2) err(id, 'orf needs at least 2 stories (screening reads two)');
    (fl.stories || []).forEach(st => { const n = st.text.split(/\s+/).length; if (n < 80) warn(id, `story "${st.id}" has only ${n} words`); });
  }
  for (const ms of fl.measures || []) if (!MEASURES[ms.id]) err(id, `unknown measure "${ms.id}" (known: ${Object.keys(MEASURES).join(', ')})`);
  for (const w of fl.cvcWords || []) {
    if (!/^[a-z][aeiou][a-z]$/.test(w)) err(id, `cvcWords: "${w}" is not a consonant-vowel-consonant word`);
    else if (!SOUND_POOL.includes(w[0])) err(id, `cvcWords: "${w}" starts with a letter that has no common sound in the pool`);
  }
  if (used.has('wrf') && new Set(fl.sightWords || []).size < 99) warn(id, 'fewer than 99 different sightWords — Word Reading pages will repeat words');
  const avoid = new Set([...(fl.cvcWords || []), ...(fl.sightWords || []), ...(fl.avoid || [])]);
  for (const ms of fl.measures || []) {
    if (!MEASURES[ms.id]) continue;
    for (let trial = 0; trial < 20; trial++) {   // pages are random; check several
      const form = buildForm(ms.id, fl);
      if (sizes[ms.id] && form.targets.length !== sizes[ms.id]) { err(id, `${ms.id} page has ${form.targets.length} items, expected ${sizes[ms.id]}`); break; }
      if (ms.id === 'nwf') {
        const real = form.sections[0].groups.map(g => g.map(i => form.targets[i].t).join('')).filter(w => avoid.has(w));
        if (real.length) { err(id, `nwf page contains real words: ${real.join(', ')}`); break; }
      }
      // Math pages: every fact in range and every answer key right.
      const T = form.targets, bad = [];
      if (ms.id === 'ncfp') T.forEach(t => { const [a, b] = t.key.slice(4).split(' or ').map(Number); if (a === b || a > 120 || b > 120) bad.push(t.t); });
      if (ms.id === 'mff1') T.forEach(t => { const q = t.key.slice(5), v = factValue(q); if (v < 0 || v > 10 || q.split(' ').some(x => +x > 10)) bad.push(q); });
      if (ms.id === 'mfft') T.forEach(t => { const v = factValue(t.key.slice(5)); if (v < 0 || v > 100) bad.push(t.key); });
      if (ms.id === 'ncft') T.forEach(t => {
        const [T0, L, R] = t.tri, dl = Math.abs(T0 - L), dr = Math.abs(R - T0), want = dl === dr ? 1 : dl < dr ? 0 : 2;
        if (t.ans !== want || !(L < R)) bad.push(t.t);
      });
      if (ms.id === 'mcf') T.forEach(t => {
        const v = factValue(t.t);
        if (t.opts[t.ans] !== v || new Set(t.opts).size !== 3 || t.opts.some(o => o < 0)) bad.push(t.t);
      });
      if (bad.length) { err(id, `${ms.id} page has bad items: ${bad.slice(0, 5).join('; ')}`); break; }
      if (ms.id === 'ncft') {
        const n = [0, 1, 2].map(a => T.filter(t => t.ans === a).length);
        if (Math.min(...n) < 12) { err(id, `ncft answers are unbalanced: ${n.join('/')}`); break; }
      }
    }
  }
}

for (const [grade, pack] of Object.entries(ctx.TDT.packs)) {
  const ids = new Set();
  const skills = pack.skills || {};
  if (!pack.skills) warn(`grade ${grade}`, 'no skills catalog — the Study Coach will have nothing to suggest');
  for (const [k, sk] of Object.entries(skills)) {
    if (!['math', 'ela'].includes(sk.subject)) err(`grade ${grade} skill ${k}`, 'subject must be "math" or "ela"');
    if (!sk.name) err(`grade ${grade} skill ${k}`, 'missing name');
    if (sk.tool && !TOOLS[sk.tool]) err(`grade ${grade} skill ${k}`, `unknown tool "${sk.tool}" (see TOOLS in test-day-trainer.html)`);
  }
  // A pack may cover one subject (grade 1 is reading only), but needs at least one.
  if (!pack.math && !pack.ela) err(`grade ${grade}`, 'needs a math or ela section');
  if (pack.fluency) checkFluency(grade, pack.fluency);
  for (const subj of ['math', 'ela']) {
    const sec = pack[subj];
    if (!sec) continue;
    const passages = new Set((sec.passages || []).map(p => p.id));
    if (sec.blueprint) for (const d of Object.keys(sec.blueprint)) { if (!sec.domains[d]) err(`grade ${grade} ${subj}`, `blueprint names unknown domain "${d}"`); else if (!sec.items.some(i => i.domain === d)) err(`grade ${grade} ${subj}`, `blueprint domain "${d}" has no items`); }
    for (const it of sec.items) {
      const id = it.id || '(no id)';
      checked++;
      if (!it.id) err(id, 'missing id');
      if (ids.has(it.id)) err(id, 'duplicate id');
      ids.add(it.id);
      if (!sec.domains[it.domain]) err(id, `unknown domain "${it.domain}"`);
      if (![1, 2, 3].includes(it.level)) err(id, 'level must be 1, 2, or 3');
      if (it.passage && !passages.has(it.passage)) err(id, `unknown passage "${it.passage}"`);
      if (!it.skill) warn(id, 'no skill tag (it won’t count toward Study Coach suggestions)');
      else if (!skills[it.skill]) err(id, `unknown skill "${it.skill}"`);
      else if (skills[it.skill].subject !== subj) err(id, `skill "${it.skill}" belongs to ${skills[it.skill].subject}, not ${subj}`);
      checkShape(it, id, false);
    }
    // Every level should have items so The Climb can move up and down.
    for (const L of [1, 2, 3]) if (!sec.items.some(i => i.level === L && i.type !== 'write')) warn(`grade ${grade} ${subj}`, `no level-${L} items (The Climb needs all three)`);
  }
}

console.log(`\n${checked} items checked in ${packFiles.length} pack(s): ${errors} error(s), ${warnings} warning(s).`);
process.exit(errors ? 1 : 0);
