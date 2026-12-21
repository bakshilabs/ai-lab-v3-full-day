# The start page with twelve games: plan for the builder

Written on 21 December 2026 by a design agent, for an Opus builder who makes no design decisions. It finishes three things on the AI Lab start page (`games/ecotown/game/start.html`, `js/hub.js`, `js/home/island.js`): the page did not show where chapter 2 begins, the picture strip showed only Eco Town, and the island stayed on Power City's view behind the cards of games 7 to 12.

Every arrangement below was tried on the built site and photographed at 1280 by 720 and 1366 by 768 before it was written down. The proof pictures are in `docs/redesign/start-page-twelve/`. This machine has no graphics card, so the pictures show no soft shadows; that is the machine and not the page.

The design is already in the code behind switches that work only when they are given in the address. Without the switches the page is exactly as it was (proof: `docs/redesign/start-page-twelve/unchanged-without-switches-1280.jpg`). The builder's job is to make the switched arrangement the ordinary page, to render the island's still pictures, and to check.

## 1. What a child or leader will now see

**The chapters.** Above the card of game 1 there is a quiet heading: a small line "Chapter 1" and under it the chapter's name, "Build the Future City". Above the card of game 7 there is the same heading with "Chapter 2" and "Bring the City to Life". The heading is words only. It has no pill, no box and no outline, it is not yellow, and it cannot be pressed. It rises into view together with its card. The words are dark blue and dark green, like the page's opening sentence, with a thin paper-coloured edge so that they stay readable when the island drifts behind them.

- `docs/redesign/start-page-twelve/town-1280.jpg` and `town-1366.jpg`: chapter 1 above Eco Town.
- `docs/redesign/start-page-twelve/festival-1280.jpg` and `festival-1366.jpg`: chapter 2 above Festival Frenzy.
- `docs/redesign/start-page-twelve/festival-arriving-1280.jpg`: the heading and card 7 coming up the screen.
- `docs/redesign/start-page-twelve/heading-over-island-three-options.jpg`: the same heading placed over the island on purpose, three ways. The top one (plain dark words) cannot be read over roofs and trees. The middle one (dark words with a paper edge) is the one chosen. The bottom one (white words with a dark edge) also reads; it is kept as a switch in case the owner prefers it (`heading-white-option-1280.jpg` shows it over the sky).

**The picture strip.** The strip under the title now has one picture of each of the twelve games. The upper row is chapter 1 (games 1 to 6, in order) and the lower row is chapter 2 (games 7 to 12, in order). The pictures have no words laid over them and no labels.

- `docs/redesign/start-page-twelve/strip-1280.jpg` and `strip-1366.jpg`: the strip on the page.
- `docs/redesign/start-page-twelve/strip-twelve-tiles.jpg`: the twelve pictures side by side.

**The island behind chapter 2.** When the card of game 7 reaches the middle of the screen, the camera pulls back from Power City's wind turbines to a calm far view of the whole island floating in the sky. For each of the next five cards the island turns to a new side and the camera tips a little higher or lower, so every card of chapter 2 has its own view and the island no longer feels stuck. Nothing new is built on the island, and no view pretends to be the festival, the port or the rocket base: chapter 2 simply shows the whole place that chapter 1 built.

- `docs/redesign/start-page-twelve/proof-sheet-1280.jpg` and `proof-sheet-1366.jpg`: all six chapter 2 cards with their views, with the strip and the two headings, at each size.
- `docs/redesign/start-page-twelve/rocket-1280.jpg` and `rocket-1366.jpg`: the last card.

## 2. The exact arrangement

### 2.1 What is already in the code (do not redo it)

Files changed by the design agent:

- `games/ecotown/game/js/hub.js`: the switches (`TRY`), the two chapter names (`CHAPTERS`), the heading's markup (`chapHead`), the twelve strip pictures (`TILES12`) and the six extra island shots in `ISLAND_SHOTS`.
- `games/ecotown/game/start.html`: the CSS for `.slot` and `.chap` (after the line `.chapter:nth-child(even) { justify-content: flex-start; }`), and `.chap` added to the reduced-motion rule and to the no-script rule.
- `games/ecotown/game/js/home/island.js`: six new entries in `SHOTS`, used only when the page asks for them.
- `games/ecotown/game/img/home/tiles/twelve/`: twelve new pictures, 800 by 450, WebP.

