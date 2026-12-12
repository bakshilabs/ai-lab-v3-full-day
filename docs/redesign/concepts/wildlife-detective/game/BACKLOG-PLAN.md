# Wildlife Detective: the plan that answers the playtest backlog of 12 December 2026

This is a plan for an Opus builder. It answers every "Game 5" row of `docs/feedback/2026-12-12-games-4-6-improvement-backlog.txt` and applies the general rows to this game. Nothing in the game was changed to write it.

The shared parts (the discovery module, the world map and the journey, the round corner button, the "Next" and "Back" instruction module and the one question sheet) are designed in `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`, which this plan calls "the shared plan". This plan uses those parts by their names and does not design them again. The game builder starts only after the shared builders have finished (see the order of work at the end).

**Rules that hold throughout.** Florence is never wrong; Spotter, the Tracker and Buoy 3 can be. There is no score, timer, budget or failing. The game is played with a mouse on a laptop screen, and every picture is checked at 1280 by 720 and 1366 by 768. Yellow is only for things that can be pressed, and the likeliest next press has the turning outline. The builder writes no sentence that a child reads: every new sentence is listed in section 14 by what it must say, and a Sonnet writer writes it. Where this plan gives words in quotation marks for something new, they are working names, not final words. Folder names below are inside `docs/redesign/concepts/wildlife-detective/` unless a longer path is given.

## What I checked, and how

I read the code of all eight levels, the game page and the shared reserve, and looked at the contact sheet of the whole play and at single pictures of the opening, Follow Ripple and The River at Dawn. I ran two tests with the real mouse in the cloud container at 1280 by 720.

- **The River at Dawn, "Walk on": the fault is confirmed.** A click on the words "Walk on" does nothing, because the words are a separate label that looks like a button and cannot be pressed; only the footprints beside them can. A click on the footprints while a person is still greeting the family (about three to four seconds) is thrown away without any sign. Holding the button down only works because the click then lands after the greeting has ended.
- **The Whole Picture, the ring: the fault is confirmed.** Dragging the size handle to the left edge made a ring of radius 57 whose handle was drawn 700 pixels away from the pointer. Dragging on gave radius 75, larger than the picture, with the move handle pushed on top of the legend. The level then moved on to the next step by itself 1.7 seconds after I let go. The ring can be made smaller, but only by pulling the one handle towards the ring's middle, and the handle is not where a child would look for it.

The other causes were found by reading the code and are marked "read, not run" where they are described. I could not reproduce the opening glitch in the cloud, where the game draws one or two pictures a second; section 3.2 says what the builder must record first. Nothing here has been seen working, so every size and place is to be confirmed in the builder's pictures.

---

## 1. The evidence journey (the heart of this plan)

### 1.1 What is wrong today

Each activity ends with a result of its own kind (a wall of prints, postcards, a table of readings, a ring), and Florence moves the child on. The ten cards that the child reasons with on the Case Board are made inside the Case Board's own code (`CARDS` in `levels/5-the-case-board/level.js`). A child therefore meets "Many fish live at the Upper Riffle" as a ready-made card and has no reason to feel that they found it. That is why the playtesters could do every activity and still not say what was wrong with the river.

### 1.2 The chain the child should be able to say at the end

1. **Who is missing, and where?** The cameras show plenty of animals above the Footbridge and nothing alive at Kingfisher Pool. (Night Cameras)
2. **Did they die or move?** Ripple the otter left the pool and now fishes at the Upper Riffle. The animals moved upstream. (Follow Ripple)
3. **What is wrong with the pool?** The water in the pool has too little oxygen for fish. The water below the Old Pipe is clean. (Rain on the River)
4. **What is doing it?** A green carpet of weed covers the pool and is growing downstream. (The Whole Picture)
5. **So which idea holds?** Not a hunter, not the pipe: the carpet weed. (The Case Board)

Each numbered line is a **finding**: one sentence the child understands and keeps. The findings are the cards on the Case Board.

### 1.3 Should Rain on the River come earlier? My recommendation, and the default

**I recommend keeping the order, and this plan is written for the kept order.** The present order asks the questions in the order a detective would: who, where, why, what. If the water is tested second, the child knows the pool is short of oxygen before the hunter and the pipe have been raised as ideas, and the Case Board has nothing left to decide. The real weakness is not the order. It is that Night Cameras and Follow Ripple end without saying what was found, so the child reaches the water test without a question in mind. Sections 4 and 5 give those two levels guided noticing and a finding at the end, and section 1.6 makes the ranger say the question that the next level answers.

If the owner prefers Rain on the River second, the cost is this: the map order and `LEVELS` in `game/game.js` change, Florence's map sentences and the sample records in `readyBefore()` are rewritten, the pipe theory must be raised in the opening, and the Whole Picture's water thread must cope with a child who has not sampled. It is about two days of extra work and I would expect a flatter story. It is question 1 for the owner.

### 1.4 One file that holds the findings (new file: `reserve/findings.js`)

The ten cards move out of the Case Board into one file that every level and the game page read.

```js
export const FINDINGS = [ { n, from, place, kind, pic, found: { text, says, fit }, open: { text, says, fit } | null, who } … ];
export function findings(rec)   // the ten cards for this child, each with state 'found' | 'open' | 'later'
export function fromLevel(rec, part)   // the cards that the level which writes `part` hands over
export const WEIGHS = { 1: { hunter, pipe, weed }, … };   // section 8.2
```

