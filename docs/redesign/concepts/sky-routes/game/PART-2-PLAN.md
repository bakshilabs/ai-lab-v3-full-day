# Sky Routes and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Sky Routes, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 3 runs from line 441 to line 589. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/sky-routes.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size, place and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. She reports what happened and what a rule does; the machine that can fall short is the autopilot, which knows only the rules it is given, and a craft whose radio or sensor is broken. The game is played with a mouse on a laptop screen, at 1280 by 720 and 1366 by 768, and no word says "swipe" or "tap". No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on Sky Routes that stay**, because the brief does not speak against them: the bus ride from City Streets and the choice of the fleet's colour; the town map as the child's home between levels, with the child's marks arriving on it; Pilot Licence and Landing Pads in either order; the five people on the map; trying again as often as the child likes with earlier tries listed; "Who decides?" in the closing; the first two of Florence's three questions as redesigned on 10 December; the one round map button in a level's corner; and the music.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `sky-routes/game/game.js` with `index.html`. "A level" is one of the seven pages in `sky-routes/levels/` that the game page opens in a frame. "The record" is `skyroutes.v1`. "The playground" is the new page `sky-routes/drone-playground/`. `m` is `mission('sky')`.

**The work is in three stages.** Stage 1 is the rewards and the ending, and it can be released by itself. Stage 2 is the creative play. Stage 3 is the changes inside the mini-games that the brief's record asks for. Section 12 says who builds what.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| 1. Drone Pilot Licence | `levels/1-pilot-licence/` | It is the record's mini-game in its steering, landing, warnings and replay with wind and birds. It becomes the whole of it with three named changes: a look at the route's hazards before take-off (stage 1), and a flight score with a restricted area (stage 3). Section 5.1. |
| 2. Landing Pad Planner | `levels/2-landing-pads/` | It is the record's mini-game in its placing and its test. It becomes the whole of it with two named changes: four people on the table whom the child can ask before placing (stage 1), and a market day that changes the demand on a replay (stage 3). Section 5.2. |
| 3. Airspace Rule Builder | `levels/3-sky-rules/`, shown as "Sky Rules" | It already is the record's mini-game. It stays, and gains its three discoveries. |
| 4. Emergency Priority | `levels/4-make-way/`, shown as "Make Way!" | It already is the record's mini-game. It stays, and gains its three discoveries. |
| 5. Fleet Control | `levels/5-thirty-in-the-sky/`, shown as "Thirty in the Sky" | It is the record's mini-game, with one named change: a "Pause" while a part of the day plays (stage 3). Section 5.3. |
| Final challenge | The same level, `levels/5-thirty-in-the-sky/` | Nothing new is built. The whole day of Thirty in the Sky is the final challenge, and the mission is complete when the child keeps a day (section 7.2). |
| Creative exploration, "Drone Playground" | Nothing | It is built new, in a new folder `sky-routes/drone-playground/`, from the shared town, the craft and the flying of Pilot Licence (section 8). |

Where the built game does not meet the record, said plainly:

- **The record has five mini-games and then a final challenge. The built game has five levels, and the fifth is both.** This plan builds no sixth. A separate final challenge would be a second day of thirty craft, which is what Thirty in the Sky already is (decision 1).
- **The record's Pilot Licence has a "flight score" and restricted zones.** The built level has a report without a score and no restricted area. Stage 3 adds both, as five wing marks and never a number (decision 2).
- **The record's Landing Pad Planner changes the destinations and the demand on a replay.** The built level repeats the same town. Stage 3 adds one market day, which is a change of demand; no new destination is built (decision 3).
- **The record's Airspace Rule Builder has weather rules, bird migration and sensor failures on a replay.** In the built game the wind, the closed pad and the broken sensor arrive in Thirty in the Sky, where the child gives them rules. They are not copied into Sky Rules (decision 4).
- **The record's Emergency Priority has later emergencies in bad weather or with a pad closed.** The built level has one emergency on a calm evening, and Thirty in the Sky has the emergency flight on the same day as the wind and the closed pad. No second emergency is built in Make Way! (decision 4).
- **The record's Fleet Control makes each run "slightly different" at random.** The built level changes which pad is closed in turn and is otherwise the same each time, so that a changed rule is seen to be the cause of a changed day. That stays (decision 5).
- **The record's third recap prompt is "When should a human intervene?"** The built third question is about the width of the emergency path. Stage 3 replaces it (section 7.5).
- **The names of three mini-games differ.** The child sees "Sky Rules", "Make Way!" and "Thirty in the Sky". They are kept (decision 6).

---

## 2. The catalogue entry and the data

The game's id is `sky` and its prefix is `skyroutes`, as `explorer/catalogue.js` already has them. The list of finished steps stays the list of level numbers in `skyroutes.game.v1`, and "finished" is still "the list holds 6", because the start page and the maps read it.

New file `sky-routes/game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'sky',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'drone-mission-commander', title: 'Drone Mission Commander',
    career: 'Drone engineers design and test flying machines to help them operate safely.',
    colour: '#1f6fb5', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'People watching over machines',
  briefing: 'Your delivery drones need to share the sky! They can fly on their own, but they still need rules and someone ready to help when things go wrong.',
  creative: { key: 'skyroutes.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: null, fromMission: false },   // added in stage 2
};
export const KEYS = ['skyroutes.v1', 'skyroutes.game.v1', 'skyroutes.newest.v1'];   // what a replay clears; the quiz answers are inside skyroutes.v1
export const NAMES = ['Welcome to Sky Routes', 'Pilot Licence', 'Landing Pads', 'Sky Rules', 'Make Way!', 'Thirty in the Sky', 'Your Rule Book'];
```

The badge's title, the career sentence and the briefing are the brief's, word for word. The badge's edge is a deep sky blue, `#1f6fb5`; it is not the fleet's orange, which stands too near to yellow. The concept label on the screen comes from `explorer/words-written.js` (`W-concept-sky`), which already holds the writer's "People watching over machines". The brief gives no optional challenge for the Drone Playground, so `challenge` is `null`.

The game has never had a fact card, a discovery glass or a ledger, so there is no old card to take out; the postcard, the badge and the ledger are all new.

---

## 3. The ledger: fifteen discoveries that add up to 100

New file `sky-routes/district/discoveries.js`, in the game's shared place, in the form the discovery module's README gives, with `game: 'sky-routes'` and `key: 'skyroutes.discovery.v1'`. `level` is the level's number in `NAMES` (1 to 5). No event has a `clue` or a `card`. Each `why` is the writer's sentence with the id `D-` followed by the event's id.

The child never sees a figure or the word "points". Levels 0 to 5 each load `discovery/discovery.css` and call `glass(DISCOVERIES, { slip: 'top' })` once when the page is built, so that the slip stands clear of the game page's round corner button (test picture T2). The opening has no discoveries. The closing level and the playground never call `glass()`. The game page shows the glass in the band of the town map.

For every event the call `found(DISCOVERIES, id, { at })` is made at the moment named, the first time its condition is true. A level played again in the same attempt can still earn what it has not yet earned and never earns anything twice.

**Pilot Licence** (`levels/1-pilot-licence/level.js`), level 1.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `pilot.route` | 5, notice | In the step `brief`, before "Take off", the child has pressed "Look at the route" (section 5.1) and opens the second of its yellow rings. | The ring's sign with its one sentence; `at` is that ring. |
| `pilot.safer` | 5, test | During a flight, while Florence's warning about another craft is on show, the child holds the left mouse button for one second without a break (the drone flies slowly), or changes the drone's height by 4 units or more. It is awarded when that craft has passed (it is more than 14 units away again). | The other craft passing at a distance; `at` is the warning sign at the edge of the picture. |
| `pilot.adjust` | 10, improve | A flight's report is shown and one of these is true: the flight is the flight back among the five pilots and it had no close call; or the flight before it in this visit had at least one counted thing (a close call, a place flown low over, a bumpy landing) and this flight has fewer. | The report card; `at` is the card. |

