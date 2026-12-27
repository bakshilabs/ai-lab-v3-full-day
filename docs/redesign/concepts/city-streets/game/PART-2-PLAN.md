# City Streets and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for City Streets, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 2 runs from line 283 to line 439. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/city-streets.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure; she works towards exactly the goal she is given and counts exactly what she is asked to count, and the machine that can fall short is the self-driving shuttle. The game is played with a mouse on a laptop screen. No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on City Streets that stay**, because the brief does not speak against them: the journey from Eco Town before the first part, testing again in Morning Rush as often as the child likes, the digital clock on the clock tower, the town that begins as car town and becomes greener, the three questions as redesigned on 10 December, and the words as the writer revised them.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `city-streets/game/game.js` with `index.html`. "A part" is one of the pages that the game page opens in a frame. "The record" is `citystreets.v1`.

---

## 1. The mini-games of the record against what is built

| The record | The built part | Verdict |
|---|---|---|
| Opening sequence, Goal Frame (not a mini-game) | `opening-and-recap/index.html`, "The town opens" | It already is the record's opening. It stays, with one sentence changed (section 6). |
| 1. Traffic Detective | `traffic-detective/` | It already is the record's mini-game. It stays, and gains its three discoveries. |
| 2. Build the Bus Network | `build-the-network/`, shown to the child as "Plan the Bus Route" | It already is the record's mini-game. It stays, and gains its three discoveries. |
| 3. Street Tetris | `redesign-the-street/`, "Redesign the Street" | It becomes the record's mini-game with two named changes: the child sees what a strip does before laying it, and the child places the bus shelter as well as the crossing (section 5). |
| 4. Self-driving Shuttle | `shuttle-test/`, "The Shuttle Test" | It already is the record's mini-game. It stays, and gains its three discoveries. |
| 5. Morning Rush, with the concert as its stress test | `morning-rush/` | It already is the record's mini-game. It stays, and gains its three discoveries. |
| Final challenge | The Goal board in `opening-and-recap/closing.html` | Nothing new is built. The Goal board moves forward to stand straight after Morning Rush and becomes the end of the final challenge (section 7). |
| Creative exploration, "Street Studio" | Nothing | It is built new, in a new folder `city-streets/street-studio/`, from the street tool, the street model and the shared district that exist (section 8). |

Where the built game does not meet the record, said plainly:

- **The names of three mini-games differ.** The child sees "Plan the Bus Route", "Redesign the Street" and "The Shuttle Test". These are the words of the owner's text revision of 1 and 2 December, and they are kept (decision 1).
- **The record's Morning Rush says the child "places" Florence's change.** In the built part the change builds itself in a wide view, because its builder took out a click that decided nothing. That stays as it is (decision 4).
- **The record's final challenge is a second run of the whole district.** The built game has no such run after Morning Rush, and this plan builds none: the two compare screens of Morning Rush are where the child judges the district by its four outcomes, and the Goal board is where the child says what "works for people" means here (decision 3).
- **The record's third discovery in the shuttle mini-game speaks of "the instruction or safety rule".** The built part has practice sets, and the discovery is mapped to those (section 3).
- **The record's third discovery in Traffic Detective speaks of "where Florence's initial assumption is incomplete".** In this game the request was narrow and Florence counted exactly what it said, so the discovery is about the request (section 3).

---

## 2. The catalogue entry and the data

The game's id is `roads` and its prefix is `citystreets`, as `explorer/catalogue.js` already has them. The list of finished steps stays the whole number in `citystreets.game.v1`, from 0 to 7, because the start page and the maps read it.

New file `city-streets/game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'roads',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'transport-planner', title: 'Transport Planner',
    career: 'Transport planners design roads and travel networks that help different people get around.',
    colour: '#16a3a3', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Choosing the right goal',
  briefing: 'The streets are getting busy! Florence can suggest faster journeys, but helping one person might make life harder for someone else. Can you create streets that work for everyone?',
  creative: { key: 'citystreets.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: true },
};
export const KEYS = ['citystreets.v1', 'citystreets.game.v1'];   // what a replay clears; the quiz answers are inside citystreets.v1
export const NAMES = ['The town opens', 'Traffic Detective', 'Plan the Bus Route', 'Redesign the Street', 'The Shuttle Test', 'Morning Rush', 'The town’s own goals'];
```

The badge's title, the career sentence and the briefing are the brief's, word for word. The badge's edge is the game's teal, `#16a3a3`, which is the `TEAL` of `opening-and-recap/common.js`. The concept label on the screen comes from `explorer/words.js` (`W-concept-roads`), which already holds it.

---

## 3. The ledger: fifteen discoveries that add up to 100

New file `city-streets/district/discoveries.js`, in the game's shared place, in the form the discovery module's README gives, with `game: 'city-streets'` and `key: 'citystreets.discovery.v1'`. `level` is the part's place in `NAMES` (1 to 5). No event has a `clue`. Each `why` is the writer's sentence with the id `D-` followed by the event's id.

The child never sees a figure or the word "points". Each part shows the discovery glass in Florence's band with `glass(DISCOVERIES, { slip: 'top' })`, called once when the part's page is built, so that the slip stands to the right of the round corner button of the game page and not under it (test picture T6). The opening shows the glass too and has no discoveries. The Street Studio and the three pieces of the closing page never call `glass()`.

For every event: the `at` given to `found()` is the thing named in the last column, and the call is made at the moment named, the first time its condition is true. A part played again in the same attempt can still earn what it has not yet earned, and never earns anything twice; the module ensures that.

