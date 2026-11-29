// Test Day Trainer — Grade 2 content pack (Math + Reading).
// Built for aimswebPlus grade 2 screening (fall, winter, spring), which is taken mostly on the computer:
// MPS lists aimswebPlus as its K4–3 literacy screener and no math screener in grades 1–2, so the math
// side is familiarity practice with digital, screening-style tests rather than test prep.
//   - Math: Concepts & Applications (multiple-choice word problems, audio available) and Number Sense
//     Fluency = Number Comparison Fluency–Triads (3 min) + Mental Computation Fluency (4 min).
//   - Reading: Vocabulary (16 items, underlined word, 4 choices), Reading Comprehension (short passages,
//     4 questions each), and Oral Reading Fluency (two 1-minute stories, averaged).
// Wisconsin's Act 20 grade 2 reading screening uses Vocabulary and Oral Reading Fluency.
// Items also use the other formats from Format Gym, since the Forward Exam starts in grade 3.
// All items, passages, and stories are original. Schema: see content/README.md.

(function () {
  const INK = 'stroke="#2d2d2d" stroke-width="2"';
  const r1 = v => Math.round(v * 10) / 10;
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" style="display:inline-block;vertical-align:middle;margin:6px 0;max-width:100%">${body}</svg>`;
  const txt = (x, y, s, size = 15) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" font-family="Nunito,sans-serif">${s}</text>`;
  // Base-ten blocks: hundreds flats, tens rods, ones cubes.
  function blocks(h, t, o) {
    const u = 8;
    let b = '', x = 4;
    for (let i = 0; i < h; i++, x += 10 * u + 10) for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) b += `<rect x="${x + c * u}" y="${4 + r * u}" width="${u}" height="${u}" fill="#c3b1ff" stroke="#2d2d2d" stroke-width="1"/>`;
    for (let i = 0; i < t; i++, x += u + 8) for (let k = 0; k < 10; k++) b += `<rect x="${x}" y="${4 + k * u}" width="${u}" height="${u}" fill="#7ec8f0" stroke="#2d2d2d" stroke-width="1"/>`;
    for (let j = 0; j < o; j++) b += `<rect x="${x + 6 + (j % 2) * 12}" y="${4 + 9 * u - Math.floor(j / 2) * 12}" width="${u}" height="${u}" fill="#ffd166" stroke="#2d2d2d" stroke-width="1"/>`;
    return svg(x + 34, 10 * u + 8, `${h} hundreds, ${t} tens, and ${o} ones`, b);
  }
  function clock(h, m) {
    let b = `<circle cx="60" cy="60" r="56" fill="#fff" ${INK}/>`;
    for (let k = 0; k < 60; k++) { const a = k * Math.PI / 30, l = k % 5 ? 52 : 49; b += `<line x1="${r1(60 + l * Math.sin(a))}" y1="${r1(60 - l * Math.cos(a))}" x2="${r1(60 + 55 * Math.sin(a))}" y2="${r1(60 - 55 * Math.cos(a))}" stroke="#2d2d2d" stroke-width="${k % 5 ? 1 : 2}"/>`; }
    for (let n = 1; n <= 12; n++) { const a = n * Math.PI / 6; b += txt(r1(60 + 40 * Math.sin(a)), r1(65 - 40 * Math.cos(a)), n); }
    const hand = (deg, len, w) => { const a = deg * Math.PI / 180; return `<line x1="60" y1="60" x2="${r1(60 + len * Math.sin(a))}" y2="${r1(60 - len * Math.cos(a))}" stroke="#2d2d2d" stroke-width="${w}" stroke-linecap="round"/>`; };
    b += hand((h % 12) * 30 + m / 2, 26, 6) + hand(m * 6, 44, 3) + '<circle cx="60" cy="60" r="4"/>';
    return svg(120, 120, `A clock showing ${h}:${String(m).padStart(2, '0')}`, b);
  }
  // A crayon above an inch ruler, from `start` to `start + len` inches.
  function ruler(start, len, inches = 8) {
    const u = 36, x0 = 10, x1 = x0 + start * u, x2 = x0 + (start + len) * u;
    let b = `<rect x="${x1}" y="6" width="${x2 - x1 - 14}" height="18" rx="3" fill="#ff8fab" ${INK}/><polygon points="${x2 - 14},6 ${x2},15 ${x2 - 14},24" fill="#ff8fab" ${INK}/>`;
    b += `<rect x="${x0 - 6}" y="34" width="${inches * u + 12}" height="40" fill="#fff4c2" ${INK}/>`;
    for (let i = 0; i <= inches * 4; i++) { const x = x0 + i * u / 4, l = i % 4 ? (i % 2 ? 7 : 11) : 16; b += `<line x1="${x}" y1="34" x2="${x}" y2="${34 + l}" stroke="#2d2d2d" stroke-width="${i % 4 ? 1 : 2}"/>`; }
    for (let i = 0; i <= inches; i++) b += txt(x0 + i * u, 68, i, 13);
    return svg(inches * u + 24, 80, `A crayon above an inch ruler. The crayon starts at ${start} and ends at ${start + len}.`, b);
  }
  const SHAPES = {
    triangle: '<polygon points="35,6 64,62 6,62" fill="#ffd166" ' + INK + '/>',
    square: '<rect x="8" y="8" width="54" height="54" fill="#7ec8f0" ' + INK + '/>',
    circle: '<circle cx="35" cy="35" r="29" fill="#ffb3c1" ' + INK + '/>',
    hexagon: '<polygon points="20,8 50,8 65,35 50,62 20,62 5,35" fill="#d7c9ff" ' + INK + '/>',
    trapezoid: '<polygon points="20,12 50,12 66,58 4,58" fill="#ffcf99" ' + INK + '/>',
    pentagon: '<polygon points="35,5 65,27 54,63 16,63 5,27" fill="#c3f0ff" ' + INK + '/>',
  };
  const shape = k => svg(70, 70, `a ${k}`, SHAPES[k]);
  const rect = (lines, label) => svg(80, 54, label, `<rect x="4" y="4" width="72" height="46" fill="#fff" ${INK}/>${lines.map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${INK}/>`).join('')}`);
  const cut = {
    thirds: rect([[28, 4, 28, 50], [52, 4, 52, 50]], 'a rectangle cut into 3 equal parts'),
    unequal3: rect([[16, 4, 16, 50], [34, 4, 34, 50]], 'a rectangle cut into 3 parts that are not the same size'),
    fourths: rect([[22, 4, 22, 50], [40, 4, 40, 50], [58, 4, 58, 50]], 'a rectangle cut into 4 equal parts'),
    halves: svg(70, 70, 'a circle cut into 2 equal parts', `<circle cx="35" cy="35" r="29" fill="#fff" ${INK}/><line x1="35" y1="6" x2="35" y2="64" ${INK}/>`),
  };
  function gridRect(rows, cols) {
    const u = 26;
    let b = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) b += `<rect x="${3 + c * u}" y="${3 + r * u}" width="${u}" height="${u}" fill="#e0f7f5" ${INK}/>`;
    return svg(cols * u + 6, rows * u + 6, `a rectangle split into ${rows} rows and ${cols} columns of equal squares`, b);
  }
  function table(head, rows) {
    const cell = 'style="border:2px solid #d8cfc0;padding:5px 14px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:8px 0;font-size:1rem"><tr>${head.map(h => `<th ${cell}>${h}</th>`).join('')}</tr>` +
      rows.map(r => `<tr>${r.map(c => `<td ${cell}>${c}</td>`).join('')}</tr>`).join('') + '</table>';
  }
  const pets = table(['Pet', 'Number of Students'], [['Dogs', 8], ['Cats', 5], ['Fish', 3], ['Birds', 6]]);
  const stars = '<div style="font-size:1.7rem;line-height:1.35;margin:6px 0">⭐⭐⭐⭐<br>⭐⭐⭐⭐<br>⭐⭐⭐⭐</div>';
  // Vocabulary items: the target word is underlined in a short phrase (like aimswebPlus Vocabulary).
  const vo = (phrase, word) => `<span class="lt" style="font-size:1.5rem">${phrase}</span><br>Which word or words mean about the same as <u>${word}</u>?`;

  TDT.registerPack({
    grade: 2,
    young: true,        // simpler home screen and Calm Start
    calculator: false,

    // Test-taking steps on the home screen and in Practice.
    steps: {
      math: ['Read it (or tap 🔊) twice', 'What is it asking?', 'Think in tens and ones', 'Check every answer', 'Does it make sense?'],
      ela: ['Read the story', 'Read the question', 'Look back for proof', 'Check every answer', 'Pick the best one'],
    },

    skills: {
      'word-problems': { subject: 'math', name: 'Story problems (add & subtract)', tool: 'blocks' },
      'facts': { subject: 'math', name: 'Facts to 20 & equal groups', tool: 'blocks' },
      'even-odd': { subject: 'math', name: 'Even & odd, missing numbers' },
      'place-value': { subject: 'math', name: 'Place value to 1,000', tool: 'telescope' },
      'add-sub': { subject: 'math', name: 'Adding & subtracting within 1,000', tool: 'blocks' },
      'mental': { subject: 'math', name: 'Tens, hundreds & mental math', tool: 'telescope' },
      'measure': { subject: 'math', name: 'Measuring length' },
      'money': { subject: 'math', name: 'Money' },
      'time': { subject: 'math', name: 'Time to 5 minutes', tool: 'clock' },
      'data': { subject: 'math', name: 'Graphs, tables & line plots', tool: 'graphs' },
      'shapes': { subject: 'math', name: 'Shapes & equal parts', tool: 'fracshapes' },
      'key-details': { subject: 'ela', name: 'Finding key details' },
      'main-idea': { subject: 'ela', name: 'Main topic, lesson & message' },
      'character': { subject: 'ela', name: 'Characters, feelings & order of events' },
      'word-meaning': { subject: 'ela', name: 'Word meanings in a story or article' },
      'text-features': { subject: 'ela', name: 'Author’s purpose & how texts are built' },
      'vocabulary': { subject: 'ela', name: 'Vocabulary (word meanings)' },
      'word-study': { subject: 'ela', name: 'Phonics & word parts' },
    },

    fluency: {
      measures: [
        { id: 'orf', note: 'Grade 2 fall, winter, and spring screener (two stories, averaged). Wisconsin Act 20 requires it.' },
        { id: 'ncft', note: 'Number sense practice in the aimswebPlus grade 2 format. 40 triads, 3 minutes.' },
        { id: 'mcf', note: 'Mental math practice in the aimswebPlus grade 2 format. 42 problems, 4 minutes.' },
      ],
      // Number Comparison Fluency–Triads, grade 2 (Development Manual Table 7): 17 two-digit and 23 three-digit triads.
      triads: { 2: 17, 3: 23 },
      decks: ['add20', 'sub20', 'round', 'tens'],
      // Oral Reading Fluency: original second-grade stories, long enough that strong readers don't finish in a minute.
      stories: [
        {
          id: 'hamster', title: 'The Missing Hamster',
          text: `Every classroom needs a pet, and ours is a small brown hamster named Peanut. Peanut lives in a cage by the window. He sleeps all day and runs on his wheel at night. Each week, a different student gets to feed him and fill his water bottle.

One Monday morning, Leo went to feed Peanut, but the cage was empty. The little door was open just a crack. "Peanut is gone!" Leo cried. Everyone jumped up to look. We checked under the desks and behind the bookshelf. We looked inside the art closet and the coat hooks. Our teacher, Mr. Diaz, even moved the heavy reading rug. There was no sign of Peanut anywhere.

Then Maya heard a quiet rustling sound. It was coming from her backpack! She slowly unzipped the front pocket. Peanut was curled up inside, munching on the crackers from her snack. His cheeks were puffed out like two round balloons. The whole class laughed. Mr. Diaz carried Peanut back to his cage and twisted a wire around the door. "From now on," he said, "we will check the latch every single day." Maya said she would keep her snacks in her lunch box from now on, too.`,
        },
        {
          id: 'lake', title: 'Morning on the Lake',
          text: `Early on Saturday, Owen and his mom carried the green canoe down to the lake. The water was so still that it looked like a mirror. Owen climbed into the front seat and picked up his paddle. Mom pushed off from the shore and hopped in behind him.

They paddled slowly along the edge of the lake. A family of ducks swam past in a line, and the babies hurried to keep up. Near a fallen log, Owen spotted a tall gray bird standing in the shallow water. It had long thin legs and a sharp yellow beak. "That is a heron," Mom whispered. "Watch what it does." The heron stood perfectly still. Then, quick as a flash, it dipped its head and came up with a fish.

Soon dark clouds rolled over the hills, and the wind began to blow. Little waves slapped against the side of the canoe. "Time to head back," Mom said. They paddled as hard as they could. Just as they pulled the canoe onto the sand, big raindrops began to fall. Owen and Mom ran to the car, laughing and dripping. On the drive home, Owen drew a picture of the heron so he would never forget it.`,
        },
        {
          id: 'lemonade', title: 'The Lemonade Stand',
          text: `Ava and her little brother Sam wanted to help the animal shelter in their town. The shelter needed money to buy food and blankets for the dogs and cats. "Let's have a lemonade stand," Ava said. Sam clapped his hands.

First they made a sign with big blue letters. It said, "Lemonade, 50 cents. All money goes to the animal shelter!" Next, Dad helped them squeeze lemons and stir in sugar and cold water. Sam tasted it and made a funny face. "Too sour," he said. They added a little more sugar until it was just right.

They set up a table at the end of the driveway. At first, nobody came. Sam sat with his chin in his hands. Then a man walking his dog stopped to read the sign. He bought two cups, one for him and one for his neighbor. After that, more people came. A mail carrier bought a cup. Some kids from down the street rode over on their bikes. By the end of the afternoon, the pitcher was empty and the jar was full of coins.

The next day, Ava and Sam carried the jar to the shelter. They had raised twenty-three dollars! A worker gave them a tour, and Sam got to pet a fluffy gray kitten.`,
        },
        {
          id: 'swim', title: 'Zoe Jumps In',
          text: `Zoe liked the pool, but she did not like the deep end. She liked to stand where the water came up to her waist. She could kick and blow bubbles there, and her feet could always touch the bottom.

This summer, Zoe was taking swimming lessons. Her teacher was named Coach Kim. Every day, Coach Kim showed the class something new. First they learned to float on their backs. Then they learned to move their arms in big circles. Zoe practiced and practiced. Little by little, she could swim across the pool without stopping.

On the last day of lessons, Coach Kim stood by the deep end. "Today, everyone can jump in," she said. "I will be right here in the water." Zoe's stomach felt full of butterflies. She watched the other kids jump, one by one. Each of them came up smiling.

Finally, it was Zoe's turn. She curled her toes over the edge of the pool. She took a deep breath and counted to three. Then she jumped. The cool water rushed over her head. She kicked her legs, and she popped right back up. Coach Kim gave her a high five. Zoe swam to the ladder and climbed out. Then she got right back in line to jump again.`,
        },
        {
          id: 'storm', title: 'When the Lights Went Out',
          text: `It had been raining all afternoon. Thunder rumbled over the house, and the wind made the trees bend and sway. Jamal was reading on the couch when there was a bright flash of lightning. Then, with a click, every light in the house went dark.

"The power is out," said Grandpa. Jamal held very still. The room was so dark that he could not see his own hands. Grandpa felt his way to the kitchen drawer and found two flashlights. He gave one to Jamal. The little circle of light made Jamal feel much better.

They could not watch TV or cook dinner on the stove. So Grandpa made peanut butter sandwiches, and they ate them at the kitchen table. Then they spread a blanket on the living room floor. They built a fort out of chairs and pillows and crawled inside. Grandpa told stories about when he was a boy and there were big storms on the farm. Jamal shined his flashlight on the wall and made shadow animals with his hands. He made a rabbit, a bird, and a barking dog.

Later, the lights blinked back on. The refrigerator hummed, and the clock on the oven flashed. Jamal looked at Grandpa. "Can we keep the fort up anyway?" he asked. Grandpa smiled and said yes.`,
        },
        {
          id: 'garden', title: 'Grandma’s Garden',
          text: `Grandma has the best garden on our street. It has rows of beans, peppers, carrots, and the reddest tomatoes I have ever seen. Every summer I stay with her for a week, and I help her take care of it.

We get up early, while the air is still cool. First we pull out the weeds. Grandma says weeds are plants that grow where you do not want them. They take water away from the vegetables, so we pull them out by the roots. Next we fill the watering can and give each plant a long drink. I like to watch the water soak into the dirt.

One morning I dug up a big pink worm. I jumped back and almost dropped my shovel. Grandma laughed. "Worms are good for the garden," she said. "They dig tiny tunnels that let air and water reach the roots." I put the worm back gently and covered it with soil.

At the end of the week, it was time to pick the vegetables. I filled a whole basket with beans and tomatoes. Grandma showed me how to twist the carrots so they came out of the ground in one piece. That night we made a big salad with everything we picked. It tasted better than any salad from the store.`,
        },
      ],
    },

    plan: {
      title: 'The plan for second grade',
      blocks: [
        { name: 'Most days (about 10 minutes)', items: [
          'One deck of Fact Cards (facts to 20, tens and hundreds). Missed cards come first.',
          'A short Practice round in Reading or Math.',
          'Read aloud to a grown-up for 10 minutes from any book she enjoys. This builds Oral Reading Fluency and vocabulary together.'] },
        { name: 'Two or three times a week', items: [
          'One Story Reading drill (Oral Reading Fluency). Use screening style (two stories) about once a month.',
          'One Number Triads or Mental Math sprint, then the Fact Cards it suggests.',
          'Every other week, a Medium Test Mode in each subject.'] },
        { name: 'Before each screening (fall, winter, spring)', items: [
          'Reading: Vocabulary and Reading Comprehension on the computer, plus two one-minute stories read aloud to a teacher (the two scores are averaged). Wisconsin’s Act 20 screening uses Vocabulary and Oral Reading Fluency.',
          'Math: MPS doesn’t list a math screener in grade 2. Math practice here follows aimswebPlus math formats (on-screen word problems, Number Triads, Mental Math) to build comfort with digital tests before the Forward Exam starts in grade 3.',
          'Do a Calm Start, get a good night’s sleep, and keep it light.'] },
      ],
      help: [
        'On the computer tests she can press the speaker to hear a question or word again. Practice that habit with 🔊 Read here.',
        'Teach “think in tens”: 40 + 30 is 4 tens + 3 tens = 7 tens. Mental Math is built on that.',
        'For Number Triads, ask “How far is the top number from each bottom number?” The halfway point is “exactly between.”',
        'While reading together, ask: Who? What happened? Why? What does that word mean? Look back to find the answer.',
        'Celebrate growth more than any one score.',
      ],
      about: [
        'Reading Comprehension (grades 2–8) is untimed and has 24 questions. In grade 2 no passage is longer than about 200 words, half are stories and half are informational, and there are no pictures. Most questions are about key ideas and details, with some about word meaning and how the text is built.',
        'Vocabulary: 16 questions in grade 2. The target word is underlined, with just enough words around it to show what kind of word it is, and there are 4 choices. Students can have items read aloud.',
        'Concepts &amp; Applications (grade 2): about 30 multiple-choice questions per form. Measurement &amp; Data is about 11, Base Ten about 10, Operations &amp; Algebra about 6, and Geometry about 3. Test Mode here uses that mix.',
        'Number Sense Fluency adds Number Comparison Fluency–Triads (40 items, 3 minutes) and Mental Computation Fluency (42 items, 4 minutes, 3 choices each). In grade 2, Mental Computation is mostly adding and subtracting tens and hundreds, plus a few 2- and 3-digit problems with no regrouping.',
        'Oral Reading Fluency: two stories, one minute each, scored as words read correctly and averaged. If the first story has 10 or fewer words correct, the second isn’t given.',
        'Practice pages and questions here are original and not normed. Her school report shows how she compares nationally.',
      ],
    },

    sources: {
      note: 'Measure formats, sizes, timing, and topic mix come from the official aimswebPlus manuals listed below. Every question, passage, story, and drill page is original, so none are copies of real test items. Question wording follows the grade 2 Wisconsin (Common Core) standards. The test tells students to pick a best answer, and wrong choices here are built from common mistakes, like the Forward Exam’s. I couldn’t find released aimswebPlus grade 2 sample items, so item wording isn’t checked against real ones.',
      items: [
        { t: 'aimswebPlus Development Manual (Pearson)', url: 'https://app.aimswebplus.com/help/fo_help/Content/Resources/PDF%27s/Guides%20and%20Manuals/aimswebPlus%20Development%20Manual.pdf', what: 'Table 7 (Number Triads: 17 two-digit and 23 three-digit items in grade 2), Table 8 (Mental Computation: 36 tens-and-hundreds items and 6 two- and three-digit items), Table 14 (Concepts & Applications topic mix), Table 15 (Reading Comprehension question types), Table 17 (items per form); 3- and 4-minute time limits; passage lengths; Vocabulary item design' },
        { t: 'aimswebPlus Wisconsin Act 20 Administration and Scoring Guide, Grades 4K–3 (Pearson)', url: 'https://www.pearsonassessments.com/content/dam/school/global/clinical/us/assets/aimsweb/aimswebplus-wi-act-20-administration-and-scoring-guide-grades-4k-3-braille.pdf', what: 'grade 2 Vocabulary has 16 items with 4 choices and an underlined target word, and read-aloud is allowed; Oral Reading Fluency reads two stories, gives 3–5 seconds (10 when sounding out) before supplying a word, and skips story 2 at 10 or fewer correct' },
        { t: 'aimswebPlus and WI Act 20 Printing Material Requirements (Pearson)', url: 'https://pearsonassessments.com/content/dam/school/global/clinical/us/assets/aimsweb/awp-wi-print-guide-eng-pdf.pdf', what: 'grade 2 Act 20 screening measures: Vocabulary and Oral Reading Fluency, every season' },
      ],
    },

    math: {
      domains: {
        OA: 'Operations & Algebraic Thinking',
        NBT: 'Number & Operations in Base Ten',
        MD: 'Measurement & Data',
        G: 'Geometry',
      },
      // aimswebPlus grade 2 Concepts & Applications items per form, averaged over fall/winter/spring (Development Manual, Table 14).
      blueprint: { OA: 6, NBT: 10, MD: 11, G: 3 },
      items: [
        // ---------- Operations & Algebraic Thinking ----------
        {
          id: 'm2-oa-01', type: 'mc', domain: 'OA', skill: 'word-problems', level: 1,
          prompt: 'There are 34 children on the playground. 12 more children come outside. How many children are on the playground now?',
          options: [
            { t: '22', why: 'That’s 34 − 12. More children came, so add.' },
            { t: '36', why: 'Added only 2. 12 is 1 ten and 2 ones.' },
            { t: '46', ok: true },
            { t: '56', why: 'Added 2 tens. 12 has only 1 ten.' },
          ],
          hint: 'Add the tens, then the ones: 30 + 10, then 4 + 2.',
          explain: '34 + 12: 3 tens + 1 ten = 4 tens, and 4 ones + 2 ones = 6 ones. 46 children.',
        },
        {
          id: 'm2-oa-02', type: 'mc', domain: 'OA', skill: 'word-problems', level: 2,
          prompt: 'Mia had 52 stickers. She gave 18 stickers to her friend. How many stickers does Mia have left?',
          options: [
            { t: '34', ok: true },
            { t: '44', why: 'Regrouped to make 12 ones, but forgot that leaves only 4 tens: 4 − 1 = 3 tens.' },
            { t: '46', why: 'In the ones place, did 8 − 2 instead of 2 − 8. Regroup: 12 − 8 = 4.' },
            { t: '70', why: 'That’s 52 + 18. Giving stickers away means subtract.' },
          ],
          hint: 'You can’t take 8 ones from 2 ones. Trade a ten for 10 ones.',
          explain: '52 − 18: regroup to 4 tens and 12 ones. 12 − 8 = 4 and 4 − 1 = 3. Mia has 34 left.',
        },
        {
          id: 'm2-oa-03', type: 'short', domain: 'OA', skill: 'word-problems', level: 2, format: 'number', answer: ['17'], unit: 'centimeters',
          prompt: 'A red ribbon is 45 centimeters long. A blue ribbon is 28 centimeters long. How much longer is the red ribbon than the blue ribbon?',
          hint: 'Count up from 28 to 45, or subtract 45 − 28.',
          explain: '28 + 2 = 30, 30 + 15 = 45. 2 + 15 = 17. The red ribbon is 17 centimeters longer.',
        },
        {
          id: 'm2-oa-04', type: 'multipart', domain: 'OA', skill: 'word-problems', level: 3,
          prompt: 'Sam had 25 marbles. He won 18 more marbles. Then he lost 9 marbles.',
          parts: [
            { type: 'short', format: 'number', answer: ['43'], unit: 'marbles', prompt: 'How many marbles did Sam have after he won?' },
            {
              type: 'mc', prompt: 'How many marbles does Sam have now?',
              options: [
                { t: '16', why: 'That’s 25 − 9. Don’t forget the 18 he won.' },
                { t: '34', ok: true },
                { t: '43', why: 'That’s before he lost 9.' },
                { t: '52', why: 'Added the 9. Losing marbles means subtract.' },
              ],
            },
          ],
          hint: 'Part A: 25 + 18. Part B: take 9 away from your Part A answer.',
          explain: '25 + 18 = 43. 43 − 9 = 34 marbles.',
        },
        {
          id: 'm2-oa-05', type: 'mc', domain: 'OA', skill: 'facts', level: 1,
          prompt: 'Which has the same answer as <b>8 + 7</b>?',
          options: [
            { t: '10 + 5', ok: true },
            { t: '10 + 7', why: 'You gave 2 to the 8 to make 10, so the 7 becomes 5.' },
            { t: '8 + 10', why: 'The 7 didn’t change into 10.' },
            { t: '7 + 7', why: '7 + 7 = 14. That’s one less than 8 + 7.' },
          ],
          hint: 'Make a ten: 8 needs 2 more. Take the 2 from the 7.',
          explain: '8 + 7 = 8 + 2 + 5 = 10 + 5 = 15.',
        },
        {
          id: 'm2-oa-06', type: 'table', domain: 'OA', skill: 'even-odd', level: 2,
          prompt: 'Is each number even or odd? Choose one box in each row.',
          columns: ['Even', 'Odd'],
          rows: [{ t: '7', answer: 1 }, { t: '12', answer: 0 }, { t: '15', answer: 1 }, { t: '20', answer: 0 }],
          hint: 'Even numbers can be split into two equal groups. Look at the ones digit: 0, 2, 4, 6, or 8 means even.',
          explain: '12 and 20 end in 2 and 0, so they’re even. 7 and 15 end in 7 and 5, so they’re odd.',
        },
        {
          id: 'm2-oa-07', type: 'mc', domain: 'OA', skill: 'facts', level: 2,
          prompt: stars + 'Which number sentence shows how many stars there are?',
          options: [
            { t: '3 + 4 = 7', why: 'That adds the number of rows to the number in one row.' },
            { t: '3 + 3 + 3 = 9', why: 'There are 3 rows, but each row has 4 stars.' },
            { t: '4 + 4 + 4 = 12', ok: true },
            { t: '4 + 4 = 8', why: 'That’s only 2 rows. Count the rows again.' },
          ],
          hint: 'How many rows? How many stars in each row?',
          explain: '3 rows with 4 stars in each: 4 + 4 + 4 = 12.',
        },
        {
          id: 'm2-oa-08', type: 'mc', domain: 'OA', skill: 'word-problems', level: 3,
          prompt: 'Some children were on a bus. At the next stop, 14 more children got on. Now there are 31 children on the bus. How many children were on the bus at first?',
          options: [
            { t: '14', why: '14 is how many got on at the stop.' },
            { t: '17', ok: true },
            { t: '23', why: 'In the ones place, did 4 − 1 instead of 11 − 4. Regroup first.' },
            { t: '45', why: 'Added. The 31 already includes the 14 who got on.' },
          ],
          hint: 'What number plus 14 makes 31?',
          explain: '17 + 14 = 31, so 17 children were on the bus at first. (31 − 14 = 17.)',
        },
        {
          id: 'm2-oa-09', type: 'short', domain: 'OA', skill: 'facts', level: 1, format: 'number', answer: ['7'],
          prompt: '<span class="lt">16 − 9 = ?</span>',
          hint: 'Think addition: 9 + ? = 16.',
          explain: '9 + 7 = 16, so 16 − 9 = 7.',
        },
        {
          id: 'm2-oa-10', type: 'ms', domain: 'OA', skill: 'facts', level: 2, pick: 2,
          prompt: 'Which <b>two</b> are equal to 14? Choose two answers.',
          options: [{ t: '9 + 5', ok: true }, { t: '8 + 5' }, { t: '7 + 7', ok: true }, { t: '6 + 9' }],
          hint: 'Check each one by itself.',
          explain: '9 + 5 = 14 and 7 + 7 = 14. 8 + 5 = 13 and 6 + 9 = 15.',
        },
        {
          id: 'm2-oa-11', type: 'dropdown', domain: 'OA', skill: 'even-odd', level: 3,
          prompt: 'Choose the number that makes the number sentence true.',
          text: '{0} + 26 = 50',
          menus: [{ options: ['24', '26', '34', '76'], answer: 0 }],
          hint: 'Count up from 26 to 50.',
          explain: '26 + 4 = 30 and 30 + 20 = 50. 4 + 20 = 24, so 24 + 26 = 50.',
        },

        // ---------- Number & Operations in Base Ten ----------
        {
          id: 'm2-nbt-01', type: 'mc', domain: 'NBT', skill: 'place-value', level: 1,
          prompt: 'What number has <b>3 hundreds</b>, <b>4 tens</b>, and <b>6 ones</b>?',
          options: [
            { t: '13', why: 'That’s 3 + 4 + 6. Each place has a different value.' },
            { t: '346', ok: true },
            { t: '364', why: 'The tens and ones are switched.' },
            { t: '643', why: 'Hundreds come first.' },
          ],
          explain: '3 hundreds = 300, 4 tens = 40, 6 ones = 6. 300 + 40 + 6 = 346.',
        },
        {
          id: 'm2-nbt-02', type: 'mc', domain: 'NBT', skill: 'place-value', level: 1,
          prompt: blocks(2, 3, 5) + '<br>What number do the blocks show?',
          say: 'What number do the blocks show? Each big square is 100. Each long rod is 10. Each small cube is 1.',
          options: [
            { t: '10', why: 'Don’t just count the pieces. Each flat is 100 and each rod is 10.' },
            { t: '235', ok: true },
            { t: '253', why: 'There are 3 rods (tens) and 5 small cubes (ones).' },
            { t: '532', why: 'Hundreds come first.' },
          ],
          hint: 'Count the flats by 100s, the rods by 10s, then the cubes by 1s.',
          explain: '100, 200, then 210, 220, 230, then 231, 232, 233, 234, 235.',
        },
        {
          id: 'm2-nbt-03', type: 'mc', domain: 'NBT', skill: 'place-value', level: 2,
          prompt: 'Which number is the same as <b>500 + 7</b>?',
          options: [
            { t: '57', why: '500 is 5 hundreds, not 5 tens.' },
            { t: '507', ok: true },
            { t: '570', why: 'The 7 is 7 ones, not 7 tens.' },
            { t: '5007', why: 'Write 5 hundreds, 0 tens, 7 ones: three digits.' },
          ],
          explain: '5 hundreds, 0 tens, 7 ones: 507.',
        },
        {
          id: 'm2-nbt-04', type: 'dropdown', domain: 'NBT', skill: 'place-value', level: 2,
          prompt: 'Choose &lt;, &gt;, or = to compare each pair.',
          text: '382 {0} 328 &nbsp; and &nbsp; 609 {1} 690',
          menus: [{ options: ['<', '>', '='], answer: 1 }, { options: ['<', '>', '='], answer: 0 }],
          hint: 'Compare hundreds first. If they match, compare tens.',
          explain: '382 and 328 both have 3 hundreds; 8 tens > 2 tens, so 382 > 328. 609 has 0 tens and 690 has 9 tens, so 609 < 690.',
        },
        {
          id: 'm2-nbt-05', type: 'short', domain: 'NBT', skill: 'mental', level: 1, format: 'number', answer: ['500'],
          prompt: 'Count by 10s. What number comes next?<br><span class="lt">470, 480, 490, ___</span>',
          explain: '490 + 10 = 500. Ten tens make a new hundred.',
        },
        {
          id: 'm2-nbt-06', type: 'mc', domain: 'NBT', skill: 'mental', level: 2,
          prompt: 'Count by 100s. What number comes next?<br><span class="lt">250, 350, 450, ___</span>',
          options: [
            { t: '451', why: 'That counts by 1s.' },
            { t: '460', why: 'That counts by 10s.' },
            { t: '500', why: 'Only the hundreds digit changes: 450, 550.' },
            { t: '550', ok: true },
          ],
          explain: 'Each number is 100 more: 450 + 100 = 550.',
        },
        {
          id: 'm2-nbt-07', type: 'mc', domain: 'NBT', skill: 'mental', level: 1,
          prompt: 'What number is <b>10 more</b> than 486?',
          options: [
            { t: '476', why: 'That’s 10 less.' },
            { t: '487', why: 'That’s 1 more.' },
            { t: '496', ok: true },
            { t: '586', why: 'That’s 100 more.' },
          ],
          explain: '10 more changes the tens digit: 8 tens → 9 tens. 496.',
        },
        {
          id: 'm2-nbt-08', type: 'short', domain: 'NBT', skill: 'mental', level: 2, format: 'number', answer: ['642'],
          prompt: 'What number is <b>100 less</b> than 742?',
          hint: '100 less changes only the hundreds digit.',
          explain: '7 hundreds − 1 hundred = 6 hundreds. 742 → 642.',
        },
        {
          id: 'm2-nbt-09', type: 'mc', domain: 'NBT', skill: 'add-sub', level: 2,
          prompt: '<span class="lt">47 + 35 = ?</span>',
          options: [
            { t: '12', why: 'That adds only the ones.' },
            { t: '72', why: '7 + 5 = 12 ones. That’s 1 ten and 2 ones, so add the extra ten.' },
            { t: '82', ok: true },
            { t: '712', why: 'Wrote 7 tens and 12 ones side by side. Trade 10 ones for 1 ten.' },
          ],
          hint: '7 ones + 5 ones = 12 ones. That’s 1 ten and 2 ones.',
          explain: '40 + 30 = 70, 7 + 5 = 12, 70 + 12 = 82.',
        },
        {
          id: 'm2-nbt-10', type: 'short', domain: 'NBT', skill: 'add-sub', level: 2, format: 'number', answer: ['36'],
          prompt: '<span class="lt">63 − 27 = ?</span>',
          hint: 'Regroup a ten: 13 − 7 in the ones place.',
          explain: '63 − 27: regroup to 5 tens and 13 ones. 13 − 7 = 6, 5 − 2 = 3. 36.',
        },
        {
          id: 'm2-nbt-11', type: 'mc', domain: 'NBT', skill: 'add-sub', level: 3,
          prompt: '<span class="lt">403 − 158 = ?</span>',
          options: [
            { t: '245', ok: true },
            { t: '345', why: 'Regrouped, but forgot that the hundreds place went down from 4 to 3.' },
            { t: '355', why: 'In each place, subtracted the smaller digit from the bigger one. Regroup instead.' },
            { t: '561', why: 'That’s 403 + 158.' },
          ],
          hint: 'There are 0 tens, so trade a hundred for 10 tens first. Then trade a ten for 10 ones.',
          explain: '403 = 3 hundreds, 9 tens, 13 ones. 13 − 8 = 5, 9 − 5 = 4, 3 − 1 = 2. 245.',
        },
        {
          id: 'm2-nbt-12', type: 'mc', domain: 'NBT', skill: 'place-value', level: 2,
          prompt: 'Which number is <b>four hundred nine</b>?',
          options: [
            { t: '49', why: 'That’s forty-nine. It needs a hundreds place.' },
            { t: '409', ok: true },
            { t: '490', why: 'That’s four hundred ninety.' },
            { t: '4009', why: 'That’s four thousand nine. Four hundred nine has three digits.' },
          ],
          explain: '4 hundreds, 0 tens, 9 ones: 409.',
        },
        {
          id: 'm2-nbt-13', type: 'ms', domain: 'NBT', skill: 'place-value', level: 3, pick: 2,
          prompt: 'Which <b>two</b> show the number 352? Choose two answers.',
          options: [{ t: '3 hundreds, 5 tens, 2 ones', ok: true }, { t: '300 + 50 + 20' }, { t: '35 tens, 2 ones', ok: true }, { t: '3 + 5 + 2' }],
          hint: '35 tens is the same as 350.',
          explain: '3 hundreds, 5 tens, 2 ones = 352. 35 tens = 350, plus 2 = 352. 300 + 50 + 20 = 370, and 3 + 5 + 2 = 10.',
        },
        {
          id: 'm2-nbt-14', type: 'numberline', domain: 'NBT', skill: 'place-value', level: 2,
          prompt: 'Click on the number line to show <b>370</b>.',
          min: 300, max: 400, ticks: 10, answer: 370,
          labels: [[300, '300'], [350, '350'], [400, '400']],
          hint: 'Each jump is 10. Count from 300: 310, 320, …',
          explain: '370 is 7 jumps of 10 after 300.',
        },
        {
          id: 'm2-nbt-15', type: 'mc', domain: 'NBT', skill: 'place-value', level: 3,
          prompt: 'Lee says that <b>7 tens and 15 ones</b> is the same as 85. Is Lee correct?',
          options: [
            { t: 'Yes, because 15 ones is 1 ten and 5 ones, so there are 8 tens and 5 ones.', ok: true },
            { t: 'Yes, because 7 + 15 = 85.', why: '7 + 15 = 22. The answer is right, but the reason is wrong.' },
            { t: 'No, because the number is 715.', why: 'You can’t write 7 and 15 side by side. 15 ones has a ten inside it.' },
            { t: 'No, because 7 tens and 15 ones is 75.', why: '15 ones is more than 5 ones. It’s 1 ten and 5 ones.' },
          ],
          hint: 'Trade 10 of the ones for a ten.',
          explain: '15 ones = 1 ten + 5 ones. 7 tens + 1 ten = 8 tens. 8 tens and 5 ones = 85.',
        },
        {
          id: 'm2-nbt-16', type: 'drag', domain: 'NBT', skill: 'place-value', level: 2, cap: 1, layout: 'row',
          prompt: 'Put the numbers in order from <b>least</b> to <b>greatest</b>.',
          zones: ['least', 'next', 'next', 'greatest'],
          tokens: [{ t: '95', zone: 0 }, { t: '509', zone: 1 }, { t: '590', zone: 2 }, { t: '905', zone: 3 }],
          hint: 'A two-digit number is less than any three-digit number. Then compare hundreds, then tens.',
          explain: '95 has no hundreds. 509 and 590 both have 5 hundreds, and 0 tens < 9 tens. 905 has 9 hundreds.',
        },
        {
          id: 'm2-nbt-17', type: 'mc', domain: 'NBT', skill: 'mental', level: 1,
          prompt: '<span class="lt">30 + 50 = ?</span>',
          options: [
            { t: '8', why: '3 tens + 5 tens = 8 TENS, which is 80.' },
            { t: '70', why: 'Count by tens from 30: 40, 50, 60, 70, 80.' },
            { t: '80', ok: true },
            { t: '350', why: 'That just puts the digits side by side.' },
          ],
          explain: '3 tens + 5 tens = 8 tens = 80.',
        },
        {
          id: 'm2-nbt-18', type: 'mc', domain: 'NBT', skill: 'mental', level: 2,
          prompt: '<span class="lt">600 − 200 = ?</span>',
          options: [
            { t: '4', why: '6 hundreds − 2 hundreds = 4 HUNDREDS.' },
            { t: '40', why: '4 hundreds is 400, not 40.' },
            { t: '400', ok: true },
            { t: '800', why: 'That’s 600 + 200.' },
          ],
          explain: '6 hundreds − 2 hundreds = 4 hundreds = 400.',
        },
        {
          id: 'm2-nbt-19', type: 'short', domain: 'NBT', skill: 'add-sub', level: 3, format: 'number', answer: ['413'],
          prompt: '<span class="lt">268 + 145 = ?</span>',
          hint: 'Add each place. Regroup when you get 10 or more.',
          explain: '8 + 5 = 13 (write 3, carry 1 ten). 6 + 4 + 1 = 11 tens (write 1, carry 1 hundred). 2 + 1 + 1 = 4 hundreds. 413.',
        },

        // ---------- Measurement & Data ----------
        {
          id: 'm2-md-01', type: 'mc', domain: 'MD', skill: 'measure', level: 1,
          prompt: ruler(0, 4) + '<br>How long is the crayon?',
          say: 'Look at the crayon and the ruler. How long is the crayon?',
          options: [
            { t: '3 inches', why: 'Count the spaces between numbers, from 0 to the tip.' },
            { t: '4 inches', ok: true },
            { t: '5 inches', why: 'Count the inches (spaces), not the tick marks.' },
            { t: '8 inches', why: '8 is the end of the ruler, not the crayon.' },
          ],
          explain: 'The crayon starts at 0 and ends at 4, so it’s 4 inches long.',
        },
        {
          id: 'm2-md-02', type: 'mc', domain: 'MD', skill: 'measure', level: 2,
          prompt: ruler(2, 5) + '<br>How long is the crayon?',
          say: 'Look at the crayon and the ruler. The crayon does not start at zero. How long is the crayon?',
          options: [
            { t: '5 inches', ok: true },
            { t: '6 inches', why: 'Count the spaces from 2 to 7, not the numbers.' },
            { t: '7 inches', why: 'The crayon starts at 2, not at 0.' },
            { t: '9 inches', why: 'That adds 2 + 7. Find the distance from 2 to 7.' },
          ],
          hint: 'It starts at 2 and ends at 7. How many inches is that?',
          explain: 'From 2 to 7 is 5 inches (7 − 2 = 5).',
        },
        {
          id: 'm2-md-03', type: 'mc', domain: 'MD', skill: 'measure', level: 2,
          prompt: 'Which is the best estimate for the height of a classroom door?',
          options: [
            { t: '2 centimeters', why: '2 centimeters is about the width of your fingernail.' },
            { t: '2 meters', ok: true },
            { t: '20 meters', why: '20 meters is taller than a house.' },
            { t: '200 meters', why: 'That’s taller than a skyscraper.' },
          ],
          hint: 'A meter is about as long as a big step.',
          explain: 'A door is a little taller than a grown-up, about 2 meters.',
        },
        {
          id: 'm2-md-04', type: 'mc', domain: 'MD', skill: 'measure', level: 1,
          prompt: 'A new pencil is about 18 ____ long.',
          options: [
            { t: 'centimeters', ok: true },
            { t: 'meters', why: '18 meters is longer than a school bus.' },
            { t: 'feet', why: '18 feet is longer than a car.' },
            { t: 'yards', why: 'A yard is about as long as a baseball bat.' },
          ],
          explain: 'A pencil is about as long as 18 small centimeter cubes in a row.',
        },
        {
          id: 'm2-md-05', type: 'mc', domain: 'MD', skill: 'money', level: 1,
          prompt: 'Ty has 2 quarters, 1 dime, and 3 pennies. How much money does Ty have?',
          options: [
            { t: '6¢', why: 'That counts the coins. Each coin has a value.' },
            { t: '38¢', why: 'That counts only one quarter.' },
            { t: '53¢', why: 'Don’t forget the dime.' },
            { t: '63¢', ok: true },
          ],
          hint: 'Start with the biggest coins: 25, 50, then 60, then 61, 62, 63.',
          explain: '25 + 25 = 50. 50 + 10 = 60. 60 + 3 = 63¢.',
        },
        {
          id: 'm2-md-06', type: 'mc', domain: 'MD', skill: 'money', level: 2,
          prompt: 'Jada has 3 dimes and 4 nickels. How much money does she have?',
          options: [
            { t: '7¢', why: 'That counts the coins, not their value.' },
            { t: '34¢', why: 'A nickel is worth 5¢, not 1¢.' },
            { t: '50¢', ok: true },
            { t: '70¢', why: 'A nickel is worth 5¢, not 10¢.' },
          ],
          hint: 'Count the dimes by 10s, then the nickels by 5s.',
          explain: '10, 20, 30 … then 35, 40, 45, 50. Jada has 50¢.',
        },
        {
          id: 'm2-md-07', type: 'mc', domain: 'MD', skill: 'money', level: 3,
          prompt: 'Ben has 2 quarters and 3 dimes. How much <b>more</b> money does he need to have exactly $1.00 (100¢)?',
          options: [
            { t: '20¢', ok: true },
            { t: '30¢', why: 'Check the total first: 25 + 25 + 10 + 10 + 10 = 80¢.' },
            { t: '80¢', why: 'That’s how much he has, not how much more he needs.' },
            { t: '$1.80', why: 'That adds 80¢ to $1. He needs the difference.' },
          ],
          hint: 'Find how much Ben has. Then count up to 100¢.',
          explain: 'Ben has 80¢. 80¢ + 20¢ = 100¢, so he needs 20¢ more.',
        },
        {
          id: 'm2-md-08', type: 'mc', domain: 'MD', skill: 'time', level: 2,
          prompt: clock(8, 20) + '<br>What time does the clock show?',
          say: 'What time does the clock show?',
          options: [
            { t: '4:40', why: 'The hands are switched. The short hand shows the hour.' },
            { t: '8:04', why: 'The minute hand on the 4 means 20 minutes. Count by 5s.' },
            { t: '8:20', ok: true },
            { t: '9:20', why: 'The short hand hasn’t reached the 9 yet.' },
          ],
          hint: 'Short hand: the hour. Long hand: count by 5s from the 12.',
          explain: 'The short hand is just past 8. The long hand is on the 4: 5, 10, 15, 20 minutes. 8:20.',
        },
        {
          id: 'm2-md-09', type: 'clock', domain: 'MD', skill: 'time', level: 1,
          prompt: 'Set the clock to show <b>4:15</b>.',
          answer: { h: 4, m: 15 },
          hint: '15 minutes: the long hand points to the 3.',
          explain: 'The long hand is on the 3 (15 minutes). The short hand is a little past the 4.',
        },
        {
          id: 'm2-md-10', type: 'clock', domain: 'MD', skill: 'time', level: 3,
          prompt: 'Set the clock to show <b>10:35</b>.',
          answer: { h: 10, m: 35 },
          hint: 'Count by 5s to 35: the long hand points to the 7.',
          explain: 'The long hand is on the 7 (35 minutes). The short hand is past halfway between 10 and 11.',
        },
        {
          id: 'm2-md-11', type: 'bargraph', domain: 'MD', skill: 'data', level: 2,
          prompt: 'Make a bar graph of the books Kai read: <b>Monday 4, Tuesday 7, Wednesday 3, Thursday 6</b>.',
          title: 'Books Kai Read', yLabel: 'Books',
          categories: ['Mon', 'Tue', 'Wed', 'Thu'],
          max: 8, step: 1, answer: [4, 7, 3, 6],
          hint: 'Click in each bar’s column at the right height.',
          explain: 'Each bar goes up to its number on the scale.',
        },
        {
          id: 'm2-md-12', type: 'mc', domain: 'MD', skill: 'data', level: 2,
          prompt: 'The table shows the pets that students in Room 9 have.' + pets + 'How many <b>more</b> students have dogs than fish?',
          options: [
            { t: '3', why: '3 students have fish.' },
            { t: '5', ok: true },
            { t: '8', why: '8 students have dogs.' },
            { t: '11', why: 'That’s 8 + 3. “How many more” means find the difference.' },
          ],
          explain: '8 − 3 = 5 more students have dogs.',
        },
        {
          id: 'm2-md-13', type: 'short', domain: 'MD', skill: 'data', level: 3, format: 'number', answer: ['22'], unit: 'students',
          prompt: 'The table shows the pets that students in Room 9 have.' + pets + 'How many students are in the table in all?',
          hint: 'Add all four rows. Look for numbers that make 10.',
          explain: '8 + 5 + 3 + 6: 8 + 5 = 13, 13 + 3 = 16, 16 + 6 = 22.',
        },
        {
          id: 'm2-md-14', type: 'lineplot', domain: 'MD', skill: 'data', level: 2,
          prompt: 'Lily measured some shells, in inches: <b>3, 4, 4, 5, 3, 4, 6</b>. Make a line plot of the data.',
          values: ['3', '4', '5', '6'],
          answer: [2, 3, 1, 1], max: 4,
          hint: 'Cross off each number as you plot it. Make one X for each shell.',
          explain: 'Two shells are 3 inches, three are 4 inches, one is 5 inches, and one is 6 inches.',
        },
        {
          id: 'm2-md-15', type: 'mc', domain: 'MD', skill: 'measure', level: 3,
          prompt: 'A rope is 60 inches long. Kim cuts off 24 inches. How long is the rope now?',
          options: [
            { t: '24 inches', why: 'That’s the piece Kim cut off.' },
            { t: '36 inches', ok: true },
            { t: '44 inches', why: 'In the ones place, did 4 − 0 instead of 10 − 4. Regroup first.' },
            { t: '84 inches', why: 'Cutting off a piece makes it shorter. Subtract.' },
          ],
          hint: '60 − 24. Count up from 24 to 60.',
          explain: '24 + 6 = 30, 30 + 30 = 60. 6 + 30 = 36 inches.',
        },
        {
          id: 'm2-md-16', type: 'mc', domain: 'MD', skill: 'measure', level: 1,
          prompt: 'Which tool would you use to measure how long your shoe is?',
          options: [
            { t: 'a clock', why: 'A clock measures time.' },
            { t: 'a ruler', ok: true },
            { t: 'a scale', why: 'A scale measures how heavy something is.' },
            { t: 'a measuring cup', why: 'A measuring cup measures how much liquid.' },
          ],
          explain: 'A ruler measures length.',
        },

        // ---------- Geometry ----------
        {
          id: 'm2-g-01', type: 'mc', domain: 'G', skill: 'shapes', level: 1,
          prompt: 'Which shape has <b>5</b> sides?',
          options: [
            { t: shape('square'), why: 'A square has 4 sides.' },
            { t: shape('hexagon'), why: 'A hexagon has 6 sides.' },
            { t: shape('pentagon'), ok: true },
            { t: shape('triangle'), why: 'A triangle has 3 sides.' },
          ],
          explain: 'A pentagon has 5 sides and 5 angles.',
        },
        {
          id: 'm2-g-02', type: 'mc', domain: 'G', skill: 'shapes', level: 2,
          prompt: 'A <b>quadrilateral</b> is a shape with 4 sides and 4 angles. Which shape is a quadrilateral?',
          options: [
            { t: shape('triangle'), why: 'A triangle has 3 sides.' },
            { t: shape('circle'), why: 'A circle has no straight sides.' },
            { t: shape('trapezoid'), ok: true },
            { t: shape('hexagon'), why: 'A hexagon has 6 sides.' },
          ],
          explain: 'The trapezoid has 4 sides and 4 angles, so it’s a quadrilateral.',
        },
        {
          id: 'm2-g-03', type: 'mc', domain: 'G', skill: 'shapes', level: 2,
          prompt: gridRect(3, 4) + '<br>The rectangle is split into rows and columns of same-size squares. How many squares are there?',
          options: [
            { t: '4', why: 'That’s only one row.' },
            { t: '7', why: 'That adds 3 rows + 4 columns. Count the squares.' },
            { t: '10', why: 'Count again, row by row: 4, 8, 12.' },
            { t: '12', ok: true },
          ],
          hint: 'Count each row: 4 + 4 + 4.',
          explain: '3 rows of 4 squares: 4 + 4 + 4 = 12.',
        },
        {
          id: 'm2-g-04', type: 'mc', domain: 'G', skill: 'shapes', level: 2,
          prompt: 'Which shape is split into <b>thirds</b>?',
          options: [
            { t: cut.unequal3, why: 'It has 3 parts, but they aren’t the same size.' },
            { t: cut.thirds, ok: true },
            { t: cut.fourths, why: 'That’s 4 equal parts: fourths.' },
            { t: cut.halves, why: 'That’s 2 equal parts: halves.' },
          ],
          hint: 'Thirds are 3 equal parts.',
          explain: 'The rectangle is split into 3 equal parts. Each part is one third.',
        },
        {
          id: 'm2-g-05', type: 'mc', domain: 'G', skill: 'shapes', level: 3,
          prompt: 'Two pizzas are the same size. One is cut into halves. The other is cut into fourths. Which is true?',
          options: [
            { t: 'Each half is bigger than each fourth.', ok: true },
            { t: 'Each fourth is bigger than each half.', why: 'More pieces from the same pizza means each piece is smaller.' },
            { t: 'A half and a fourth are the same size.', why: 'Picture it: 2 big pieces or 4 smaller pieces.' },
            { t: 'The pizza cut into fourths has more pizza.', why: 'Both pizzas are the same size. Cutting doesn’t add pizza.' },
          ],
          hint: 'Sharing one pizza with 2 people or with 4 people: who gets a bigger piece?',
          explain: 'Cutting the same pizza into more pieces makes each piece smaller. A half is bigger than a fourth.',
        },
        {
          id: 'm2-g-06', type: 'ms', domain: 'G', skill: 'shapes', level: 3, pick: 2,
          prompt: 'Think about a cube, like a number cube. Which <b>two</b> are true? Choose two answers.',
          options: [{ t: 'It has 6 faces.', ok: true }, { t: 'It has 4 faces.' }, { t: 'It has 8 vertices (corners).', ok: true }, { t: 'It is flat.' }],
          hint: 'Picture a number cube: count the sides with dots, then the corners.',
          explain: 'A cube has 6 square faces and 8 vertices. It is a solid shape, not flat.',
        },
        {
          id: 'm2-g-07', type: 'mc', domain: 'G', skill: 'shapes', level: 1,
          prompt: 'A shape has 3 sides and 3 angles. What is the shape?',
          options: [
            { t: 'triangle', ok: true },
            { t: 'square', why: 'A square has 4 sides.' },
            { t: 'pentagon', why: 'A pentagon has 5 sides.' },
            { t: 'hexagon', why: 'A hexagon has 6 sides.' },
          ],
          explain: '“Tri” means three. A triangle has 3 sides and 3 angles.',
        },
      ],
    },

    ela: {
      domains: {
        RL: 'Reading: Literature',
        RI: 'Reading: Informational Text',
        VO: 'Vocabulary',
        WS: 'Phonics & Word Study',
      },
      // Reading Comprehension: 3 stories and 3 informational texts, each under 200 words, no pictures, 4 questions each.
      passages: [
        {
          id: 'kite', title: 'Nora’s Kite', genre: 'Story',
          paragraphs: [
            'Nora and Grandpa spent all Saturday morning building a kite. They used two thin sticks, a sheet of red paper, and a long piece of string. Nora painted a yellow sun in the middle.',
            'After lunch, they carried the kite to the top of the hill. The wind was strong. Grandpa held the string, and Nora ran as fast as she could. The kite rose up, up, up. Then a gust of wind spun it around, and it crashed into a bush.',
            'One of the sticks had snapped in half. Nora’s eyes filled with tears. “It’s ruined,” she said.',
            'Grandpa looked at the broken stick. “Not ruined,” he said. “Just in need of a little help.” He wrapped tape around the stick until it was strong again.',
            'This time, Nora let out the string slowly. The kite climbed above the trees and stayed there, dancing in the sky. Nora grinned. “We did it!” she shouted.',
          ],
        },
        {
          id: 'pumpkin', title: 'Fox and the Giant Pumpkin', genre: 'Fable',
          paragraphs: [
            'Fox found the biggest pumpkin in the whole field. “I will roll it home and keep it all for myself,” he said.',
            'He pushed with his front paws. The pumpkin did not budge. He pushed with his back. It did not move an inch. He pushed until his legs were shaking.',
            'Rabbit hopped by. “Would you like some help?” she asked.',
            '“No,” said Fox. “If you help, I will have to share.”',
            'Fox pushed all afternoon. The sun began to set, and the air turned cold. At last Fox sat down with a sigh. “Rabbit,” he called, “I could use some help after all.”',
            'Rabbit came back with Mole and Turtle. Together they rolled the pumpkin all the way to Fox’s den. That night, the four friends shared warm pumpkin soup. Fox decided it tasted better than any soup he had ever eaten alone.',
          ],
        },
        {
          id: 'tooth', title: 'My Wiggly Tooth', genre: 'Story',
          paragraphs: [
            'My front tooth had been wiggly for a whole week. I wiggled it with my tongue at breakfast. I wiggled it with my finger during math. It still would not come out.',
            'At lunch, Dad had packed a big green apple. I took one crunchy bite, and then I felt something hard in my mouth. It was my tooth!',
            'I held it up for my friends to see. Everyone cheered. My teacher gave me a little envelope to keep it safe.',
            'When I got home, I showed Mom the gap in my smile. Then I tucked the envelope under my pillow and went to sleep with a big grin.',
          ],
        },
        {
          id: 'bees', title: 'How Honeybees Make Honey', genre: 'Informational',
          paragraphs: [
            'Honeybees are busy insects. They live together in a home called a hive. One hive can hold thousands of bees!',
            'Worker bees fly from flower to flower. They sip a sweet juice called nectar. A bee stores the nectar in a special part of its body, like a little backpack inside.',
            'Back at the hive, the bees pass the nectar to other bees. Then they put it into tiny wax rooms called cells. The bees fan their wings over the cells. The moving air dries the nectar until it becomes thick and sticky. Now it is honey!',
            'Bees eat the honey in winter, when there are no flowers. A strong hive makes more honey than it needs, so beekeepers can share some of it with people.',
          ],
        },
        {
          id: 'penguins', title: 'Penguin Dads', genre: 'Informational',
          paragraphs: [
            'Emperor penguins live in Antarctica, one of the coldest places on Earth. Winter winds there can blow faster than a car on a highway.',
            'In winter, a mother penguin lays one egg. Then she walks to the sea to find food. The father penguin stays behind to take care of the egg.',
            'The father holds the egg on top of his feet. A warm fold of skin covers it like a blanket. He does not eat for about two months!',
            'To stay warm, the fathers huddle. Hundreds of penguins stand close together in a big group. They take turns standing in the middle, where it is warmest.',
            'When the chick hatches, the mother comes back with food. The family is together again.',
          ],
        },
        {
          id: 'seed', title: 'How to Plant a Bean Seed', genre: 'How-to',
          paragraphs: [
            'You can grow your own bean plant! Here is what you need: a paper cup, some soil, a bean seed, and water.',
            'First, poke a small hole in the bottom of the cup. This lets extra water drain out so the roots do not get too wet.',
            'Next, fill the cup with soil almost to the top. Push the bean seed into the soil, about as deep as your fingertip.',
            'Then, water the soil until it is damp but not muddy. Set the cup in a sunny window.',
            'Finally, check your cup every day. Add a little water when the soil feels dry. In about a week, a tiny green sprout will poke out of the soil!',
          ],
        },
      ],
      items: [
        // ---------- Nora’s Kite ----------
        {
          id: 'e2-kite-1', passage: 'kite', type: 'mc', domain: 'RL', skill: 'key-details', level: 1,
          prompt: 'What did Nora paint on the kite?',
          options: [
            { t: 'a red heart', why: 'The paper was red, but she painted something yellow.' },
            { t: 'a yellow sun', ok: true },
            { t: 'a rainbow', why: 'Look back at paragraph 1.' },
            { t: 'a bird', why: 'Look back at paragraph 1.' },
          ],
          explain: 'Paragraph 1: “Nora painted a yellow sun in the middle.”',
        },
        {
          id: 'e2-kite-2', passage: 'kite', type: 'mc', domain: 'RL', skill: 'key-details', level: 2,
          prompt: 'Why did the kite crash the first time?',
          options: [
            { t: 'The string broke.', why: 'The story doesn’t say the string broke.' },
            { t: 'Grandpa let go of the string.', why: 'Grandpa held the string the whole time.' },
            { t: 'A gust of wind spun it around.', ok: true },
            { t: 'It started to rain.', why: 'The story doesn’t mention rain.' },
          ],
          explain: 'Paragraph 2: “Then a gust of wind spun it around, and it crashed into a bush.”',
        },
        {
          id: 'e2-kite-3', passage: 'kite', type: 'mc', domain: 'RL', skill: 'word-meaning', level: 2,
          prompt: 'Read this sentence from paragraph 3.<br><i>“It’s <b>ruined</b>,” she said.</i><br>What does <b>ruined</b> mean?',
          options: [
            { t: 'brand new', why: 'The kite had just crashed and a stick snapped.' },
            { t: 'broken so it can’t be used', ok: true },
            { t: 'very colorful', why: 'Nora is crying, so she thinks something bad happened.' },
            { t: 'too heavy to carry', why: 'Nothing in the story says the kite was heavy.' },
          ],
          hint: 'What just happened to the kite? How does Nora feel?',
          explain: 'A stick snapped and Nora cried. She thought the kite was broken for good: ruined.',
        },
        {
          id: 'e2-kite-4', passage: 'kite', type: 'multipart', domain: 'RL', skill: 'main-idea', level: 3,
          prompt: 'This question has two parts. First, answer part A. Then, answer part B.',
          parts: [
            {
              type: 'mc', prompt: 'Part A: What lesson does Nora learn in the story?',
              options: [
                { t: 'Kites are only fun on windy days.', why: 'The wind made the kite crash. That isn’t the lesson.' },
                { t: 'When something breaks, you can fix it and try again.', ok: true },
                { t: 'It is best to fly a kite alone.', why: 'Nora and Grandpa work together.' },
                { t: 'Painting is more fun than flying kites.', why: 'The story is mostly about fixing and flying the kite.' },
              ],
            },
            {
              type: 'mc', prompt: 'Part B: Which sentence from the story <b>best</b> supports the answer to part A?',
              options: [
                { t: 'Nora painted a yellow sun in the middle.', why: 'That’s a detail about the kite, not the lesson.' },
                { t: 'The wind was strong.', why: 'That doesn’t show fixing or trying again.' },
                { t: '“Not ruined,” he said. “Just in need of a little help.”', ok: true },
                { t: 'They carried the kite to the top of the hill.', why: 'That’s just where they went.' },
              ],
            },
          ],
          explain: 'Grandpa shows Nora that the kite isn’t ruined. They fix it and it flies.',
        },

        // ---------- Fox and the Giant Pumpkin ----------
        {
          id: 'e2-pump-1', passage: 'pumpkin', type: 'mc', domain: 'RL', skill: 'key-details', level: 1,
          prompt: 'At the beginning of the story, what does Fox want to do with the pumpkin?',
          options: [
            { t: 'keep it all for himself', ok: true },
            { t: 'share it with Rabbit', why: 'That happens at the end, not the beginning.' },
            { t: 'sell it at the market', why: 'Look back at paragraph 1.' },
            { t: 'plant it in his garden', why: 'Look back at paragraph 1.' },
          ],
          explain: 'Paragraph 1: “I will roll it home and keep it all for myself.”',
        },
        {
          id: 'e2-pump-2', passage: 'pumpkin', type: 'mc', domain: 'RL', skill: 'word-meaning', level: 2,
          prompt: 'In paragraph 2, the pumpkin <b>did not budge</b>. What does <b>did not budge</b> mean?',
          options: [
            { t: 'did not grow', why: 'Fox is pushing it. What would happen if it worked?' },
            { t: 'did not move', ok: true },
            { t: 'was too soft', why: 'The next sentence gives a clue: “It did not move an inch.”' },
            { t: 'rolled away fast', why: 'Fox pushed until his legs shook, so it didn’t roll.' },
          ],
          hint: 'Read the sentence right after it.',
          explain: 'The next sentence says “It did not move an inch,” so budge means move.',
        },
        {
          id: 'e2-pump-3', passage: 'pumpkin', type: 'mc', domain: 'RL', skill: 'character', level: 2,
          prompt: 'Why does Fox say no when Rabbit offers to help?',
          options: [
            { t: 'He thinks Rabbit is too small.', why: 'Fox gives a different reason in paragraph 4.' },
            { t: 'He is almost home.', why: 'He pushes all afternoon after that.' },
            { t: 'He does not want to share the pumpkin.', ok: true },
            { t: 'He does not like Rabbit.', why: 'Fox later asks Rabbit for help and shares soup with her.' },
          ],
          explain: 'Paragraph 4: “If you help, I will have to share.”',
        },
        {
          id: 'e2-pump-4', passage: 'pumpkin', type: 'mc', domain: 'RL', skill: 'main-idea', level: 3,
          prompt: 'What is the <b>lesson</b> of this fable?',
          options: [
            { t: 'Pumpkins are too heavy to move.', why: 'The friends DO move it together.' },
            { t: 'Always finish your work before dark.', why: 'The sunset is a detail, not the lesson.' },
            { t: 'Working together and sharing can make things better.', ok: true },
            { t: 'Foxes are good at rolling things.', why: 'Fox couldn’t roll it alone.' },
          ],
          hint: 'How does Fox change from the beginning to the end?',
          explain: 'Fox couldn’t move the pumpkin alone. With friends he could, and sharing the soup made it taste better.',
        },

        // ---------- My Wiggly Tooth ----------
        {
          id: 'e2-tooth-1', passage: 'tooth', type: 'mc', domain: 'RL', skill: 'key-details', level: 1,
          prompt: 'What made the tooth finally come out?',
          options: [
            { t: 'wiggling it with a finger', why: 'The child tried that during math, and it didn’t work.' },
            { t: 'biting into an apple', ok: true },
            { t: 'brushing teeth', why: 'The story doesn’t mention brushing.' },
            { t: 'falling down at recess', why: 'The story doesn’t mention recess.' },
          ],
          explain: 'Paragraph 2: “I took one crunchy bite, and then I felt something hard in my mouth.”',
        },
        {
          id: 'e2-tooth-2', passage: 'tooth', type: 'mc', domain: 'RL', skill: 'text-features', level: 2,
          prompt: 'Who is telling this story?',
          options: [
            { t: 'the child who lost the tooth', ok: true },
            { t: 'the teacher', why: 'The teacher is talked about, but isn’t the one saying “I.”' },
            { t: 'Dad', why: 'Dad packed lunch. He isn’t telling the story.' },
            { t: 'Mom', why: 'The narrator shows Mom the gap, so it isn’t Mom.' },
          ],
          hint: 'Look for the words “I” and “my.”',
          explain: 'The narrator says “my front tooth” and “I took one crunchy bite,” so the child is telling the story.',
        },
        {
          id: 'e2-tooth-3', passage: 'tooth', type: 'drag', domain: 'RL', skill: 'character', level: 2, cap: 1,
          prompt: 'Put the events from the story in order.',
          zones: ['First', 'Next', 'Last'],
          tokens: [
            { t: 'The tooth is wiggly for a week.', zone: 0 },
            { t: 'The tooth comes out at lunch.', zone: 1 },
            { t: 'The tooth goes under the pillow.', zone: 2 },
          ],
          explain: 'Wiggly all week → out at lunch → under the pillow at bedtime.',
        },
        {
          id: 'e2-tooth-4', passage: 'tooth', type: 'mc', domain: 'RL', skill: 'character', level: 3,
          prompt: 'How does the child feel at the end of the story?',
          options: [
            { t: 'happy', ok: true },
            { t: 'scared', why: 'Nothing scary happens at the end.' },
            { t: 'sad', why: 'Look at the last sentence: “a big grin.”' },
            { t: 'angry', why: 'Look at the last sentence for a clue.' },
          ],
          hint: 'Read the last sentence. What does a grin show?',
          explain: 'The child goes “to sleep with a big grin.” A grin is a big smile, so the child is happy.',
        },

        // ---------- How Honeybees Make Honey ----------
        {
          id: 'e2-bees-1', passage: 'bees', type: 'mc', domain: 'RI', skill: 'main-idea', level: 1,
          prompt: 'What is this article <b>mostly</b> about?',
          options: [
            { t: 'how to build a beehive', why: 'The article names the hive but doesn’t say how to build one.' },
            { t: 'how honeybees make honey', ok: true },
            { t: 'why flowers smell sweet', why: 'Flowers are part of it, but that isn’t the main topic.' },
            { t: 'how people cook with honey', why: 'People are mentioned only at the very end.' },
          ],
          hint: 'The title is a good clue.',
          explain: 'Every paragraph tells part of how bees turn nectar into honey.',
        },
        {
          id: 'e2-bees-2', passage: 'bees', type: 'mc', domain: 'RI', skill: 'word-meaning', level: 2,
          prompt: 'In paragraph 2, what is <b>nectar</b>?',
          options: [
            { t: 'a kind of bee', why: 'Bees sip nectar. It isn’t a bee.' },
            { t: 'a sweet juice in flowers', ok: true },
            { t: 'a room in the hive', why: 'The rooms are called cells.' },
            { t: 'thick, sticky honey', why: 'Nectar turns INTO honey later, after it dries.' },
          ],
          explain: 'Paragraph 2: “They sip a sweet juice called nectar.”',
        },
        {
          id: 'e2-bees-3', passage: 'bees', type: 'mc', domain: 'RI', skill: 'key-details', level: 2,
          prompt: 'Why do bees fan their wings over the cells?',
          options: [
            { t: 'to dry the nectar so it becomes honey', ok: true },
            { t: 'to keep the hive cool in summer', why: 'The article gives a different reason in paragraph 3.' },
            { t: 'to call other bees home', why: 'The article doesn’t say that.' },
            { t: 'to get ready to fly to flowers', why: 'They’re back at the hive, working on the nectar.' },
          ],
          explain: 'Paragraph 3: “The moving air dries the nectar until it becomes thick and sticky.”',
        },
        {
          id: 'e2-bees-4', passage: 'bees', type: 'mc', domain: 'RI', skill: 'key-details', level: 3,
          prompt: 'Why do bees need honey?',
          options: [
            { t: 'to build their hives', why: 'The cells are made of wax, not honey.' },
            { t: 'to give to beekeepers', why: 'Beekeepers take only the EXTRA honey. The bees make it for themselves.' },
            { t: 'to eat in winter when there are no flowers', ok: true },
            { t: 'to help flowers grow', why: 'The article doesn’t say that.' },
          ],
          explain: 'Paragraph 4: “Bees eat the honey in winter, when there are no flowers.”',
        },

        // ---------- Penguin Dads ----------
        {
          id: 'e2-peng-1', passage: 'penguins', type: 'mc', domain: 'RI', skill: 'key-details', level: 1,
          prompt: 'Where does the father penguin keep the egg?',
          options: [
            { t: 'in a nest of sticks', why: 'Look back at paragraph 3.' },
            { t: 'on top of his feet', ok: true },
            { t: 'in the sea', why: 'The mother goes to the sea. The egg stays with the father.' },
            { t: 'under the snow', why: 'Look back at paragraph 3.' },
          ],
          explain: 'Paragraph 3: “The father holds the egg on top of his feet.”',
        },
        {
          id: 'e2-peng-2', passage: 'penguins', type: 'mc', domain: 'RI', skill: 'word-meaning', level: 2,
          prompt: 'In paragraph 4, what does <b>huddle</b> mean?',
          options: [
            { t: 'stand close together in a group', ok: true },
            { t: 'swim very fast', why: 'The fathers are standing on the ice with their eggs.' },
            { t: 'lay eggs', why: 'The mothers lay the eggs.' },
            { t: 'sleep alone', why: 'The next sentence says they stand close together.' },
          ],
          hint: 'Read the sentence that comes after “huddle.”',
          explain: 'The next sentence explains it: “Hundreds of penguins stand close together in a big group.”',
        },
        {
          id: 'e2-peng-3', passage: 'penguins', type: 'mc', domain: 'RI', skill: 'text-features', level: 2,
          prompt: 'Why did the author write this article?',
          options: [
            { t: 'to tell a funny story about one penguin', why: 'It gives facts about all emperor penguins, not a story.' },
            { t: 'to tell how penguin fathers take care of their eggs', ok: true },
            { t: 'to get readers to visit Antarctica', why: 'The author doesn’t try to get you to go there.' },
            { t: 'to teach readers how to draw penguins', why: 'There are no drawing steps.' },
          ],
          hint: 'Look at the title and what most paragraphs are about.',
          explain: 'The article gives facts to explain how penguin dads protect the egg.',
        },
        {
          id: 'e2-peng-4', passage: 'penguins', type: 'ms', domain: 'RI', skill: 'key-details', level: 3, pick: 2,
          prompt: 'Which <b>two</b> details show that it is very cold where emperor penguins live? Choose two answers.',
          options: [
            { t: 'Antarctica is one of the coldest places on Earth.', ok: true },
            { t: 'A mother penguin lays one egg.' },
            { t: 'The fathers huddle together to stay warm.', ok: true },
            { t: 'The mother comes back with food.' },
          ],
          explain: 'The article says Antarctica is one of the coldest places, and the fathers must huddle to stay warm.',
        },

        // ---------- How to Plant a Bean Seed ----------
        {
          id: 'e2-seed-1', passage: 'seed', type: 'mc', domain: 'RI', skill: 'key-details', level: 1,
          prompt: 'What do you do right <b>after</b> you poke a hole in the cup?',
          options: [
            { t: 'Water the soil.', why: 'That’s the third step.' },
            { t: 'Fill the cup with soil.', ok: true },
            { t: 'Set the cup in a sunny window.', why: 'That comes later.' },
            { t: 'Check the cup every day.', why: 'That’s the last step.' },
          ],
          hint: 'Look for the word “Next.”',
          explain: 'First poke a hole. “Next, fill the cup with soil.”',
        },
        {
          id: 'e2-seed-2', passage: 'seed', type: 'mc', domain: 'RI', skill: 'key-details', level: 2,
          prompt: 'Why should you poke a hole in the bottom of the cup?',
          options: [
            { t: 'so the sprout can grow out the bottom', why: 'The sprout pokes out of the soil at the top.' },
            { t: 'so the cup is lighter', why: 'The article gives a different reason.' },
            { t: 'so extra water can drain out', ok: true },
            { t: 'so you can see the roots', why: 'The article doesn’t say that.' },
          ],
          explain: 'Paragraph 2: “This lets extra water drain out so the roots do not get too wet.”',
        },
        {
          id: 'e2-seed-3', passage: 'seed', type: 'drag', domain: 'RI', skill: 'text-features', level: 2, cap: 1,
          prompt: 'Put the steps in order.',
          zones: ['First', 'Next', 'Then', 'Finally'],
          tokens: [
            { t: 'Poke a hole in the cup.', zone: 0 },
            { t: 'Fill the cup with soil and plant the seed.', zone: 1 },
            { t: 'Water it and set it in a sunny window.', zone: 2 },
            { t: 'Check it every day.', zone: 3 },
          ],
          explain: 'The order words First, Next, Then, and Finally show the steps.',
        },
        {
          id: 'e2-seed-4', passage: 'seed', type: 'mc', domain: 'RI', skill: 'text-features', level: 3,
          prompt: 'How do the words <b>First</b>, <b>Next</b>, <b>Then</b>, and <b>Finally</b> help the reader?',
          options: [
            { t: 'They tell what a bean plant needs.', why: 'The list of supplies does that.' },
            { t: 'They tell the order of the steps.', ok: true },
            { t: 'They tell how tall the plant will grow.', why: 'Those words are about order, not size.' },
            { t: 'They tell where to buy seeds.', why: 'The article doesn’t say where to buy seeds.' },
          ],
          explain: 'Order words show which step to do first, next, and last.',
        },

        // ---------- Vocabulary (stand-alone, like aimswebPlus Vocabulary) ----------
        {
          id: 'e2-vo-01', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 1,
          prompt: vo('a <u>tiny</u> bug', 'tiny'),
          options: [{ t: 'small', ok: true }, { t: 'loud', why: 'Loud is about sound.' }, { t: 'happy', why: 'Happy is a feeling.' }, { t: 'fast', why: 'Fast is about speed.' }],
          explain: 'Tiny means very small.',
        },
        {
          id: 'e2-vo-02', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 1,
          prompt: vo('to <u>shout</u>', 'shout'),
          options: [{ t: 'sleep', why: 'Sleeping is quiet.' }, { t: 'yell', ok: true }, { t: 'eat', why: 'Shout is something you do with your voice.' }, { t: 'sit', why: 'Shout is something you do with your voice.' }],
          explain: 'To shout is to yell, or say something very loudly.',
        },
        {
          id: 'e2-vo-03', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 1,
          prompt: vo('a <u>huge</u> rock', 'huge'),
          options: [{ t: 'wet', why: 'Huge is about size.' }, { t: 'flat', why: 'Huge is about size, not shape.' }, { t: 'very big', ok: true }, { t: 'very old', why: 'Huge is about size, not age.' }],
          explain: 'Huge means very big.',
        },
        {
          id: 'e2-vo-04', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('<u>damp</u> socks', 'damp'),
          options: [{ t: 'dirty', why: 'Damp is about water, not dirt.' }, { t: 'a little wet', ok: true }, { t: 'warm', why: 'Damp things often feel cool.' }, { t: 'new', why: 'Damp doesn’t tell how old something is.' }],
          explain: 'Damp means a little wet.',
        },
        {
          id: 'e2-vo-05', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('to <u>repair</u> the bike', 'repair'),
          options: [{ t: 'ride', why: 'You can ride a bike, but repair means something else.' }, { t: 'wash', why: 'Washing makes it clean, not fixed.' }, { t: 'sell', why: 'Selling gives it away for money.' }, { t: 'fix', ok: true }],
          explain: 'To repair something is to fix it.',
        },
        {
          id: 'e2-vo-06', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('a <u>gentle</u> touch', 'gentle'),
          options: [{ t: 'soft and careful', ok: true }, { t: 'quick', why: 'Gentle is about how soft, not how fast.' }, { t: 'hard', why: 'That’s the opposite of gentle.' }, { t: 'cold', why: 'Gentle isn’t about temperature.' }],
          explain: 'A gentle touch is soft and careful.',
        },
        {
          id: 'e2-vo-07', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('to <u>gather</u> shells', 'gather'),
          options: [{ t: 'break', why: 'Gather means the opposite of breaking things apart.' }, { t: 'collect', ok: true }, { t: 'throw', why: 'Throwing sends things away.' }, { t: 'paint', why: 'Gather is about bringing things together.' }],
          explain: 'To gather is to collect, or bring things together.',
        },
        {
          id: 'e2-vo-08', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('to <u>nibble</u>', 'nibble'),
          options: [{ t: 'run away', why: 'Nibble is a way of eating.' }, { t: 'sing softly', why: 'That’s hum. Nibble is a way of eating.' }, { t: 'take small bites', ok: true }, { t: 'swim', why: 'Nibble is a way of eating.' }],
          explain: 'To nibble is to take small bites, like a rabbit eating a carrot.',
        },
        {
          id: 'e2-vo-09', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('to <u>shiver</u>', 'shiver'),
          options: [{ t: 'laugh', why: 'Shivering isn’t a sound.' }, { t: 'whisper', why: 'Whispering is talking quietly.' }, { t: 'jump', why: 'Shiver is a small shaking, not a jump.' }, { t: 'shake from cold', ok: true }],
          explain: 'When you shiver, your body shakes, usually because you’re cold.',
        },
        {
          id: 'e2-vo-10', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('a <u>swift</u> horse', 'swift'),
          options: [{ t: 'fast', ok: true }, { t: 'brown', why: 'Swift isn’t a color.' }, { t: 'tired', why: 'A tired horse would be slow.' }, { t: 'kind', why: 'Swift is about speed.' }],
          explain: 'Swift means fast.',
        },
        {
          id: 'e2-vo-11', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('to <u>glance</u>', 'glance'),
          options: [{ t: 'walk slowly', why: 'Glance is a way of looking.' }, { t: 'look quickly', ok: true }, { t: 'call out', why: 'Glance is a way of looking.' }, { t: 'dig', why: 'Glance is a way of looking.' }],
          explain: 'To glance is to take a quick look.',
        },
        {
          id: 'e2-vo-12', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('a <u>brave</u> girl', 'brave'),
          options: [{ t: 'very tall', why: 'Brave isn’t about size.' }, { t: 'sleepy', why: 'Brave is about how you face scary things.' }, { t: 'not afraid', ok: true }, { t: 'silly', why: 'Brave is about how you face scary things.' }],
          explain: 'Brave means not afraid, or doing something even when it’s scary.',
        },
        {
          id: 'e2-vo-13', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('a long <u>journey</u>', 'journey'),
          options: [{ t: 'nap', why: 'A journey isn’t resting.' }, { t: 'line', why: 'A long line is a different thing.' }, { t: 'song', why: 'A journey isn’t music.' }, { t: 'trip', ok: true }],
          explain: 'A journey is a trip from one place to another.',
        },
        {
          id: 'e2-vo-14', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('to <u>protect</u> the baby', 'protect'),
          options: [{ t: 'keep safe', ok: true }, { t: 'wake up', why: 'Protect is about keeping someone from harm.' }, { t: 'feed', why: 'Feeding is caring, but protect means keeping safe.' }, { t: 'name', why: 'Protect is about keeping someone from harm.' }],
          explain: 'To protect is to keep someone or something safe.',
        },
        {
          id: 'e2-vo-15', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('an <u>empty</u> box', 'empty'),
          options: [{ t: 'heavy', why: 'An empty box would be light.' }, { t: 'with nothing inside', ok: true }, { t: 'broken', why: 'Empty is about what’s inside.' }, { t: 'brand-new', why: 'Empty is about what’s inside.' }],
          explain: 'Empty means there is nothing inside.',
        },
        {
          id: 'e2-vo-16', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('a <u>sturdy</u> table', 'sturdy'),
          options: [{ t: 'wobbly', why: 'That’s the opposite of sturdy.' }, { t: 'round', why: 'Sturdy isn’t a shape.' }, { t: 'strong', ok: true }, { t: 'small', why: 'Sturdy isn’t about size.' }],
          explain: 'Sturdy means strong and hard to break or tip over.',
        },
        {
          id: 'e2-vo-17', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('to <u>gaze</u> at the stars', 'gaze'),
          options: [{ t: 'point', why: 'You can point at stars, but gaze is a way of looking.' }, { t: 'wish', why: 'Gaze is a way of looking.' }, { t: 'count', why: 'Gaze is a way of looking.' }, { t: 'look for a long time', ok: true }],
          explain: 'To gaze is to look at something for a long time.',
        },
        {
          id: 'e2-vo-18', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 2,
          prompt: vo('a <u>cheerful</u> song', 'cheerful'),
          options: [{ t: 'happy', ok: true }, { t: 'slow', why: 'Cheerful is a feeling, not a speed.' }, { t: 'quiet', why: 'Cheerful is a feeling, not how loud.' }, { t: 'long', why: 'Cheerful is a feeling, not a length.' }],
          explain: 'Cheerful means happy and full of cheer.',
        },
        {
          id: 'e2-vo-19', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('to <u>tumble</u>', 'tumble'),
          options: [{ t: 'climb', why: 'Tumble is going down, not up.' }, { t: 'fall', ok: true }, { t: 'stretch', why: 'Tumble is a sudden falling.' }, { t: 'float', why: 'Floating stays up. Tumbling comes down.' }],
          explain: 'To tumble is to fall, often rolling over.',
        },
        {
          id: 'e2-vo-20', type: 'mc', domain: 'VO', skill: 'vocabulary', level: 3,
          prompt: vo('<u>plenty</u> of food', 'plenty'),
          options: [{ t: 'none', why: 'That’s the opposite.' }, { t: 'a little bit', why: 'Plenty means a lot.' }, { t: 'more than enough', ok: true }, { t: 'hot', why: 'Plenty is about how much.' }],
          explain: 'Plenty means more than enough.',
        },

        // ---------- Phonics & word study ----------
        {
          id: 'e2-ws-01', type: 'mc', domain: 'WS', skill: 'word-study', level: 1,
          prompt: 'Which word has the same vowel sound as <b>rain</b>?',
          options: [{ t: 'ran', why: 'Ran has a short a sound.' }, { t: 'play', ok: true }, { t: 'rug', why: 'Rug has a short u sound.' }, { t: 'ride', why: 'Ride has a long i sound.' }],
          explain: 'Rain and play both have the long a sound. “ai” and “ay” both spell it.',
        },
        {
          id: 'e2-ws-02', type: 'mc', domain: 'WS', skill: 'word-study', level: 2,
          prompt: 'What does <b>unhappy</b> mean?',
          options: [{ t: 'very happy', why: 'The prefix un- means “not.”' }, { t: 'happy again', why: 'That would be re-. Un- means “not.”' }, { t: 'not happy', ok: true }, { t: 'happy before', why: 'The prefix un- means “not.”' }],
          explain: 'The prefix un- means “not,” so unhappy means not happy.',
        },
        {
          id: 'e2-ws-03', type: 'mc', domain: 'WS', skill: 'word-study', level: 2,
          prompt: 'Which word is a <b>compound word</b> (two small words put together)?',
          options: [{ t: 'running', why: 'Run + -ing is a word with an ending, not two words.' }, { t: 'quickly', why: 'Quick + -ly is a word with an ending.' }, { t: 'yellow', why: 'Yellow is one word.' }, { t: 'sunflower', ok: true }],
          explain: 'Sun + flower = sunflower.',
        },
        {
          id: 'e2-ws-04', type: 'mc', domain: 'WS', skill: 'word-study', level: 1,
          prompt: 'Which word is a short way to write <b>do not</b>?',
          options: [{ t: 'didn’t', why: 'Didn’t means did not.' }, { t: 'don’t', ok: true }, { t: 'doesn’t', why: 'Doesn’t means does not.' }, { t: 'won’t', why: 'Won’t means will not.' }],
          explain: 'Do + not = don’t. The apostrophe takes the place of the o in “not.”',
        },
        {
          id: 'e2-ws-05', type: 'dropdown', domain: 'WS', skill: 'word-study', level: 2,
          prompt: 'Choose the correct word for each blank.',
          text: 'I packed two {0}. The {1} ran under the door.',
          menus: [{ options: ['box', 'boxs', 'boxes'], answer: 2 }, { options: ['mouses', 'mice', 'mouse'], answer: 1 }],
          hint: 'Words that end in x add -es. Some words change for more than one.',
          explain: 'More than one box is boxes. More than one mouse is mice.',
        },
        {
          id: 'e2-ws-06', type: 'mc', domain: 'WS', skill: 'word-study', level: 3,
          prompt: 'Read the sentence.<br><i>The player swung the <b>bat</b> and hit the ball.</i><br>What does <b>bat</b> mean in this sentence?',
          options: [
            { t: 'an animal that flies at night', why: 'That’s a different meaning. The player swung it to hit a ball.' },
            { t: 'a stick used to hit a ball', ok: true },
            { t: 'a turn to play', why: 'Close — “at bat” means a turn. But here the player swung it.' },
            { t: 'a small bug', why: 'The sentence is about hitting a ball.' },
          ],
          hint: 'Use the other words in the sentence: swung, hit, ball.',
          explain: 'You swing a baseball bat to hit a ball.',
        },
        {
          id: 'e2-ws-07', type: 'mc', domain: 'WS', skill: 'word-study', level: 2,
          prompt: 'What does <b>reread</b> mean?',
          options: [{ t: 'read again', ok: true }, { t: 'not read', why: 'That would be un-. Re- means “again.”' }, { t: 'read before', why: 'That would be pre-. Re- means “again.”' }, { t: 'read slowly', why: 'Re- means “again.”' }],
          explain: 'The prefix re- means “again,” so reread means read again.',
        },
        {
          id: 'e2-ws-08', type: 'highlight', domain: 'WS', skill: 'word-study', level: 3, pick: 1,
          prompt: 'Click the word with the same vowel sound as <b>boat</b>.',
          sentences: ['book', 'snow', 'cot', 'boot'],
          answer: [1],
          hint: 'Say each word out loud. Listen for the long o sound.',
          explain: 'Boat and snow both have the long o sound. “oa” and “ow” can both spell it.',
        },
      ],
    },
  });
})();