**Landing Pads** (`levels/2-landing-pads/level.js`), level 2.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `pads.people` | 5, notice | In the step `place`, before any pad has been sent in this try, the child clicks the speech button of a second of the four people on the table (section 5.2). | That person's speech sign; `at` is the person's button. |
| `pads.compare` | 5, test | In `place`, the child picks up a pad that stands on a site and sets it on a different site, so that Florence has said the walk for both places. | Florence's sentence about the walk; `at` is the pad. |
| `pads.needs` | 10, improve | The child presses "Keep these pads" while the try on show has a tick for "Quiet" and a tick for "Safe sky", and one of these is true: `pads.people` has been earned; or an earlier try of this visit had a cross in "Quiet" or "Safe sky". | The three result rows; `at` is the "Quiet" row. |

**Sky Rules** (`levels/3-sky-rules/level.js`), level 3.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `rules.look` | 5, notice | The child clicks a pin, during a test or on the result screen, and its sign shows what happened there. | The pin's sign; `at` is the pin. |
| `rules.test` | 5, test | The child sends the first wave of a test whose rules are stronger or weaker than what the autopilot has flown before in this visit: either "Send one sky taxi with no rules" was pressed earlier and at least one square is now painted, or this test's rules differ from the last test's. | The first three flights taking off; `at` is the "Send" button. |
| `rules.revise` | 10, improve | A result is shown after "Change my rules and test again", and at least one of its three rows has a better mark than in the result the child came from (a cross became a dash or a tick, or a dash became a tick). | The row that got better; `at` is that row. |

**Make Way!** (`levels/4-make-way/level.js`), level 4.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `way.check` | 5, notice | In the step `path`, before the first "Send the emergency drone" of this visit, the child has set the band to a second width, so that Florence has said what two widths do. | The band at its new width and Florence's sentence; `at` is the yellow handle. |
| `way.compare` | 5, test | A result is shown after "Try a different path", for a run whose width differs from the run before. | The two result rows; `at` is the row "The medicine". |
| `way.byhand` | 10, improve | After Florence's warning about Taxi 7, the child clicks Taxi 7 before the emergency drone has had to stop for it. | Taxi 7 coming down; `at` is Taxi 7's place on the page. |

**Thirty in the Sky** (`levels/5-thirty-in-the-sky/level.js`), level 5.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `fleet.status` | 5, notice | The child clicks a pin when a part of the day has ended and its sign shows what happened there. From stage 3 it is also awarded for the first click on a craft while the day is paused. | The sign; `at` is the pin or the craft. |
| `fleet.rule` | 5, test | The child sets off a part of the day (the next part, or a part again) after changing at least one rule card since the last part flew. | The part beginning; `at` is the button that set it off. |
| `fleet.calm` | 10, improve | A part of the day ends with nothing gone wrong, and every card for a surprise that this part brings holds a rule that the child chose (none says "No rule yet"). The morning brings the market day; the afternoon the wind and the closed pad; the evening the broken sensor. | Florence's sentence for a calm part; `at` is the Sky Tower's clock on the page. |

**The sums, to be proved by the check script of section 11.** A child who plays each level's own sample path with attention earns 10, 20, 20, 20 and 20, which is 90 (the sample flight of Pilot Licence has close calls on the way back, so it does not earn `pilot.adjust`). A child who never presses a "try again" button can still earn 20, 20, 10, 15 and 20, which is 85: in Sky Rules `rules.revise` needs a second test, and in Make Way! `way.compare` needs a second run. A child who clicks through earns at most `pilot.safer` and `pilot.adjust` by chance, which is 15, and finishes the mission with the postcard and the badge. Nothing in the game waits for a discovery.

---

## 4. The briefing and the opening of the game

The order when a new attempt begins is: the offer of Game 0, the title with "Start", the bus ride from City Streets, the briefing card over the Depot roof, the choice of colour, the race, and then the town map.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. **The title is new.** Sky Routes has no title today. For an attempt in which nothing has been played, the game page shows its own map scene at 9:00 with no signs, no people's speech, no marks and no small buttons, calls `await offerStartHere({ name: 'Sky Routes', then: location.href })`, and then calls `titleBeat({ name: 'Sky Routes', onStart })` from `world/title.js`. The band is out of sight while the title shows. Test picture T1.
3. **The bus ride** plays after "Start" in the first attempt only (`m.attempt() === 1`). In a later attempt the game page opens the opening with `journey=off`, as it can today.
4. **The briefing card** is shown by the opening level itself, because the ride ends inside that level's own scene. In `levels/0-opening/level.js`, when the bus has stopped and the level has taken the scene over (or at once with `journey=off`), and before the step `arrive` writes anything in the band, the level calls `await briefing({ id: 'sky', text: REWARDS.briefing })`. The card stands over the Depot roof with the fleet waiting on it. The level's lures do not run while `<body>` carries `data-brief`. Test picture T3.
5. The first of the two sentences of `WORDS.arrive` is replaced by `S-arrive`, because the briefing has just said what the town needs. The second sentence stays as it is.
6. `m.briefed()` keeps the card from showing again in the same attempt. The opening played again from the map does not show it.

---

## 5. The changes inside three mini-games

### 5.1 Pilot Licence: the look at the route, and later the flight score

One builder changes `levels/1-pilot-licence/level.js`, `index.html` and `play.mjs`. Nothing else in the level changes: the steering, the camera, the landing, the warnings and the counting stay exactly as they are.

**Stage 1: "Look at the route".** In the step `brief`, a second, still yellow button `F-look` stands to the left of "Take off". "Take off" keeps the travelling outline and works at once, so the look is never a gate.

- A press glides the camera in 2 seconds to the level's high view (`toHigh(2)`). A pale dashed line, 0.4 units wide and 14 units above the ground, runs straight from the launch point to the Hill Top green, where the yellow beam stands.
- Three round yellow rings stand on the picture, each at least 56 pixels across, made as the closing level's rings are made: one over the Glass Towers and the Sky Tower (at the middle between them), one over Tower Square, and one over the hospital's roof pad. A click on a ring opens a sign beside it with one sentence, `F-haz-towers`, `F-haz-people` or `F-haz-hospital`, and the ring then stands still with a small tick. The first ring not yet opened has the travelling outline.
- Florence says `F-look-say`. The tray holds "Take off" alone. A press glides the camera back to the view of `brief` in 1 second, and the flight begins as now.
- The same button stands on the `brief` of "Fly again, with wind and birds".
- Test picture T4 must show the three rings clear of each other, of the beam and of the band, with one sign open.

**Stage 3: the restricted area and the flight score.**

- **The restricted area** is the aeroplanes' way in, the two cells of `AREAS.planes`. On the ground at the west and east ends of those cells stand six marker boards in orange and white stripes, each 1.2 wide and 1.6 high, built from kit blocks. The drone is "in the way in" when it is over one of the two cells and lower than 30 units. This is counted once in a flight; `alert()` plays, a small aeroplane sign shows at the top of the picture for 3 seconds, and Florence says `F-warn-planes`. The look at the route gains a fourth ring over the meadow with the sentence `F-haz-planes`.
- **The flight score is five wing marks, never a number.** They stand in a new first row of the card "Your flight report", under the row's name `F-wings-name`. A wing that is kept is drawn filled in the fleet's colour with a dark edge; a wing that is not is drawn as a pale outline only, so the two differ by more than colour. A flight keeps all five and gives up one for each of these that is true: there was a close call; there were three or more close calls; the drone flew low over people at any place; the drone entered the aeroplanes' way in; the landing was bumpy. The card gains one more row for the way in, with a small aeroplane picture and the sentence `F-row-planes-none` or `F-row-planes-in`. The three rows that exist keep their sentences.
- The licence card at the end shows the wings of the flight on show beside the line of words. The record's `licence` gains `wings`, a whole number from 0 to 5, and `planes`, true or false. `pilot.adjust` then also counts an entry into the way in as a counted thing.
- Nothing is said about a good or a poor score. Florence's sentences on the report stay as they are.
- Test picture T12 must show the report card with five rows at 1280 by 720, whole and above the band, with two wings given up.

### 5.2 Landing Pads: the four people, and later the market day

One builder changes `levels/2-landing-pads/level.js`, `model.js`, `index.html` and `play.mjs`.

**Stage 1: four people the child can ask.** The table gains four story people from `district/craft.js`, each at 3 times their size like the neighbours, standing beside the place they care about: the teacher beside the school (site 2), the pilot at the edge of the meadow (site 4), the ranger on the shore by the jetty (site 5) and the baker in Old Town lane (site 8). Each stands 8 units from the middle of its site's ring, on the side towards the camera, turned to the camera.

