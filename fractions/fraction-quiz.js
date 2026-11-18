/* Fraction Quiz — shared by fraction-ruler.html and fraction-shapes.html.
 *
 * The question formats mirror the fraction items in test_prep/content (grade3.js, grade4.js),
 * which were modeled on Wisconsin Forward Exam sample items: choose <, >, or =; pick the
 * equivalent fraction (wrong choices come from real mistakes); "select TWO"; place a point on a
 * number line; name a shaded part; sort against 1/2 or 1 whole. The numbers are generated.
 *
 * Grade 3 (CCSS 3.NF): denominators 2, 3, 4, 6, 8.
 * Grade 4 (CCSS 4.NF): denominators 2, 3, 4, 5, 6, 8, 10, 12, plus benchmark and
 * common-denominator comparisons, mixed numbers, and "select TWO" equivalents.
 *
 * Each app supplies the pictures through `visual` (see FracQuiz.attach below).
 */
(function () {
  'use strict';

  /* ---------------- math helpers ---------------- */
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const lcm = (a, b) => (a * b) / gcd(a, b);
  const same = (a, b) => a[0] * b[1] === b[0] * a[1];
  const cmp = (a, b) => Math.sign(a[0] * b[1] - b[0] * a[1]);
  const ri = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const weighted = list => { const t = list.reduce((s, x) => s + x[1], 0); let r = Math.random() * t; for (const [v, w] of list) { if ((r -= w) < 0) return v; } return list[0][0]; };

  const F = (n, d) => `<span class="fq-frac"><span>${n}</span><span>${d}</span></span>`;
  const Ff = f => F(f[0], f[1]);
  // Mixed number display: 11/8 -> 1 3/8
  const Fm = f => {
    const w = Math.floor(f[0] / f[1]), r = f[0] % f[1];
    if (w === 0) return Ff(f);
    if (r === 0) return String(w);
    return `<span class="fq-mixed">${w}${F(r, f[1])}</span>`;
  };
  const HALF = F(1, 2);
  const halfOf = d => (d % 2 ? `${(d - 1) / 2}½` : String(d / 2));
  const SYM = { '-1': '<', '0': '=', '1': '>' };
  const NAMES = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'] };
  const pl = (n, w) => `${n} ${n === 1 ? w : w + 's'}`;
  const piece = (d, n) => (NAMES[d] ? NAMES[d][n === 1 ? 0 : 1] : (n === 1 ? `${d}th` : `${d}ths`));

  const GRADES = {
    3: { dens: [2, 3, 4, 6, 8] },
    4: { dens: [2, 3, 4, 5, 6, 8, 10, 12] },
  };

  const TOPICS = {
    compare:   { icon: '⚖️', label: 'Compare' },
    equiv:     { icon: '🟰', label: 'Equivalent' },
    name:      { icon: '🔎', label: 'Name it' },
    build:     { icon: '📍', label: 'Place it' },
    benchmark: { icon: '½', label: 'Half & whole' },
  };
  const MIX = [['compare', 3], ['equiv', 3], ['name', 2], ['build', 2], ['benchmark', 2]];
  const ROUND = 10;

  /* ---------------- generators ----------------
   * Every problem: { topic, sig, prompt, hint, explain, answer kind fields, reveal }
   *   kind 'symbol'  : a, b, answer ('<' | '>' | '=')
   *   kind 'choice'  : choices [{ html, ok, why }], pick (1 or 2)
   *   kind 'visual'  : visual spec handed to the app; check(value) -> { ok, why }
   * reveal: { fracs, wholes, ref } — the app draws it after the answer.
   */

  function genCompare(g) {
    const dens = GRADES[g].dens;
    const s = weighted(g === 3
      ? [['same-den', 3], ['same-num', 3], ['equal', 2]]
      : [['same-den', 1], ['same-num', 2], ['equal', 2], ['benchmark', 2], ['common-den', 3]]);
    let a, b, hint, explain;
    if (s === 'same-den') {
      const d = pick(dens.filter(x => x >= 3));
      const n1 = ri(1, d); let n2; do { n2 = ri(1, d); } while (n2 === n1);
      a = [n1, d]; b = [n2, d];
      hint = 'Same-size pieces: compare how many pieces.';
      explain = `Both are ${piece(d, 2)}, so the pieces are the same size. ${pl(Math.max(n1, n2), 'piece')} are more than ${pl(Math.min(n1, n2), 'piece')}.`;
    } else if (s === 'same-num') {
      const ds = shuffle(dens).slice(0, 2);
      const n = ri(1, Math.max(1, Math.min(...ds) - 1));
      a = [n, ds[0]]; b = [n, ds[1]];
      const big = Math.min(...ds), small = Math.max(...ds);
      hint = 'Same number of pieces: which pieces are bigger?';
      explain = `Both have ${n} ${n === 1 ? 'piece' : 'pieces'}. A whole cut into ${big} parts has bigger pieces than a whole cut into ${small} parts, so ${piece(big, 2)} are bigger than ${piece(small, 2)}.`;
    } else if (s === 'equal') {
      const pairs = [];
      dens.forEach(d => { for (let n = 1; n < d; n++) if (gcd(n, d) === 1) for (let k = 2; d * k <= 12; k++) if (dens.includes(d * k)) pairs.push([[n, d], [n * k, d * k], k]); });
      const [x, y, k] = pick(pairs);
      [a, b] = Math.random() < 0.5 ? [x, y] : [y, x];
      hint = 'Try multiplying the top and bottom of one fraction by the same number.';
      explain = `${x[0]} × ${k} = ${y[0]} and ${x[1]} × ${k} = ${y[1]}, so ${Ff(x)} = ${Ff(y)}. Different numbers, same amount.`;
    } else if (s === 'benchmark') {
      const ds = shuffle(dens.filter(d => d >= 3)).slice(0, 2);
      const lo = [ri(1, Math.ceil(ds[0] / 2) - 1), ds[0]];
      const hi = [ri(Math.floor(ds[1] / 2) + 1, ds[1] - 1), ds[1]];
      [a, b] = Math.random() < 0.5 ? [lo, hi] : [hi, lo];
      hint = `Compare each fraction to ${HALF}. What is half of each bottom number?`;
      explain = `Half of ${lo[1]} is ${halfOf(lo[1])}, and ${lo[0]} is less, so ${Ff(lo)} is less than ${HALF}. Half of ${hi[1]} is ${halfOf(hi[1])}, and ${hi[0]} is more, so ${Ff(hi)} is more than ${HALF}.`;
    } else { // common-den
      const pairs = [];
      dens.forEach(d1 => dens.forEach(d2 => { if (d1 < d2 && lcm(d1, d2) <= 12) pairs.push([d1, d2]); }));
      let d1, d2;
      do {
        [d1, d2] = shuffle(pick(pairs));
        a = [ri(1, d1 - 1), d1]; b = [ri(1, d2 - 1), d2];
      } while (same(a, b) || a[0] === b[0]);
      const L = lcm(d1, d2);
      const ra = [a[0] * L / d1, L], rb = [b[0] * L / d2, L];
      hint = 'Rename the fractions so they have the same bottom number.';
      const ren = [a[1] !== L ? `${Ff(a)} = ${Ff(ra)}` : '', b[1] !== L ? `${Ff(b)} = ${Ff(rb)}` : ''].filter(Boolean).join(' and ');
      explain = `Rename with ${piece(L, 2)}: ${ren}. Now compare ${ra[0]} and ${rb[0]} ${piece(L, 2)}.`;
    }
    const ans = SYM[cmp(a, b)];
    return {
      topic: 'compare', kind: 'symbol', strategy: s, a, b, answer: ans,
      sig: `c${a}|${b}`,
      prompt: 'Choose the symbol that makes the comparison true.',
      hint, explain: `${explain} So ${Ff(a)} ${ans} ${Ff(b)}.`,
      reveal: { fracs: [a, b], wholes: 1 },
      check(v) {
        if (v === ans) return { ok: true };
        let why;
        if (ans === '=') why = 'These look different, but they are the same amount. Bigger numbers don’t always mean a bigger fraction.';
        else if (v === '=') why = 'These are not the same amount — look at the picture below.';
        else if (s === 'same-num') why = 'A bigger bottom number means the whole is cut into MORE pieces, so each piece is SMALLER.';
        else if (s === 'same-den') why = 'Check the symbol: the open mouth of &lt; or &gt; faces the bigger amount.';
        else if ((a[0] > b[0] && a[1] > b[1] && v === '>') || (b[0] > a[0] && b[1] > a[1] && v === '<')) why = 'Bigger numbers don’t always mean a bigger fraction — the size of the pieces matters too.';
        else why = 'Not quite. The open mouth of &lt; or &gt; faces the bigger amount.';
        return { ok: false, why };
      },
    };
  }

  function equivDens(g) { return GRADES[g].dens; }

  function genPickEquiv(g) {
    const dens = equivDens(g);
    const two = g === 4 && Math.random() < 0.4;
    const bases = [];
    dens.filter(d => d <= 6).forEach(d => { for (let n = 1; n < d; n++) if (gcd(n, d) === 1) {
      const ks = []; for (let k = 1; d * k <= 12; k++) if (dens.includes(d * k)) ks.push(k);
      if (ks.length >= (two ? 3 : 2)) bases.push([[n, d], ks]);
    } });
    const [base, ks] = pick(bases);
    const kk = shuffle(ks);
    const t = [base[0] * kk[0], base[1] * kk[0]];
    const oks = kk.slice(1, two ? 3 : 2).map(k => [base[0] * k, base[1] * k]);
    const [tn, td] = t;
    const add = ri(1, 3);
    const cands = shuffle([
      [[tn + add, td + add], `Added ${add} to the top and bottom. Adding doesn’t make an equivalent fraction — multiply or divide both by the same number.`],
      [[tn, td * 2], 'Changed only the bottom number. Whatever you do to the bottom, do to the top too.'],
      [[tn * 2, td], 'Changed only the top number. Whatever you do to the top, do to the bottom too.'],
      [[td, tn], `Flipped the fraction. ${Ff(t)} is less than 1, but this one is more than 1.`],
      [[tn * 2, td * 3], 'Multiplied the top and bottom by different numbers.'],
      [[tn + 1, td * 2], 'This is close, but the top and bottom were not changed by the same amount.'],
      ...(tn > 1 ? [[[tn - 1, td - 1], 'Took the same number away from the top and bottom — that changes the amount.']] : []),
      ...(td > 2 ? [[[tn, td - 1], 'Changed only the bottom number.']] : []),
    ]);
    const used = new Set([...oks, t].map(String));
    const wrong = [];
    for (const [f, why] of cands) {
      if (wrong.length >= 3) break;
      if (f[0] <= 0 || f[1] <= 1 || f[1] > 24 || same(f, t) || used.has(String(f))) continue;
      used.add(String(f)); wrong.push({ f, why });
    }
    const choices = shuffle([...oks.map(f => ({ f, ok: true })), ...wrong]).map(c => ({ html: Ff(c.f), ok: !!c.ok, why: c.why }));
    const how = f => (f[1] > td ? `${tn} × ${f[1] / td} = ${f[0]} and ${td} × ${f[1] / td} = ${f[1]}` : `${tn} ÷ ${td / f[1]} = ${f[0]} and ${td} ÷ ${td / f[1]} = ${f[1]}`);
    return {
      topic: 'equiv', kind: 'choice', pick: two ? 2 : 1, choices,
      sig: `e${t}`,
      prompt: two ? `Select the <b>TWO</b> fractions that are equivalent to ${Ff(t)}.` : `Which fraction is equivalent to ${Ff(t)}?`,
      hint: 'Equivalent fractions: multiply or divide the top AND bottom by the same number.',
      explain: oks.map(f => `${how(f)}, so ${Ff(t)} = ${Ff(f)}.`).join(' '),
      reveal: { fracs: [t, ...oks], wholes: 1 },
    };
  }

  function genTwin(g) {
    const dens = equivDens(g);
    const opts = [];
    dens.forEach(d => { for (let n = 1; n < d; n++) if (gcd(n, d) === 1) for (let k = 2; d * k <= 12; k++) if (dens.includes(d * k)) opts.push([[n, d], k]); });
    const [base, k] = pick(opts);
    const down = g === 4 && Math.random() < 0.35; // 6/8 = ?/4
    const a = down ? [base[0] * k, base[1] * k] : base;
    const d2 = down ? base[1] : base[1] * k;
    const n2 = a[0] * d2 / a[1];
    const explain = down
      ? `Every ${k} ${piece(a[1], 2)} make 1 ${piece(d2, 1)}, so ${a[0]} ${piece(a[1], a[0])} = ${n2} ${piece(d2, n2)}. ${a[0]} ÷ ${k} = ${n2} and ${a[1]} ÷ ${k} = ${d2}.`
      : `Each ${piece(a[1], 1)} is the same as ${k} ${piece(d2, 2)}, so ${a[0]} ${piece(a[1], a[0])} = ${n2} ${piece(d2, n2)}. ${a[0]} × ${k} = ${n2} and ${a[1]} × ${k} = ${d2}.`;
    return {
      topic: 'equiv', kind: 'visual',
      sig: `t${a}|${d2}`,
      prompt: `Find the missing number: ${Ff(a)} = ${F('<span class="fq-live">?</span>', d2)}`,
      visual: { type: 'twin', a, d2 },
      hint: 'Shade your picture so it covers exactly the same amount as the first picture.',
      explain,
      reveal: { fracs: [a, [n2, d2]], wholes: 1 },
      check(v) {
        if (v === n2) return { ok: true };
        let why;
        if (v === a[0]) why = `You kept the same top number. ${cap(piece(d2, 2))} are ${d2 > a[1] ? 'smaller' : 'bigger'} pieces, so you need ${d2 > a[1] ? 'more' : 'fewer'} of them.`;
        else if (d2 > a[1] && v === a[0] + (d2 - a[1])) why = `You added ${d2 - a[1]} to the top because the bottom went up by ${d2 - a[1]}. Equivalent fractions multiply, they don’t add.`;
        else why = `${F(v, d2)} is ${cmp([v, d2], a) > 0 ? 'more' : 'less'} than ${Ff(a)}. The two pictures should end at the same spot.`;
        return { ok: false, why };
      },
    };
  }

  function genName(g, app) {
    const dens = GRADES[g].dens;
    const improper = Math.random() < (g === 4 ? 0.3 : 0.15);
    let d, n;
    if (improper) { d = pick(dens.filter(x => x <= (app === 'line' ? 8 : 6))); n = ri(d + 1, 2 * d - 1); }
    else { d = pick(dens); n = ri(1, d - 1); }
    const f = [n, d], wholes = n > d ? 2 : 1;
    const cands = app === 'line' ? [
      [[n, d + 1], `Counted the tick marks. Count the jumps (spaces) between 0 and 1 instead — there are ${d}.`],
      [[n + 1, d], 'Counted the tick mark at 0. Start counting jumps after 0.'],
      ...(wholes === 2 ? [[[n, 2 * d], `Counted every jump from 0 to 2. The bottom number is the jumps in ONE whole: ${d}.`]] : []),
      ...(wholes === 1 ? [[[d - n, d], 'Counted back from 1. Count jumps starting at 0.']] : []),
      [[d, n], 'Flipped the top and bottom numbers.'],
    ] : [
      ...(wholes === 1 ? [[[d - n, d], 'Counted the parts that are NOT shaded.']] : []),
      ...(wholes === 1 ? [[[n, d - n], 'Compared shaded parts to unshaded parts. The bottom number is ALL the equal parts in the whole.']] : []),
      ...(wholes === 2 ? [[[n, 2 * d], `Counted the parts in both shapes. Each shape is 1 whole, so the bottom number is ${d}.`]] : []),
      ...(wholes === 2 ? [[[n - d, d], `Counted only the second shape. The first shape is a whole ${F(d, d)}, too.`]] : []),
      [[d, n], 'Flipped the top and bottom numbers.'],
      [[n + 1, d], 'Miscounted the shaded parts — touch each one as you count.'],
    ];
    const seen = [f];
    const wrong = [];
    for (const [c, why] of cands) {
      if (wrong.length >= 3) break;
      if (c[0] <= 0 || c[1] <= 0 || seen.some(s => same(s, c))) continue;
      seen.push(c); wrong.push({ html: Ff(c), why });
    }
    const shape = pick(['circle', 'square']);
    return {
      topic: 'name', kind: 'choice', pick: 1,
      sig: `n${f}`,
      prompt: app === 'line'
        ? (wholes === 2 ? 'What fraction does the point show? Each whole is split into equal parts.' : 'What fraction does the point show?')
        : (wholes === 2 ? 'Each shape is <b>1 whole</b>. What fraction is shaded in all?' : `What fraction of the ${shape} is shaded?`),
      visual: { type: 'show', f, wholes, shape },
      choices: shuffle([{ html: Ff(f), ok: true }, ...wrong]),
      hint: app === 'line' ? 'Bottom number: how many equal jumps from 0 to 1? Top number: how many jumps from 0 to the point?' : 'Bottom number: how many equal parts in ONE whole? Top number: how many parts are shaded?',
      explain: app === 'line'
        ? `There are ${d} equal jumps from 0 to 1, so each jump is ${F(1, d)}. The point is ${pl(n, 'jump')} from 0: ${Ff(f)}.`
        : `Each whole has ${d} equal parts, so each part is ${F(1, d)}. ${pl(n, 'part')} ${n === 1 ? 'is' : 'are'} shaded: ${Ff(f)}.`,
      reveal: { fracs: [f], wholes, shape },
    };
  }

  function genBuild(g, app) {
    const dens = GRADES[g].dens;
    const r = Math.random();
    let d, n, p;
    if (r < (g === 4 ? 0.3 : 0.2)) { // finer pieces than the fraction: place 1/2 on eighths
      const opts = [];
      dens.forEach(dd => { for (let nn = 1; nn < dd; nn++) if (gcd(nn, dd) === 1) for (let k = 2; dd * k <= (app === 'line' ? 12 : 8); k++) if (dens.includes(dd * k)) opts.push([nn, dd, dd * k]); });
      [n, d, p] = pick(opts);
    } else if (r < (g === 4 ? 0.55 : 0.35)) { // more than one whole
      d = pick(dens.filter(x => x <= (app === 'line' ? 8 : 6))); n = ri(d + 1, 2 * d - 1); p = d;
    } else { d = pick(dens); n = ri(1, d - 1); p = d; }
    const f = [n, d], wholes = n > d ? 2 : 1, want = n * p / d;
    const shown = (g === 4 && wholes === 2 && Math.random() < 0.5) ? Fm(f) : Ff(f);
    const shape = pick(['circle', 'square']);
    return {
      topic: 'build', kind: 'visual',
      sig: `b${f}|${p}`,
      prompt: app === 'line' ? `Click to place a point at ${shown} on the number line.` : (wholes === 2 ? `Each shape is <b>1 whole</b>. Shade ${shown}.` : `Shade ${shown} of the ${shape}.`),
      visual: { type: 'build', p, wholes, shape },
      hint: p !== d ? `The parts here are ${piece(p, 2)}, not ${piece(d, 2)}. How many ${piece(p, 2)} make ${Ff(f)}?`
        : wholes === 2 ? `${F(d, d)} is 1 whole. How many more ${piece(d, 2)} after that?`
        : app === 'line' ? `Each jump is ${F(1, d)}. Count ${pl(n, 'jump')} from 0.` : `Each part is ${F(1, d)}. Shade ${n} of them.`,
      explain: p !== d ? `${Ff(f)} = ${F(want, p)}, so it is ${want} ${piece(p, want)}${app === 'line' ? ' from 0' : ''}.`
        : wholes === 2 ? `${Ff(f)} is ${F(d, d)} (1 whole) and ${n - d} more ${piece(d, n - d)}.`
        : `${Ff(f)} is ${n} ${piece(d, n)}${app === 'line' ? ', counting jumps from 0' : ''}.`,
      reveal: { fracs: p !== d ? [f, [want, p]] : [f], wholes, shape },
      check(v) {
        if (v === want) return { ok: true };
        let why = app === 'line' ? `Your point is at ${F(v, p)}.` : `You shaded ${F(v, p)}.`;
        if (p !== d && v === n) why += ` You counted ${pl(n, 'part')}, but each part here is ${F(1, p)}, not ${F(1, d)}.`;
        else if (v === want - 1) why += app === 'line' ? ' One jump short — the 0 tick isn’t a jump. Count the spaces.' : ' One part short.';
        else if (v === want + 1) why += app === 'line' ? ' One jump too far — start counting after 0.' : ' One part too many.';
        else if (p === d && v === d - n) why += ' That’s the part that is left over.';
        return { ok: false, why };
      },
    };
  }

  function genBenchmark(g) {
    const dens = GRADES[g].dens;
    const half = g === 4 && Math.random() < 0.55;
    const cat = pick(['less', 'equal', 'more']);
    let d, n;
    if (half) {
      d = cat === 'equal' ? pick(dens.filter(x => x % 2 === 0)) : pick(dens.filter(x => x >= 3));
      n = cat === 'equal' ? d / 2 : cat === 'less' ? ri(1, Math.ceil(d / 2) - 1) : ri(Math.floor(d / 2) + 1, d - 1);
    } else {
      d = pick(dens.filter(x => x <= 8));
      n = cat === 'equal' ? d : cat === 'less' ? ri(1, d - 1) : ri(d + 1, 2 * d - 1);
    }
    const f = [n, d];
    const ref = half ? HALF : '1 whole';
    const words = { less: 'less than', equal: 'equal to', more: half ? 'greater than' : 'more than' };
    const choices = ['less', 'equal', 'more'].map(c => ({ html: `${cap(words[c])} ${ref}`, ok: c === cat, val: c }));
    choices.forEach(c => {
      if (c.ok) return;
      c.why = half
        ? `Half of ${d} is ${halfOf(d)}. Compare ${n} to ${halfOf(d)}.`
        : (c.val === 'more' && n < d) ? `${d} pieces make 1 whole, and there are only ${n}. A big bottom number doesn’t make a fraction big.`
        : `${d} pieces make 1 whole. Compare the top number (${n}) to ${d}.`;
    });
    return {
      topic: 'benchmark', kind: 'choice', pick: 1, choices,
      sig: `h${f}|${half}`,
      prompt: `Is ${Ff(f)} less than, equal to, or ${words.more} ${ref}?`,
      hint: half ? `What is half of ${d}? A fraction equal to ${HALF} has a top number that is half of its bottom number.` : 'Compare the top number to the bottom number. Same number? Top bigger? Top smaller?',
      explain: half
        ? `Half of ${d} is ${halfOf(d)}, so ${F(halfOf(d), d)} = ${HALF}. ${n} is ${words[cat]} ${halfOf(d)}, so ${Ff(f)} is ${words[cat]} ${HALF}.`
        : `${d} ${piece(d, 2)} make 1 whole. ${n} is ${words[cat]} ${d}, so ${Ff(f)} is ${words[cat]} 1 whole.`,
      reveal: { fracs: [f], wholes: n > d ? 2 : 1, ref: half ? [1, 2] : [1, 1] },
    };
  }

  const cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);

  function generate(topic, g, app) {
    switch (topic) {
      case 'compare': return genCompare(g);
      case 'equiv': return Math.random() < 0.5 ? genPickEquiv(g) : genTwin(g);
      case 'name': return genName(g, app);
      case 'build': return genBuild(g, app);
      default: return genBenchmark(g);
    }
  }

  /* ---------------- styles ---------------- */
  const CSS = `
  .fq-tabs { display:flex; gap:6px; background:#fff; border:2px solid #F0E8D8; border-radius:16px; padding:5px; margin-bottom:22px; box-shadow:0 4px 20px rgba(0,0,0,.08); }
  .fq-tabs button { font-family:'Nunito',sans-serif; font-weight:800; font-size:.95rem; border:none; background:transparent; color:#888; padding:9px 18px; border-radius:11px; cursor:pointer; }
  .fq-tabs button.on { background:#A78BFA; color:#fff; box-shadow:0 3px 0 #7c5fcf; }
  .fq { width:100%; max-width:820px; font-family:'Nunito',sans-serif; color:#2D2D2D; }
  .fq-bar { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:16px; }
  .fq-seg { display:flex; background:#fff; border:2px solid #F0E8D8; border-radius:12px; overflow:hidden; }
  .fq-seg button, .fq-chip { font-family:'Nunito',sans-serif; font-weight:800; font-size:.85rem; border:none; background:#fff; color:#777; padding:8px 12px; cursor:pointer; }
  .fq-seg button.on { background:#2D2D2D; color:#fff; }
  .fq-chip { border:2px solid #E0D8CC; border-radius:99px; padding:6px 12px; }
  .fq-chip.on { background:#F3F0FF; color:#7c5fcf; border-color:#A78BFA; }
  .fq-card { background:#fff; border-radius:24px; padding:24px 28px 28px; box-shadow:0 4px 20px rgba(0,0,0,.10); border:2px solid #F0E8D8; }
  .fq-top { display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; font-weight:800; font-size:.85rem; color:#999; margin-bottom:10px; }
  .fq-dots { display:flex; gap:4px; align-items:center; }
  .fq-dots i { width:12px; height:12px; border-radius:50%; background:#EEE6D8; display:inline-block; }
  .fq-dots i.ok { background:#6BCB77; } .fq-dots i.no { background:#FF6B6B; } .fq-dots i.now { outline:2px solid #A78BFA; outline-offset:1px; }
  .fq-tag { display:inline-block; font-size:.75rem; font-weight:800; color:#7c5fcf; background:#F3F0FF; border-radius:99px; padding:3px 10px; margin-bottom:8px; }
  .fq-prompt { font-size:1.35rem; font-weight:800; line-height:1.5; margin-bottom:14px; }
  .fq-frac { display:inline-flex; flex-direction:column; align-items:center; vertical-align:middle; line-height:1.05; margin:0 3px; font-weight:900; }
  .fq-frac > span:first-child { border-bottom:2.5px solid currentColor; padding:0 4px; }
  .fq-frac > span:last-child { padding:0 4px; }
  .fq-mixed { white-space:nowrap; font-weight:900; }
  .fq-live { color:#7c5fcf; }
  .fq-visual svg, .fq-reveal svg { display:block; width:100%; overflow:visible; }
  .fq-visual { margin:6px 0 14px; }
  .fq-cmp { display:flex; align-items:center; justify-content:center; gap:16px; font-size:2.2rem; margin:6px 0 16px; }
  .fq-box { width:64px; height:64px; border:3px dashed #CFC6B8; border-radius:14px; display:flex; align-items:center; justify-content:center; font-weight:900; color:#7c5fcf; }
  .fq-box.filled { border-style:solid; border-color:#A78BFA; background:#F3F0FF; }
  .fq-answers { display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-bottom:14px; }
  .fq-opt { font-family:'Nunito',sans-serif; font-weight:800; font-size:1.25rem; min-width:84px; padding:12px 18px; border-radius:14px; border:2.5px solid #E0D8CC; background:#fff; color:#2D2D2D; cursor:pointer; transition:transform .1s; }
  .fq-opt:hover:not(:disabled) { border-color:#BBAA99; transform:translateY(-1px); }
  .fq-opt.sel { border-color:#A78BFA; background:#F3F0FF; }
  .fq-opt.right { border-color:#6BCB77; background:#EAF8EC; }
  .fq-opt.wrong { border-color:#FF6B6B; background:#FFECEC; }
  .fq-opt:disabled { cursor:default; }
  .fq-opt.sym { font-size:1.8rem; min-width:72px; }
  .fq-actions { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; }
  .fq-btn { font-family:'Nunito',sans-serif; font-weight:800; font-size:1rem; border:none; border-radius:12px; padding:11px 22px; cursor:pointer; }
  .fq-btn.go { background:#A78BFA; color:#fff; box-shadow:0 3px 0 #7c5fcf; }
  .fq-btn.go:disabled { background:#D9D0F5; box-shadow:none; cursor:default; }
  .fq-btn.soft { background:#fff; color:#777; border:2px solid #E0D8CC; }
  .fq-btn.next { background:#6BCB77; color:#fff; box-shadow:0 3px 0 #4fa95b; }
  .fq-hint { margin-top:14px; background:#FFF8DC; border:2px solid #FFE58A; border-radius:14px; padding:10px 16px; font-weight:700; line-height:1.6; }
  .fq-fb { margin-top:16px; border-radius:16px; padding:14px 18px; font-weight:700; line-height:1.65; }
  .fq-fb.ok { background:#EAF8EC; border:2px solid #BFE8C5; }
  .fq-fb.no { background:#FFF1F1; border:2px solid #FFD0D0; }
  .fq-fb b.h { font-size:1.15rem; display:block; margin-bottom:4px; }
  .fq-fb .why { margin-bottom:6px; }
  .fq-reveal { margin-top:12px; }
  .fq-sum { text-align:center; }
  .fq-sum h2 { font-size:2rem; font-weight:900; margin-bottom:4px; }
  .fq-rows { max-width:420px; margin:16px auto; text-align:left; }
  .fq-row { display:flex; align-items:center; gap:10px; margin:6px 0; font-weight:700; }
  .fq-row span:first-child { width:140px; }
  .fq-meter { flex:1; height:12px; background:#EEE6D8; border-radius:99px; overflow:hidden; }
  .fq-meter i { display:block; height:100%; background:#6BCB77; }
  .fq-note { font-size:.8rem; color:#999; font-weight:600; margin-top:14px; line-height:1.5; }
  @media (max-width:520px) { .fq-card { padding:18px 14px 22px; } .fq-prompt { font-size:1.15rem; } .fq-cmp { font-size:1.8rem; gap:10px; } }
  `;

  /* ---------------- quiz shell ---------------- */
  const LS = 'fractionQuiz.v1';
  function loadPrefs() {
    let p = null;
    try { p = JSON.parse(localStorage.getItem(LS)); } catch (e) { p = null; }
    if (!p || !GRADES[p.grade]) {
      let g = 4;
      try { const t = JSON.parse(localStorage.getItem('testDayTrainer.v1')); if (t && GRADES[t.grade]) g = t.grade; } catch (e) { /* ignore */ }
      p = Object.assign({ grade: g, topic: 'mix' }, p || {}, { grade: g });
    }
    if (p.topic !== 'mix' && !TOPICS[p.topic]) p.topic = 'mix';
    return p;
  }
  function savePrefs(p) { try { localStorage.setItem(LS, JSON.stringify(p)); } catch (e) { /* storage blocked */ } }

  /**
   * FracQuiz.attach({ app, explore, root, labels, visual })
   *   app      'line' | 'shapes' — picks wording and wrong-answer reasons
   *   explore  element holding the explore view (hidden while quizzing)
   *   root     empty element the quiz renders into
   *   labels   optional topic label overrides, e.g. { build: { icon, label } }
   *   visual   { show(el, spec), build(el, spec, onChange) -> { get() },
   *              twin(el, spec, onChange) -> { get() }, reveal(el, spec) }
   */
  function attach(cfg) {
    const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
    const topics = JSON.parse(JSON.stringify(TOPICS));
    Object.entries(cfg.labels || {}).forEach(([k, v]) => Object.assign(topics[k], v));

    const tabs = document.createElement('div');
    tabs.className = 'fq-tabs';
    tabs.innerHTML = '<button data-m="explore" class="on">🔍 Explore</button><button data-m="quiz">🎯 Practice Quiz</button>';
    cfg.explore.parentNode.insertBefore(tabs, cfg.explore);
    cfg.root.style.display = 'none';

    const prefs = loadPrefs();
    let S = null;

    function setMode(m) {
      tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
      cfg.explore.style.display = m === 'explore' ? '' : 'none';
      cfg.root.style.display = m === 'quiz' ? '' : 'none';
      if (m === 'quiz' && !S) newRound();
    }
    tabs.onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };

    function newRound(retry) {
      S = { queue: retry ? shuffle(retry) : null, i: 0, results: [], missed: [], sigs: new Set(), cur: null };
      next();
    }
    function makeProblem() {
      for (let tries = 0; tries < 30; tries++) {
        const t = prefs.topic === 'mix' ? weighted(MIX) : prefs.topic;
        const p = generate(t, prefs.grade, cfg.app);
        if (!S.sigs.has(p.sig) || tries === 29) { S.sigs.add(p.sig); return p; }
      }
    }
    function next() {
      const total = S.queue ? S.queue.length : ROUND;
      if (S.i >= total) return summary();
      S.cur = S.queue ? S.queue[S.i] : makeProblem();
      if (S.cur.choices) S.cur.choices = shuffle(S.cur.choices);
      if (S.cur.topic === 'benchmark') S.cur.choices.sort((a, b) => ['less', 'equal', 'more'].indexOf(a.val) - ['less', 'equal', 'more'].indexOf(b.val));
      render();
    }

    function bar() {
      const chip = (k, t) => `<button class="fq-chip ${prefs.topic === k ? 'on' : ''}" data-topic="${k}">${t}</button>`;
      return `<div class="fq-bar">
        <div class="fq-seg">${[3, 4].map(g => `<button data-grade="${g}" class="${prefs.grade === g ? 'on' : ''}">Grade ${g}</button>`).join('')}</div>
        ${chip('mix', '🎲 Mix')}${Object.entries(topics).map(([k, t]) => chip(k, `${t.icon} ${t.label}`)).join('')}
      </div>`;
    }
    function bindBar() {
      cfg.root.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { prefs.grade = +b.dataset.grade; savePrefs(prefs); newRound(); });
      cfg.root.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => { prefs.topic = b.dataset.topic; savePrefs(prefs); newRound(); });
    }

    function render() {
      const p = S.cur, total = S.queue ? S.queue.length : ROUND;
      const dots = Array.from({ length: total }, (_, i) => `<i class="${i < S.results.length ? (S.results[i].ok ? 'ok' : 'no') : i === S.i ? 'now' : ''}"></i>`).join('');
      const t = topics[p.topic];
      cfg.root.innerHTML = `<div class="fq">${bar()}
        <div class="fq-card">
          <div class="fq-top"><span>${S.queue ? '🔁 Practicing missed questions · ' : ''}Question ${S.i + 1} of ${total}</span><span class="fq-dots">${dots}</span></div>
          <span class="fq-tag">${t.icon} ${t.label}</span>
          <div class="fq-prompt">${p.prompt}</div>
          ${p.kind === 'symbol' ? `<div class="fq-cmp">${Ff(p.a)}<div class="fq-box" id="fq-box">?</div>${Ff(p.b)}</div>` : ''}
          <div class="fq-visual" id="fq-visual"></div>
          <div class="fq-answers" id="fq-answers"></div>
          <div class="fq-actions" id="fq-actions">
            <button class="fq-btn soft" id="fq-hintbtn">💡 Hint</button>
            <button class="fq-btn go" id="fq-check" disabled>Check</button>
          </div>
          <div id="fq-hint"></div>
          <div id="fq-fb"></div>
          <div class="fq-reveal" id="fq-reveal"></div>
        </div></div>`;
      bindBar();
      const $ = id => document.getElementById(id);
      const check = $('fq-check');
      let value = null, ctrl = null;
      const started = Date.now();
      let hinted = false;

      if (p.kind === 'symbol') {
        $('fq-answers').innerHTML = ['<', '>', '='].map(s => `<button class="fq-opt sym" data-v="${s}">${s === '<' ? '&lt;' : s === '>' ? '&gt;' : '='}</button>`).join('');
        $('fq-answers').onclick = e => {
          const b = e.target.closest('.fq-opt'); if (!b || b.disabled) return;
          value = b.dataset.v;
          $('fq-answers').querySelectorAll('.fq-opt').forEach(x => x.classList.toggle('sel', x === b));
          $('fq-box').textContent = value; $('fq-box').classList.add('filled');
          check.disabled = false;
        };
      } else if (p.kind === 'choice') {
        if (p.visual) cfg.visual.show($('fq-visual'), p.visual);
        $('fq-answers').innerHTML = p.choices.map((c, i) => `<button class="fq-opt" data-i="${i}">${c.html}</button>`).join('');
        const chosen = new Set();
        $('fq-answers').onclick = e => {
          const b = e.target.closest('.fq-opt'); if (!b || b.disabled) return;
          const i = +b.dataset.i;
          if (p.pick === 1) chosen.clear();
          if (chosen.has(i)) chosen.delete(i); else if (chosen.size < p.pick) chosen.add(i);
          $('fq-answers').querySelectorAll('.fq-opt').forEach(x => x.classList.toggle('sel', chosen.has(+x.dataset.i)));
          value = [...chosen];
          check.disabled = chosen.size !== p.pick;
        };
      } else {
        const live = cfg.root.querySelector('.fq-live');
        const onChange = v => { value = v; check.disabled = v === null || v === undefined; if (live) live.textContent = v === null ? '?' : v; };
        ctrl = (p.visual.type === 'twin' ? cfg.visual.twin : cfg.visual.build)($('fq-visual'), p.visual, onChange);
      }

      $('fq-hintbtn').onclick = () => { hinted = true; $('fq-hint').innerHTML = `<div class="fq-hint">💡 ${p.hint}</div>`; $('fq-hintbtn').disabled = true; };

      check.onclick = () => {
        let res;
        if (p.kind === 'choice') {
          const okSet = p.choices.map((c, i) => (c.ok ? i : -1)).filter(i => i >= 0);
          const ok = value.length === okSet.length && value.every(i => p.choices[i].ok);
          const wrongPicked = value.filter(i => !p.choices[i].ok).map(i => p.choices[i]);
          res = { ok, why: wrongPicked.map(c => (p.pick > 1 ? `${c.html}: ${c.why}` : c.why)).join('<br>') || (ok ? '' : 'You found one, but not both.') };
          $('fq-answers').querySelectorAll('.fq-opt').forEach(b => {
            const c = p.choices[+b.dataset.i];
            b.disabled = true;
            if (c.ok) b.classList.add('right'); else if (value.includes(+b.dataset.i)) b.classList.add('wrong');
          });
        } else if (p.kind === 'symbol') {
          res = p.check(value);
          $('fq-answers').querySelectorAll('.fq-opt').forEach(b => { b.disabled = true; if (b.dataset.v === p.answer) b.classList.add('right'); else if (b.dataset.v === value) b.classList.add('wrong'); });
          if (!res.ok) { $('fq-box').textContent = p.answer; }
        } else {
          res = p.check(ctrl.get());
          if (ctrl.lock) ctrl.lock();
        }
        const fast = !res.ok && Date.now() - started < 4000;
        S.results.push({ topic: p.topic, ok: res.ok, hinted });
        if (!res.ok) S.missed.push(p);
        const cheers = ['Nice!', 'You got it!', 'Great thinking!', 'Yes!', 'Exactly right!'];
        $('fq-fb').innerHTML = `<div class="fq-fb ${res.ok ? 'ok' : 'no'}">
          <b class="h">${res.ok ? '✅ ' + pick(cheers) : '❌ Not quite.'}</b>
          ${!res.ok && res.why ? `<div class="why">${res.why}</div>` : ''}
          ${fast ? '<div class="why">⏱️ That was quick! Next time, read both numbers out loud before you choose.</div>' : ''}
          <div>${p.explain}</div></div>`;
        // A right answer on a picture question already shows the right picture.
        if (!(res.ok && p.kind === 'visual')) cfg.visual.reveal($('fq-reveal'), p.reveal);
        $('fq-actions').innerHTML = `<button class="fq-btn next" id="fq-next">${S.i + 1 >= (S.queue ? S.queue.length : ROUND) ? 'See my score ▶' : 'Next ▶'}</button>`;
        $('fq-next').onclick = () => { S.i++; next(); };
        $('fq-next').focus();
      };
    }

    function summary() {
      const right = S.results.filter(r => r.ok).length, n = S.results.length;
      const by = {};
      S.results.forEach(r => { (by[r.topic] = by[r.topic] || { n: 0, ok: 0 }).n++; if (r.ok) by[r.topic].ok++; });
      const rows = Object.entries(by).map(([k, v]) => `<div class="fq-row"><span>${topics[k].icon} ${topics[k].label}</span><span class="fq-meter"><i style="width:${Math.round(100 * v.ok / v.n)}%"></i></span><span>${v.ok}/${v.n}</span></div>`).join('');
      const msg = right === n ? 'Perfect round! 🏆' : right >= n * 0.8 ? 'Great work! 🌟' : right >= n * 0.5 ? 'Good practice! 💪' : 'Every mistake teaches your brain something. 🧠';
      const missed = S.missed;
      cfg.root.innerHTML = `<div class="fq">${bar()}<div class="fq-card fq-sum">
        <h2>${right} of ${n} right</h2><p style="font-weight:700;color:#7c5fcf">${msg}</p>
        <div class="fq-rows">${rows}</div>
        <div class="fq-actions">
          ${missed.length ? `<button class="fq-btn go" id="fq-retry">🔁 Try the ${missed.length} I missed</button>` : ''}
          <button class="fq-btn ${missed.length ? 'soft' : 'go'}" id="fq-new">New round</button>
        </div>
        <p class="fq-note">Grade ${prefs.grade} questions follow the same formats as the fraction questions in Test Day Trainer.</p>
      </div></div>`;
      bindBar();
      if (missed.length) document.getElementById('fq-retry').onclick = () => newRound(missed);
      document.getElementById('fq-new').onclick = () => newRound();
    }

    // Deep link: ?quiz=compare&grade=3 opens the quiz on that topic
    const q = new URLSearchParams(location.search);
    if (q.has('quiz')) {
      const t = q.get('quiz');
      if (t === 'mix' || TOPICS[t]) prefs.topic = t;
      if (GRADES[+q.get('grade')]) prefs.grade = +q.get('grade');
      setMode('quiz');
    }
  }

  window.FracQuiz = { attach, F, Ff, Fm, same, cmp, gcd, _gen: { generate, GRADES, TOPICS } };
})();
