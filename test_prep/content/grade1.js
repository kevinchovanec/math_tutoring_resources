// Test Day Trainer — Grade 1 content pack (reading + math).
// Built for aimswebPlus-style screening (and i-Ready K–1):
//   - `fluency`: word lists for the one-minute, grown-up-scored reading drills (Letter Naming,
//     Letter Word Sounds, Nonsense Words, Word Reading), plus the Early Numeracy math drills
//     (Number Comparison–Pairs, Math Facts–1 Digit, Math Facts–Tens). Pages are generated.
//   - `ela.items`: read-aloud questions (phonemic awareness, phonics, sight words,
//     vocabulary, comprehension). Each item's `say` is what the app speaks aloud.
//   - `math.items`: read-aloud questions modeled on aimswebPlus Concepts & Applications
//     (grade 1: 25 items — OA 12, NBT 5, MD 5, G 3), with picture answers where possible.
// All items are original. Schema: see content/README.md.

(function () {
  const emo = e => `<span class="emo">${e}</span>`;
  const lt = l => `<span class="lt">${l}</span>`;

  // ---------- small inline pictures for math ----------
  const INK = 'stroke="#2d2d2d" stroke-width="2"';
  const r1 = v => Math.round(v * 10) / 10;
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" style="display:inline-block;vertical-align:middle;margin:6px 0;max-width:100%">${body}</svg>`;
  // Base-ten blocks: tens rods and ones cubes.
  function blocks(t, o) {
    const u = 12;
    let b = '';
    for (let i = 0; i < t; i++) for (let k = 0; k < 10; k++) b += `<rect x="${4 + i * 20}" y="${4 + k * u}" width="${u}" height="${u}" fill="#7ec8f0" ${INK}/>`;
    for (let j = 0; j < o; j++) b += `<rect x="${t * 20 + 16 + (j % 2) * 16}" y="${4 + 9 * u - Math.floor(j / 2) * 16}" width="${u}" height="${u}" fill="#ffd166" ${INK}/>`;
    return svg(t * 20 + 54, 10 * u + 8, `${t} tens and ${o} ones`, b);
  }
  function clock(h, m) {
    let b = `<circle cx="60" cy="60" r="56" fill="#fff" ${INK}/>`;
    for (let n = 1; n <= 12; n++) { const a = n * Math.PI / 6; b += `<text x="${r1(60 + 41 * Math.sin(a))}" y="${r1(65 - 41 * Math.cos(a))}" text-anchor="middle" font-size="14" font-weight="800" font-family="Nunito,sans-serif">${n}</text>`; }
    const hand = (deg, len, w) => { const a = deg * Math.PI / 180; return `<line x1="60" y1="60" x2="${r1(60 + len * Math.sin(a))}" y2="${r1(60 - len * Math.cos(a))}" stroke="#2d2d2d" stroke-width="${w}" stroke-linecap="round"/>`; };
    b += hand((h % 12) * 30 + m / 2, 27, 6) + hand(m * 6, 42, 3) + '<circle cx="60" cy="60" r="4"/>';
    return svg(120, 120, `A clock showing ${h}:${String(m).padStart(2, '0')}`, b);
  }
  // A crayon measured with paper clips.
  function clipMeasure(n) {
    let b = `<rect x="4" y="6" width="${n * 30 - 14}" height="18" rx="3" fill="#ff8fab" ${INK}/><polygon points="${n * 30 - 10},6 ${n * 30 + 4},15 ${n * 30 - 10},24" fill="#ff8fab" ${INK}/>`;
    for (let i = 0; i < n; i++) b += `<rect x="${5 + i * 30}" y="36" width="27" height="12" rx="6" fill="none" stroke="#6b7280" stroke-width="2"/><rect x="${10 + i * 30}" y="39" width="17" height="6" rx="3" fill="none" stroke="#6b7280" stroke-width="1.5"/>`;
    return svg(n * 30 + 12, 54, `A crayon above a row of ${n} paper clips`, b);
  }
  const SHAPES = {
    triangle: '<polygon points="35,6 64,62 6,62" fill="#ffd166" ' + INK + '/>',
    square: '<rect x="8" y="8" width="54" height="54" fill="#7ec8f0" ' + INK + '/>',
    rectangle: '<rect x="2" y="16" width="66" height="38" fill="#b8f2c2" ' + INK + '/>',
    circle: '<circle cx="35" cy="35" r="29" fill="#ffb3c1" ' + INK + '/>',
    hexagon: '<polygon points="20,8 50,8 65,35 50,62 20,62 5,35" fill="#d7c9ff" ' + INK + '/>',
    trapezoid: '<polygon points="20,12 50,12 66,58 4,58" fill="#ffcf99" ' + INK + '/>',
    pentagon: '<polygon points="35,5 65,27 54,63 16,63 5,27" fill="#c3f0ff" ' + INK + '/>',
  };
  const shape = k => svg(70, 70, `a ${k}`, SHAPES[k]);
  // Shapes cut into parts (equal or not).
  const cut = {
    circleHalves: svg(70, 70, 'a circle cut into 2 equal parts', `<circle cx="35" cy="35" r="29" fill="#fff" ${INK}/><line x1="35" y1="6" x2="35" y2="64" ${INK}/>`),
    circleFourths: svg(70, 70, 'a circle cut into 4 equal parts', `<circle cx="35" cy="35" r="29" fill="#fff" ${INK}/><line x1="35" y1="6" x2="35" y2="64" ${INK}/><line x1="6" y1="35" x2="64" y2="35" ${INK}/>`),
    rectUnequal2: svg(80, 54, 'a rectangle cut into 2 parts that are not the same size', `<rect x="4" y="4" width="72" height="46" fill="#fff" ${INK}/><line x1="26" y1="4" x2="26" y2="50" ${INK}/>`),
    rectHalves: svg(80, 54, 'a rectangle cut into 2 equal parts', `<rect x="4" y="4" width="72" height="46" fill="#fff" ${INK}/><line x1="4" y1="27" x2="76" y2="27" ${INK}/>`),
    rectThirds: svg(80, 54, 'a rectangle cut into 3 equal parts', `<rect x="4" y="4" width="72" height="46" fill="#fff" ${INK}/><line x1="28" y1="4" x2="28" y2="50" ${INK}/><line x1="52" y1="4" x2="52" y2="50" ${INK}/>`),
    rectFourths: svg(80, 54, 'a rectangle cut into 4 equal parts', `<rect x="4" y="4" width="72" height="46" fill="#fff" ${INK}/><line x1="22" y1="4" x2="22" y2="50" ${INK}/><line x1="40" y1="4" x2="40" y2="50" ${INK}/><line x1="58" y1="4" x2="58" y2="50" ${INK}/>`),
    rectUnequal4: svg(80, 54, 'a rectangle cut into 4 parts that are not the same size', `<rect x="4" y="4" width="72" height="46" fill="#fff" ${INK}/><line x1="16" y1="4" x2="16" y2="50" ${INK}/><line x1="40" y1="4" x2="40" y2="50" ${INK}/><line x1="40" y1="20" x2="76" y2="20" ${INK}/>`),
  };
  // Picture graph: [[picture, label, count], ...]
  const picGraph = (title, rows) => `<table style="border-collapse:collapse;margin:8px 0"><caption style="font-weight:800;padding-bottom:4px">${title}</caption>${rows.map(([e, l, n]) =>
    `<tr><td style="border:2px solid #d8cfc0;padding:4px 10px;font-weight:800">${l}</td><td style="border:2px solid #d8cfc0;padding:4px 10px;font-size:1.6rem;letter-spacing:4px">${e.repeat(n)}</td></tr>`).join('')}</table>`;
  const fruitGraph = picGraph('Our Favorite Fruit', [['🍎', 'Apple', 4], ['🍌', 'Banana', 2], ['🍇', 'Grapes', 5]]);
  // Three ribbons for comparing lengths.
  const ribbons = svg(230, 106, 'Three ribbons: A is medium, B is longest, C is shortest',
    [['A', 140, '#ff8fab'], ['B', 200, '#7ec8f0'], ['C', 90, '#ffd166']].map(([l, w, c], i) =>
      `<text x="2" y="${24 + i * 34}" font-size="18" font-weight="800" font-family="Nunito,sans-serif">${l}</text><rect x="24" y="${8 + i * 34}" width="${w}" height="22" rx="4" fill="${c}" ${INK}/>`).join(''));

  TDT.registerPack({
    grade: 1,
    young: true,       // simpler home screen and Calm Start, reading-friendly font
    readAloud: true,   // speak every question automatically
    calculator: false,

    skills: {
      'phonemes': { subject: 'ela', name: 'Hearing sounds in words (rhyme, first & last sounds)' },
      'letter-names': { subject: 'ela', name: 'Letter names' },
      'letter-sounds': { subject: 'ela', name: 'Letter sounds' },
      'decoding': { subject: 'ela', name: 'Sounding out words' },
      'sight-words': { subject: 'ela', name: 'Sight words' },
      'vocabulary': { subject: 'ela', name: 'Word meanings (listening)' },
      'comprehension': { subject: 'ela', name: 'Understanding sentences' },
      'facts': { subject: 'math', name: 'Adding & subtracting facts', tool: 'blocks' },
      'word-problems': { subject: 'math', name: 'Story problems', tool: 'blocks' },
      'equations': { subject: 'math', name: 'Equal sign & missing numbers' },
      'counting': { subject: 'math', name: 'Counting & comparing numbers', tool: 'telescope' },
      'place-value': { subject: 'math', name: 'Tens & ones', tool: 'telescope' },
      'tens': { subject: 'math', name: 'Adding & subtracting tens', tool: 'blocks' },
      'time': { subject: 'math', name: 'Telling time', tool: 'clock' },
      'measure': { subject: 'math', name: 'Measuring length' },
      'data': { subject: 'math', name: 'Picture & bar graphs', tool: 'graphs' },
      'shapes': { subject: 'math', name: 'Shapes & equal parts', tool: 'fracshapes' },
    },

    fluency: {
      // Shown in this order on the Reading Fluency screen. Notes reflect the aimswebPlus
      // seasonal screening timeline (Early Literacy Administration and Scoring Guide, Grades K–1).
      measures: [
        { id: 'lwsf', note: 'Grade 1 fall screener (kindergarten all year).' },
        { id: 'lnf', note: 'Kindergarten screener; a fast warm-up for letter knowledge in grade 1.' },
        { id: 'ps', note: 'Grade 1 fall screener (kindergarten winter & spring). Untimed, all listening.' },
        { id: 'av', note: 'Kindergarten and grade 1, every season. Untimed — she can do it on her own.' },
        { id: 'nwf', note: 'Grade 1 fall, winter, and spring screener.' },
        { id: 'wrf', note: 'Grade 1 fall, winter, and spring screener.' },
        { id: 'orf', note: 'Grade 1 fall, winter, and spring screener (two stories on screening days).' },
        // Math (aimswebPlus Early Numeracy, Grade 1). Shown under the Math tab.
        { id: 'ncfp', note: 'Fact practice in a screening format (aimswebPlus grade 1 math). 50 pairs, 1 minute.' },
        { id: 'mff1', note: 'Fact practice in a screening format (aimswebPlus grade 1 math). 40 facts, 1 minute.' },
        { id: 'mfft', note: 'Add mid-year, once she knows tens and ones (aimswebPlus gives it in winter and spring). 32 items, 1 minute.' },
      ],
      // Flash-card decks (reading decks under Reading, math decks under Math).
      decks: ['names', 'sounds', 'chunks', 'cvc', 'sight', 'segment', 'pictures', 'add10', 'sub10', 'compare', 'tens', 'add20', 'sub20'],
      // Phoneme Segmentation: "word: sound sound sound". Long vowels are written with a bar (ā ē ī ō).
      psWords: [
        'cat: k a t', 'dog: d o g', 'sun: s u n', 'map: m a p', 'ship: sh i p', 'fish: f i sh', 'chop: ch o p',
        'bath: b a th', 'rug: r u g', 'pen: p e n', 'wig: w i g', 'hop: h o p', 'mud: m u d', 'cake: k ā k',
        'boat: b ō t', 'kite: k ī t', 'feet: f ē t', 'moon: m oo n', 'rain: r ā n', 'duck: d u k',
        'shell: sh e l', 'chin: ch i n', 'thin: th i n', 'lock: l o k', 'bike: b ī k',
        'frog: f r o g', 'stop: s t o p', 'flag: f l a g', 'nest: n e s t', 'crab: k r a b', 'drum: d r u m',
        'lamp: l a m p', 'swim: s w i m', 'gift: g i f t', 'plum: p l u m', 'snack: s n a k', 'trip: t r i p',
        'best: b e s t', 'hand: h a n d', 'clap: k l a p',
      ],
      // Auditory Vocabulary: [word, picture, kind of word, level 1–3]. Wrong choices come from the same kind.
      avWords: [
        ['dog', '🐶', 'noun', 1], ['ball', '⚽', 'noun', 1], ['apple', '🍎', 'noun', 1], ['car', '🚗', 'noun', 1],
        ['tree', '🌳', 'noun', 1], ['fish', '🐟', 'noun', 1], ['cake', '🎂', 'noun', 1], ['shoe', '👟', 'noun', 1],
        ['house', '🏠', 'noun', 1], ['moon', '🌙', 'noun', 1], ['book', '📖', 'noun', 1],
        ['running', '🏃', 'verb', 1], ['sleeping', '😴', 'verb', 1], ['swimming', '🏊', 'verb', 1],
        ['happy', '😀', 'describing', 1], ['sad', '😢', 'describing', 1],
        ['kite', '🪁', 'noun', 2], ['ladder', '🪜', 'noun', 2], ['umbrella', '☂️', 'noun', 2], ['castle', '🏰', 'noun', 2],
        ['tent', '⛺', 'noun', 2], ['rocket', '🚀', 'noun', 2], ['crown', '👑', 'noun', 2], ['turtle', '🐢', 'noun', 2],
        ['penguin', '🐧', 'noun', 2], ['pumpkin', '🎃', 'noun', 2], ['broom', '🧹', 'noun', 2], ['key', '🔑', 'noun', 2],
        ['climbing', '🧗', 'verb', 2], ['dancing', '💃', 'verb', 2], ['singing', '🧑‍🎤', 'verb', 2], ['biking', '🚴', 'verb', 2],
        ['cold', '🥶', 'describing', 2], ['angry', '😠', 'describing', 2], ['sick', '🤒', 'describing', 2],
        ['anchor', '⚓', 'noun', 3], ['cactus', '🌵', 'noun', 3], ['volcano', '🌋', 'noun', 3], ['magnet', '🧲', 'noun', 3],
        ['compass', '🧭', 'noun', 3], ['microscope', '🔬', 'noun', 3], ['trumpet', '🎺', 'noun', 3], ['feather', '🪶', 'noun', 3],
        ['kangaroo', '🦘', 'noun', 3], ['helicopter', '🚁', 'noun', 3], ['envelope', '✉️', 'noun', 3], ['candle', '🕯️', 'noun', 3],
        ['juggling', '🤹', 'verb', 3], ['surfing', '🏄', 'verb', 3], ['skiing', '⛷️', 'verb', 3], ['writing', '✍️', 'verb', 3],
        ['surprised', '😮', 'describing', 3], ['scared', '😱', 'describing', 3], ['hot', '🥵', 'describing', 3],
      ],
      // Oral Reading Fluency: original first-grade stories. Each starts with mostly decodable words and
      // gets a little harder, like the real screener. Blank lines separate paragraphs.
      stories: [
        {
          id: 'bus', title: 'The Big Red Bus',
          text: `Sam and his dad get on a big red bus. The bus is fast. It stops at the park. Sam sees a duck in the pond. The duck swims to him. Sam has a bit of bread, and he gives it to the duck.

Then it starts to rain. Sam and his dad run back to the bus. They are wet, but they are happy. On the way home, Sam looks out the window. He sees a rainbow over the hills. "Look, Dad!" he says. Dad smiles. "What a good day," he says. Sam wants to come back tomorrow and see the duck again.`,
        },
        {
          id: 'pip', title: 'Pip the Pup',
          text: `Pip is a little pup. Pip can run and jump. Pip likes to dig in the mud. Mom does not like the mud. "Pip, you are a mess!" she says. Mom fills the tub, but Pip does not want a bath. He runs and hides under the bed.

Mom looks in the den. She looks in the hall. Then she sees a little tail under the bed. "I see you, Pip!" she laughs. Pip comes out slowly. He gets in the tub with a big splash. Soon the water is brown and Pip is clean. Mom dries him with a soft towel. Pip curls up on his blanket, warm and sleepy.`,
        },
        {
          id: 'fort', title: 'The Snow Fort',
          text: `It is a cold day. Jen and Tom put on hats and mittens. They run out in the snow. "Let's make a fort," says Jen. Tom packs the snow into big blocks. Jen stacks the blocks in a ring. The fort gets bigger and bigger.

Tom makes a door, and Jen makes a little window. They crawl inside. It is quiet in the fort. They can hear the wind blowing outside. Their noses are red and their toes are cold. Mom calls from the porch, "Who wants hot cocoa?" Jen and Tom crawl out fast and race up the steps. The cocoa is sweet and warm.`,
        },
        {
          id: 'frog', title: 'Frog and the Bug',
          text: `A frog sat on a log. A bug sat on a rock. The frog was hungry, so he hopped off the log. The bug saw the frog and flew up to a branch. The frog hopped to the tree, but he could not climb it.

"Come down, bug," said the frog. "No, thank you," said the bug. The frog sat and waited. The sun went down, and the air got cool. Soon the frog was too sleepy to wait. He hopped back to his log and closed his eyes. In the morning, the frog found a pond full of flies. He did not need that bug after all.`,
        },
        {
          id: 'beans', title: 'Lily Grows Beans',
          text: `Lily has a small garden by the fence. She digs a row and drops in bean seeds. She pats the dirt and gives the seeds a drink. Every day she checks the garden. At first, she sees only dirt.

Then one morning, she finds tiny green sprouts. Lily claps her hands. The plants grow taller each week. They climb up strings that Lily ties to the fence. Soon there are flowers, and then long green beans. Lily picks a basket full. Her grandma helps her wash them, and they cook the beans for dinner. Lily thinks they are the best beans she has ever tasted.`,
        },
        {
          id: 'hat', title: 'The Lost Hat',
          text: `Ben has a blue hat. He wears it to school. At recess, Ben runs and plays tag. When the bell rings, his hat is gone! Ben looks by the swings. He looks by the slide. It is not there, and Ben feels sad.

His friend Maya helps him look. They check the sandbox and the bench. Then Maya points up. The hat is stuck in a tree! The wind must have blown it there. Their teacher gets a long stick. She pokes the hat, and it drops right into Ben's hands. "Thank you!" says Ben. Next time, he will keep his hat in his backpack when he plays tag.`,
        },
      ],
      // Short-vowel consonant-vowel-consonant words (Letter Word Sounds boxes: /c/ + /at/ + cat).
      cvcWords: [
        'cat', 'hat', 'map', 'sad', 'bag', 'jam', 'van', 'ran', 'pan', 'fan', 'tap', 'lap', 'nap',
        'bed', 'hen', 'pet', 'red', 'ten', 'web', 'leg', 'jet', 'net', 'wet', 'men',
        'pig', 'pin', 'sit', 'lip', 'big', 'dig', 'fin', 'hit', 'kid', 'lid', 'win',
        'dog', 'hot', 'mop', 'pot', 'top', 'log', 'hop', 'job', 'cot',
        'bus', 'cup', 'sun', 'rug', 'hug', 'mud', 'nut', 'bug', 'tub', 'gum', 'pup', 'cut',
      ],
      // Kindergarten–first grade high-frequency words (Word Reading Fluency uses 99 per page, no repeats).
      sightWords: [
        'the', 'a', 'and', 'to', 'is', 'in', 'it', 'you', 'of', 'said', 'he', 'she', 'we', 'me', 'be',
        'was', 'are', 'they', 'for', 'on', 'at', 'my', 'see', 'look', 'go', 'can', 'like', 'come', 'here',
        'there', 'with', 'have', 'what', 'do', 'no', 'yes', 'up', 'down', 'this', 'that', 'his', 'her',
        'all', 'one', 'two', 'play', 'little', 'big', 'run', 'jump', 'where', 'who', 'from', 'some',
        'your', 'get', 'had', 'but', 'not', 'will', 'by', 'saw', 'out', 'went', 'an', 'as', 'if', 'so',
        'or', 'did', 'him', 'has', 'how', 'now', 'new', 'our', 'put', 'say', 'too', 'us', 'way', 'why',
        'any', 'could', 'every', 'give', 'just', 'know', 'live', 'made', 'many', 'more', 'off', 'old',
        'once', 'open', 'over', 'take', 'thank', 'then', 'them', 'these', 'think', 'very', 'walk', 'want',
        'well', 'when', 'which', 'would', 'after', 'again', 'ask', 'ate', 'black', 'blue', 'brown', 'eat',
        'four', 'good', 'into', 'make', 'ride', 'soon', 'under', 'yellow', 'three', 'funny', 'help',
        'find', 'away', 'came', 'were', 'been', 'about', 'their', 'because',
      ],
      // Real words the Nonsense Word page must never show (common CVC/VC words plus a few to keep out).
      avoid: [
        'am', 'an', 'as', 'at', 'if', 'in', 'is', 'it', 'on', 'up', 'us', 'ad', 'od', 'um', 'ab', 'ib',
        'ob', 'ub', 'ed', 'id', 'ug', 'ip', 'ap', 'op', 'ag', 'eg', 'ig', 'og', 'bad', 'bag', 'ban', 'bat',
        'bed', 'beg', 'bet', 'bib', 'bid', 'big', 'bin', 'bit', 'bob', 'bud', 'bug', 'bum', 'bun', 'bus',
        'but', 'cab', 'cad', 'can', 'cap', 'cat', 'cob', 'cod', 'cog', 'con', 'cop', 'cot', 'cub', 'cud',
        'cup', 'cut', 'dab', 'dad', 'dam', 'den', 'did', 'dig', 'dim', 'din', 'dip', 'dog', 'don', 'dot',
        'dub', 'dud', 'dug', 'fab', 'fad', 'fan', 'fat', 'fed', 'fez', 'fib', 'fig', 'fin', 'fit', 'fob',
        'fog', 'fun', 'gab', 'gag', 'gal', 'gap', 'gas', 'gel', 'gem', 'get', 'gig', 'gin', 'gob', 'god',
        'got', 'gum', 'gun', 'gut', 'had', 'hag', 'ham', 'has', 'hat', 'hem', 'hen', 'hid', 'him', 'hip',
        'his', 'hit', 'hob', 'hog', 'hop', 'hot', 'hub', 'hug', 'hum', 'hut', 'jab', 'jag', 'jam', 'jet',
        'jig', 'jim', 'jin', 'job', 'jog', 'jot', 'jug', 'jut', 'keg', 'ken', 'kid', 'kin', 'kip', 'kit',
        'lab', 'lad', 'lag', 'lap', 'led', 'leg', 'let', 'lid', 'lip', 'lit', 'lob', 'log', 'lop', 'lot',
        'lug', 'mad', 'man', 'map', 'mat', 'men', 'met', 'mid', 'mob', 'mod', 'mom', 'mop', 'mud', 'mug',
        'mum', 'nab', 'nag', 'nap', 'net', 'nib', 'nil', 'nip', 'nod', 'not', 'nub', 'nun', 'nut', 'pad',
        'pal', 'pan', 'pat', 'peg', 'pen', 'pep', 'pet', 'pig', 'pin', 'pip', 'pit', 'pod', 'pop', 'pot',
        'pub', 'pud', 'pug', 'pun', 'pup', 'pus', 'put', 'rag', 'ram', 'ran', 'rap', 'rat', 'red', 'rib',
        'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'rot', 'rub', 'rug', 'rum', 'run', 'rut', 'sad', 'sag',
        'sap', 'sat', 'set', 'sip', 'sis', 'sit', 'sob', 'sod', 'son', 'sop', 'sub', 'sum', 'sun', 'sup',
        'tab', 'tad', 'tag', 'tan', 'tap', 'ted', 'ten', 'tin', 'tip', 'tom', 'ton', 'top', 'tot', 'tub',
        'tug', 'tum', 'van', 'vat', 'vet', 'vim', 'wad', 'wag', 'wan', 'wed', 'wet', 'wig', 'win', 'wit',
        'wiz', 'yak', 'yam', 'yap', 'yen', 'yes', 'yet', 'yip', 'yum', 'zap', 'zen', 'zig', 'zip', 'zit',
        'biz', 'fiz', 'lass', 'bev', 'rev', 'fuk', 'dik', 'kum', 'cum', 'pis', 'tit', 'fag', 'nig', 'jap',
        'gyp', 'vag', 'puk', 'sut', 'fug', 'sek', 'dum',
      ],
    },

    // Shown on the Grown-ups page under "Where this content comes from."
    sources: {
      note: 'The Reading Fluency and Math Fluency drills follow the official aimswebPlus directions, timing, scoring rules, stopping rules, and test sizes. Every page, word list, picture, and story is original, generated or written for this app, so none are copies of real test forms. The read-aloud practice questions are original. Reading questions are modeled on how K–1 screeners work (spoken questions, picture answers). Math questions follow the Concepts &amp; Applications format (the grown-up reads each question, she answers using a picture) and its grade 1 topic mix, not specific i-Ready or aimswebPlus items.',
      items: [
        { t: 'aimswebPlus Early Numeracy Administration and Scoring Guide, Kindergarten and Grade 1 (Pearson, 2017)', url: 'https://resources.finalsite.net/images/v1744836149/marshfieldschoolsorg/lhyzywhq0zjtjbj0rvl4/EarlyNumeracyK-1AdministrationScoringGuide.pdf', what: 'grade 1 math measures and seasons (Number Comparison–Pairs and Math Facts–1 Digit fall/winter/spring, Math Facts–Tens winter/spring, Concepts & Applications every season), the practice items and directions, wait times (3–5 s; 7–10 s for Tens), first-5 (first-4) stopping rules, and maximum scores (50, 40, 32, 25)' },
        { t: 'aimswebPlus Development Manual, Table 13 (Pearson)', url: 'https://app.aimswebplus.com/help/fo_help/Content/Resources/PDF%27s/Guides%20and%20Manuals/aimswebPlus%20Development%20Manual.pdf', what: 'grade 1 Concepts & Applications has 25 items per form: Operations & Algebraic Thinking 12, Base Ten 5, Measurement & Data 5, Geometry 3. Test Mode uses that mix' },
        { t: 'aimswebPlus Early Literacy Administration and Scoring Guide, Grades K–1 (Pearson, 2021)', url: 'https://www.pearsonassessments.com/content/dam/school/global/clinical/us/assets/aimsweb/aimswebplus-early-literacy-administration-and-scoring-guide.pdf', what: 'what each measure asks, the 1-minute timing, the 3-second rule, scoring and stopping rules, maximum scores (Letter Names 100, Letter Word Sounds 75, Phoneme Segmentation 49, Auditory Vocabulary 25, Nonsense Words 218–220, Word Reading 99), and which seasons each is given' },
        { t: 'aimswebPlus Development Manual (Pearson)', url: 'https://app.aimswebplus.com/help/fo_help/Content/Resources/PDF%27s/Guides%20and%20Manuals/aimswebPlus%20Development%20Manual.pdf', what: 'how the forms are built: Letter Word Sounds word boxes stacked top to bottom; Phoneme Segmentation about 73% three-sound and 27% four-sound words, about a third with digraphs and a quarter with blends; 99 words per Word Reading form' },
        { t: 'Not checked against real forms', what: 'the guide’s sample pages are images, so page layouts are close but not exact; scores aren’t normed, so use her school report for percentiles' },
      ],
    },

    // The Grown-ups page plan.
    plan: {
      title: 'The plan for first grade',
      blocks: [
        { name: 'Most days (5–10 minutes)', items: [
          'One deck of Sound Cards or Fact Cards — each starts with whatever she missed.',
          'A few read-aloud Practice questions in Reading or Math.'] },
        { name: 'Two or three times a week', items: [
          'One Reading Fluency drill. Start with Letter &amp; Word Sounds and Letter Names, and add Nonsense Words and Word Reading before winter screening.',
          'One Math Fluency drill for fact practice. Start with Bigger Number and Facts to 10, and add 10 More, 10 Less mid-year.',
          'Right after a drill, practice what she missed in Sound Cards or Fact Cards.'] },
        { name: 'Before each screening', items: [
          'Grade 1 winter and spring reading screening uses Nonsense Word Fluency, Word Reading Fluency, and Oral Reading Fluency (reading short stories aloud) — not Letter Word Sounds.',
          'MPS doesn’t list a math screener in grade 1, so there’s no math test day to prepare for. The math here uses aimswebPlus math formats as low-stakes practice with screening-style and on-screen tests, and to keep facts and number sense strong.',
          'Do a Calm Start, keep it light, and praise effort.'] },
      ],
      help: [
        'During the timed minute, stay neutral — no hints or corrections. Teach afterward with the cards.',
        'Practice <b>short</b> vowel sounds (a as in apple). Long vowel sounds are marked wrong on these screeners.',
        'For facts, use “make ten” and “count on from the bigger number” rather than counting from 1. Fingers are fine while she’s learning.',
        'Read to her and with her every day, and look for math in daily life: counting snacks, comparing ages, telling time on a real clock.',
        'Celebrate her growth line more than any one score.',
      ],
      about: [
        'Reading drills are modeled on the aimswebPlus Early Literacy Administration and Scoring Guide (Grades K–1): one minute, given one-on-one, the examiner marks errors, about 3 seconds before moving on, and stop after 10 wrong in a row.',
        'Letter Naming Fluency is screened in kindergarten. Letter Word Sounds Fluency is screened in kindergarten and in grade 1 fall (75 points possible). Nonsense Word, Word Reading, and Oral Reading Fluency continue through grade 1.',
        'Math drills are modeled on the aimswebPlus Early Numeracy guide (K–1): one minute each, given one-on-one, about 3–5 seconds before moving on (7–10 for Tens), and stop if the first 5 (Tens: first 4) are all wrong.',
        'The practice pages here are generated by the app and aren’t normed. Her school report shows how she compares nationally.',
      ],
    },

    math: {
      domains: {
        OA: 'Operations & Algebraic Thinking',
        NBT: 'Number & Operations in Base Ten',
        MD: 'Measurement & Data',
        G: 'Geometry',
      },
      // aimswebPlus grade 1 Concepts & Applications items per form (Development Manual, Table 13).
      blueprint: { OA: 12, NBT: 5, MD: 5, G: 3 },
      items: [
        // ---------- Operations & Algebraic Thinking ----------
        {
          id: 'm1-oa-01', type: 'mc', domain: 'OA', skill: 'word-problems', level: 1, fixed: true,
          prompt: emo('🐶🐶🐶') + ' &nbsp; ' + emo('🐶🐶') + '<br>3 dogs are playing. 2 more dogs come. How many dogs are there now? 🔊',
          say: 'Three dogs are playing. Two more dogs come. How many dogs are there now?',
          options: [
            { t: '1', why: 'That’s 3 take away 2. More dogs came, so there are more now, not fewer.' },
            { t: '4', why: 'Count every dog: 3, then count on 4, 5.' },
            { t: '5', ok: true },
            { t: '6', why: 'Count again carefully, touching each dog once.' },
          ],
          hint: 'Start at 3 and count on 2 more.',
          explain: '3 dogs and 2 more dogs: 3, 4, 5. There are 5 dogs.',
        },
        {
          id: 'm1-oa-02', type: 'short', domain: 'OA', skill: 'facts', level: 1, format: 'number', answer: ['8'],
          prompt: '<span class="lt">5 + 3 = ?</span><br>Type the answer. 🔊',
          say: 'What is 5 plus 3? Type the answer.',
          hint: 'Start at 5. Count on 3 more: 6, 7, 8.',
          explain: '5 + 3 = 8.',
        },
        {
          id: 'm1-oa-03', type: 'mc', domain: 'OA', skill: 'word-problems', level: 1, fixed: true,
          prompt: emo('🎈🎈🎈🎈🎈🎈🎈🎈🎈') + '<br>Ana has 9 balloons. 4 balloons pop. How many balloons does Ana have left? 🔊',
          say: 'Ana has 9 balloons. 4 balloons pop. How many balloons does Ana have left?',
          options: [
            { t: '4', why: '4 is how many popped, not how many are left.' },
            { t: '5', ok: true },
            { t: '6', why: 'Count back carefully: 8, 7, 6, 5.' },
            { t: '13', why: 'That’s 9 plus 4. Popping takes balloons away.' },
          ],
          hint: 'Start at 9 and count back 4.',
          explain: '9 − 4 = 5 balloons left.',
        },
        {
          id: 'm1-oa-04', type: 'mc', domain: 'OA', skill: 'equations', level: 2, fixed: true,
          prompt: '<span class="lt">8 + ☐ = 11</span><br>What number goes in the box? 🔊',
          say: 'Eight plus what number equals eleven? What number goes in the box?',
          options: [
            { t: '2', why: '8 + 2 = 10. You need one more to get to 11.' },
            { t: '3', ok: true },
            { t: '4', why: '8 + 4 = 12. That’s one too many.' },
            { t: '19', why: 'That’s 8 + 11. The 11 is the total, so you need what to ADD to 8 to make 11.' },
          ],
          hint: 'Start at 8. Count up to 11. How many did you count?',
          explain: '8 … 9, 10, 11. That’s 3 more, so 8 + 3 = 11.',
        },
        {
          id: 'm1-oa-05', type: 'mc', domain: 'OA', skill: 'equations', level: 3, fixed: true,
          prompt: 'Which number sentence is <b>true</b>? 🔊',
          say: 'Which number sentence is true? Six plus two equals two plus six. Six plus two equals nine. Eight equals six minus two. Six plus two equals six.',
          options: [
            { t: '6 + 2 = 2 + 6', ok: true },
            { t: '6 + 2 = 9', why: '6 + 2 is 8, not 9.' },
            { t: '8 = 6 − 2', why: '6 − 2 is 4, not 8.' },
            { t: '6 + 2 = 6', why: 'Adding 2 makes it bigger than 6.' },
          ],
          hint: 'The equal sign means “is the same as.” Work out both sides.',
          explain: '6 + 2 is 8, and 2 + 6 is 8. Both sides are the same, so it’s true.',
        },
        {
          id: 'm1-oa-06', type: 'mc', domain: 'OA', skill: 'word-problems', level: 2, fixed: true,
          prompt: 'Max has 7 stickers. Lin has 10 stickers. How many <b>more</b> stickers does Lin have than Max? 🔊',
          say: 'Max has 7 stickers. Lin has 10 stickers. How many more stickers does Lin have than Max?',
          options: [
            { t: '3', ok: true },
            { t: '4', why: 'Count up from 7 to 10: 8, 9, 10. That’s 3.' },
            { t: '10', why: '10 is how many Lin has, not how many MORE.' },
            { t: '17', why: 'That’s 7 + 10. “How many more” means find the difference.' },
          ],
          hint: 'Line them up: how many extra does Lin have?',
          explain: 'From 7 to 10 is 3. Lin has 3 more stickers.',
        },
        {
          id: 'm1-oa-07', type: 'short', domain: 'OA', skill: 'facts', level: 2, format: 'number', answer: ['13'],
          prompt: '<span class="lt">4 + 6 + 3 = ?</span><br>Type the answer. 🔊',
          say: 'What is 4 plus 6 plus 3? Type the answer.',
          hint: 'Find the two numbers that make 10 first.',
          explain: '4 + 6 = 10, and 10 + 3 = 13.',
        },
        {
          id: 'm1-oa-08', type: 'drag', domain: 'OA', skill: 'facts', level: 2,
          prompt: 'Which ones make 10? Sort them. 🔊',
          say: 'Sort the number sentences. Put the ones that make ten on one side, and the ones that do not make ten on the other side.',
          zones: ['Makes 10', 'Does not make 10'],
          tokens: [
            { t: '7 + 3', zone: 0 }, { t: '5 + 4', zone: 1 }, { t: '2 + 8', zone: 0 },
            { t: '6 + 3', zone: 1 }, { t: '9 + 1', zone: 0 }, { t: '4 + 4', zone: 1 },
          ],
          hint: 'Ten-friends: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.',
          explain: '7 + 3, 2 + 8, and 9 + 1 make 10. 5 + 4 = 9, 6 + 3 = 9, and 4 + 4 = 8.',
        },
        {
          id: 'm1-oa-09', type: 'mc', domain: 'OA', skill: 'word-problems', level: 3, fixed: true,
          prompt: 'Some birds were in a tree. 5 more birds came. Now there are 12 birds. How many birds were in the tree <b>at first</b>? 🔊',
          say: 'Some birds were in a tree. 5 more birds came. Now there are 12 birds. How many birds were in the tree at first?',
          options: [
            { t: '5', why: '5 is how many came later.' },
            { t: '7', ok: true },
            { t: '12', why: '12 is how many there are now, after more came.' },
            { t: '17', why: 'That’s 12 + 5. The 12 already includes the 5 that came.' },
          ],
          hint: 'What number plus 5 makes 12?',
          explain: '7 + 5 = 12, so there were 7 birds at first.',
        },
        {
          id: 'm1-oa-10', type: 'mc', domain: 'OA', skill: 'facts', level: 2, fixed: true,
          prompt: '<span class="lt">3 + 5 = 8</span><br>Which subtraction fact goes with it? 🔊',
          say: 'Three plus five equals eight. Which subtraction fact goes with it?',
          options: [
            { t: '8 − 5 = 3', ok: true },
            { t: '5 − 3 = 2', why: 'This uses 5 and 3, but not the 8. A matching fact uses all three numbers: 3, 5, and 8.' },
            { t: '8 + 3 = 11', why: 'That’s an addition fact, and it uses 11.' },
            { t: '8 − 2 = 6', why: 'This doesn’t use 3 and 5.' },
          ],
          hint: 'A fact family uses the same three numbers.',
          explain: '3, 5, and 8 are a fact family: 3 + 5 = 8, so 8 − 5 = 3.',
        },
        {
          id: 'm1-oa-11', type: 'numberline', domain: 'OA', skill: 'facts', level: 2,
          prompt: 'Start at 9. Jump 4 more. Click where you land. 🔊',
          say: 'Show nine plus four on the number line. Start at nine. Jump four more. Click where you land.',
          min: 0, max: 20, ticks: 20, answer: 13,
          labels: [[0, '0'], [5, '5'], [9, '9'], [10, '10'], [15, '15'], [20, '20']],
          hint: 'Put your finger on 9. Jump: 10, 11, 12, 13.',
          explain: '9 + 4 = 13.',
        },
        {
          id: 'm1-oa-12', type: 'mc', domain: 'OA', skill: 'facts', level: 3, fixed: true,
          prompt: 'Which has the same answer as <b>8 + 6</b>? 🔊',
          say: 'Which has the same answer as 8 plus 6?',
          options: [
            { t: '8 + 2 + 4', ok: true },
            { t: '8 + 2 + 6', why: 'That adds 8 extra in all: 2 + 6. Split the 6 into 2 and 4.' },
            { t: '10 + 6', why: 'You made 8 into 10 by adding 2, so you have to take 2 away from the 6.' },
            { t: '8 + 4', why: 'That’s only 12. Where did the rest of the 6 go?' },
          ],
          hint: 'Make a ten: 8 needs 2 more. Split the 6 into 2 and 4.',
          explain: '8 + 6 = 8 + 2 + 4 = 10 + 4 = 14.',
        },
        {
          id: 'm1-oa-13', type: 'mc', domain: 'OA', skill: 'facts', level: 1, fixed: true,
          prompt: emo('🍎🍎🍎🍎') + ' &nbsp; ' + emo('🍎🍎🍎') + '<br>How many apples in all? 🔊',
          say: 'How many apples are there in all?',
          options: [
            { t: '1', why: 'That’s 4 take away 3. “In all” means put them together.' },
            { t: '6', why: 'Count every apple, touching each one once.' },
            { t: '7', ok: true },
            { t: '8', why: 'Count again: 4 apples and 3 apples.' },
          ],
          explain: '4 apples and 3 apples make 7 apples.',
        },
        {
          id: 'm1-oa-14', type: 'short', domain: 'OA', skill: 'facts', level: 2, format: 'number', answer: ['8'],
          prompt: '<span class="lt">13 − 5 = ?</span><br>Type the answer. 🔊',
          say: 'What is 13 minus 5? Type the answer.',
          hint: 'Take 3 away to get to 10, then 2 more.',
          explain: '13 − 3 = 10, and 10 − 2 = 8. So 13 − 5 = 8.',
        },
        {
          id: 'm1-oa-15', type: 'dropdown', domain: 'OA', skill: 'equations', level: 3,
          prompt: 'Pick the number that makes it true. 🔊',
          say: 'Pick the number that makes it true. Fifteen minus blank equals nine.',
          text: '15 − {0} = 9',
          menus: [{ options: ['4', '5', '6', '24'], answer: 2 }],
          hint: 'Count back from 15 to 9. How many did you count?',
          explain: '15 − 6 = 9, because 9 + 6 = 15.',
        },
        {
          id: 'm1-oa-16', type: 'ms', domain: 'OA', skill: 'facts', level: 2, pick: 2, fixed: true,
          prompt: 'Choose <b>two</b> ways to make 12. 🔊',
          say: 'Choose two ways to make twelve.',
          options: [{ t: '6 + 6', ok: true }, { t: '7 + 4' }, { t: '9 + 3', ok: true }, { t: '10 + 1' }],
          hint: 'Work out each one. Which ones equal 12?',
          explain: '6 + 6 = 12 and 9 + 3 = 12. 7 + 4 = 11 and 10 + 1 = 11.',
        },
        {
          id: 'm1-oa-17', type: 'mc', domain: 'OA', skill: 'word-problems', level: 3, fixed: true,
          prompt: 'Eli has 6 red cars and 3 blue cars. He gives 2 cars to his sister. How many cars does Eli have now? 🔊',
          say: 'Eli has 6 red cars and 3 blue cars. He gives 2 cars to his sister. How many cars does Eli have now?',
          options: [
            { t: '7', ok: true },
            { t: '9', why: '9 is how many he had before he gave some away.' },
            { t: '11', why: 'Giving cars away means take away, not add.' },
            { t: '4', why: 'That’s 6 − 2. Don’t forget the 3 blue cars.' },
          ],
          hint: 'First find how many cars in all. Then take away 2.',
          explain: '6 + 3 = 9 cars. 9 − 2 = 7 cars.',
        },

        // ---------- Number & Operations in Base Ten ----------
        {
          id: 'm1-nbt-01', type: 'mc', domain: 'NBT', skill: 'place-value', level: 1, fixed: true,
          prompt: blocks(2, 4) + '<br>What number do the blocks show? 🔊',
          say: 'What number do the blocks show? Each long block is a ten.',
          options: [
            { t: '6', why: 'Each long rod is worth 10, not 1.' },
            { t: '24', ok: true },
            { t: '42', why: 'Tens come first: 2 tens and 4 ones.' },
            { t: '204', why: '2 tens and 4 ones is written 24. No zero in the middle.' },
          ],
          hint: 'Count the tens: 10, 20. Then count on the ones.',
          explain: '2 tens and 4 ones: 10, 20, 21, 22, 23, 24.',
        },
        {
          id: 'm1-nbt-02', type: 'mc', domain: 'NBT', skill: 'counting', level: 1, fixed: true,
          prompt: '<span class="lt">117, 118, 119, ___</span><br>What number comes next? 🔊',
          say: 'What number comes next? One hundred seventeen, one hundred eighteen, one hundred nineteen.',
          options: [
            { t: '110', why: 'After 9 ones comes a new ten: 119 then 120.' },
            { t: '120', ok: true },
            { t: '200', why: 'Only the tens change, not the hundreds: 119, 120.' },
            { t: '1110', why: 'That would be said “one thousand one hundred ten.” After 119 comes 120.' },
          ],
          explain: '117, 118, 119, 120.',
        },
        {
          id: 'm1-nbt-03', type: 'mc', domain: 'NBT', skill: 'place-value', level: 2, fixed: true,
          prompt: 'Which number has <b>7 tens</b> and <b>3 ones</b>? 🔊',
          say: 'Which number has seven tens and three ones?',
          options: [
            { t: '37', why: 'That’s 3 tens and 7 ones. Tens go first.' },
            { t: '73', ok: true },
            { t: '703', why: '7 tens is 70, not 700.' },
            { t: '10', why: 'That’s 7 + 3. Seven TENS is 70.' },
          ],
          explain: '7 tens is 70, and 3 more is 73.',
        },
        {
          id: 'm1-nbt-04', type: 'dropdown', domain: 'NBT', skill: 'counting', level: 2,
          prompt: 'Choose &lt;, &gt;, or = for each. 🔊',
          say: 'Choose less than, greater than, or equal for each one. 45 blank 54. 80 blank 18.',
          text: '45 {0} 54 &nbsp; and &nbsp; 80 {1} 18',
          menus: [{ options: ['<', '>', '='], answer: 0 }, { options: ['<', '>', '='], answer: 1 }],
          hint: 'Compare the tens first. The open side faces the bigger number.',
          explain: '45 has 4 tens and 54 has 5 tens, so 45 < 54. 80 has 8 tens and 18 has 1 ten, so 80 > 18.',
        },
        {
          id: 'm1-nbt-05', type: 'short', domain: 'NBT', skill: 'tens', level: 2, format: 'number', answer: ['56'],
          prompt: 'What is <b>10 more</b> than 46? Type the answer. 🔊',
          say: 'What is ten more than forty-six? Type the answer.',
          hint: 'Ten more changes the tens digit. The ones stay the same.',
          explain: '46 has 4 tens. One more ten makes 5 tens: 56.',
        },
        {
          id: 'm1-nbt-06', type: 'mc', domain: 'NBT', skill: 'tens', level: 1, fixed: true,
          prompt: '<span class="lt">30 + 40 = ?</span> 🔊',
          say: 'What is thirty plus forty?',
          options: [
            { t: '7', why: '3 tens and 4 tens make 7 TENS, which is 70.' },
            { t: '34', why: 'That just puts the 3 and 4 side by side.' },
            { t: '70', ok: true },
            { t: '340', why: 'Count by tens: 30, then 40 more: 40, 50, 60, 70.' },
          ],
          explain: '3 tens + 4 tens = 7 tens = 70.',
        },
        {
          id: 'm1-nbt-07', type: 'mc', domain: 'NBT', skill: 'tens', level: 3, fixed: true,
          prompt: '<span class="lt">36 + 20 = ?</span> 🔊',
          say: 'What is thirty-six plus twenty?',
          options: [
            { t: '38', why: '20 is 2 TENS, not 2 ones.' },
            { t: '56', ok: true },
            { t: '16', why: 'That’s 36 take away 20. This is plus.' },
            { t: '236', why: 'Add the tens: 3 tens + 2 tens = 5 tens.' },
          ],
          hint: 'Count on by tens from 36: 46, 56.',
          explain: '36 + 20: 36, 46, 56.',
        },
        {
          id: 'm1-nbt-08', type: 'short', domain: 'NBT', skill: 'tens', level: 3, format: 'number', answer: ['40'],
          prompt: '<span class="lt">70 − 30 = ?</span><br>Type the answer. 🔊',
          say: 'What is seventy minus thirty? Type the answer.',
          hint: '7 tens take away 3 tens.',
          explain: '7 tens − 3 tens = 4 tens = 40.',
        },
        {
          id: 'm1-nbt-09', type: 'drag', domain: 'NBT', skill: 'counting', level: 2, cap: 1, layout: 'row',
          prompt: 'Put the numbers in order from <b>smallest</b> to <b>largest</b>. 🔊',
          say: 'Put the numbers in order from smallest to largest. 61. 16. 60. 19.',
          zones: ['smallest', 'next', 'next', 'largest'],
          tokens: [{ t: '16', zone: 0 }, { t: '19', zone: 1 }, { t: '60', zone: 2 }, { t: '61', zone: 3 }],
          hint: 'Look at the tens first. Numbers with 1 ten are smaller than numbers with 6 tens.',
          explain: '16, 19, 60, 61.',
        },
        {
          id: 'm1-nbt-10', type: 'mc', domain: 'NBT', skill: 'place-value', level: 3, fixed: true,
          prompt: 'Which number is the same as <b>5 tens</b> and <b>12 ones</b>? 🔊',
          say: 'Which number is the same as five tens and twelve ones?',
          options: [
            { t: '512', why: 'You can’t just write the 5 and the 12 side by side. 12 ones is 1 ten and 2 ones.' },
            { t: '17', why: 'That’s 5 + 12. Five TENS is 50.' },
            { t: '52', why: 'Don’t forget: 12 ones has another ten inside it.' },
            { t: '62', ok: true },
          ],
          hint: '12 ones = 1 ten and 2 ones. How many tens is that in all?',
          explain: '12 ones is 1 ten and 2 ones. 5 tens + 1 ten = 6 tens, plus 2 ones: 62.',
        },
        {
          id: 'm1-nbt-11', type: 'mc', domain: 'NBT', skill: 'tens', level: 2, fixed: true,
          prompt: 'What is <b>10 less</b> than 58? 🔊',
          say: 'What is ten less than fifty-eight?',
          options: [
            { t: '48', ok: true },
            { t: '57', why: 'That’s 1 less. Ten less changes the tens digit.' },
            { t: '68', why: 'That’s 10 MORE.' },
            { t: '18', why: '58 has 5 tens. Ten less leaves 4 tens.' },
          ],
          explain: '5 tens − 1 ten = 4 tens. 58 → 48.',
        },
        {
          id: 'm1-nbt-12', type: 'highlight', domain: 'NBT', skill: 'counting', level: 1, pick: 1,
          prompt: emo('🚌') + ' ← front of the line<br>These children are lined up to get on the bus. Click the child who is <b>fourth</b> in line. 🔊',
          say: 'These children are lined up to get on the bus. The bus is at the front. Click the child who is fourth in line.',
          sentences: ['🧒', '👧', '👦', '🧑', '👩'],
          answer: [3],
          hint: 'Start at the bus: first, second, third, fourth.',
          explain: 'Counting from the bus: first, second, third, fourth.',
        },

        // ---------- Measurement & Data ----------
        {
          id: 'm1-md-01', type: 'mc', domain: 'MD', skill: 'time', level: 1, fixed: true,
          prompt: clock(3, 0) + '<br>What time does the clock show? 🔊',
          say: 'What time does the clock show?',
          options: [
            { t: '3:00', ok: true },
            { t: '12:03', why: 'The long hand on the 12 means o’clock. The short hand tells the hour.' },
            { t: '3:30', why: 'At 3:30 the long hand points to the 6.' },
            { t: '4:00', why: 'The short hand points right at the 3.' },
          ],
          hint: 'The short hand tells the hour. The long hand on the 12 means “o’clock.”',
          explain: 'The short hand is on 3 and the long hand is on 12: 3 o’clock.',
        },
        {
          id: 'm1-md-02', type: 'clock', domain: 'MD', skill: 'time', level: 2,
          prompt: 'Set the clock to show <b>half past 7</b> (7:30). 🔊',
          say: 'Set the clock to show half past seven. Seven thirty.',
          answer: { h: 7, m: 30 },
          hint: 'Half past: the long hand points to the 6. The short hand is halfway between 7 and 8.',
          explain: 'At 7:30 the long hand is on the 6, and the short hand is halfway between the 7 and the 8.',
        },
        {
          id: 'm1-md-03', type: 'mc', domain: 'MD', skill: 'measure', level: 1, fixed: true,
          prompt: ribbons + '<br>Which ribbon is the <b>longest</b>? 🔊',
          say: 'Which ribbon is the longest? A, B, or C?',
          options: [
            { t: 'A', why: 'Ribbon A is longer than C, but not the longest.' },
            { t: 'B', ok: true },
            { t: 'C', why: 'Ribbon C is the shortest.' },
          ],
          explain: 'All the ribbons start at the same place, and B goes the farthest.',
        },
        {
          id: 'm1-md-04', type: 'mc', domain: 'MD', skill: 'measure', level: 2, fixed: true,
          prompt: clipMeasure(5) + '<br>How many paper clips long is the crayon? 🔊',
          say: 'How many paper clips long is the crayon?',
          options: [
            { t: '4', why: 'Count every paper clip under the crayon.' },
            { t: '5', ok: true },
            { t: '6', why: 'Count again, touching each clip once.' },
            { t: '10', why: 'Count the paper clips, not the loops inside them.' },
          ],
          explain: 'The crayon is as long as 5 paper clips.',
        },
        {
          id: 'm1-md-05', type: 'mc', domain: 'MD', skill: 'data', level: 1, fixed: true,
          prompt: fruitGraph + 'Which fruit got the <b>most</b> votes? 🔊',
          say: 'Look at the picture graph about favorite fruit. Which fruit got the most votes?',
          options: [
            { t: emo('🍎') + ' Apple', why: 'Apple has 4. Look for the longest row.' },
            { t: emo('🍌') + ' Banana', why: 'Banana has the fewest.' },
            { t: emo('🍇') + ' Grapes', ok: true },
          ],
          explain: 'Grapes has the longest row: 5 votes.',
        },
        {
          id: 'm1-md-06', type: 'mc', domain: 'MD', skill: 'data', level: 2, fixed: true,
          prompt: fruitGraph + 'How many <b>more</b> children chose grapes than bananas? 🔊',
          say: 'Look at the picture graph about favorite fruit. How many more children chose grapes than bananas?',
          options: [
            { t: '2', why: '2 is how many chose bananas.' },
            { t: '3', ok: true },
            { t: '5', why: '5 is how many chose grapes.' },
            { t: '7', why: 'That’s 5 + 2. “How many more” means find the difference.' },
          ],
          hint: 'Grapes 5, bananas 2. How many extra grapes?',
          explain: '5 − 2 = 3 more children chose grapes.',
        },
        {
          id: 'm1-md-07', type: 'mc', domain: 'MD', skill: 'data', level: 3, fixed: true,
          prompt: fruitGraph + 'How many children voted <b>in all</b>? 🔊',
          say: 'Look at the picture graph about favorite fruit. How many children voted in all?',
          options: [
            { t: '3', why: 'There are 3 kinds of fruit. Count every vote.' },
            { t: '5', why: 'That’s only the grapes row.' },
            { t: '9', why: 'Check each row again: 4, 2, and 5.' },
            { t: '11', ok: true },
          ],
          hint: 'Add all three rows.',
          explain: '4 + 2 + 5 = 11 children.',
        },
        {
          id: 'm1-md-08', type: 'bargraph', domain: 'MD', skill: 'data', level: 2,
          prompt: 'Make a bar graph: <b>Red 3, Blue 5, Green 2</b>. 🔊',
          say: 'Make a bar graph. Red, 3. Blue, 5. Green, 2. Click in each bar’s column at the right height.',
          title: 'Favorite Color', yLabel: 'Children',
          categories: ['Red', 'Blue', 'Green'],
          max: 6, step: 1, answer: [3, 5, 2],
          hint: 'Click in each bar’s column at the right number.',
          explain: 'The Red bar goes to 3, Blue to 5, and Green to 2.',
        },
        {
          id: 'm1-md-09', type: 'mc', domain: 'MD', skill: 'measure', level: 3, fixed: true,
          prompt: 'The rope is longer than the ribbon. The ribbon is longer than the string. Which is the <b>longest</b>? 🔊',
          say: 'The rope is longer than the ribbon. The ribbon is longer than the string. Which is the longest? The rope, the ribbon, or the string?',
          options: [
            { t: 'the rope', ok: true },
            { t: 'the ribbon', why: 'The rope is longer than the ribbon.' },
            { t: 'the string', why: 'The string is shorter than the ribbon, so it’s the shortest.' },
          ],
          hint: 'Put them in order: string, ribbon, rope.',
          explain: 'Rope > ribbon > string, so the rope is the longest.',
        },
        {
          id: 'm1-md-10', type: 'mc', domain: 'MD', skill: 'time', level: 2, fixed: true,
          prompt: clock(9, 30) + '<br>What time does the clock show? 🔊',
          say: 'What time does the clock show?',
          options: [
            { t: '9:00', why: 'At 9:00 the long hand points to the 12.' },
            { t: '9:30', ok: true },
            { t: '10:30', why: 'The short hand hasn’t reached the 10 yet, so it’s still 9-something.' },
            { t: '6:45', why: 'The short hand tells the hour, and it’s between 9 and 10.' },
          ],
          hint: 'The long hand on the 6 means half past.',
          explain: 'The long hand is on the 6 (30 minutes) and the short hand is between 9 and 10: 9:30, half past 9.',
        },

        // ---------- Geometry ----------
        {
          id: 'm1-g-01', type: 'mc', domain: 'G', skill: 'shapes', level: 1, fixed: true,
          prompt: 'Which shape is a <b>triangle</b>? 🔊',
          say: 'Which shape is a triangle?',
          options: [
            { t: shape('square'), why: 'That’s a square. It has 4 sides.' },
            { t: shape('triangle'), ok: true },
            { t: shape('circle'), why: 'That’s a circle. It has no straight sides.' },
            { t: shape('hexagon'), why: 'That’s a hexagon. It has 6 sides.' },
          ],
          explain: 'A triangle has 3 straight sides and 3 corners.',
        },
        {
          id: 'm1-g-02', type: 'mc', domain: 'G', skill: 'shapes', level: 2, fixed: true,
          prompt: 'Which shape is cut into <b>halves</b>? 🔊',
          say: 'Which shape is cut into halves? Halves are two equal parts.',
          options: [
            { t: cut.rectUnequal2, why: 'It has 2 parts, but they aren’t the same size. Halves must be equal.' },
            { t: cut.circleHalves, ok: true },
            { t: cut.circleFourths, why: 'That’s 4 equal parts: fourths.' },
            { t: cut.rectThirds, why: 'That’s 3 equal parts.' },
          ],
          hint: 'Halves: 2 parts that are exactly the same size.',
          explain: 'The circle is cut into 2 equal parts, so each part is one half.',
        },
        {
          id: 'm1-g-03', type: 'mc', domain: 'G', skill: 'shapes', level: 2, fixed: true,
          prompt: shape('hexagon') + '<br>How many sides does this shape have? 🔊',
          say: 'How many sides does this shape have?',
          options: [
            { t: '4', why: 'Count again, touching each side once.' },
            { t: '5', why: 'Try putting a finger on one side and going all the way around.' },
            { t: '6', ok: true },
            { t: '8', why: 'Count the straight sides once each.' },
          ],
          explain: 'This hexagon has 6 sides.',
        },
        {
          id: 'm1-g-04', type: 'mc', domain: 'G', skill: 'shapes', level: 3, fixed: true,
          prompt: 'Which shape is cut into <b>fourths</b>? 🔊',
          say: 'Which shape is cut into fourths? Fourths are four equal parts, also called quarters.',
          options: [
            { t: cut.rectUnequal4, why: 'It has 4 parts, but they aren’t the same size.' },
            { t: cut.rectHalves, why: 'That’s 2 equal parts: halves.' },
            { t: cut.rectFourths, ok: true },
            { t: cut.rectThirds, why: 'That’s 3 equal parts.' },
          ],
          hint: 'Fourths: 4 parts that are all the same size.',
          explain: 'The rectangle is cut into 4 equal parts. Each part is one fourth, or one quarter.',
        },
        {
          id: 'm1-g-05', type: 'ms', domain: 'G', skill: 'shapes', level: 2, pick: 2, fixed: true,
          prompt: 'Choose <b>two</b> shapes with 4 sides. 🔊',
          say: 'Choose two shapes that have four sides.',
          options: [{ t: shape('rectangle'), ok: true }, { t: shape('triangle') }, { t: shape('trapezoid'), ok: true }, { t: shape('pentagon') }],
          hint: 'Count the sides on each shape.',
          explain: 'The rectangle and the trapezoid each have 4 sides. The triangle has 3, and the pentagon has 5.',
        },
        {
          id: 'm1-g-06', type: 'mc', domain: 'G', skill: 'shapes', level: 3, fixed: true,
          prompt: 'Which is <b>always</b> true about a square? 🔊',
          say: 'Which is always true about a square? It has 4 sides that are the same length. It is blue. It is big. It has 3 corners.',
          options: [
            { t: 'It has 4 sides that are the same length.', ok: true },
            { t: 'It is blue.', why: 'A square can be any color.' },
            { t: 'It is big.', why: 'A square can be any size.' },
            { t: 'It has 3 corners.', why: 'A square has 4 corners.' },
          ],
          hint: 'Color and size don’t change what shape it is.',
          explain: 'Every square has 4 equal sides and 4 square corners, no matter its color or size.',
        },
      ],
    },

    ela: {
      domains: {
        PA: 'Phonological Awareness',
        PH: 'Phonics & Word Recognition',
        V: 'Vocabulary',
        C: 'Comprehension',
      },
      items: [
        // ---------- Vocabulary (listening, like aimswebPlus Auditory Vocabulary) ----------
        {
          id: 'e1-v-01', type: 'mc', domain: 'V', skill: 'vocabulary', level: 1, fixed: true,
          prompt: 'Listen 🔊 Click the picture that matches the word.',
          say: 'Kite. Click the picture of a kite.',
          options: [
            { t: emo('🎈'), why: 'That’s a balloon. Listen again: kite.' },
            { t: emo('🦋'), why: 'That’s a butterfly. A kite flies on a string.' },
            { t: emo('🪁'), ok: true },
            { t: emo('⛵'), why: 'That’s a sailboat.' },
          ],
          explain: 'A kite flies in the wind on a long string.',
        },
        {
          id: 'e1-v-02', type: 'mc', domain: 'V', skill: 'vocabulary', level: 1, fixed: true,
          prompt: 'Listen 🔊 Click the picture that matches the word.',
          say: 'Hammer. Click the picture of a hammer.',
          options: [
            { t: emo('🔨'), ok: true },
            { t: emo('🪚'), why: 'That’s a saw. It cuts wood.' },
            { t: emo('🔧'), why: 'That’s a wrench. It turns bolts.' },
            { t: emo('✂️'), why: 'Those are scissors.' },
          ],
          explain: 'A hammer bangs in nails.',
        },
        {
          id: 'e1-v-03', type: 'mc', domain: 'V', skill: 'vocabulary', level: 2, fixed: true,
          prompt: 'Which one is a vegetable? 🔊',
          say: 'Which one is a vegetable?',
          options: [
            { t: emo('🍎'), why: 'An apple is a fruit.' },
            { t: emo('🍪'), why: 'A cookie is a treat, not a vegetable.' },
            { t: emo('🧀'), why: 'Cheese is made from milk.' },
            { t: emo('🥕'), ok: true },
          ],
          explain: 'A carrot is a vegetable. It grows in the ground.',
        },
        {
          id: 'e1-v-04', type: 'mc', domain: 'V', skill: 'vocabulary', level: 2, fixed: true,
          prompt: 'Which one is an insect? 🔊',
          say: 'Which one is an insect?',
          options: [
            { t: emo('🐦'), why: 'A bird has feathers and two legs. Insects have six legs.' },
            { t: emo('🐞'), ok: true },
            { t: emo('🐟'), why: 'A fish lives in water and has fins.' },
            { t: emo('🐸'), why: 'A frog is not an insect. It has four legs.' },
          ],
          explain: 'A ladybug is an insect. Insects have six legs.',
        },
        {
          id: 'e1-v-05', type: 'mc', domain: 'V', skill: 'vocabulary', level: 3, fixed: true,
          prompt: 'Which one is furniture? 🔊',
          say: 'Furniture is something in a house that you sit on, sleep on, or put things on. Which one is furniture?',
          options: [
            { t: emo('🍌'), why: 'A banana is food.' },
            { t: emo('🚗'), why: 'A car is something you ride in.' },
            { t: emo('🪑'), ok: true },
            { t: emo('👟'), why: 'A shoe is something you wear.' },
          ],
          explain: 'A chair is furniture.',
        },
        {
          id: 'e1-v-06', type: 'mc', domain: 'V', skill: 'vocabulary', level: 3, fixed: true,
          prompt: 'Which animal is <b>nocturnal</b>? 🔊',
          say: 'Nocturnal means awake at night. Which animal is nocturnal?',
          options: [
            { t: emo('🐔'), why: 'Chickens sleep at night and wake up early.' },
            { t: emo('🐝'), why: 'Bees are busy in the daytime.' },
            { t: emo('🐄'), why: 'Cows are awake in the daytime.' },
            { t: emo('🦉'), ok: true },
          ],
          explain: 'Owls hunt at night, so they are nocturnal.',
        },

        // ---------- Phonological awareness ----------
        {
          id: 'e1-pa-01', type: 'mc', domain: 'PA', skill: 'phonemes', level: 1, fixed: true,
          prompt: 'Which picture rhymes with <b>cake</b>? 🔊',
          say: 'Which picture rhymes with cake? Cat. Cookie. Snake. Car.',
          options: [
            { t: emo('🐱'), why: 'Cat starts like cake, but it doesn’t rhyme. Rhymes sound the same at the END.' },
            { t: emo('🍪'), why: 'Cookie starts like cake, but it doesn’t rhyme.' },
            { t: emo('🐍'), ok: true },
            { t: emo('🚗'), why: 'Car starts like cake, but it doesn’t rhyme.' },
          ],
          explain: 'Cake and snake both end with “ake.”',
        },
        {
          id: 'e1-pa-02', type: 'mc', domain: 'PA', skill: 'phonemes', level: 1, fixed: true,
          prompt: 'Which picture starts with the same sound as <b>sun</b>? 🔊',
          say: 'Which picture starts with the same sound as sun? Fish. Sock. Dog. Moon.',
          options: [
            { t: emo('🐟'), why: 'Fish starts with /f/. Sun starts with /s/.' },
            { t: emo('🧦'), ok: true },
            { t: emo('🐶'), why: 'Dog starts with /d/.' },
            { t: emo('🌙'), why: 'Moon starts with /m/.' },
          ],
          explain: 'Sun and sock both start with /s/.',
        },
        {
          id: 'e1-pa-03', type: 'mc', domain: 'PA', skill: 'phonemes', level: 1, fixed: true,
          prompt: 'Which picture starts with the same sound as <b>ball</b>? 🔊',
          say: 'Which picture starts with the same sound as ball? Cat. Fish. Bear. Apple.',
          options: [
            { t: emo('🐱'), why: 'Cat starts with /k/. Ball starts with /b/.' },
            { t: emo('🐟'), why: 'Fish starts with /f/.' },
            { t: emo('🐻'), ok: true },
            { t: emo('🍎'), why: 'Apple starts with /a/.' },
          ],
          explain: 'Ball and bear both start with /b/.',
        },
        {
          id: 'e1-pa-04', type: 'mc', domain: 'PA', skill: 'phonemes', level: 2, fixed: true,
          prompt: 'Which picture <b>ends</b> with the same sound as <b>cat</b>? 🔊',
          say: 'Which picture ends with the same sound as cat? Pig. Hat. Fish. Moon.',
          options: [
            { t: emo('🐷'), why: 'Pig ends with /g/. Cat ends with /t/.' },
            { t: emo('🎩'), ok: true },
            { t: emo('🐟'), why: 'Fish ends with /sh/.' },
            { t: emo('🌙'), why: 'Moon ends with /n/.' },
          ],
          explain: 'Cat and hat both end with /t/.',
        },
        {
          id: 'e1-pa-05', type: 'mc', domain: 'PA', skill: 'phonemes', level: 3, fixed: true,
          prompt: 'How many sounds do you hear in <b>fish</b>? 🔊',
          say: 'How many sounds do you hear in the word fish?',
          options: [
            { t: '2', why: 'Say it slowly and tap a finger for each sound: f… i… sh.' },
            { t: '3', ok: true },
            { t: '4', why: 's and h together make ONE sound, /sh/.' },
            { t: '5', why: 'Fish has only 4 letters, and s-h makes one sound.' },
          ],
          explain: 'f… i… sh — three sounds. The letters s and h work together to make one sound.',
        },
        {
          id: 'e1-pa-06', type: 'drag', domain: 'PA', skill: 'phonemes', level: 2,
          prompt: 'Sort the pictures by their first sound. 🔊',
          say: 'Sort the pictures. Put pictures that start like bee on one side, and pictures that start like monkey on the other. Bear. Moon. Ball. Mouse. Bus. Milk.',
          zones: ['Starts like 🐝 bee', 'Starts like 🐵 monkey'],
          tokens: [
            { t: emo('🐻'), zone: 0 }, { t: emo('🌙'), zone: 1 }, { t: emo('⚽'), zone: 0 },
            { t: emo('🐭'), zone: 1 }, { t: emo('🚌'), zone: 0 }, { t: emo('🥛'), zone: 1 },
          ],
          hint: 'Say each picture’s name. Listen to the very first sound.',
          explain: 'Bear, ball, and bus start with /b/. Moon, mouse, and milk start with /m/.',
        },
        {
          id: 'e1-pa-07', type: 'highlight', domain: 'PA', skill: 'phonemes', level: 2, pick: 1,
          prompt: 'Click the word that rhymes with <b>pig</b>. 🔊',
          say: 'Click the word that rhymes with pig.',
          sentences: ['big', 'pan', 'top', 'sun'],
          answer: [0],
          explain: 'Pig and big both end with “ig.”',
        },

        // ---------- Phonics: letter names & sounds ----------
        {
          id: 'e1-ph-01', type: 'mc', domain: 'PH', skill: 'letter-names', level: 1, fixed: true,
          prompt: 'Click the letter <b>b</b>. 🔊',
          say: 'Click the lowercase letter b.',
          options: [
            { t: lt('d'), why: 'That’s d — b’s look-alike. In b, the bat comes first, then the ball.' },
            { t: lt('b'), ok: true },
            { t: lt('p'), why: 'That’s p. Its line goes down below the others.' },
            { t: lt('q'), why: 'That’s q.' },
          ],
          explain: 'b: the line (bat) comes first, then the circle (ball).',
        },
        {
          id: 'e1-ph-02', type: 'mc', domain: 'PH', skill: 'letter-names', level: 1, fixed: true,
          prompt: 'Click the capital letter <b>G</b>. 🔊',
          say: 'Click the capital letter G.',
          options: [
            { t: lt('C'), why: 'That’s C. G has a little shelf inside.' },
            { t: lt('O'), why: 'That’s O, a full circle.' },
            { t: lt('G'), ok: true },
            { t: lt('Q'), why: 'That’s Q. It has a tail.' },
          ],
          explain: 'Capital G looks like a C with a little shelf.',
        },
        {
          id: 'e1-ph-03', type: 'mc', domain: 'PH', skill: 'letter-sounds', level: 1, fixed: true,
          prompt: 'Which letter makes the <b>first</b> sound in <b>mop</b>? 🔊',
          say: 'Which letter makes the first sound you hear in mop?',
          options: [
            { t: lt('n'), why: 'n says /n/. Mop starts with /m/.' },
            { t: lt('w'), why: 'w says /w/. It looks like an upside-down m!' },
            { t: lt('m'), ok: true },
            { t: lt('p'), why: 'p is the LAST sound in mop.' },
          ],
          explain: 'Mop starts with /m/, the sound m makes.',
        },
        {
          id: 'e1-ph-04', type: 'mc', domain: 'PH', skill: 'letter-sounds', level: 2, fixed: true,
          prompt: 'Which letter makes the <b>middle</b> sound in <b>hen</b>? 🔊',
          say: 'Which letter makes the middle sound you hear in hen?',
          options: [
            { t: lt('a'), why: 'a says /a/ like apple. Hen has /e/ like egg.' },
            { t: lt('e'), ok: true },
            { t: lt('i'), why: 'i says /i/ like insect. Listen again: h-e-n.' },
            { t: lt('u'), why: 'u says /u/ like umbrella.' },
          ],
          explain: 'Hen has the short e sound, like egg.',
        },
        {
          id: 'e1-ph-05', type: 'mc', domain: 'PH', skill: 'letter-sounds', level: 3, fixed: true,
          prompt: 'Which letters make the <b>first</b> sound in <b>ship</b>? 🔊',
          say: 'Which letters make the first sound you hear in ship?',
          options: [
            { t: lt('s'), why: 's alone says /s/, like snake. Ship starts with /sh/.' },
            { t: lt('ch'), why: 'ch says /ch/, like chip.' },
            { t: lt('sh'), ok: true },
            { t: lt('th'), why: 'th says /th/, like thumb.' },
          ],
          explain: 's and h together say /sh/ — “shh!”',
        },

        // ---------- Phonics: decoding & sight words ----------
        {
          id: 'e1-ph-06', type: 'mc', domain: 'PH', skill: 'decoding', level: 2, fixed: true,
          prompt: emo('🐷') + '<br>Which word matches the picture? 🔊',
          say: 'Which word matches the picture?',
          options: [
            { t: lt('pin'), why: 'Pin ends with n. Check the last letter.' },
            { t: lt('big'), why: 'Big starts with b. Check the first letter.' },
            { t: lt('pig'), ok: true },
            { t: lt('dig'), why: 'Dig starts with d.' },
          ],
          hint: 'Say the picture’s name slowly. Check the first, middle, and last letters.',
          explain: 'p-i-g spells pig.',
        },
        {
          id: 'e1-ph-07', type: 'mc', domain: 'PH', skill: 'decoding', level: 2, fixed: true,
          prompt: emo('🛏️') + '<br>Which word matches the picture? 🔊',
          say: 'Which word matches the picture?',
          options: [
            { t: lt('bad'), why: 'Bad has the /a/ sound. Bed has /e/.' },
            { t: lt('bed'), ok: true },
            { t: lt('red'), why: 'Red starts with r.' },
            { t: lt('bud'), why: 'Bud has the /u/ sound.' },
          ],
          hint: 'Listen to the middle sound: b… e… d.',
          explain: 'b-e-d spells bed.',
        },
        {
          id: 'e1-ph-08', type: 'mc', domain: 'PH', skill: 'decoding', level: 3, fixed: true,
          prompt: emo('🦊') + '<br>Which word matches the picture? 🔊',
          say: 'Which word matches the picture?',
          options: [
            { t: lt('box'), why: 'Box starts with b.' },
            { t: lt('fix'), why: 'Fix has the /i/ sound. Fox has /o/.' },
            { t: lt('fog'), why: 'Fog ends with g. Fox ends with x.' },
            { t: lt('fox'), ok: true },
          ],
          hint: 'Check every letter: first, middle, and last.',
          explain: 'f-o-x spells fox.',
        },
        {
          id: 'e1-sw-01', type: 'mc', domain: 'PH', skill: 'sight-words', level: 1, fixed: true,
          prompt: 'Click the word <b>the</b>. 🔊',
          say: 'Click the word: the.',
          options: [
            { t: lt('then'), why: 'That says “then.” It has an n at the end.' },
            { t: lt('the'), ok: true },
            { t: lt('they'), why: 'That says “they.”' },
            { t: lt('she'), why: 'That says “she.”' },
          ],
          explain: 't-h-e spells “the.”',
        },
        {
          id: 'e1-sw-02', type: 'mc', domain: 'PH', skill: 'sight-words', level: 2, fixed: true,
          prompt: 'Click the word you hear. 🔊',
          say: 'Click the word: said.',
          options: [
            { t: lt('sad'), why: 'That says “sad.” Said has an i in it.' },
            { t: lt('says'), why: 'That says “says.”' },
            { t: lt('said'), ok: true },
            { t: lt('sid'), why: 'That isn’t a word.' },
          ],
          explain: 's-a-i-d spells “said.” It’s a tricky word to remember by heart.',
        },
        {
          id: 'e1-sw-03', type: 'mc', domain: 'PH', skill: 'sight-words', level: 2, fixed: true,
          prompt: 'Click the word you hear. 🔊',
          say: 'Click the word: was.',
          options: [
            { t: lt('saw'), why: 'That says “saw” — the same letters backward!' },
            { t: lt('was'), ok: true },
            { t: lt('wax'), why: 'That says “wax.”' },
            { t: lt('as'), why: 'That says “as.”' },
          ],
          explain: 'w-a-s spells “was.” Saw is was backward — tricky!',
        },

        // ---------- Comprehension ----------
        {
          id: 'e1-c-01', type: 'mc', domain: 'C', skill: 'comprehension', level: 2, fixed: true,
          prompt: '<span class="lt">The cat sat on the mat.</span><br>Where did the cat sit? 🔊',
          say: 'Read the sentence. Where did the cat sit?',
          options: [
            { t: 'on the hat', why: 'Look again: the cat sat on the m-a-t.' },
            { t: 'on the mat', ok: true },
            { t: 'in the box', why: 'The sentence doesn’t say box.' },
            { t: 'on the dog', why: 'The sentence doesn’t say dog.' },
          ],
          explain: '“The cat sat on the mat.”',
        },
        {
          id: 'e1-c-02', type: 'mc', domain: 'C', skill: 'comprehension', level: 3, fixed: true,
          prompt: '<span class="lt">Sam has a red hat. He lost it. Then he found it in his bed.</span><br>Where was the hat? 🔊',
          say: 'Read the story. Where was the hat?',
          options: [
            { t: 'on his head', why: 'He lost it, so it wasn’t on his head.' },
            { t: 'in the car', why: 'The story doesn’t say car.' },
            { t: 'at school', why: 'The story doesn’t say school.' },
            { t: 'in his bed', ok: true },
          ],
          explain: '“Then he found it in his bed.”',
        },
        {
          id: 'e1-c-03', type: 'dropdown', domain: 'C', skill: 'comprehension', level: 2,
          prompt: 'Pick the word that makes sense. 🔊',
          say: 'Pick the word that makes sense. The dog can blank.',
          text: 'The dog can {0}.',
          menus: [{ options: ['red', 'run', 'the'], answer: 1 }],
          explain: '“The dog can run.” makes sense.',
        },
      ],
    },
  });
})();