- Over each head stands one round yellow button, 40 pixels across, with a small speech-bubble picture. It is raised and still and never has the travelling outline. A click opens that person's speech sign for 5 seconds. The teacher, the ranger and the pilot say the sentences they say on the town map (`W.people.teacher`, `W.people.ranger` and `W.people.pilot` of the game page, copied word for word); the baker says `L-baker`.
- The buttons are there during `place` only. They go when the first pad is sent and come back with "Move the pads and try again".
- Florence's opening words gain one sentence at the end, `L-ask-say`.
- Test picture T5 must show the four people and their buttons clear of the eight rings, the four neighbour groups and their signs, and the tray of pads. A person may be moved by up to 4 units to be clear; a larger move is reported.

**Stage 3: market day.** On the last screen, `built`, a quiet button `L-market` stands to the left of the last button, as "Fly again, with wind and birds" does in Pilot Licence.

- A press goes back to `place` with the pads where they are and nothing sent. A pile of twelve parcel boxes stands on the Depot's roof under a sign with the words `L-market-sign`, and the Depot's own sign changes to `L-depot-market`.
- On market day, collecting at the Depot takes 10 minutes longer for everyone: the Depot's row of the walking table becomes 22, 22, 18 and 13 minutes. Nothing else in the model changes. `model.js` takes the table as an argument with a flag `market`.
- Florence says `L-market-say` when the step opens. When a result has ticks for "Quiet" and "Safe sky" and a dash for "Short walk", she says `L-market-best` in place of the sentence that offers another try first.
- With three pads and four neighbourhoods no choice gives three ticks on market day. Sites 1, 3 and 7 give walks of 1, 2, 6 and 2 minutes, which is a dash and two ticks, and that is the best there is. The builder proves this with `model.js` for all 56 choices and prints the table in the notes.
- Tries made on market day stand in "Pads you have tried" with a small parcel picture before their name. Market day stays on for the rest of the visit. "Keep these pads" writes `pads` as now, and `padsMarket: true` beside it. No later level reads `padsMarket`.
- Test picture T13 must show the Depot with its pile and sign, and the result rows with `L-market-best`.

### 5.3 Thirty in the Sky: "Pause" (stage 3)

One builder changes `levels/5-thirty-in-the-sky/level.js`, `index.html` and `play.mjs`.

- While a part of the day plays, the tray holds one still yellow button, `T-pause`. A press stops the part's clock and every craft where it is; the craft hover and their rotors turn. Florence says `T-pause-say`, and the button becomes `T-carry-on`, with the travelling outline.
- While the day is paused, a click on any craft opens a sign over it with its name as the level already names it (for example "Drone 17") and one of three states from the model: `T-craft-flying`, `T-craft-waiting` or `T-craft-landed`. A click on a pin opens its sign as it does between the parts. Every craft's click area is at least 44 pixels across.
- The rules board cannot be opened while paused; a change of rule still waits for the next part, as now.
- A paused part does not count as a wait in the level's four counts.
- Test picture T14 must show a paused afternoon with one craft's sign open and the wind's streaks standing still.

---

## 6. What a level's page gains, and what is taken away

Each of levels 0 to 5 loads `discovery/discovery.css`, calls `glass()` once, and calls `found()` at the moments of section 3.

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call.

- Pilot Licence: the card "Your flight report", and the licence card at the end.
- Landing Pads, Sky Rules and Make Way!: the block of result rows, as one sheet in each.
- Thirty in the Sky: the day board.
- The closing: the rule book page, unless it is drawn by the shared `board()`, which brings its own button; the builder looks and says which in the notes.
- The playground's invitation gets its button from the shared `invite()`.

Nothing else gets one: the signs on pins and rings, the people's speech signs, the rule cards (their words are on buttons), the counts and the signs on the town map are labels or short signs.

Test picture T6 must show the report card of Pilot Licence and the result rows of Sky Rules with their speaker buttons and every word whole. If a button covers a first word, that sheet's first line moves right by 44 pixels.

**Taken away.**

- In the closing level: the band "People who do this work" with its three jobs. The one career sentence beside the badge replaces it.
- On the game page: the question `W.resetAsk` with its two buttons and `newGame()`, which the shared `askReplay()` replaces; and the sentence `W.say.H`, which `M-after-thirty` replaces.
- The sign "Your Rule Book" as a job to be opened: it is out of sight until the ending has been seen (section 9.2).
- The game never had a fact card, so none is removed.

---

## 7. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today the child comes back to the map after Thirty in the Sky, clicks the sign "Your Rule Book", and that one level runs the night town, "Who decides?", the debrief, the questions, the jobs and the drone to Robot Farm.

### 7.1 The closing level is cut into two pieces

`levels/6-closing/index.html` takes one new address setting, `seg`. Without `seg` it plays as it does today, but without the jobs band.

| `seg` | What it plays | How it ends |
|---|---|---|
| `debrief` | The town at night with its yellow rings, "Who decides?", the Mission Debrief as the rule book page, and Florence's three questions, exactly as now and in that order. After the last answer or "Skip the questions", the band shows the existing thanks (`MD.W.thanks`, only if all three were answered) and one yellow button, `E-after-questions`. | The page sends `{ skyRoutes: 'debriefed', part: '6-closing' }` when the button "Florence's three questions" is pressed, and `{ skyRoutes: 'asked', part: '6-closing' }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question, as `at` already can. |
| `farewell` | The glide to the Hill Top green, the family and the grandmother, the drone with its box of seeds, Florence's existing sentence about Robot Farm, the click on the drone, its flight, the lights of Robot Farm, and the existing last sentence. The thanks is no longer said here. The tray holds only the last button. | The page sends `{ skyRoutes: 'end', part: '6-closing' }` when the drone has gone and `{ skyRoutes: 'next', part: '6-closing' }` on the last button, as now. |

Test picture T7 must show the end of the questions with `E-after-questions`, and the farewell with no jobs band and Florence's words whole.

### 7.2 The moment the final challenge ends

The final challenge ends when the child presses "Keep this day" in Thirty in the Sky and the level sends `{ skyRoutes: 'end', part: '5-thirty-in-the-sky' }`. On that message the game page marks level 5 as played, as now, and, if `m.isComplete()` is false, calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp, and nothing found later in the attempt changes it. A child who plays Thirty in the Sky again later in the same attempt does not complete twice.

A record from before this work is brought forward when the game opens: if the list of finished steps holds 5 and `m.isComplete()` and `m.everComplete()` are both false, the game page calls `m.complete(DISCOVERIES)` at once, and the ending then waits as for any other child. Such a child, even one who had finished the old closing, meets the debrief once more and then the postcard and the badge.

### 7.3 The game page runs the ending

When the child presses "Back to the town map" after Thirty in the Sky, the map shows the thirty craft and the night arriving, as now. When the arrival has finished, Florence says `M-after-thirty` and the tray holds one yellow button, `M-go-on`, with the travelling outline. No sign can be pressed. On the press the game page calls:

