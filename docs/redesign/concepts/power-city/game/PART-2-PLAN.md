# Power City and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Power City, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 6 runs from line 887 to line 1033. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/power-city.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. She never forecasts anything herself: every guess, and every "not sure", belongs to the Forecaster, the brass machine on its cart, and the stuck gauge is a third machine. The game is played with a mouse on a laptop screen, and no word says "swipe" or "tap". No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on Power City that stay**, because the brief does not speak against them: the Old Engine burns oil; "Pause" in Grid Balancer; no "Jars wasted" result on the map; the title screen with one "Start"; the tram ride from the world map; the one round map button in the corner; the practices "Try the jars first" and the practice part of the storm; the instructions the child moves through with "Next" and "Back"; and "Give me a hint" on every question.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `power-city/game/game.js` with `index.html`. "A level" is one of the seven pages that the game page opens in a frame. "The record" is `powercity.v1`. "The city map" is the game page's own scene of the whole city with its plates.

---

## 1. The mini-games of the record against what is built

The record's creative direction ends with the sentence "Keep the existing forecast, storage, balancing and blackout mini-games unchanged." This plan takes that sentence as the brief's own instruction for the five levels: no level's play is rebuilt, and none is built new.

| The record | The built level | Verdict |
|---|---|---|
| 1. Demand Detective | `levels/1-demand-detective/` | It already is the record's mini-game. It stays, with one slip's sentence reworded. |
| 2. Weather Watch | `levels/2-weather-watch/` | It already is the record's mini-game. It stays, and its third discovery gets the record's trigger (section 3). |
| 3. Battery Boss | `levels/3-battery-boss/` | It stays as it is. It meets the record's aim and its two rules, and it does not meet the record's core interaction as written (see below). |
| 4. Grid Balancer | `levels/4-grid-balancer/` | It already is the record's mini-game, without the record's "cost". It stays, and its second discovery gets the record's trigger. |
| 5. Blackout Challenge, which is also the final challenge | `levels/5-blackout-challenge/` | It already is the record's mini-game and final challenge. It stays, and its second discovery gets the record's trigger. |
| Creative exploration, "Light Up My Island" | Nothing | It is built new, in a new folder `power-city/island/`, from the city's own blocks, materials, sky, turbines, jars, beads, clouds and people (section 8). |

The opening (`levels/0-opening/`, "Welcome to Power City") and the closing (`levels/6-closing/`, "Lights On") are not mini-games. The opening stays and gains the briefing card. The closing is cut into two pieces that the new ending uses (section 7).

Where the built game does not meet the record, said plainly:

- **Battery Boss.** The record's core interaction is "charge during surplus and discharge during shortages while preserving reserve capacity". In the built level the jars fill and empty by themselves, and the child decides when the three big jobs happen. The record's two rules are both there and both are felt: jars that fill too early spill light away, and jars that are too low before the cold evening run out. The child also works the jars by hand in the practice "Try the jars first", and works a tap that says "Pour from the jars", "Leave the jars" and "Fill the jars" in Grid Balancer. So the record's idea is played across two levels, not in this one. It is left as it is (decision 2).
- **Grid Balancer has no cost.** The record says "blackouts, waste, cost and emissions move together". The built level shows how many hours the balance was level and how many hours the plants had their lamps. Nothing is added (decision 3).
- **Demand Detective's other day shapes.** The record's weekends, school days and events appear only as the past days the child gives the Forecaster. Nothing is added.
- **Blackout Challenge has one surprise.** The record says different surprise events can be used on replay. "Try the night again" replays the same storm. Nothing is added (decision 4).
- **The record's "Florence's first forecast" and "Florence's estimate"** are the Forecaster's in the built game, and they stay the Forecaster's.
- **The record's third discovery in Blackout Challenge asks the child to "explain the key trade-off".** The level states the trade-off in its result, and the Mission Debrief shows it in its middle column; the child is not asked to explain it (section 3).

---

## 2. The catalogue entry and the data

The game's id is `power` and its prefix is `powercity`, as `explorer/catalogue.js` already has them. The list of finished levels stays `done` inside `powercity.v1`, because the start page and the maps read it; the mission counts as finished when `done` holds 6 or the rewards say `once`.

New file `power-city/game/rewards-data.js`:

```js
const colour = (() => { try { const c = JSON.parse(localStorage.getItem('powercity.v1') || '{}').colour; return c === 'sky' || c === 'violet' ? c : 'mint'; } catch (e) { return 'mint'; } })();
const tail = colour === 'mint' ? '' : `-${colour}`;
export const REWARDS = {
  id: 'power',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: `rewards/postcard${tail}.jpg`, small: `rewards/postcard${tail}-s.jpg`, cover: 'rewards/cover-s.jpg',
  badge: { slug: 'energy-engineer', title: 'Energy Engineer',
    career: 'Energy engineers design systems that balance electricity generation, storage and demand.',
    colour: '#b8683a', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Forecasts and uncertainty',
  briefing: 'The city needs electricity day and night. Florence can predict what might happen, but the weather and people\'s needs can change. Can you keep the city powered?',
  creative: { key: 'powercity.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: null, fromMission: false },
};
export const KEYS = ['powercity.v1'];   // what a replay clears; the list of finished levels and the quiz answers are inside it
export const NAMES = ['Welcome to Power City', 'Demand Detective', 'Weather Watch', 'Battery Boss', 'Grid Balancer', 'Blackout Challenge', 'Lights On'];
```

The badge's title, the career sentence and the briefing are the brief's, word for word. The badge's edge is the game's copper, `#b8683a`, the colour of the plates' posts. The concept label on the screen comes from `explorer/words.js` (`W-concept-power`), which already holds the writer's label; `concept` above is only the brief's own label, kept as the shared plan asks. The postcard is one of three ready-made pictures, chosen by the colour of light the child chose in the opening (section 10).

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger stays in `power-city/city/discoveries.js`, with `game: 'power-city'` and `key: 'powercity.discovery.v1'`, three events in each of levels 1 to 5, of 5, 5 and 10, which is 100. The opening and the closing have none.

**Taken out of the file:** the fact card (`card`, and the drawing `BAL`), every `clue`, and the five words about the card (`cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard`, `closedCard`). The words `glassSays`, `myDiscoveries`, `bookTitle` and `closeBook` stay.

**Ten events keep their id, their trigger and their sentence exactly as built:** `demand.busy`, `demand.test`, `weather.storm`, `weather.day`, `battery.look`, `battery.clean` (with its second form `cleanLess`), `balance.sides`, `balance.both`, `blackout.differences` and `blackout.night`.

