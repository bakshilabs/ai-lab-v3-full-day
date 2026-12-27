# Eco Town takes in the rest of Part 2: the plan for the builder

Written on 27 December 2026 by the design director for Eco Town, after the owner said "Carry out the remainder of the brief". It follows `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"), above all its section 9, and uses the shared code as it is described in `docs/redesign/concepts/explorer/README.md`, `REWARDS.md` and `speak/READ-ALOUD.md`. The audit it answers is `docs/redesign/part-2-audit/eco-town.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size and every place in it is a figure that the builder proves with a test picture before building the rest. The builder makes no design decision: where this plan is silent, or a figure fails its test picture, or a function named here is not where this plan says it is, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. The game is played with a mouse on a laptop screen. Eco Town keeps its six levels and their play exactly as they are; the brief's four Eco Town mini-games, its budget and its game 1 rewards belong to Community Planners. Eco Town has no budget, coins, score or timer. Yellow fill is only on things that can be pressed. No builder writes a sentence that a child reads: every such sentence has an id in "Words needed" at the end of this plan and comes from the writer, and until it arrives the builder shows nothing in its place (the shared `word()` gives an empty text).

**The names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `game/index.html` with `game/game.js`. "The town" is the picture that `game/town.js` builds. "A level" is one of the six pages that the game page opens in a frame: `levels/land/`, `levels/getting-around/`, `trial/` (Homes), `levels/food/`, `levels/power/` and `levels/school/`. The levels are numbered 0 to 5 in that order, as in `LEVELS` of `game.js`.

**The files the builder may change.** Everything in `game/`, and the six levels' own files (`level.js`, `trial.js`, `place.js`, `bus.js`, `index.html` and their play scripts). The builder changes nothing in `explorer/`, `level-kit/`, `debrief/`, `discovery/`, `instruct/`, `pressable/`, `world/`, and nothing under `games/`.

---

## 1. In short

Eco Town gains, in this order of play: the briefing card before the first level; Florence's discovery glass and fourteen discoveries inside the six levels; a town that at last shows the child's own choices; a creative play after the sixth level, in which the child plants and lights their own finished town and the animals come back; the Mission Debrief and the three questions exactly as they are now; and then the reveal of a postcard photographed from the child's own town, a badge with one career sentence, and, for a child whose glass is three quarters full, the stamp and a fact about towers made of wood. The jobs screen goes. A finished Eco Town, opened again, offers "Continue Creating", "Replay Mission" and "My Discoveries".

The six levels' own play does not change. What is added inside a level is only: the glass in Florence's band, the calls that award a discovery, one small write of the child's colour, a speaker button on each result card, and in Homes three toys that answer a click.

---

## 2. The town shows the child's own plans (needed by the postcard and the creative play)

Today the town is the same for every child. The postcard and the creative play must be the child's own, so the town first learns a small "look" for each of its six places. A look with nothing in it draws the place exactly as it is drawn today, so every saved game and every existing check picture stays as it was.

### 2.1 Where the look comes from

- **The plan kept** is already known: `records[i].pick` in `game.js`, from the level's end message.
- **The colour the child chose** in a level is new. A new small file `game/marks.js` gives `mark(name, data)` and `marks()`. They read and write the key `ecogame.v1` as `{ marks: { land: {…}, around: {…}, homes: {…}, power: {…}, school: {…} } }`, always inside try, and keep whatever else the key holds. A level imports it (`../../game/marks.js`; from `trial/`, `../game/marks.js`) and calls `mark()` when its play break begins, with the level's starting colours, and again at every change of colour. The colours are written as hex strings, so the town needs no table of the levels' colours.

| Level | The call | The value |
|---|---|---|
| Land | `mark('land', { flag })` | The colour of the town green's flag: `FLAG[flag]` in `levels/land/level.js` |
| Getting around | `mark('around', { pave })` | The paving colour in use, one of the three of `levels/getting-around/place.js` that `W.colours` names |
| Homes | `mark('homes', { roof, door })` | `ROOF[…]` and `DOOR[…]` of `trial/trial.js`, as the child has them |
| Power | `mark('power', { stripe })` | `STRIPES[…]` of `levels/power/level.js` |
| School | `mark('school', { flag })` | The second value of the chosen entry of `FLAGS` in `levels/school/parts.js` |

Food has no colour of its own and writes nothing.

`ecogame.v1` is cleared by "Replay Mission", which is right: a new attempt is a new town.

### 2.2 What each place shows

`game.js` builds `lookOf(i) = { pick: records[i] ? records[i].pick : null, ...marks()[name of the level] }` and gives the six looks to `makeTown({ …, look })`. Each function of `BUILD` in `town.js` gets its look as one more argument.

| Place | What follows the child's choice | With no look (today's picture) |
|---|---|---|
| 1 Land | The flag on the green has the colour `flag`. | `#e0503a` |
| 2 Getting around | The street of the place (`#e7d9bd` and `#f6ecd6`) and the town's one path (`SAND`, with the six short paths to the plots) take the colour `pave`. The steps keep their two colours. The path changes colour at the moment place 2 is built. | `#f1dfae` |
| 3 Homes | The roof and the door take `roof` and `door`. With `pick` 2 (the brick home) the wall is `#c9775a`, `timber` is false, and the three logs beside the home become six bricks in the colours the plot's bricks have. With `pick` 0 or 1 the home is the timber home of today. | Roof `#2e9b5a`, door `#b5553a`, timber |
| 4 Food | The stall always stands. With `pick` 0 (community gardens) there are four beds, the two of today and two more where the glass house stands, and no glass house. With `pick` 2 (the indoor farm) there is the glass house and no beds. With `pick` 1 (the big farm far away) there is neither; a small plain lorry of blocks, in cream and grey, 2.6 long, stands where the glass house stands, with three crates beside it. | The stall, the glass house and two beds |
| 5 Power | With `pick` 0 (solar roofs) there are five panels in a row and no turbine and no battery. With `pick` 1 (the wind farm) there is the turbine, and a second turbine at 0.7 of its size 2.6 to its right, and no panels and no battery. With `pick` 2 it is as today. The turbine's hub takes `stripe`; where there is no turbine the panels' posts take it. | Turbine, three panels, battery, hub `#e0503a` |
| 6 School | The flag on the tower takes `flag`, and so do the four children's bags. | `#ff6fb5` |

Land, Getting around and School do not show which plan was kept, because their plans differ by where things are in a valley, and the town has one fixed plot for each place.

`town.js` also gains `s.relook(i, look)`: it takes the built place away and raises it again with the new look, without the dust, for a level that is played again from its sign. `game.js` calls it when a level that is already built sends its end message.

At dusk every window is lit whatever the plan, as today. The closing picture is a celebration and not a test.

### 2.3 Test pictures first