```js
closing({ id: 'sky', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` (stage 2; left out in stage 1, and the ending passes over it) opens `../drone-playground/index.html` in the frame and is over when that page sends `{ skyRoutes: 'left', part: 'drone-playground' }`.
- `debrief()` opens `../levels/6-closing/index.html?seg=debrief` in the frame and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `?seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the night map with no sign pressable, and calls `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`.
- `farewell()` opens `../levels/6-closing/index.html?seg=farewell` and is over at `next`. The game page then marks level 6 as played, shows the map, and shows the three choices over it (section 9.3).

Every step takes the frame away before a shared sheet is shown, so no shared sheet has to stand over a frame. The round corner button stays over the playground and leaves it for the map; it is hidden during the debrief, the questions, the reveal and the farewell, as the glass is.

A child who left before the reveal meets the rest of the ending the next time the game is opened, because the game page asks `endingWaits('sky')` before anything else (section 9.4). It then shows the night map and calls `closing()` at once, without `M-after-thirty`.

### 7.4 What the three parts hold

- **The debrief** is the rule book page as it is: what happened on the first and last day, the child's own rules, and the question to talk about together.
- **The questions** are three, never block, and keep "Give me a hint" and "Skip the questions".
- **The farewell** is the drone sent on to Robot Farm, with the family on the hill.

### 7.5 The third question is replaced (stage 3)

The brief's third recap prompt is "When should a human intervene?". The first two built questions already carry the first two prompts through the child's own evidence, and they stay word for word. The third is replaced in `levels/6-closing/mission-debrief.js` and `quiz-check.mjs`.

- **The evidence** is two cards side by side, drawn with the existing `urgentPic()`, `cab()`, `clockFig()` and `waitPic()`. Both show the flight from the hospital to Old Town along the wide path, with the craft that heard the rule moved aside, and Taxi 7 flying on towards the line under a small sign with a crossed-out radio picture and the words `Q3-radio`. The left card, `Q3-left`, shows Taxi 7 still on the line, the emergency drone stopped before it, and the minutes of the wide path with nobody sent down by hand. The right card, `Q3-right`, shows Taxi 7 down near the ground with a small hand picture beside it, the emergency drone flying on, and the minutes of the wide path with Taxi 7 sent down by hand. The two numbers of minutes are the ones that `levels/4-make-way/check.mjs` prints for the wide path, and the builder writes them in the notes. If the child kept a narrow path, a wide path or the whole sky, the card that matches `way.byHand` carries the existing mark "Your path", reworded as `Q3-yours`.
- **The movement** when Florence shows the answer: on the left card the taxi flies on and the drone waits; on the right card the taxi sinks.
- **The question** is `Q3-ask`. Its three answers are `Q3-a` (a person stepped in when the rule could not reach a craft), `Q3-b` (a person should send every craft down by hand) and `Q3-c` (nobody needed to, because the rule did everything). The first is the one the evidence supports. The second is what a child with no path did, and the third is what the rule seemed to promise, so each is a real choice.
- **Florence's reply** is `Q3-yes-hand` when the child sent Taxi 7 down, `Q3-yes-waited` when the child's emergency drone waited for it, and `Q3-yes-plain` when the child kept no path or did not play Make Way!. The clue is `Q3-clue` and the two hints are `Q3-hint-b` and `Q3-hint-c`.
- The old third question's words and its helper `wayRight()` are taken out. `WAY_GAME` stays, because the rule book page reads it.
- Test picture T15 must show the new question at both sizes with both cards whole, and its reply for each of the three records.

---

## 8. The creative play: the Drone Playground (stage 2)

### 8.1 What it is

The whole town of Sky Routes, alive, with the child's own drone and nothing asked. The child dresses the drone, puts landing pads where they like, loads a gift parcel if they wish, and flies wherever they please for as long as they please, with the same steering as in Pilot Licence. A neighbour waits at every pad; a gift that is delivered stays beside that pad for good, so the town slowly fills with kites, cakes and lanterns that the child brought. Five big hoops hang in the sky to fly through. The child can turn the morning into sunset or night and fly over the lit town. Nothing is counted, marked, timed or judged: there are no close calls, no report, no warnings and no score, and Florence gives no result.

It is cheap because the town, its people, the drone, the pads, the light at every hour and the flying all exist. It is a new page that imports `../district/` and the level kit and changes neither. The flying is copied, not imported, because `levels/1-pilot-licence/level.js` is one file that exports nothing; that level is not changed.

### 8.2 The place and the three views

- **The town.** `buildDistrict(g, { hour: 10, minute: 0, people: true, traffic: true, stops: true, pads: [], colour })` with `districtLook({ time: 10, view: 'street' })`. The playground builds its own pads with `pad()` so that they can be moved. No other pilot, no emergency drone and no aeroplane landing is started; the town's own slow aeroplane, herons, walkers and traffic go on as the town runs them.
- **The ground view** is used whenever the drone stands on a pad or on the Depot's launch point: the eye is 9 units from the drone, 4 units above it, on the side from which the middle of the town lies behind the drone, looking at a point 1 unit above the drone, with a field of view of 50. At the Depot this is close to the view of `brief` in Pilot Licence. Test picture T8.
- **The flying view** is the camera of Pilot Licence: 7 units behind the drone and 3 above it, looking 10 units ahead, field of view 60, with the same soft delay and the same care not to pass through a tower.
- **The pads view** is the high view of Pilot Licence's report: eye (−10, 110, 80), looking at (−10, 0, −20), field of view 40. Test picture T9.

### 8.3 The flying

New file `drone-playground/flight.js` holds a copy of these functions of `levels/1-pilot-licence/level.js`, with their numbers unchanged: `flyStep`, `towersPush`, `followView`, `eyeFor`, `clearTo`, `nearTower`, `roofAt`, `towerBox`, `inTower`, `inTowerM`, `holdToLand`, `downStep` and the part of `touch` that sets the drone down. Everything that counts, warns, records a path or adds another craft is left out. The numbers are those of `levels/1-pilot-licence/BRIEF.md`, "How the drone is flown" and "The landing".

Four things differ from the mission, and only these.

1. **There is no place to fly to and no end.** No beam, no arrow at the edge, no report.
2. **Hovering.** When the pointer has been outside the picture for half a second, the drone slows to a stop in 0.6 seconds and hovers where it is, so that the child can reach the band. When the pointer comes back into the picture, it flies on.
3. **Landing is the child's choice.** When the drone is within 6 units of a pad or of the launch point, measured across the ground, that pad's ring glows. If the child is then holding the left mouse button (the drone is flying slowly), the drone moves over the pad as in the mission and the band shows the big yellow button "Come down", to press and hold, with the mission's speed bar. If the child is not flying slowly, the drone flies on past. A gentle and a bumpy landing look and sound as in the mission; nothing is said about either.
4. **Near a tower** the drone is pushed gently round it, as in the mission, with no wobble sound and no ring left in the air. More than 12 units outside the plot it turns back by itself, and Florence says the mission's own sentence, "Let us stay over the town."

For the first 6 seconds of the first flight of a visit the four pale arrows of the mission show, with their existing words.

### 8.4 What the child can change

Florence's band keeps its height. While the drone stands on the ground, the left of the tray holds four small still yellow buttons that choose which tools show, `P-tab-drone`, `P-tab-pads`, `P-tab-parcel` and `P-tab-sky`; the one that is open is pressed in, with a dark edge and no shadow. The tools of the open tab stand to their right in at most two rows. At the right of the tray stand the big yellow button "Take off" (the mission's word) and, to its right, the shared leave button. While the drone flies, the tabs and tools are out of sight and the tray holds only "Come down", when it applies, and the leave button. Test picture T8.

**My drone.** Four rows of round buttons, each row with a tick on the chosen one.

- The colour: the four fleet colours, orange, teal, pink and purple, with their existing names. The drone is built again with `drone(g, { colour })`.
- The tail: none, a ribbon, a pennant, or bows. Each is built from kit blocks as a child of the drone's group, behind it: the ribbon is eight small blocks 0.18 square in a line 2.4 long, in the drone's colour and white by turns, that trail and sway; the pennant is a white pole 0.9 high with a triangle 0.8 long in the drone's colour; the bows are a dark line 2 long with four small bows in red, white, teal and pink.
- The top: none, a star on a short aerial, a small crown, a propeller cap, or a lamp. Each is about 0.5 units across and stands on the middle of the drone's body; the star and the lamp glow. None is yellow enough to read as a button: the star and the crown are pale gold, `#e8c46a`, with a dark edge.
- The trail in flight: none, sparks, bubbles, or beads in four colours. A trail is small pieces left behind every 0.6 units of flight that fade in 2 seconds; it shows only while the drone flies.

**Landing pads.** The tab glides the camera to the pads view. Twelve places can hold a pad: the eight sites of `SITES`, and four more for play, Kite Park (−12, 18), Tower Square (3, −21), the fields (−12, −48) and the south green (−18, 42), each at the height that `groundAt` gives. The builder proves in test picture T9 that each of the four is clear of trees and buildings by 3 units, moves one by up to 3 units if it is not, and reports a larger move. The child has eight pads. A count with the existing words "n left" stands beside one pad tool, `P-tool-pad`.

