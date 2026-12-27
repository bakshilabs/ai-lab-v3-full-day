# The start page with nineteen games: plan for the builder

Written on 27 December 2026 by a design agent, for an Opus builder who makes no design decisions. It adds seven games to the AI Lab start page (`games/ecotown/game/start.html`, `js/hub.js`, `js/series.js`, `js/home/island.js`): Community Planners, which comes straight after Eco Town and has no number, and the six games of chapter 3, "Build on Mars" (13 Space Station, 14 Mars Landing, 15 Mars Base, 16 Mars Farm, 17 Mars Signal Crisis, 18 Mars Mayor).

The page keeps its design. This plan extends `docs/redesign/START-PAGE-TWELVE-PLAN.md`, which the present page was built from, and changes nothing that plan settled.

**What was and was not tried.** The seven strip pictures in section 3 were cut and looked at by the design agent. Nothing else in this plan was rendered: the island's new views, the three-row strip and the card without a number are figures on paper. Each has a pass condition in section 6 and, where a figure may fail, an exact second figure to use. If a second figure fails too, the builder leaves that item as it was and says so.

**Before starting.** The seven games must be in the built site. Run `cd games/ecotown && node build.mjs` and check that `eco-town/concepts/community-planners/game/index.html` and the six Mars pages named in section 3 exist in the build's output. If any is missing, stop and report: adding games to `build.mjs` is not part of this plan.

The builder writes no sentence that a child or leader reads. Every such sentence is in section 5 with an id, and comes from the writer. Until the writer's words arrive, the builder puts the id itself in the place (for example `W-planners-blurb`) so that a missing sentence is easy to see, and never releases with an id showing.

## 1. Chapter 3

Chapter 3 follows chapters 1 and 2 exactly.

**The heading.** In `js/hub.js`, `CHAPTERS` gains one entry: `station: ['Chapter 3', 'Build on Mars']`. Nothing else is needed: `chapHead` then puts the same quiet heading above the card of game 13, in the same `div.slot`, with the same CSS (26px above the card, 32px in from its left edge, the name in Bricolage 800 at `clamp(1.7rem, 2.6vw, 2.2rem)` in `var(--navy)` with a 5px `#fffaf0` edge, the small line in Inter 800 at `.82rem` in capitals in `var(--greend)`). It is words only, with no pill, box or outline, it is not yellow, and it cannot be pressed. Change no CSS for it.

**The six cards.** They are ordinary cards with the big numbers 13 to 18, after the card of game 12, in the order of section 3. They use the default accent colour (no new `--accent` rule).

**The island behind chapter 3.** It is still Eco Town's island, whole, seen from further away than in chapter 2 and from a new side for each card, so that the island seems to be left behind as the games go to Mars. Nothing is built on it and no view pretends to be Mars. In `js/home/island.js`, add to `SHOTS` after `rocket`:

```
station: { t: [0, -2.5, 0], r: 72, phi: 0.95, th: 5.2 }
mland:   { t: [0, -2.5, 0], r: 72, phi: 0.7,  th: 5.8 }
mbase:   { t: [0, -2.5, 0], r: 72, phi: 0.95, th: 6.4 }
mfarm:   { t: [0, -2.5, 0], r: 72, phi: 0.7,  th: 7.0 }
signal:  { t: [0, -2.5, 0], r: 72, phi: 0.95, th: 7.6 }
mayor:   { t: [0, -2.5, 0], r: 72, phi: 0.7,  th: 8.2 }
```

If, in a test picture, the camera turns the long way round between two of these cards or jumps, subtract 6.2832 from each `th` (so they run -1.08, -0.48, 0.12, 0.72, 1.32, 1.92) and use those. If any part of the island is cut by an edge at either size, use `r: 80` for all six. Change nothing else in `island.js` except the shot in section 2.

In `js/hub.js`, `ISLAND_SHOTS` gains `'planners'` after `'town'` and the six ids after `'rocket'`. In `tools/stills.mjs` the list `SHOTS` gains the same seven names, the comment in `tests/visual/stills.html` gains them, and all the stills are rendered again as in step D of the twelve-games plan (20 shots, 40 files).

## 2. Community Planners' card, and what "Next" means

