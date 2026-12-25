# The Mars chapter: repair plan after the play of the whole chapter

This plan was written on 24 December 2026 by a design agent who did not build the games. It was written from `REPORT.md` in this folder, the two contact sheets in `pictures/between/`, `../AGREEMENT.md`, `../BUILDERS-COMMON.md`, the map of Mars in `../../world/mars/`, and four test pictures of the new title. No code was changed.

The builder who carries this out makes no design decisions and writes no sentence that a child reads. Every figure below is either proved by a test picture, and is then marked "tested", or is a starting figure with a fixed rule for what to do if it fails. Where a rule runs out, the builder stops that point and reports it with the picture. All paths start at `docs/redesign/concepts/`. The usual rules of `../BUILDERS-COMMON.md` hold: one browser at a time, plain `node` commands, ports 9520 to 9529 for work on the map and each game's own block for work in a game, and pictures at 1280 by 720 and 1366 by 768.

The points are in the order of the task. Points 9 to 12 are the smaller points of `REPORT.md` that the task did not list.

**Three places where `../AGREEMENT.md` is amended.** Each is said again at its point.

- Section 4.5: the title of games 14 to 18 is no longer the map under a haze of flat blocks. It is a cover picture of the game's own place, and the dust is one soft veil (point 1).
- Sections 4.2 and 5.4: a game that has once been completed stays finished on the maps when the child replays it (point 2).
- Section 4.5 and each game's opening: the sentence that asks for a click is shown only at the moment the sign pops, in all six games, as section 4.3 already asks for Space Station (point 5).

---

## 1. The title pictures of games 14 to 18

**Decision.** The title becomes a cover picture: the game's own place, standing complete, seen from low on the ground looking east at Longridge under the evening sky, with the game's name and "Start" in the sky above it. The flat blocks of haze are removed altogether; when "Start" is pressed, one soft veil of dust covers the picture, and it clears to show the map of Mars exactly as the arrival begins today. Space Station's title stays as it is, over the map of Earth under its clouds.

**Why.** The present title looks from the map's height through twenty hard-edged slabs, so the child sees flat tan shapes with dark gaps. The land and the models of the map are good; seen from the ground they give a horizon, a sky, the terraces of Longridge and each game's own building, so each of the five titles is different and plainly Mars. The cover shows the place complete although it has not risen yet. That is meant: it is a cover, as on a book, and the veil of dust separates it from the story.

**The test pictures.** They were made from `world/mars/demo.html` with the haze hidden, the places stood up and the camera moved; the script is `/tmp/claude-0/s/592108243613/scratchpad/chapter-plan/t.mjs`.

- `/tmp/claude-0/s/592108243613/scratchpad/chapter-plan/test-3-mbase.jpg` is Mars Base with the arrangement below. It proves the arrangement. Two faults in it are repaired by the rules below: the pole of the flag touches the "Start" button, and Signal Ridge is too large at the right.
- `/tmp/claude-0/s/592108243613/scratchpad/chapter-plan/test-4-mayor.jpg` is Mars Mayor with the same arrangement. It proves that the city reads from the ground. The dust devil stands in front of the dome and a flag touches the button; both are repaired by the rules below.
- `test-1-mbase.jpg` and `test-2-mbase.jpg` in the same folder are the two arrangements that were tried and rejected (from behind Signal Ridge, and from above with the pegs).

### 1.1 The changes

**A. `world/mars/mars.js`.** The object that `buildMars()` returns gains one function, `title(on)`. With `on` true it hides the things that belong only to the map's own view: the Earth with Lantern (`earth`), the two moons, the point of light of Albatross, the dust devil, every plot of pegs, and the track from the sky to Petrel's pad (`way.mland`). With `on` false it puts each back as it was before the call. Nothing else in `mars.js` changes.

**B. New file `world/mars/title3.js`.** It exports `TITLE3` and `titleView({ s, mars, state })`.

- `TITLE3` holds, for each of the five ids, the camera of the cover: `eye` and `at` are added to the x and z of `mars.places[id].foot`, and their middle figures are heights above the ground of the map (not added to the foot). The field of view is 34 for all five.

