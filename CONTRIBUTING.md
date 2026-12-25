# Change or add a lesson

A mistake or an unclear sentence? Open an issue and say which lesson and what is wrong. You do not need to know how the files work.

## Where things are

| File | What it holds |
|---|---|
| `lessons/<name>/lesson.md` | The words, maths, questions and problems |
| `lessons/<name>/figure.js` | The pictures, drawn with the kit in `lab.js` (its options are listed at the top) |
| `parts.js` | Parts of a set-up that several figures draw (a battery, a frame with lines). Loaded only where a figure uses `Lab.parts` |
| `paths.py` | The paths, each with its colour and sign, and their lessons in order with one line for each |
| `pictures.py` | One picture for each lesson, for its tile on the home page |
| `project_pictures.py` | One picture for each project in `projects.md`, shown under its title |
| `words.md` | The word list: one line for each word. See **Words** below |
| `problems.md`, `projects.md`, `teach.md`, `about.md` | Four of the pages. The list of small experiments is collected from the **Do:** lines of the lessons |
| `build.py` | Makes all the `.html` files and `find.js`, the words the home page search looks in. Do not edit those by hand |
| `check.py` | Works out the numbers again, and checks links and structure |
| `scripts/check-site.mjs` | Checks the built pages, also in a browser. See **Rebuild** |

## Rebuild

You need Python 3.9 or newer and [pandoc](https://pandoc.org) 3. If you have [Node](https://nodejs.org), the check looks at the figure code too.

```bash
python3 build.py
```

```bash
python3 check.py
```

`python3 check.py links` also opens every outside link.

`check.py` is about the physics and the lessons. `scripts/check-site.mjs` is about the built pages (it needs [Node](https://nodejs.org)):

```bash
node scripts/check-site.mjs
```

```bash
node scripts/check-site.mjs --browser
```

The first looks for broken links inside the site, a word written twice, a project without its picture and a figure with two start buttons. The second also opens every page in Chrome, Chromium or Edge: errors in the console, the menu in one row, no sideways scroll on a phone, a name for every slider, typed values kept to the range, and the first picture drawn at once. It says so if it finds no browser.

## Rules for a lesson

- Standard physics that can be checked in open sources or common textbooks. No unpublished research.
- Words, figures and examples are made for the lesson, not copied or translated.
- The order is always: see it, the physics, the maths, what the picture leaves out, say it back, one-line card, check yourself, try it on paper, sources, go further.
- Ask for a guess before the figure moves. The answer comes after.
- Goals say what a reader can *do* afterwards.
- `topic:` at the top of `lesson.md` is the physics name people would search for. It is shown under the lesson's title and in the home page list, the home page search finds it, it goes into the browser tab and search results, and the lesson itself must use it.
- Three questions. Each wrong answer is an idea people really have, and says why it fails. Write `- wrong answer. -> why not` and `- right answer. => why`.
- Two problems on paper, with full solutions. Add their numbers to `check.py`.
- Every figure has `say` (what the picture shows now, in one or two sentences) and one or two tasks in `find` that can really be reached with the sliders.
- Colour is never the only sign of anything.
- `colour: B=violet` at the top of `lesson.md` prints that symbol in the colour it has in the figures. Use violet, cyan, red or gold.
- Draw with the kit where you can. It has print, a 3D camera, waves on water (`Lab.ripples`) and the clouds of hydrogen (`Lab.atom`).
- A figure is light on a light page and dark on a dark one. Take colours from the kit (`k.ink`, `k.violet`, ...), and paint your own pictures with `Lab.tone`. Look at it in both, and check that words such as "the white arrow" or "the dark part" are true on both.
- **Sources** has at least two that anyone can open. **Go further** has at least two things to play with, watch, read or do.
- Short sentences and everyday words. Explain a new word where it first appears, and add it to `words.md`.

## A lesson's picture

A new lesson needs its folder in `paths.py` and a picture in `pictures.py`; the build stops without the picture. It is the inside of an `<svg viewBox="0 0 240 150">`, added at the end of the file, and a few shapes are enough:

```python
PICTURES["my-lesson"] = '<circle cx="120" cy="75" r="45" fill="var(--p)"/><path d="M20 135H220" stroke="var(--ink)" stroke-width="4"/>'
```

- Show one thing seen in the lesson, large. No words or labels. The tile is small, so draw lines at least 3 wide.
- Colours: `var(--p)` is the path's colour, `var(--ink)` apparatus, `var(--cyan)` glass or a second thing, `var(--red)` a third, `var(--paper)` the background. A fixed colour is only for a thing that has one, such as a rainbow or the ground.
- An `id` inside it starts with the lesson's folder name.
- Keep it under 12 kB, and look at it on the light page and on the dark one.

## A new path

Two entries in `paths.py`: its lessons in `PATHS`, and its mark in `MARKS`: the colour on the light page, on the dark page, the panel behind it on the light page, on the dark page, and a sign (the inside of a 32 x 32 `<svg>`). The build stops without the mark. The home page, the menu and the other pages take it from there.

- Text in the path's colour must have a contrast of 4.5 on its panel, light and dark.
- The last word of the path's name is its address, `index.html#ring`, so no two paths end in the same word.

## Words

Each line of `words.md` is `- word | lesson folder | meaning`. `build.py` makes the first use of the word in that lesson a button with a dotted line under it. A tap opens the meaning. It does this by itself: write nothing special in the lesson.

- It takes the first use that is visible at once, or else the first in a folded answer. It skips headings, links, maths, figures and questions.
- It finds the word as written, plural included. If the lesson says it another way, add a fourth part with the phrases to look for, separated by commas: `- Absorption | some-lesson | Taking in light. | find: absorb, takes in light`. Those are then used instead of the word.
- A phrase must mean the same as the word. Look at what got the dotted line: a common word such as "mode" or "state" may mean something else there.
- If the lesson never says it, write `| find: -`. The word is then on the Words page only.
- The build stops if a word or its `find:` phrases are not in the lesson, so a changed sentence cannot lose a word unseen.
- Try not to put more than three such words in one paragraph.

By adding something you agree to share it under the same licences: MIT for code, CC BY 4.0 for lessons.