**Where it stands.** Its card is the second on the page, between Eco Town and City Streets, inside chapter 1. It has no chapter heading of its own. In `PARTS` in `js/series.js` its entry is the second.

**How a card without a number looks.** It is the same card in every way except that the big figure is absent: the title and the line "about an hour" start at the card's left edge and take its whole width. Nothing stands in the figure's place: no icon, no dash, no word. The world map shows this town without a number too, so the two agree.

- In `series.js` the entry has `n: null`.
- In `hub.js` the `<span class="num">` is written only when `p.n` is a number, and the card gets the extra class `nonum` when it is not.
- In `start.html`, after the line that begins `.part.done .num`, add: `.part.nonum h3, .part.nonum .time { grid-column: 1 / -1; }`. Add no other CSS.
- `js/welcome.js` prints `p.n` in a list (the welcome film is not linked, but its code is kept): there, print the number only when `p.n` is a number.

**The island behind this card.** A view of its own, near Eco Town's, so the island does not stand still for two cards. In `island.js`, after `town`: `planners: { t: [7, 0, -1.8], r: 29, phi: 0.85, th: 1.9 }`. Take one test picture with this card in the middle of the screen. It passes if the town's buildings fill the space to the right of the card, no single block covers more than a third of the picture, and the view is plainly not Eco Town's. If it does not pass, use `{ t: [7, 0, -1.8], r: 29, phi: 0.85, th: 0.2 }`; if that does not pass either, give the section `data-shot="town"` and say so.

**What "Next" means.** At present "Next" stands on the first game in the page's order that is not finished. With Community Planners put in at second place, a child who has already finished City Streets or later games would be sent back to it, which reads as "you missed something". So the rule changes to this:

1. Find the last game in the page's order that is finished on this device.
2. "Next" is the first unfinished game after it.
3. If nothing is finished, "Next" is Eco Town.
4. If there is no unfinished game after the last finished one (Mars Mayor is finished), "Next" is the first unfinished game on the page, or nothing when all nineteen are finished.

A game that was passed over keeps its own honest state ("Not started yet" or "▶ Carry on") and can be opened like any card; it only does not carry the "Next" tag and ring. So: with only Eco Town finished, "Next" is Community Planners; with Eco Town and games 2 to 12 finished and Community Planners never played, "Next" is Space Station and Community Planners says "Not started yet".

In `series.js`, only the line that computes `next` in `progress()` changes, to follow the four steps above over the parts that are not `soon`. Nothing else in `progress()` changes.

## 3. The seven games

All seven are open: none has `soon`, and nothing on the page says "Coming soon" for them. Each entry has `time: 'about an hour'`, an `href` and no `query`, like the games of chapter 2.

| Place in `PARTS` | `id` | `n` | Title | `href` | `icon` |
|---|---|---|---|---|---|
| 2nd | `planners` | `null` | Community Planners | `eco-town/concepts/community-planners/game/index.html` | 🏘️ |
| 14th | `station` | 13 | Space Station | `eco-town/concepts/space-station/game/index.html` | 🛰️ |
| 15th | `mland` | 14 | Mars Landing | `eco-town/concepts/mars-landing/game/index.html` | 🪂 |
| 16th | `mbase` | 15 | Mars Base | `eco-town/concepts/mars-base/game/index.html` | 🏕️ |
| 17th | `mfarm` | 16 | Mars Farm | `eco-town/concepts/mars-farm/game/index.html` | 🍅 |
| 18th | `signal` | 17 | Mars Signal Crisis | `eco-town/concepts/mars-signal-crisis/game/index.html` | 📡 |
| 19th | `mayor` | 18 | Mars Mayor | `eco-town/concepts/mars-mayor/game/index.html` | 🏛️ |

The six Mars ids are the ids the map of Mars uses (`ORDER3` in `docs/redesign/concepts/world/state.js`). None clashes with a module id. Do not change any file under `docs/redesign/concepts/world/`.

**Records.** The tests below are the same as `DONE` and `STARTED` in `docs/redesign/concepts/world/state.js`, which the maps use; the two must agree. Nothing is written.