**Traffic Detective** (`traffic-detective/part.js`), level 1.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `detective.journeys` | 5, notice | The child presses "Put my pin here" for the second journey. The state is that two journeys have been followed and their photographs looked at (`td.pins` holds two journeys). | The pin stands on the map; `at` is the new pin's place on the page. |
| `detective.words` | 5, test | In the last step the child chooses a second, different word for Florence to count (`detective.asked` holds two different words). It is awarded when the map has finished filling for the second word. | The totals of the two counts stand side by side; `at` is the map. |
| `detective.people` | 10, improve | The child asks Florence to count the people, and at least four of the five pins stand on a photograph where minutes were lost (the photograph's second value is above 0). It is awarded when the map has filled for "people" and the strip under the map shows the people at the pins. | The strip "People at your pins" shows people at the places the child found; `at` is the strip. |

The third discovery is about the request and the child's pins. Its sentence must say that the child found where people were waiting and asked for people to be counted; it must not say that Florence missed anything.

**Plan the Bus Route** (`build-the-network/part.js`), level 2.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `route.people` | 5, notice | In `meet()`, the child clicks the third traveller, before any route exists. | The thread from the person to the place they need; `at` is that peg. |
| `route.second` | 5, test | The child presses "Start the morning" from `edit()` with a set of stop pins that differs from every morning run so far. | The morning runs; `at` is the bus. |
| `route.better` | 10, improve | In `lineUp()` with two or more mornings: at least one person who was late or left at home in the morning the child was keeping (`S.held`) is on time in the new morning. It is awarded when the two cards stand side by side. | The two cards with their rows of people; `at` is the new morning's card. |

**Redesign the Street** (`redesign-the-street/part.js`), level 3.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `street.strip` | 5, notice | In the build phase the child selects a strip of a second kind while at least one space is still empty, so that two strips' descriptions (section 5.1) have been shown before those strips were laid. | The strip's description in Florence's band; `at` is the strip's button. |
| `street.florence` | 5, test | The result of the first street that Florence arranged is shown while the card "The street before" shows a street the child laid. | The result beside the card of the street before; `at` is that card. |
| `street.revise` | 10, improve | The child presses "Change the street" on a result screen, changes at least one space, and runs the street; in the new result at least one of the four checks has a better mark than in the result the child came from (a cross became a dash or a tick, or a dash became a tick). It is awarded when the new result is shown. | The check that got better; `at` is that check's row. |

**The Shuttle Test** (`shuttle-test/game.js`), level 4.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `shuttle.condition` | 5, test | The result of the first test that the child set up by hand is shown (any situation but "Clear road"). | What the shuttle did at the stop line; `at` is the test's tile on the chart. |
| `shuttle.set` | 5, notice | In the practice room, while at least one test has not passed, the child clicks a practice set that the shuttle has not worked through, and Florence says what the set holds. | The crate and the sentence about its 400 drives; `at` is the crate's button. |
| `shuttle.retest` | 10, improve | A test that did not pass is run again after a practice and passes (in `runTest`, the earlier result was not a pass and the new one is). | The shuttle stops before the line and the tile gets its tick; `at` is the tile. |

A practice set that does not match changes nothing in the built part, so the third discovery can only follow from reading why the test did not pass.

**Morning Rush** (`morning-rush/level.js`), level 5.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `rush.gate` | 5, notice | At the park gate the child has clicked each of the three things at least once: the timetable sign, the barriers and the shuttle sign. It is awarded at the click that completes the three. | Florence's sentence about what that setting does; `at` is the thing just clicked. |
| `rush.again` | 5, test | The child runs a second Monday with a different change after "Try a different change", or a second Saturday with different settings after "Change one thing" or "Try different settings". It is awarded when that run's report is shown. | The new column or the new Saturday; `at` is the board, or the button of the new try. |
| `rush.nights` | 10, improve | The child presses "Finish" while the Saturday on show is better than Friday in at least two of the four night checks. | The two nights side by side; `at` is the Saturday column. |

**The sums, to be proved by the check script of section 11.** An attentive child who plays straight through, without any "try again" except "Change the route", earns 20, 20, 10, 20 and 15, which is 85. A child who clicks through earns `detective.journeys`, `route.people`, `street.strip`, `street.florence` and `shuttle.condition`, which is 25, and finishes the mission with the postcard and the badge. Nothing in the game waits for a discovery.

---

## 4. The briefing and the opening of the game

The order when a new attempt begins is: the offer of Game 0, the title with "Start", the journey from Eco Town, the briefing card, and then part 1.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. Before the title is shown for an attempt in which nothing has been played, it calls `await offerStartHere({ name: 'City Streets', then: location.href })`.
3. **The title** is the start screen as it is: car town at 8:00, the game's name, and "Start". Florence's band there says one new sentence, `S-title-say`, in place of `W.intro` and `W.seven`, because the briefing now says what the game is about.
4. **The journey** plays after "Start" in the first attempt only. In a later attempt it is left out, as the shared plan says.
5. **The briefing card.** When the journey says that it is over (or at once in a later attempt), the game page takes the journey's frame away, shows its own start-screen scene of car town with no title, no squares, no small buttons and no band, and calls `await briefing({ id: 'roads', text: REWARDS.briefing })`. The journey ends looking along Cross Street to the clock tower, and the start-screen scene is that same street, so the card stands over the place where the journey ends. When the card's button is pressed, part 1 opens. Test picture T4.
6. The opening's own first sentence, "Welcome to City Streets. This is the first bus into the new town.", is replaced by `S-open-first`, so that the child is not welcomed a second time.

`m.briefed()` keeps the card from showing again in the same attempt. "Carry on" never shows it.

---

## 5. The two changes inside Redesign the Street

Both are made in `redesign-the-street/part.js` and `street.js` by one builder. Nothing else in the part changes.

### 5.1 What a strip does, before it is laid

When the child selects a strip in the build phase, Florence's band shows that strip's one sentence in place of the second sentence of `W.build`: `L-strip-cars`, `L-strip-bus`, `L-strip-bikes`, `L-strip-walking`, `L-strip-trees` or `L-strip-parking`. Each says what the strip gives the street and what it needs beside it, from the model's own rules (a bus lane beside a pavement gets a stop; trees beside a pavement give shade and benches; parking gives the delivery van somewhere to stop; a cycle lane carries people on bicycles; a car lane carries people in cars and adds pollution and waiting at the crossing; a pavement is where people walk and reach the shop doors). The band keeps its height of 244 pixels (test picture T8). The sentences that show after a strip is laid (`hintStop` and the others) stay.

### 5.2 The child places the bus shelter

The record's Street Tetris ends with a crossing and a bus-shelter location. Today the child places the crossing and the shelter stands at a fixed place.

- `buildStrip()` and `makeSim()` in `street.js` each take one new option, `stopX`, the place of the shelter and of the bus's stop along the street. Without it they behave exactly as now (`X0 + 13`). The people who wait at the stop stand beside `stopX`.
- The three places for a shelter are `SHELTERS = [X0 + 7, X0 + 13, X0 + 25]`. The builder proves in test picture T7 that each is clear of the three crossing places, the parking bays and the junctions, and moves a place by at most 1.5 units if it is not; any larger move is reported.
- **The new step.** After the child keeps a street that has a bus stop (`r.busStop` is true), and before the crossing, the three shelter places glow yellow along the pavement beside the bus lane, each with the plate `L-shelter-here`, and Florence says `L-shelter-say`. One click places the shelter. Then the crossing is placed as now. A kept street with no bus stop goes straight to the crossing, as now.
- **The consequence the child sees.** In the ending, the friend gets off the bus at the shelter and walks along the pavement to the crossing before the family crosses. The walk is 0, 1 or 2 places long, and Florence's first sentence in the ending is `L-friend-near` when the shelter and the crossing are neighbours (less than 8 units apart) and `L-friend-far` otherwise; these replace the present sentence for `r.friend === 'arrives'`. The other three sentences about the friend stay.
- **The record.** Beside `street`, the part writes `streetMore: { crossing: 0 to 2, shelter: 0 to 2 or null, colour: 0 to 2 }`. The Street Studio starts from it (section 8). The closing's ride home is not changed for it.

---

## 6. What a part's page gains, and what is taken away

Each of the five mini-game pages and the opening loads `discovery/discovery.css`, calls `glass()` once, and calls `found()` at the moments of section 3.

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call.

- The opening: the row of three result cards, as one sheet.
- Redesign the Street: each card on "Keep a street" (test picture T11; if the button covers a card's title, the card's title moves right by 44 pixels).
- Morning Rush: each of Florence's two change cards at the choice of a change.
- The Street Studio's invitation gets its button from the shared `invite()`.

Nothing else gets one: the photographs' captions, the pegs' speech, the boards of figures, the shuttle's label and the signs are labels or are already said in Florence's band.

**Taken away.**

- On the start screen: the sentences `W.intro` and `W.seven`; the question `W.resetAsk` with its two buttons, which the shared `askReplay()` replaces; and `W.label`, which is no longer shown anywhere.
- "Play again from the start" as a plain new game: it now opens the replay question (section 9).
- In the closing: its "Play again" button, and its order of pieces (section 7).
- The game has no jobs screen and no fact card, so nothing of that kind is removed.

---

## 7. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today step 7 is one page that runs the ride home, the debrief, the questions, the Goal board and the bridge.

### 7.1 The closing page is cut into three pieces

`opening-and-recap/closing.html` takes one new address setting, `seg`, and plays one piece for each value. Without `seg` it plays as it does today, so its own checks still pass.

| `seg` | What it plays | How it ends |
|---|---|---|
| `goals` | The ride home's first two looks ("The ride home" and "The street you laid out"), then straight to the Goal board, then the goals going up on the bridge with its three lamps and the gate lifting. The buses do not drive away. | When the gate has lifted, the page sends `{ cityStreets: 'complete', part: 'closing' }`. Florence's present sentence "Your goals are on the bridge for everyone to see." stays in the band with one yellow button, `E-goals-done`, which sends `{ cityStreets: 'next', part: 'goals' }`. Test picture T9. |
| `debrief` | The bus at the shelter, the Mission Debrief on the poster, then Florence's three questions, exactly as now. After the last answer or "Skip the questions", the band shows "Thank you. Those were my three questions." (only if the third question was answered) and one yellow button, `E-after-questions`. | The page sends `{ cityStreets: 'debriefed' }` when the button "Florence's three questions" is pressed, and `{ cityStreets: 'asked' }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question. |
| `farewell` | The bridge with the child's goals on it (from `districtGoals` in the record) and the gate already open; the family's bus drives away over the bridge towards Eco Town and the green bus comes in, as now; then the line for the leader and one yellow button with the existing words "Back to the start screen". | The page sends `{ cityStreets: 'end', part: 'closing' }` when the buses have gone, and `{ cityStreets: 'next', part: 'farewell' }` on the button. |

Florence's sentence on the Goal board that began with the thanks no longer has it; the board opens with its two other sentences.

### 7.2 The moment the final challenge ends

The final challenge ends when the gate has lifted over the child's goals. On the message `complete`, the game page awards nothing more, sets the list of finished steps to 7, and calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp, and nothing found later in the attempt changes it.

### 7.3 The game page runs the ending

On the message `next` from `goals`, the game page calls:

```js
closing({ id: 'roads', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` opens `../street-studio/index.html` in the frame and is over when that page sends `{ cityStreets: 'left', part: 'street-studio' }`. If this attempt is a replay and `hasWorld('citystreets.creative.v1')` is true, the game page first shows its green scene (section 9.1) and asks `askReplaceWorld({ oldPicture, newPicture })` with the two pictures of section 8.7, and adds `&fresh=1` to the studio's address when the child chooses the new one.
- `debrief()` opens `closing.html?seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `closing.html?seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the green scene with no band of its own, and calls `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`.
- `farewell()` opens `closing.html?seg=farewell` and is over at `next`; the game page then shows the start screen with the three choices.

The round corner button stays over the Street Studio and leaves it for the start screen. It is hidden during the debrief, the questions, the reveal and the farewell, as the glass is.

A child who left before the reveal meets the rest of the ending the next time the game is opened, because the game page asks `endingWaits('roads')` before anything else (section 9.3).

---

## 8. The creative play: Street Studio

### 8.1 What it is

The child's own Cross Street, alive, with nothing asked. The child changes the six spaces, moves the crossing and the bus shelter, chooses a colour, hangs bunting and puts benches, flower tubs, street lamps, young trees and bicycle stands on the pavements, while buses, cars, bicycles and people use the street all the time. One button sends the child of the family on the walk to school along the street as it is at that moment, seen from the pavement at the child's own height. Nothing is counted, marked, timed or judged, and Florence gives no result.

It is cheap because the street, its strips, its traffic, its people and the town around it are the ones of Redesign the Street. It is a new page that imports `../redesign-the-street/model.js` and `../redesign-the-street/street.js` and the shared district, and changes none of them.

### 8.2 The place and the two views

- **The town.** `buildDistrict(g, { better, hour: 8, minute: 30, stops: false, crossStreet: false })`, with the street lamps, the street trees of Cross Street and the two flower tubs on the square put out of sight exactly as `redesign-the-street/part.js` does in `town()`, and `junctions()` at both ends. `better` is the street model's own `work(street).better`, so the air clears as the child's street makes less pollution: the sky and the haze follow every change in 1.2 seconds, and the town itself is built again only while the picture is cut to or from the walk.
- **The build view** is the high view of Redesign the Street, `BOARD = { eye: [-74, 19, 0], at: [-34, -2.5, 0], fov: 29 }`. The six spaces lie in front of the child with both rows of shops.
- **The walk view** is low and behind the two walkers: the eye is 5.5 units behind them, 2.4 units high and 1.2 units to the side away from the shops, looking at a point 4 units ahead of them and 1.8 units high, with a field of view of 50. Test picture T2 must show both walkers from behind and a little to the side, the street beside them, the clock tower ahead with its figures whole at some moment of the walk, and nothing of the band over them.
- **The traffic never stops.** `makeSim(g, street, work(street), { xc, stopX, noWalkers: true })` runs all the time and is made again after every change to the spaces, the crossing or the shelter. The street is always full, so the model always has six strips.

### 8.3 What the child can change

Florence's band keeps the height of 244 pixels. At the left of its tray stand three small still yellow buttons that choose which tools show, `C-tab-lanes`, `C-tab-crossing` and `C-tab-extras`; the one that is open is pressed in, with a dark edge and no shadow. The tools of the open tab stand in two rows of three. Test picture T1.

**Lanes.** Six buttons, one for each kind of strip, with the existing names ("Car lane", "Bus lane", "Cycle lane", "Pavement", "Trees", "Parking") and the existing "n left". The stock is the mission's: four car lanes, two pavements and one each of the others. The child selects a strip and the six spaces glow yellow; a click on a space puts the strip there, and the strip that was there goes back to the stock. Dragging a strip on the street onto another space swaps the two. A kind with none left is plain, with no yellow, and cannot be selected. A space is never empty.

**Crossing and stop.** Three tools.
- `C-tool-crossing`: the three crossing places glow, and a click moves the crossing there.
- `C-tool-shelter`: the three shelter places glow (only when the street has a bus stop; otherwise the tool is plain and Florence's band says the existing sentence `hintNoStop`), and a click moves the shelter.
- Three round colour buttons, blue, yellow and red (`ROOFS`), each with a dark ring and a tick on the chosen one. The colour is used for the crossing lights, the shelter's roof, the bunting and the benches' slats.

**Extras.** Six tools, each a small picture with its name: `C-deco-bench`, `C-deco-tub`, `C-deco-lamp`, `C-deco-tree`, `C-deco-stand` and `C-deco-bunting`.
- A pavement has eight spots, at `X0 + 3 + 4k` for k from 0 to 7. A spot within 2.5 units of the crossing or of the shelter is left out. With a tool selected, the free spots on both pavements glow as small yellow squares; a click puts the thing there. With no tool selected, a click on a thing lifts it out, and dragging it to another free spot moves it.
- Bunting hangs across the whole street at four places, `X0 + 6`, `X0 + 14`, `X0 + 22` and `X0 + 30`, 6.5 units up, from shop front to shop front. With the bunting tool, the four places glow as yellow lines; a click hangs or takes down the bunting there.
- When a pavement is swapped for another kind of strip, the things on it go back, and they come back with "Undo".
- The six things are built from the kit's blocks, about these sizes in world units: a bench 1.6 wide, 0.5 deep and 0.9 high with three slats in the chosen colour on dark legs; a flower tub 0.9 square and 0.5 high in warm clay with a green block and three small flowers in red, white and yellow; a street lamp 3.4 high, a dark post with a warm pale lamp block that glows; a young tree 2.6 high with a brown stem and two green blocks; a bicycle stand of three dark hoops 1.4 wide with one parked bicycle; bunting as a dark line with nine small triangles that alternate the chosen colour and white. Each is tagged for the "alive" responses of the game (`tag()`), so that it wobbles under the pointer.

**What responds.** Four strollers, made with `somebody()`, walk the pavements all the time. Each walks to the nearest thing ahead that the child has placed, stops there for 2.5 seconds (it sits on a bench, looks at a tub with one arm up, stands under a lamp or a tree, or stands by the bicycle stand), and walks on to the next; at the end of the pavement it turns round. With nothing placed they simply walk. This is the whole of the rule, and it is written in the studio's own file, not in `street.js`.

### 8.4 The walk to school

One yellow button, `C-walk`, stands at the right of the tray, to the left of the shared leave button. It has the travelling outline from the child's third change in a visit until it has been pressed once; before and after that, nothing in the studio has the travelling outline.

The child of the family, with the yellow backpack, and the friend start at the west end of the north side, walk east to the crossing, wait there, cross to the south side, and walk on to the east end, where a small signpost with the word `C-sign-school` stands on the south side. The picture cuts to the walk view, the town is built again at the present `better` during the cut, and the tools are replaced by one yellow button, `C-walk-back`, which ends the walk at any moment.

What happens follows from the street, and nothing is said about it being good or bad:

- If the north space is a pavement they walk on it at 2.4 units a second. If it is not, they walk along the foot of the shop fronts in single file at half that speed, in the kit's worried pose, with whatever uses that space passing beside them. The same holds for the south side.
- At the crossing they wait 1.2 seconds for each waiting light of the model (`work(street).lamps`, from 0 to 5), with the lights on the post coming on one by one as in the mission, and then the traffic stops and they cross.
- The strollers, the benches, the bunting and the traffic are all there, at the child's height.
- At the signpost they turn to the camera and cheer, Florence says `C-say-arrive`, and after 2 seconds the picture cuts back to the build view.

Florence says `C-say-walk` when the walk begins. The walk writes nothing and earns nothing.

### 8.5 Florence, the frame and the buttons

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the build view.
- Florence's band says `C-say-open` when the studio opens and `C-say-tool` while a tool is selected. She says nothing else, except the two sentences of the walk and `hintNoStop`.
- `creativeFrame({ key: 'citystreets.creative.v1', fresh, read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every change of section 8.3. The leave button stands at the right end of the tray. "Undo" and "Start again" stand side by side in the top right corner of the picture, 12 pixels from its edges. `onLeave` sends `{ cityStreets: 'left', part: 'street-studio' }` to the game page.
- "Start again" comes back to the street of the child's mission (section 8.6), with nothing placed.
- The studio has no glass and never calls `found()`.

### 8.6 What is kept

The whole creative world is plain data under `citystreets.creative.v1`:

```js
{ v: 1, street: [six kinds, north to south], crossing: 0 to 2, shelter: 0 to 2, colour: 0 to 2,
  things: [{ kind: 'bench' | 'tub' | 'lamp' | 'tree' | 'stand', side: 'north' | 'south', spot: 0 to 7 }],
  bunting: [true or false, four times] }
```

`write(data)` builds the whole street from such data at once, and `read()` gives it back. The first world, and the world after "Start again" or `fresh`, is made from the mission's record: `street` from `citystreets.v1`, and `crossing`, `shelter` and `colour` from `streetMore`, with `['walking', 'trees', 'cars', 'bus', 'bikes', 'walking']`, 0, 1 and 0 for whatever is missing. The studio never writes to the mission's record, the ledger or the rewards.

### 8.7 The pictures for the question after a replay

New file `street-studio/picture.js` gives `worldPicture(world)`: a canvas 480 by 300 that draws the street from straight above as six bands in the strips' own colours with their painted words, the crossing as white stripes, the shelter as a small block in the chosen colour, a dot for each thing and a dashed line for each bunting. The game page gives `askReplaceWorld()` the picture of the saved world and the picture of the world that the new mission's record would make.

### 8.8 Opening it

"Continue Creating" on the three choices, the Passport's `?open=create`, and the `creative` step of the ending all open `../street-studio/index.html` in the game page's frame. It is the game's level number 8 in name only: it is not in `STEPS`, and it never changes the list of finished steps.

---

## 9. The game page

### 9.1 Two scenes of its own

The start screen keeps its car town scene for an attempt that is not yet complete. One new scene, "the green scene", is the same camera on the district at `better: 1` at 8:00, with no queue: one green bus coming along Cross Street, four people on the pavements and the family in the same place, waving. It is shown behind the start screen when this attempt is complete, and behind the replace-world question, the reveal, the three choices and "My Discoveries". Test picture T5.

### 9.2 The start screen is the game's map

- **The seven squares.** A square whose part has been played is a small round yellow button with its tick, raised and still, with the part's name under the pointer; pressing it plays that part by itself, and at its end the part's button says the existing "Back to the start screen" and returns here. The list of finished steps is not changed by this. A square whose part has not been played is its number in plain ink with no fill. The part that comes next keeps the big button "Carry on" with the travelling outline. Test picture T3.
- **The small buttons at the top right** are, in this order: "My discoveries" (the module's own word, shown only while `hasDiscoveries({ id: 'roads', D })` is true), "Start a new game" (shown once anything has been played), and the music button. "My discoveries" calls `myDiscoveries({ id: 'roads', rewards: REWARDS, D, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'roads', D, keys: KEYS, onReplay })`.
- **When every part has been played,** the band keeps its two existing sentences and "Play again from the start", which now calls `askReplay()`.
- After a replay is confirmed, the game page shows the briefing card and then part 1, without the journey.

### 9.3 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()`, it opens the Street Studio; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the green scene and calls `askReplay()`.
2. Otherwise, if `endingWaits('roads')`, it calls `closing()` as in section 7.3, which goes on from the stage that was reached.
3. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the green scene (or the car town scene, if this attempt is not complete) and `finishedChoices({ id: 'roads', D, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list of finished steps is 0 and `m.briefed()` is false. `onMap` shows the start screen of section 9.2.
4. Otherwise it shows the title or the start screen as now, with `offerStartHere()` before a title.

`?step=` for checking stays, and so do `speed`, `fx`, `plain`, `fps`, `alive` and `journey=off`.

### 9.4 The messages it hears

Beside the present `end` and `next`: `complete` (from `seg=goals`), `debriefed` and `asked` (from `seg=debrief`), and `left` (from the Street Studio). A part that was opened from a square answers `end` and `next` by going back to the start screen.

---

## 10. The reward pictures

New folder `city-streets/game/rewards/` with `shoot.html`, which builds each scene from the shared district and `redesign-the-street/street.js` and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T10).

- **`postcard.jpg`: "the family crosses their own street".** The green town at `better: 1`, a clear morning, the clock tower's figures at 8:00. The street is `['walking', 'trees', 'cars', 'bikes', 'bus', 'walking']` with a blue crossing at the middle place and the shelter beside it. The camera is the low view of the mission's ending (`finale()` in `redesign-the-street/part.js`, for this street and crossing): the family of three in the middle of the crossing, walking towards the camera with their arms up; the friend waving on the near pavement at the right; the green number 7 bus at its shelter behind them; two cyclists in the teal lane; the row of trees at the left; the clock tower in the upper right third with its whole clock. The sun comes from behind the camera's left shoulder, so the faces are lit. If the clock is cut off, the point the camera looks at is raised by up to 1.5 units; if that is not enough, the builder reports.
- **`cover-s.jpg`: car town.** The start screen's own scene and camera (`makeHome()` in the game page): Cross Street at 8:00 with all four lanes full and the family waiting on the pavement.
- **`fact.jpg`: the phantom traffic jam.** One straight road with two lanes seen from above and behind at about 55 degrees, green verges on both sides, no buildings. Fourteen cars (`car(k)` of `street.js`) drive to the right in the near lane: the four at the left and the four at the right are spaced 7 units apart, and the six in the middle are bunched 4.6 units apart, each with two small red blocks glowing at its back. Over the bunch, 3 units above the road, three flat pale chevrons point to the left, to show the wave moving backwards; ahead of each of the spaced cars lie two short pale dashes, to show that the cars move forwards. The far lane is empty. There are no words in the picture.
- **`badge.png`: the green bus at a bus stop.** The number 7 bus of `street.js` seen from the front and a little to its left, with a bus stop flag on a dark post beside its door, alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty.
- **`invite.jpg`: the walk to school.** The Street Studio's walk view on a sample world: the street `['walking', 'trees', 'bikes', 'bus', 'cars', 'walking']`, the red colour, bunting at all four places, two benches with a stroller sitting on one, three flower tubs, two street lamps, the bus at its shelter, three cyclists. The child with the yellow backpack and the friend are in the left third, seen from behind and a little to the side, half turned to each other; the clock tower is ahead with its figures at 8:30.

---

## 11. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. Port numbers for new scripts are 9560 to 9569.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | The Street Studio's build view with the "Lanes" tools open: the six spaces whole, the three tab buttons, six tools in two rows, "Walk to school", the leave button, and "Undo" and "Start again" in the top right corner, with nothing over the street. |
| T2 | The walk view, as section 8.2 says. |
| T3 | The start screen with three parts played: three yellow ticked squares, four plain numbers, "Carry on", and the small buttons with "My discoveries". |
| T4 | The briefing card over car town, with no band, title or squares. |
| T5 | The green scene with the three choices over it. |
| T6 | A discovery's slip in Traffic Detective inside the game page, clear of the round corner button. |
| T7 | The three shelter places glowing on a kept street, with their plates, clear of the three crossing places. |
| T8 | A strip's description in the band while a strip is selected, with the band at 244 pixels. |
| T9 | The end of the goals piece: the goals on the bridge, the gate up, the buses still there, and the one button. |
| T10 | One of each reward picture. |
| T11 | "Keep a street" with a speaker button on each card and every title whole. |

**Each part's own `play.mjs`** still passes, and prints at its end the ids of the discoveries that its sample path earned. The sample paths must earn: Traffic Detective all three; Plan the Bus Route all three; Redesign the Street `street.strip` and `street.florence`; The Shuttle Test all three; Morning Rush `rush.gate` and `rush.nights`. `redesign-the-street/play.mjs` places the shelter. `morning-rush/play.mjs --again` also earns `rush.again`.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the journey, the briefing card, the six parts, the goals piece, the invitation, three changes in the Street Studio, one walk to school, the leave button, the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell, and the three choices. `game/careless.mjs` clicks through and must end with a whole reveal that has no stamp. `game/debrief-check.mjs` opens `closing.html?seg=debrief`.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100, and the two paths above end at 85 and at 25.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. Leaving during the Street Studio by the corner button and opening the game again goes to the debrief, and "Continue Creating" then opens the studio with the saved world.
4. Leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal.
5. A replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the creative world; the question about replacing the world shows, and each answer does what it says.
6. `?open=create` and `?open=replay` do what section 9.3 says.
7. A part played again from its square earns nothing twice and does not change the list of finished steps.
8. The Street Studio: every tool places and takes back; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; the walk can be left at any moment.
9. No page shows an id beginning `R-`, `D-`, `S-`, `L-`, `C-`, `E-` or `W-`, the word "points", a figure for discoveries, a padlock, or a sentence saying that Florence can be wrong.
10. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for City Streets has not changed.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether the Street Studio holds a child for nine minutes can only be seen with children.

---

## 12. The order and the size of the building work

Five builders can work at the same time, because no two change the same file. The messages between the pages and the ids of the discoveries are fixed by this plan, so nobody waits for another's code, with the one exception named under builder C.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The first three pages | `district/discoveries.js` (new, written first, on the first day), `opening-and-recap/opening.js` and `index.html`, `traffic-detective/`, `build-the-network/` | The ledger's file; the glass in three pages; six discoveries; the opening's new first sentence; the speaker button on the opening's result cards; the two play scripts. T6. | Small |
| B. The last three mini-games | `redesign-the-street/`, `shuttle-test/`, `morning-rush/` | The `stopX` option in `street.js` first, on the first day; the strip descriptions; the shelter step, the friend's walk and `streetMore`; nine discoveries; the speaker buttons; the three play scripts. T7, T8, T11. | Medium |
| C. The Street Studio | `street-studio/` (new) | Everything in section 8, with its own `play.mjs`. It begins with T1 and T2 and the tools for lanes and extras, and takes the shelter tool when builder B's `stopX` option is there. | Large |
| D. The ending and the pictures | `opening-and-recap/closing.js`, `closing.html`, `opening-and-recap/play.mjs`, `game/rewards/` (new), `game/rewards-data.js` (new) | The three pieces of the closing page and their messages; the five reward pictures and their small copies. T9, T10. The invitation's picture is taken last, when the studio's walk view exists. | Medium |
| E. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `careless.mjs`, `debrief-check.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 4, 7.3 and 9. It writes against this plan from the first day, with stand-in pages that only send the messages, and joins the real pages as they arrive. T3, T4, T5. The whole plays and the check script come last. | Medium |

After the five have finished: one whole play at both sizes, the careless play, `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them. `games/ecotown/build.mjs` must copy `concepts/city-streets/street-studio/` and `game/rewards/` to the built site; that file is not a builder's of this plan, so the main session adds the folder name to its list for City Streets.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure, and none may say "swipe", "points", "score", "locked" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's briefing, badge title and career sentence are used word for word and are not listed.

**The rewards** (ids of the shared plan's section 11).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of City Streets, about streets that work for everyone | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: found out what different people needed, and chose goals for the whole town. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Phantom Traffic Jam" | 5 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 437), proofread: a jam can appear with no accident; one driver brakes, the next brakes a little harder, and a wave of slowing cars travels backwards while the cars move forwards | 40 to 60 words |
| `R-invite` | Florence's band on the invitation | That Cross Street is the child's own now, to change and decorate as they like, and that nothing here is tested | 25 words |
| `R-challenge` | Under the invitation's picture | The brief's optional challenge: design a street where a child can get to school safely. An idea to try, not a task. | 20 words |

**The fifteen discoveries.** One sentence each, in the past tense, beginning "You", for the slip and the book. 14 words at most.

| Id | What it must say |
|---|---|
| `D-detective.journeys` | You followed two people and saw where each journey went wrong |
| `D-detective.words` | You asked Florence to count two different things and compared the counts |
| `D-detective.people` | You found where people were waiting and asked for the people to be counted |
| `D-route.people` | You found out where three people needed to go before planning a route |
| `D-route.second` | You tried a route with different stops |
| `D-route.better` | You moved a stop and someone who missed the bell got there on time |
| `D-street.strip` | You looked at what two strips do before laying them |
| `D-street.florence` | You compared your own street with a street arranged for one goal |
| `D-street.revise` | You changed the street after seeing what it gave up, and one check got better |
| `D-shuttle.condition` | You tested the shuttle in a situation it had not been tested in |
| `D-shuttle.set` | You looked at what a practice set holds before choosing it |
| `D-shuttle.retest` | You chose practice that matched the test, and tested again |
| `D-rush.gate` | You looked at all three things that can change at the park gate |
| `D-rush.again` | You tried a different change and compared what happened |
| `D-rush.nights` | You changed the plan for the concert night, and more went well than on Friday |

**The start and the opening.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `S-title-say` | Florence's band on the start screen, before "Start" | One sentence that says this is City Streets, a town full of cars, and invites the child to start. No "welcome", because the briefing follows. | 18 words |
| `S-open-first` | The opening's first sentence in Florence's band | That this is the first bus of the morning into the town. No "welcome". | 14 words |

**Redesign the Street.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `L-strip-cars` | Florence's band, a car lane selected | A car lane carries people in cars; more car lanes mean more pollution and a longer wait to cross | 22 words |
| `L-strip-bus` | The bus lane selected | A bus lane gives the bus its own way; beside a pavement it gets a bus stop | 22 words |
| `L-strip-bikes` | The cycle lane selected | A cycle lane carries people on bicycles and makes no pollution | 18 words |
| `L-strip-walking` | A pavement selected | A pavement is where people walk and reach the shop doors | 18 words |
| `L-strip-trees` | The trees selected | Trees take a little pollution out of the air; beside a pavement they give shade and benches | 22 words |
| `L-strip-parking` | The parking selected | Parking gives the delivery van somewhere to stop, so it does not block a lane | 22 words |
| `L-shelter-say` | Florence's band, the shelter step | That the bus needs a shelter, and the child clicks one of the three glowing places for it | 22 words |
| `L-shelter-here` | The plate at each shelter place | A short question, in the form of the existing "Cross here?" | 3 words |
| `L-friend-near` | Florence's band in the ending | That the friend got off the number 7 at the shelter, right beside the crossing | 18 words |
| `L-friend-far` | Florence's band in the ending | That the friend got off the number 7 at the shelter and walked along the pavement to the crossing | 20 words |

**The Street Studio.** The names of the six strips, "n left" and `hintNoStop` are the existing words of Redesign the Street.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-tab-lanes`, `C-tab-crossing`, `C-tab-extras` | The three tab buttons | Lanes; Crossing and bus stop; Decorations | 4 words each |
| `C-tool-crossing`, `C-tool-shelter` | Two tools | Crossing; Bus shelter | 2 words each |
| `C-deco-bench`, `C-deco-tub`, `C-deco-lamp`, `C-deco-tree`, `C-deco-stand`, `C-deco-bunting` | Six tools | Bench; Flower tub; Street lamp; Young tree; Bicycle stand; Bunting | 2 words each |
| `C-walk` | The button | Walk to school | 3 words |
| `C-walk-back` | The button during the walk | Back to building | 3 words |
| `C-sign-school` | The signpost at the east end | School | 1 word |
| `C-say-open` | Florence's band when the studio opens | That the child can change anything on the street, and that the traffic and the people will use it as it is | 25 words |
| `C-say-tool` | Florence's band while a tool is selected | Click a glowing place to put it there | 12 words |
| `C-say-walk` | Florence's band when the walk begins | That two children are walking to school along the child's street. Nothing about whether the street is good. | 16 words |
| `C-say-arrive` | Florence's band at the signpost | That they are at school, and the child can go on building | 14 words |

**The ending.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `E-goals-done` | The button when the goals are on the bridge | Go on | 3 words |
| `E-after-questions` | The button after the three questions | Go on | 3 words |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **The three mini-games keep the names the child sees now** ("Plan the Bus Route", "Redesign the Street", "The Shuttle Test"), not the brief's "Build the Bus Network", "Street Tetris" and "Self-driving Shuttle". They are the owner's revised words, and "Tetris" is another company's trade mark.
2. **City Streets gets the discovery glass, the badge, the postcard and the stamp.** This overrules the owner's decision of 30 November that the game has no badges and no Evidence Points, as the shared plan's decision 5 already says.
3. **No new final challenge is built.** The Goal board moves forward to stand straight after Morning Rush, and the mission is complete when the child's goals are on the bridge. A second run of the whole district under the child's three goals would be a truer reading of the brief; it would be a large new build with a new model, and it would repeat Morning Rush.
4. **In Morning Rush, Florence's change still builds itself.** The brief says the child places it; the built part took that click out because it decided nothing.
5. **The Goal board now comes before the debrief and the questions,** as the brief's handoff says. Florence's first question still looks ahead to the goals in its reply ("After my questions you can give the town more than one goal"); the writer should be asked to change that reply's last sentence, which this plan does not list because the reply belongs to `QUIZ-WORDS.md`.
6. **The child places the bus shelter as well as the crossing,** as the brief says, and still chooses its colour. The friend's short or long walk is the only consequence; it changes no check.
7. **The journey from Eco Town plays in the first attempt only,** and the briefing card follows it.
8. **The Street Studio starts from the child's own kept street,** so a replay asks whether to keep the earlier studio street or start from the new one.
9. **The studio keeps the mission's stock of strips** (four car lanes, two pavements, one each of the rest), because the street model and the traffic are only true for those. A child cannot lay six cycle lanes.
10. **The studio has no morning and evening switch and no counts of people.** Lighting belongs to the brief's game 1, and any count would turn free play into a result.
11. **The walk to school is the optional challenge's only answer.** The child sees the walk; nothing marks the street as safe or not safe.
12. **The postcard is one ready-made picture for every child,** not a picture of the child's own street. The child's own street is the Street Studio. A postcard made from the child's street would need the street built a second time inside the game page.
13. **A finished part can be played again from its square on the start screen,** as the brief's section 5 asks, and playing it again can change what the later parts and the debrief read.
14. **The start screen turns green once the mission is complete** in this attempt, and is car town again at the start of a replay.
15. **Two discoveries can be earned without much thought** (`detective.journeys` and `route.people`), because the brief words them as simple inspections. A child who clicks through still ends far below the stamp.
16. **The badge's picture is the green bus at a bus stop,** and its edge is the game's teal.

## What was and was not checked for this plan

Read for it: the brief's catalogue rules and its record of game 2; the shared plan, whole; the two audits; the READMEs of `explorer/` and `discovery/`; the game page's code; the notes of all six parts and of the joined game; the code of Redesign the Street, its model and the exports of its `street.js`; the steps of Plan the Bus Route, The Shuttle Test and the closing; the pin and count steps of Traffic Detective; the gate and compare steps of Morning Rush; and the contact sheets of the whole game and of Redesign the Street.

Not done: no picture was rendered and no page was opened. The cameras and sizes of the Street Studio, the three shelter places, the green scene and the reward pictures are figures on paper, each with a test picture named above. The code of `makeSim()` was read only at its head, so the builder of the studio may find that the traffic needs a full street in a way this plan did not foresee, and reports it. Whether the shared sheets show above the game page's frame was not tried; this plan avoids the question by taking the frame away before each of them. The sample paths' sums of 85 and 25 are worked out from the code as read, not run.