The switches, all in the address of the start page:

| Address | What it does |
|---|---|
| `?try=chapters` | Shows the two chapter headings (dark words with a paper edge). |
| `?try=chapters,white` | The headings in white with a thin dark edge instead. |
| `?try=chapters,plain` | The headings with no edge (shown only to prove why an edge is needed). |
| `?try=strip` | The strip shows the twelve games. |
| `?try=island` | The island has its own view for each card of chapter 2. |
| `?try=chapters,strip,island` | All three together: the finished page. |

### 2.2 What the builder does

**Step A: make the three arrangements the ordinary page, in `games/ecotown/game/js/hub.js`.**

1. Delete the line that defines `TRY` and the four comment lines above it that describe the switches.
2. In `chapHead`, the heading is always made for a part that has an entry in `CHAPTERS`, and its class is always `chap`. The line becomes: `const chapHead = (p) => (CHAPTERS[p.id] ? \`<div class="slot"><h2 class="chap"><span>${esc(CHAPTERS[p.id][0])}</span>${esc(CHAPTERS[p.id][1])}</h2>\` : '');`. The rest of the markup (the closing `</div>` after the card) stays as it is.
3. The strip always uses the twelve pictures: `const TILES = [...]` holds the twelve names that `TILES12` holds now (`twelve/01-eco-town` to `twelve/12-rocket-base`, in that order), and `TILES12` and the old list of Eco Town names go. Change the comment above it to say that the strip shows one picture of each of the twelve games, chapter 1 in the first row and chapter 2 in the second.
4. `ISLAND_SHOTS` always holds all thirteen names: `['hero', 'town', 'drone', 'robots', 'roads', 'film', 'power', 'festival', 'inventions', 'surprise', 'port', 'rescue', 'rocket']`. Change the two comment lines above it to say that the island has a shot and a still picture for the welcome and for every part, and that the line `if (!ISLAND_SHOTS.includes(s)) s = 'power'` is now only a safeguard.
5. Change nothing else in `hub.js`. Do not touch `js/series.js`.

**Step B: tidy `games/ecotown/game/start.html`.**

1. Delete the two CSS lines that begin `.chap.plain` and `.chap.white`. Keep every other `.slot` and `.chap` line exactly as it is. For reference, the values that were proved are: the heading sits 26px above the card and 32px in from the card's left edge (the card's own padding, so it lines up with the big number); the chapter's name is Bricolage, weight 800, `clamp(1.7rem, 2.6vw, 2.2rem)`, colour `var(--navy)`, with a 5px `#fffaf0` edge drawn behind the letters; the small line is Inter, weight 800, `.82rem`, capitals, letter spacing `.14em`, colour `var(--greend)`, with a 4px edge, and 7px above the name.
2. Change no other CSS and no words.

**Step C: the island's shots in `games/ecotown/game/js/home/island.js`.** They are already there and must stay exactly as they are:

```
festival:   { t: [0, -2.5, 0], r: 60, phi: 1.12, th: 1.6 }
inventions: { t: [0, -2.5, 0], r: 60, phi: 0.9,  th: 2.2 }
surprise:   { t: [0, -2.5, 0], r: 60, phi: 1.12, th: 2.8 }
port:       { t: [0, -2.5, 0], r: 60, phi: 0.9,  th: 3.4 }
rescue:     { t: [0, -2.5, 0], r: 60, phi: 1.12, th: 4.0 }
rocket:     { t: [0, -2.5, 0], r: 60, phi: 0.9,  th: 4.6 }
```

The distance of 60 is what keeps the whole island and its turbines inside the free space to the right of the card at both sizes, whichever way the island has drifted. At 44 and at 50 the island ran off the right edge (found in test pictures), so do not bring it closer. Change nothing else in `island.js`.

**Step D: render the island's still pictures again.** The start page shows a still picture while the live island loads, and shows only still pictures when a device asks for reduced motion. `island.js` has changed, so all the stills are rendered again, and the six new shots need stills of their own.