| `id` | Record key | Finished when | Part-way when |
|---|---|---|---|
| `planners` | `planners.game.v1` | its list of finished steps holds 7: `steps(v).includes(7)` | `steps(v).length >= 1` |
| `station` | `spacestation.game.v1` | see below | `Array.isArray(v?.done) && v.done.length >= 1` |
| `mland` | `marslanding.game.v1` | see below | the same |
| `mbase` | `marsbase.game.v1` | see below | the same |
| `mfarm` | `marsfarm.game.v1` | see below | the same |
| `signal` | `marssignal.game.v1` | see below | the same |
| `mayor` | `marsmayor.game.v1` | see below | the same |

A Mars game is finished when its record has `complete === true`, **or** when the record of its rewards, under the same key with `.game.v1` replaced by `.rewards.v1` (for example `spacestation.rewards.v1`), has `once === true`. The second half keeps a game "Done" while the child replays it (`mars-chapter/shell/attempt.js`). In `series.js`: add the seven entries to `GAME_DONE` and `GAME_STARTED` (for a Mars game the `GAME_DONE` test is `(v) => v?.complete === true`), add a small table of the six rewards keys, and let `gamesDone(get)` also count a Mars game whose rewards record has `once === true`. Done wins over started, as now. Bring the comments at the top of `series.js` and `hub.js` up to date (nineteen parts, three chapters).

**The pictures.** The cards on this page carry no picture; a game's picture is its tile in the strip under the title. Each new tile is cut from a picture that is committed in the repository, at 16 to 9, and saved as 800 by 450 WebP at quality 82, exactly as `docs/redesign/start-page-twelve/make-tiles.py` does. Save them in a new folder `games/ecotown/game/img/home/tiles/nineteen/`, add the seven recipes to a new file `docs/redesign/start-page-twelve/tile-crops-nineteen.json` in the form of `tile-crops.json`, and leave the twelve old tiles where they are. The height of each cut is its width times 9 over 16. Sources are under `docs/redesign/concepts/`.

| Game | File in `tiles/nineteen/` | Cut from | The cut (left, top, width) | What it shows |
|---|---|---|---|---|
| Community Planners | `01b-community-planners.webp` | `community-planners/yard/pictures/samples-3/4-built-spring-1280.png` | 110, 0, 938 | The five neighbours waving in front of the finished neighbourhood in spring. |
| 13 Space Station | `13-space-station.webp` | `space-station/station/pictures/samples-2/cargo.jpg` | 170, 0, 938 | The robot arm catching a crate outside the window, with the Earth below. |
| 14 Mars Landing | `14-mars-landing.webp` | `mars-landing/basin/pictures/samples-2-1366/ground.jpg` | 190, 0, 992 | The three astronauts beside the lander on Mars. |
| 15 Mars Base | `15-mars-base.webp` | `mars-base/hab/pictures/round-2/sample-1-1280.png` | 120, 0, 1016 | The base with its front open, six rooms and the crew. |
| 16 Mars Farm | `16-mars-farm.webp` | `mars-farm/dome/pictures/samples-c-1280/tuner.jpg` | 100, 0, 720 | Yusuf and the tomato plants under the pink lamp. |
| 17 Mars Signal Crisis | `17-mars-signal-crisis.webp` | `mars-signal-crisis/ridge/pictures/samples-2/sample-4-1280.png` | 150, 0, 800 | The signal masts joined by lines of light at sunrise. |
| 18 Mars Mayor | `18-mars-mayor.webp` | `mars-mayor/game/pictures/play-straight-1280x720-20261224T135751/013-opening-arrive.jpg` | 200, 86, 880 | Noor on the Town Hall steps with residents and two small robots. |

Look at each tile after cutting. It must show no paper band, no round map button, no words and no yellow button. The thin yellow rings on the ground in the Mars Signal Crisis tile are part of that scene and stay. If a tile fails, make the cut narrower by 40 about the same centre and try once more; if it still fails, report it.

## 4. The opening sentence, the strip and the island

**The opening sentence: changed.** It now says "twelve games across two chapters" and names two chapters. It becomes word item `W-opening` in section 5. The title "Eco Town, today and tomorrow", the chip above it, the two lines for leaders at the foot and the version line: none.

**The strip: changed.** It shows one picture of each of the nineteen games in three rows: the first row is chapter 1 with Community Planners second (seven tiles), the second row is chapter 2 (six), the third row is chapter 3 (six).

