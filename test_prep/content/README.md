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
`story`). When you add a new app to the repo, add it to `TOOLS` so the coach can suggest it. A skill
counts as **going well** at 80% or better over its last 10 answers (with at least 3 answers), and as
**brush up** below 70% (with at least 2 answers).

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

## Writing good items

- Write original items. Use DPI's sample items (dpi.wi.gov/assessment/forward/sample-items)
  only to check the style and difficulty.
- Cover every type the real test uses for that grade, with at least one level-1 item per type
  for Format Gym.
- Include all three levels in both subjects so The Climb can move up and down.
