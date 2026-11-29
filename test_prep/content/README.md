# Test Day Trainer — content packs

Each grade's questions live in their own file (`grade4.js`, `grade5.js`, …). The app
(`../test-day-trainer.html`) never needs to change to add a grade.

## Adding a grade

1. Copy `grade4.js` to `gradeN.js` and change `grade: N`.
2. Set `calculator: true` for grades 6–8. Mark individual no-calculator items with `calc: false`.
   (Forward Exam: no calculator in grades 3–5; grades 6–8 mix calculator and non-calculator items.)
3. Replace the passages and items.
4. Add `<script src="content/gradeN.js"></script>` next to the grade 4 line in `test-day-trainer.html`.
5. Run `node test_prep/content/validate.js` from the repo root. It confirms every answer key
   grades correctly through the real engine and catches schema mistakes.
6. Switch grades in the app under **Grown-ups → Grade content**. Progress is tracked per grade.

## Pack shape

```js
TDT.registerPack({
  grade: 4,
  calculator: false,
  math: { domains: { OA: 'Operations & Algebraic Thinking', ... }, items: [ ... ] },
  ela:  { domains: { RL: 'Reading: Literature', ... }, passages: [ ... ], items: [ ... ] },
});
```

**Skills** (drive the Study Coach): a catalog at the top of the pack, plus a `skill` tag on every item.

```js
skills: {
  'time': { subject: 'math', name: 'Time & elapsed time', tool: 'clock' },
  'main-idea': { subject: 'ela', name: 'Main idea, theme & lesson' },
},
```

`tool` is optional. It links a related app elsewhere in this repo, using a key from `TOOLS` in
`test-day-trainer.html` (`clock`, `telescope`, `blocks`, `multdiv`, `fracline`, `fracshapes`,
`graphs`, `story`, and the fraction quiz topics `fqcompare`, `fqequiv`, `fqline`, `fqname`). When you add a new app to the repo, add it to `TOOLS` so the coach can suggest it. A skill
counts as **going well** at 80% or better over its last 10 answers (with at least 3 answers), and as
**brush up** below 70% (with at least 2 answers).

**Young readers (K–2):** packs may include only one subject. Set `young: true` for the simpler
home screen and Calm Start, and `readAloud: true` to speak every question automatically. Give each
item a `say` string, which is exactly what a teacher would read aloud, including the names of the
pictures in order. Set `fixed: true` on choice items so the pictures stay in that spoken order.

**Reading fluency** (`fluency`): one-minute, grown-up-scored drills modeled on aimswebPlus early
literacy. Pages are generated from the word lists, so they are never copies of official forms.

```js
fluency: {
  measures: [{ id: 'lwsf', note: 'Grade 1 fall screener.' }, { id: 'lnf' }, { id: 'nwf' }, { id: 'wrf' }],
  cvcWords: ['cat', 'dog', ...],   // short-vowel CVC words: Letter Word Sounds boxes, chunks, cards
  sightWords: ['the', 'said', ...], // Word Reading Fluency (60 per page) and Sound Cards
  avoid: ['bat', 'fun', ...],       // real words the Nonsense Word page must never show
},
```

Measure ids:
- One-minute pages: `lnf` Letter Naming, `lwsf` Letter Word Sounds, `nwf` Nonsense Words, and `wrf` Word Reading.
- `ps` Phoneme Segmentation (untimed). Needs `psWords`, e.g. `'ship: sh i p'`, with at least 11
  three-sound and 4 four-sound words. Each form uses 15 words worth 49 sounds.
- `av` Auditory Vocabulary (untimed, the child taps pictures). Needs `avWords`, e.g.
  `['kite', '🪁', 'noun', 2]`. Use at least 4 words of each kind (`noun`, `verb`, `describing`),
  since wrong choices come from the same kind, and no two words may share a picture. Each form is
  25 pages, easier words first.
- `orf` Oral Reading Fluency. Needs `stories: [{ id, title, text }]`, with at least 2 stories and
  blank lines between paragraphs. Screening style reads two different stories and averages the scores.

Math measures (they appear under the **Math** tab as **Math Fluency**; pages are generated, so they
need no word lists):
- `ncfp` Number Comparison Fluency–Pairs (grade 1): 50 pairs, she says the larger number. One minute, grown-up scored.
- `mff1` Math Facts Fluency–1 Digit (grade 1): 40 facts within 0–10. One minute, grown-up scored.
- `mfft` Math Facts Fluency–Tens (grade 1 winter and spring): 32 items of 10 more or 10 less. One minute, grown-up scored.
- `ncft` Number Comparison Fluency–Triads (grades 2+): 40 triads, 3 minutes, self-run on screen. Set the digit
  mix with `triads: { 2: 17, 3: 23 }` (from Development Manual Table 7).
- `mcf` Mental Computation Fluency (grade 2): 42 problems, 4 minutes, 3 choices each, self-run on screen. The
  generator currently follows the grade 2 blueprint (Table 8). Later grades need their own topic mix in `buildForm`.

`decks: [...]` picks the flash-card decks (Sound Cards under Reading, Fact Cards under Math). Reading decks:
`names`, `sounds`, `chunks`, `cvc`, `sight`, `segment`, `pictures`. Math decks: `add10`, `sub10`, `compare`,
`tens`, `add20`, `sub20`, `round`. Missed drill items always become cards, even without a deck.