1. In `games/ecotown/game/tools/stills.mjs`, add the six names to the list: `const SHOTS = ['hero', 'town', 'drone', 'robots', 'roads', 'film', 'power', 'festival', 'inventions', 'surprise', 'port', 'rescue', 'rocket'];`.
2. In `games/ecotown/game/tests/visual/stills.html`, add the six names to the comment that lists the shots. Change no code there.
3. Serve `games/ecotown/game` with any small static server and run `NODE_PATH=$(npm root -g) node games/ecotown/game/tools/stills.mjs http://localhost:<port>/`. It writes 26 files into `games/ecotown/game/img/home/`: a `-wide.webp` (1600 by 1000) and a `-tall.webp` (780 by 1400) for each of the thirteen shots. It is slow on this machine; let it finish, and if one picture times out run the same command once more unchanged.

**Step E: the strip's pictures.** They are already made and in place; do not make them again unless a file is missing. Each is cut from a picture that is committed in the repository, at 16 to 9, and saved as 800 by 450 WebP at quality 82. The recipe is kept in `docs/redesign/start-page-twelve/tile-crops.json` (source, left, top, width; the height is the width times 9 over 16) and the script that made them is `docs/redesign/start-page-twelve/make-tiles.py` (run from `docs/redesign/concepts/`).