- `start.html`: add `<div class="row r3"></div>` after the second row.
- `hub.js`: `TILES` becomes three lists, in this order: `['twelve/01-eco-town', 'nineteen/01b-community-planners', 'twelve/02-city-streets', 'twelve/03-sky-routes', 'twelve/04-robot-farm', 'twelve/05-wildlife-detective', 'twelve/06-power-city']`, then the six of chapter 2 as now, then `nineteen/13-space-station` to `nineteen/18-mars-mayor`. Each list fills its own row. Bring the comment above it up to date.
- `start.html`, so that three rows fit one screen: in `.tile`, the width becomes `clamp(200px, 24vw, 340px)` (it was `clamp(220px, 28vw, 400px)`). Add `.row.r3 { transform: translateX(calc(-10% - var(--mp, 0) * 14%)) rotate(-2.5deg); }` beside the rules for `.row.r1` and `.row.r2`. In the reduced-motion rules, `.row.r3` joins `.row.r1, .row.r2` in both lines, and gains `margin-left: -6%`.
- By the figures, the strip is then about 663px tall at 1280 by 720 and about 704px at 1366 by 768. If a picture shows that the three rows do not fit one screen at either size, change the strip's padding from `9vh 0 6vh` to `6vh 0 4vh` and nothing else.

**The island: changed** only by the seven camera views of sections 1 and 2 and their stills. Nothing is built on it.

**Other things that follow.** `tools/done-ticks.mjs` learns the seven games: finished records are `planners.game.v1` = `[0,1,2,3,4,5,6,7]` and, for each Mars key, `{"done":[0,1,2,3,4,5,6,7,8],"complete":true}`; part-way records are `[0,1]` and `{"done":[0,1],"complete":false}`; its PASS sentence says nineteen. `tests/series.test.mjs` and `tests/jobs.test.mjs` are brought up to date (the ids in order, the numbers `[1, null, 2, ... 18]`, chapter 3's entries tested as chapter 2's are, and new tests for the rule of "Next" in section 2 and for the Mars rewards record).

## 5. Words needed

The builder writes none of these. A Sonnet 5.5 writer writes them from `tools/text/prompt.md`, the owner's word rules and each game's `DIRECTION.md` and `WORDS-WRITTEN.md`. Florence is never wrong in any sentence. No sentence says what a child "will learn". Lengths match the existing entries in `series.js`; the tests allow at most 160 characters for a blurb or a `how` line.

**On the page.**

| Id | Where | What it must say | Limit |
|---|---|---|---|
| `W-opening` | The sentence under the title in `start.html` | What the present one says, for the new size: children work with Florence, an AI helper, in nineteen games across three chapters, named in order and in quotation marks ("Build the Future City", "Bring the City to Life", "Build on Mars"); each game takes about an hour; a teacher guides each part. | At most four sentences and 260 characters (the present one has 190). |
| `W-planners-blurb` | Community Planners' card | Plan a new neighbourhood on an old bus yard with Florence, your AI helper. Give her a goal, test her plan on the five neighbours who will live there, then change it. | Two sentences, at most 160 characters; the first names "Florence, your AI helper", as every card does. |
| `W-station-blurb` | Space Station's card | Join the crew of a space station high above the Earth. Decide which jobs suit a person, which suit the robot arm and which suit Florence. | The same. |
| `W-mland-blurb` | Mars Landing's card | Land the first crew on Mars. Teach the lander's camera to tell safe ground from unsafe, and take over when its machines disagree. | The same. |
| `W-mbase-blurb` | Mars Base's card | Keep the first base on Mars running. When a machine does the wrong thing, follow the chain from sensor to action to find where the fault began. | The same. |
| `W-mfarm-blurb` | Mars Farm's card | Grow food under a glass dome on Mars. A growing machine called Dibber chases a score; set the score so that it grows what the settlers need. | The same. |
| `W-signal-blurb` | Mars Signal Crisis' card | Keep messages moving between the masts of the colony. Find where a signal came from and stop a false order before anyone obeys it. | The same. |
| `W-mayor-blurb` | Mars Mayor's card | Become mayor of the first city on Mars. Decide what the city's machine may do alone and when it must ask a person. | The same. |