**Two events keep their id and trigger and get a new sentence**, so that the slip says what the record's event says:

| Id | Points, kind | The record's event | The trigger, unchanged | New sentence |
|---|---|---|---|---|
| `demand.fit` | 10, improve | Plan for a peak based on evidence rather than reacting after failure | The test against the real Friday ends with every row good | `D-demand.fit` |
| `battery.run` | 5, test | Test storing versus releasing power | The result of a run of the real day is shown | `D-battery.run` |

**Three events are replaced**, because the built trigger rewarded something else and the record's event exists in the level as a real thing the child does. The old ids are no longer in the file.

| New id (old id) | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `weather.less` (was `weather.count`) | 10, improve | Weather Watch, the step with the four sky cards. For each card `i` that says "not sure" and whose other sky fills fewer jars than its best guess (`jarsOf(alt) < jarsOf(sky)`), the level keeps a mark `tried[i]`, set to true whenever, during this step, the rack on Kit's deck shows fewer jars than that card's best guess (the child has set the sky above to try it). The discovery is awarded at the result, after `weather.day`, when for at least one such card `tried[i]` is true and the child's count for it is lower than the best guess's jars (`said[i] < jarsOf(sky)`). | The three racks of that card: the child's, the Forecaster's best guess and the real day; `at` is that card. |
| `balance.actions` (was `balance.compare`) | 5, test | Grid Balancer, during a real evening (not the worked example). The child has, within one evening, turned the jar tap to "Pour from the jars" or "Fill the jars" at least once, and made at least one of the three things wait or come back at least once. It is awarded at the second of the two kinds of action. | The balance moving after the action; `at` is the thing just pressed. |
| `blackout.response` (was `blackout.gauge`) | 5, test | Blackout Challenge. The first time a part of the night ends with the homes lit after the child asked at least one place to wait, or started the Old Engine, for that part. This counts in the practice part (at `prdone` when the jars lasted) and in the real storm (at the end of a storm part that was not dark and in which a place waited or the Old Engine ran). | Florence's sentence about what the response cost; `at` is the line that says how many jars are left. |

The stuck gauge stays in the game exactly as it is, with Florence's sentence "You checked the machine with your own eyes." It no longer has a slip (decision 6).

`blackout.night` is the record's "recover the grid through a considered sequence": no dark homes and no pollution. The record's "explain the key trade-off" is not asked of the child.

Every `why` begins "You". The glass, the slip and the calls are as built: each level calls `glass(DISCOVERIES)` once and `found()` at the moment named. The island and both pieces of the closing never call `glass()`.

**The sums, to be proved by the check script of section 11.** The whole play's sample path must earn at least 85. A child who clicks through earns at most `demand.busy`, `demand.test`, `weather.day`, `battery.run`, `balance.sides`, `blackout.differences` and `blackout.response`, which is 35, and finishes the mission with the postcard and the badge. Nothing in the game waits for a discovery.

---

## 4. The briefing and the opening of the game

The order when a new attempt begins is: the offer of Game 0, the title with "Start", the world map and the tram ride, the briefing card over Canal Square, and then Amara and the choice of the colour of light, as now.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. Before it opens level 0 for an attempt in which nothing has been played, the game page calls `await offerStartHere({ name: 'Power City', then: location.href })`.
3. **The title** and **the ride** are as built. The sentence on the world map that says the river is well again (`W.map` in `levels/0-opening/level.js`) is replaced by `S-map`, because every mission must be playable by itself.
4. **The briefing card.** In `levels/0-opening/level.js`, at the start of `squareReady()`, before Amara's first sentence, the level calls `await briefing({ id: 'power', text: REWARDS.briefing })` (imports `'../../../explorer/briefing.js'` and `'../../game/rewards-data.js'`). The card stands over Canal Square at dusk, where the tram has just stopped, with the band out of sight. The square behind it is alive and takes no press: while `<body>` carries `data-brief="on"`, the level's rings and signs are not shown. Test picture T1.
5. With `?journey=off`, and in a replay, the ride is left out as now, and the card shows at the same place.

`m.briefed()` keeps the card from showing again in the same attempt, so a child who plays the opening again from its plate does not meet it twice.

---

## 5. What a level's page gains, and what is taken away

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call. Each is a result sheet whose sentences stand in the picture's tray and not in the band:

- Demand Detective: the result paper of the test against the real Friday.
- Weather Watch: the row of four result cards, as one sheet.
- Battery Boss: the result paper.
- Grid Balancer: the result paper.
- Blackout Challenge: the result paper under the strip of the night.

Test picture T2 shows all five. If the button covers a sheet's first words, that sheet's contents move right by 44 pixels. Nothing else gets a button: the plates, the sky cards' two-word heads, the counters and the signs are labels, and the island's invitation gets its button from the shared `invite()`.

**Taken away.**

- In the closing: the fact card and Florence's sentence about a card that is still face down; the jobs screen with its three cards (`W.jobs`); and the present questions 2 and 3 (section 7.4).
- In the ledger: the card, the clues and the card's words (section 3).
- On the city map: the question "Start again from the beginning? Your city will go dark again." with its two buttons, which the shared `askReplay()` replaces; the call `disc.reset()` in `newGame()`; and the last two sentences of Florence's words after Blackout Challenge ("The last part, Lights On, is open on the roof of the Grid Hall. Click its yellow plate."), because the ending now begins by itself.
- In the opening: the sentence `W.map`.

---

## 6. The moment the final challenge ends

The final challenge ends when the child presses "Keep this night" in Blackout Challenge, and the level sends its message `end`. On that message, for level 5, the game page marks the level finished as now and then calls `m.complete(DISCOVERIES)`, once in each attempt (`if (!m.isComplete())`). The last discovery of the level, `blackout.night`, is awarded at the result, before "Keep this night", so it counts. Everything found up to that moment counts for the stamp, and nothing found later in the attempt changes it.

A child who plays Blackout Challenge again from its plate later in the same attempt does not complete the mission a second time.

---

## 7. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today level 6 is one page that runs the three reasons, the debrief, the questions, the fact card, the lantern, the five towns, the jobs and the world map, and the child starts it by pressing its plate.

### 7.1 The closing page is cut into two pieces

`levels/6-closing/index.html` takes one new address setting, `seg`. Without `seg` it plays both pieces one after the other, so that the level can still be checked by itself.

