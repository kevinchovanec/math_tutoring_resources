// Test Day Trainer — Grade 3 content pack (Math + ELA).
// All items are original, written to match Wisconsin Forward Exam item types
// and Wisconsin (Common Core–based) grade 3 standards. Useful as review early
// in grade 4, before grade 4 topics have been taught.
// Schema: see content/README.md. Validate with:  node test_prep/content/validate.js

(function () {
  // Small inline pictures used in prompts.
  const line = 'stroke="#2d2d2d" stroke-width="2"';
  function parts(n, shaded) {
    const w = 44;
    let s = `<svg viewBox="0 0 ${n * w + 4} 56" width="${n * w + 4}" height="56" role="img" aria-label="A rectangle split into ${n} equal parts" style="display:block;margin:12px 0">`;
    for (let i = 0; i < n; i++) s += `<rect x="${2 + i * w}" y="2" width="${w}" height="52" fill="${i < shaded ? '#A78BFA' : '#fff'}" ${line}/>`;
    return s + '</svg>';
  }
  function grid(cols, rows) {
    const u = 30;
    let s = `<svg viewBox="0 0 ${cols * u + 4} ${rows * u + 4}" width="${cols * u + 4}" height="${rows * u + 4}" role="img" aria-label="A rectangle made of unit squares" style="display:block;margin:12px 0">`;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) s += `<rect x="${2 + x * u}" y="${2 + y * u}" width="${u}" height="${u}" fill="#e0f7f5" ${line}/>`;
    return s + '</svg>';
  }
  function table(head, rows) {
    const cell = 'style="border:2px solid #d8cfc0;padding:6px 14px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:12px 0;font-size:1rem"><tr>${head.map(h => `<th ${cell}>${h}</th>`).join('')}</tr>` +
      rows.map(r => `<tr>${r.map(c => `<td ${cell}>${c}</td>`).join('')}</tr>`).join('') + '</table>';
  }

  TDT.registerPack({
    grade: 3,
    calculator: false,

    // Skills drive the Study Coach. "tool" links a related app elsewhere in this repo.
    skills: {
      'facts': { subject: 'math', name: 'Multiplication & division facts', tool: 'multdiv' },
      'mult-meaning': { subject: 'math', name: 'Multiplication ideas & properties', tool: 'multdiv' },
      'word-problems': { subject: 'math', name: 'Two-step word problems', tool: 'story' },
      'rounding': { subject: 'math', name: 'Rounding & estimating', tool: 'telescope' },
      'add-sub': { subject: 'math', name: 'Adding & subtracting within 1,000', tool: 'blocks' },
      'place-value': { subject: 'math', name: 'Place value', tool: 'telescope' },
      'fraction-basics': { subject: 'math', name: 'Fraction basics', tool: 'fqname' },
      'fraction-line': { subject: 'math', name: 'Fractions on a number line', tool: 'fqline' },
      'compare-fractions': { subject: 'math', name: 'Comparing & equivalent fractions', tool: 'fqcompare' },
      'time': { subject: 'math', name: 'Time & elapsed time', tool: 'clock' },
      'area-perimeter': { subject: 'math', name: 'Area & perimeter' },
      'data': { subject: 'math', name: 'Graphs, tables & line plots', tool: 'graphs' },
      'units': { subject: 'math', name: 'Liquid volume & mass' },
      'shapes': { subject: 'math', name: 'Shapes & quadrilaterals' },
      'key-details': { subject: 'ela', name: 'Finding key details' },
      'main-idea': { subject: 'ela', name: 'Main idea, theme & lesson' },
      'character': { subject: 'ela', name: 'Characters & how they change' },
      'figurative': { subject: 'ela', name: 'Figurative language & poems' },
      'structure': { subject: 'ela', name: 'Order of events & text structure' },
      'word-meaning': { subject: 'ela', name: 'Word meanings' },
      'grammar': { subject: 'ela', name: 'Grammar & usage' },
      'punctuation': { subject: 'ela', name: 'Capitals & punctuation' },
      'writing': { subject: 'ela', name: 'Writing paragraphs' },
      'research': { subject: 'ela', name: 'Research & revising' },
    },

    math: {
      domains: {
        OA: 'Operations & Algebraic Thinking',
        NBT: 'Number & Operations in Base Ten',
        NF: 'Fractions',
        MD: 'Measurement & Data',
        G: 'Geometry',
      },
      items: [
        // ---------- Operations & Algebraic Thinking ----------
        {
          id: 'm3-oa-01', type: 'mc', domain: 'OA', skill: 'mult-meaning', level: 1,
          prompt: 'There are 4 bags with 5 apples in each bag. Which expression shows the total number of apples?',
          options: [
            { t: '4 × 5', ok: true },
            { t: '4 + 5', why: 'Added the numbers. Equal groups means multiply.' },
            { t: '5 − 4', why: 'Subtracted — nothing is being taken away.' },
            { t: '5 ÷ 4', why: 'Divided, but the apples are being put together, not shared.' },
          ],
          hint: '4 groups of 5 — what operation shows equal groups?',
          explain: '4 groups of 5 is 4 × 5 = 20 apples.',
        },
        {
          id: 'm3-oa-02', type: 'short', domain: 'OA', skill: 'facts', level: 1, format: 'number', answer: ['56'],
          prompt: 'Multiply: <b>7 × 8</b>',
          hint: 'Try 7 × 4 = 28, then double it.',
          explain: '7 × 8 = 56.',
        },
        {
          id: 'm3-oa-03', type: 'short', domain: 'OA', skill: 'facts', level: 1, format: 'number', answer: ['9'],
          prompt: 'Divide: <b>36 ÷ 4</b>',
          hint: 'Think: 4 × ? = 36',
          explain: '4 × 9 = 36, so 36 ÷ 4 = 9.',
        },
        {
          id: 'm3-oa-04', type: 'mc', domain: 'OA', skill: 'mult-meaning', level: 2,
          prompt: '24 crayons are shared equally among 6 kids. How many crayons does each kid get?',
          options: [
            { t: '4', ok: true },
            { t: '18', why: 'Subtracted 24 − 6. Sharing equally means divide.' },
            { t: '30', why: 'Added 24 + 6 instead of dividing.' },
            { t: '144', why: 'Multiplied 24 × 6 instead of dividing.' },
          ],
          hint: 'Sharing equally means dividing. 6 × ? = 24',
          explain: '24 ÷ 6 = 4 crayons each.',
        },
        {
          id: 'm3-oa-05', type: 'dropdown', domain: 'OA', skill: 'facts', level: 2,
          prompt: 'Choose the number that makes each equation true.',
          text: '{0} × 6 = 42 &nbsp;&nbsp;&nbsp; and &nbsp;&nbsp;&nbsp; 48 ÷ {1} = 8',
          menus: [
            { options: ['6', '7', '8', '36'], answer: 1 },
            { options: ['4', '6', '8', '40'], answer: 1 },
          ],
          hint: 'Use fact families. For the second one: 8 × ? = 48',
          explain: '7 × 6 = 42, and 48 ÷ 6 = 8 because 6 × 8 = 48.',
        },
        {
          id: 'm3-oa-06', type: 'ms', domain: 'OA', skill: 'mult-meaning', level: 2, pick: 2,
          prompt: 'Select the <b>TWO</b> expressions that are equal to <b>3 × 8</b>.',
          options: [
            { t: '8 × 3', ok: true },
            { t: '(3 × 4) + (3 × 4)', ok: true },
            { t: '3 + 8' },
            { t: '3 × 4 × 4' },
            { t: '(3 × 4) + 4' },
          ],
          hint: '3 × 8 = 24. Find the value of each expression.',
          explain: '8 × 3 = 24 (you can switch the factors), and 12 + 12 = 24 (8 is split into 4 and 4).',
        },
        {
          id: 'm3-oa-07', type: 'mc', domain: 'OA', skill: 'word-problems', level: 3,
          prompt: 'Mia had 45 stickers. She gave 9 to her brother. Then she put the rest equally on 4 pages. How many stickers are on each page?',
          options: [
            { t: '9', ok: true },
            { t: '36', why: 'Stopped after the first step. The stickers still need to go on 4 pages.' },
            { t: '11', why: 'Shared the stickers before taking away the 9 she gave her brother.' },
            { t: '40', why: 'Added 4 instead of dividing by 4.' },
          ],
          hint: 'Two steps: first take away, then share.',
          explain: '45 − 9 = 36. 36 ÷ 4 = 9 stickers on each page.',
        },
        {
          id: 'm3-oa-08', type: 'short', domain: 'OA', skill: 'facts', level: 1, format: 'number', answer: ['24'],
          prompt: 'Look at the pattern: <b>4, 8, 12, 16, ___, ___</b>. What is the <b>6th</b> number?',
          hint: 'What number is added each time? Keep counting until you reach the 6th number.',
          explain: 'Counting by 4s: 4, 8, 12, 16, 20, 24.',
        },
        {
          id: 'm3-oa-09', type: 'mc', domain: 'OA', skill: 'mult-meaning', level: 3,
          prompt: 'Ella says, "When you multiply 5 by any number, the answer is always odd." Which equation shows that Ella is <b>wrong</b>?',
          options: [
            { t: '5 × 2 = 10', ok: true },
            { t: '5 × 3 = 15', why: 'This product is odd, so it agrees with Ella.' },
            { t: '5 + 2 = 7', why: 'This is addition, not 5 times a number.' },
            { t: '10 ÷ 5 = 2', why: 'This is division, not 5 times a number.' },
          ],
          hint: 'You need 5 times a number, with an EVEN answer.',
          explain: '5 × 2 = 10, and 10 is even. So the answer is not always odd.',
        },
        {
          id: 'm3-oa-10', type: 'multipart', domain: 'OA', skill: 'word-problems', level: 3,
          prompt: 'Movie tickets cost $8 each. Sam buys 4 tickets.',
          parts: [
            { type: 'short', format: 'number', answer: ['32'], unit: 'dollars', prompt: 'How much do the tickets cost in all?' },
            {
              type: 'mc', prompt: 'Sam pays with a $50 bill. How much change does he get?',
              options: [
                { t: '$18', ok: true },
                { t: '$32', why: 'Gave the cost of the tickets, not the change.' },
                { t: '$82', why: 'Added $50 + $32 instead of subtracting.' },
                { t: '$22', why: 'Regrouping slip: did 2 − 0 in the ones place instead of regrouping for 0 − 2.' },
              ],
            },
          ],
          hint: 'Part A: 4 × $8. Part B: change = money paid − cost.',
          explain: '4 × $8 = $32. $50 − $32 = $18.',
        },
        {
          id: 'm3-oa-11', type: 'drag', domain: 'OA', skill: 'facts', level: 2,
          prompt: 'Is each equation true or false? Drag it to the correct group.',
          zones: ['True', 'False'],
          tokens: [
            { t: '6 × 4 = 24', zone: 0 }, { t: '35 ÷ 5 = 7', zone: 0 }, { t: '1 × 6 = 6', zone: 0 },
            { t: '8 × 7 = 54', zone: 1 }, { t: '27 ÷ 3 = 8', zone: 1 }, { t: '9 × 0 = 9', zone: 1 },
          ],
          hint: 'Check each fact. Remember: any number times 0 is 0.',
          explain: '8 × 7 = 56, 27 ÷ 3 = 9, and 9 × 0 = 0, so those three are false.',
        },
        {
          id: 'm3-oa-12', type: 'mc', domain: 'OA', skill: 'mult-meaning', level: 2,
          prompt: 'There are 5 rows of chairs with the same number of chairs, <i>c</i>, in each row. There are 40 chairs in all. Which equation matches the story?',
          options: [
            { t: '5 × <i>c</i> = 40', ok: true },
            { t: '5 + <i>c</i> = 40', why: 'Adding doesn’t show equal rows.' },
            { t: '<i>c</i> − 5 = 40', why: 'Subtracted — nothing is taken away in the story.' },
            { t: '40 × 5 = <i>c</i>', why: 'Put the total in the wrong place. 40 is the total, not a factor.' },
          ],
          hint: 'Rows × chairs in each row = total chairs.',
          explain: '5 rows × <i>c</i> chairs = 40 chairs, so <i>c</i> = 8.',
        },

        // ---------- Number & Operations in Base Ten ----------
        {
          id: 'm3-nbt-01', type: 'mc', domain: 'NBT', skill: 'rounding', level: 1,
          prompt: 'Round <b>67</b> to the nearest <b>ten</b>.',
          options: [
            { t: '70', ok: true },
            { t: '60', why: 'Rounded down, but 7 ones means round up.' },
            { t: '100', why: 'Rounded to the nearest hundred instead of the nearest ten.' },
            { t: '65', why: 'Rounded to the nearest five. Round to a number that ends in 0.' },
          ],
          hint: 'Is 67 closer to 60 or to 70?',
          explain: '67 is between 60 and 70. The ones digit is 7, so it rounds up to 70.',
        },
        {
          id: 'm3-nbt-02', type: 'mc', domain: 'NBT', skill: 'rounding', level: 2,
          prompt: 'Round <b>348</b> to the nearest <b>hundred</b>.',
          options: [
            { t: '300', ok: true },
            { t: '400', why: 'Rounded up, but the tens digit (4) is less than 5.' },
            { t: '350', why: 'Rounded to the nearest ten instead of the nearest hundred.' },
            { t: '340', why: 'Dropped the ones instead of rounding to a hundred.' },
          ],
          hint: 'Is 348 closer to 300 or to 400? Look at the tens digit.',
          explain: 'The tens digit is 4, which is less than 5, so 348 rounds down to 300.',
        },
        {
          id: 'm3-nbt-03', type: 'short', domain: 'NBT', skill: 'add-sub', level: 1, format: 'number', answer: ['574'],
          prompt: 'Add: <b>256 + 318</b>',
          hint: 'Estimate first: 250 + 320 is about 570.',
          explain: '256 + 318 = 574.',
        },
        {
          id: 'm3-nbt-04', type: 'short', domain: 'NBT', skill: 'add-sub', level: 2, format: 'number', answer: ['256'],
          prompt: 'Subtract: <b>503 − 247</b>',
          hint: 'You will need to regroup across the zero. Check by adding your answer to 247.',
          explain: '503 − 247 = 256. Check: 256 + 247 = 503.',
        },
        {
          id: 'm3-nbt-05', type: 'mc', domain: 'NBT', skill: 'place-value', level: 2,
          prompt: 'What is <b>6 × 40</b>?',
          options: [
            { t: '240', ok: true },
            { t: '24', why: 'Forgot that 40 is 4 tens. 6 × 4 tens = 24 tens = 240.' },
            { t: '46', why: 'Added 6 + 40 instead of multiplying.' },
            { t: '2,400', why: 'Added too many zeros — 40 has only one zero.' },
          ],
          hint: '6 × 4 tens = ? tens',
          explain: '6 × 4 = 24, so 6 × 4 tens = 24 tens = 240.',
        },
        {
          id: 'm3-nbt-06', type: 'dropdown', domain: 'NBT', skill: 'place-value', level: 1,
          prompt: 'Choose the symbol that makes each comparison true.',
          text: '472 {0} 427 &nbsp;&nbsp;&nbsp; and &nbsp;&nbsp;&nbsp; 309 {1} 390',
          menus: [
            { options: ['<', '>', '='], answer: 1 },
            { options: ['<', '>', '='], answer: 0 },
          ],
          hint: 'Compare the hundreds first. If they match, compare the tens.',
          explain: '472 has 7 tens and 427 has 2 tens, so 472 > 427. 309 has 0 tens and 390 has 9 tens, so 309 < 390.',
        },
        {
          id: 'm3-nbt-07', type: 'drag', domain: 'NBT', skill: 'place-value', level: 1, cap: 1, layout: 'row',
          prompt: 'Drag numbers into the boxes to write <b>608</b> in expanded form. Not every number will be used.',
          zones: ['Box 1', 'Box 2'],
          joiner: '+',
          tokens: [{ t: '600', zone: 0 }, { t: '8', zone: 1 }, { t: '60' }, { t: '80' }, { t: '6' }],
          hint: '6 hundreds, 0 tens, 8 ones.',
          explain: '608 = 600 + 8. There are no tens.',
        },
        {
          id: 'm3-nbt-08', type: 'ms', domain: 'NBT', skill: 'rounding', level: 2, pick: 2,
          prompt: 'Select the <b>TWO</b> numbers that round to <b>500</b> when rounded to the nearest hundred.',
          options: [{ t: '462', ok: true }, { t: '538', ok: true }, { t: '449' }, { t: '551' }, { t: '409' }],
          hint: 'Numbers from 450 up to 549 round to 500.',
          explain: '462 and 538 are both closer to 500. 449 and 409 round to 400, and 551 rounds to 600.',
        },
        {
          id: 'm3-nbt-09', type: 'mc', domain: 'NBT', skill: 'rounding', level: 3,
          prompt: 'A school has 389 students in the morning and 412 in the afternoon. <b>Round each number to the nearest hundred</b> to estimate the total.',
          options: [
            { t: 'about 800', ok: true },
            { t: '801', why: 'Found the exact answer, but the question asks for an estimate.' },
            { t: 'about 700', why: 'Rounded 389 down to 300 — the tens digit is 8, so round up.' },
            { t: 'about 900', why: 'Rounded 412 up to 500 — the tens digit is 1, so round down.' },
          ],
          hint: 'Round 389 first, then round 412. Then add.',
          explain: '389 ≈ 400 and 412 ≈ 400. 400 + 400 = 800.',
        },
        {
          id: 'm3-nbt-10', type: 'short', domain: 'NBT', skill: 'add-sub', level: 3, format: 'number', answer: ['535'], unit: 'apples',
          prompt: 'A farmer had 900 apples. He sold 365. How many apples does he have left?',
          hint: 'Regrouping across two zeros: 900 = 8 hundreds, 9 tens, 10 ones.',
          explain: '900 − 365 = 535. Check: 535 + 365 = 900.',
        },

        // ---------- Fractions ----------
        {
          id: 'm3-nf-01', type: 'mc', domain: 'NF', skill: 'fraction-basics', level: 1,
          prompt: 'A pizza is cut into 8 equal slices. Ana eats 3 slices. What fraction of the pizza did she eat?',
          options: [
            { t: '[[3/8]]', ok: true },
            { t: '[[3/5]]', why: 'Used the slices left over as the denominator. The denominator is the total number of equal parts.' },
            { t: '[[5/8]]', why: 'Gave the fraction she did NOT eat.' },
            { t: '[[8/3]]', why: 'Flipped the numerator and denominator.' },
          ],
          hint: 'Bottom number: how many equal slices in all? Top number: how many she ate?',
          explain: '3 slices out of 8 equal slices = [[3/8]].',
        },
        {
          id: 'm3-nf-02', type: 'numberline', domain: 'NF', skill: 'fraction-line', level: 1,
          prompt: 'Click to place a point at [[1/4]] on the number line.',
          min: 0, max: 1, ticks: 4, answer: 0.25, answerLabel: '1/4',
          hint: 'How many equal jumps are between 0 and 1?',
          explain: 'The line is split into 4 equal parts. [[1/4]] is one jump from 0.',
        },
        {
          id: 'm3-nf-03', type: 'numberline', domain: 'NF', skill: 'fraction-line', level: 2,
          prompt: 'Click to place a point at [[2/3]] on the number line.',
          min: 0, max: 1, ticks: 3, answer: 2 / 3, answerLabel: '2/3',
          hint: 'Count the jumps between 0 and 1. Each one is a third.',
          explain: 'The line is split into thirds. Count 2 jumps from 0.',
        },
        {
          id: 'm3-nf-04', type: 'numberline', domain: 'NF', skill: 'fraction-line', level: 3,
          prompt: 'Click to place a point at [[3/2]] on the number line.',
          min: 0, max: 2, ticks: 4, answer: 1.5, answerLabel: '3/2',
          labels: [[0, '0'], [1, '1'], [2, '2']],
          hint: '[[2/2]] is 1 whole. Each jump is one half.',
          explain: 'Count 3 halves: [[1/2]], [[2/2]] (that’s 1), [[3/2]]. It is halfway between 1 and 2.',
        },
        {
          id: 'm3-nf-05', type: 'dropdown', domain: 'NF', skill: 'compare-fractions', level: 2,
          prompt: 'Choose the symbol that makes each comparison true.',
          text: '[[3/8]] {0} [[5/8]] &nbsp;&nbsp;&nbsp; and &nbsp;&nbsp;&nbsp; [[1/3]] {1} [[1/6]]',
          menus: [
            { options: ['<', '>', '='], answer: 0 },
            { options: ['<', '>', '='], answer: 1 },
          ],
          hint: 'Same-size pieces: compare how many. Same number of pieces: compare the piece size.',
          explain: '3 eighths is less than 5 eighths. Thirds are bigger pieces than sixths, so [[1/3]] > [[1/6]].',
        },
        {
          id: 'm3-nf-06', type: 'mc', domain: 'NF', skill: 'fraction-basics', level: 1,
          prompt: 'Which fraction is equal to <b>1 whole</b>?',
          options: [
            { t: '[[4/4]]', ok: true },
            { t: '[[1/4]]', why: 'One piece out of 4 is not the whole.' },
            { t: '[[4/1]]', why: 'This means 4 wholes, not 1.' },
            { t: '[[0/4]]', why: 'Zero pieces is nothing, not a whole.' },
          ],
          hint: 'When you have ALL the pieces, you have the whole.',
          explain: '4 out of 4 equal pieces is the whole thing.',
        },
        {
          id: 'm3-nf-07', type: 'ms', domain: 'NF', skill: 'compare-fractions', level: 2, pick: 2,
          prompt: 'Select the <b>TWO</b> fractions that are equivalent to [[1/2]].',
          options: [{ t: '[[2/4]]', ok: true }, { t: '[[3/6]]', ok: true }, { t: '[[1/3]]' }, { t: '[[2/3]]' }, { t: '[[4/6]]' }],
          hint: 'A fraction equal to [[1/2]] has a top number that is half of the bottom number.',
          explain: '2 is half of 4, and 3 is half of 6.',
        },
        {
          id: 'm3-nf-08', type: 'mc', domain: 'NF', skill: 'compare-fractions', level: 3,
          prompt: 'Which is more: [[1/3]] of a pizza or [[1/8]] of the same pizza?',
          options: [
            { t: '[[1/3]], because thirds are bigger pieces than eighths', ok: true },
            { t: '[[1/8]], because 8 is greater than 3', why: 'A bigger denominator means MORE pieces, so each piece is smaller.' },
            { t: 'They are equal, because both have a 1 on top', why: 'Both are one piece, but the pieces are different sizes.' },
            { t: '[[1/3]], because 3 is an odd number', why: 'Odd or even has nothing to do with the size of a fraction.' },
          ],
          hint: 'Picture one pizza cut into 3 pieces and one cut into 8 pieces. Which slice is bigger?',
          explain: 'Cutting a pizza into 3 pieces makes bigger slices than cutting it into 8.',
        },
        {
          id: 'm3-nf-09', type: 'short', domain: 'NF', skill: 'fraction-basics', level: 1, format: 'fraction', answer: ['1/6'],
          prompt: 'What fraction of the rectangle is shaded?' + parts(6, 1),
          hint: 'Count all the equal parts for the bottom number. Count the shaded parts for the top number.',
          explain: '1 shaded part out of 6 equal parts = [[1/6]].',
        },
        {
          id: 'm3-nf-10', type: 'mc', domain: 'NF', skill: 'fraction-basics', level: 2,
          prompt: 'What fraction of the rectangle is shaded?' + parts(4, 3),
          options: [
            { t: '[[3/4]]', ok: true },
            { t: '[[1/4]]', why: 'Counted the part that is NOT shaded.' },
            { t: '[[4/3]]', why: 'Flipped the numerator and denominator.' },
            { t: '[[1/3]]', why: 'Compared the unshaded part to the shaded parts instead of to the whole.' },
          ],
          hint: 'How many equal parts in all? How many are shaded?',
          explain: '3 shaded parts out of 4 equal parts = [[3/4]].',
        },
        {
          id: 'm3-nf-11', type: 'drag', domain: 'NF', skill: 'compare-fractions', level: 2,
          prompt: 'Sort each fraction.',
          zones: ['Less than 1 whole', 'Equal to 1 whole', 'More than 1 whole'],
          tokens: [
            { t: '[[2/3]]', zone: 0 }, { t: '[[5/6]]', zone: 0 },
            { t: '[[3/3]]', zone: 1 }, { t: '[[8/8]]', zone: 1 },
            { t: '[[5/4]]', zone: 2 }, { t: '[[7/2]]', zone: 2 },
          ],
          hint: 'Compare the top and bottom numbers. Same number? Top bigger? Top smaller?',
          explain: 'Top smaller than bottom: less than 1. Same: equal to 1. Top bigger: more than 1.',
        },
        {
          id: 'm3-nf-12', type: 'multipart', domain: 'NF', skill: 'compare-fractions', level: 3,
          prompt: 'Jen and Max have sandwiches that are the same size. Jen eats [[2/4]] of her sandwich. Max eats [[1/2]] of his sandwich.',
          parts: [
            {
              type: 'mc', prompt: 'Who ate more?',
              options: [
                { t: 'They ate the same amount.', ok: true },
                { t: 'Jen', why: 'Thought bigger numbers mean more. [[2/4]] and [[1/2]] are the same amount.' },
                { t: 'Max', why: 'Thought fewer pieces means more food, but the amounts are equal.' },
                { t: 'You can’t tell.', why: 'The sandwiches are the same size, so you can compare.' },
              ],
            },
            {
              type: 'dropdown', prompt: 'Choose the symbol that compares the fractions.',
              text: '[[2/4]] {0} [[1/2]]',
              menus: [{ options: ['<', '>', '='], answer: 2 }],
            },
          ],
          hint: 'Draw two same-size rectangles. Shade [[2/4]] of one and [[1/2]] of the other.',
          explain: '[[2/4]] and [[1/2]] cover the same amount, so they are equivalent.',
        },

        // ---------- Measurement & Data ----------
        {
          id: 'm3-md-01', type: 'clock', domain: 'MD', skill: 'time', level: 1,
          prompt: 'Set the clock to show <b>3:15</b>.',
          answer: { h: 3, m: 15 },
          hint: 'For 15 minutes, the minute hand points to the 3.',
          explain: 'The minute hand points to the 3 (15 minutes), and the hour hand is just past the 3.',
        },
        {
          id: 'm3-md-02', type: 'clock', domain: 'MD', skill: 'time', level: 2,
          prompt: 'Set the clock to show <b>8:47</b>.',
          answer: { h: 8, m: 47 },
          hint: 'Count by 5s to 45 (the 9), then 2 more minutes.',
          explain: '47 minutes is 2 small marks past the 9. The hour hand is almost at the 9 but still shows 8.',
        },
        {
          id: 'm3-md-03', type: 'mc', domain: 'MD', skill: 'time', level: 2,
          prompt: 'Lunch starts at <b>11:50</b> and lasts <b>30 minutes</b>. What time does lunch end?',
          options: [
            { t: '12:20', ok: true },
            { t: '11:80', why: 'Added past 60 minutes. After 59 minutes, a new hour starts.' },
            { t: '11:20', why: 'Subtracted 30 minutes instead of adding.' },
            { t: '12:30', why: 'Counted 11:50 to 12:00 as 20 minutes. It is only 10 minutes.' },
          ],
          hint: 'Jump to the next hour first: 11:50 → 12:00 is 10 minutes. How many minutes are left?',
          explain: '11:50 + 10 minutes = 12:00. 20 more minutes = 12:20.',
        },
        {
          id: 'm3-md-04', type: 'clock', domain: 'MD', skill: 'time', level: 3,
          prompt: 'A movie starts at <b>4:35</b> and lasts <b>50 minutes</b>. Set the clock to show when the movie ends.',
          answer: { h: 5, m: 25 },
          hint: '4:35 → 5:00 is 25 minutes. How many more minutes after that?',
          explain: '4:35 + 25 minutes = 5:00. 50 − 25 = 25 more minutes → 5:25.',
        },
        {
          id: 'm3-md-05', type: 'short', domain: 'MD', skill: 'area-perimeter', level: 1, format: 'number', answer: ['12'], unit: 'square units',
          prompt: 'Each small square is 1 square unit. What is the <b>area</b> of the rectangle?' + grid(4, 3),
          hint: 'Count the squares — or count the rows and multiply.',
          explain: '3 rows of 4 squares: 3 × 4 = 12 square units.',
        },
        {
          id: 'm3-md-06', type: 'mc', domain: 'MD', skill: 'area-perimeter', level: 2,
          prompt: 'A rug is 6 feet long and 4 feet wide. What is its area?',
          options: [
            { t: '24 square feet', ok: true },
            { t: '20 feet', why: 'Found the perimeter (the distance around), not the area.' },
            { t: '10 square feet', why: 'Added the length and width instead of multiplying.' },
            { t: '24 feet', why: 'Right number, wrong unit. Area is measured in square feet.' },
          ],
          hint: 'Area = length × width. Area is always in SQUARE units.',
          explain: '6 × 4 = 24 square feet.',
        },
        {
          id: 'm3-md-07', type: 'short', domain: 'MD', skill: 'area-perimeter', level: 2, format: 'number', answer: ['20'], unit: 'cm',
          prompt: 'A square has sides that are each 5 cm long. What is its <b>perimeter</b>?',
          hint: 'A square has 4 equal sides. Perimeter is the distance all the way around.',
          explain: '5 + 5 + 5 + 5 = 20 cm.',
        },
        {
          id: 'm3-md-08', type: 'mc', domain: 'MD', skill: 'area-perimeter', level: 3,
          prompt: 'A rectangle has a perimeter of 18 inches. One side is 6 inches long. How long is the shorter side?',
          options: [
            { t: '3 inches', ok: true },
            { t: '12 inches', why: 'Subtracted only one side (18 − 6). A rectangle has two long sides.' },
            { t: '6 inches', why: 'Forgot to split the leftover 6 inches between the two short sides.' },
            { t: '9 inches', why: 'Divided 18 by 2 and stopped.' },
          ],
          hint: 'Draw it! Two long sides use 6 + 6 = 12 inches. What’s left for the two short sides?',
          explain: '18 − 12 = 6 inches for both short sides, so each one is 3 inches.',
        },
        {
          id: 'm3-md-09', type: 'bargraph', domain: 'MD', skill: 'data', level: 1,
          prompt: 'Make a bar graph of the class pets: <b>Dogs 7, Cats 5, Fish 2, Birds 4</b>.',
          title: 'Class Pets', yLabel: 'Students',
          categories: ['Dogs', 'Cats', 'Fish', 'Birds'],
          max: 10, step: 1, answer: [7, 5, 2, 4],
          hint: 'Click in each bar’s column at the right height.',
          explain: 'Each bar reaches its number on the scale.',
        },
        {
          id: 'm3-md-10', type: 'bargraph', domain: 'MD', skill: 'data', level: 2,
          prompt: 'Make a bar graph of the lunch choices: <b>Pizza 12, Tacos 8, Salad 4, Soup 6</b>. Look carefully at the scale!',
          title: 'Lunch Choices', yLabel: 'Students',
          categories: ['Pizza', 'Tacos', 'Salad', 'Soup'],
          max: 14, step: 2, answer: [12, 8, 4, 6],
          hint: 'This scale counts by 2s.',
          explain: 'Counting by 2s: Pizza 12, Tacos 8, Salad 4, Soup 6.',
        },
        {
          id: 'm3-md-11', type: 'lineplot', domain: 'MD', skill: 'data', level: 2,
          prompt: 'Ribbon lengths, in inches: <b>3, [[3 1/2]], 4, 3, [[3 1/2]], 3, [[4 1/2]]</b>. Make a line plot of the data.',
          values: ['3', '[[3 1/2]]', '4', '[[4 1/2]]'],
          answer: [3, 2, 1, 1], max: 6,
          hint: 'There are 7 ribbons. Cross each one off on scratch paper as you plot it.',
          explain: '3 appears 3 times, [[3 1/2]] twice, and 4 and [[4 1/2]] once each.',
        },
        {
          id: 'm3-md-12', type: 'mc', domain: 'MD', skill: 'units', level: 2,
          prompt: 'Which is the best estimate for the amount of water in a full bathtub?',
          options: [
            { t: '150 liters', ok: true },
            { t: '2 liters', why: 'That’s about one big water bottle. A bathtub holds much more.' },
            { t: '150 grams', why: 'Grams measure mass (how heavy), not how much liquid.' },
            { t: '15 kilograms', why: 'Kilograms measure mass, not how much liquid.' },
          ],
          hint: 'Liquid volume is measured in liters. A big soda bottle holds about 2 liters.',
          explain: 'A bathtub holds lots of water — about 150 liters.',
        },
        {
          id: 'm3-md-13', type: 'mc', domain: 'MD', skill: 'units', level: 1,
          prompt: 'Which object has a mass of about <b>1 kilogram</b>?',
          options: [
            { t: 'a math textbook', ok: true },
            { t: 'a paper clip', why: 'A paper clip is about 1 gram — very light.' },
            { t: 'a car', why: 'A car is much heavier — more than 1,000 kilograms.' },
            { t: 'a grape', why: 'A grape is only a few grams.' },
          ],
          hint: 'A kilogram is about as heavy as a big book.',
          explain: 'A textbook has a mass of about 1 kilogram.',
        },
        {
          id: 'm3-md-14', type: 'multipart', domain: 'MD', skill: 'data', level: 3,
          prompt: 'The table shows how many books three students read.' + table(['Student', 'Books'], [['Ana', '8'], ['Ben', '5'], ['Cara', '12']]),
          parts: [
            { type: 'short', format: 'number', answer: ['7'], unit: 'books', prompt: 'How many more books did Cara read than Ben?' },
            { type: 'short', format: 'number', answer: ['25'], unit: 'books', prompt: 'How many books did the three students read in all?' },
          ],
          hint: '"How many more" means find the difference. "In all" means add.',
          explain: '12 − 5 = 7 more books. 8 + 5 + 12 = 25 books in all.',
        },
        {
          id: 'm3-md-15', type: 'short', domain: 'MD', skill: 'units', level: 1, format: 'number', answer: ['12'], unit: 'kg',
          prompt: 'One bag of apples has a mass of 3 kilograms. What is the mass of 4 bags?',
          hint: '4 equal groups of 3.',
          explain: '4 × 3 = 12 kilograms.',
        },

        // ---------- Geometry ----------
        {
          id: 'm3-g-01', type: 'mc', domain: 'G', skill: 'shapes', level: 1,
          prompt: 'Which shape is a <b>quadrilateral</b>?',
          options: [
            { t: 'rectangle', ok: true },
            { t: 'triangle', why: 'A triangle has 3 sides. A quadrilateral has 4.' },
            { t: 'pentagon', why: 'A pentagon has 5 sides. A quadrilateral has 4.' },
            { t: 'circle', why: 'A circle has no straight sides.' },
          ],
          hint: '"Quad" means four.',
          explain: 'A quadrilateral has 4 sides. A rectangle has 4 sides.',
        },
        {
          id: 'm3-g-02', type: 'ms', domain: 'G', skill: 'shapes', level: 2, pick: 3,
          prompt: 'Select the <b>THREE</b> shapes that are always quadrilaterals.',
          options: [
            { t: 'square', ok: true }, { t: 'rhombus', ok: true }, { t: 'trapezoid', ok: true },
            { t: 'triangle' }, { t: 'hexagon' }, { t: 'circle' },
          ],
          hint: 'Count the sides of each shape. You need exactly 4.',
          explain: 'Squares, rhombuses, and trapezoids all have 4 sides.',
        },
        {
          id: 'm3-g-03', type: 'mc', domain: 'G', skill: 'shapes', level: 2,
          prompt: 'A shape has 4 sides that are all the same length and 4 square corners. What is the <b>best</b> name for the shape?',
          options: [
            { t: 'square', ok: true },
            { t: 'rhombus', why: 'A rhombus has 4 equal sides but doesn’t need square corners. "Square" is more exact.' },
            { t: 'rectangle', why: 'A rectangle has square corners but doesn’t need equal sides. "Square" is more exact.' },
            { t: 'trapezoid', why: 'A trapezoid has one pair of parallel sides and usually unequal sides.' },
          ],
          hint: 'Which name fits BOTH clues: equal sides AND square corners?',
          explain: 'A square has 4 equal sides and 4 square corners.',
        },
        {
          id: 'm3-g-04', type: 'mc', domain: 'G', skill: 'fraction-basics', level: 2,
          prompt: 'A square is cut into 4 equal parts. What fraction of the square’s area is each part?',
          options: [
            { t: '[[1/4]]', ok: true },
            { t: '[[1/2]]', why: 'Two equal parts would be halves. There are 4 equal parts.' },
            { t: '[[4/4]]', why: 'That is the whole square, not one part.' },
            { t: '[[1/3]]', why: 'Counted the cut lines instead of the parts.' },
          ],
          hint: 'One part out of how many equal parts?',
          explain: 'Each part is 1 of 4 equal parts: [[1/4]] of the area.',
        },
        {
          id: 'm3-g-05', type: 'drag', domain: 'G', skill: 'shapes', level: 1,
          prompt: 'Sort each shape.',
          zones: ['Quadrilateral', 'Not a quadrilateral'],
          tokens: [
            { t: 'square', zone: 0 }, { t: 'trapezoid', zone: 0 }, { t: 'rhombus', zone: 0 }, { t: 'rectangle', zone: 0 },
            { t: 'triangle', zone: 1 }, { t: 'hexagon', zone: 1 },
          ],
          hint: 'A quadrilateral has exactly 4 straight sides.',
          explain: 'Squares, trapezoids, rhombuses, and rectangles have 4 sides. Triangles have 3, and hexagons have 6.',
        },

        // ================= Modeled on DPI's 2024 Grade 3 Mathematics Practice Test =================
        // Operations & Algebraic Thinking is the biggest grade 3 domain (13–15 of 44 points), so most additions are here.
        {
          id: 'm3-oa-13', type: 'table', domain: 'OA', skill: 'mult-meaning', level: 2,
          prompt: 'For each equation in the table, decide whether it could be used to help solve <b>24 ÷ 4 = <i>n</i></b>.',
          columns: ['Yes', 'No'],
          rows: [
            { t: '4 × <i>n</i> = 24', answer: 0 }, { t: '24 − 4 = <i>n</i>', answer: 1 },
            { t: '<i>n</i> × 4 = 24', answer: 0 }, { t: '4 + <i>n</i> = 24', answer: 1 },
          ],
          hint: 'Division and multiplication are a fact family. Which equations use multiplication with the same numbers?',
          explain: '24 ÷ 4 = n is the same as 4 × n = 24 or n × 4 = 24. Adding and subtracting don’t help.',
        },
        {
          id: 'm3-oa-14', type: 'mc', domain: 'OA', skill: 'mult-meaning', level: 2,
          prompt: 'Which situation can be represented by the expression <b>36 ÷ 9</b>?',
          options: [
            { t: '36 apples are shared equally in 9 bags.', ok: true },
            { t: 'There are 9 bags with 36 apples in each bag.', why: 'That is 9 groups of 36, which is 9 × 36.' },
            { t: 'There are 36 apples, and 9 more are added.', why: 'Adding more apples is 36 + 9.' },
            { t: 'There are 36 apples, and 9 are eaten.', why: 'Eating some apples is 36 − 9.' },
          ],
          hint: 'Division means sharing equally or making equal groups.',
          explain: 'Sharing 36 apples equally into 9 bags is 36 ÷ 9 = 4 apples in each bag.',
        },
        {
          id: 'm3-oa-15', type: 'short', domain: 'OA', skill: 'facts', level: 1, format: 'number', answer: ['32'], unit: 'chairs',
          prompt: 'There are 4 rows of chairs set up for a meeting. There are 8 chairs in each row. How many chairs are there in all?',
          hint: '4 equal rows of 8.',
          explain: '4 × 8 = 32 chairs.',
        },
        {
          id: 'm3-oa-16', type: 'mc', domain: 'OA', skill: 'mult-meaning', level: 2,
          prompt: 'Leo says that 6 × 4 has the same product as 4 × 6. Which statement best explains why Leo is correct?',
          options: [
            { t: 'Both expressions have a 4 in them.', why: 'Sharing a digit isn’t the reason — 4 × 5 also has a 4.' },
            { t: 'Multiplying always gives the bigger number.', why: 'That doesn’t explain why the two products match.' },
            { t: 'Changing the order of the factors does not change the product.', ok: true },
            { t: '6 + 4 and 4 + 6 both equal 10.', why: 'That is about adding, not multiplying.' },
          ],
          hint: 'Picture 6 rows of 4 and 4 rows of 6. Is it the same array turned sideways?',
          explain: 'You can multiply factors in any order: 6 × 4 = 4 × 6 = 24.',
        },
        {
          id: 'm3-oa-17', type: 'ms', domain: 'OA', skill: 'mult-meaning', level: 2, pick: 2,
          prompt: 'Select the two expressions that are equivalent to <b>4 × 12</b>.<br>Select two options.',
          options: [
            { t: '(4 × 10) + (4 × 2)', ok: true },
            { t: '4 + 12' },
            { t: '12 × 4', ok: true },
            { t: '(4 × 10) + 2' },
            { t: '4 × 1 × 2' },
          ],
          hint: 'Find 4 × 12 first (48). Then check each expression.',
          explain: '40 + 8 = 48, and 12 × 4 = 48.',
        },
        {
          id: 'm3-oa-18', type: 'dropdown', domain: 'OA', skill: 'facts', level: 1,
          prompt: 'Thomas is solving the equation <b>7 × ☐ = 56</b>. Complete his thinking.',
          text: 'I know 56 ÷ 7 = {0}, so the missing number is {1}.',
          menus: [
            { options: ['6', '7', '8', '9'], answer: 2 },
            { options: ['6', '7', '8', '9'], answer: 2 },
          ],
          hint: 'Use the fact family: 7 × ? = 56.',
          explain: '56 ÷ 7 = 8, so 7 × 8 = 56.',
        },
        {
          id: 'm3-oa-19', type: 'short', domain: 'OA', skill: 'word-problems', level: 2, format: 'number', answer: ['33'], unit: 'cupcakes',
          prompt: 'Clara and Tony each brought cupcakes to school.<ul style="margin:6px 0 0 20px"><li>Clara brought 3 boxes with 8 cupcakes in each box.</li><li>Tony brought 9 cupcakes.</li></ul>How many cupcakes did they bring in all?',
          hint: 'Two steps: find Clara’s cupcakes first, then add Tony’s.',
          explain: '3 × 8 = 24, and 24 + 9 = 33 cupcakes.',
        },
        {
          id: 'm3-md-16', type: 'mc', domain: 'MD', skill: 'area-perimeter', level: 1,
          prompt: 'Which unit of measurement can be used to describe <b>area</b>?',
          options: [
            { t: 'inches', why: 'Inches measure length — how long something is.' },
            { t: 'square inches', ok: true },
            { t: 'pounds', why: 'Pounds measure weight.' },
            { t: 'liters', why: 'Liters measure liquid volume.' },
          ],
          hint: 'Area counts how many squares cover a shape.',
          explain: 'Area is measured in square units, like square inches.',
        },
      ],
      // Points per domain from the Spring 2025 Forward Exam blueprint, grade 3 (Technical Report Table 3-2,
      // midpoints of 13–15, 4–6, 8–10, 10–12, 4–6). Test Mode samples math questions in these proportions.
      blueprint: { OA: 14, NBT: 5, NF: 9, MD: 11, G: 5 },
    },

    ela: {
      domains: {
        RL: 'Reading: Literature',
        RI: 'Reading: Informational Text',
        L: 'Language',
        W: 'Writing',
      },
      passages: [
        {
          id: 'p3-turtle', title: 'Turtle’s Turn', genre: 'Literary',
          paragraphs: [
            'Every spring, the animals of Willow Pond held a Talent Night on the big flat rock. Frog sang. Rabbit juggled acorns. Squirrel did backflips off a branch.',
            'This year, Turtle wanted a turn. He had been practicing a poem all winter. But when he imagined all those eyes looking at him, his head slid back into his shell.',
            '“I can’t do it,” he told his friend Duck. “What if I forget the words?”',
            'Duck thought for a moment. “Say it to me first,” she said. “Just me. Then say it to me and Frog. Then a few more friends. A little bigger each time.”',
            'So Turtle did. On Monday, he said his poem to Duck. On Tuesday, he said it to Duck and Frog. By Friday, he was saying it to eight friends, and he only forgot one line. Nobody minded.',
            'On Talent Night, Turtle climbed onto the flat rock. His legs shook a little. He looked out and found Duck in the crowd. She nodded.',
            'Turtle took a slow breath and began. His voice was quiet at first, but it grew stronger with every line. When he finished, the whole pond splashed and cheered.',
            '“You did it!” Duck said.',
            'Turtle smiled and poked his head all the way out. “We did it,” he said. “One step at a time.”',
          ],
        },
        {
          id: 'p3-bees', title: 'Bees That Dance', genre: 'Informational',
          paragraphs: [
            'A honeybee hive is a busy place. Thousands of bees live and work together. Some bees take care of the young. Some build little wax rooms called cells. Others, called forager bees, fly out to find flowers. Flowers give bees nectar, which the bees turn into honey.',
            'But how does one bee tell the others where the flowers are? Bees can’t talk the way people do. Instead, they dance!',
            'When a forager bee finds flowers close to the hive, she does a round dance. She runs in small circles on the honeycomb. The other bees touch her and smell the flowers on her body. Then they fly out and search nearby.',
            'When the flowers are far away, the bee does a waggle dance. She walks in a straight line while wiggling her body from side to side. Then she circles back and does it again, making a shape like the number 8. The direction of her straight line tells the other bees which way to fly. The longer she waggles, the farther away the flowers are.',
            'A scientist named Karl von Frisch spent many years watching bees to figure out what their dances meant. In 1973, he won a famous award called the Nobel Prize for his work.',
            'The next time you see a bee on a flower, remember: she might be getting ready to dance!',
          ],
        },
        {
          id: 'p3-shadow', title: 'My Shadow’s Day', genre: 'Poem', poem: true,
          paragraphs: [
            'My shadow wakes when I do,\nstretched long across the floor,\na skinny giant yawning\nfrom my bed up to the door.',
            'At noon it shrinks beneath me,\nas small as a dinner plate.\nIt sticks so close to my sneakers,\nit must think it’s my roommate.',
            'When evening paints the sidewalk,\nit grows tall again and thin,\nand races me back home—\nbut somehow never wins.',
          ],
        },
      ],
      items: [
        // ---------- Turtle's Turn (literary) ----------
        {
          id: 'e3-turtle-1', type: 'mc', domain: 'RL', skill: 'key-details', level: 1, passage: 'p3-turtle',
          prompt: 'In paragraph 2, why does Turtle’s head slide back into his shell?',
          options: [
            { t: 'He is nervous about everyone watching him.', ok: true },
            { t: 'He is cold.', why: 'The story never says he is cold.' },
            { t: 'Duck tells him to hide.', why: 'The opposite — Duck helps him get ready.' },
            { t: 'He doesn’t like Frog’s singing.', why: 'Not in the story.' },
          ],
          hint: 'Reread paragraph 2. What is Turtle imagining?',
          explain: 'He imagined "all those eyes looking at him," so he felt nervous.',
        },
        {
          id: 'e3-turtle-2', type: 'mc', domain: 'RL', skill: 'main-idea', level: 2, passage: 'p3-turtle',
          prompt: 'What is the <b>central message</b> of the story?',
          options: [
            { t: 'Taking small steps can help you face a big fear.', ok: true },
            { t: 'Turtles are better at poems than frogs are.', why: 'The story isn’t a contest between animals.' },
            { t: 'You should never forget a line.', why: 'Turtle did forget a line, and nobody minded.' },
            { t: 'Talent Night happens every spring.', why: 'That’s a detail, not a lesson.' },
          ],
          hint: 'What lesson does Turtle learn? Look at the last line.',
          explain: 'Turtle practices for a bigger audience each day: "One step at a time."',
        },
        {
          id: 'e3-turtle-3', type: 'drag', domain: 'RL', skill: 'structure', level: 1, passage: 'p3-turtle', cap: 1,
          prompt: 'Put the events from the story in order.',
          zones: ['First', 'Second', 'Third', 'Last'],
          tokens: [
            { t: 'Turtle says his poem to Duck.', zone: 0 },
            { t: 'Turtle says his poem to Duck and Frog.', zone: 1 },
            { t: 'Turtle says his poem to eight friends.', zone: 2 },
            { t: 'Turtle says his poem on the flat rock.', zone: 3 },
          ],
          hint: 'Paragraph 5 tells the days in order. Talent Night comes later.',
          explain: 'Monday, Tuesday, Friday, then Talent Night.',
        },
        {
          id: 'e3-turtle-4', type: 'multipart', domain: 'RL', skill: 'character', level: 3, passage: 'p3-turtle',
          prompt: 'This question has two parts. Answer Part A, then Part B.',
          parts: [
            {
              type: 'mc', prompt: 'How does Duck help Turtle?',
              options: [
                { t: 'She helps him practice in front of more and more friends.', ok: true },
                { t: 'She says the poem for him.', why: 'Turtle says the poem himself.' },
                { t: 'She tells him to skip Talent Night.', why: 'The opposite — she helps him get ready for it.' },
                { t: 'She teaches him to juggle.', why: 'Rabbit juggles. That detail is about a different animal.' },
              ],
            },
            {
              type: 'mc', prompt: 'Which sentence from the story <b>best</b> supports the answer to Part A?',
              options: [
                { t: '"A little bigger each time."', ok: true },
                { t: 'Duck thought for a moment.', why: 'Shows Duck thinking, not how she helps.' },
                { t: '"You did it!" Duck said.', why: 'This happens after the show. It doesn’t show how she helped him practice.' },
                { t: 'Squirrel did backflips off a branch.', why: 'This is about a different animal.' },
              ],
            },
          ],
          hint: 'Reread what Duck says in paragraph 4.',
          explain: 'Duck’s plan was to practice for a bigger group "each time."',
        },
        {
          id: 'e3-turtle-5', type: 'mc', domain: 'RL', skill: 'figurative', level: 2, passage: 'p3-turtle',
          prompt: 'In paragraph 7, Turtle’s voice "grew stronger with every line." This means his voice became —',
          options: [
            { t: 'louder and more sure', ok: true },
            { t: 'heavier', why: 'Read "stronger" too literally — voices don’t have weight.' },
            { t: 'tired and scratchy', why: 'The opposite of growing stronger.' },
            { t: 'squeakier', why: '"Stronger" means more confident, not squeakier.' },
          ],
          hint: 'His voice was quiet at first. How did it change?',
          explain: 'His voice started quiet and became louder and more confident.',
        },
        {
          id: 'e3-turtle-6', type: 'ms', domain: 'RL', skill: 'character', level: 2, passage: 'p3-turtle', pick: 2,
          prompt: 'Select the <b>TWO</b> words that best describe Duck.',
          options: [{ t: 'helpful', ok: true }, { t: 'kind', ok: true }, { t: 'bossy' }, { t: 'lazy' }, { t: 'scared' }],
          hint: 'What does Duck do when Turtle is worried?',
          explain: 'Duck makes a plan to help Turtle and cheers him on.',
        },
        {
          id: 'e3-turtle-7', type: 'write', domain: 'W', skill: 'writing', level: 3, passage: 'p3-turtle',
          prompt: 'At the end, Turtle says, "<b>We</b> did it," instead of "<b>I</b> did it." Write one paragraph explaining why you think he says "we." Be sure to answer the question, use details from the story, and include a summary sentence.',
          checklist: [
            'My first sentence answers the question.',
            'I used at least TWO details from the story.',
            'I explained how the details support my answer.',
            'I have a summary (closing) sentence.',
            'I reread for capitals, punctuation, and spelling.',
          ],
          minWords: 30,
        },

        // ---------- Bees That Dance (informational) ----------
        {
          id: 'e3-bees-1', type: 'mc', domain: 'RI', skill: 'key-details', level: 1, passage: 'p3-bees',
          prompt: 'Which word from paragraph 1 names the little wax rooms in a hive?',
          options: [
            { t: 'cells', ok: true },
            { t: 'foragers', why: 'Foragers are the bees that find flowers.' },
            { t: 'nectar', why: 'Nectar comes from flowers.' },
            { t: 'hive', why: 'The hive is the bees’ whole home, not the little rooms.' },
          ],
          hint: 'Find the words "wax rooms" in paragraph 1.',
          explain: '"Some build little wax rooms called cells."',
        },
        {
          id: 'e3-bees-2', type: 'mc', domain: 'RI', skill: 'key-details', level: 2, passage: 'p3-bees',
          prompt: 'What is the main reason bees dance?',
          options: [
            { t: 'to tell other bees where to find flowers', ok: true },
            { t: 'to have fun after work', why: 'Not supported — the passage says the dances share information.' },
            { t: 'to scare away other insects', why: 'Not in the passage.' },
            { t: 'to build the honeycomb', why: 'Mixed up jobs — building cells is a different job.' },
          ],
          hint: 'Reread the question at the start of paragraph 2.',
          explain: 'Paragraph 2 asks how a bee tells the others where flowers are. The answer: they dance.',
        },
        {
          id: 'e3-bees-3', type: 'drag', domain: 'RI', skill: 'structure', level: 2, passage: 'p3-bees',
          prompt: 'Sort each detail to show which dance it describes.',
          zones: ['Round dance', 'Waggle dance'],
          tokens: [
            { t: 'used when flowers are close', zone: 0 },
            { t: 'runs in small circles', zone: 0 },
            { t: 'other bees search nearby', zone: 0 },
            { t: 'used when flowers are far away', zone: 1 },
            { t: 'makes a shape like the number 8', zone: 1 },
            { t: 'a straight line shows which way to fly', zone: 1 },
          ],
          hint: 'Paragraph 3 is about the round dance. Paragraph 4 is about the waggle dance.',
          explain: 'Round dance: close flowers, small circles. Waggle dance: far flowers, a figure 8, and a straight line that points the way.',
        },
        {
          id: 'e3-bees-4', type: 'multipart', domain: 'RI', skill: 'key-details', level: 3, passage: 'p3-bees',
          prompt: 'This question has two parts. Answer Part A, then Part B.',
          parts: [
            {
              type: 'mc', prompt: 'How can the other bees tell that flowers are very far away?',
              options: [
                { t: 'The dancing bee waggles for a longer time.', ok: true },
                { t: 'The dancing bee runs in small circles.', why: 'Small circles mean the flowers are close.' },
                { t: 'The dancing bee flies higher.', why: 'Not in the passage.' },
                { t: 'The flowers smell stronger.', why: 'Smell is part of the round dance, but it doesn’t tell distance.' },
              ],
            },
            {
              type: 'highlight', pick: 1, prompt: 'Click the sentence from paragraph 4 that <b>best</b> supports the answer to Part A.',
              sentences: [
                'When the flowers are far away, the bee does a waggle dance.',
                'She walks in a straight line while wiggling her body from side to side.',
                'Then she circles back and does it again, making a shape like the number 8.',
                'The direction of her straight line tells the other bees which way to fly.',
                'The longer she waggles, the farther away the flowers are.',
              ],
              answer: [4],
            },
          ],
          hint: 'Part B should prove your Part A answer. Look for "longer" and "farther."',
          explain: '"The longer she waggles, the farther away the flowers are."',
        },
        {
          id: 'e3-bees-5', type: 'mc', domain: 'RI', skill: 'structure', level: 2, passage: 'p3-bees',
          prompt: 'Why does the author include paragraph 5?',
          options: [
            { t: 'to tell how people learned what bee dances mean', ok: true },
            { t: 'to explain how honey is made', why: 'Honey is mentioned in paragraph 1.' },
            { t: 'to describe the waggle dance', why: 'That is paragraph 4.' },
            { t: 'to tell readers to watch bees', why: 'That is paragraph 6.' },
          ],
          hint: 'Who is paragraph 5 about? What did he do?',
          explain: 'Paragraph 5 tells about the scientist who studied bee dances.',
        },

        // ---------- My Shadow's Day (poem) ----------
        {
          id: 'e3-shadow-1', type: 'mc', domain: 'RL', skill: 'key-details', level: 1, passage: 'p3-shadow',
          prompt: 'When is the shadow the <b>smallest</b>?',
          options: [
            { t: 'at noon', ok: true },
            { t: 'when the speaker wakes up', why: 'In the morning it is "stretched long."' },
            { t: 'in the evening', why: 'In the evening it "grows tall again."' },
            { t: 'at night', why: 'The poem doesn’t talk about night.' },
          ],
          hint: 'Which stanza says the shadow "shrinks"?',
          explain: 'Stanza 2: "At noon it shrinks beneath me."',
        },
        {
          id: 'e3-shadow-2', type: 'mc', domain: 'RL', skill: 'figurative', level: 2, passage: 'p3-shadow',
          prompt: 'In stanza 1, what is the "skinny giant yawning"?',
          options: [
            { t: 'the long, thin morning shadow', ok: true },
            { t: 'a real giant in the bedroom', why: 'Read the words literally. The poem compares the shadow to a giant.' },
            { t: 'the speaker’s tired dad', why: 'Not in the poem.' },
            { t: 'the bedroom door', why: 'The door is where the shadow stretches to, not the giant.' },
          ],
          hint: 'What is the whole poem about? What is "stretched long"?',
          explain: 'The morning shadow is long and thin, like a giant waking up.',
        },
        {
          id: 'e3-shadow-3', type: 'mc', domain: 'RL', skill: 'figurative', level: 3, passage: 'p3-shadow',
          prompt: 'Why does the shadow "never win" the race home?',
          options: [
            { t: 'A shadow always stays with you, so it can never get ahead.', ok: true },
            { t: 'The shadow is too slow.', why: 'Too literal. The real reason is that a shadow is attached to you.' },
            { t: 'The speaker trips the shadow.', why: 'Not in the poem.' },
            { t: 'The shadow stops to rest.', why: 'Not in the poem.' },
          ],
          hint: 'Can your shadow ever get in front of you and stay there?',
          explain: 'Your shadow moves when you move, so it can never pull ahead.',
        },
        {
          id: 'e3-shadow-4', type: 'ms', domain: 'RL', skill: 'figurative', level: 2, passage: 'p3-shadow', pick: 2,
          prompt: 'Select the <b>TWO</b> lines that make the shadow seem like a <b>person</b>.',
          options: [
            { t: '"My shadow wakes when I do"', ok: true },
            { t: '"and races me back home"', ok: true },
            { t: '"as small as a dinner plate"' },
            { t: '"stretched long across the floor"' },
            { t: '"When evening paints the sidewalk"' },
          ],
          hint: 'Which lines show the shadow doing things people do?',
          explain: 'Waking up and racing are things people do.',
        },
        {
          id: 'e3-shadow-5', type: 'drag', domain: 'RL', skill: 'key-details', level: 2, passage: 'p3-shadow',
          prompt: 'Drag each phrase to the time of day it describes.',
          zones: ['Morning', 'Noon', 'Evening'],
          tokens: [
            { t: 'stretched long across the floor', zone: 0 },
            { t: 'a skinny giant yawning', zone: 0 },
            { t: 'as small as a dinner plate', zone: 1 },
            { t: 'sticks so close to my sneakers', zone: 1 },
            { t: 'grows tall again and thin', zone: 2 },
            { t: 'races me back home', zone: 2 },
          ],
          hint: 'Each stanza is a different time of day.',
          explain: 'Stanza 1 is morning, stanza 2 is noon, and stanza 3 is evening.',
        },

        // ---------- Stand-alone language & writing ----------
        {
          id: 'e3-lang-1', type: 'dropdown', domain: 'L', skill: 'grammar', level: 1,
          prompt: 'Choose the words that correctly complete the sentence.',
          text: 'The {0} chased two {1} across the yard.',
          menus: [
            { options: ['cats', 'cat’s', 'cates'], answer: 0 },
            { options: ['gooses', 'geese', 'goose'], answer: 1 },
          ],
          hint: 'Some plurals just add -s. Some change the whole word!',
          explain: 'More than one cat is "cats." More than one goose is "geese."',
        },
        {
          id: 'e3-lang-2', type: 'dropdown', domain: 'L', skill: 'grammar', level: 1,
          prompt: 'Choose the verb that correctly completes the sentence.',
          text: 'Yesterday, we {0} to the zoo.',
          menus: [{ options: ['go', 'went', 'goed'], answer: 1 }],
          hint: '"Yesterday" means it already happened.',
          explain: 'The past tense of "go" is "went."',
        },
        {
          id: 'e3-lang-3', type: 'mc', domain: 'L', skill: 'punctuation', level: 2,
          prompt: 'Which sentence uses capital letters correctly?',
          options: [
            { t: 'We visited Milwaukee in June.', ok: true },
            { t: 'we visited Milwaukee in June.', why: 'The first word of a sentence needs a capital letter.' },
            { t: 'We visited milwaukee in June.', why: 'City names are proper nouns and need capitals.' },
            { t: 'We visited Milwaukee in june.', why: 'Months of the year are capitalized.' },
          ],
          hint: 'Check three things: the first word, the city, and the month.',
          explain: 'The first word, the city, and the month all need capital letters.',
        },
        {
          id: 'e3-lang-4', type: 'mc', domain: 'L', skill: 'word-meaning', level: 1,
          prompt: 'What does the word <b>careful</b> mean?',
          options: [
            { t: 'full of care', ok: true },
            { t: 'without care', why: 'That’s the suffix "-less," as in "careless."' },
            { t: 'care again', why: 'That’s the prefix "re-."' },
            { t: 'not caring', why: '"-ful" means "full of," not "not."' },
          ],
          hint: 'Split it up: care + ful.',
          explain: '"-ful" means "full of," so careful means full of care.',
        },
        {
          id: 'e3-lang-5', type: 'ms', domain: 'L', skill: 'grammar', level: 2, pick: 2,
          prompt: 'Select the <b>TWO</b> sentences that are written correctly.',
          options: [
            { t: 'This box is heavier than that one.', ok: true },
            { t: 'She is the tallest girl in our class.', ok: true },
            { t: 'This is the most biggest dog.' },
            { t: 'My kite flew more higher than yours.' },
            { t: 'He runs fastest than me.' },
          ],
          hint: 'Use -er to compare two things and -est to compare three or more. Never use "more" or "most" with them.',
          explain: '"Heavier than" compares two things. "Tallest" compares one girl to the whole class.',
        },
        {
          id: 'e3-lang-6', type: 'highlight', domain: 'L', skill: 'grammar', level: 2, pick: 1,
          prompt: 'Click the sentence that has an error in it.',
          sentences: [
            'I can’t wait for the weekend.',
            'Me and my friend are going hiking.',
            'We will pack sandwiches and water.',
            'My mom will drive us there.',
          ],
          answer: [1],
          hint: 'Try each sentence with just one person. Would you say "Me am going"?',
          explain: 'It should be "My friend and I are going hiking."',
        },
        {
          id: 'e3-lang-7', type: 'mc', domain: 'L', skill: 'word-meaning', level: 2,
          prompt: 'Read the sentence: <i>"The puppy was <b>timid</b>, so it hid behind the couch when visitors came."</i> What does <b>timid</b> mean?',
          options: [
            { t: 'shy or easily scared', ok: true },
            { t: 'hungry', why: 'Nothing in the sentence is about food.' },
            { t: 'very loud', why: 'A loud puppy probably wouldn’t hide.' },
            { t: 'sleepy', why: 'The puppy hid from visitors — it wasn’t napping.' },
          ],
          hint: 'Use the clue: why would a puppy hide when visitors come?',
          explain: 'The puppy hid from visitors, so timid means shy or easily scared.',
        },
        {
          id: 'e3-lang-8', type: 'dropdown', domain: 'L', skill: 'grammar', level: 1,
          prompt: 'Choose the word that best joins the two ideas.',
          text: 'I wanted to play outside, {0} it was raining.',
          menus: [{ options: ['but', 'and', 'so'], answer: 0 }],
          hint: 'The two ideas go against each other.',
          explain: '"But" shows that the second idea is different from what was expected.',
        },
        {
          id: 'e3-lang-9', type: 'write', domain: 'W', skill: 'writing', level: 2,
          prompt: 'Some people love winter and the fun things they can do in the snow. Other people like warmer seasons. Write one paragraph explaining which season (spring, summer, fall, or winter) is your favorite and why. Be sure to state your opinion, give reasons, and include a summary sentence.',
          checklist: [
            'My first sentence tells my opinion.',
            'I gave at least TWO reasons.',
            'I used linking words (because, also, another reason).',
            'I have a summary (closing) sentence.',
            'I reread for capitals, punctuation, and spelling.',
          ],
          minWords: 30,
        },

        // ================= Modeled on DPI's 2024 Grade 3 ELA Practice Test (sessions 2 and 3) =================
        {
          id: 'e3-lang-10', type: 'mc', domain: 'L', skill: 'punctuation', level: 2,
          prompt: 'Which sentence uses quotation marks correctly?',
          options: [
            { t: '“Can we go to the park?” asked Mia.', ok: true },
            { t: 'Can we go to the park? “asked Mia.”', why: 'Quotation marks go around the words Mia SAID, not around “asked Mia.”' },
            { t: '“Can we go to the park? asked Mia.”', why: '“Asked Mia” isn’t part of what she said, so it goes outside the quotation marks.' },
            { t: 'Can we go “to the park?” asked Mia.', why: 'All of Mia’s words go inside the quotation marks.' },
          ],
          hint: 'Put quotation marks around exactly the words the person said.',
          explain: 'Mia said, “Can we go to the park?” so those words are inside the quotation marks.',
        },
        {
          id: 'e3-lang-11', type: 'drag', domain: 'W', skill: 'research', level: 1, cap: 1,
          prompt: 'A student is writing a story. Put the events of the story in the correct order.',
          zones: ['First', 'Next', 'Then', 'Last'],
          tokens: [
            { t: 'Jada finds a lost kitten under the porch.', zone: 0 },
            { t: 'She makes signs with a picture of the kitten.', zone: 1 },
            { t: 'A neighbor calls to say the kitten is hers.', zone: 2 },
            { t: 'Jada brings the kitten home to its owner.', zone: 3 },
          ],
          hint: 'What has to happen before the next thing can happen?',
          explain: 'Jada finds the kitten, makes signs, gets a call, and then returns the kitten.',
        },
        {
          id: 'e3-lang-12', type: 'ms', domain: 'W', skill: 'research', level: 1, pick: 2,
          prompt: 'A student is gathering facts to write a report about frogs. Which facts belong in the section of the report about <b>what frogs eat</b>? Choose two answers.',
          options: [
            { t: 'Frogs catch insects with their long, sticky tongues.', ok: true },
            { t: 'Frogs lay their eggs in water.' },
            { t: 'Some large frogs eat small fish and even mice.', ok: true },
            { t: 'A group of frogs is called an army.' },
            { t: 'Frogs can breathe through their skin.' },
          ],
          hint: 'Which facts are about food?',
          explain: 'Insects, fish, and mice are all frog food. The other facts are about eggs, names, and breathing.',
        },
        {
          id: 'e3-lang-13', type: 'mc', domain: 'W', skill: 'research', level: 2,
          prompt: 'Read the paragraph from a student’s report about the moon.<div class="tipbox" style="margin-top:8px;font-weight:600">The moon is Earth’s closest neighbor in space. <u>The moon seems to change shape during the month.</u> It does not make its own light. Instead, it shines because sunlight bounces off it.</div>Which detail best supports the underlined sentence?',
          options: [
            { t: 'Some nights we see a full circle, and other nights only a thin sliver.', ok: true },
            { t: 'Astronauts first walked on the moon in 1969.', why: 'A true fact, but it isn’t about the moon’s shape changing.' },
            { t: 'The moon has no air to breathe.', why: 'This is about air, not shape.' },
            { t: 'Many people like to look at the moon.', why: 'This doesn’t explain how the moon seems to change.' },
          ],
          hint: 'Which choice gives an example of the moon looking different?',
          explain: 'A full circle one night and a sliver another night shows the moon seeming to change shape.',
        },
        {
          id: 'e3-lang-14', type: 'mc', domain: 'L', skill: 'punctuation', level: 2,
          prompt: 'A student is addressing an envelope. Which line shows the city, state, and ZIP code written correctly?',
          options: [
            { t: 'Madison Wisconsin, 53703', why: 'The comma goes between the city and the state.' },
            { t: 'madison, Wisconsin 53703', why: 'The name of a city starts with a capital letter.' },
            { t: 'Madison, Wisconsin 53703', ok: true },
            { t: 'Madison, wisconsin 53703', why: 'The name of a state starts with a capital letter.' },
          ],
          hint: 'Check the capital letters and where the comma goes.',
          explain: 'City, State ZIP: “Madison, Wisconsin 53703.”',
        },
        {
          id: 'e3-lang-15', type: 'dropdown', domain: 'L', skill: 'grammar', level: 1,
          prompt: 'Choose the verb that correctly completes the sentence.',
          text: 'Last summer, my family {0} to the lake for a whole week.',
          menus: [{ options: ['goes', 'went', 'will go'], answer: 1 }],
          hint: '“Last summer” tells you when it happened.',
          explain: '“Last summer” is in the past, so the verb is “went.”',
        },
        {
          id: 'e3-lang-16', type: 'write', domain: 'W', skill: 'writing', level: 2,
          prompt: 'Write a one-paragraph story about a dog who finds something surprising at the park. Be sure to include characters, tell the events in order, and include an ending.',
          checklist: [
            'My story has a beginning that tells who and where.',
            'I told the events in order (first, next, then).',
            'I used describing words.',
            'My story has an ending.',
            'I reread for capitals, punctuation, and spelling.',
          ],
          minWords: 30,
        },
      ],
    },
    // Shown on the Grown-ups page under "Where this content comes from."
    sources: {
      note: 'All questions and passages are original. Their formats, wording patterns, and topic mix are modeled on official Forward Exam materials listed below. Original questions modeled on DPI’s 2024 Grade 3 Practice Test are marked in the content file. The real reading passages are longer than the ones here.',
      items: [
        { t: 'DPI Forward Exam Grade 3 Practice Tests (Math and ELA, 2024)', url: 'https://dpi.wi.gov/assessment/forward/sample-items', what: 'question styles: answer choices with reasons, “Select two options,” yes/no tables, editing and research items, short-write wording' },
        { t: 'Forward Exam Spring 2025 Technical Report, Tables 3-1 and 3-2', url: 'https://dpi.wi.gov/sites/default/files/imce/assessment/pdf/Forward_Exam_Technical_Report_2025.pdf', what: 'test blueprint: Test Mode math follows these topic weights (operations & algebraic thinking 13–15 of 44 points), and reading tests include writing and language (28 of 52 points)' },
        { t: 'Forward Exam Item Types', url: 'https://dpi.wi.gov/sites/default/files/imce/assessment/pdf/Forward_Item_Types.pdf', what: 'interactive question formats and how wrong answers are built from common mistakes' },
        { t: 'Forward Exam FAQ', url: 'https://dpi.wi.gov/assessment/forward/faq', what: 'untimed, no calculator in grades 3–5, text-to-speech for everyone' },
      ],
    },
  });
})();