- With the pad tool selected, every free place glows as a yellow ring 7 units across; a click puts a pad there, with the kit's note and a ring of dust. With no tool selected, a click on a pad lifts it out, and dragging it to another free place moves it. The Depot's launch point is the drone's home and cannot be moved.
- The pad's rim is the drone's colour.
- **A neighbour waits at every pad**, 2.5 units from its middle on the side towards the middle of the town. At site 1 it is the grandmother, at site 2 the teacher, at site 4 the pilot, at site 5 the ranger, at site 7 the baker and at Tower Square a crew member; these are the town's own people, moved there with `set()`, and they go back to their own places when the pad is taken away. At the other six places it is a child made with `child()`, with the three looks of `FAMILY` in `levels/6-closing/level.js` used in turn. A neighbour looks up while the drone is within 30 units and waves with both arms when it lands.
- If the drone stands on a pad that is lifted out, it is set down on the Depot's launch point.

**Parcels.** Six gift tools, each a small picture with its name: `P-gift-kite`, `P-gift-cake`, `P-gift-ball`, `P-gift-flowers`, `P-gift-lantern` and `P-gift-flag`, and one tool `P-gift-none`. A click clips the parcel box under the drone with a ribbon in that gift's colour (red, pink, white, green, pale gold, and the drone's colour); at the Depot the crew member gives the mission's thumbs up.

- When the drone lands with a parcel on any pad other than the launch point, the neighbour takes the box, it opens with a small pop, and the gift appears 2 units from the pad on the side away from the neighbour: a kite on a string 5 units long that sways above the place; a small table with a cake of three tiers; a ball that the neighbour kicks every 6 seconds and that bounces when the pointer rests on it; a tub of flowers; a lantern on a post 2 units high that glows, more strongly at sunset and at night; or a pennant on a pole 3 units high in the drone's colour. Each is built from kit blocks, about 1 to 1.5 units across at the ground, and is tagged for the game's "alive" responses.
- A place holds one gift. A new gift at the same place takes the old one's place. A gift stays when its pad is moved away, and goes only with "Undo" or "Start again".
- Nobody is the right or the wrong person for a gift, and nothing is said about where it went.

**The sky.** Three round buttons with small pictures and their names, `P-sky-morning`, `P-sky-sunset` and `P-sky-night`, with a tick on the chosen one. They set the town to 10:00, 17:30 or 20:00 with `districtLook`, `applyLook`, `setNight` and `setClock`, blended over 1.2 seconds in the way `setTime()` of the game page does it. At sunset and at night the drone carries the fleet's light and the pads' lights run. Test picture T10.