| `seg` | What it plays | How it ends |
|---|---|---|
| `debrief` | The roof at 19:00: the Forecaster's ribbon, the three places where the guess and the real shift parted, Florence's sentence `W.three` with "Next", the Mission Debrief board, then Florence's three questions. | The page sends `{ powerCity: 'debriefed', part: '6-closing' }` when the button "Florence's three questions" is pressed, and `{ powerCity: 'asked', part: '6-closing' }` 1.6 seconds after "Thank you. Those were my three questions." is shown, or at once after "Skip the questions". `?seg=debrief&at=q1` starts at the first question, as `?at=q1` does today. |
| `farewell` | The roof again, beginning at `lanternReady()` with Florence saying only `W.lantern`: the child takes the keeper's lantern, the camera turns east, the child sends light to the five other towns, and "Six towns, and every one of them alight" is said. Then the button "See the world map" stands in the tray by itself, 3.4 seconds later, where the jobs cards were. The world map and the two sentences about chapter 1 follow as now. | The page writes 6 into `done` and sends `end` when the world map shows, and sends `next` on the button "Back to the city map", both as now. |

The call to `factCard()` and its import, the jobs cards and `W.jobs` are removed from the page in every mode.

### 7.2 The game page runs the ending

When the child comes back from Blackout Challenge (`next` from level 5) and the mission is complete in this attempt, the city map shows the new light arriving, as now. When the arrival is over, the game page does not show the plates. It calls:

```js
closing({ id: 'power', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` (stage 2; in stage 1 this step is left out, which the shared code allows) shows the shared invitation over the city map with the plates and the band out of sight, then opens `../island/index.html` in the frame, and is over when that page sends `{ powerCity: 'left', part: 'island' }`.
- `debrief()` opens `../levels/6-closing/index.html?seg=debrief` in the frame and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `?seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the city map fully lit with no plates and nothing in the band, and calls `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`. Test picture T3.
- `farewell()` opens `?seg=farewell` and is over at `next`. The city map then shows the lines of light running out to the five towns, as it does today after level 6.

After the farewell, in stage 2, the three choices show over the city map (section 9.3). In stage 1 the city map shows with its plates, as today.

The round corner button stays over the island and leaves it. It is hidden during the debrief, the questions, the reveal and the farewell, as the glass is. During those four parts the music is the closing's piece, "Summer Sunday", as now; over the island it is the city map's piece.

A child who left before the reveal meets the rest of the ending the next time the game is opened, because the game page asks `endingWaits('power')` before anything else (section 9.4).

### 7.3 The plate "Lights On"

The plate of level 6 is not shown at all until `done` holds 6. From then on it is a played plate, and pressing it plays `?seg=farewell` again: the lantern, the five towns and the world map. It never starts the debrief or the questions.

### 7.4 Florence's three questions

The record's three prompts are "Why are forecasts uncertain?", "What does a battery do?" and "What changed when the forecast failed?". The questions are made in `levels/6-closing/debrief-pc.js`, in `questions(F, col)`.

- **Question 1 stays exactly as it is.** It asks what was the same about the two parts of the child's first day that filled fewer jars than the best guess, and the answer is that both cards said "not sure". It is the record's first prompt.
- **Question 2 goes back to the battery question of 10 December**, "Where did most of the evening's light come from?", exactly as `power-city/QUIZ-RETHINK.md` ("Question 2") designs it and with every sentence word for word from `power-city/QUIZ-WORDS.md` ("Question 2: Battery Boss (three picture cards)"). Its drawings are still in the file (`dayJars`, `eveningEngine`, `ANSWER_PICS`). It is `kind: 'pictures'`, and the answer Florence is looking for is worked out from the child's day as that plan's programmer's list says. Its reply ends by saying that jars do not make light, they save it and give it back, which is the record's second prompt. No new words are needed.
- **Question 3 is new**, for the record's third prompt. It is `kind: 'words'`.
  - **Evidence at the left**, three rows with one plain caption each and no box. Row 1, caption `Q3-cap-first`: the Forecaster's first guess for the night as five pale cards for 21:00, 23:00, 1:00, 3:00 and 5:00, each with the wind picture `WIND_I`. Row 2, caption `Q3-cap-real`: the real night as five solid cards for the same hours: the wind picture at 21:00, the stopped-turbine picture `STILL_I` at 23:00, 1:00 and 3:00, and the wind picture at 5:00. Row 3, caption `Q3-cap-second`: the Forecaster's second ribbon as the file already draws it (`fcRibbon()`), with its "not sure" band from 3:00 to 5:00. The cards of the three rows stand in the same columns, so that the hours line up. Nothing inside a picture is smaller than 14 pixels. Test picture T4.
  - **Florence asks** `Q3-ask`: the first guess did not fit the real night; what changed?
  - **Three answers**, in this order: `Q3-a1` (nothing changed, the wind was only late), `Q3-a2` (the weather changed, so the guess and the plan had to change too), `Q3-a3` (the Forecaster stopped working, so its guesses were no use). The answer Florence is looking for is the second. The first is ruled out by row 2, which shows no wind for three parts of the night. The third is ruled out by rows 2 and 3 together: the second guess said the storm might ease between 3:00 and 5:00, and the wind came back at 5:00.
  - **Florence's reply** `Q3-yes` has one first part for every child (the storm stopped the turbines and the match went on late; the Forecaster guessed again once it knew about the storm, and the wind came back inside its "not sure" band) and one of three endings from the record: `Q3-yes-waited` with the list of places that waited (`F.waitedStorm`), `Q3-yes-engine` when nothing waited and the Old Engine ran, and `Q3-yes-kept` when the child changed nothing. When Blackout Challenge was not played, the plain words "You did not play Blackout Challenge this time." stand over the evidence as in the other questions, and the reply is `Q3-yes-none`.
  - **The hints:** `Q3-clue` sends the child to compare row 1 with row 2; `Q3-hint-a1` says that row 2 shows three parts with no wind at all; `Q3-hint-a3` says that the second guess gave a time for the wind's return and sends the child to the 5:00 card of row 2.
  - **Movement after the right answer:** the three stopped cards of row 2 hop in turn, the "not sure" band of row 3 pulses once, and the 5:00 card of row 2 hops.

The code and the words of the two questions of 12 December (the trade-off in the child's night, and what the Forecaster could not tell) are taken out of `questions()`; their words stay in `game/WORDS-BACKLOG.md` as a record. The trade-off is still shown in the middle column of the Mission Debrief board, which does not change.

---

## 8. The creative play: Light Up My Island

### 8.1 What it is

A small island of the child's own, out in the bay, that begins with a few lit homes and one of each kind of power. The child puts houses, a school, parks, streets, lamps, strings of lanterns and the Big Wheel on it, and wind turbines, sun terraces, jar houses and one hot rock station where the land suits each. Beads of light run from everything that makes power to the keeper's tower and out to everything that uses it. The child turns day into night, changes the wind and the cloud, and chooses the colour of the island's light, and the island answers at once. One button takes the child down to stand on the jetty and look at the island from a child's height. Nothing is counted, marked, timed or judged, there is no Old Engine and no pollution on the island, and Florence gives no result.

It is a new page. It is cheap because every model, material, sky, sound and person is the city's own: it imports from `../city/` and changes nothing there except one word in three places (section 12, builder E).

### 8.2 The island

The island is a grid of 14 columns (west to east, 0 to 13) and 9 rows (north to south, 0 to 8). A square is 6 units, as in the city. The middle of square (c, r) is at x = (c - 6.5) × 6 and z = (r - 4) × 6.

```
       c: 0 1 2 3 4 5 6 7 8 9 . . . 13