The address setting `?looks=a`, `b` or `c` on the game page uses a ready-made set of six looks and leaves the device alone: `a` is no look at all; `b` is flag `#3f78b5`, the slate paving, the brick home with roof `#3f78b5` and door `#2e9b5a`, the gardens, solar roofs with stripe `#8a5fc2`, school flag `#2aa8ff`; `c` is flag `#ffd257`, the clay paving, the insulated timber home with roof `#e0a23a` and door `#3f78b5`, the big farm, the wind farm with stripe `#3f78b5`, school flag `#ff8a1f`.

The builder first takes one picture of `?looks=b` with all six places built by day, and stops for the design agent's yes. Then the six pictures (three sets, by day and at dusk) go on one contact sheet. Set `a` must be the same as `game/pictures/join-1280/29-town-all-done.jpg` and `25-ending-town.jpg`, apart from the placeholder label that has since gone.

---

## 3. The catalogue entry and the record calls

### 3.1 `game/rewards-data.js`

```js
import { word } from '../explorer/words.js';
export const REWARDS = {
  id: 'eco',
  title: /* R-title */, line: /* R-line */,
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'eco-town-planner', title: /* R-badge-title */, career: /* R-career */, colour: '#2e9b5a', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */, text: /* R-fact */, picture: 'rewards/fact.jpg' },
  concept: /* R-concept */,
  briefing: word('W-brief-eco'),
  creative: { key: 'ecogame.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */, challenge: /* R-challenge */, fromMission: true },
};
```

The slug `eco-town-planner` never changes after release, even if the writer's title differs from the working title. The writer's sentences for the ids beginning `R-` are kept in a new file `game/words-part2.js`, copied word for word from what the writer delivers; `rewards-data.js` and the creative play read them from there. A sentence that has not arrived is an empty text.

At the reveal, in "My Discoveries" and on the three choices, the game gives `picture` as a canvas of the child's own town (section 8.1) in place of the ready-made file. The Passport shows the ready-made `postcard-s.jpg`.

### 3.2 The keys

| Key | What it holds | Cleared by "Replay Mission" |
|---|---|---|
| `eco-town-game-1` | The levels that are done, as today | Yes (listed in `keys`) |
| `eco-town-record-1` | Each level's record for the debrief, as today | Yes (listed) |
| `eco-town-quiz-1` | The first answers to the three questions, as today | Yes (listed) |
| `ecogame.v1` | The colours of this attempt (section 2.1) | Yes (by its prefix) |
| `ecogame.discovery.v1` | The ledger | Yes (by the shared code) |
| `ecogame.attempt.v1`, `ecogame.rewards.v1` | Kept by `explorer/record.js`; the game never reads or writes them itself | The rewards never |
| `ecogame.postcard.v1` | `{ look: [six looks] }`, written at the moment the mission is completed: the town the postcard shows | No |
| `ecogame.creative.v1` | The creative world (section 7.6) | No |

`const KEYS = ['eco-town-game-1', 'eco-town-record-1', 'eco-town-quiz-1'];`

### 3.3 The calls, and where each stands in `game.js`

```js
import '../explorer/player.js';                                   // first of all, in index.html, before game.js
import { mission } from '../explorer/record.js';                  const m = mission('eco');
import { offerStartHere } from '../explorer/start-here.js';
import { briefing } from '../explorer/briefing.js';
import { closing, endingWaits } from '../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../explorer/reveal.js';
import { finishedChoices, askReplay } from '../explorer/finished.js';
import { invite, creativeFrame, hasWorld, askReplaceWorld } from '../explorer/creative.js';
import { discoveries } from '../discovery/discovery.js';
import { DISCOVERIES as D } from './discoveries.js';
import { REWARDS } from './rewards-data.js';
```

`index.html` also loads `../discovery/discovery.css` and the style sheets that `explorer/REWARDS.md` names, and has `data-press-kit` on `<html>` if it does not already.

- **`m.complete(D)`** is called once, in `ended()`, at the moment the level's end message makes the list of done levels hold all six for the first time in this attempt. Eco Town has no final challenge; the last of the six levels is the end of the mission. Every discovery of that level has been awarded by then, because the recap comes before the last closing picture. In the same moment the game writes `ecogame.postcard.v1` from the six looks as they then stand.
- **A town that was finished before these rewards existed** (all six levels done and `m.isComplete()` false when the page opens): the game calls `m.complete(D)` and writes `ecogame.postcard.v1` then, and goes on as point 2 of section 3.4 says. Such a child meets the creative play, the debrief, the questions and the reveal once, and gets the postcard and the badge.
- **`askReplay({ id: 'eco', D, keys: KEYS, onReplay })`** replaces `askReset()` behind the small button "Start a new town", whose words stay. `onReplay` empties `done`, `shown`, `records` and `quiz` in memory and calls `home()`. The words `resetAsk`, `resetYes` and `resetNo` go.
- **`discoveries(D, { map: homeTools, button, names: LEVELS.map((l) => l.name), finished: () => done.size === 6 })`** is set up once. `disc.refresh()` is called in `home()` and in `arrive()`. The map's small row shows a "My discoveries" button, with the discovery module's own words for it, only while `hasDiscoveries({ id: 'eco', D })` is true, and it calls `myDiscoveries({ id: 'eco', rewards: nowRewards(), D, names })`. If `discoveries()` adds a button of its own to `map`, the builder keeps one button only and reports which.

### 3.4 What the game page does when it opens

After `playerReady`, in this order:

1. If `m.everComplete()` and the address has `?open=create`, it opens the creative play at its invitation (section 7). If it has `?open=replay`, it shows the town by day with nothing pressable and calls `askReplay()`; "no" leads to point 3.
2. Else if `endingWaits('eco')`, it shows the town at dusk in the close view and calls `closing()` (section 6), which goes on from the stage that was reached.
3. Else if `m.everComplete()` and either `m.isComplete()` or (no level is done and `m.briefed()` is false), it shows the town by day with every finished place built, with nothing in it pressable and no signs, and calls `finishedChoices({ id: 'eco', D, keys: KEYS, rewards: nowRewards(), names, onCreate, onReplay, onMap })`. `onCreate` opens the creative play. `onReplay` does what `onReplay` of `askReplay()` does. `onMap` calls `home()`.
4. Else it calls `await offerStartHere({ name: 'Eco Town', then: location.href })` if no level is done, and then `home()`.

`nowRewards()` is `{ ...REWARDS, picture: the canvas of section 8.1 }`.

---

## 4. The Discovery ledger

### 4.1 The file