| Id | `eye` (x, height, z) | `at` (x, height, z) | Status |
|---|---|---|---|
| `mland` | -70, 8, 6 | 0, 10, -4 | starting figure |
| `mbase` | -80, 9, -4 | 0, 12, -8 | tested at (-80, 9, 4) and (0, 10, -4); changed by the two repairs named above |
| `mfarm` | -80, 9, -4 | 6, 12, -8 | starting figure |
| `signal` | -90, 12, 10 | 0, 13, -2 | starting figure |
| `mayor` | -120, 14, 10 | 0, 16, -6 | tested at height 13; raised for the flag |

- `titleView()` calls `mars.title(true)`; stands up every place of Mars that is in `state.done` and the place of `state.here` (`mars.stand(id, 1)`), and grows their tracks (`mars.way[id].grow(1)`), except `way.mland`; calls `mars.day(0)`; and sets `s.eye`, `s.at` and `s.fov` from `TITLE3[state.here]`. It returns `restore()`, which calls `mars.title(false)` and sets `s.eye`, `s.at` and `s.fov` back to `VIEW` of `layout.js`. `restore()` does not lower any place: `arrive3` does that when it begins.

**C. `world/mars/arrive3.js`.**

- Remove the haze of blocks: the material `mat`, the group `haze`, the list `slabs`, their lines in `apply()` and the sway in `tick()`. `TIMES3.haze` stays 1.2 seconds and every moment of the arrival (`at`, `END`) stays as it is.
- Add the veil: one `div` with the class `mars-dust`, put into `into` (a new option, default `document.getElementById('view')`) as its last child. Its opacity is set by `arrive3` and by nothing else.
- Add the option `title` (the `restore` function of `titleView`, or nothing). When it is given and the arrival is waiting, `apply()` leaves the places, tracks and plots alone and only keeps the signs hidden, and the veil's opacity is 0, so that the cover is seen clear.
- `begin()` with `title` given: `done()` is called at once, as today. The veil's opacity goes from 0 to 1 in 0.3 seconds. At 0.3 seconds `title()` is called once (the camera returns to the map's view), the arrival's own time `T` starts at 0, and the veil's opacity is `1 - smooth(T / 1.2)` from then on. The whole arrival is therefore 0.3 seconds longer than today, and `MOST3` becomes 7.3.
- `begin()` without `title`, `hold(T)`, `finish()` and `instant`: the veil's opacity is `1 - smooth(T / 1.2)`, with no first 0.3 seconds. `finish()` during the first 0.3 seconds calls `title()` first.
- With `prefers-reduced-motion`, the veil goes to 1 at once and to 0 at once after `title()` is called.

**D. `world/mars/mars.css`.** Add these rules. The first three are tested, except that the middle stop of the sky is stronger than in the tests (see the pass conditions).

```css
/* the cover of a game on Mars: the name and Start stand in the sky, and the sky is rosier than the button */
body[data-world-title="on"][data-mars-title] .world-title { justify-content: flex-start; padding-top: 5.5vh; gap: 20px;
  background: linear-gradient(180deg, rgba(150,92,120,.55) 0%, rgba(205,125,118,.42) 30%, rgba(219,164,136,0) 60%),
              radial-gradient(120% 90% at 50% 62%, rgba(0,0,0,0) 55%, rgba(74,34,40,.38) 100%); }
/* the veil of dust between the cover and the map: one soft sheet, no edges */
.mars-dust { position: absolute; inset: 0; z-index: 40; pointer-events: none; opacity: 0;
  background: radial-gradient(140% 100% at 50% 60%, #e2ad8f 0%, #d79c80 100%); }
```

`titleView()` sets `document.body.dataset.marsTitle = ''`, and `restore()` deletes it.