row 0:    ~ ~ ~ s s s s ~ ~ ~ ~ ~ ~ ~
row 1:    ~ s h h H h m m s s ~ ~ ~ ~
row 2:    s h H H H h m m m w w s ~ ~
row 3:    s h h H h m m K m m w w s ~
row 4:    s m h h m m m m m m m w s ~
row 5:    ~ s m m m m m m m g m s s ~
row 6:    ~ s s m m m m m m m s s ~ ~
row 7:    ~ ~ s s s m J s s s ~ ~ ~ ~
row 8:    ~ ~ ~ ~ ~ ~ J ~ ~ ~ ~ ~ ~ ~
```

- `~` is the sea: the city's dark water as one flat plane at y = -0.3, out to the horizon, with the sky's own colours.
- `s` is shore: pale sand, 0.3 high.
- `m` is meadow: grass in the city's three greens, 0.5 high.
- `h` is the hill, 4 high, and `H` the hilltop, 8 high, both grass over a sandstone face, as Windy Ridge is stepped.
- `w` is the wood: meadow with three of the city's block trees on each square. Nothing can be put there.
- `g` is the hot spring: a ring of warm clay-coloured stones 3 across on the meadow, with three small white puffs of steam rising from it (the city's `puffCloud` at size 0.12, white, never grey-brown).
- `K` is the keeper's tower, which cannot be moved: a sandstone tower 3 square and 9 high with a verdigris stepped roof and a beacon block on top that glows in the island's colour. Every line of light meets here.
- `J` is the jetty, which cannot be moved: boards 2 wide from the shore at (6, 7) out over the sea at (6, 8), with one small rowing boat of blocks tied beside it.

All of this is built once with the city's `Blocks` and its materials. The light is the city's: the builder copies the body of `setHour()` from `city/city.js` into the island's own file (it cannot be imported, because it lives inside `buildCity`) and uses `cityLook()`, `buildSky()` and the shared uniforms `U` unchanged.

### 8.3 The two views

- **The build view** looks down on the whole island from the south-south-east: eye `[18, 62, 78]`, looking at `[0, 0, 2]`, field of view 34. Test picture T5 must show the whole island and a rim of sea on every side, above Florence's band, with nothing over it.
- **The jetty view** stands at the end of the jetty at a child's height: eye `[-3, 2.2, 27]`, looking at `[3, 6, -6]` (the keeper's tower), field of view 55. Test picture T6, taken at night, must show the jetty's boards at the bottom, lit homes and lamps in the middle ground, the tower's beacon, the hill with its turbines at the upper left, at least two islanders with their faces towards the camera, and beads of light crossing the picture.

The camera glides between the two in 1.4 seconds.

### 8.4 What the child can put on the island

One thing stands on one square. With a tool selected, every free square where that thing can go glows as a yellow square on the ground, and nothing else glows; a click puts the thing there. This is how the child meets the rules of the land. Florence's band shows that tool's one sentence, which says where it can go and why.

| Tool | Where it can go | What it is, from the city's blocks | Florence's sentence |
|---|---|---|---|
| House | meadow, shore | One sandstone house 4.2 by 3.8, 4 or 5.5 high, with windows, a door facing south and a stepped or pitched roof | `C-where-house` |
| School | meadow, shore | One building 5 by 4.4 and 5 high, with a small bell block on its roof and a flag in the island's colour | `C-where-school` |
| Park | meadow, shore | Two block trees, a bench, a patch of flowers and one iron lamp | `C-where-park` |
| Street | meadow, shore | A full square of the city's pale paving with setts in its middle; neighbours join by themselves | `C-where-street` |
| Lamps | meadow, shore | A small paved round with two of the city's iron street lamps | `C-where-lamps` |
| Lanterns | meadow, shore | A paved square with two posts and a sagging string of eight lanterns in the island's colour, as on Lantern Street | `C-where-lanterns` |
| Big Wheel (one only) | meadow, shore | The city's `bigWheel` at six tenths of its size | `C-where-wheel` |
| Wind turbine | hill, hilltop, shore | The city's `turbine` at 0.55 of its size, with its glowing bands | `C-where-turbine` |
| Sun terrace | meadow, shore | Three rows of the city's blue panels on two low sandstone steps, facing south | `C-where-terrace` |
| Jar house | meadow, shore | A small open copper frame 4 square with three of the city's jars (3 high, 0.5 across) | `C-where-jars` |
| Hot rock station (one only) | the hot spring | The station of section 10's fact picture, from `game/rewards/station.js` | `C-where-hotrock` |
| Take away | any thing the child or the start put there | The thing shrinks away and its square is free | `C-where-remove` |

With no tool selected, a click on a house changes its roof to the next of four colours: verdigris `#5fa79a`, copper `#c8743f`, slate blue `#4a6fa5` and berry `#b0486a`. A click on anything else makes it answer as a toy, with a small movement and the city's sound, and changes nothing.

A square that cannot take the selected tool does not glow, and a click on it does nothing but a soft sound.

### 8.5 The sky, and the colour of the light

