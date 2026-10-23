// Test Day Trainer — Grade 1 content pack (reading only).
// Built for aimswebPlus-style early literacy screening (and i-Ready K–1 reading):
//   - `fluency`: word lists for the one-minute, grown-up-scored drills (Letter Naming,
//     Letter Word Sounds, Nonsense Words, Word Reading). Pages are generated from these.
//   - `ela.items`: read-aloud questions (phonemic awareness, phonics, sight words,
//     vocabulary, comprehension). Each item's `say` is what the app speaks aloud.
// All items are original. Schema: see content/README.md.

(function () {
  const emo = e => `<span class="emo">${e}</span>`;
  const lt = l => `<span class="lt">${l}</span>`;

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
      ],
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
      note: 'The Reading Fluency drills follow the official aimswebPlus directions, timing, scoring rules, stopping rules, and test sizes. Every page, word list, picture, and story is original, generated or written for this app, so none are copies of real test forms. The read-aloud practice questions are original and modeled on how K–1 screeners work (spoken questions, picture answers), not on specific i-Ready items.',
      items: [
        { t: 'aimswebPlus Early Literacy Administration and Scoring Guide, Grades K–1 (Pearson, 2021)', url: 'https://www.pearsonassessments.com/content/dam/school/global/clinical/us/assets/aimsweb/aimswebplus-early-literacy-administration-and-scoring-guide.pdf', what: 'what each measure asks, the 1-minute timing, the 3-second rule, scoring and stopping rules, maximum scores (Letter Names 100, Letter Word Sounds 75, Phoneme Segmentation 49, Auditory Vocabulary 25, Nonsense Words 218–220, Word Reading 99), and which seasons each is given' },
        { t: 'aimswebPlus Development Manual (Pearson)', url: 'https://app.aimswebplus.com/help/fo_help/Content/Resources/PDF%27s/Guides%20and%20Manuals/aimswebPlus%20Development%20Manual.pdf', what: 'how the forms are built: Letter Word Sounds word boxes stacked top to bottom; Phoneme Segmentation about 73% three-sound and 27% four-sound words, about a third with digraphs and a quarter with blends; 99 words per Word Reading form' },
        { t: 'Not checked against real forms', what: 'the guide’s sample pages are images, so page layouts are close but not exact; scores aren’t normed, so use her school report for percentiles' },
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