`game/discoveries.js` exports `DISCOVERIES = { game: 'eco-town', key: 'ecogame.discovery.v1', events: [ … ] }` with the fourteen events below, in this order. Each has `id`, `level` (0 to 5), `points`, `kind` and `why` (the writer's sentence, by its id). None has a `clue`, and the file has no `card`. If the discovery module writes a warning about a missing clue, the builder reports it and adds nothing.

Four levels have 15 (5 and 10) and two have 20 (5, 5 and 10), which is 100. The two levels of 20 are Homes and Power, because each has two or three checks and a "Try another plan" that puts a visibly different thing into the town.

The child never sees a figure or the word "points". The glass in Florence's band and the slip in the top left corner are the discovery module's own.

### 4.2 The fourteen events

For each: the exact first-time action, the state it needs, what the child sees, and where `found(D, id, { at })` is called. `S` is the kit's record of the level (`import { S } from '…/level-kit/flow.js'`), and `results` is the level's own function that gives a plan's result rows. "Good on every check" means that every row of `results(S.pick, cur)` has the mark `'g'`.

**Level 0, Land (15).**

| Id | Points, kind | The action and the state | What the child sees | Where |
|---|---|---|---|---|
| `land.look` | 5, notice | After the storm, the child has pressed all three of the buttons that take the camera close to a place, before the three cards are shown together. | Each place close up with its own result card. | In `s.look`, in the chips' `onclick`, when the third different chip is pressed; `at` is that chip. |
| `land.dry` | 10, improve | A storm over the child's own six homes has passed (in the town step or after "Try another plan") and no home was reached by the water and none tipped at the edge of the bank. The child's own layout stood the test, either at once or after homes were taken back and moved, or after moving to other land. | Every home of the child's town stays lit through the storm and the people come out again. | At the end of `storm()`, where `s.passed` is counted, when `homes.length === NHOMES`, no home is `wet()` and no home has tipped; `at` is the family's home, as page pixels. |

**Level 1, Getting around (15).**

| Id | Points, kind | The action and the state | What the child sees | Where |
|---|---|---|---|---|
| `around.postcards` | 5, notice | The child has opened two different postcards of the three mornings large. | Each morning large: who walks and who sits in a car. | In `big(i)`, when a second different `i` has been opened; `at` is the postcard that was pressed. |
| `around.redraw` | 10, improve | In "Draw the paths" the child has taken back at least one square of path, or moved the bridge, and then finished with every home joined, without pressing "Show me one way" in this play break. | Gran's sign and Florence's sentence give the new lengths of the walks. | At the moment the play break's last state is reached (every home joined, where the level calls the kit's `done`), if the count of take-backs and bridge moves is 1 or more and "Show me one way" was not used; `at` is Gran's home, as page pixels. If the child takes a square back after that and joins everything again, it is awarded then. |

**Level 2, Homes (20).**

| Id | Points, kind | The action and the state | What the child sees | Where |
|---|---|---|---|---|
| `homes.peek` | 5, notice | While the three result cards show, the child has clicked two different sample homes. This needs three new toys: one `hitBox` with `{ toy: true }` over each sample home, active only between `s.showResults` and the choice of a plan. A click makes the people of that home hop (`hm.hop(0)`, `hop(1)`, `hop(2)`) and plays `beep(560, 0.09)`. The toys have no lure and no yellow. | The family in that home on the winter night: asleep, or by the heater. | In the toy's action, at the second different home; `at` is the click's place. |
| `homes.other` | 5, test | The child has pressed "Try another plan" and a second home stands in the street. | The second home in the street, with the first result kept on its small sign. | At the first call of `s.swap`; `at` is the middle of the picture. |
| `homes.keep` | 10, improve | When the child goes on to the recap, the plan that is kept is good on every check. | The step's heading names the kept plan. | The level wraps `s.recap`: before the level's own recap runs, if the kept plan is good on every check; `at` is the element `step`. |

**Level 3, Food (15).**

| Id | Points, kind | The action and the state | What the child sees | Where |
|---|---|---|---|---|
| `food.stalls` | 5, notice | After the test and before the play break, the child has clicked a filled side of the stalls of two different plans. These toys exist already (`s.stalls.forEach(… poke …)`). | The small note over each stall that says what arrived there. | In that poke's action, when stalls of two different plans have been clicked since the test ended; `at` is the click's place. |
| `food.keep` | 10, improve | As `homes.keep`. | As `homes.keep`. | The same wrap of `s.recap`. |

**Level 4, Power (20).**

| Id | Points, kind | The action and the state | What the child sees | Where |
|---|---|---|---|---|
| `power.nights` | 5, notice | After "Keep the lights on", the child has tapped all three neighbourhoods to play their nights, before "Show all three". | Each night: homes going dark, the battery emptying, the geese's path. | In `s.look`: the level wraps the `seen` function it is given, and awards when it has been called for all three; `at` is the tag of the third neighbourhood. |
| `power.other` | 5, test | As `homes.other`. | The other plan's night in the child's own neighbourhood. | At the first call of `s.swap`. |
| `power.keep` | 10, improve | As `homes.keep`. | As `homes.keep`. | The same wrap of `s.recap`. |

**Level 5, School (15).**

| Id | Points, kind | The action and the state | What the child sees | Where |
|---|---|---|---|---|
| `school.bells` | 5, test | The child has rung both the second and the third school's bell by a click, and neither rang by itself after the minute's wait. | Each morning's strip of twelve badges, shoes and cars. | In `rung()`, at the third school's bell, when both were clicks; `at` is the bell. |
| `school.keep` | 10, improve | As `homes.keep`. | As `homes.keep`. | The same wrap of `s.recap`. |

### 4.3 What this gives

A child who plays straight through with attention, without "Try another plan", can find 90: the six events of 10 and six of 5. Such a child reaches 75 with the six events of 10 and any three of 5; the three that almost every attentive child meets are `land.look`, `power.nights` and `school.bells`, because their buttons are the yellow things on the screen at that moment. A child who clicks through and takes the first card each time can finish all six levels with 5 or 10. Nothing in the game waits for or reads the total, apart from `m.complete(D)`.

Every event can still be found when a level is played again from its sign in the same attempt. The stamp, though, is settled at the end of the sixth level, as the shared plan says; a child who wants it afterwards uses "Replay Mission".

### 4.4 How a level carries it

One new file, `game/level-extras.js`, holds what the six levels share, so that each level gains only a few lines:

```js
import { extras } from '../../game/level-extras.js';     // from trial/: '../game/level-extras.js'
const X = extras();                                      // null unless the level is held in the game's frame with ?next=, or its address has ?part2=1
if (X) X.glass();                                        // once, after the level's page is built
if (X) X.found('land.look', { at });                     // the events of section 4.2
if (X) X.keep(s, 'homes.keep', results);                 // wraps s.recap for the four "keep" events
if (X) X.other(s, 'homes.other');                        // wraps s.swap for the two "other" events
if (X) X.cards();                                        // the speaker buttons on the result cards (section 9)
```

`extras()` gives null for a level opened by itself, so the six levels' own published pages and their own play scripts are exactly as before. Each level's `index.html` loads `../../discovery/discovery.css` (from `trial/`, `../discovery/discovery.css`). `mark()` of section 2.1 is called whether or not the level is framed, because it only writes a colour.

### 4.5 Test pictures and checks

One picture first: Land held in the game's frame at 1280 by 720, at the moment `land.look` is awarded, with the glass in the band and the slip at the top left. The builder checks in it that the glass does not touch Florence's words or the band's buttons and that the slip covers nothing that can be pressed, and stops for the design agent's yes. Then one such picture for each of the other five levels.