| Game | File in `img/home/tiles/twelve/` | Cut from (under `docs/redesign/concepts/` unless said) | The cut |
|---|---|---|---|
| 1 Eco Town | `01-eco-town.webp` | `games/ecotown/game/img/home/tiles/homes-open.webp` (the family's home with its front open) | A plain copy of the whole picture. |
| 2 City Streets | `02-city-streets.webp` | `city-streets/district/pictures/street-1.jpg` | The whole picture. |
| 3 Sky Routes | `03-sky-routes.webp` | `sky-routes/district/pictures/street-9.jpg` | The whole picture. |
| 4 Robot Farm | `04-robot-farm.webp` | `robot-farm/farm/pictures/samples/weeds.jpg` | 790 by 444 from left 480, top 84. This leaves out the level's name, the robot's eye panel, a sample note and the paper band. |
| 5 Wildlife Detective | `05-wildlife-detective.webp` | `wildlife-detective/reserve/pictures/samples/l7-dawn.jpg` | The whole picture. |
| 6 Power City | `06-power-city.webp` | `power-city/city/pictures/samples/ridge.jpg` | 938 by 528 from left 170, top 0 (the scene without the paper band). |
| 7 Festival Frenzy | `07-festival-frenzy.webp` | `festival-frenzy/ground/pictures/postcards-4/opening.jpg` | The whole picture. |
| 8 Impossible Inventions | `08-impossible-inventions.webp` | `impossible-inventions/yard/pictures/r4/opening.jpg` | 938 by 528 from left 170, top 0. |
| 9 Operation Surprise | `09-operation-surprise.webp` | `operation-surprise/house/pictures/postcards-r3c/map.jpg` | 800 by 450 from left 130, top 20. This leaves out the words about Nook, the party hat and the Sensor Vision button. |
| 10 Smart Port | `10-smart-port.webp` | `smart-port/port/pictures/final/cranes.jpg` | 938 by 528 from left 170, top 0. |
| 11 Rescue Crew | `11-rescue-crew.webp` | `rescue-crew/levels/0-the-big-snow/pictures/r3/08-night.jpg` | 938 by 528 from left 170, top 0. |
| 12 Rocket Base | `12-rocket-base.webp` | `rocket-base/base/pictures/round3/opening.jpg` | The whole picture. |

The clocks that can be read in these pictures (City Streets and Rocket Base) show the time as figures. The twenty older pictures in `img/home/tiles/` stay where they are; delete nothing.

**Step F: build.** `cd games/ecotown && node build.mjs` (run `npm ci` there first only if esbuild is missing).

## 3. How the builder knows each piece is done

- **Chapters.** On the built site with no switch in the address, the page has exactly two `h2.chap` elements. The first is inside the section of part 1 and reads "Chapter 1" and "Build the Future City"; the second is inside the section of part 7 and reads "Chapter 2" and "Bring the City to Life". In a picture with card 1 in the middle of the screen, and in one with card 7 in the middle, the heading is wholly visible above the card, clear of the "Next" tag and of the music button, at both sizes. It matches `town-1280.jpg` and `festival-1280.jpg`.
- **Strip.** The strip holds twelve tiles; the first row's six are `twelve/01` to `twelve/06` and the second row's six are `twelve/07` to `twelve/12`. No picture is missing (no request for a tile fails). It matches `strip-1280.jpg`.
- **Island.** With card 7, 8, 9, 10, 11 or 12 in the middle of the screen, the whole island is seen from far off, to the right of the card, and none of it is cut by the right edge. The pictures of the six cards differ from one another. They match `proof-sheet-1280.jpg` and `proof-sheet-1366.jpg` (the island keeps drifting, so the angle need not be the same to the degree).
- **Stills.** `games/ecotown/game/img/home/` holds a `-wide.webp` and a `-tall.webp` for all thirteen shots, each of the right size and not empty. With reduced motion asked for (Playwright's `reducedMotion: 'reduce'`), a picture with card 7 in the middle and one with card 12 in the middle show the far island as a still picture with no request failing, and the two chapter headings are visible.
- **Nothing left over.** `hub.js` and `start.html` no longer contain `TRY`, `.chap.white` or `.chap.plain`, and `?try=` in the address changes nothing.

## 4. What the builder must check

1. The unit tests: `cd games/ecotown/game && node --test tests/*.test.mjs`. All pass, except that `model.test.mjs` "predict is fast" is a timing test and can fail on a busy machine (it failed that way, and only that way, when this plan was written: 632 of 633).
2. The Done marks: `node build.mjs` in `games/ecotown`, then `NODE_PATH=$(npm root -g) node games/ecotown/game/tools/done-ticks.mjs`. It must end with PASS (it did with the switches in place).
3. Both sizes, 1280 by 720 and 1366 by 768, single pictures of: the title, the strip, card 1, card 6, card 7 as it arrives and in the middle, and cards 8 to 12. Look at each picture: no heading over a card, nothing cut off, no failed request, no page error.
4. The twelve cards still open their games: each card's `href` is the one in `js/series.js` (unchanged), and a click on each of cards 1, 7 and 12 on the built site loads that game's page with no missing file. The card of part 1 and of part 7 now sits inside a `div.slot`; check in particular that these two still rise into view, still open on a click, still lift when the pointer is over them and still show the "Next" ring and tag when they are the next part.
5. The states: with nothing stored, with every game finished and with every game part-way (the three states `done-ticks.mjs` sets up), the heading does not collide with anything on cards 1 and 7. The script's two pictures show this.
6. One picture of the title screen to confirm that the first still picture and the live island there are as before.

If any condition cannot be met, the builder stops that item, leaves it as it was and says exactly what is in the way.

## 5. Words needed from the writer

None are needed for the plan to be built. The two chapter names are the owner's and the pictures carry no words. The only new words on the page are the two labels "Chapter 1" and "Chapter 2", which are not sentences and which follow the page's own opening sentence ("twelve games across two chapters"). If the main session wants the writer to confirm them, they are in `CHAPTERS` in `js/hub.js`.

## 6. New for the owner

- **The colour of the chapter headings.** The owner's rule for words on a game's picture is white with a thin dark edge. This page already writes its title and opening sentence in dark words on the sky, so the headings were made dark with a paper edge to belong to the page. The white version exists as a switch (`?try=chapters,white,island`, picture `heading-white-option-1280.jpg`); it is the builder's Step A and B that would remove it, so say before then if white is preferred.
- **The island behind chapter 2 is still Eco Town's island.** It is shown whole and from far away, turning a little for each card. It does not show a festival, a port or a rocket. Building places for chapter 2 on the island would be a much larger piece of work and was not attempted.
- **The strip's pictures come from the games' own sample pictures**, which show each game's place without its buttons. If the owner would rather see a particular moment of a game, only the file for that game needs replacing.
- **Seen but not changed, because it is outside this task:** on every card, "Not started yet", "Carry on" and "Done" sit in a small pill although they cannot be pressed by themselves (the whole card is the button), and the "Next" tag is a yellow pill. The owner's rule about pills and yellow may or may not be meant to reach inside a card that is itself pressable.