- **Day and night.** Two buttons, `C-sky-day` and `C-sky-night`; the one that holds is pressed in, with a dark edge and no shadow. A press moves the hour between 11:00 and 21:00 over 2.5 seconds, with the city's own sky, sun, haze, windows and lamps.
- **The wind.** Four buttons with the existing words of Weather Watch: "No wind", "A breeze", "A strong wind", "A storm". In a storm it rains (the sky's own rain) and the turbines stop, as the child found in Weather Watch.
- **The cloud.** Three buttons, `C-cloud-0`, `C-cloud-1` and `C-cloud-2`. With some cloud, two of the city's clouds drift over the island with their soft shadows; with thick cloud, four.
- **The colour of the light.** Four round colour buttons, each with a dark ring and a tick on the chosen one: mint `#5fe3b0`, sky `#6cc8ff`, violet `#b79bff` and rose `#ff8fb1`. A press calls the city's `setChildColour()`, and every bead, beacon, jar, lantern and band changes at once.

### 8.6 How the island answers

These figures are never shown. They only decide what the child sees.

- **Made.** A turbine makes 0, 2, 4 or 0 for no wind, a breeze, a strong wind or a storm. A sun terrace makes 4, 2 or 1 for clear, some cloud or thick cloud, and 0 at night. The hot rock station makes 3 always.
- **Used.** By day: a house 1, the school 2, the Big Wheel 1, the keeper's tower 1, everything else 0. At night: a house 2, a park 1, lamps 1, lanterns 1, the Big Wheel 2, the keeper's tower 1, the school 0.
- **The jars.** Each jar house holds 3 jars. When more is made than used, the jars of every jar house fill, at one jar for every 8 seconds for each unit to spare, and the turbines' and panels' glow is full. When less is made than used, they empty at the same rate.
- **The lights.** While as much is made as used, or any jar still holds light, every window, lamp and lantern is fully lit. When the jars are empty and less is made than used, every light dims over 1.5 seconds to the share that is made, and never below a quarter. The island is never dark and nothing is said to be wrong.
- **The beads.** A line of light runs from each maker to the keeper's tower and from the tower to each user, 4 units above the ground, first along x and then along z. The beads on a maker's line are as many as it makes, the beads on a user's line as many as it gets, and the beads on a jar house's line run towards it while it fills and away from it while it empties. The lines are made again after every change (`beads()` of `city/things.js` takes its lines when it is made).
- **The islanders.** Two more than the number of houses, and never more than ten, made with the city's `citizen()`. Each walks to a thing the child has put down, stays there for 3 seconds and walks on. At night they gather at lamps, lanterns, parks and the Big Wheel. Each turns and waves when clicked.

Florence says one sentence after each change of the sky, from what is happening, and never whether it is good: `C-sky-spare` while the jars fill, `C-sky-pour` while they empty, `C-sky-low` when the lights have dimmed, and the existing sentence of Weather Watch, `t3done`, the first time in a visit that a storm stops at least one turbine.

### 8.7 Florence, the frame and the buttons

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: null, onStart })`, shown the first time in each visit.
- Florence's band says `C-say-open` when the island opens.
- **The tray.** At its left stand four small still yellow buttons that choose which tools show: `C-tab-places` (House, School, Park, Street, Big Wheel, Take away), `C-tab-lights` (Lamps, Lanterns, Take away), `C-tab-power` (Wind turbine, Sun terrace, Jar house, Hot rock station, Take away) and `C-tab-sky` (section 8.5). The open one is pressed in. The tools of the open tab stand in two rows, each a small picture of the thing with its name. At the right stand `C-visit` and, at the very end, the shared leave button. In the jetty view the tools give way to one button, `C-visit-back`; the sky tab's buttons stay, so that the child can turn day into night while standing on the jetty. Test picture T5.
- `C-visit` has the travelling outline from the child's third change in a visit until it has been pressed once. Before and after that, nothing on the island has the travelling outline.
- `creativeFrame({ key: 'powercity.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every thing put down, taken away or recoloured and after every change of the sky or the colour. "Undo" and "Start again" stand side by side in the top right corner of the picture, 12 pixels from its edges. `onLeave` sends `{ powerCity: 'left', part: 'island' }` to the game page.
- The island has no glass and never calls `found()`.

### 8.8 What is kept, and how it begins

The whole creative world is plain data under `powercity.creative.v1`:

```js
{ v: 1, colour: 'mint' | 'sky' | 'violet' | 'rose', sky: { night: true or false, wind: 0 to 3, cloud: 0 to 2 },
  things: [{ c, r, kind: 'house' | 'school' | 'park' | 'street' | 'lamps' | 'lanterns' | 'wheel' | 'turbine' | 'terrace' | 'jars' | 'hotrock', roof: 0 to 3 (houses only) }] }
```

`write(data)` builds the whole island from such data at once, and `read()` gives it back. The jars' levels are not kept; they begin half full at each visit.

The first world, and the world after "Start again", is: day, a breeze, clear sky; the colour the child chose in the mission (read from `powercity.v1`, mint if there is none); houses at (5, 4), (8, 5) and (9, 3); streets at (6, 4), (6, 5), (6, 6) and (7, 4); lamps at (7, 5); a turbine at (3, 2); a sun terrace at (4, 6); and a jar house at (8, 3). The hot spring is empty.

The island does not start from the result of the mission (`fromMission: false`), so a replay never asks about replacing it. It never writes to the record, the ledger or the rewards.

### 8.9 Opening it

"Continue Creating" on the three choices, the Passport's `?open=create`, and the `creative` step of the ending all open `../island/index.html` in the game page's frame. It is not in `LEVELS`, has no plate on the city map and never changes the list of finished levels.

---

## 9. The game page

### 9.1 The city map's small buttons

In the row at the top right, in this order: "My discoveries" (the module's own word, shown only while `hasDiscoveries({ id: 'power', D: DISCOVERIES })` is true), "Start a new game" (shown once anything has been played) and the music button. "My discoveries" calls `myDiscoveries({ id: 'power', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'power', D: DISCOVERIES, keys: KEYS, onReplay })`; `onReplay` sets the map's marks to nothing and opens level 0 whole, as `newGame()` does today.

### 9.2 Florence on the city map

Her sentences are as built, less the two sentences named in section 5. While the ending runs, the band over the city map is empty.

### 9.3 The three choices (stage 2)

`finishedChoices({ id: 'power', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })` shows over the fully lit city map with the plates out of sight. `onCreate` opens the island; when the child leaves it, the three choices show again. `onMap` shows the city map with every plate. Test picture T7.

In stage 1, before the island exists, the three choices are not shown anywhere: a finished game opens on its city map, where "My discoveries" and "Start a new game" do what section 9.1 says.

### 9.4 What it does when it opens

In this order, after `playerReady`:

1. (Stage 2) With `?open=create` and `m.everComplete()`, it opens the island; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the city map without plates and calls `askReplay()`.
2. Otherwise, if `endingWaits('power')`, it shows the city map without plates and calls `closing()` as in section 7.2, which goes on from the stage that was reached.
3. Otherwise (stage 2), if `m.everComplete()` and nothing of a new attempt has been played, it shows the three choices. "Nothing of a new attempt has been played" means that this attempt is complete, or that `done` is empty and `m.briefed()` is false.
4. Otherwise it opens level 0 for a new game, with `offerStartHere()` first, or shows the city map, as now.

`?step=`, `?map=`, `speed`, `fx`, `plain`, `fps` and `cam` stay for checking.

### 9.5 The messages it hears

Beside the present `end` and `next`: `debriefed` and `asked` from the closing, and `left` from the island. A message is taken only from the frame that is showing.

---

## 10. The reward pictures

New folder `power-city/game/rewards/` with `shoot.html`, which builds each scene from the shared city (`buildCity`) and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T8).

- **`postcard.jpg`, `postcard-sky.jpg` and `postcard-violet.jpg`: "the lights are on".** Canal Square at 19:24 on a clear evening, every district fully lit, nine jars full behind the Jar Hall's glass, the Old Engine cold, the turbines' bands glowing, beads on every line, in mint, sky blue and violet. The camera stands low on the square, at a child's height: eye `[8, 2.4, 19]`, looking at `[13, 6.5, -12]`, field of view 50. Amara stands in the left third, turned three quarters to the camera, holding the keeper's lantern up; the family of four stands beside her, the two children cheering; the Grid Hall with its clock's figures whole is in the middle; the lantern strings cross the top of the picture; the lit Big Wheel and the Jar Hall are at the right. If the Big Wheel's struts cover more than a tenth of the picture's width, the eye moves west by up to 4 units; if that is not enough, the builder reports. Each picture also has its small copy (`postcard-s.jpg`, `postcard-sky-s.jpg`, `postcard-violet-s.jpg`).
- **`cover-s.jpg`: the half-lit city.** The city map's own camera (eye `[40, 55, 100]`, looking at `[-12, 10, -6]`, field of view 44) at 19:36, every district at four tenths of its light, one jar, the Old Engine running, in mint.
- **`fact.jpg`: the power beneath your feet.** A cutaway seen straight on from the south: eye `[0, 6, 46]`, looking at `[0, -2, 0]`, field of view 30, clear daylight at 10:00. A slab of land 36 wide and 10 deep, cut clean along its front, so that its front face shows three layers: brown soil from 0 down to -2, pale grey rock from -2 down to -6, and hot rock from -6 down to -10 in deep orange-red that glows (the city's glow material at `#ff7a3a`). On the grass at the left third stands the hot rock station: a sandstone building 6 by 5 and 4 high with a verdigris stepped roof, a squat pale drum 3 across and 3 high beside it with three small white puffs of steam above it, and a copper door. Two pipes, each 0.5 across, run from the station straight down the cut face into the hot rock: a blue one and an orange one. Beside the orange pipe, five flat pale chevrons point upwards, to show the heat rising. From the station a line of light with mint beads runs to the right, to two small houses with lit windows. There are no words in the picture. The station is written as `game/rewards/station.js`, which exports `hotRockStation(parent)`: the building, the drum and the steam, with its middle at the origin, so that the island can use the same model.
- **`badge.png`: the great brass balance.** A brass post 2.4 high on a small foot, a level beam 2.6 wide, and two round pans hanging from it; on the left pan one small jar full of mint light (the city's `jar`, 1.1 high), and on the right pan one small sandstone house with two amber windows. Seen from the front and a little above, alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty.
- **`invite.jpg`: the island at night from the jetty** (stage 2). The jetty view of section 8.3 on a sample island: the first world with five more houses, a park, lamps, two strings of lanterns, the Big Wheel, three turbines on the hill, the hot rock station and two jar houses, at night with a strong wind, in mint. Three islanders stand on the shore turned to the camera.

The pictures taken in this container have no glow and plain shadows. They are released as they are if no machine with a graphics card is to hand.

---

## 11. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. New scripts use ports 9620 to 9629; a builder first checks that no other folder's notes name the port it picks.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | The briefing card over Canal Square at dusk, with no band, rings or signs, and the square alive behind it. |
| T2 | The five result sheets of section 5, each with its speaker button and every word whole. |
| T3 | The reveal over the fully lit city map, with no plates and nothing of the map's own over the sheet. |
| T4 | Question 3 with its three rows of cards lined up by the hour, the three captions and the three answers, and nothing smaller than 14 pixels. |
| T5 | The island's build view with the "Power" tools open and the wind turbine selected: the hill, the hilltop and the shore glowing in yellow squares, the whole island clear of the band, "Undo" and "Start again" in the top right corner. |
| T6 | The jetty view at night, as section 8.3 says. |
| T7 | The three choices over the fully lit city map. |
| T8 | One of each reward picture. |
| T9 | The island by day in thick cloud with no wind and no jar house: the lights dimmed and not dark, with Florence's sentence. |

**Each level's own `play.mjs`** still passes, and prints at its end the ids of the discoveries that its sample path earned. The sample paths must earn all three in every level. Weather Watch's script sets the sky to thick cloud during the cards step and gives a count below the best guess for the afternoon. Grid Balancer's script uses the tap and one thing that waits in the first evening. `levels/6-closing/play.mjs` plays each piece by its `seg`, and both in one run without it.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the ride, the briefing card, the six levels, the light arriving, (stage 2: the invitation, six things put on the island, night, a storm, the jetty view, the leave button,) the debrief, three answered questions, the reveal with the stamp and the turned postcard, the lantern and the five towns, the world map, and (stage 2) the three choices. `game/careless.mjs` clicks through and must end with a whole reveal that has no stamp.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100, the sample path earns at least 85 and the careless path at most 35.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. `m.complete()` is called once, at "Keep this night", and playing Blackout Challenge again from its plate changes neither the stamp nor the attempt.
4. Leaving during the debrief comes back at the debrief; leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal; leaving during the farewell comes back at the lantern.
5. "Start a new game" asks the shared question, and a replay to the end with fewer discoveries keeps the badge, the postcard and the stamp.
6. The postcard is the mint, the sky blue or the violet picture according to the colour in the record.
7. The plate "Lights On" is not shown before the farewell has been seen, and afterwards plays only the farewell.
8. (Stage 2) Leaving the island by the corner button during the ending and opening the game again goes to the debrief, and "Continue Creating" then opens the island with the saved world. `?open=create` and `?open=replay` do what section 9.4 says.
9. (Stage 2) The island: every tool glows only on the squares of section 8.4; a second Big Wheel and a second hot rock station cannot be put down; "Take away" frees a square; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; the lights never fall below a quarter; no grey-brown puff is ever drawn.
10. No page shows an id beginning `R-`, `D-`, `S-`, `Q3-`, `C-` or `W-`, the word "points", a figure for discoveries, a padlock, a face-down card, the jobs cards, or a sentence saying that Florence can be wrong.
11. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for Power City has not changed.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether the island holds a child for nine minutes can only be seen with children.

---

## 12. The order and the size of the building work

### Stage 1: rewards and ending

It can be released by itself. After it, a child gets the briefing, the changed discoveries, the new order of the ending without creative play, the three questions of the record, the postcard, the badge with its career sentence, the stamp and the fact, and "My discoveries" and "Start a new game" as the shared code gives them. The three choices are not shown yet.

Four builders can work at the same time, because no two change the same file. The messages between the pages and the ids of the discoveries are fixed by this plan, so nobody waits for another's code.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The ledger and levels 0 to 5 | `city/discoveries.js` (written first, on the first day), `levels/0-opening/`, `levels/1-demand-detective/`, `levels/2-weather-watch/`, `levels/3-battery-boss/`, `levels/4-grid-balancer/`, `levels/5-blackout-challenge/` | Section 3 (the card and clues out, two sentences, three new triggers); the briefing card and `S-map` in the opening; the five speaker buttons; the six play scripts. T1, T2. | Medium |
| B. The closing | `levels/6-closing/` | Section 7.1 (the two pieces, their messages, the fact card and the jobs out) and section 7.4 (question 2 put back, question 3 new); its play script. T4. | Medium |
| C. The rewards | `game/rewards/` (new), `game/rewards-data.js` (new) | Section 2 and section 10 without the invitation's picture: `shoot.html`, `station.js`, the three postcards with their small copies, the cover, the fact picture and the badge. T8. | Medium |
| D. The game page | `game/game.js`, `game.css`, `click-game.css`, `index.html`, `play.mjs`, `careless.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 4 (points 1 and 2), 6, 7.2, 7.3 and 9 without the stage 2 parts. It writes against this plan from the first day, with stand-in pages that only send the messages, and joins the real pages as they arrive. T3. The whole plays and the check script come last. | Medium |

After the four have finished: one whole play at both sizes, the careless play, `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them.

### Stage 2: Light Up My Island

| Builder | Files | Work | Size |
|---|---|---|---|
| E. The island | `island/` (new); in `city/places.js` only the word `export` put before `function building`, `function tree` and `function lamp`; in `game/rewards/shoot.html` only the new shot `invite` | Everything in section 8, with its own `play.mjs`, and `invite.jpg`. It begins with T5 and T6 on the first world before any tool is written, and those two pictures are judged before it goes on. Then T9. | Large |
| F. The game page joins it (after E; this can be builder D again) | The files of builder D | The `creative` step, the three choices, `?open=create` and `?open=replay`, and the stage 2 checks. T7. | Small |

### Stage 3: new mini-games

There is none. The record keeps the five mini-games unchanged.

`games/ecotown/build.mjs` must copy `concepts/power-city/island/` and `game/rewards/` to the built site; that file is not a builder's of this plan, so the main session checks that the Power City folder is copied whole and adds what is missing.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure; every guess is the Forecaster's. None may say "swipe", "tap", "points", "score", "locked", "solution" or "smoke". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's briefing, badge title and career sentence are used word for word and are not listed. Question 2's sentences exist already in `power-city/QUIZ-WORDS.md`.

**The rewards** (ids of the shared plan's section 11).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Power City, about a city whose lights stay on | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: used the Forecaster's guesses, saved light in the jars, and changed the plan when the storm came. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Power Beneath Your Feet" | 6 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 1031), proofread: deep under the ground there are rocks and fluids that hold natural heat; in suitable places engineers use that heat to make electricity; this is called geothermal energy, which means energy from the heat of the Earth | 40 to 60 words |
| `R-invite` | Florence's band on the invitation | That there is a small island in the bay which is the child's own to build on and light up as they like, and that nothing here is tested | 25 words |

**Discoveries.** One sentence each, in the past tense, beginning "You", for the slip and the book. 22 words at most, as the built ones are.

| Id | What it must say |
|---|---|
| `D-demand.fit` | You gave the Forecaster days like tomorrow, so the city knew its busy times before they came |
| `D-battery.run` | You ran the real day and saw when your plan made the jars save light and when they gave it back |
| `D-weather.less` | You tried the sky a "not sure" card warned about, saw that it filled fewer jars, and counted on less |
| `D-balance.actions` | You tried two ways to level the balance in one evening: the jar tap, and asking something to wait |
| `D-blackout.response` | You tried a way through a part of the storm, and saw what it cost to keep the homes lit |

**The opening.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `S-map` | Florence's band on the world map, before the ride | That Power City has asked for the child, and to click the Power City sign to ride the tram there. Nothing about any other game. | 20 words |

**Question 3.** The answers must be a real decision: the first and third must sound like something a child might believe.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `Q3-cap-first` | The caption of row 1 | The Forecaster's first guess for the night | 8 words |
| `Q3-cap-real` | The caption of row 2 | The real night | 4 words |
| `Q3-cap-second` | The caption of row 3 | The Forecaster's second guess, made after it knew about the storm | 12 words |
| `Q3-ask` | Florence's question | The first guess did not fit the real night. What changed? | 16 words |
| `Q3-a1` | The first answer | Nothing changed; the wind was only late | 9 words |
| `Q3-a2` | The second answer | The weather changed, so the guess and the plan had to change too | 14 words |
| `Q3-a3` | The third answer | The Forecaster stopped working, so its guesses were no use | 12 words |
| `Q3-yes` | The first part of Florence's reply | Yes. The storm stopped the turbines, and the match went on late. The Forecaster guessed again once it knew about the storm, and the wind came back inside its "not sure" band. | 40 words |
| `Q3-yes-waited` | The reply's ending, with the list of places | That the child changed the plan too: these places waited | 12 words and the list |
| `Q3-yes-engine` | The reply's ending | That the child changed the plan too: the Old Engine helped | 12 words |
| `Q3-yes-kept` | The reply's ending | That the child kept the plan as it was. A plain statement, with no blame. | 12 words |
| `Q3-yes-none` | The reply's ending when the level was not played | That a keeper then changes the plan to fit the real night | 14 words |
| `Q3-clue` | "Give me a hint" | Compare the first row with the second, hour by hour | 16 words |
| `Q3-hint-a1` | After the first answer | The second row shows three parts of the night with no wind at all, so the wind was not only late | 24 words |
| `Q3-hint-a3` | After the third answer | The second guess gave a time for the wind to come back; look at the 5:00 card of the real night | 26 words |

**The island.** The four names of the wind are the existing words of Weather Watch, and the storm's sentence is its existing `t3done`.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-tab-places`, `C-tab-lights`, `C-tab-power`, `C-tab-sky` | The four tab buttons | Homes and places; Lights; Power; Sky | 3 words each |
| `C-tool-house`, `C-tool-school`, `C-tool-park`, `C-tool-street`, `C-tool-lamps`, `C-tool-lanterns`, `C-tool-wheel`, `C-tool-turbine`, `C-tool-terrace`, `C-tool-jars`, `C-tool-hotrock`, `C-tool-remove` | The tools' names | House; School; Park; Street; Street lamps; Lanterns; Big Wheel; Wind turbine; Sun terrace; Jar house; Hot rock station; Take away | 3 words each |
| `C-where-house`, `C-where-school`, `C-where-park`, `C-where-street`, `C-where-lamps`, `C-where-lanterns`, `C-where-wheel` | Florence's band, the tool selected | That it can go on any glowing square of meadow or shore, and to click one | 16 words each |
| `C-where-turbine` | The same | That a turbine goes where the wind blows hardest, on the hill or by the sea | 18 words |
| `C-where-terrace` | The same | That a sun terrace needs open ground in the sun, so not the wood and not the windy hill | 20 words |
| `C-where-jars` | The same | That a jar house saves spare light for later and can go on meadow or shore | 18 words |
| `C-where-hotrock` | The same | That the ground is hot under the spring, so the hot rock station goes there and only there; it makes power day and night | 26 words |
| `C-where-remove` | The same | Click a thing to take it away | 8 words |
| `C-sky-day`, `C-sky-night` | Two buttons | Day; Night | 1 word each |
| `C-cloud-0`, `C-cloud-1`, `C-cloud-2` | Three buttons | Clear sky; Some cloud; Thick cloud | 2 words each |
| `C-visit` | The button | Stand on the jetty | 4 words |
| `C-visit-back` | The button in the jetty view | Back to building | 3 words |
| `C-say-open` | Florence's band when the island opens | That the island is the child's own: put things on it, change the sky, and see where the light goes | 25 words |
| `C-sky-spare` | Florence's band after a change of the sky | The island is making more light than it is using, so the jars are filling | 18 words |
| `C-sky-pour` | The same | The island is using more light than it is making, so the jars are giving light back | 18 words |
| `C-sky-low` | The same | The jars are empty, so the lights are low until the sun or the wind comes back. A plain statement. | 20 words |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **The briefing is the brief's, word for word**, although it says "Florence can predict what might happen" and in the game every prediction is the Forecaster's. It does not say that Florence is wrong, and the shared plan did not send it to the writer. The other way is one sentence from the writer that names the Forecaster; that would cost nothing to change.
2. **Battery Boss keeps its play.** The child still decides when the big jobs happen, not when the jars store and release. Rebuilding it round a store-and-release control would be a large build with new sums, and the record itself says to keep the storage mini-game unchanged.
3. **Grid Balancer gets no "cost".** The record names cost among the things that move together. Nothing is added, for the same reason.
4. **Blackout Challenge keeps its one storm.** A second surprise for replays would be a large build.
5. **Questions 2 and 3 follow the record's prompts.** The battery question of 10 December comes back, and a new question asks what changed when the forecast failed. The two questions of 12 December (the trade-off in the child's night, and what the Forecaster could not tell) go; the owner's backlog had asked for those themes, and the trade-off stays on the Mission Debrief board. This is the decision most open to doubt.
6. **Three discoveries change to the record's events, and the stuck gauge loses its slip.** Checking a machine with your own eyes is still in the game and still praised by Florence, but the record's five points in that level are for testing an emergency response.
7. **Two discoveries keep triggers that are only near the record's** (`demand.fit` and `battery.run`), with new sentences, because their levels have nothing nearer.
8. **The ending now starts by itself** when the child comes back from Blackout Challenge, and the plate "Lights On" appears only afterwards, as a way to see the lantern and the five towns again.
9. **The three reasons on the Forecaster's ribbon stay at the front of the debrief**, after the creative play, and the lantern and the five towns become the farewell.
10. **The creative play is a new small island, not the built city.** The brief asks for an island to build on; the city is one fixed place with no room to build. It costs one large build.
11. **The hot rock station is on the island**, at one hot spring, because it makes the postcard's fact something the child can use, and it gives light on a still night. The brief allows geothermal as an extra only if it improves play.
12. **The island has no Old Engine and no pollution**, and its lights dim but never go out. Nothing on it can fail.
13. **The island does not start from the child's mission**, only from the child's colour of light, so a replay never asks about replacing it.
14. **No morning, no figures and no optional challenge on the island.** The brief gives no challenge for this game.
15. **The postcard is ready-made in the child's own colour of light**, one of three pictures, and not a picture of the child's own city.
16. **The badge's picture is the brass balance with a jar and a house**, and its edge is the game's copper.
17. **The opening no longer speaks of the river** and of the game before it.
18. **Stage 1 is released without the three choices**, because "Continue Creating" needs the island. Until stage 2 a finished game opens on its city map.

## What was and was not checked for this plan

Read for it: the brief's record of game 6; the shared plan's sections 0 to 3, 5 and 8 to 10; the audit of Power City; the READMEs of `explorer/` for the records, the rewards and read-aloud; the City Streets plan; the game page's code, whole; the ledger; the code of the closing's ending and of its questions; the heads, words and discovery calls of all five mini-games; the sums of Battery Boss; the practice of Blackout Challenge; the counting step of Weather Watch; the city's README, its notes on `buildCity`, its layout, and the code of its turbine, beads, clouds and building recipe; the contact sheet of the whole game and the sample sheet of the city.

Not done: no picture was rendered and no page was opened. The island's two cameras, its map, its figures for power and the reward pictures' cameras are figures on paper, each with a test picture named above. The pending edits to the discovery module were not read line by line, so the builder of the game page follows that module's README as it stands when the edits are made. Whether the shared sheets show well inside a level's frame was tried only by reading: the briefing card is called from the opening's own page, and every other shared sheet is shown by the game page with the frame taken away. Whether `citizen()`, `bigWheel()` and `jar()` look right at the island's sizes is not known until T5 and T6. The careless path's 35 and the sample path's 85 are worked out from the code as read, not run. The words of question 2 in `QUIZ-WORDS.md` were not read again for this plan.