The validator builds sample pages and checks their sizes, that no nonsense word is a real word, that
the word lists are complete, and that every math page has correct answer keys.

## Optional pack settings

- `steps: { math: [...], ela: [...] }`: the test-taking steps shown on the home screen and in Practice.
- `plan: { title, blocks: [{ name, items }], help: [...], links: [{ t, url, what }], about: [...] }`: the plan on
  the Grown-ups page. Without it, grades 3+ show the Forward Exam plan.

**Passages:** `{ id, title, genre, paragraphs: [ ... ], poem?: true }`. For poems, put each
stanza in one string and separate the lines with `\n`. Paragraphs and stanzas are numbered on
screen, so items can refer to "paragraph 6" or "stanza 2".

## Every item

| field | notes |
|---|---|
| `id` | unique across the whole pack, e.g. `m7-rp-03` |
| `type` | one of the types below |
| `domain` | a key from the section's `domains` (used to keep mixed practice varied) |
| `skill` | a key from `skills` with the same subject (drives the Study Coach) |
| `level` | `1` easy / below grade, `2` on grade, `3` hard. The Climb moves between these, and Format Gym starts at level 1. |
| `prompt` | HTML allowed. Fractions: `[[3/4]]` and mixed numbers `[[2 1/5]]` render stacked. |
| `passage` | ELA only: the passage `id`. Items for a passage are shown in file order. |
| `hint`, `explain` | shown in Practice (`hint` on request, `explain` after checking) |

## Types

- **`mc`** — `options: [{ t, ok: true }, { t, why }]`. Exactly one `ok`. Give every wrong option
  a `why` describing the mistake that leads to it. That text is the feedback she sees and the
  material for Mistake Detective. Forward Exam distractors are built the same way.
- **`ms`** — `options: [{ t, ok? }]`, `pick: 2` (must equal the number of `ok` options).
- **`short`** — `answer: ['117']`, `format: 'number' | 'decimal' | 'fraction' | 'text'`, optional `unit`.
  Numbers ignore commas. Fractions accept any equivalent value.
- **`dropdown`** — `text: '{0} = {1} × 7'`, `menus: [{ options: [...], answer: index }]`.
- **`drag`** — `zones: [...]`, `tokens: [{ t, zone: index }]`. Leave `zone` off for distractor
  tiles. Optional `cap: 1` (one tile per zone, used for ordering), `layout: 'row'`, `joiner: '+'`.
- **`numberline`** — `min`, `max`, `ticks` (number of equal jumps), `answer` (must land on a tick),
  `answerLabel`, optional `labels: [[value, 'text'], ...]`.
- **`clock`** — `answer: { h, m }`.
- **`bargraph`** — `categories`, `max`, `step` (gridline spacing), `answer: [...]`, `title`, `yLabel`.
- **`lineplot`** — `values` (axis labels), `answer` (count of X's per value), `max`.
- **`angle`** — `answer` in degrees (multiple of 5), optional `tol`.
- **`highlight`** — `sentences: [...]`, `answer: [indices]`, `pick`.
- **`multipart`** — `parts: [ {type, prompt, ...}, ... ]` (Part A / Part B, EBSR style). Scored
  correct only if every part is correct.
- **`write`** — `checklist: [...]`, `minWords`. Not auto-scored. Grown-ups can score it 0–3
  on the dashboard.

- **`table`**: `columns: ['Prime', 'Composite']`, `rows: [{ t: '9', answer: 1 }, ...]`, with one
  choice per row. This is the DRC "matching" table used in DPI's practice tests.
- `short` with `format: 'expr'`: an expression such as `answer: ['9 × 7', '7 × 9']`. Spaces are
  ignored, and x or * counts as ×.

## Blueprints, paired passages, and sources

- `math.blueprint: { OA: 11, NBT: 11, NF: 14, MD: 7, G: 5 }`: points per domain from the Forward
  Exam blueprint (Technical Report Table 3-2). Test Mode samples math questions in these proportions.
- **Reading tests** follow the ELA blueprint's split (reading 24 points; writing and language
  28 points). They use passage questions plus stand-alone language, research, and short-write items.
- **Paired passages**: a passage with `parts: [{ title, genre, paragraphs }, { ... }]` instead of
  `paragraphs`. Both parts show together, like DPI's paired texts.
- `sources: { note, items: [{ t, url, what }] }`: shown on the Grown-ups page. Say plainly what is
  modeled on official material and what isn't.

## Writing good items

- Write original items. Read DPI's sample items for the grade first
  (dpi.wi.gov/assessment/forward/sample-items): the PDFs include an appendix with each item's
  standard, depth of knowledge, and annotations. Match their wording and formats, for example
  answer choices that give a reason, "Select two options." / "Choose two answers.", and
  "This question has two parts. First, answer part A. Then, answer part B."
- Weight topics by the blueprint, and remember that writing and language are more than half of the
  ELA points.
- Cover every type the real test uses for that grade, with at least one level-1 item per type
  for Format Gym.
- Include all three levels in both subjects so The Climb can move up and down.
