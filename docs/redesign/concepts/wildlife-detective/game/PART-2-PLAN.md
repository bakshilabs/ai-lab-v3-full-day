# Wildlife Detective and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Wildlife Detective, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 5 runs from line 739 to line 885. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/wildlife-detective.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size, place and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. Every guess, every "very sure" and every mistake belongs to Spotter (the cameras' computer), the Tracker or Buoy 3, and Florence only says what a check showed. The game is played with a mouse on a laptop screen, and no word says "swipe" or "tap". No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on Wildlife Detective that stay**, because the brief does not speak against them: the order of the levels, the boat ride that opens the game, the child's colour, the "Case file" on the map, the reasons on the Case Board and the findings that count for two theories, the round map button with no menu, "Give me a hint" on every question, and the first two of Florence's three questions as redesigned on 10 and 12 December.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `wildlife-detective/game/game.js` with `index.html`. "A level" is one of the eight pages that the game page opens in a frame. "The record" is `wildlife.v1`, and "the list" is `wildlife.game.v1`. "The map" is the reserve map that the game page draws. `R` is what `buildReserve()` gives back.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| Opening (not a mini-game) | Level 0, The Quiet River | It stays. It gains the briefing card and one changed sentence (section 4). |
| 1. Camera Trap | Level 1, Night Cameras | It already is the record's mini-game, with Spotter in Florence's place. It stays. Two of its three discoveries get the record's own triggers (section 3). |
| 2. Animal Tracker | Level 2, Follow Ripple | It already is the record's mini-game, with the Tracker in Florence's place. It stays, and nothing in it changes. |
| 3. Water Lab | Level 3, Rain on the River | It already is the record's mini-game. It stays. One discovery gets the record's own trigger. |
| 4. Evidence Map | Level 4, The Whole Picture | It already is the record's mini-game. It stays. Two discoveries get the record's own triggers. |
| 5. Case File | Level 5, The Case Board | It becomes the record's mini-game with one named addition: before the child presents the case, the child writes the case report in three lines, "what we saw", "what we worked out" and "what we do not know yet" (section 5). |
| Final challenge | Level 6, The Rescue Plan | It stays as the final challenge, and it now answers the case report: the crew acts on the child's case, three weeks pass, and the line "what we do not know yet" gets its answer (section 6). The mission is complete when the child keeps a plan that cleared the pool. |
| Creative exploration, "My Nature Reserve" | Nothing | It is built new, in a new folder `wildlife-detective/my-reserve/`, from the shared reserve and its plants, animals and cameras (section 8). |
| Debrief, questions and farewell | Level 7, The River at Dawn | It stays, cut into pieces that the shared ending can run in the brief's order. The fact card goes, and the third question is replaced (section 7). |

Where the built game does not meet the record, said plainly:

- **The record's doubtful helper is Florence, and the built game's is never Florence.** "Florence's confidence", "Florence's label", "Florence's predicted route" and "reject at least one Florence conclusion" are Spotter's, the Tracker's and Buoy 3's in the game. That is the owner's rule and it stays.
- **The record's final challenge is one sentence, "Submit a defensible case that distinguishes evidence, inference and uncertainty", and it is the same sentence as the third discovery of Case File.** Today the game has no step in which the child tells what was seen from what was worked out and from what nobody knows yet. This plan builds that step once, in The Case Board, and makes The Rescue Plan the place where the submitted case is put to the test (decision 1).
- **The Rescue Plan is not in the record at all.** It is kept, because the owner's decision of 12 December keeps the order of the levels and because a case is only shown to be defensible when somebody acts on it.
- **The record's Case File says "different runs can change one misleading clue".** The built board is made from the child's own findings, which differ from child to child and from attempt to attempt, and nothing more is built for this (decision 9).
- **Five of the fifteen discovery triggers reward something close to the record's event but not the same.** They are changed (section 3). Three others that the audit called "close" are kept, with the reasons given there.
- **The game is longer than the record's hour.** It has an opening, a rescue and a walk at dawn beyond the record, and the report and the creative play add to it. Nothing is cut (decision 2).

---

## 2. The catalogue entry and the data

The game's id is `wild` and its prefix is `wildlife`, as `explorer/catalogue.js` already has them. The list stays `{ done: [...] }` with the numbers 0 to 7, because the start page and the maps read it, and 7 is still written only when the farewell has ended.

New file `wildlife-detective/game/rewards-data.js`:

```js
import { word } from '../../explorer/words.js';
export const REWARDS = {
  id: 'wild',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'wildlife-investigator', title: 'Wildlife Investigator',
    career: 'Ecologists investigate wildlife and use different kinds of evidence to understand the natural world.',
    colour: '#2f6650', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Checking evidence',
  briefing: word('W-brief-wild'),
  creative: { key: 'wildlife.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: false },
};
export const KEYS = ['wildlife.v1', 'wildlife.game.v1', 'wildlife.findpics.v1'];   // what a replay clears; the quiz answers are inside wildlife.v1
export const NAMES = ['The Quiet River', 'Night Cameras', 'Follow Ripple', 'Rain on the River', 'The Whole Picture', 'The Case Board', 'The Rescue Plan', 'The River at Dawn'];
```

The badge's title and the career sentence are the brief's, word for word. The briefing is the writer's `W-brief-wild`, which is already in `explorer/words-written.js` and gives the certain-sounding voice to the cameras. The badge's edge is the dark river green of the ranger's canoe, `#2f6650`. The concept label on the screen comes from `explorer/words.js` (`W-concept-wild`), which already holds the writer's label. The creative play's photographs have a key of their own, `wildlife.creative.photos.v1`, which no replay clears (section 8.7).

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger stays in `wildlife-detective/reserve/discoveries.js`, with `game: 'wildlife-detective'` and `key: 'wildlife.discovery.v1'`. Each of levels 1 to 5 keeps three events of 5, 5 and 10, which is 100. The opening, The Rescue Plan, The River at Dawn and My Nature Reserve carry none. The child never sees a figure or the word "points".