**E. The five openings and the demo.** In each of `mars-landing/levels/0-opening/ride.js`, `mars-base/levels/0-opening/map.js`, `mars-farm/levels/0-opening/ride.js`, `mars-signal-crisis/levels/0-opening/ride.js`, `mars-mayor/levels/0-opening/ride.js` and `world/mars/demo.js`: where the arrival is made with `wait` true (the game opens with its title), call `titleView({ s, mars, state })` after `buildMars()` and the signs, and pass its answer to `arrive3` as `title`. Where the arrival is made without a title (the child comes back from the game's map or the ride), nothing changes. Point 5 adds the three style sheets to the pages that lack them; the title needs `mars.css`.

**F. `world/mars/NOTES.md`.** Section "How a game opens the map" gains one step for `titleView()` between steps 3 and 4, and `demo-shots.mjs` takes its first picture, "title", as before.

### 1.2 Pass conditions, for each of the five covers at both laptop sizes

The builder takes `mbase` first, at 1366 by 768, looks at it and puts it right before taking the others.

1. No flat tan block and no dark gap is in the picture. The whole name, the whole "Start" button and the turning outline are in the top 32 per cent of the picture.
2. The sky fills the picture from its top down to between 38 and 55 per cent of its height at the middle column. If it does not, change the height of `at` by 1 at a time (a higher `at` moves the land down), by at most 5.
3. The game's own landmark is whole in the picture, between 14 and 34 per cent of the picture's width, and its middle is between 30 and 70 per cent across. If it is too small, move `eye` 10 nearer along its x, by at most 30; if too large, 10 further, by at most 30.
4. No model, pole or cloth comes within 24 pixels of the name or of the "Start" button. If one does, raise the height of `at` by 1 at a time, by at most 5 in all with rule 2.
5. Signal Ridge covers no more than 12 per cent of the picture's area in the covers of `mland`, `mbase`, `mfarm` and `mayor`. If it covers more, move `eye` and `at` 4 further north together (z smaller), by at most 16.
6. A pixel of sky 60 pixels to the right of the "Start" button has a hue of 30 degrees or less. If not, raise the 0.42 in the style sheet by 0.06 at a time, to at most 0.6.
7. The sentences of the band, the round map button, the signs, the white leader lines, the Earth, the moons and the dust devil are not in the picture.
8. After a press on "Start": a picture at 0.3 seconds is all dust with no edge in it; a picture at 0.9 seconds shows the map of Mars through thinning dust, from the map's own view; and the last picture of `demo-shots.mjs` is the same as the last picture of `world/mars/pictures/arrive-5/` for that game, with the sign popped and pressable.
9. `demo-shots.mjs` reports no page errors, and each game's own opening play (`play.mjs` in its `0-opening` folder) passes.

The builder puts the ten cover pictures on one contact sheet, `world/mars/pictures/title-covers.jpg`, with a yellow button laid on each as in `map-shots.mjs`, part `yellow`.

---

## 2. "Replay Mission"

**Decision.** A game that has once been completed stays finished on the map of Mars and on the map of Earth while the child replays it, so its tick, its building and the place of "Next" do not move. "Replay Mission" clears only the marks of that one game, and never another game's "instructions seen" marks.

**This amends `../AGREEMENT.md`.** Section 4.2 said that a game is finished for the map when `complete` is true. It now reads: a game is finished for the map when `complete` is true in `<prefix>.game.v1`, or when `once` is true in `<prefix>.rewards.v1`. Section 5.4, `newAttempt`, said that it calls the instruction module's `forget()`. It now reads: it forgets only the runs of that game. The builder adds these two sentences to the agreement under a line "Amended on 24 December 2026 by the chapter repair plan".

### 2.1 The changes

**A. `mars-chapter/shell/attempt.js`.**

- `gameRecord(prefix).complete()` also writes `once: true` into `<prefix>.rewards.v1`, keeping everything else that is there.
- `newAttempt(prefix, D, keys)`: before it clears anything, if the game's record says `complete`, it writes `once: true` into `<prefix>.rewards.v1`. This covers a record made before this repair.
- `newAttempt` no longer calls `forget()` with nothing in the brackets. It removes every key of the device's memory that begins with `instruct:seen:<prefix>:`, and no other instruction key.
- `attempt.js` gains `runKey(prefix, name)`, which gives `<prefix>:<name>`.

**B. The six games.** Every call of `pages()` and `hold()` of `instruct/instruct.js` that passes a `key`, in the levels and the joined game of each of the six Mars games, passes `runKey(PREFIX, <the key it passes today>)` in its place. `instruct/instruct.js` is not changed, because games 4 to 12 use it. Where a level calls `forget(key)` itself, it uses the same `runKey`. The builder lists the changed calls, by file, in each game's `game/NOTES.md`.

**C. `world/state.js`.** For the six ids of chapter 3 only, a game is also finished when `<prefix>.rewards.v1` holds `once: true`. The prefixes are those of section 6.5 of the agreement. `chapter3Reached()` uses the same test. A started game that is also finished counts as finished, as today, so the sign of a replayed game is its round tick and never a board with the word for carry on.

**D. Nothing changes inside a game.** After "Replay Mission" the game itself begins again at its first level, and its own map shows its levels as not yet played, as section 5.4 says.

### 2.2 Pass conditions

1. A check in Node or in one browser page, `mars-chapter/shell/replay-check.mjs`: with instruction marks set for `spacestation:`, `marslanding:` and `marsbase:` and a complete record of Mars Base, `newAttempt('marsbase', …)` leaves every `spacestation:` and `marslanding:` mark, removes every `marsbase:` mark, leaves `mars.marks.v1`, and leaves `once: true` in `marsbase.rewards.v1`.
2. `world/mars/state3-check.mjs` gains the case: `marsbase.game.v1` is `{ done: [], complete: false, attempt: 2 }` and `marsbase.rewards.v1` holds `once: true`; then `mbase` is in `done`, and `next` is `mfarm` when Mars Farm is not finished.
3. One picture of the map of Mars at 1366 by 768 on the record of that case, in the place of `pictures/between/mbase-map-after-replay-mission.jpg`: Mars Base has its tick and its building, and Mars Farm has "Next" and the turning outline.
4. The shell's own play (`shell/play.mjs`) still passes, and one level of each game that shows instructions is opened twice to show that its instructions are skipped the second time and shown again after `newAttempt` of that game.

---

## 3. Where the child landed

**Decision.** Mars Landing records the landing place, because the map of Mars already draws the child's flag on Pale Pan when the record says so, and that flag is the child's own mark. No later game needs it: Petrel stands on its pad on Striped Shelf in games 15 to 18 wherever the child landed, as section 2.2 of the agreement says, and no later game reads it.

**The change.** In `mars-landing/levels/6-touchdown/level.js`, at the moment a set-down succeeds (the same moment at which the level writes that it is finished), add `mark('mland', { place: AIM === 'A' ? 'pan' : 'shelf' })`, with `mark` from `mars-chapter/shell/marks.js`. `AIM` is the level's own name for the chosen place, and line 68 already turns it into `'pan'` or `'shelf'` for the scene. A set-down that fails writes nothing. A later successful set-down replaces the place, as section 4.6 says.

**Pass conditions.** The level's play with the route that lands on Pale Pan ends with `mars.marks.v1` holding `mland.place` equal to `pan`, and the route that lands on Striped Shelf ends with `shelf`. One picture of the map of Mars on the first record shows the flag on Pale Pan at square (34, 10) and Petrel on its pad. If the level has no play route that lands on Pale Pan, the builder sets `AIM` by the level's own checking address and says so.

---

## 4. Twelve jobs and thirteen ticks

**Decision.** The sentence loses its number, because the map is right and the count will change again whenever a town is added. The map is not changed.

**The change.** `space-station/levels/0-opening/level.js`, the word `o1`, takes the writer's new sentence (SS-O1 in "Words needed"), and `space-station/WORDS-WRITTEN.md`, W-O1, is changed to match.

**Pass condition.** In the opening's first picture, no figure and no number word about the towns stands in Florence's band.

---

## 5. The sign in the openings, and the click that is asked for too soon

**Decision.** The sign looks the same in all six openings as on the map: a dark round number, the name, and "Next" on a dark label. In all six openings Florence first says one sentence about where we are, and the sentence that asks for the click appears at the moment the sign pops and not before.

**The cause of the first fault.** The look of the sign comes from `world/world-map.css`. The pages of three openings do not load it.

### 5.1 The changes

**A. Style sheets.** Each of these pages loads, in this order and before its own `level.css`, `../../../world/world.css`, `../../../world/world-map.css` and `../../../world/mars/mars.css`; the builder adds the ones that are missing.

| Page | Missing today |
|---|---|
| `space-station/levels/0-opening/index.html` | `world-map.css` (it needs no `mars.css`) |
| `mars-farm/levels/0-opening/index.html` | all three |
| `mars-mayor/levels/0-opening/index.html` | all three |

The joined game of each of the three (`game/index.html`) is given the same links if it loads its opening inside its own page. If a rule of the added sheets changes anything else on those pages (the builder compares the opening's pictures before and after), the builder stops and reports it and does not override the shared sheet.

**B. `world/mars/arrive3.js`** gains the option `popped`, a function called once at the moment the sign of this game pops, whether the arrival reached its end or `finish()` or `instant` brought it there.

**C. The five openings on Mars.** `done` shows the first sentence and gives the sign the class `tap`, as today; `popped` shows the first sentence and the click sentence together, the click sentence second.

| Game | First sentence, at `done` | Click sentence, at `popped` |
|---|---|---|
| Mars Landing | ML-O0, new | the sentence it shows today (`mapSays`) |
| Mars Base | MB-O0, new | the sentence it shows today (`first`) |
| Mars Farm | the first sentence of `W1` as it is | the second sentence of `W1` as it is |
| Mars Signal Crisis | `a` as it is | `b` as it is |
| Mars Mayor | MY-O0, new | `W39` as it is |

Space Station already does this through `sky3.js`; the builder only checks it.

### 5.2 Pass conditions

1. One picture of each opening with its sign popped, six on one contact sheet at 1366 by 768: every sign has a dark round with a white number, the name, and the word for next in white on a dark label with upright letters, and on Mars a white leader line to its place.
2. In each of the five openings on Mars, a picture held half-way through the arrival shows the first sentence only, and no sentence in the band has the word "click". A picture at the end shows both sentences and the sign.
3. Each opening's own play passes.

---

## 6. Noor's skin in Mars Mayor

**Decision.** It is a fault, because Noor must be plainly the same person in every game, and it is repaired in Mars Mayor by the light on the people and not by changing her colour in the code. Grey plaits, the sash and the clipboard already tell the years; her skin must not.

**What the builder measures first.** In one picture of Noor on the Town Hall steps by day and one in the evening scene in Mars Mayor, and one of Noor in the yard in Mars Signal Crisis, the builder reads the colour of a square of 6 by 6 pixels in the lit middle of her cheek and writes the three colours in `mars-mayor/game/NOTES.md`. Her colour in the code is `#b07a52` in every game.

**The change.** In `mars-mayor/city/folk.js`, one figure `SKIN_LIGHT` multiplies the skin colour of every person at the moment their skin material is made (named people and residents alike, so that their tones stay in the same order). It starts at 0.85. Nothing else in the scene's light changes.

**Pass condition and rule.** In both Mars Mayor pictures, the cheek's lightness is between 36 and 50 per cent and its hue between 16 and 30 degrees. If the cheek is lighter than 50 per cent, lower `SKIN_LIGHT` by 0.05 at a time, to no less than 0.65; if it is darker than 36 per cent, raise it by 0.05, to no more than 1. If no figure passes in both pictures, the builder stops and reports the three measured colours. The row "Noor" of `pictures/between/people-sheet.jpg` is taken again with the new pictures.

**Noor's glasses** (point 8 of the report) are left as they are. She wears them on her face while she reads in the Lab and on their cord elsewhere, and the cord is in every picture.

---

## 7. The click on the Water room that did nothing

**Decision.** A room that is ringed must always answer a click; a click that arrives while the level is still busy is kept and acted on, never dropped. The cause is not known, so the builder first reproduces it and then makes the smallest repair that meets the rule.

**What the builder looks for, in this order,** in `mars-base/levels/5-life-support-crisis/level.js` and `scene.js`. The click that failed was on the Water room straight after the heat pipe was mended and the view of the base came back.

1. A guard such as `live.busy` (or any flag that makes a handler return early) that is still set when the ring is drawn on the next room. The ring and the guard must change in the same call.
2. The move of the camera back to the base view: whether the clickable area of each room is worked out before the camera has stopped, so that for a moment it lies beside the room that is drawn.
3. A `pointerdown` handler that calls `preventDefault()` or takes the pointer (`setPointerCapture`) for the rag or another dragged thing and has not let it go, so that the next click goes to the old thing.
4. The clock and "Pause": whether a tick of the clock, the dimmed pause sheet or a held sentence of `instruct` is over the picture when the click arrives.
5. The play script itself: `play.mjs` waits for a step named `base` and clicks at once; whether the step's name changes before the rooms are ready.

**How to reproduce it.** A new route of the level's `play.mjs`, `--route=room-clicks`: after each mended fault, when the step is `base`, it clicks the ringed room after a wait of 0, 100, 300, 600 and 1,200 milliseconds in five separate runs of that moment, and it logs the busy flag, the step and what the pointer is over at the click. Then, in a sixth run, it clicks at 0 milliseconds, and if nothing opens it clicks the same room again one second later.

**The repair rule.** Whatever the cause: (a) no room is ringed until a click on it would be acted on; and (b) a click on a ringed room while the level is busy is remembered and acted on as soon as the level is free, within two seconds, once. No other behaviour of the level changes.

**Pass conditions.** In all five timed runs the room opens within three seconds of the click. In the sixth run a second click is never needed. The level's straight play and the whole play of Mars Base pass once each. If the fault cannot be reproduced in the five runs at both laptop sizes, the builder still makes repair (a) and (b), says plainly in `game/NOTES.md` that the cause was not found, and gives the log of the runs.

---

## 8. The older points on the map of Mars

### 8.1 Ticks that cover their landmarks on the map screen

**Decision.** On the map screen a finished place's round yellow tick stands beside its landmark and never on it, because the building the child made is the thing to look at.

**The change, in `world/mars/signs3.js`, `tickPlaces()`.** The tick still stands on its own leader line, and its distance from the end of the line at the place still starts at 44 pixels. It now grows by 10 pixels at a time, to at most 150, until a circle of 25 pixels round the tick's middle touches no part of the landmark as the picture shows it. The landmark's outline in the picture is the box round the projected points of `mars.places[id].body`; for `mayor` it is the box round the Great Dome and its flag only, and the builder adds `mars.places.mayor.dome` (the points of the dome and its pole) to `mars.js` for this. The earlier rule that no two ticks are nearer than 60 pixels still holds and is applied after this one. The tick must also stay wholly above Florence's band and at least 110 pixels from the row of small buttons; if a tick cannot meet everything by 150 pixels, the builder stops and reports it with the picture. The leader line is drawn from the tick to the place as today, so that about 25 pixels or more of line show.

**Pass condition.** `map-shots.mjs`, part `states`, at both sizes: in the picture with all six finished, no tick's yellow round overlaps any pixel of its own landmark or of another landmark's box, and each tick has a line to its place.

### 8.2 The line to the Earth that Lantern crosses

**Decision.** The line and the tick of Space Station stand outside Lantern's path, so that Lantern never passes over them.

**The change, in `world/mars/signs3.js`.** Lantern goes 52 pixels to each side of the Earth's middle and is 64 pixels long, so it reaches 84 pixels. The line of Space Station now ends 96 pixels from the Earth's middle in place of 52 (in `tick()`, `1 - 52 / L` becomes `1 - 96 / L`), and its finished tick stands with its middle 140 pixels from the Earth's middle (in `tickPlaces()`, `52 + NEAR + 40` becomes `96 + NEAR`). The board "13 Space Station" of the unfinished state keeps its place from `layout.js`; only the end of its line moves.

**Pass condition.** `lantern-check.mjs` takes four pictures a quarter of Lantern's round apart (10 seconds apart), with Space Station finished and with it not finished: in none does any part of Lantern touch the line, the tick or the board, and Lantern is whole in each.

### 8.3 Which sign has the turning outline when the next thing is on the other map

The task named this "the 'Map of Earth' next-sign case" and no note in the folder says more, so this plan decides each case that it could mean. If another case was meant, the main session should say which.

**Decision.** The turning outline is always on the one thing that opens the next unfinished game, and the small buttons "Map of Earth" and "Map of Mars" in the row at the top right never have it.

| Where the child is | What is next | What has the turning outline |
|---|---|---|
| The map of Mars | Space Station is not finished | The board "13 Space Station" in the sky of Mars, which opens the game directly, as today. "Map of Earth" stays still. |
| The map of Mars | A game on Mars | That game's board, as today. |
| The map of Mars | Nothing; all six are finished | Nothing. "Map of Earth" stays still, because Mars Mayor hands on to nothing. |
| The map of Earth in chapter 3 | Space Station | The sign of Space Station in the sky, as today. The round sign beside the red disc is still. |
| The map of Earth in chapter 3 | A game on Mars | The round sign beside the red disc, as today. |
| The map of Earth in chapter 3 | Nothing; all six are finished | Nothing. The round sign beside the red disc is still and can still be pressed. |

**The change.** None is expected: `scratch-repair/after.log` shows the first, second, third and fifth rows already. The builder proves the fourth and sixth rows with one picture each of `world/index.html?chapter=3` (`?worlddone=` empty, and with all six ids), and repairs `world/mars/sky3.js` only if a picture disagrees with the table.

**Pass condition.** In each of the six cases, a count of the things with the turning outline gives the figure of the table (one or none), read from the page as `scratch-repair/look.mjs` does.

---

## 9. The white picture of the door in Mars Farm's ride

**Decision.** A wholly white picture is a fault if a child can see it for longer than a blink, so the glare of the dome's door is shortened and softened; the ride itself is not changed.

**The change.** In `mars-farm/levels/0-opening/ride.js` (the step that the play names `door`), the builder first measures for how long more than 90 per cent of the picture above the band is lighter than `#f4f4f4`. If that is longer than 0.4 seconds, the white sheet's strongest opacity becomes 0.7 and its whole rise and fall becomes 0.6 seconds, and its colour becomes the pale green-white of the dome's glow, `#eef7ea`.

**Pass condition.** No picture taken every 0.2 seconds through the door step is wholly one colour, and the green of the dome can be seen in the picture after the middle of the step.

## 10. The two map buttons on Mars Farm's last choices

**Decision.** Both buttons stay, because they go to different places, but their words must say which map each one opens. The sheet's small button opens the dome's own map and the band's button opens the map of Mars.

**The change.** `mars-farm/game` passes its own words for the small button of `finishedChoices()` (MF-M1 in "Words needed"), if `shell/finished.js` takes a word for it; if it does not, `finished.js` gains the option `mapWord`, used in the place of `W.toMap` when it is given. The other five games are looked at in one picture each of their last choices; any that shows two buttons with "map" in both gets the same repair with its own word (MX-M1).

**Pass condition.** In the picture of the last choices of each of the six games, no two buttons could be taken for the same thing: each button that opens a map names its map.

## 11. The flat slabs behind the titles

This is point 1.

## 12. Green ticks in the openings and yellow ticks on the maps

**Decision.** This is meant and stays. A yellow tick can be pressed and a green tick only tells, which is the owner's rule that yellow means "press me".

---

## Words needed

No sentence was written here. The writer writes each item to the house rules in `tools/text/prompt.md`, the owner's word rules and `../WRITER-COMMON.md`. Florence is never wrong, never incomplete and never unsure. None of these sentences may ask for a click, except where the table says so.

| Id | Where it appears | What it must say | Limit |
|---|---|---|---|
| SS-O1 | Space Station, the opening on the map of Earth, Florence's first sentence in her band (it replaces W-O1). | That the city has finished all of its jobs and that Kestrel has flown up from Rocket Base. It gives no number of jobs or towns. | One sentence, at most 22 words. |
| ML-O0 | Mars Landing, the opening on the map of Mars, Florence's first sentence while the dust clears, before the sign pops. | That this is Mars, seen from above, and that nothing has been built here yet except three supply crates that came down first. | One sentence, at most 24 words. |
| MB-O0 | Mars Base, the opening on the map of Mars, Florence's first sentence while Petrel and the base rise, before the sign pops. | That the lander is down, and that a first base has been built from the crates under the cliff. | One sentence, at most 24 words. |
| MY-O0 | Mars Mayor, the opening on the map of Mars, Florence's first sentence while the city rises dome by dome, before the sign pops. | That the settlement has grown, dome after dome, into a city. It may say that this took many years, and it gives no figure for them. (Section 8, point 4 of the agreement left the years to the writer and the owner.) | One sentence, at most 24 words. |
| MF-M1 | Mars Farm, the sheet of three choices on a finished mission, the small button under them that closes the sheet and shows the dome's own map. | That it opens the map of the dome, in words that cannot be mistaken for "Go to the Mars map" (W229) beside it. | Two to five words. |
| MX-M1 | The same small button in any other of the six games that point 10 finds with two buttons that both say "map". | That it opens that game's own map, named by its place (the station, the basin, the base, the ridge or the city). | Two to five words each. |

No new word is needed for points 1, 2, 3, 6, 7, 8, 9 and 12. The sentence that confirms "Replay Mission" in `shell/words.js` stays as it is; it is still true.

---

## What the builder sends back

For each point: what was changed, the path of the picture or check that shows its pass condition, and anything that stopped at a rule's limit. One contact sheet of the ten covers, one of the six openings with their signs, and the map of Mars with all six finished at both sizes. Nobody has judged movement or sound on this machine; the veil of dust and the arrival still need a person at a laptop.