**The five hoops** are always there and cannot be moved. Each is a ring 4.5 units in inner radius and 0.5 thick, in teal, pink, purple, white and orange in this order, at: over Heron Lake (33, 14, −33), facing east and west; over Tower Square (3, 26, −21), facing east and west; over Kite Park (−12, 16, 18), facing north and south; beside Lookout Hill (−48, 20, −30), facing east and west; and over the south road (−30, 14, 36), facing north and south. The builder proves in test picture T10 that each is clear of every building and tree by 3 units, raises one by up to 4 units if it is not, and reports anything more. When the drone passes through a hoop (within 3.5 units of its middle as it crosses the hoop's plane), the hoop turns once in 0.8 seconds, twelve sparks of its colour fly out, and the kit's `chime()` plays. Nothing counts the hoops.

**What else responds.** People on the ground within 20 units of a low drone (lower than 8 units above the ground) look up and wave; nobody covers their ears here. The herons fly up once (`herons.flyUp()`) when the drone first comes within 15 units of the lake's middle lower than 10 units, and settle again.

### 8.5 Florence, the frame and the buttons

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: null, onStart })`, shown the first time in each visit over the ground view at the Depot.
- Florence says `P-say-open` when the playground opens, `P-say-fly` at the first take-off of a visit, `P-say-near` the first time a pad's ring glows in a visit, `P-say-pads` while the pads tab is open, and `P-say-gift` at the first delivery of a visit. She says nothing else, except "Let us stay over the town."
- `creativeFrame({ key: 'skyroutes.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every change of section 8.4 and after every delivery. "Undo" and "Start again" stand side by side in the top right corner of the picture, 12 pixels from its edges, and are out of sight while the drone flies. `onLeave` sends `{ skyRoutes: 'left', part: 'drone-playground' }` to the game page.
- The playground has no glass and never calls `found()`.
- The music is the map's piece at the map's loudness. The drone's hum, the wind at height and the town's air are the district's own sounds.

### 8.6 What is kept

The whole creative world is plain data under `skyroutes.creative.v1`:

```js
{ v: 1, drone: { colour: 'orange' | 'teal' | 'pink' | 'purple', tail: 0 to 3, top: 0 to 4, trail: 0 to 3 },
  sky: 'morning' | 'sunset' | 'night',
  pads: [place numbers, 1 to 12, at most eight],
  gifts: [{ place: 1 to 12, kind: 'kite' | 'cake' | 'ball' | 'flowers' | 'lantern' | 'flag' }] }
```

`write(data)` builds the whole world from such data at once, and `read()` gives it back. Where the drone is and what it carries are not kept: every visit, and every "Undo", begins with the drone on the Depot's launch point with no parcel.

The first world, and the world after "Start again", takes the fleet's colour and the three pads from the mission's record as it stands at that moment (the newest choice, as the town map reads it), with no tail, top or trail, the morning, and no gifts; with no record it is orange with pads on places 1, 3 and 6. The playground never writes to the mission's record, the ledger or the rewards. A replay of the mission never changes the playground's world and never asks about it, so `fromMission` is false and `askReplaceWorld()` is not used (decision 9).

### 8.7 Opening it

"Continue Creating" on the three choices, the Passport's `?open=create`, the `creative` step of the ending, and a new sign on the town map all open `../drone-playground/index.html` in the game page's frame. It is the game's level number 7 in name only: it is not in `LEVELS`, and it never changes the list of finished steps.

The new sign stands on the town map once `m.everComplete()` is true: a yellow plate like the others with a picture of a drone under a small star and the brief's own name, "Drone Playground", over Kite Park at (−12, 20, 18). It never has the travelling outline. Test picture T11 must show it clear of every other sign, the people and the small buttons at both sizes.

---

## 9. The game page

### 9.1 The map's small buttons

The row at the top right is, in this order: "My discoveries" (the module's own word, shown only while `hasDiscoveries({ id: 'sky', D })` is true), "Start a new game" (shown once anything has been played) and the music button. "My discoveries" calls `myDiscoveries({ id: 'sky', rewards: REWARDS, D, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'sky', D, keys: KEYS, onReplay })`. The signs and the label "Your first flight" keep clear of the wider row, as `unclutter()` and `guardLabel()` already ensure for the present row; test picture T1b.

### 9.2 The signs

- The signs of levels 1 to 5 stay as they are.
- The sign "Your Rule Book" is out of sight, and takes no part in the nudging of signs, until level 6 is in the list of finished steps, which now happens at the end of the farewell. From then on it is a white ticked sign like the others. A click opens `../levels/6-closing/index.html?seg=debrief`, and at `asked` the game page goes back to the map. This changes no stage of the ending and earns nothing.
- After a replay is confirmed, the game page opens the opening with `journey=off`; the opening shows the briefing card.

### 9.3 The three choices

`finishedChoices({ id: 'sky', D, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })` is shown over the map. `onCreate` opens the playground; when the child leaves it, the map shows. `onReplay` does what section 9.2 says. `onMap` leaves the plain map, at night, with every sign that can be pressed. In stage 1, before the playground exists, the button that `finishedChoices()` gives back as `create` is hidden.

### 9.4 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()`, it opens the playground (from stage 2); when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the map and calls `askReplay()`.
2. Otherwise, if `endingWaits('sky')`, it shows the night map and calls `closing()` as in section 7.3, which goes on from the stage that was reached. Before this it brings an old record forward (section 7.2).
3. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the map and the three choices. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list of finished steps is empty and `m.briefed()` is false.
4. Otherwise, with an empty list of finished steps it shows the offer of Game 0 and the title (section 4), and with anything played it shows the map as now.

`?step=`, `?map=`, `speed`, `fx`, `plain`, `fps` and `journey=off` stay for checking. `?step=` and `?map=` also clear `skyroutes.attempt.v1` and the ledger, so that a check always starts from a known state; they never clear the rewards.

### 9.5 The messages it hears

Beside the present `end`, `next` and `duck`: `debriefed` and `asked` (from `seg=debrief`) and `left` (from the playground).

---

## 10. The reward pictures

New folder `sky-routes/game/rewards/` with `shoot.html`, which builds each scene from the shared district and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T16). The fleet is orange in every picture.

- **`postcard.jpg`: "thirty lights over the hill".** The town at 19:00 with `districtLook({ time: 19, view: 'street' })`, pads on sites 1, 3 and 6, and thirty craft with `high: true` flying their lights and trails across the dusk sky, as in the district's own picture `hilltop-19`. The camera is the last view of Thirty in the Sky: eye (−66, 12.5, −36), looking at (12, 14, −18), field of view 50. In the right third, 6 to 8 units from the camera on the Hill Top green, stand the family of three and the grandmother with her new glasses, turned three-quarters towards the camera so that all four faces are seen: the child with the yellow backpack points up at the sky with one arm, the two grown-ups look up, and the grandmother waves. A warm lamp light (`#ffd9a8`, as in the closing's farewell) from beside the camera lights their faces. At the left of the middle, a drone of the fleet comes down on the Hill Top pad with its parcel, 2 units above the pad, the pad's ring lit. The lit Sky Tower stands in the upper left third with its clock whole and showing 19:00. The tree and the flagpole of the Hill Top green are taken out of this picture if they stand between the camera and a face. If a face is hidden or the clock is cut, the eye may move by up to 3 units; if that is not enough, the builder reports.
- **`cover-s.jpg`: the town on its first morning.** The district's own view `street-9` (`district/shoot.mjs`): the road to the Sky Tower at 9:00, with the Glass Towers, the clock and three drones in the sky.
- **`fact.jpg`: a drone carrying medicine across wild country.** No town is in the picture. The scene is the land of `district/land.js` alone, at midday, at the stretch of `RIVER` that lies farthest from both bridges. The emergency drone (`emergencyDrone()`, white with its red cross box) fills the left half of the picture, 9 units from the camera and a little above it, flying to the right over the water. On the far bank, small in the right third, stand one farm of the land, a landing pad with a white rim on the grass beside it, and the nurse and one child waving. Behind them are the rings of hills. No road and no bridge is in the picture. There are no words in it.
- **`badge.png`: the fleet's drone over its pad.** One orange drone with its parcel, seen from the front and a little above and to its left, hovering 1.5 units above one landing pad with an orange rim, alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty.
- **`invite.jpg`: the playground at sunset** (stage 2, taken by the playground's builder from `drone-playground/index.html?shot=invite`). The flying view at 17:30 over Heron Lake, looking west: a teal drone with the ribbon tail, the star on top and the bead trail, carrying a parcel with a red ribbon, in the lower left third; the teal hoop over the lake ahead of it at the right of the middle, with the Sky Tower seen through it; and on the Lakeside green below, a pad with a teal rim, a child waving with both arms, and a kite flying beside the pad.

---

## 11. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. Port numbers for new scripts are 9570 to 9579; a builder first checks that no other folder's notes name the port it picks.

**Test pictures that prove an arrangement before the rest is built.**

| | Stage | What it must show |
|---|---|---|
| T1 | 1 | The title over the 9:00 map: the name, "Start", and no band, sign, mark or small button. T1b: the map with three levels played and the row "My discoveries", "Start a new game" and the music button, with no sign or label under the row. |
| T2 | 1 | A discovery's slip in Pilot Licence during a flight, inside the game page, clear of the round corner button, the "Climb" arrow and the height sign; and the glass in the band of Sky Rules, whose band is the fullest. |
| T3 | 1 | The briefing card over the Depot roof in the opening, with no band. |
| T4 | 1 | "Look at the route", as section 5.1 says. |
| T5 | 1 | The four people on the table of Landing Pads, as section 5.2 says. |
| T6 | 1 | The speaker buttons, as section 6 says. |
| T7 | 1 | The two ends of the closing's pieces, as section 7.1 says; and the night map with `M-after-thirty` and `M-go-on`; and the three choices over the night map. |
| T8 | 2 | The playground's ground view at the Depot with the "My drone" tools open: the drone whole with a tail and a top, the four tab buttons, the tools in two rows, "Take off", the leave button, and "Undo" and "Start again" in the top right corner, with nothing over the drone. |
| T9 | 2 | The pads view with the pad tool selected: twelve places, three pads, a neighbour at each pad. |
| T10 | 2 | The flying view at night, near the hoop over Tower Square, with a trail; and one picture from above with all five hoops. |
| T11 | 2 | The town map with the "Drone Playground" sign. |
| T12 | 3 | The flight report with wings, as section 5.1 says. |
| T13 | 3 | Market day, as section 5.2 says. |
| T14 | 3 | A paused afternoon, as section 5.3 says. |
| T15 | 3 | The new third question, as section 7.5 says. |
| T16 | 1 | One of each reward picture. |

**Each level's own `play.mjs`** still passes and prints at its end the ids of the discoveries that its sample path earned. The sample paths must earn: Pilot Licence `pilot.route` and `pilot.safer`; Landing Pads all three; Sky Rules all three; Make Way! all three; Thirty in the Sky all three. For this, the sample path of Pilot Licence opens "Look at the route" and two rings and holds the button during the first warning; that of Landing Pads opens two people's speech and moves one pad before sending; that of Make Way! sets a second width before the first send and clicks Taxi 7 after the warning. `levels/6-closing/play.mjs` plays without the jobs band, and its `--seg` runs play each piece. `levels/6-closing/quiz-check.mjs` checks the new third question in stage 3.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the bus ride, the briefing card, the colour and the race, the five levels from the map, `M-go-on`, (from stage 2) the invitation, a tail and a top chosen, one pad placed, a gift loaded, a take-off, a flight of 20 seconds, a landing with a delivery and the leave button, then the night town and "Who decides?", the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell, and the three choices. `game/careless.mjs` clicks through and must end with a whole reveal that has no stamp. `game/debrief-play.mjs` opens `?seg=debrief`.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100, every event is 5 or 10, and the whole play above ends at 90.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. Leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal; from stage 2, leaving the playground by the corner button and opening the game again goes to the debrief, and "Continue Creating" then opens the playground with the saved world.
4. A replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the playground's world, and never asks about the world.
5. `?open=create` and `?open=replay` do what section 9.4 says.
6. A level played again from its sign earns nothing twice; Thirty in the Sky played again does not settle the stamp again; the Rule Book opened from its sign changes no stage.
7. A record from before this work, with levels 0 to 5 played, and one with levels 0 to 6 played, each meet the ending once and then the three choices.
8. From stage 2, the playground: every tool chooses and takes back; a pad is placed, moved and lifted; a delivery leaves its gift; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; the mission's record is the same before and after.
9. No page shows an id beginning `R-`, `D-`, `S-`, `M-`, `F-`, `L-`, `T-`, `P-`, `E-`, `Q3-` or `W-`, the word "points" or "score", a figure for discoveries, a padlock on a reward, the jobs band, or a sentence saying that Florence can be wrong.
10. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for Sky Routes has not changed.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Above all, whether the free flying feels good at a classroom laptop's speed, and whether hovering when the pointer leaves the picture feels natural, can only be judged by a person with a mouse; in this container the playground draws about one picture a second. Whether the playground holds a child for nine minutes can only be seen with children.

---

## 12. The order and the size of the building work

No two builders of one stage change the same file. The messages between the pages and the ids of the discoveries are fixed by this plan, so nobody waits for another's code. `games/ecotown/build.mjs` must copy `concepts/sky-routes/game/rewards/` and, from stage 2, `concepts/sky-routes/drone-playground/`; that file is not a builder's of this plan, so the main session adds the names.

### Stage 1: rewards and ending (four builders at once; it can be released by itself)

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The game page | `game/game.js`, `game.css`, `index.html`, `rewards-data.js` (new, without `creative`), `play.mjs`, `careless.mjs`, `debrief-play.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 2, 4 (points 1 to 3), 7.2, 7.3, 9. It writes against this plan from the first day, with stand-in pages that only send the messages, and joins the real pages as they arrive. T1, T7 (its part). The whole plays and the check script come last. | Medium |
| B. The ledger and the first three levels | `district/discoveries.js` (new, written first, on the first day), `levels/0-opening/`, `levels/1-pilot-licence/`, `levels/2-landing-pads/` | The glass in three pages; six discoveries; the briefing card in the opening and its new sentence; "Look at the route"; the four people on the table; the speaker buttons; the three play scripts. T2, T3, T4, T5, T6 (its part). | Medium |
| C. The last three mini-games | `levels/3-sky-rules/`, `levels/4-make-way/`, `levels/5-thirty-in-the-sky/` | The glass in three pages; nine discoveries; the speaker buttons; the three play scripts. T2 (Sky Rules), T6 (its part). | Small |
| D. The closing and the pictures | `levels/6-closing/` (but not the third question), `game/rewards/` (new) | The two pieces of the closing and their messages; the jobs band taken out; four reward pictures and the two small copies. T7 (its part), T16. | Small to medium |

Stage 1 is complete in itself: the title, the briefing, the glass and all fifteen discoveries, the ending in the brief's order without the creative play, the postcard, the badge with its career sentence, the stamp and the fact, "My Discoveries", "Replay Mission", and read-aloud on the game's own sheets. After the four have finished: one whole play at both sizes, the careless play, `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them.

### Stage 2: the Drone Playground (two builders)

| Builder | Files | Work | Size |
|---|---|---|---|
| E. The playground | `drone-playground/` (new), and the one file `game/rewards/invite.jpg` | Everything in section 8, with its own `play.mjs`. It begins with T8 and one flight in the flying view, then the pads, the parcels, the sky and the hoops. T8, T9, T10, and the invitation's picture last. | Large |
| A again | The game page's files of stage 1 | The `creative` step, "Continue Creating", `?open=create`, the `creative` entry of `rewards-data.js`, the new sign, and the playground in the whole play and the check script. T11. | Small |

### Stage 3: the brief's own mini-games (four builders at once, after stage 1)

| Builder | Files | Work | Size |
|---|---|---|---|
| F | `levels/1-pilot-licence/` | The restricted area, the fourth ring and the flight score. T12. | Small to medium |
| G | `levels/2-landing-pads/` | Market day. T13. | Small to medium |
| H | `levels/5-thirty-in-the-sky/` | "Pause". T14. | Small |
| I | `levels/6-closing/mission-debrief.js`, `mission-debrief.css`, `quiz-check.mjs` | The new third question. T15. | Small to medium |

Stages 2 and 3 can run at the same time, because they share no file. Each is followed by a whole play at both sizes and a contact sheet for a design agent who did not build it.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure, and none may say "swipe", "tap", "points", "score", "locked" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's briefing, badge title, career sentence and the name "Drone Playground" are used word for word and are not listed. Words that exist in the game and are used again ("Take off", "Come down", the four arrows' words, "n left", the colours' names, the teacher's, ranger's and pilot's sentences, "Let us stay over the town.") are not listed.

**The rewards** (ids of the shared plan's section 11). Stage 1, except `R-invite`.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Sky Routes, about a sky full of lights that fly by rules | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: wrote the rules for the sky, watched thirty craft follow them, and stepped in when a rule was missing. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "Flying Lifesavers" | 4 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 587), proofread: in some parts of the world drones carry medicines and vaccines to places that are hard to reach by road, across mountains and water | 40 to 60 words |
| `R-invite` | Florence's band on the invitation (stage 2) | That the whole sky is the child's own now, to fly anywhere, dress the drone, put pads where they like and carry gifts, and that nothing here is tested | 28 words |

**The fifteen discoveries.** One sentence each, in the past tense, beginning "You", for the slip and the book. 14 words at most. Stage 1.

| Id | What it must say |
|---|---|
| `D-pilot.route` | You looked at what was on your route before you took off |
| `D-pilot.safer` | You slowed down or changed height when another drone came near |
| `D-pilot.adjust` | You flew with more care, and less went wrong on that flight |
| `D-pads.people` | You asked two people what a landing pad near them would mean |
| `D-pads.compare` | You tried a pad in two places and compared the walks |
| `D-pads.needs` | You chose places that were quiet and safe, not only the nearest |
| `D-rules.look` | You looked at a pin to see what a rule had let happen |
| `D-rules.test` | You tested the sky with a different set of rules |
| `D-rules.revise` | You changed a rule after the test, and the next test went better |
| `D-way.check` | You looked at what two widths of path would do before sending the drone |
| `D-way.compare` | You tried a different path and compared what happened |
| `D-way.byhand` | You sent Taxi 7 down by hand because the rule could not reach it |
| `D-fleet.status` | You looked closely at what happened to one craft in the fleet |
| `D-fleet.rule` | You changed a rule and ran the sky again to see what it did |
| `D-fleet.calm` | You gave the autopilot a rule for a surprise, and that part went calmly |

**The start, the map and the ending.** Stage 1.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `S-arrive` | The opening, Florence's first sentence after the briefing card, in place of the present first sentence | That this is the Depot roof and the town's new fleet is waiting. No "welcome" and nothing the briefing has just said. | 16 words |
| `M-after-thirty` | Florence's band on the night map after Thirty in the Sky | That thirty craft are flying by the child's rules tonight, and that there is more to come when the child is ready | 22 words |
| `M-go-on` | The button with it | Go on | 3 words |
| `E-after-questions` | The button after the three questions | Go on | 3 words |

**Pilot Licence.** The first five are stage 1; the rest are stage 3.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `F-look` | The quiet button beside "Take off" | Look at the route | 4 words |
| `F-look-say` | Florence's band during the look | That the dashed line is the straight way to the Hill Top green, and the child can click a yellow ring to see what is there | 26 words |
| `F-haz-towers` | The sign at the towers | That the towers are tall and a drone must fly round them or over them | 16 words |
| `F-haz-people` | The sign at Tower Square | That people are on the square, and a low drone is loud for them | 16 words |
| `F-haz-hospital` | The sign at the hospital | That an emergency drone can take off from this roof at any time | 16 words |
| `F-haz-planes` | The sign at the meadow (stage 3) | That aeroplanes come in to land over the meadow, and drones keep out of their way | 18 words |
| `F-warn-planes` | Florence's band when the drone enters the way in | That the child is in the aeroplanes' way in and should climb or turn away | 16 words |
| `F-wings-name` | The name of the new first row of the report | A name for the five wings of this flight; not "score" | 3 words |
| `F-row-planes-none`, `F-row-planes-in` | The new row of the report | The child kept out of the aeroplanes' way in; the child flew through the aeroplanes' way in | 14 words each |

**Landing Pads.** The first two are stage 1; the rest are stage 3.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `L-baker` | The baker's speech sign | That the windows in Old Town lane are very close to the street, and people there like it quiet | 16 words |
| `L-ask-say` | The end of Florence's opening words | That four people are standing by places they care about, and the child can click their speech buttons to ask them | 22 words |
| `L-market` | The quiet button on the last screen | Plan again for market day | 5 words |
| `L-market-sign` | The sign over the pile on the Depot | Market day, and that the Depot is very busy | 8 words |
| `L-depot-market` | The Depot's own sign on market day | That people can collect parcels here, but it takes 10 minutes longer today | 16 words |
| `L-market-say` | Florence's band when market day opens | That it is market day, the Depot is full, and collecting there takes 10 minutes longer for everyone; the child can move the pads and send the parcels again | 32 words |
| `L-market-best` | Florence's band at a result with two ticks and a dash | That the pads are quiet and safe; that with three pads one neighbourhood has a longer walk on market day; and that who has it is a decision for people, which the child has made | 36 words |

**Thirty in the Sky.** Stage 3.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `T-pause`, `T-carry-on` | The button while a part plays | Pause; carry on | 2 words each |
| `T-pause-say` | Florence's band while paused | That the sky is holding still, and the child can click any craft or pin to look at it | 20 words |
| `T-craft-flying`, `T-craft-waiting`, `T-craft-landed` | A craft's sign while paused, after its name | Flying; waiting; landed | 3 words each |

**The third question.** Stage 3.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `Q3-radio` | The small sign on Taxi 7 in both cards | Taxi 7, and that its radio is broken | 5 words |
| `Q3-left`, `Q3-right` | The names of the two cards | Nobody stepped in; a person sent Taxi 7 down | 6 words each |
| `Q3-yours` | The mark on the child's own card | That this is what happened in the child's game | 4 words |
| `Q3-ask` | The question | That the rule moved the other craft but Taxi 7 could not hear it, and asks when a person needed to step in | 28 words |
| `Q3-a`, `Q3-b`, `Q3-c` | The three answers | When the rule could not reach a craft; every time a craft crossed the line; never, because the rule did everything | 10 words each |
| `Q3-yes-hand` | Florence's reply, the child sent Taxi 7 down | Yes; the rule did most of the work in a moment; Taxi 7 could not hear it, the child saw that and sent it down by hand; a person watches for what a rule cannot reach | 45 words |
| `Q3-yes-waited` | Florence's reply, the child's drone waited | Yes; the same, but in the child's game the emergency drone waited for Taxi 7 and the medicine took longer. No blame. | 45 words |
| `Q3-yes-plain` | Florence's reply, no path kept or Make Way! not played | Yes; the same in general words, without "you" | 40 words |
| `Q3-clue` | "Give me a hint", before an answer | Look at Taxi 7's sign, and at what the other craft did | 18 words |
| `Q3-hint-b` | After the second answer | That the rule moved the other craft by itself, so nobody had to send them down one by one | 22 words |
| `Q3-hint-c` | After the third answer | That Taxi 7 flew on, so look at what its sign says | 18 words |

**The Drone Playground.** Stage 2.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `P-tab-drone`, `P-tab-pads`, `P-tab-parcel`, `P-tab-sky` | The four tab buttons | My drone; Landing pads; Parcels; The sky | 3 words each |
| `P-tool-pad` | The pad tool | Landing pad | 2 words |
| `P-tail-0` to `P-tail-3` | Under the pointer on the tail buttons | No tail; Ribbon; Pennant; Bows | 2 words each |
| `P-top-0` to `P-top-4` | Under the pointer on the top buttons | Nothing on top; Star; Crown; Propeller cap; Lamp | 3 words each |
| `P-trail-0` to `P-trail-3` | Under the pointer on the trail buttons | No trail; Sparks; Bubbles; Beads | 2 words each |
| `P-gift-kite`, `P-gift-cake`, `P-gift-ball`, `P-gift-flowers`, `P-gift-lantern`, `P-gift-flag`, `P-gift-none` | The parcel tools | Kite; Cake; Ball; Flowers; Lantern; Flag; No parcel | 2 words each |
| `P-sky-morning`, `P-sky-sunset`, `P-sky-night` | The three sky buttons | Morning; Sunset; Night | 1 word each |
| `P-say-open` | Florence's band when the playground opens | That this is the child's own drone and sky: they can dress the drone, put down pads, load a gift, and take off when they like | 30 words |
| `P-say-fly` | Florence's band at the first take-off | That the pointer steers as before; holding the mouse button flies slowly; moving the pointer below the picture makes the drone hover | 28 words |
| `P-say-near` | Florence's band the first time a pad's ring glows | That to land here the child flies slowly over the ring, and then holds "Come down" | 20 words |
| `P-say-pads` | Florence's band while the pads tab is open | Click a glowing ring to put a pad there; someone will come to wait at it | 18 words |
| `P-say-gift` | Florence's band at the first delivery | That the gift will stay here. Nothing about whether it was the right place. | 12 words |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **No separate final challenge is built.** Thirty in the Sky is both the fifth mini-game and the final challenge, and the mission is complete when the child keeps a day. A sixth level would be a second whole day of thirty craft and would repeat it.
2. **Pilot Licence gets a flight score, as the brief's record says, shown as five wing marks and never a number.** This overrules the owner's earlier rule of no score for this one card, on the instruction to follow the brief. It is the decision most easily undone: without it the report stays as it is and nothing else in this plan changes.
3. **Landing Pads gets one market day as its change of demand, and no new destination.** On market day no choice of three pads gives three ticks, so one neighbourhood must walk further and the child decides which. This goes against the earlier rule that one plan is good on every check; it is offered only as a replay, after the first set of pads has been kept.
4. **Sky Rules and Make Way! gain no weather, bird, sensor or pad-closure variations.** The brief lists them as replays of those two mini-games; in this game they all arrive in Thirty in the Sky, where the child gives each a rule. Copying them back would be two medium builds for things the child already meets.
5. **Thirty in the Sky stays the same from run to run,** apart from which pad is closed. The brief asks for random differences; here a changed day must be seen to come from a changed rule.
6. **The three mini-games keep the names the child sees now** ("Sky Rules", "Make Way!", "Thirty in the Sky"), not the brief's "Airspace Rule Builder", "Emergency Priority" and "Fleet Control".
7. **Sky Routes gets the discovery glass and its ledger now,** without waiting for a playtest, as the shared plan's decision 5 already says. Seven of the fifteen discoveries need a second try or a change of mind; a child who never tries anything twice can still reach 85 of 100.
8. **The game gets a title with "Start" and the briefing card stands inside the opening, over the Depot roof,** between the bus ride and the choice of colour. Florence's first sentence there is rewritten so that nothing is said twice.
9. **The Drone Playground does not start again from each replay of the mission.** It takes the fleet's colour and the three pads once, when it is first opened or when the child presses "Start again", and after that it is its own world; a replay never asks whether to replace it. Starting from each mission would need the question with two pictures, for a difference of one colour and three pads.
10. **The playground has no optional challenge,** because the brief gives none for it. Parcels are gifts with no address, so nobody can deliver one to the wrong place.
11. **The playground has no other craft, no close calls, no noise and no warnings.** People wave at a low drone there, although the mission teaches that a low drone is loud. The brief asks for free flight that is not judged; a child may notice the difference.
12. **The child can fly at sunset and at night in the playground.** Lighting is a strength of this town and costs little; City Streets' plan left it out of its studio.
13. **The five hoops are fixed and nothing counts them.** They give free flight somewhere to go without turning it into a course.
14. **"Who decides?" and the town at night stay, inside the debrief piece,** so the debrief is longer than the brief's two minutes. They carry the brief's third idea, and the owner has seen and released them.
15. **The third of Florence's questions is replaced** by one about Taxi 7 and when a person had to step in, because the brief's third prompt asks exactly that. The first two questions, which the owner's redesign of 10 December produced, stay word for word.
16. **The sign "Your Rule Book" is no longer a job on the map.** The ending now starts by itself after Thirty in the Sky, with one button, and the sign appears afterwards as a way to read the rule book again.
17. **The postcard is one ready-made picture in orange for every child,** not the child's own colour and pads. A postcard made from the child's own town would need the night scene built a second time inside the game page.
18. **A child who had already finished the old Sky Routes meets the debrief and the questions once more** before the postcard and the badge, because the shared ending has no way to begin at the reveal.
19. **In stage 1, before the playground exists, "Continue Creating" is hidden** on the three choices, so that stage 1 can be released by itself.
20. **The badge's picture is the fleet's drone over its pad, and its edge is sky blue,** not the fleet's orange.
21. **In Landing Pads the child can ask four people before placing.** This lets an attentive child avoid the loud and unsafe places at the first try, where today every child finds them out by testing. The brief asks for the constraints to be inspected; the test still shows what happens.

## What was and was not checked for this plan

Read for it: the brief's catalogue rules and its record of game 3; the shared plan, whole; the audit of Sky Routes; the READMEs of `explorer/` (with `REWARDS.md` and `speak/READ-ALOUD.md`) and of `discovery/`; the heads of `explorer/creative.js` and `finished.js`; City Streets' plan as the worked example; the game page's code; the joined game's notes; the shared town's README; the briefs of Pilot Licence, Landing Pads, Sky Rules, Make Way! and Thirty in the Sky in their steps, rules and "Trying again" sections; the closing level's steps and the code of its three questions; `world/title.js`; and the contact sheets of the whole game, of Pilot Licence and of the shared town.

Not done: no picture was rendered and no page was opened. The cameras, places and sizes of the playground, the four extra pad places, the five hoops, the four people on the table, the rings of "Look at the route" and the reward pictures are figures on paper, each with a test picture named above. The code of the five mini-games was read only at its function names and messages, so a builder may find that a moment named in section 3 has no single place in the code, and reports it. Whether Thirty in the Sky can stop its clock in the middle of a part, whether the people's speech in Landing Pads fits beside the neighbours' signs, and whether the rule book page is drawn by the shared `board()` were not looked up. The sums of 90, 85 and 15 are worked out from the briefs as read, not run. The minutes on the two cards of the new third question are left to the level's own check script. Whether free flight is pleasant with the pointer leaving the picture to hover has not been tried by anyone, and is the first thing the playground's builder should hand to a person.