A new script `game/ledger-check.mjs` opens each level with `?part2=1&speed=6` and plays three routes with the level's own play script's steps: an attentive route that does every action of section 4.2 except "Try another plan", the same route with "Try another plan", and a careless route that presses the first yellow thing each time. It reads `window.discovery.got()` and fails unless the attentive route gives the level's events of 5 (notice) and 10, the second route gives all of the level's events, no event is given twice, and the careless routes of all six levels together stay under 75.

---

## 5. The briefing and the opening

The order is the shared plan's: the title with "Start", then the briefing card, then the first instruction.

1. **The first screen** stays today's: the town by day with its six plots, the title fading in over it, and Florence's band with one yellow "Start" button. Florence's band no longer holds the welcome sentence `W.intro`, because the briefing replaces it; it holds `W.six` only ("There are six places to plan. The first one is Land."), which stays as it is.
2. **The briefing card.** `open(i)` becomes `async` and begins with `await briefing({ id: 'eco', text: REWARDS.briefing })`. In an attempt that has not had its briefing, the card shows over the town by day; the band, the round globe button, the small row at the top right, the signs and the lures in the picture are out of sight while `<body>` has `data-brief="on"` (the game's own style sheet hides `.home-tools`, `.home-globe` and the signs, and `town.open` is false meanwhile). Its button opens the level that was asked for, which is Land for a new player.
3. **Later.** "Carry on" and a click on a sign open a level at once, because the attempt has had its briefing. After "Replay Mission" the briefing shows again before the first level that is opened.

The briefing's words are the writer's `W-brief-eco`, which is already written.

`offerStartHere()` is called before the first screen (section 3.4, point 4).

**Test picture:** the briefing card over the town at 1280 by 720 and at 1366 by 768. The builder checks that nothing of the band or the signs shows round it.

---

## 6. The ending, in order

1. **The sixth level ends.** Its last closing picture shows; the game calls `m.complete(D)` and writes `ecogame.postcard.v1`. The child presses "Go on" (or the round map button). Back in the town, the sixth place grows out of its plot, as today.
2. **The town at dusk**, as today: the title "Eco Town is planned", Florence's two sentences `endSay`, and one yellow "Next" button. This picture stays, because it is the moment the child first sees the whole of their own town, with their colours and their plans. "Next" now calls `closing({ id: 'eco', D, steps: { creative, debrief, questions, reveal, farewell } })`.
3. **`creative()`**: the creative play of section 7, beginning with its invitation over the town at dusk. It returns when the child presses the leave button or the round map button.
4. **`debrief()`**: the town at dusk in the close view and the town notice board, exactly as today, with its button "Florence's three questions". Nothing in `notice-board.js` changes.
5. **`questions()`**: the three questions exactly as they are now, with "Give me a hint" and "Skip the questions".
6. **`reveal()`**: `reveal({ ...nowRewards(), stamped: m.stamped(), names, onDone })` over the town at dusk. The postcard is the photograph of the child's own town. With the stamp, the back of the postcard shows the fact.
7. **`farewell()`**: the town at dusk in the close view, with the family in the middle. Florence's band holds `W.thanks` (only if the child answered the questions) and `W.breakLine`, both as they are today, and one yellow button with today's words "Back to Eco Town", which calls `home()`. The title that fades in is "Eco Town", with no second line.

`home()` after a completed mission shows the map with every level open. Its band says `W.all` and `W.again` as today. Its big button "See the finished town" now only shows the town at dusk in the close view, with every place answering a click as a toy, and one button "Back to Eco Town"; it no longer leads to the debrief. The small row at the top right then holds, from the left: a small still yellow button with the owner's words "Continue Creating", which opens the creative play; "My discoveries"; "Start a new town"; and the music button.

**What is removed.** The jobs screen: `jobs()`, the words `jobsTitle`, `jobsLine` and `jobs`, the three pictures `JOBPIC`, the rule for `.card.job` in `game.css`, and the call of `town.aboveCards()`. The one career sentence beside the badge replaces it. Also removed: `W.intro`, the three words of the old "Start a new town" question, and `askReset()`. Eco Town never had a fact card or a face-down card, so nothing of that kind is to remove.

**For checking.** The address settings `?at=debrief`, `q1`, `q2` and `q3` stay. New ones: `?at=brief`, `invite`, `create`, `reveal`, `reveal-stamp`, `farewell` and `choices`, each of which opens that screen straight away with the looks of `?looks=` and writes nothing to the device.

---

## 7. The creative play: the town comes alive

### 7.1 What it is

The child's own finished town, seen as on the game's map, with room to plant and to light it. The child chooses a thing in Florence's band, the free places for it light up yellow, and a click puts it there. A click on one of the six places changes its colour. The town answers: birds come to the trees, butterflies to the flowers, a rabbit to a thicket, a frog and ducks to the water lilies, a neighbour to each bench, and an owl to a pine when the child turns the day into evening. With one button the child goes down into the town to stand beside the family and look at what they have made, in daylight or by lantern light.

It uses only the town's own scene (`makeTown`), the kit's trees and people, and shapes that `town.js` already has (the lantern, the bench, the string of lights). It is about nature and people coming into a town, which is what the six levels were about, and it is unlike Community Planners' dream neighbourhood, which builds streets.

Nothing in it is counted, timed, marked or judged, and no discovery can be earned in it.

### 7.2 The picture and the two views

A new file `game/create.js` builds it. The scene is `makeTown({ built: all six, next: -1, dusk: world.light === 1, look: world.look })`, with no signs, with `s.open` false and the family in the middle of the path.

- **From above** is the map's own view (`eye [0, 19, 41]`, `at [0, 2.3, -3]`, `fov 28`). Things are placed in this view.
- **Down in the town** is the close view of the closing picture (`eye [1.5, 6.4, 27.5]`, `at [0, 3.1, -1]`, `fov 36`). Nothing is placed in it; everything in it answers a click as a toy. Choosing a thing in the band goes back to the view from above by itself.

### 7.3 The places for things

There are 47 places on the ground and 6 on the river. A place is a square of 2.1 by 2.1, except row C, whose squares are 1.4 by 1.4. Each has a name that is kept in the saved world.

| Row | Where | The places |
|---|---|---|
| A | The lawn between the front plots and the foot of the bank, at height 0 | `A1` to `A12`: z 0.2, x from -13.75 in steps of 2.5 |
| B | The two gaps between the front plots, at height 0 | `B1` (-5.5, 3.4), `B2` (-5.5, 6.6), `B3` (5.5, 3.4), `B4` (5.5, 6.6) |
| C | The river bank in front of the path, at height 0 | `C1` to `C12`: z 11.9, the same x as row A |
| D | The meadow left of the Land plot, at height 0 | `D1` to `D3`: x -17.5, z 1, 3.5 and 6 |
| E | The two gaps between the back plots, at height 3.2 | `E1` (-5.5, -11.2), `E2` (-5.5, -8.9), `E3` (5.5, -11.2), `E4` (5.5, -8.9) |
| F | Behind the back plots, at height 3.2 | `F1` to `F12`: z -13.9, the same x as row A |
| G | On the river, at height 0.08 | `G1` to `G6`: z 15.5, x -10, -5, 0, 5, 10 and 15 |

While a thing is chosen, every free place that suits it shows the kit's yellow mark (`glowMarks(place(…))`) and has a `hitBox` over the flat square only. Rows A to F suit every thing but the water lily; row G suits only the water lily.

**Test picture, before anything else of the creative play is built:** the town from above at 1280 by 720 and at 1366 by 768 with all 53 marks showing. No mark may touch a plot, a path, a lantern, the bank, the bridge or the family. The builder may move a single place by up to 0.5 to clear one of these and records it in the README; anything more is reported.

### 7.4 The things, and what the town does

The band's tray holds nine picture buttons with a short name under each, in the look of Land's part buttons (`tok mini`): eight things and "Take back". The chosen one is pressed in. Each button is at most 88 pixels wide.

| Thing | Its shape | What the town does |
|---|---|---|
| Tree | `tree()` of the kit at 1.3 to 1.6 of its size, by the place's own `hash` | A small bird of blocks sits on each of the first five trees or blossom trees. |
| Pine | `pine()` at 1.4 to 1.8 | In the evening an owl with two glowing eyes sits on the first pine. |
| Blossom tree | `tree()` with the crown `#ff8fbe` | A bird, as for a tree. |
| Flower bed | A square of earth 1.6 by 1.6 and 0.2 high, `#6b4a2b`, with six small blocks 0.26 across in `#e0503a`, `#ffd257`, `#ff8fbe` and `#fbfbf7` | Two butterflies, each two small bright blocks, circle over each of the first four flower beds. |
| Lantern | `lantern()` of `town.js` on a post 2.2 high | It glows in the evening, like the town's own lanterns. |
| String of lights | Two posts 2.6 high and 1.9 apart with five small blocks between them in `#ffd257`, `#ff8a6a` and `#8ad8ff`, as the string over the path at dusk | They glow in the evening. |
| Bench | The bench of place 2 in `town.js`, facing the camera | A neighbour sits on each of the first four benches (`fig()` with `sit: true`, a shirt from `SHIRTS` by the place's number). |
| Water lily | A flat green block 1.1 by 1.1 and 0.06 high with one pink block 0.3 across on it | A frog of blocks sits on the first lily. When two or more lilies are placed, two ducks swim slowly in a ring round the second one. |
| Take back | (a tool) | A click on a placed thing takes it away, with the kit's `beep(300, 0.1)`. |

- **A rabbit** sits beside the first place of rows A to F that holds a tree, a pine or a blossom tree and whose two neighbours in the same row hold one too.
- **Who has come is worked out from the saved world alone,** each time it changes, so that undo, "Start again" and a later visit always show the same animals.
- **When an animal comes for the first time in a visit,** it pops up from nothing in 0.4 seconds with the kit's `chime()` and its own sound where Land has one (`croak`, `quack` and `squeak` from `levels/land/sound.js`; a `beep(1200, 0.06)` twice for a bird), and Florence says its one sentence in her band (`R-visit-bird`, `-butterfly`, `-rabbit`, `-frog`, `-ducks`, `-owl`, `-neighbour`). When the thing that brought it is taken away, it goes without a word.
- **A click on a placed thing, an animal, a neighbour or the family,** while "Take back" is not chosen, is a toy: it wobbles or hops and makes its sound. These have no lure and no yellow.
- **A click on one of the six places** gives it the next of six colours, `#d2553a`, `#3f78b5`, `#2e9b5a`, `#f08a3c`, `#8a5fc2` and `#ff6fb5`, with a small pop of the building and `beep(700, 0.06)`. The colour goes to: the roofs of the two front homes in Land; the two bicycles in Getting around; the roof in Homes; the red stripes of the stall's awning in Food; the hub of the turbine, or the panels' posts, in Power; the school's roof and the tower's cap in School. The six places keep the quiet lure that finished places have on the map.

### 7.5 The band and the buttons

- **Florence's band** holds one sentence and, under it, the tray with the nine buttons at the left and the shared leave button (`f.leaveButton`, the writer's "I've finished for now") at the right end. The first sentence is `R-create-how`. After that the band holds the sentence of the animal that came last.
- **A row of small still yellow buttons at the top right of the picture,** where the map's own small row stands: the light button (`R-evening` by day, `R-day` in the evening), the view button (`R-walk` from above, `R-above` down in the town), `f.undoButton` and `f.resetButton`. The undo button keeps its place when it is not shown.
- **The round map button at the top left** leaves too; the world is already saved.
- **The light button** builds the scene again in the other light with everything in its place, in one step, without a sound of building. The light is part of the saved world and is one change like any other.

**Test picture:** the band at 1280 by 720 with all nine buttons and the leave button, with the longest of the writer's names. No word may be cut or made smaller; if the row does not fit, the buttons wrap into two rows of the tray and the band grows, and the builder shows that picture too.

### 7.6 What is kept, and the calls

The creative world is plain data under `ecogame.creative.v1`:

```js
{ look: [six looks, with the colours of section 7.4], things: [['C3', 'blossom'], ['G2', 'lily'], …], light: 0 or 1 }
```

- `read()` gives that data; `write(data)` builds the scene from it at once and without a sound.
- The untouched world, to which "Start again" comes back, is `{ look: the six looks of ecogame.postcard.v1, things: [], light: 0 }`. The game builds it before it calls `creativeFrame({ key: REWARDS.creative.key, fresh, read, write, onLeave })`.
- `f.changed()` is called after every thing placed or taken back, every change of a place's colour and every change of the light. The view is not saved.
- **The invitation** is shown the first time in each visit: `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`. The optional challenge asks the child to find out what brings each animal to the town. Nothing ever marks it as done.
- **"Continue Creating"** opens the saved world from above, in the light it was left in, behind the invitation.
- **At the end of a replay,** when `hasWorld(REWARDS.creative.key)` is true, the `creative` step first calls `askReplaceWorld({ oldPicture, newPicture })`. `oldPicture` is a canvas of the saved creative world from above, and `newPicture` is a canvas of the newly finished town from above with nothing placed, both made by `game/photo.js` (section 8.1) at 560 by 315. A yes sets `fresh` to true.
- The creative play never changes `ecogame.v1`, the records, the ledger or `ecogame.postcard.v1`. The postcard always shows the town as the mission left it.

### 7.7 Test pictures

After the picture of the places and the picture of the band: one picture of the sample world from above by day, and a stop for the design agent's yes. The sample world, `?world=sample`, is: `C2` tree, `C3` blossom, `C4` tree, `C7` flowers, `C8` bench, `C9` lantern, `C11` pine, `A2` flowers, `A5` lights, `A8` lights, `A11` blossom, `B1` tree, `B3` lantern, `D2` pine, `F3` pine, `F4` pine, `F9` tree, `F10` blossom, `E2` flowers, `G2` lily, `G3` lily, `G5` lily, with the looks of `?looks=`. Then, on one contact sheet at both sizes: the empty world with a thing chosen; the sample world by day and in the evening, from above and down in the town; each of the seven visitors close up at the moment it comes; a place just after its colour changed; the question of "Start again"; the invitation; and the question about the two worlds.

---

## 8. The pictures

### 8.1 The child's own postcard

A new file `game/photo.js` gives `townPicture({ look, dusk, things, light, view, w, h })`, which answers with a canvas. It draws the town once without showing it, in the way `community-planners/game/photo.js` does with its `offscreen()` (the builder copies that way of working into `game/photo.js` and does not import the other game's file): it sets the renderer to the size asked, builds the scene, draws one frame, copies the drawing in the same turn, and then puts the page's own scene and size back with the kit's `resize()`.

- **The postcard** is `townPicture({ look: the looks of ecogame.postcard.v1, dusk: true, view: 'postcard', w: 1120, h: 720 })`: the child's own town at dusk with every window and lantern lit and the string of lights over the path. The family stands in the left third of the foreground and waves; the homes of Land and the street of Getting around are behind them, the family's home is at the right, and the school's tower and the turbine or the panels stand against the evening sky. The camera is `eye [3.5, 5.2, 26]`, `at [0.5, 3.6, -2]`, `fov 40`, with the scene's `minAspect` set to 1.5 and `drop` to 0 for this picture. The light is the dusk light of `makeTown`, unchanged.
- **Test picture first:** the postcard for `?looks=b`, at 1120 by 720. The builder checks that the family's faces are in the picture and are not cut by an edge, that all six places can be seen, and that the upper right corner, where the stamp lands, is sky. It stops for the design agent's yes; the camera's three figures may then be given new values by the design agent, not by the builder.
- If the device has no saved looks, the picture is drawn from empty looks, which is today's town.

### 8.2 The six ready-made files, in `game/rewards/`

`game/rewards/shoot.html` builds each picture with `townPicture()` or with a small scene of its own, puts nothing on the page but the canvas, and sets `window.shotReady = true`. The files are taken with `explorer/art/shoot.mjs` as `explorer/REWARDS.md` says.

| File | `?shot=` | What it shows |
|---|---|---|
| `postcard.jpg`, 1120 by 720 | `postcard` | The postcard of section 8.1 with empty looks. It is what the Passport's small copy is made from. |
| `postcard-s.jpg`, 336 by 216 | (made from `postcard.jpg`) | |
| `cover-s.jpg`, 336 by 216 | `cover` | The town by day from above, all six places built, empty looks, no signs, no marks. |
| `fact.jpg`, 800 by 600 | `fact` | A tower made of wood, eighteen floors high, beside the family's three-floor timber home, in the valley by day. The tower is eighteen blocks 4.4 wide, 4.4 deep and 1.15 high, one on another, in `#e3bd86` and `#d9b684` by turns, each with a band of four pale blue windows 0.5 high on the two sides that the camera sees, a thin line of `#c39b67` between floors, and the home's own green stepped roof on top. The home is `cottage()` as place 3 builds it with an empty look, 7 to the left of the tower. The family stands in front, 1.15 of their size, the child pointing up (`arms: ['up', 'down']`). Three pines stand behind at the right. The camera is low, at the family's height, looking up: `eye [-9, 2.2, 24]`, `at [1.5, 9.5, 0]`, `fov 42`. The light is the day light of `makeTown`. |
| `badge.png`, 512 by 512 | `badge` | The family's timber home with its green stepped roof and its solar tile, as place 3 builds it with an empty look, and one round tree at its right, standing on a round patch of grass 6 across, alone on plain pale paper `#fffdf6`. It is seen from the front and a little from the left and above, and fills the middle circle; the square's corners are empty. No people. |
| `invite.jpg`, 800 by 450 | `invite` | The sample world of section 7.7 by day from above, with `?looks=a`, with every visitor in its place and no yellow marks. |

The badge's notched edge is leaf green, `#2e9b5a`.

The builder takes `fact.jpg` and `badge.png` once each as test pictures and stops for the design agent's yes before taking the rest. These pictures are taken in the cloud and have no glow; the shared plan says what that means.

---

## 9. Read-aloud

Florence's band, the question sheet, the notice board, the briefing card, the back of the postcard, the invitation's challenge and the Passport have their speaker buttons from the shared code, with no call from this game.

Eco Town's own sheets that hold whole sentences a child needs in order to go on are the result cards of the six levels: each card holds, for one plan, the sentences that say what happened in the test. `X.cards()` of `game/level-extras.js` watches the element `over` (as Getting around already does for its postcards) and calls `speakable(card)` for each result card as it is drawn. The button reads the card's words and not its "Use this plan" button.

**Test picture:** the three result cards of Land and of Power (the level with the most words on a card), in the game's frame, at 1280 by 720, with a pretend voice so that the buttons show. No button may cover a plan's name, a mark or a small evidence picture. If one does, the level's own `index.html` gives the card's heading 28 pixels more room at the left, and the builder shows the picture again.

No other sheet of Eco Town gets a button: the people's sentences over the homes in Land, the small notes over the stalls in Food and the signs in the picture are short labels that go by themselves.

---

## 10. The checks, the play scripts and the order of work

### 10.1 The order of work, for one builder

1. The looks of section 2, with their test picture and contact sheet.
2. The ledger of section 4 and `level-extras.js`, with their test pictures and `ledger-check.mjs`.
3. `rewards-data.js`, the opening of section 5 and the ending of section 6 without the creative play (the `creative` step left out, which `closing()` allows), with `photo.js` and the postcard's test picture.
4. The creative play of section 7.
5. The six ready-made pictures of section 8.2.
6. The play scripts and the whole plays below.

The builder stops for the design agent after each test picture that this plan marks with "stops".

### 10.2 Scripts that change

- **`game/check.mjs`.** The `start` route also takes the first screen without the welcome sentence, the briefing card, and the finished map with its four small buttons. The `join` route presses the briefing card's button after "Start", and after the sixth level goes through the town at dusk, the invitation, the creative play (it places `C3` blossom and `G2` lily, changes the colour of Homes, and leaves), the debrief, the first question, "Skip the questions", the reveal and the farewell, and checks after each that `m.stage()` has the right name. The pictures `28-ending-jobs.jpg` and `05-ending-jobs.jpg` are no longer made.
- **`game/debrief-check.mjs`, `quiz-check.mjs` and `two-others-check.mjs`** must pass unchanged, except that the screen after the questions is the reveal and no longer the jobs. The builder changes only the lines that wait for the jobs screen.
- **Each level's own play script** must pass unchanged with the level opened by itself.

### 10.3 New scripts, all in `game/`

- **`ledger-check.mjs`**, as section 4.5.
- **`part2-check.mjs`** takes every test picture and contact sheet of this plan at 1280 by 720 and at 1366 by 768, from the `?at=`, `?looks=`, `?world=` and `?disc=` settings, into `game/pictures/part2/`. It serves the files on port 9546, after the builder has checked that no other folder's notes name that port.
- **`part2-play.mjs`** plays four routes against a record that starts empty, with `speed=6`, jumping to each level's end with `window.trial.end()` as `check.mjs` does:
  1. Straight through with `?disc=75` in each level: the stamp is held, the reveal turns the postcard over and shows the fact, the farewell follows, and the game opened again shows the three choices; each of the three does what it says.
  2. Straight through with no discoveries: no stamp, no empty place for one, and no word about one anywhere on the reveal, in "My Discoveries" or on the three choices.
  3. Leave during the creative play by closing the page; open again: the debrief shows, then the questions and the reveal; afterwards "Continue Creating" opens the world as it was left.
  4. "Replay Mission" after route 1: the briefing shows again, the town is six plots, the badge, the postcard, the stamp and the creative world are still there; the six levels are ended again with no discoveries; the question about the two worlds shows with two different pictures; the stamp is still held; "Start a new town" on the map asks the same question as "Replay Mission".
  It also checks that no page shows a text beginning `W-` or `R-`, the word "points", a figure in the glass, or the jobs.
- **A whole play on the built site** at both sizes, as the shared plan's section 8.2 asks for each older game, and Eco Town's place in the Passport with and without the stamp. If the built site does not hold `game/rewards/`, `game/discoveries.js` or `explorer/`, the builder reports it; it does not change `games/ecotown/build.mjs`.

### 10.4 Finished when

Every script of 10.2 and 10.3 passes; the design agent has said yes to each test picture and has looked at every contact sheet; `explorer/record-check.mjs`, `done-agree.mjs` and `words-check.mjs` pass (the last once `R-concept` is written); the six levels opened by themselves are unchanged; and `game/README.md` has a new section, "Part 2 carried out", that says what was built, what was checked and what was not.

What cannot be judged in this container, and must be said in the report: the smoothness of the creative play with fifty things placed, every sound, the voice, and the glow of the lanterns and the postcard on a machine with a graphics card.

---

## 11. What this plan settles, against the list of the shared plan's section 9.4

1. The moment of completion: section 3.3.
2. The ledger: section 4.
3. The fact and its picture, and the postcard: sections 8 and 12.
4. The badge's emblem and colour: section 8.2.
5. The creative play: section 7. Its level number is not needed, because Eco Town's creative play is a screen of the game page and not a seventh page in a frame; "Continue Creating" calls the same function that the ending calls.
6. The ending: section 6.
7. The briefing's place: section 5.
8. The sheets with `speakable()`: section 9.
9. The words: section 12.
10. The brief's own mini-games: none are built here. They live in Community Planners, by the owner's decision of 22 December 2026.

This plan needs nothing from the shared folders that they do not give.

---

## 12. Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure. None may say "points", "score", "locked", "swipe", "solution", "lens" or "smoke", and none may promise that anything is saved or will be there on another computer. Say "plan" and "check". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The owner's own words "Continue Creating", "Replay Mission" and "My Discoveries" are used as they stand. Florence speaks unless the place says otherwise.

**The rewards.**

| Id | Where | What it must say | Most |
|---|---|---|---|
| `R-badge-title` | Under the badge | The role of a person who plans a town that is good for people and for nature. The director's working title is "Eco Town Planner"; it must not be "Town Designer", which is Community Planners' badge. | 3 words |
| `R-career` | Beside the badge | One sentence about a real job a child knows: engineers who help to plan towns test their plans, for example against floods and for power at night, before anything is built. It must not predict anything about the child. | 22 words |
| `R-concept` (`W-concept-eco`) | The Passport and "My Discoveries" | The AI idea of Eco Town in a few plain words: an AI's ideas are tested before a person chooses. The director's working label is "Testing an AI's ideas". It must differ from "Working with AI" and "Testing and improving ideas", which two other games have. | 5 words |
| `R-title` | The postcard's title | That this is the child's own Eco Town in the evening | 6 words |
| `R-line` | Florence's band at the reveal | A celebration of what the child did, not how well: Florence suggested plans, and the child tested them and decided, six times, and this is the town that came of it | 25 words |
| `R-fact-title` | The back of the postcard | Towers made of wood | 5 words |
| `R-fact` | The back of the postcard | A true fact for a child of ten, 40 to 60 words: some new tall buildings are made of wood and not of steel and concrete; one in Norway, Mjøstårnet, is eighteen floors and about 85 metres high and was finished in 2019; its frame is made of thick beams of wood glued together in layers; trees take in carbon dioxide from the air as they grow, and the wood goes on holding it. It must not say "no pollution" or "clean air"; the owner's phrase for timber is "Better for the atmosphere". It must not say "the tallest", because a taller one has been built since. The writer checks the figures against the Council on Tall Buildings and Urban Habitat's page for Mjøstårnet and the builder Moelven's own page, and gives both as sources. | 60 words |

**The creative play.**

| Id | Where | What it must say | Most |
|---|---|---|---|
| `R-invite` | Florence's band on the invitation | That the town is planned and now the child can make it come alive in their own way, with trees, flowers and lights, for as long as they like | 25 words |
| `R-challenge` | Under the invitation's picture, plain words | A question, not a task: some animals come to a town when it has what they need; can the child find out what brings each one? No number of animals. | 20 words |
| `R-create-how` | Florence's band, first sentence of the creative play | Choose a thing, then click a yellow square; click a building to change its colour | 22 words |
| `R-thing-tree`, `-pine`, `-blossom`, `-flowers`, `-lantern`, `-lights`, `-bench`, `-lily` | Under the eight picture buttons | The name of each thing: tree, pine, blossom tree, flower bed, lantern, string of lights, bench, water lily | 3 words each |
| `R-take-back` | Under the ninth picture button | Take back (the words Getting around already uses may be used) | 2 words |
| `R-evening`, `R-day` | The light button | Make it evening; make it day | 3 words each |
| `R-walk`, `R-above` | The view button | Go down into the town; see it from above | 5 words each |
| `R-visit-bird` | Florence's band when the first bird comes | That a bird has come, because birds rest and nest in trees | 16 words |
| `R-visit-butterfly` | The same, butterflies | That butterflies have come to feed at the flowers | 16 words |
| `R-visit-rabbit` | The same, the rabbit | That a rabbit has come, because trees close together are a safe place to hide | 18 words |
| `R-visit-frog` | The same, the frog | That a frog has come to rest on the water lily | 14 words |
| `R-visit-ducks` | The same, the ducks | That ducks have come, because water plants give them food and shelter | 16 words |
| `R-visit-owl` | The same, the owl | That an owl has come out now it is evening, and that owls like tall trees | 18 words |
| `R-visit-neighbour` | The same, the first neighbour on a bench | That a neighbour has sat down, and that a bench is a place to rest and meet | 16 words |

**The discoveries.** One `why` sentence for each event, in the past tense, beginning "You", 16 words at most. Each says what the child noticed, tested or improved, never that an answer was right.

| Id | What it must say |
|---|---|
| `why-land.look` | You looked closely at all three places after the storm. |
| `why-land.dry` | You placed your homes so that the river did not reach any of them. |
| `why-around.postcards` | You compared the postcards of two mornings. |
| `why-around.redraw` | You changed your paths after you saw how far people had to walk. |
| `why-homes.peek` | You looked inside two homes on the cold night. |
| `why-homes.other` | You tried a second home in the street and compared the two. |
| `why-homes.keep` | You kept a home that did well on both checks. |
| `why-food.stalls` | You looked at what reached two of the stalls. |
| `why-food.keep` | You kept a plan that did well on both checks. |
| `why-power.nights` | You watched the night in all three neighbourhoods. |
| `why-power.other` | You tried a second plan for the power and compared the two. |
| `why-power.keep` | You kept a plan that did well on every check. |
| `why-school.bells` | You rang each school's bell and counted who walked. |
| `why-school.keep` | You kept the school that the most children could walk to. |

The sentences in the right-hand column are the director's statement of the meaning, not the words for the child.

**Already written and used as they are:** `W-brief-eco`; the shared words of the reveal, the three choices, the replay question, the creative frame and the briefing card's button; every word of the six levels, the Mission Debrief and the three questions; `W.six`, `W.all`, `W.again`, `W.seeEnd`, `W.back`, `W.endT`, `W.endSay`, `W.thanks`, `W.breakLine` and `W.reset` of `game.js`.

---

## 13. Decisions taken on recommendation

The owner asked for the work to go on without questions. Each of these can be overruled; the cost of changing it later is given where it is large.

1. **Eco Town has no final challenge.** The mission is complete when the sixth of its six levels ends, in whatever order they were played. The brief's final challenge for game 1 belongs to Community Planners, and the owner said the six levels stay as they are.
2. **The badge is for a planner of a town that is good for people and nature, with the working title "Eco Town Planner".** The writer may propose a better title. The career sentence is about engineers who test their plans before anything is built, because testing a plan before choosing it is what the child does six times, and because Community Planners already has the town planner. The owner may prefer an architect or a town planner here.
3. **The Passport's concept label is about testing an AI's ideas before a person chooses,** with the working label "Testing an AI's ideas". The brief's own label for game 1, "Working with AI", stays with Community Planners.
4. **The fact is about tall buildings made of wood.** It comes from the Homes level, it is true, and a child can picture it. It was chosen over a fact about floods, which would be too close to Community Planners' "The City That Drinks Rain", and over one about walking to school, which is less surprising. The figures were written from memory for this plan and were not checked online; the writer checks them.
5. **The town now shows the child's choices:** the colour of the flag, the paving, the roof and door, the turbine and the school flag, and the plan kept in Homes, Food and Power. Without this the postcard would be the same for every child and the creative play would not be "the child's own completed town". Land, Getting around and School do not show which plan was kept. This answers the audit's question "Should the town remember which plan the child chose?" with yes, in part.
6. **A town with a plan that did less well on a check still has every window lit at dusk.** The closing picture and the postcard celebrate; the Mission Debrief says what happened.
7. **The ledger.** Homes and Power are the two levels of 20. The event of 10 is, in four levels, keeping a plan that did well on every check, and in Land and Getting around it is the child's own layout standing its test or being redrawn. The shared plan allows "a choice that follows the evidence"; the discovery module's older rule says a discovery is never for merely choosing the answer Florence was looking for. If the owner holds to the older rule, the four "keep" events need a different trigger, and an attentive child would then find it hard to reach three quarters without "Try another plan".
8. **Three toys are added to Homes,** so that a child can look into the sample homes with a click. This is the only thing added to a level that a child can do, and it changes no step of the level.
9. **Discoveries are awarded only when a level is played inside the game,** not on a level's own published page.
10. **The creative play is "the town comes alive":** planting, lighting and recolouring the child's own town, with animals and neighbours who come. It is not the brief's "My Dream Neighbourhood", which is Community Planners'. The camera is the map's high view while things are placed, because fifty places cannot be chosen from eye height; the button that goes down into the town gives the low view.
11. **The optional challenge is to find out what brings each animal.** Nothing marks it as done, and no number of animals is given.
12. **The creative play stands between the sixth level and the debrief,** as the brief's order asks. A child who is short of time presses "I've finished for now" at once and still gets the debrief, the questions and the reveal.
13. **The town at dusk stays as its own moment before the invitation,** although the brief's order does not name it, because it is where the child first sees their own town whole.
14. **The jobs screen goes,** as the shared plan decided. The farewell keeps today's two sentences, including "The next town opens next week", which is older wording that the owner may want changed now that the games are not weekly.
15. **The welcome sentence in Florence's band goes,** because the briefing card says it. The first screen keeps "Start" and the sentence about six places.
16. **A child who finished Eco Town before these rewards existed** meets the creative play, the debrief, the questions and the reveal the next time the game is opened, and gets the postcard and the badge without playing again. Such a child has no discoveries and so no stamp, unless they use "Replay Mission".
17. **"Start a new town" asks the shared replay question,** as the shared plan's decision 24 says. Before a first completion that question speaks of a badge and a postcard the child does not have yet. If the owner minds, the shared words need a second form, which is a change to the shared folder and not to this game.
18. **"Continue Creating" is also a small button on the finished map,** so that a child does not have to leave the game and open it again to reach the creative play.
19. **The badge's edge is leaf green, `#2e9b5a`.** If Robot Farm's director has chosen the same green, one of the two changes.

---

## What was and was not checked for this plan

Read for it: the shared plan whole; the audit of Eco Town; the brief's catalogue rules and its game 1 record; `explorer/README.md`, `REWARDS.md`, `speak/READ-ALOUD.md`, `PENDING-EDITS.md` and the heads of `creative.js`, `closing.js`, `reveal.js`, `finished.js` and `briefing.js`; the discovery module's README; `game/game.js` and `town.js` whole, the game's README and its sample records; the kit's `flow.js`; each level's notes; the parts of each level's code where the events of section 4.2 hang; and the game's contact sheet of 8 December with the pictures of the town by day and at dusk.

Not done: no picture was rendered and no page was opened. The places of section 7.3 were worked out from the figures in `town.js` and have not been seen. The camera figures of section 8 are estimates. The levels' code was read only where this plan needs it, so a function may be shaped a little differently from what section 4.2 says, most likely in Homes (the sample homes), Getting around (which boards have a bridge) and School (how the bell rings by itself); the builder reports such a case and does not choose another trigger. Whether `discoveries()` adds its own "My discoveries" button to the map was not checked. The fact's figures were not checked online.