**What is taken out of the file:** the `card` entry with its drawn picture `PIC`, every `clue`, and the words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard`. The words `glassSays`, `myDiscoveries`, `bookTitle` and `closeBook` stay.

**Nine events stay exactly as they are**, with their ids, their triggers and their sentences: `cameras.repin`, `ripple.signs`, `ripple.compare`, `ripple.revise`, `water.two`, `water.compare`, `picture.layers`, `board.weigh` and `board.stamp`. A tenth, `board.case`, keeps its id but gets a new trigger and a new sentence. `board.weigh` is kept as the record's "review evidence strength", because the weighing is where the child sees how much each card moves each theory. `board.stamp` is kept as the record's "compare strong and weak conclusions", because the child sets a machine's very sure answer against a card that was checked.

**Five events are new and replace five old ones.** An old id that is still in a child's stored ledger is no longer in the file and is simply not counted; the builder proves this with the check of section 10.

| New id (the old id it replaces) | Level, points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `cameras.clues` (`cameras.guide`) | 1, 5, notice | In `lightPart()` of `1-night-cameras/level.js`, with the field guide open and `oriented` true: the pointer rests on a marked part whose key differs from one that was already rested on for the same open photograph. The level keeps a set of rested keys for each photograph number. | The second marked part lights in the photograph; `at` is that mark in the guide. |
| `cameras.species` (`cameras.look`) | 1, 5, test | In `otherChoices(n)`: the child opens the row of other possible animals for a photograph on which at least one check has been used (`ans[n].checks.size` is 1 or more, or `ans[n].clip` is there). It is awarded when the row shows. | The possible animals side by side under the photograph; `at` is the row. |
| `water.habitat` (`water.buoy`) | 3, 10, improve | In `trustStep()` of `3-rain-on-the-river/level.js`: the child presses the button that goes on to the rack (`WORDS.seeRack`) while `buoyCheck.trust` is `'samples'`, and Buoy 3 was settled by a new kind of check (`buoyCheck.second` is above 0 or `buoyCheck.lifted` is true), and the tubes hold Kingfisher Pool (`S4`) and at least one place above it (`S1`, `S2` or `S3`). Both old calls for `water.buoy` are taken out. | The rack of tubes along the river, which shows too little oxygen only at the pool; `at` is the middle of the picture. |
| `picture.agree` (`picture.low`) | 4, 5, test | The old trigger of `picture.ring`, at line 516 of `4-the-whole-picture/level.js`: the ring lights all four threads and is not too large. The call in `flyDown()` is taken out. | The four threads alight; `at` is the ring's grip. |
| `picture.gap` (`picture.ring`) | 4, 10, improve | In `flyDown('pipe')`: the child flies down to the Old Pipe, the one patch for which Spotter shows only three lamps, before the ring has been accepted (the step is `'patches'` or `'ring'`). It is awarded when Florence's sentence about the stain shows. | The orange stain from close by, with Spotter's name for it; `at` is the patch's label. |

**`board.case` (level 5, 10, improve), new trigger.** In `present()` of `5-the-case-board/level.js`: the pin is on a theory that the child's own board holds highest (as now), and the case report of section 5 was finished with at most one slip sent back (`report.sentBack` is 0 or 1). Until the report is built (stage 2 of section 11), the old trigger stays.

Each new event's `why` is the writer's sentence with the id `D-` followed by the event's id (see "Words needed").

**The sums, to be proved by the check script of section 10.** An attentive child who plays straight through, uses the field guide, follows the signs, settles Buoy 3 with a second bottle, looks at the Old Pipe and sorts the report with one slip sent back earns all fifteen, which is 100; the same child without the Old Pipe and without a true answer against Spotter earns 80. A child who clicks through earns `picture.agree` and `board.stamp`, which the levels cannot be finished without, and perhaps `picture.layers` and `water.compare`, which is 20 at most, and finishes the mission with the postcard and the badge. Nothing in the game waits for a discovery. If the careless play of section 10 ends at 75 or more, the builder reports it and changes nothing.

Each of levels 1 to 5 goes on showing the glass with its present call. My Nature Reserve and the three pieces of the closing never show the glass.

---

## 4. The briefing and the opening of the game

The order when a new attempt begins is: the offer of Game 0, the title with "Start", the world map, the boat ride, the briefing card at Brook Landing, and then the ranger.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. Before it opens level 0 for an attempt in which nothing has been played, it calls `await offerStartHere({ name: 'Wildlife Detective', then: location.href })`.
3. **The title and the world map** are level 0's own, as now. Florence's sentence on the world map, "Your family has finished Robot Farm. The next place on the map is Riverbend Reserve.", is replaced by `S-map-say`, which does not speak of another game, because the brief asks that every mission can be played by itself.
4. **The boat ride** plays in the first attempt only. In a later attempt the game page opens level 0 with `at=landing`, as it already does when a child plays the opening again from its plate.
5. **The briefing card.** In `landing()` of `0-the-quiet-river/level.js`, when the boat lies at Brook Landing and the picture is clear, and before the ranger's first words, the level calls `await briefing({ id: 'wild', text: REWARDS.briefing })`, with the imports written from a level's folder (`../../../explorer/briefing.js` and `../../game/rewards-data.js`). The card stands over the landing with the ranger waiting on it. While `<body>` carries `data-brief="on"` the level lets its picture fill the page and shows no ring, no lure and no speech. When the card's button is pressed, the ranger speaks as now. Test picture T3.

`m.briefed()` keeps the card from showing again in the same attempt, so the opening played again from its plate does not show it.

---

## 5. The Case Board: the case report in three lines

One builder makes this in `5-the-case-board/level.js` and its style sheet. Nothing else in the level changes.

### 5.1 Where it stands in the level

Today the child pins the detective's pin on a theory and the band then offers "Present the case". From now on, when the pin is on and at least one stamp holds, the band offers one yellow button with the travelling outline, `B-report-open`, in place of "Present the case". Pressing it opens the report. "Present the case" comes when the report is finished. A child who moves the pin afterwards keeps the finished report, and its middle slip changes its theory by itself.

### 5.2 What the child sees

- **The sheet.** One pale paper sheet, 760 pixels wide and 400 high, in the middle of the picture over the board, which is dimmed to 55 per cent behind it. At its top stands `B-report-title` in ink words of 26 pixels, with a speaker button from `speakable()`. Under it are three rows, each 96 pixels high. At the left of a row, 250 pixels wide, stands its heading in ink words of 20 pixels with a small ink picture before it: an open eye for `B-head-seen`, two cards joined by a string for `B-head-worked`, and a question mark for `B-head-unknown`. The headings have no box. At the right of each row is an empty place for one slip, 440 pixels wide and 84 high, shown as a thin dashed ink line while nothing is held.
- **The three slips** stand in the tray of Florence's band, side by side. Each is a raised yellow card, 250 pixels wide and 84 high, with a picture 64 pixels square at its left and its sentence in ink words of 15 pixels that may wrap to three lines.
  1. The seen slip is one of the child's own found cards: among the cards pinned on "Fits" under the pinned theory, the one with the greatest weight for that theory (`weighsOf(card)[theory]`), and the first pinned if two are equal. If there is none, it is the first found card pinned anywhere, and if there is none of those either, it is finding 10, the things missing from the pool. The slip shows that card's picture and its own sentence as the board shows it.
  2. The worked-out slip is `B-slip-worked` with the pinned theory's name in it, and that theory's picture.
  3. The not-known slip is `B-slip-unknown`, with the picture of Kingfisher Pool from finding 10 and a large ink question mark over its right half.
  The three stand in the tray in an order shuffled once when the report opens, and never in the order of the rows.
- **Florence** says `B-report-say` when the sheet opens.

### 5.3 How it plays

The child clicks a slip, which lifts and keeps a dark edge, and the three places glow yellow; a click on a place puts the slip there. Dragging a slip onto a place does the same. A slip on the sheet can be clicked to lift it again.

- A slip on its own row stays, with a soft pin sound.
- A slip on another row rests there for 0.6 seconds, slides back to the tray, and Florence says what kind of sentence that slip is: `B-why-seen`, `B-why-worked` or `B-why-unknown`. Nothing is marked, there is no cross, and `report.sentBack` grows by one.
- When all three are on their rows, the people in the room nod, Florence says `B-report-done`, the sheet folds in 0.5 seconds to a small paper card 150 pixels wide and 110 high at the lower left corner of the board, where it stays through the presenting, and the band offers "Present the case" with the travelling outline.

The level writes `board.report = { seen: the card's number, sentBack: a whole number, done: true }` into the record beside `stamps` and `pinned`. With `?at=` for checking, a ready-made report is `{ seen: 10, sentBack: 0, done: true }`.

Test picture T6 shows the open report with one slip placed and one slip held.

---

## 6. The Rescue Plan: the final challenge, and the moment it ends

One small change is made in `6-the-rescue-plan/level.js`, by the builder of that level alone. On the result of a plan after the three weeks, when the record holds `board.report.done`, Florence's sentences end with one more: `F-known-now` when the pool is clear, and `F-still-unknown` when it is not. If the band cannot hold the added sentence at either size, the sentences are held with "Next" by the shared `hold()` of `instruct/`, as the level already does elsewhere, and no word is shortened. Test picture T8. The three plan cards at the choice of a plan each get a speaker button from `speakable()`.

**The moment the final challenge ends.** It ends when the child keeps a plan that cleared the pool, which is when level 6 sends `{ wildlife: 'end', part: '6-the-rescue-plan' }` and `rescued()` is true. On that message the game page writes 6 into the list as now and, if `m.isComplete()` is false, calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp, and nothing found later in the attempt changes it. Level 6 itself does not call it.

**The last button of level 6.** In an attempt that has just been completed, and from stage 2 on, the game page gives level 6 the words `E-rescue-next` for its last button in place of "Go to the reserve map", and on `next` it starts the ending (section 7.3) without showing the map first. Played again from its plate later, level 6 ends at the map as now.

**A child who finished the game before there were rewards.** When the game page opens and the list holds 6, `rescued()` is true and `m.everComplete()` is false, it calls `m.complete(DISCOVERIES)` at once. If the list also holds 7, the ending that follows has only the creative play and the reveal (the `debrief`, `questions` and `farewell` steps are left out of `steps`), because that child has already walked the river at dawn.

---

## 7. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today level 7 is one page that runs the walk at dawn, the notebook, the Mission Debrief, the questions, the fact card and the last picture.

### 7.1 Level 7 is cut into two pieces

`7-the-river-at-dawn/level.js` takes one new address setting, `seg`. Without `seg` it plays whole, as today but without the fact card, so that its plate on the map and its own checks still work.

| `seg` | What it plays | How it ends |
|---|---|---|
| `debrief` | The walk along the pool with its four greetings, the ranger's notebook, the Mission Debrief and the notebook's page, and then Florence's three questions, all exactly as now. After the last answer or "Skip the questions", Florence's present sentence stays in the band with one yellow button, `E-after-questions`. | The page sends `{ wildlife: 'debriefed', part: '7-the-river-at-dawn' }` when the questions begin (at the start of `toQuestions()`), and `{ wildlife: 'asked', … }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question with the child's saved page of the notebook; it must not call `fillSample()`. |
| `farewell` | The last picture: the notebook laid on the shelf in the Hide, the rise over the living river, Florence's two closing sentences with the look ahead to Power City, and the level's present last button. It reads the child's saved page and writes nothing over it. | The page sends `end` when the rise is over and `next` on its button, as now. |

**Taken out of level 7:** the import of `factCard` and `hold`, the call of `factCard()` and the sentence about a card that lies face down.

### 7.2 The third question

The record's three prompts are "Is confidence proof?", "Why use several sources?" and "What should happen when evidence conflicts?". The built first and second questions already ask the first two and stay as they are. The built third question, about what a dark photograph can tell, is replaced in `closing-debrief.js` by a question about evidence that conflicts.

- **The evidence on its screen** is two things side by side, in the twin frame that question 3 already has: at the left Buoy 3's reading for Kingfisher Pool in the violet of the machines' guesses with its five lamps, as level 3 shows it, and at the right the child's own tube from the pool with too little oxygen, in the child's colour. If the child never tested the pool (`water.sampled` has no `S4`), the right half shows the river scientist's tube, as the present question 2 falls back for work not done.
- **The question** is `Q3-ask`: the two do not agree, and which of these would tell us something new?
- **The three answers** are three things a child could really do in level 3, and each is a sensible thing to want: `Q3-a` asks Buoy 3 once more, `Q3-b` believes the one that sounds more sure, and `Q3-c` checks with a new kind of evidence, such as a second bottle from the same place or lifting the buoy out to look at it. `Q3-c` is the answer Florence meant.
- **The hints** are one for each other answer: `Q3-hint-a` says that the same buoy gives the same answer for the same reason, and `Q3-hint-b` says that the lamps show how sure a machine is and not whether it is right. `Q3-clue` is the general hint behind "Give me a hint".
- **Florence's reply** is `Q3-yes`, followed by one sentence about what the child did: `Q3-did-second` if `water.buoy3.secondSample` is true, `Q3-did-lift` if `water.buoy3.lifted` is true (and both if both), and `Q3-did-none` otherwise, which says what the river scientist did and blames nobody.
- **The movement** that the shared question code plays with the answer stays the otter's roll.

Test picture T7 shows the new question with its evidence at both sizes.

### 7.3 The game page runs the ending

On `next` from level 6 in an attempt that has just been completed, or when the game is opened and `endingWaits('wild')` is true, the game page calls:

```js
closing({ id: 'wild', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` opens `../my-reserve/index.html` in the frame and is over when that page sends `{ wildlife: 'left', part: 'my-reserve' }`. The round corner button stays over it and does the same as its leave button. Until stage 2 is built this step is left out of `steps`.
- `debrief()` opens `../levels/7-the-river-at-dawn/index.html?seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `?seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the map as it stands after The Rescue Plan with nothing on it pressable and no band words, and calls `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`. Test picture T4.
- `farewell()` opens `?seg=farewell` and is over at `next`. The game page then writes 7 into the list, shows the map with the last change arriving as it does today, and after the arrival shows the three choices (from stage 2) or leaves the child on the map (in stage 1).

The round corner button is hidden during the debrief, the questions, the reveal and the farewell, as the glass is.

---

## 8. The creative play: My Nature Reserve

### 8.1 What it is

Kingfisher Pool and its banks, empty and waiting, on a bright morning, and it is the child's own. The child makes homes for wildlife on ten plots round the pool, lets animals in, watches what each one does there, turns day into night to see who comes out, stands trail cameras where the animals pass, and keeps the photographs. Nothing is counted, marked, timed or judged. Florence says where an animal likes to live, and never whether the reserve is good.

It is cheap because the land, the water, the light, the plants, the twelve animals, the trail cameras and the photograph maker all exist. It is a new page that imports `../reserve/*.js`, `../levels/1-night-cameras/photos.js` (for `snapNow`) and `../levels/7-the-river-at-dawn/props.js` (for `perchPost`), and changes none of them.

### 8.2 The place and the view

- **The reserve.** `buildReserve(s, { weed: 'none', life: 'full', animals: false, people: {}, large: true, cleared: 'all' })` with `applyLook(s, reserveLook('dawn-bright'), { centre: [4, 16], half: 60, haze: 0.5 })`. No person and none of the reserve's own animals are in it. Every animal that the studio makes is made with `large: true`, as on the map.
- **The view** is one fixed high view from above the west bank, looking east across the pool: the eye at `[-56, 30, 18]`, looking at `[6, 0, 16]`, with a field of view of 36. Test picture T1 must show the whole pool, all ten plots with their rings clear of Florence's band and of each other, the reedbeds at the right and the fork at the left. If a plot is hidden, the builder may move the eye by up to 6 units and change the field of view by up to 4; anything more is reported.
- **The ten plots.** Six are on land and four on water, each a circle of radius 4 units. Their middles, as `[x, z]`: `L1 [-33, 28]`, `L2 [-31, 12]`, `L3 [30, 8]`, `L4 [36, 16]`, `L5 [25.5, 31]`, `L6 [21, -6]`; `W1 [-9, 12]`, `W2 [6, 10]`, `W3 [15, 20]`, `W4 [0, 26]`. When the page is built, `R.clearFlora(x, z, 5)` clears each land plot. The builder proves in T1 that every land plot is open grass with no tree, path or building on it and every water plot is open water, and may move a plot by up to 3 units to make it so; anything more is reported.
- **A plot that is empty** shows nothing at all until a tool is selected.

### 8.3 The three tabs

Florence's band keeps its height. At the left of its tray stand three small still yellow buttons, one above another, that choose which tools show: `C-tab-homes`, `C-tab-animals` and `C-tab-cameras`. The open tab's button is pressed in: it has a dark edge 3 pixels wide, no shadow, and its words are bold, so that it is plainly different from the other two. A selected tool looks the same way. (The first Street Studio failed on this point, and its reviewer's repair is followed here from the start.) Test picture T1 shows the homes tab and T2 the animals tab.

**Homes.** Eight tools in two rows of four, each a raised yellow button with a picture 56 pixels square and its name under it: five for land and three for water. With a tool selected, the plots that can take it glow as yellow rings on the ground (the six land plots or the four water plots), and a click on a ring builds the home there in 0.4 seconds with a soft thud, in place of what was there. With no tool selected, a click on a home lifts it out. A home may stand on more than one plot.

| Tool | Where | What is built on the plot (sizes in world units) |
|---|---|---|
| `C-home-reeds` | land | About forty reeds and ten sedges inside 3.5 units, with `plant()`. |
| `C-home-flowers` | land | About thirty tufts of long grass and forty flowers inside 3.5 units. |
| `C-home-trees` | land | Two alders, two hazels and eight ferns inside 4 units. |
| `C-home-logs` | land | New, from the reserve's blocks: five logs, each 0.5 by 0.5 by 3 in the brown `#6e533c` with a lighter top, in two crossed layers; a bramble as a green block 2 by 1.2 by 1 with six small dark berries; four ferns. |
| `C-home-bank` | land | New: a sandy bank as a block 6 long, 2.2 high and 2 deep in `#d8b878` with a grass top in `#78a85c`, and three dark nest holes 0.35 square in the face that looks at the camera. |
| `C-home-lilies` | water | Fourteen water lilies inside 3.5 units. |
| `C-home-gravel` | water | New: thirty flat stones, 0.5 to 0.9 wide and 0.15 high, in `#cfc7b4`, `#b9b09c` and `#a79d88`, with their tops between 0.05 under the water and 0.08 over it; a ring spreads there every three seconds with `R.ring()`. |
| `C-home-post` | water | Two perch posts 2.5 units apart, with `perchPost()`, and one sunken branch between them, with `sunkenBranch()`. |

Every home is tagged for the reserve's "alive" responses, so that it shivers or rings under the pointer.

**Animals.** Twelve buttons in two rows of six, each with a picture 56 pixels square and the animal's name under it. A click lets that animal in at Brook Landing, at the left edge of the view.

- If the homes it needs are in the reserve (the table below), it walks, flies or swims to them and lives there. Its button is then pressed in, as an open tab is, and a second click on it sends the animal away again.
- If they are not, it goes to the nearest three plots one after another, stops for 1.5 seconds at each and looks about, and then leaves by the edge it came from. Florence says where that animal likes to live, with its own sentence `C-likes-<animal>`. Nothing else happens: there is no cross, no shake and no sound of failing. The animal can be let in again at once.
- When a home that an animal needs is lifted out, the animal leaves by the nearest edge in three seconds and its button comes up again. "Undo" brings both back.
- There is one of each kind, except that the hare and the deer come as two and the trout as a shoal of nine.

| Animal | The homes it needs | Out by | What it does |
|---|---|---|---|
| Dragonfly | lilies | day | It hovers over the lilies and darts between two of them. |
| Frog | lilies and reeds | day and night | It hops between the two, sits on a lily, and croaks at night. |
| Water vole | reeds | day | It runs in and out of the reeds and sits up to eat. |
| Trout | gravel | day and night | The shoal turns over the gravel, and one rises with a ring every eight seconds. |
| Kingfisher | bank and gravel | day | It sits by its hole in the bank (or on a perch post, if there is one), flies to the gravel, dives with a splash every ten seconds and flies back. |
| Heron | reeds and gravel | day | It stands at the reeds' edge, wades slowly to the gravel, and stabs every twelve seconds. |
| Hare | flowers | day | The two graze, sit up, and chase each other in a ring now and then. |
| Deer | trees and flowers | day | The two walk from the trees to the flowers, graze, lift their heads, and walk back. |
| Owl | trees | night | It sits in an alder, turns its head, and flies one silent loop over the pool every fifteen seconds. |
| Fox | logs and flowers | night | It trots from the logs to the flowers, pounces, and trots back. |
| Badger | logs and trees | night | It shuffles from the logs to the trees and digs. |
| Otter | logs and gravel | night | It slips from the logs into the water, swims to the gravel, rolls, and swims back. |

An animal lives at the plot of the first home it needs and moves between its two homes; where a home stands on several plots, it uses the one nearest to its other home. An animal that is not out (a day animal at night, a night animal by day) is at home and out of sight, and it comes out in two seconds when the light changes. The movements are four simple movers written in the studio's own file (swim a loop, fly between two points on an arc, walk and pause, stand and turn), together with the makers' own small movements and the otter's tricks. Each animal answers the pointer through `alive()`, as everywhere in the game.

**Cameras.** Two tools: `C-tool-camera`, with the kit's "n left" for three trail cameras, and `C-album`, which opens the photographs (section 8.5). With the camera tool selected, a small yellow square glows on the ground beside each plot, 5 units from its middle on the side towards the view; a click stands a trail camera there, on a post 1.2 units high, looking at the plot's middle, with its strap in the child's colour from the record (turquoise if there is none). With no tool selected, a click on a camera takes a photograph (section 8.5), and dragging a camera to another free square moves it. A camera's small lamp blinks while an animal is within 6 units of its plot, so that the child knows when there is something to photograph.

### 8.4 Day and night

One raised yellow button stands at the right of the tray, to the left of the shared leave button: `C-night` by day and `C-day` by night, each with a small picture of a moon or a sun. A press turns the light from `dawn-bright` to `night` or back in two seconds, with `mixLook()` and `R.setNight()`, and the reserve's sound follows with `ambience()`. The day animals go home and the night animals come out, or the other way round. This button has the travelling outline once, from the moment the first night animal has been let in by day until it has been pressed; before and after that, nothing in the studio has the travelling outline.

### 8.5 The photographs

- **Taking one.** A click on a camera makes a photograph with `snapNow(scene, eye, at, 50)`, where the eye is the camera's own place 1.2 units up and `at` is its plot's middle 0.6 units up. The camera clicks and flashes its lamp. The photograph shows at once on a pale paper sheet in the middle of the picture, at 480 by 360, with two yellow buttons under it: `C-photo-keep`, with the travelling outline, and `C-photo-drop`.
- **Keeping one.** The album holds eight photographs. When it is full, `C-photo-keep` shows the eight as small raised cards with Florence's sentence `C-album-full`, and the child clicks the one that the new photograph takes the place of, or presses `C-photo-drop`.
- **The album.** `C-album` shows the kept photographs on one pale paper sheet, four in a row, each 220 by 165 with a white border, turned one or two degrees. A click on one shows it at 480 by 360. One yellow button, `C-album-close`, closes the sheet. With no photograph kept, the tool is plain, with no yellow, and cannot be pressed.

### 8.6 Florence, the frame and the buttons

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the view.
- Florence's band says `C-say-open` when the studio opens, `C-say-tool` while a home or the camera tool is selected, `C-likes-<animal>` when an animal has left because its homes are not there, and `C-say-night` the first time that night falls. She says nothing else.
- `creativeFrame({ key: 'wildlife.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every home built or lifted, every animal let in or sent away, and every camera stood, moved or taken away. The change of light and the photographs are not steps for "Undo". The leave button stands at the right end of the tray. "Undo" and "Start again" stand side by side in the top right corner of the picture, 12 pixels from its edges. `onLeave` sends `{ wildlife: 'left', part: 'my-reserve' }` to the game page.
- The studio has no glass and never calls `found()`.
- The music is Flowerbed Fields at 0.12, the piece of the map, and none at night, when the reserve's own night sounds carry it.

### 8.7 What is kept

The whole creative world is plain data under `wildlife.creative.v1`:

```js
{ v: 1, plots: { L1: null | 'reeds' | 'flowers' | 'trees' | 'logs' | 'bank', …, W1: null | 'lilies' | 'gravel' | 'post', … },
  animals: ['dragonfly', …],             // the animals that live here, in the order they came
  cameras: ['L3', 'W1'],                 // the plots that have a camera beside them, three at most
  night: false }
```

`write(data)` builds the whole reserve from such data at once, with every animal already at home, and `read()` gives it back. The first world, and the world after "Start again", is not empty, so that something moves from the first second and the child sees how it works: water lilies on `W1`, reeds on `L2`, and the dragonfly living there. The world does not start from the child's mission, so `askReplaceWorld()` is never called.

The photographs are kept apart, under `wildlife.creative.photos.v1`, as a list of at most eight `{ url, night }`, each a JPEG of 300 by 225 at quality 0.7. "Start again" clears them with the world. If the device has no room for a photograph, it is shown and simply not kept. The studio never writes to the record, the list, the ledger or the rewards.

### 8.8 Opening it

"Continue Creating" on the three choices, the Passport's `?open=create`, and the `creative` step of the ending all open `../my-reserve/index.html` in the game page's frame. It is not in `LEVELS`, it has no plate on the map, and it never changes the list.

### 8.9 The small pictures of the tools

The twenty pictures on the tool buttons are made beforehand, not drawn: `my-reserve/icons.html?k=<name>` shows one home on a round patch of ground or one animal alone, on plain pale paper `#fffdf6`, and `explorer/art/shoot.mjs` saves each as `my-reserve/icons/<name>.png` at 128 by 128.

---

## 9. The game page

### 9.1 The map's row of small buttons

The row at the top right is, in this order: "My discoveries", "Case file", "Start a new game", and the music button.

- "My discoveries" is the game page's own button from now on. The page calls `discoveries(DISCOVERIES, { names: NAMES })` without `map`, so that the module adds no button, shows the button only while `hasDiscoveries({ id: 'wild', D: DISCOVERIES })` is true, and lets it call `myDiscoveries({ id: 'wild', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone })`.
- "Start a new game" calls `askReplay({ id: 'wild', D: DISCOVERIES, keys: KEYS, onReplay })`. The page's own question `#ask` with `W.resetAsk`, `W.resetYes` and `W.resetNo`, and the function `newGame()` with its `disc.reset()`, are taken out. `onReplay` calls `forgetPics()`, empties `played`, and opens level 0 with `at=landing` on the whole page, where the briefing card shows again.

### 9.2 What it does when it opens

In this order, after `playerReady`:

1. If the list holds 6, `rescued()` is true and `m.everComplete()` is false, it calls `m.complete(DISCOVERIES)` (section 6).
2. With `?open=create` and `m.everComplete()`, it opens My Nature Reserve; when the child leaves it, the three choices show over the map. With `?open=replay` and `m.everComplete()`, it shows the map with nothing pressable and calls `askReplay()`; if the child says no, the three choices show. In stage 1 both settings are passed over.
3. Otherwise, if `endingWaits('wild')`, it calls `closing()` as in section 7.3, which goes on from the stage that was reached.
4. Otherwise, from stage 2 on, if `m.everComplete()` and nothing of a new attempt has been played, it shows the map with nothing on it pressable and `finishedChoices({ id: 'wild', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list is empty and `m.briefed()` is false. `onMap` gives the map back with every plate open, as now. Test picture T5.
5. Otherwise it opens level 0 or shows the map as now, with `offerStartHere()` before level 0 when nothing has been played.

`?step=`, `?map=`, `?journey=off`, `?keep`, `speed`, `lspeed`, `fx`, `plain` and `fps` stay for checking.

### 9.3 The messages it hears

Beside the present `end`, `next` and `check`: `debriefed` and `asked` from level 7 with `seg=debrief`, and `left` from My Nature Reserve. On `end` from level 6 it calls `m.complete()` as section 6 says. A level played again from its plate answers `end` and `next` as now.

### 9.4 Sheets of the game's own that get `speakable()`

Florence's band needs no call. These sheets get a speaker button, each from the builder of the file it is in: the ranger's speech sheet wherever a level shows one (levels 0, 2, 3, 4, 5, 6 and 7, and on the map); the "Case file" sheet on the map; the three plan cards of The Rescue Plan; and the case report of section 5. Nothing else gets one, and the photograph sheet of My Nature Reserve holds no sentence: Spotter's labels and lamps, the Tracker's tag, Buoy 3's screen, the findings' captions and the plates are labels or are already said in Florence's band. Where a button would cover a sheet's first word, the sheet's words move right by 44 pixels; the builder shows one picture of each kind of sheet with its button.

### 9.5 What is taken away, all in one list

- The fact card: its call and its sentence in level 7, and its entry, its drawn picture and its words in `reserve/discoveries.js`.
- Every `clue` of the ledger, and the five old events of section 3.
- The game page's own "Start a new game" question, and `disc.reset()`.
- The module's own "My discoveries" button on the map.
- The sentence about Robot Farm on the opening's world map.
- The third question about the dark photograph, with its hints and replies.
- The game has no jobs screen, so nothing of that kind is removed.

---

## 10. The reward pictures, the checks, the play scripts and the test pictures

### 10.1 The reward pictures

New folder `wildlife-detective/game/rewards/` with `shoot.html` and `shoot.js`, which build each scene from the shared reserve and set `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T9).

- **`postcard.jpg`: "the river is alive again".** The reserve at `dawn-bright`, with no weed and the full life, seen low from the angler's jetty at a child's height, looking east across Kingfisher Pool: the eye at `[-24, 2.2, 13]`, looking at `[2, 0.8, 16]`, with a field of view of 46. In the left third, on the jetty's end and seen from behind and a little to the side, stand the child of the family with the notebook under one arm and the ranger beside them, both looking at the water. In the middle of the water Ripple the otter floats on her back with her two cubs. In the upper right third a kingfisher sits on a perch post that stands at `[-9, 12]`, turned to the camera. At the right edge the heron stands at the reeds. One ring spreads on the water where a trout has risen. The sun is low beyond the far bank, so the water shines and the two people are dark against it with a rim of light. If the otter or the kingfisher is hidden by a person, the two people move left by up to 1.5 units; if that is not enough, the builder reports.
- **`cover-s.jpg`: the quiet river.** The map's own camera (`EYE` of the game page) on the reserve as the map shows it after the opening: the dawn mist mixed 45 per cent towards clear dawn, the carpet of weed as it is today, the quiet life, and no plates.
- **`fact.jpg`: the invisible animal detective.** A close view on the bench of the Boathouse Lab: one sample bottle of river water (`bottle()`), three times its size, stands in the middle of the lower half with the pool soft behind it. Over the bottle, in the upper half, hangs one round pale disc 3 units across with a dark rim, like a magnifying glass, and in it a twisted ladder of small blocks: two rails of ten blocks each, one in turquoise `#1fb5a8` and one in coral `#ff6f59`, joined by ten pale rungs, turning half a turn from bottom to top. Five small turquoise dots rise from the water's surface in the bottle to the disc. To the left and right of the disc float three flat pale shapes, each made from the animal's own maker with one plain material in `#f4f8f8` at 75 per cent: the otter and the trout at the left, the heron at the right. There are no words in the picture.
- **`badge.png`: the kingfisher on a trail camera.** One trail camera on its post (`trailCamera()`), seen from the front and a little to its left, with the kingfisher perched on its top and looking to the right, alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty.
- **`invite.jpg`: a reserve that somebody made.** The studio's own view, by day, on a sample world: reeds on `L2`, flowers on `L1` and `L4`, trees on `L3`, logs on `L5`, the bank on `L6`, lilies on `W1`, gravel on `W2` and `W3`, the posts on `W4`; the dragonfly, the frog, the vole, the trout, the kingfisher in the middle of a dive, the heron, the hares and the deer; and one trail camera beside `W2`. The view is drawn in to the pool: the field of view is 26, so that the animals are large. It is taken last, when the studio exists.

### 10.2 Test pictures that prove an arrangement before the rest is built

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. Port numbers for new scripts are 9630 to 9639; a builder first checks that no other folder's notes name the port it picks.

| | What it must show |
|---|---|
| T1 | My Nature Reserve with the homes tab open and the reeds tool selected: the whole pool, six land rings glowing and clear of each other, eight tools in two rows with every name whole, the three tabs with the open one plainly pressed in, the night button, the leave button, and "Undo" and "Start again" in the top right corner, with nothing over the pool. |
| T2 | The animals tab with twelve buttons and every name whole, three of them pressed in, and those three animals large enough in the view to be told apart (each at least 28 pixels long). |
| T3 | The briefing card over Brook Landing, with the boat, the ranger waiting, and no band, ring or speech. |
| T4 | The reveal over the map as it stands after The Rescue Plan, with no plate pressable. |
| T5 | The three choices over the living map. |
| T6 | The case report open over the dimmed board, one slip on its row, one slip held, the three places glowing, and every sentence whole. |
| T7 | The new third question with Buoy 3's reading and the child's tube side by side. |
| T8 | The Rescue Plan's result on day 21 with the added sentence, whole, at both sizes. |
| T9 | One of each reward picture. |
| T10 | The studio at night with the owl, the fox and the otter out, and a photograph just taken on its sheet with its two buttons. |
| T11 | One sheet of each kind with its speaker button and its first word whole. |

### 10.3 The play scripts and checks

**Each level's own play script** still passes, and prints at its end the ids of the discoveries that its sample path earned. The sample paths must earn all three of their level. For that, level 1's sample rests on two marked parts of the field guide in photograph 2, level 3's takes a second bottle, level 4's flies down to the Old Pipe before the ring, and level 5's sorts the report with no slip sent back.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the world map, the ride, the briefing card, levels 0 to 6, the invitation, three homes and two animals in My Nature Reserve, one night, one photograph kept, the leave button, the walk at dawn, the notebook, the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell, the map's last change, and the three choices. A second script, `game/careless.mjs`, clicks through with the least that each level allows and must end with a whole reveal that has no stamp and no word about one.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100 in fifteen events of 5, 5 and 10 for each of levels 1 to 5; a stored ledger that holds the five old ids counts them for nothing and breaks nothing; the sample path ends at 100 and the careless path under 75.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. `m.complete()` is called once, at level 6's `end` with the pool clear, and not when a plan that did not clear the pool is tried.
4. A record from before the rewards (the list 0 to 7, no rewards) goes to the creative play and the reveal and to nothing else; the list 0 to 6 goes through the whole ending.
5. Leaving during My Nature Reserve by the corner button goes on to the debrief; closing the page there and opening the game again goes to the debrief, and "Continue Creating" then opens the studio with the saved world.
6. Leaving during the questions comes back at the first question with the child's own notebook page; leaving during the reveal comes back at the reveal.
7. A replay clears the record, the list, the findings' pictures and the ledger, shows the briefing card without the ride, and keeps the badge, the postcard, the stamp, the creative world and its photographs. A replay to the end with fewer discoveries keeps the stamp.
8. `?open=create` and `?open=replay` do what section 9.2 says.
9. A level played again from its plate earns nothing twice, and level 7 played again from its plate shows no fact card.
10. My Nature Reserve: every home builds and lifts on every plot it may stand on; each of the twelve animals stays when its homes are there and leaves with its own sentence when they are not; lifting a needed home sends its animal away and "Undo" brings both back; night and day swap who is out; a camera stands, moves and photographs; the album keeps eight and asks at the ninth; "Start again" asks once and clears only the creative world and its photographs; a reload brings the world back; `found()` awards nothing while it is open.
11. The case report: each slip stays on its own row and goes back from another; `sentBack` counts; `board.case` is awarded with one slip sent back and not with two; moving the pin changes the middle slip.
12. No page shows an id beginning `R-`, `D-`, `S-`, `B-`, `C-`, `E-`, `F-`, `Q3-` or `W-`, the word "points", a figure for discoveries, a padlock, a face-down card, or a sentence saying that Florence can be wrong, unsure or mistaken.
13. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for Wildlife Detective has not changed.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether My Nature Reserve holds a child for nine minutes can only be seen with children.

---

## 11. The order and the size of the building work

The work is in two stages. Stage 1 can be released by itself. Inside each stage the builders work at the same time, because no two change the same file. The messages between the pages and the ids of the discoveries are fixed by this plan, so nobody waits for another's code.

### Stage 1: rewards and ending

After stage 1 a child gets the briefing, the record's ledger for levels 1, 3 and 4, the ending in the brief's order without the creative play, the new third question, and the postcard, badge, stamp and fact. A finished game opens on its map as today, where "My discoveries" shows the postcard and the badge and "Start a new game" is the replay that keeps them. The three choices and `?open=` wait for stage 2.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The game page | `game/game.js`, `game.css`, `index.html`, `game/rewards-data.js` (new, written first, on the first day), `game/play.mjs`, `game/careless.mjs` (new), `game/part2-check.mjs` (new), `game/NOTES.md` | Sections 2, 6 (the game page's part), 7.3 without the creative step, 9.1, 9.2 without points 2 and 4, 9.3, and the speaker buttons on the map's two sheets. It writes against this plan from the first day, with a stand-in page that only sends level 7's messages, and joins the real level when it arrives. T4. The whole plays and the check script come last. | Medium |
| B. The closing level | `levels/7-the-river-at-dawn/` | The two pieces and their messages; the fact card taken out; the new third question; `E-after-questions`; the speaker button on the ranger's sheet; its play script. T7. | Medium |
| C. The opening and the ledger | `levels/0-the-quiet-river/`, `reserve/discoveries.js`, `levels/1-night-cameras/`, `levels/3-rain-on-the-river/`, `levels/4-the-whole-picture/`, `levels/2-follow-ripple/` | The briefing card and `S-map-say`; the ledger file (first, on the first day); the five new triggers in three levels; the speaker button on the ranger's sheet in levels 0, 2, 3 and 4; the four play scripts. T3, and T11 for its levels. | Medium |
| D. The reward pictures | `game/rewards/` (new) | `shoot.html`, `shoot.js`, and the postcard, the cover, the fact picture and the badge with their small copies. T9. | Small |

Stage 1 is finished when `game/play.mjs` (without the studio's steps), `game/careless.mjs` and checks 1 to 4, 6, 7, 9, 12 and 13 of `part2-check.mjs` pass at both sizes, and a design agent who did not build it has looked at one contact sheet of the whole play and one of the reward pictures.

### Stage 2: the case report, the creative play and the three choices

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| E. The case report | `levels/5-the-case-board/` | Section 5, the new trigger of `board.case`, the speaker buttons, its play script. T6. | Medium |
| F. The Rescue Plan | `levels/6-the-rescue-plan/` | Section 6's one sentence and the speaker buttons on the three plan cards; its play script. T8. | Small |
| G. My Nature Reserve | `my-reserve/` (new) | Everything in section 8, with its own `play.mjs` and its twenty small pictures. It begins with T1 and T2, which a design agent judges before the animals' movements are written, then T10. It also takes `game/rewards/invite.jpg`, last, from its own page. | Large |
| H. The game page, second pass (builder A again, after its stage 1 work is released or set aside) | The files of builder A | The creative step, `E-rescue-next`, the three choices, `?open=`, checks 5, 8, 10 and 11, and the whole play with the studio. T5. | Small |

After stage 2: one whole play at both sizes, the careless play, the whole of `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them. `games/ecotown/build.mjs` must copy `concepts/wildlife-detective/my-reserve/` to the built site; that file is not a builder's of this plan, so the main session adds the folder name to its list for Wildlife Detective. `game/rewards/` lies inside `game/`, which is copied already.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure; a guess or a mistake belongs to Spotter, the Tracker or Buoy 3. None may say "swipe", "tap", "points", "score", "locked", "lens" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's badge title and career sentence are used word for word, the briefing is already written as `W-brief-wild`, and none of the three is listed.

**The rewards** (ids of the shared plan's section 11).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Wildlife Detective, about the river that came back to life | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: checked what the machines said against what could be seen, and found out why the river went quiet. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Invisible Animal Detective" | 5 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 883), proofread: animals leave tiny traces of themselves in water, including DNA; scientists can test a sample of river water to find out which animals may have been there without seeing one; this is called environmental DNA, or eDNA | 40 to 60 words |
| `R-invite` | Florence's band on the invitation | That the pool is the child's own reserve now, to make homes in and to let animals into, and that nothing here is tested | 25 words |
| `R-challenge` | Under the invitation's picture | The brief's optional challenge: make a reserve that many different animals come to. An idea to try, not a task. | 20 words |

**The five new discoveries and the changed one.** One sentence each, in the past tense, beginning "You", for the slip and the book. 16 words at most.

| Id | What it must say |
|---|---|
| `D-cameras.clues` | You looked at two different parts of the animal in one photograph |
| `D-cameras.species` | You checked a photograph and then looked at which other animals it could be |
| `D-water.habitat` | You tested the pool and the river above it, checked Buoy 3 in a new way, and trusted what the water showed |
| `D-picture.agree` | You found the place where all four kinds of evidence say the same thing |
| `D-picture.gap` | You went to look at the patch that Spotter was least sure about, before you drew your ring |
| `D-board.case` | You told what you saw from what you worked out and from what nobody knows yet |

**The opening.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `S-map-say` | Florence's band on the opening's world map, in place of the sentence about Robot Farm | That this is the world map, that Riverbend Reserve is on the river, and that its ranger has asked for help. Nothing about any other game. | 24 words |

**The case report** (The Case Board).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `B-report-open` | The band's button, once the pin is on | Write the case report | 4 words |
| `B-report-title` | The top of the sheet | The case report | 4 words |
| `B-report-say` | Florence's band when the sheet opens | That a good case says three things apart: what we saw, what we worked out from it, and what we do not know yet; and that the child puts each slip on its line | 35 words |
| `B-head-seen` | The first row's heading | What we saw | 4 words |
| `B-head-worked` | The second row's heading | What we worked out | 5 words |
| `B-head-unknown` | The third row's heading | What we do not know yet | 6 words |
| `B-slip-worked` | The middle slip, with the theory's name in it | That the (hunter, pipe, carpet weed) is the most likely cause of the quiet pool | 14 words |
| `B-slip-unknown` | The third slip | Whether the fish will come back to Kingfisher Pool if we act on this | 16 words |
| `B-why-seen` | Florence's band, the seen slip sent back | That this one was seen, by the child or in a photograph, and nobody had to work it out | 22 words |
| `B-why-worked` | Florence's band, the worked-out slip sent back | That nobody saw this happen; the child worked it out from the cards on the board | 22 words |
| `B-why-unknown` | Florence's band, the not-known slip sent back | That nobody can know this yet, because it has not happened; acting on the case will show it | 22 words |
| `B-report-done` | Florence's band when all three are placed | That the report says what was seen, what was worked out and what is still to find out, and that the child can present it | 26 words |

**The Rescue Plan.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `F-known-now` | Florence's last sentence on day 21, the pool clear | That the report said nobody knew yet whether the fish would come back, and that now it has been seen | 22 words |
| `F-still-unknown` | Florence's last sentence on day 21, the pool not clear | That the fish have not come back, so that line of the report is still open, and another plan can be tried | 24 words |
| `E-rescue-next` | Level 6's last button in the attempt just completed | Go on | 3 words |

**The third question** (The River at Dawn). The question and its answers must be a real decision, answerable from the two pictures on its screen, to the standard of `docs/redesign/QUIZ-RETHINK-BRIEF.md`.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `Q3-ask` | The question | Buoy 3 said the oxygen in the pool was good, and the tube of pool water showed too little. Which of these would tell us something new? | 30 words |
| `Q3-a` | An answer | Ask Buoy 3 again | 8 words |
| `Q3-b` | An answer | Believe the one that sounds more sure | 10 words |
| `Q3-c` | The answer Florence meant | Check with something new, such as a second bottle of water or a look at the buoy itself | 18 words |
| `Q3-hint-a` | Florence, after the first answer | That the same buoy in the same place gives the same answer for the same reason | 24 words |
| `Q3-hint-b` | Florence, after the second answer | That the lamps show how sure a machine is, and not whether it is right | 24 words |
| `Q3-clue` | "Give me a hint" | Look at the two pictures: they come from two different kinds of check. What would a third kind be? | 24 words |
| `Q3-yes` | Florence's reply | That when two answers do not agree, a new kind of evidence can settle it, and asking the same machine again cannot | 28 words |
| `Q3-did-second`, `Q3-did-lift` | After the reply, from what the child did | That the child took a second bottle; that the child lifted Buoy 3 out and found the weed round it | 18 words each |
| `Q3-did-none` | After the reply, when the child did neither | That the river scientist lifted Buoy 3 out and found weed round it. No blame. | 18 words |
| `E-after-questions` | The button after the three questions | Go on | 3 words |

**My Nature Reserve.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-tab-homes`, `C-tab-animals`, `C-tab-cameras` | The three tab buttons | Homes; Animals; Cameras | 2 words each |
| `C-home-reeds`, `C-home-flowers`, `C-home-trees`, `C-home-logs`, `C-home-bank`, `C-home-lilies`, `C-home-gravel`, `C-home-post` | The eight home tools | Reed bed; Wild flowers; Trees; Log pile; Sandy bank; Water lilies; Gravel shallows; Perch posts | 3 words each |
| `C-animal-dragonfly`, `-frog`, `-vole`, `-trout`, `-kingfisher`, `-heron`, `-hare`, `-deer`, `-owl`, `-fox`, `-badger`, `-otter` | The twelve animal buttons | Each animal's plain name ("Water vole", "Trout") | 2 words each |
| `C-likes-dragonfly` to `C-likes-otter` (twelve) | Florence's band, when that animal has looked round and left | Where that animal likes to live, from the table in section 8.3: the homes it needs, and for the owl, the fox, the badger and the otter that it comes out at night. It must not say that the child did anything wrong. | 22 words each |
| `C-tool-camera` | The camera tool | Trail camera | 2 words |
| `C-album` | The album tool | My photographs | 3 words |
| `C-night`, `C-day` | The light button | Make it night; Make it day | 4 words each |
| `C-photo-keep`, `C-photo-drop` | Under a new photograph | Keep it; Do not keep it | 4 words each |
| `C-album-full` | Florence's band, the album full | That the album holds eight photographs, and the child clicks the one that the new photograph takes the place of | 24 words |
| `C-album-close` | The album's button | Close | 2 words |
| `C-say-open` | Florence's band when the studio opens | That the child can make homes round the pool and let animals in, and that each animal stays where it finds the home it likes | 28 words |
| `C-say-tool` | Florence's band while a home or the camera tool is selected | Click a glowing place to put it there | 12 words |
| `C-say-night` | Florence's band, the first night | That some animals sleep now and others are coming out | 16 words |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **The final challenge is The Rescue Plan, joined to a new case report on the Case Board.** The record's final challenge and the last discovery of its Case File are the same sentence. The child writes the three-line report once, at the end of The Case Board, and The Rescue Plan then tests that case and answers its line "what we do not know yet". The other reading, to end the mission at the Case Board and drop the rescue, would follow the record more narrowly and would throw away the game's best scene and the reason for the walk at dawn.
2. **Nothing is cut, so the game is longer than the record's hour.** The opening, the rescue and the walk at dawn stay, and the report and the creative play are added. A group that plays for exactly one hour will not reach the creative play in that hour.
3. **The mission is complete when the child keeps a plan that cleared the pool,** before the walk at dawn. The walk, the notebook, the Mission Debrief and the questions together are the debrief, and they now come after the creative play, as the brief orders it. The other way, to count the walk as the end of the final challenge, would put the game's happiest picture before the creative play; it costs a third cut of level 7.
4. **The doubtful helper stays Spotter, the Tracker and Buoy 3** in every place where the record names Florence. This is the owner's rule.
5. **Five discoveries get the record's own triggers, and three that are close are kept as they are** (`board.weigh`, `board.stamp` and the unchanged ones of levels 2 and 3). Going to a camera's place at dawn and settling Buoy 3 no longer earn a discovery by themselves; both still happen in the game and both still feed a discovery that is worth 10.
6. **The third question is about evidence that conflicts, as the record asks,** and it comes back to Buoy 3. The question that was retired on 12 December had one sensible answer and two silly ones; the new one offers three things a child could really do. This overrules the choice made on 12 December under the owner's "You decide".
7. **The opening no longer says that the family has finished Robot Farm,** because the brief asks that every mission can be played by itself. The look ahead to Power City at the very end stays, as the brief's handoff.
8. **The boat ride plays in the first attempt only,** and the briefing card follows it at Brook Landing, before the ranger speaks.
9. **Nothing is built for "different runs can change one misleading clue".** The board is already made from each child's own findings.
10. **My Nature Reserve does not start from the child's mission.** It is Kingfisher Pool emptied, with ten plots. It starts with one home and one animal, so that it is alive from the first second. A replay therefore never asks which world to keep.
11. **Animals are let in by the child and stay only where their homes are.** An animal that finds no home looks round and leaves, and Florence says where it likes to live. This is a consequence and not a mark; there is no list of animals still to get and no count. If the owner reads "nothing judged" more strictly, the animals could stay anywhere, and the creative play would lose its one idea.
12. **Day and night are in the creative play,** because four of the twelve animals come out only at night and the cameras are the game's own way of seeing them.
13. **Photographs are kept, eight at most, apart from the world.** They are small pictures on the device and are cleared only by "Start again" in the studio.
14. **The postcard is one ready-made picture for every child,** with the notebook in turquoise, and not in the child's own colour.
15. **The badge's picture is the kingfisher on a trail camera,** and its edge is dark river green.
16. **A child who finished the game before the rewards existed** gets the creative play and the reveal the next time the game is opened, without walking the river at dawn a second time.
17. **Stage 1 has no three choices.** Until the creative play exists, a finished game opens on its map, where "My discoveries" and "Start a new game" do two of the three things. "Continue Creating" appears with stage 2.
18. **The music of the creative play is the map's piece,** from the four the owner chose for Eco Town, and none at night.

## What was and was not checked for this plan

Read for it: the brief's record of game 5 and its catalogue rules as the shared plan gives them; the shared plan, whole; the audit of this game; the READMEs of `explorer/` (records, rewards and read-aloud) and the head of the discovery module's; the City Streets plan and the reviewer's round on its Street Studio; the game page's code at its head, its map row, its opening of levels, its messages and its beginning; the ledger; every call that awards a discovery in levels 1 to 5 with the code round it; the Case Board's weighing, stamping, pinning and presenting; the ending of level 7 from the notebook to its last button; the opening's world map step; the reserve's README, its options, its layout as a printed grid of land and water round the pool, and the lists of what its animal, plant, machine and look files give; and one contact sheet of the whole game, which was taken before the questions were changed on 12 December.

Not done: no picture was rendered and no page was opened. The studio's view, its ten plots, the reward pictures' cameras and the report's sizes are figures on paper, each with a test picture named above. The plots were chosen from the layout's grid of land and water, which does not show single trees, so a plot may need the move that section 8.2 allows. The code of `plant()`, `clearFlora()`, `snapNow()` and the animal makers was read only at their first lines, so the builder of the studio may find that one of them needs something this plan did not foresee, and reports it. Whether every field guide page has two marked parts, which `cameras.clues` needs, was not checked; if a page has only one, the builder reports it. The level 2 code was not read beyond its three awards. The sums of 100, 80 and 20 are worked out from the code as read, not run.