- The text of each card and its "not checked" form are moved, unchanged, from `CARDS` (lines 68 to 83 of the Case Board's `level.js`); the test for which form to use is moved from `FOUND` in the same file. No sentence is rewritten by the builder.
- `from` says which level hands the card over: card 10 (the angler's word) from the opening, part `quiet`; cards 1, 2, 3 and 4 from Night Cameras, part `cameras`; card 5 from Follow Ripple, part `ripple`; cards 6, 7 and 8 from Rain on the River, part `water`; card 9 from The Whole Picture, part `picture`.
- `state` is `'found'` when the child did what the card needs (for example, lifted the branch at dawn for card 3), `'open'` when the level is finished but the child did not check that thing (the card's "not checked" form), and `'later'` when its level has not been played.
- `pic` names a small picture for the card, 160 by 100 pixels, drawn by one new function in the same file from the reserve's own blocks: a riffle with fish, a mink, a branch, a dark frame, an otter, a tube, a strip, a buoy, the green carpet and the angler. The builder renders the ten once and looks at them on one sheet before using them.
- The record is not changed. `findings()` reads the parts each level already writes.

### 1.5 Every evidence level ends with "what we found"

At the end of the opening and of levels 1 to 4, after the level's present result and before the present closing button, one new step is added. It is the same in each level, built once as `reserve/found-step.js` (`foundStep({ cards, say, tray, button, colour })`) and its style sheet.

What the child sees, step by step:

1. The picture dims a little. The level's card or cards come up from the place the evidence came from (the print wall, the canoe, the test bench, the ring) and stand in a row in the middle of the picture, each 220 pixels wide: the small picture, the sentence, and a thin edge in the child's own colour for a found card. An open card has a dashed grey edge and a small plain line saying it was not checked.
2. Florence says one or two sentences in her band that state the finding in plain words and name what is still not known (words F1 to F5 in section 14). The sentence is built from the cards' states, so it is true for this child.
3. The band has one yellow button with the turning outline, working name "Put it in the case file". On the press, the cards fly to a small folder picture at the right of the band, a soft thud plays for each, and the folder shows how many cards it holds in words ("4 of 10 findings"). Then the level's own closing button appears as now.
4. Nothing moves on by itself. A child who leaves by the map button before pressing still has the cards, because they are made from the record.

The four-icon evidence pile that some levels show in a corner today is removed from every level (it is explained nowhere). The folder is shown only during this step.

Picture that proves it: each of the five levels at its finding step, at 1280 by 720, with a record where everything was checked and one where the optional check was not made.

### 1.6 The questions are said aloud as they arise

So that each level begins with a question, the ranger says one sentence at the end of each finding step, after the cards are filed (words R1 to R4): after the opening, that we must find out who is missing and where; after Night Cameras, that perhaps a hunter is taking the fish, and that Ripple will show us whether the animals died or moved; after Follow Ripple, that the animals moved, so something is wrong with the pool, and that some people blame the Old Pipe; after Rain on the River, that the pipe's water is clean and the pool is short of oxygen, so we need to see the whole pool from above. These are held with `hold()` from the shared instruction module, so the child presses "Next".

### 1.7 The case file on the map (file: `game/game.js`, `game/game.css`)

The map's row at the top right gains one more small still yellow button after "My discoveries", working name "Case file". It opens a paper sheet over the map with the ten cards in two rows of five, in the order of the chain in 1.2. A found card is in full colour with the child's edge; an open card has its dashed edge and the name of the level where it can be checked; a card from a level not yet played is a dashed empty place with only the level's name. A close button and a click outside both close it. Florence's map sentence (`florence()` in `game.js`) gains one clause built from the newest found card. This is question 2 for the owner, because it adds a button to the map.

---

## 2. Discovery points: this game's ledger (new file: `reserve/discoveries.js`)

The module, the glass in Florence's band, the book and the fact card are the shared plan's sections 1.1 to 1.8. This game supplies the list below in the form that section 1.1 fixes, calls `glass(DISCOVERIES, { show, slip: 'right' })` in levels 1 to 5, calls `found()` at the moments named, and calls `factCard()` in the closing after the third question.

Five mini-games carry 20 each: Night Cameras, Follow Ripple, Rain on the River, The Whole Picture and The Case Board. The opening, The Rescue Plan and The River at Dawn carry none, which follows the Game Design Documentation's five mini-games for this game. In each level the three events are one thing noticed (5), one thing tested (5) and one judgment improved by evidence (10). None is given for speed, for repeating, for clicking about or for a quiz answer, and each can still be earned on a later play.

| id | Points | Kind | Awarded at the moment when | Why it is worth a discovery |
|---|---|---|---|---|
| `cameras.guide` | 5 | notice | The child rests the pointer on a marked part of the field guide while a photograph is open (the first time). | Looking at the animal's own features is the observation the whole game rests on. |
| `cameras.look` | 5 | test | The child's first visit to a camera's place at dawn finishes. | Going to look is a test of a machine's guess. |
| `cameras.repin` | 10 | improve | The child pins an answer that differs from Spotter's, is true, and comes after a check or a dawn visit for that photograph. A child whose first pin after a check is already true earns it too. | The child's judgment beat a very sure machine because of evidence. |
| `ripple.signs` | 5 | notice | The child looks at the ripples at the Fork, or finds every print at the Footbridge. | Signs on the water and bank are evidence from today. |
| `ripple.compare` | 5 | test | The child has looked at both the Tracker's guess and the signs before choosing a way at any stop. | Two sources were set side by side. |
| `ripple.revise` | 10 | improve | The child follows the signs after looking at them, or, after the Tracker's way led to an empty pool, chooses the signs or waiting at the Footbridge. | A guess from thirty old nights gave way to what was seen tonight. |
| `water.two` | 5 | notice | One bottle has been put on at least two testers and both results are on the bench. | One sample can answer more than one question. |
| `water.compare` | 5 | test | The child has sampled Kingfisher Pool and at least one place above it. | A reading means something only beside another. |
| `water.buoy` | 10 | improve | The child settles Buoy 3 by a second sample or by lifting it. Asking the buoy again does not earn it. | A new kind of evidence settled a disagreement; asking the same machine again could not. |
| `picture.layers` | 5 | notice | Two layers are on together for the first time. | Things that sit in the same place show only when laid over each other. |
| `picture.low` | 5 | test | The child flies down to check one patch. | Spotter's label from the air was tested from close by. |
| `picture.ring` | 10 | improve | The child confirms (section 7) a ring that holds every kind of evidence available and is not very large. | The child found where the evidence agrees, without drawing round everything. |
| `board.weigh` | 5 | notice | The child weighs the board with cards pinned under at least two theories. | Each idea was given a fair hearing. |
| `board.stamp` | 5 | test | The child stamps a machine's answer and gives as the reason a card that holds. | A machine's sureness was answered with evidence. |
| `board.case` | 10 | improve | The child presents the case with the pin on the theory that the child's own board holds highest. | The conclusion followed the evidence on the board. |

The total is 100. Each event also needs a `why` (past tense, beginning "You") and a `clue` (where to look again, never the answer); these are words D1 to D30 for the writer, who is given this table. Each `found()` call passes the place of the thing the child acted on, so that the sparkle of the shared module starts there.

**The fact card.** Title and text are written by the writer from the documentation's fact: scientists can tell which animals live in a river from tiny traces the animals leave in a bottle of its water. The picture (`card.pic`) is a sample bottle of river water with small pale shapes of an otter, a trout and a heron rising from it, drawn from the reserve's blocks at 480 by 300 pixels.

Pictures that prove it: the glass in the band in each of the five levels after one award; the book on the map with some found and some not; the fact card at the closing; and a careless play (shared plan, route B) in which no discovery is awarded.

---

## 3. The arrival

### 3.1 The boat that looks flooded (file: `reserve/machines.js`, function `hull()`; read, not run)

**Cause.** The hull's side walls are centred below the water (`b.box(s * w / 2, -deep * 0.55 + lift, …, deep + lift * 0.4, …)`), so for the boat they run from 0.525 below the water to 0.025 below it. The floor and floorboards are also under the water (at -0.275 and -0.18). Only the thin rim floats above, at 0.225. The reserve has one see-through water plane at height 0, so the water is drawn across the inside of the boat. The canoe in Follow Ripple is made by the same function and has the same fault.

**Change.**
1. Side walls: centre at `-0.05 * deep + lift`, height `deep` (so they run from about 0.55 of the depth below the water to 0.45 above it), with the rim sitting on their top as now.
2. A new inner floor in each hull section: a box as wide as the section less the walls, 0.06 thick, with its top at 0.08 above the water, in the hull's inside colour. It hides the water inside the boat from every camera height.
3. `boat()`: floorboards from -0.18 to 0.11; thwarts from -0.1 to 0.2. `canoe()`: thwarts from 0.04 to 0.14. The people's seat height in `levels/0-the-quiet-river/level.js` and `levels/2-follow-ripple/level.js` rises by the same amounts, so that nobody sinks into a seat.
4. The inner floor and walls are given `renderOrder 2`, above the water's 1, so that the order of see-through things does not swap as the camera moves (shared plan, V3).

**Pictures:** `levels/0-the-quiet-river/index.html?at=ride&ridex=-90` and `levels/2-follow-ripple/index.html?at=holt`, each from the level's own camera and from one camera placed 3 units above the boat looking down. No water shows inside either hull, and each person sits on a seat.

### 3.2 The glitch at the opening (files: `levels/0-the-quiet-river/level.js`, `worldmap.js`; not reproduced)

Before changing anything, the builder records the opening on the MacBook at 60 pictures a second from the first press to the jetty, steps through it, and writes down the frame at which something jumps. There are three places in the code that can each cause a visible jump, and all three are repaired whatever the recording shows:

1. `setDive` in `worldmap.js` calls `setSun(PIECE[0], PIECE[1], 80)` at the moment the dive passes 0.2, which changes the light and shadows of the whole map in one frame. Move the call to before the dive begins, eased over the first half second.
2. `ride()` swaps to the reserve scene and starts the boat's clock in the same frame, while the first frames of the reserve are slow to draw; the boat then jumps forward. Hold the mist veil fully closed, draw the reserve for two settled frames (`reserve/settle.js` already gives this), and only then start the ride's clock and open the veil.
3. `takePhoto()` draws the jetty before the world map is shown. Do it under the title beat's clouds (shared plan 2.4), where a slow frame cannot be seen.

The opening then follows the shared plan: the title beat (2.4), the arrival on the world map with City Streets drawn and five signs ticked (2.2, 2.3, 2.5; `worldmap.js` line 25 is named there), and the travel rules T1 to T9 for the ride and the boat. For this game that means: the boat pulls away gently, runs at one speed and slows to the jetty; `checkPath()` from `world/path.js` is run on the ride's path and the boat's; a child who has seen the ride gets "Skip the ride"; and no sentence that matters is said during the ride (the angler's word, card 10, is handed over at the jetty in the finding step of 1.5, not on the water).

**Pictures:** the title beat, the map at the end of the arrival, the first second of the dive, the first frame after the veil opens, the middle of the boat ride and the landing.

---

## 4. Night Cameras (files: `levels/1-night-cameras/level.js`, `photos.js`, `level.css`)

### 4.1 Remove "Show the next picture" and everything that follows from it

**Cause (read, not run).** The button does show a second pane, but for photographs 1, 4, 6 and 8 the second picture is, by design, the same scene again, so the press seems to do nothing. It also adds "evidence" that later screens quote.

**Remove:**
- In `level.js`: `W.next`, `ICON.next`, the `chk('next', W.next)` button in `bandPhoto`, the `next` branch of `check()`, the `panel === 'next'` branch of `drawScreen`, and `'next'` in `SAMPLE`.
- In `photos.js`: the `next` sentence of each `PH[n]`. **Keep** the `photos[n].next` picture arrays, because the dawn visits use them as their stand-in clips.
- In `levels/7-the-river-at-dawn/level.js`: the three `add('next', …)` lines in `evidenceFor()` (lines 101, 105 and 109) and `'next'` in the ready-made record at line 40.
- In `game/game.js`: `'next'` in the sample records of `readyBefore()`.
- In `closing-debrief.js`: nothing mentions it today; the builder searches the whole game folder for "next picture" and `'next'` once more after the changes and lists what was found in `NOTES.md`.
- An old record that holds `'next'` in a list of checks is read without error and the entry is ignored.

The checks that remain are the field guide, the comparison with another print (photograph 6), and going to look at dawn.

### 4.2 Guided noticing

1. **The first photograph is the orientation.** It uses `pages()` with four pages (words N1 to N4): what the photograph is and where its camera stands; that the violet dotted slip is Spotter's guess and the lamps say how sure Spotter is (the teal ring of `point()` round the slip); that the field guide shows what to look for (a `tryIt` page: the child rests the pointer on a marked part of the guide, and "Show me" plays it); that the child pins their own answer, which may differ from Spotter's. The other seven photographs have no instruction pages.
2. **After the result wall, a new step, "Where was anything alive?"** The eight prints slide from the wall to a strip of the river drawn across the picture, each to its camera's place, from the Upper Riffle on the left to Kingfisher Pool on the right. Places where the child's pinned answers name a living animal get a small animal mark; the others stay bare. Florence asks the child to click the part of the river where the cameras saw nothing alive (word N5). The three parts of the strip (above the Footbridge, the Footbridge, the pool) are yellow plates. A click on the pool gets the reply that holds the finding; a click elsewhere gets the soft note, the teal ring round that part's prints, and one sentence saying what those prints show (N6, N7). It never blocks: after two other clicks Florence shows the pool.
3. Then the finding step of 1.5 with cards 1 to 4, and the ranger's sentence R2.

**Pictures:** the first photograph on each of its four pages; a later photograph with the three remaining checks and no fourth; the river strip before and after the click; the finding step.

---

## 5. Follow Ripple (file: `levels/2-follow-ripple/level.js`, `level.css`)

**Cause (read, not run).** One click on an arrow starts a glide of seven to eight seconds that the child does not steer, and nothing says who is paddling. Following the ripples at the Fork gives no postcard and no sentence. The closing reply is the same whatever the child answered and is replaced after 3.2 seconds.

### 5.1 The child's role is said and shown

The ranger paddles. The child is the lookout who chooses the way. The level opens with `pages()` of three pages (words P1 to P3): the ranger paddles and the child chooses where to go, with the ring of `point()` round the ranger's paddle; the Tracker's map shows its guess in violet and the canoe as a dot in the child's colour (a new "you" dot on the Tracker's panel that moves with the canoe); and a `tryIt` page on which one arrow plate is live: the child clicks it, the canoe moves one boat's length and stops, and "Show me" plays the same.

### 5.2 How the control moves the boat (shared plan, I5 to I7)

1. While the pointer rests on an arrow plate, a dotted line in the child's colour is drawn on the water from the canoe's bow to the place that arrow leads to, and the place's name appears in white words.
2. On the click, within a fifth of a second: the plate turns to plain white words saying that the ranger is paddling there (word P4, with the place's name), the paddle dips with its sound, the dotted line becomes solid, and the "you" dot starts to move on the Tracker's map. The line shortens as the canoe travels, which is the progress. No other plate is yellow during the glide.
3. On arrival the line is gone and a short sound plays.

### 5.3 Every try is confirmed

1. Each arrival ends with one sentence that begins with what the child followed and says whether Ripple was there (words P5 to P9, one for each of: the Tracker's way to an empty pool, the ripples at the Fork, waiting at the Footbridge, the prints at the Footbridge, the Upper Riffle). It is held with `hold()`.
2. A postcard is made at every stop, including when the child follows the ripples at the Fork, which gives none today. The postcard carries no clock time.
3. The Tracker's clock ("20:40", "20:50") is removed from its panel: no choice depends on the time (shared plan, D1).
4. **The closing choice** (`chooseAnswer`): each of the three answers gets its own reply from the record (words P10 to P12), the two cards that the reply rests on are shown beside it, and the tray holds "Choose again" and the main button to go on. `answerWords()` no longer serves all three, and `resultStep()` is reached only by a press.
5. `rangerSide()`: the ranger's words stay until the child's next press instead of leaving after 4.2 seconds.
6. Then the finding step with card 5 and the ranger's sentence R3.

**Pictures:** the three instruction pages; the pointer resting on an arrow with the dotted line; the glide half-way with the plate as plain words and the "you" dot; the arrival sentence at the Fork after following the ripples, with its postcard; each of the three closing replies; the finding step.

---

## 6. Rain on the River (files: `levels/3-rain-on-the-river/level.js`, `level.css`)

**The 12:30 clock** is a decoration with a toy response; no task uses it. Remove the plate (line 172), its placement (lines 227 to 234), its toy code (`clockHit`, `clockCount`, `blink`, lines 252 to 263), `clockPoint()` (lines 284 to 287), `TOYS.clock` (line 290) and the rule `.plate.clock` in `level.css` (lines 40 to 44). Nothing takes its place.

**Other changes.**
1. The level opens with `pages()` of three pages (words W1 to W3): rain has stirred the river and the buoys give their readings; a bottle of water is taken at a place and put on a tester (a `tryIt` page with one bottle and one tester); Buoy 3 says the pool's oxygen is good, which we can check.
2. Buoy 3's three checks stay. After each, the bench shows side by side what the buoy said, what the child did and what it showed (shared plan, F1). After "ask again", the reply must say that the buoy gave the same answer and that asking the same machine again is not a new check (word W4).
3. Every reading on the bench says what it counts and names its place in words (D2).
4. Then the finding step with cards 6, 7 and 8 and the ranger's sentence R4. If the pool was not sampled, Florence's sentence names the pool as the place still to test and the level's own "Take another sample" button is offered beside the main button.

**Pictures:** the bench and the river with no clock; the three pages; Buoy 3 after each check; the finding step with and without the pipe sampled.

---

## 7. The Whole Picture: the ring (file: `levels/4-the-whole-picture/level.js`, `level.css`)

**Causes (run).** The largest ring (`RMAX = 75`) is bigger than the picture. The size handle sits at a fixed angle on the rim, so it leaves the pointer as the ring grows. Handles are clamped to the picture's edge and so come off the ring. A press without movement starts an invisible "carry" mode in which the next click anywhere moves or sizes the ring. The step ends by itself 1.7 seconds after a release (`released()`).

**The new ring.**
1. **Limits.** `RMIN = 3`, `RMAX = 40`, `LARGE = 34` as now. In addition the ring's middle is kept inside the picture, and the radius is cut so that at least three quarters of the rim is inside the picture.
2. **Moving.** The ring is moved by dragging anywhere inside it, or by its move handle, a round yellow button with four small arrows at the ring's middle. The clicking twin (shared plan, I3): one click on the move handle lifts the ring (it rises a little, its shadow spreads, and white words say to click where it should go); the next click on the land puts it down; a click on the handle again puts it back where it was.
3. **Sizing.** One round yellow size handle with a two-way arrow sits on the rim. While it is dragged it stays on the line from the ring's middle to the pointer, so it is always under the pointer; at rest it sits on the rim at the point nearest the picture's middle, so it is never off the picture or under the legend. The carry mode is removed for size. In the band's tray stand two still yellow buttons, working names "Smaller" and "Larger", which change the radius by 3 units, so that size never needs a drag. A click on the size handle without a drag makes those two buttons pulse once.
4. **Seeing what the ring holds, all the time.** Each of the four threads lights the moment the ring holds its evidence and goes out the moment it does not, during the drag, with a soft click for each. A plain line under the legend says how many kinds are inside, in words ("3 of 4 kinds of evidence are inside the ring").
5. **Undo and start again.** Two small still yellow buttons in the tray: "Undo" puts the ring back to where it was before the last change (one step), and "Start again" puts it back to the first ring of radius 8 at the picture's middle. Earlier confirmed rings stay drawn faintly, as the `tried` list does now.
6. **Confirming.** The timed move to the next step is removed from `released()`. The tray's main yellow button, working name "This is the place", confirms. On the press the ring flashes, a stamp sound plays, and Florence says what the ring holds, in a sentence built from `holds(r)` (words G1 to G4): every kind and a small ring, which goes on to the dates; every kind but a very large ring (`r > LARGE`), which says that a ring round everything shows nothing and offers "Make it smaller" beside "Go on"; fewer kinds, which names the kinds inside and the one outside and offers "Try again" beside "Go on". After three confirmed tries without every kind, the missing kind's evidence pulses on the land inside the teal ring of `point()`. Going on is always allowed.
7. `WORDS.grown` (2.2 seconds) and the result after `pickArrow` are held with `hold()`.
8. The level opens with `pages()` of three pages (words G5 to G7): this is the reserve from the air and each layer shows one kind of evidence; the ring is moved and sized (a `tryIt` page: the child makes the ring smaller once by the handle or the button); the aim is the smallest place where the kinds of evidence meet.
9. Then the finding step with card 9.

**Pictures:** the ring at its largest (wholly readable, handles on the rim, legend clear); the size handle under the pointer in mid-drag at the left edge; the lifted ring; the tray with its five buttons at 1280 by 720 without wrapping; each of the three confirmed replies; the picture 30 seconds after a release with nothing changed. The real-mouse test `ring.mjs` of this plan's checks is repeated by the builder's play script and must end with the step still `ring`.

---

## 8. The Case Board (file: `levels/5-the-case-board/level.js`, `level.css`)

### 8.1 The cards are the child's findings

1. `CARDS` and `FOUND` are replaced by `findings(rec)` from `reserve/findings.js`.
2. The level opens with the cards arriving from the case file folder, one at a time, in the order of the chain, each with the name of the level it came from in small plain words above it and the child's coloured edge. An open card arrives with its dashed edge. This takes about five seconds and can be ended by a click.
3. `pages()` of three pages follows (words B1 to B3): these are your findings and these are the three ideas; a card is pinned under an idea on the strip that says it fits or on the strip that says it does not (a `tryIt` page with one card); when the cards are pinned, weigh the board.
4. **A card that is open can be checked now.** Its back has one small yellow button, working name "Go and check", which opens that level from the board through the game page (`open(i)` in `game.js`) and returns to the board afterwards with the card in its found form. The board is saved first (8.4).

### 8.2 Why each card supports or challenges (the table `WEIGHS` in `reserve/findings.js`)

Each card has one of three values against each idea: it supports it, it challenges it, or it says nothing about it.

| Card | A hunter is taking the fish | The Old Pipe is poisoning the water | Carpet weed is choking the pool |
|---|---|---|---|
| 1. Many fish at the Upper Riffle | challenges | supports | supports |
| 2. A mink by the Footbridge | supports | nothing | nothing |
| 2, not checked (an animal like an otter) | nothing | nothing | nothing |
| 3. The pike was a sunken branch | challenges | nothing | nothing |
| 3, not checked (a long dark shape) | nothing | nothing | nothing |
| 4. The pool's camera is too dark | nothing | nothing | nothing |
| 5. Ripple left the pool for the Upper Riffle | nothing | supports | supports |
| 6. The pool has too little oxygen | nothing | nothing | supports |
| 7. The water below the pipe is clean | nothing | challenges | nothing |
| 7, not checked | nothing | nothing | nothing |
| 8. Buoy 3 was wrapped in weed | nothing | nothing | supports |
| 8, not checked (two samples disagree with the buoy) | nothing | nothing | nothing |
| 9. A green carpet covers the pool and is growing | nothing | nothing | supports |
| 10. The angler's word | challenges | supports | supports |

The reason for each filled cell is one short sentence for the writer (words C1 to C20), which must say: for cards 1 and 10 against the hunter, that a hunter would leave fewer fish everywhere and not plenty upstream; for cards 1, 5 and 10 under the pipe and the weed, that the animals moved above both the pipe and the pool, so this fits either idea and cannot choose between them; for card 2, that a mink does hunt fish; for card 3, that the very sure "pike" was never a fish; for card 4 and every unchecked card, that it cannot tell us anything about any idea, and why (too dark; nobody looked; not tested); for card 6, that weed which covers the water uses up its oxygen; for card 7, that clean water below the pipe means the pipe is not poisoning the river; for card 8, that the weed had reached the buoy itself; for card 9, that the carpet lies exactly over the pool.

### 8.3 What the child sees when a card is pinned

1. **A pin that agrees with the table:** the pin clicks, and the reason sentence appears as a plain line under the card and stays there. This is the "why" that the backlog asks for, and it appears only after the child's own pin, so it is feedback and not an instruction.
2. **A card that fits two ideas** (1, 5 and 10): when it is pinned as fitting either the pipe or the weed, a second, thinner thread runs to the other idea, the reason says that it fits both, and it counts for both when the board is weighed. This is a change to `boardNow()`: a card's weight is added to every idea that `WEIGHS` says it supports or challenges in the direction the child pinned, not only to the idea it hangs under.
3. **A card that says nothing about the idea it is pinned under:** the pin is allowed, the card hangs pale, its line says that it does not tell us about this idea, and it weighs nothing. Card 4 and the unchecked cards therefore weigh nothing anywhere, which is the lesson about the limits of a camera.
4. **A pin against the table** (for example card 7 as fitting the pipe): it is allowed and gets no reason line. At the weighing Florence asks about at most two such cards, in the fixed order 7, 3, 1, 10, 6, 9, 5, 8, 2, with the reason sentence and the choice "Move it" or "Leave it". This replaces the fixed list in `contradiction()`. Nothing is forced.
5. With every found card pinned as the table says, the weed stands at six, the pipe at two and the hunter at minus two; with every optional check missed, five, three and minus two. The weed is highest in every case in which card 6 or card 9 is pinned for it. The builder adds a Node test that walks all the forms and confirms this.
6. The five machine slips and their stamps stay as they are; `reasonHolds` reads `WEIGHS`.

### 8.4 The board is kept

The child's pins, strips, stamps and the weighed heights are written to the record's part `board` after every pin, as now for the final state, and the board is rebuilt from them whenever the level is opened again, including after "Go and check". From the map, a finished board opens as the child left it, with "Change my board" and "Close". The River at Dawn's notebook page reads the same part.

**Pictures:** the cards arriving; a pin with its reason line; card 1 with its second thread; a pale card that says nothing; the weighing question for card 7; the board reopened from the map looking the same as when it was left.

---

## 9. The Rescue Plan (file: `levels/6-the-rescue-plan/level.js`)

The backlog has no row for this level. It gets only the general repairs: the sweep for timed words (section 12.3), the round button, and the visual pass. It carries no discoveries.

---

## 10. The River at Dawn (files: `levels/7-the-river-at-dawn/level.js`, `level.css`)

### 10.1 "Walk on" is one click (run)

1. The footprints and the words become one yellow button: `target('feet', …)` is given the words inside it, and the separate `.tname` label for it is no longer made. The button is at least 150 by 56 pixels and has the turning outline whenever it is the next press.
2. `walkOn()` no longer throws a press away during a greeting. While `greeting` is true the press is remembered, the button shows itself pressed, and the walk begins the moment the greeting ends. A second press does nothing more.
3. The nine-second timer that shows the button without a greeting stays, and the button is then live at once.
4. Every other `.tname` label in this level is checked against the standing rule: a name that cannot be pressed is plain white words with a dark edge, with no pill, border or shadow.

**Proof:** the real-mouse test `walk.mjs` repeated in the play script: a single click on the words moves the step on from `s1`, and a single click during a greeting moves it on when the greeting ends.

### 10.2 The ranger on the water, and the family on the jetty (read, not run)

1. **The ranger.** Her four stop points (`STOP[i].ranger`: `[-16.1, 21.0]`, `[-15.6, 17.4]`, `[-15.6, 12.2]`, `[-12.4, 9.3]`) lie in the pool, and she walks straight between them. Each point is moved towards the family's path until the ground under it is land (`gy(x, z) > 0.05`), and then 0.6 units further. Between stops she walks along a path of points that are all tested the same way, a little ahead of the family, and turns by the short way (`near()` from the shared plan).
2. **The family at the last stop.** `famOnJetty()` puts the family at the deck's edge with members offset by 1.3 units, which leaves two of them over the water at deck height. The jetty's deck runs from z 8.0 to 10.4 and from x -22.5 to -11.8 at height 0.76. The family is placed in single file along the deck's middle line (z 9.2), 0.8 units apart, the nearest no closer than 0.6 to the end, each with feet at 0.76. If the family has more members than fit, the rest stand on the bank at the jetty's foot.
3. The builder adds one check to the level's play script: at every stop and at the middle of every walk, every person's feet are within 0.05 of the ground or the deck under them, and nobody's place is over water unless a deck or the boat is under them.

**Pictures:** each of the four stops and the middle of each walk from the level's camera, and the last stop from a camera level with the deck, looking along it.

### 10.3 The notebook page

`evidenceFor(id)` loses its three "next picture" lines (section 4.1) and reads the child's findings from `reserve/findings.js`, so that what the notebook quotes is the same sentence the child filed.

---

## 11. The three closing questions (files: `levels/7-the-river-at-dawn/closing-debrief.js`, `closing-debrief.css`, `QUIZ-RETHINK.md`)

The layout is the shared plan's one sheet (section 5): this game's style sheet loses its rules for the places of `.dq-q`, `.dq-ev`, `.dq-side` and `.dq-answers` and keeps its notebook dressing. The standard for the questions is `docs/redesign/QUIZ-RETHINK-BRIEF.md`.

**What is wrong today.** Question 1 asks where Spotter was very sure and mistaken, and shows three prints from Night Cameras; the playtest reports that it leans on memory of the first activity. Question 3 (which check of Buoy 3 told us nothing new) is sound but narrow. Question 2 meets the standard. The three themes the owner asks for are observation, evidence and the limits of the camera's guesses, so questions 1 and 3 are replaced and question 2 is kept.

**Question 1, observation: "Which of these was seen, and not guessed?"** (a picture question)
- Evidence on the sheet: three plain cards side by side, each with a small picture and one line saying where it came from. Card A is Spotter's slip "Pike. Very sure." with the photograph of the long dark shape, and the line that Spotter is the camera's computer, which names what it thinks a photograph shows. Card B is the Tracker's violet line to Kingfisher Pool, with the line that it was worked out from thirty earlier nights. Card C is one thing that was seen, taken from this child's record, the first that exists in this order: the branch lifted out at dawn; the mink seen at dawn; the child's own bottle from the pool with its tube; and, if the child did none of these, the ranger's pole pushed through the green carpet in The Whole Picture, which every child saw.
- The three cards are the answers. Marks stay hidden until the child answers.
- Hint: a guess is worked out by a machine, and something seen is in front of a person's eyes. The hint for A: the lamps say how sure Spotter is, not that it looked. The hint for B: thirty old nights are not tonight.
- Florence's reply uses the record: it names what the child saw and what it settled.
- The first answer is stored as `quiz.q1`.

**Question 2, evidence: kept as it is** (the table of three places against four kinds of evidence, "where did all four show trouble?"). The only change is that its rows use the findings' own sentences from `reserve/findings.js`, so that the child recognises the cards.

**Question 3, the limits of the camera's guesses: "What can this photograph really tell us about the fish?"** (a word question)
- Evidence on the sheet: the dark photograph from the pool's underwater camera with Spotter's slip "No animals", beside the bright photograph from the Upper Riffle with its fish. Under them, one line that both cameras are the same kind, and one is in murky water.
- Three answers of the same form, each a full sentence: that there were no fish in the pool that night; that a fish was hiding in the dark; that it cannot tell us about fish at all, because it is too dark to show one.
- Hint: look at how much of the dark photograph can be made out. For the first answer: an empty photograph and a photograph that cannot show are different things. For the second: nothing in the photograph shows a fish.
- Florence's reply uses the record: if the child pinned "cannot tell" on that photograph in Night Cameras (`photos[6].answer === 'cannot'`) she says so; and she names what did tell us about the pool, which is the child's own sample if the pool was sampled and the scientist's if not.
- On the sheet the dark photograph brightens a little on the answer Florence meant and still shows nothing, which is the evidence's movement.
- The first answer is stored as `quiz.q3`.

The Buoy 3 question is retired. Its idea, that asking the same machine again is not a new check, is said in Rain on the River at the moment it happens (section 6, word W4), which is where it teaches best. `QUIZ-RETHINK.md` gets a dated section recording this change; the old section stays as a record.

The Mission Debrief's three paragraphs are rebuilt from the findings: "What happened" walks the chain of 1.2 with the child's own cards; "What you did" names the checks the child made. Words Q1 to Q14 for the writer cover the two new questions, their answers, hints and replies (a reply is at most 60 words and a hint at most 30, as the shared plan sets).

**Pictures:** the shared plan's contact sheet (5.4): four states of each of the three questions at 1280 by 720, and question 1's four states at 1366 by 768, once with a record in which the branch was lifted and once with one in which nothing optional was done.

---

## 12. The general rows, applied to this game

### 12.1 World entry
Section 3.2 above. `DONE` in `worldmap.js` is replaced by `worldState('wildlife')` from the shared `world/state.js`.

### 12.2 Navigation
`game/game.js` follows the shared plan 3.3 and 3.5: the round map button in a level with its words under the pointer; the globe button on the reserve map at the same place; the row at the top right in the order "My discoveries", "Case file", "Start a new game", music; no "AI Lab start page" button on the reserve map; `#mapbar` leaves the top left. "Start a new game" also calls the discovery module's `reset()`.

### 12.3 Instructions
The level starts that use `pages()` are listed in sections 4 to 8. Besides them, the builder carries out the shared plan's mechanical rule (4.4) on all eight level files, which have 68 timed waits between them. The places already known are: Follow Ripple `answerWords` (3.2 seconds) and `rangerSide` (4.2 seconds); The Whole Picture `released()` (1.7 seconds) and `WORDS.grown` (2.2 seconds); the opening's sentences during the ride. The builder writes every place found and what it became into `game/NOTES.md`, and the play script leaves every instruction page for 30 seconds to prove that the words do not change.

### 12.4 Input
Clicking is the only action needed anywhere. Dragging exists only for the ring and has its clicking twin and its two buttons (section 7). No level asks for a hold. Every arrow, plate and handle confirms within a fifth of a second (I6), and a click that does nothing useful gets the soft note and one sentence (word X1 for each level, saying what can be clicked now).

### 12.5 Information
Removed: the 12:30 clock, the Tracker's clock, the times on postcards, and the evidence pile of four icons. Kept, because the choice depends on them: the times printed on the camera photographs, which are part of the evidence. Spotter's lamps always stand with their words ("Not sure", "Quite sure", "Very sure"), and the violet dotted look is said in words the first time it appears in each level (D4). One name for one thing (D5): the builder lists every name used for the pool, the riffle, the pipe, the weed and the three machines across the levels and the questions, and sends any second name to the writer.

### 12.6 Feedback and recovery
Every level's result shows the machine's guess, the child's choice and what happened side by side (F1). The second tries are: "Look again" on the result wall of Night Cameras (already there); "Choose again" in Follow Ripple (new); "Take another sample" in Rain on the River; "Try again" and "Undo" in The Whole Picture (new); "Move it" on the Case Board. The items that deserve another look carry the teal dashed ring without the answer (F3). Going back never removes a card, a discovery or a finished level (F5).

### 12.7 The visual pass
The shared plan's list V1 to V7 is applied to one contact sheet for each level with the start, middle and end of each moving scene. The faults already known for this game are: the boat and the canoe (V3, section 3.1); the ranger in the pool and the family over the water (V2, section 10.2); the opening's jump (V6, section 3.2); the ring's handles off the ring and over the legend (V7, section 7). The builder also checks the deer and the dragonfly on the boat ride and every animal in the dawn visits against V2 and V5.

---

## 13. Progression, and the check before the next playtest

**The evidence chain comes first.** Sections 1, 4, 5 and 8 are built before any polish, because they answer the backlog's row on progression. The test of them is one that only children can give. After the next playtest, each child is asked, without the game in front of them, "What was wrong with the river, and how do you know?" The chain is working if most children name the weed and can name two findings that point to it and one idea that the evidence turned down. The main session cannot check this from pictures, and I have not checked it.

**The release check** is the shared plan's section 7, routes A to J, on the built site with the real mouse. For this game the routes mean, in particular: route B clicks the words "Walk on", clicks during a greeting, drags the ring's handle off the picture and lets go, and presses every arrow twice; route C follows the Tracker to the empty pool, asks Buoy 3 again and confirms a ring with too few kinds, and then improves each; route D plays with every optional check missed, so that every open card, the pale cards and the last fallback of question 1 are seen; route E leaves the Case Board half-pinned, uses "Go and check", and finds the board as it was. Touch is not tested, because the owner has not changed the rule of mouse only.

---

## 14. The words the writer is asked for

The builder puts a plain stand-in in each place and lists it in `game/NEW-WORDS.md`; the Sonnet writer writes the final sentence from what it must say, as given in the section named. None of the stand-ins is released.

- F1 to F5 and R1 to R4: Florence's finding sentence in each of the five finding steps, in the found and the not-checked forms, and the ranger's question after each (sections 1.5 and 1.6). The button "Put it in the case file", the count of findings, and the map's "Case file" button and sheet title.
- D1 to D30: the `why` and `clue` of the fifteen discoveries, and the fact card's title and text of 40 to 60 words (section 2).
- N1 to N7: Night Cameras' four pages, the question on the river strip and its two replies (section 4.2).
- P1 to P12: Follow Ripple's three pages, the paddling words, the five arrival sentences and the three closing replies (section 5).
- W1 to W4: Rain on the River's three pages and the reply after asking Buoy 3 again (section 6).
- G1 to G7: the ring's four confirming replies and three pages, and the buttons "Smaller", "Larger", "Undo", "Start again", "This is the place", "Make it smaller" and "Try again" (section 7).
- B1 to B3 and C1 to C20: the Case Board's three pages, "Go and check", "Change my board", the line for a card that says nothing, the line for a card that fits two ideas, and the reason sentences (section 8).
- Q1 to Q14: the two new questions with their answers, hints and replies, the source lines on question 1's cards, and the rebuilt debrief paragraphs (section 11).
- X1: one sentence for each level for a click that does nothing useful (section 12.4).

---

## Questions for the owner

1. **Should Rain on the River move earlier?** I recommend no. The present order asks who is missing, where they went, what is wrong with the water and what is causing it, which is the order a detective would follow, and the plan strengthens Night Cameras and Follow Ripple so that each ends with a finding and a question. Moving the water test to second place would give the cause away before the two other ideas exist.
2. **May the reserve map have a "Case file" button** that shows the child's ten findings at any time? I recommend yes. It is one more small button on the map, and it is the plainest way for a child to see the evidence growing.
3. **May the Case Board show a one-sentence reason under a card after the child has pinned it?** I recommend yes. It tells the child more than the board does today, but only after the child's own choice, and it is what the backlog means by showing why a finding supports or challenges an idea.
4. **May a finding that fits two ideas count for both on the Case Board?** Three findings (the fish upstream, Ripple's move and the angler's word) fit both the pipe and the weed. I recommend yes, because it is true, and because it shows the child why the water test and the air picture were needed to choose between the two.
5. **May the question about Buoy 3 be retired** in favour of the two new questions on what was seen and on what a dark photograph can tell us? I recommend yes; its idea is then taught inside Rain on the River, at the moment the child asks the buoy again.
6. **Should The Rescue Plan carry discoveries?** I recommend no, so that the five mini-games carry 20 each as the Game Design Documentation sets out, and a child's choice of rescue plan is never rewarded as right or wrong.

## The order of work

1. **Wait for the shared builders** (the discovery module, the instruction module, the question sheet, the world and the round button), as the shared plan's order sets out, because this game's files use all five.
2. **Repairs that stand alone, which may be done while waiting** because they touch no shared file: the hull (3.1), the clock and the Tracker's clock (6, 5.3), the removal of "Show the next picture" (4.1), "Walk on" and the staging at dawn (10.1, 10.2), and the ring (7) without its instruction pages. Each has its picture or its real-mouse test.
3. **The evidence journey:** `reserve/findings.js` with its ten small pictures and its Node test; the finding step in the opening and levels 1 to 4; the ranger's questions; the case file on the map; then the Case Board on the shared findings with the reasons, the two-idea rule, "Go and check" and the kept board.
4. **Guided noticing and confirmation** in Night Cameras and Follow Ripple, and the instruction pages in every level, with the sweep for timed words.
5. **The ledger** (`reserve/discoveries.js`, the glass and the fifteen `found()` calls) and the fact card.
6. **The opening** under the title beat, the arrival and the travel rules, after the Mac recording of the glitch.
7. **The two new questions** and the rebuilt debrief on the shared question sheet.
8. **The words** go to the writer as soon as each part's stand-ins exist, and come back before the pictures of that part are judged.
9. **The visual pass, then the release check** on the built site, and the main session's look at every contact sheet.