The two labels "Chapter 3" and "Build on Mars" are not sentences; the name is the owner's.

**Not on the page, but the page's data and tests need them** (`series.js`; they show in the leader's and take-home material). For each of the seven ids, in the manner of the chapter 2 entries:

| Id | What | Limit |
|---|---|---|
| `W-<id>-how-1` to `-3` | Three lines on getting around in that game: how it starts (its title screen and "Start", then its map), what the child clicks to do the main work, and what to look at before deciding. | Three lines, each one or two sentences and at most 160 characters. |
| `W-<id>-talk-j-1` to `-4` | Discussion questions for ages 8 to 12, about what the child did and saw in that game. | Three or four questions, each at most 140 characters. |
| `W-<id>-talk-s-1` to `-4` | The same for ages 13 to 17. | The same. |
| `W-<id>-job-1` to `-3` | Three real jobs that do the work of that game: an emoji, a simple job name a child knows, one plain sentence on what the person does, and one fuller sentence for older children. | Three jobs; sentences at most 110 and 150 characters. |

## 6. Pass conditions

Pictures are taken of the built site at 1280 by 720 and at 1366 by 768, with the records set in the browser before the page loads. Four states:

- **A, nothing started:** no records.
- **B, Eco Town finished:** `eco-town-game-1` = `[0,1,2,3,4,5]`.
- **C, chapter 2 finished:** B and the finished records of games 2 to 12 (as `done-ticks.mjs` sets them), with no record for Community Planners or Mars.
- **D, everything finished:** C and the seven finished records of section 4.

The builder shows, at both sizes:

1. **Order and count.** The page has nineteen cards in this order: Eco Town, Community Planners, City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City, the six of chapter 2, the six of chapter 3. It has exactly three `h2.chap`: above Eco Town, above Festival Frenzy and above Space Station ("Chapter 3", "Build on Mars"). No card has the class `soon` and the words "Coming soon" appear nowhere on the page.
2. **The card without a number.** A picture with Community Planners in the middle of the screen: no figure, title and "about an hour" from the left edge, blurb whole, state and arrow as on other cards, nothing cut off. Beside it, a picture of City Streets' card, to show the two belong together.
3. **Chapter 3's heading.** A picture with Space Station in the middle: the heading wholly visible above the card, clear of the "Next" tag and the music button, readable over the island.
4. **"Next".** State A: the tag and ring are on Eco Town only. State B: on Community Planners only. State C: on Space Station only, and Community Planners says "Not started yet" with no tag. State D: on no card, and all nineteen say "✓ Done". One more picture with only `marsbase.rewards.v1` = `{"once":true}` and `marsbase.game.v1` = `{"done":[0],"complete":false}` added to state C: Mars Base says "✓ Done".
5. **The strip.** One picture of the strip: three rows of seven, six and six tiles in the order of section 4, all three rows wholly inside one screen, no failed request, no tile showing a band, button or words.
6. **The island.** One picture for Community Planners and one for each of cards 13 to 18: the island is to the right of the card and not cut by an edge; the six Mars views show the whole island from far off and differ from one another; Community Planners' view differs from Eco Town's.
7. **Stills.** `img/home/` holds a `-wide.webp` and a `-tall.webp` for all twenty shots. With reduced motion, pictures with cards 2, 13 and 18 in the middle show a still island with no failed request.
8. **Opening and yellow.** A picture of the title screen with the new opening sentence whole and clear of Florence. On every picture, yellow fill is only on things that can be pressed, and the three headings have no outline, pill or box.
9. **The games open.** A click on each of the seven new cards loads that game's page with no missing file and no page error.
10. **Checks.** `cd games/ecotown/game && node --test tests/*.test.mjs` passes (the timing test "predict is fast" may fail on a busy machine), and `tools/done-ticks.mjs` ends with PASS for nineteen cards.

## 7. New for the owner

- **The island behind chapter 3 is still Eco Town's island**, seen from further off. It does not show Mars. A view of Mars behind those six cards would be new building work.
- **A game that was passed over no longer gets the "Next" tag** once a later game is finished. This is so that Community Planners, which is new and second in the order, does not send back children who are already further on.
- **Community Planners' card has no figure at all**, as on the world map.
- **The strip's tiles become a little smaller** so that three rows fit one screen.
