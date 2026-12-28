# Operation Surprise and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Operation Surprise, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 9 runs from line 1333 to line 1468. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/operation-surprise.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size, place and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture and the plan gives no limit to move it within, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. In this game the machine that collects clues, joins them, guesses the secret and says it aloud is Nook, the house's own system, and never Florence; wherever the brief's record says "Florence" for that machine, the game says "Nook". The game is played with a mouse on a laptop screen, at 1280 by 720 and 1366 by 768. No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on Operation Surprise that stay**, because the brief does not speak against them: the name Operation Surprise; the child sees "SURPRISE!" close up inside the Sun Room at the end of Surprise Countdown; the house map changes its light through the day and ends at night with the Sun Room lit; the three questions with "Give me a hint"; the one round map button; and the words as the writer wrote them.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`; a path that begins `house/`, `levels/` or `game/` is under `operation-surprise/`. "The game page" is `game/game.js` with `index.html`. "The record" is `opsurprise.v1`. "The list" is `opsurprise.game.v1`. "The Sun Room view" is the camera and the standing places that level 5 keeps in `SUNSET` in `levels/5-surprise-countdown/level.js`. "The night map" is the house map as it looks when every level is done.

**Two stages.** Stage 1, "rewards and ending", is sections 2 to 7 and 9 to 11 without the creative play. It can be released by itself. Stage 2 is the creative play of section 8 and the two small changes to discoveries in section 3. Section 12 says who builds what.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| 1. Cake Smuggler | `levels/1-cake-smuggler/` | It already is the record's mini-game: three routes with three different kinds of play, Sensor Vision, the cake's sugar flowers, Nook's hat and a result card for each route tried. It stays. One discovery's trigger is tightened in stage 2 (section 3). |
| 2. Guest Pass Dash | `levels/2-guest-pass-dash/` | It already is the record's mini-game: bands of three widths and three lengths dragged onto six visitors, then the afternoon runs. It stays. One discovery's trigger is tightened in stage 2. |
| 3. Florence's Clue Chain | `levels/3-nooks-clue-chain/`, shown as "Nook's Clue Chain" | It already is the record's mini-game, with Nook as the guesser. It stays, unchanged. |
| 4. Secret Spill! | `levels/4-secret-spill/` | It already is the record's mini-game. It stays, unchanged. |
| 5. Surprise Countdown | `levels/5-surprise-countdown/` | It already is the record's mini-game. It stays, unchanged. |
| Final challenge | The same level 5 | The record's final challenge describes the same countdown as mini-game 5, and the built game treats level 5 as both. Nothing new is built. The mission is complete when the child keeps a half hour (section 6.1). |
| Creative exploration, "Surprise Party Studio" | Nothing | It is built new in stage 2, in a new folder `levels/7-party-studio/`, from the shared house, the people, the party things, Nook's hat and the clue cards that exist (section 8). |
| Mission debrief and the three recap prompts | The clipboard and the three questions in `levels/6-surprise/` | They already meet the record. They stay, and the level is cut into pieces so that the ending runs in the brief's order (section 6). |
| Opening and closing (not mini-games) | `levels/0-opening/`, `levels/6-surprise/` | They stay. The opening gains the briefing card; the closing loses the fact card. |

Where the built game does not meet the record, said plainly:

- **Nook, not Florence.** The record's "Florence's Clue Chain", "Florence's Party Probability" and "How could Florence infer a secret?" are Nook's in the game. This is the owner's rule and not a fault (decision 1).
- **Sensor Vision is pressed on and off, not held.** The record says "Hold a button". It stays a button that is pressed on and pressed off (decision 2).
- **Party Probability is a count of clue cards.** The record's meter is Nook's party hat, whose stripes fill with clue cards, with the words "Nook tells Dad at 12". Cake Condition is the ten sugar flowers, and Party Readiness is Juno's list. No fourth meter is added (decision 3).
- **The kitchen has no separate "kitchen assistant", and the garden has no "uneven paths" or "gusting garden systems".** The kitchen has four machines and the garden has four dangers; each route already has its own kind of play and its own trade-off. Nothing is added (decision 4).
- **Whether Cake Smuggler's result cards set the times of the routes side by side was not checked by the audit or by this plan.** If they do not, nothing is changed; the cards compare sugar flowers and clues, which is the trade-off of the mini-game.
- **In Guest Pass Dash the visitors wait on the porch while bands are given, and the doors answer the bands** instead of being given passes of their own. That stays.
- **Four discoveries are not quite the record's.** Section 3 says which, and what is and is not changed.
- **The closing has one step the record does not have:** the child chooses whether Nook forgets or keeps today's clues. It stays (decision 6).

---

## 2. The catalogue entry and the data

The game's id is `surp` and its prefix is `opsurprise`, as `explorer/catalogue.js` already has them. The list stays an array of level numbers from 0 to 6, and the game still counts as finished when the list holds 6, because the start page and the maps read that.

New file `game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'surp',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'privacy-protector', title: 'Privacy Protector',
    career: 'Privacy engineers design technology that helps people keep their personal information safe.',
    colour: '#c43a5a', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Privacy and consent',
  briefing: 'You’re planning a surprise party in Florence’s smart house! She can help with the preparations, but some information needs to stay secret. Can you get everything ready without spoiling the surprise?',
  creative: { key: 'opsurprise.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: false },
};
export const KEYS = ['opsurprise.v1', 'opsurprise.game.v1'];   // what a replay clears; the quiz answers and the clue choice are inside opsurprise.v1
export const NAMES = ['', 'Cake Smuggler', 'Guest Pass Dash', 'Nook’s Clue Chain', 'Secret Spill!', 'Surprise Countdown', ''];
```

The badge's title, the career sentence and the briefing are the brief's, word for word. The badge's edge is `#c43a5a`, the pink-red of Nook's threads and clue marbles (it is the darker circle of the "chain" picture in Juno's list in the game page). The concept label on the screen comes from `explorer/words.js` (`W-concept-surp`), which already holds the writer's "Privacy and asking permission"; `concept` here is only the brief's label for where the shared code has none. `NAMES` replaces `LEVEL_NAMES` of `house/discoveries.js` wherever the game page gives names to the shared code; `LEVEL_NAMES` stays exported for the levels.

In stage 1 the `creative` entry is written as above, but nothing opens it.

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger exists in `house/discoveries.js` with the key `opsurprise.discovery.v1`: three events for each of the five mini-games, worth 5, 5 and 10, which is 100. The ids, the points and the kinds stay exactly as they are, so that what a child has already found on a device is still understood. The child never sees a figure or the word "points".

**Changes to `house/discoveries.js` (stage 1).**

- The `card` entry, the envelope drawing `ENVELOPE` and the four words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard` are removed. The fact is now on the postcard.
- `ev()` no longer gives an event a `clue`. The sentences D1c to D15c in `house/discovery-words.js` are left in that file and are no longer read.
- The words `glassSays`, `myDiscoveries`, `bookTitle` and `closeBook` stay.

**The events and their triggers, as built.** `at` and the moment are as in the code today unless a row says "changed".

| Id | Points, kind | The record's line | The first-time action and the state needed |
|---|---|---|---|
| `cake.eyes` | 5, notice | Inspect what data the house wants to use | With Sensor Vision on, the child has opened the cards of three devices that lie on at least two of the three ways. |
| `cake.ways` | 5, test | Compare a privacy-intrusive and a privacy-conscious route | **Changed in stage 2.** The result of a second, different way is on the screen, and the two ways' results differ in the number of clues that Nook was given. Today any second way counts. |
| `cake.careful` | 10, improve | Choose a workable route that protects people's information and explain the compromise | A run ends with no clue or one clue and at least seven sugar flowers. |
| `pass.needs` | 5, notice | Inspect access need | The child has asked a third visitor what they came for. |
| `pass.trails` | 5, test | Compare narrow and broad pass | **Changed in stage 2.** After a result, the child has lit and read the trails of two visitors who wore bands of different widths in that try. Today any two visitors count. |
| `pass.fits` | 10, improve | Correct over- or under-permission effect | A visitor who had a fault before has none now. |
| `chain.trace` | 5, notice | Inspect chain | The child has traced a third marble back to its device. |
| `chain.pan` | 5, test | Compare alternatives | A run with at least one part fitted is on the screen, and the child has clicked a marble or a stopped porthole. |
| `chain.quiet` | 10, improve | Reduce unnecessary clue while task works | The bell does not ring and all five jobs still work. |
| `spill.both` | 5, notice | Inspect path | The child has opened both devices' cards at a fork of the thread before choosing. |
| `spill.tags` | 5, test | Compare leak sources | The child has heard two different greetings to the same person after changing a tag or the dial. |
| `spill.job` | 10, improve | Repair context or permission and verify | A result shows nobody embarrassed, both devices still working and Dad greeted. |
| `count.cards` | 5, notice | Inspect signals | With Sensor Vision on, the child has opened a third device card before the clock starts. |
| `count.other` | 5, test | Compare interventions | The child has opened a second of the four result pictures. |
| `count.surprise` | 10, improve | Complete party below reveal threshold | A run ends in the full surprise. |

**Where an event is still not the record's, and is left so** (decision 5).

- `cake.careful` asks for no explanation from the child. The child's compromise is said back to them by the slip's sentence and by the result card; a step in which a child of this age explains in words is not added.
- `spill.both` is given for looking at both possible sources at a fork, which is nearer to the record's "compare leak sources" than to "inspect path", and `spill.tags` compares two repairs and not two sources. Following the thread is something every child must do to go on, so a discovery for it would be given for nothing. Both stay as built.

**The two changes of stage 2, exactly.**

- `levels/1-cake-smuggler/level.js`, at the line that awards `cake.ways`: the condition "two or more ways have a result" gains "and the latest results of two of those ways have different numbers of clues".
- `levels/2-guest-pass-dash/level.js`, at the line that awards `pass.trails`: the condition "two trails are lit" gains "and the two visitors whose trails are lit wore bands of different widths in the try on show". If they wore the same width, nothing is awarded and the discovery waits for another pair or another try.

**The sums.** By the code as read, a child who looks, asks and tries again where a level invites it can earn every event, and the built sample path of `game/play.mjs` is expected to earn at least 75; the script prints the ids it earned, and `part2-check.mjs` (section 10) fails if they come to less than 75. A child who clicks through opens no three device cards, asks no three visitors and lights no trails, and can finish the mission with the postcard and the badge. Nothing in the game waits for a discovery. These sums are worked out from the code and were not run.

Each level's page keeps its glass and its `found()` calls as they are. The studio and the pieces of the ending never call `glass()`.

---

## 4. The briefing and the opening of the game

The order when a first attempt begins is: the offer of Game 0, the title with "Start", the world map, the ride in the bakery's van, the briefing card over the house, and then the porch scene with Dad, Juno and Nook as now.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads the record or the list. The lines that read them at the top of `game.js` move below that wait.
2. Before it opens the opening for an attempt in which nothing has been played (the list is empty and `m.briefed()` is false), the game page calls `await offerStartHere({ name: 'Operation Surprise', then: location.href })`.
3. **The title, the world map and the ride** stay exactly as they are, inside `levels/0-opening/`. Florence's sentences there stay.
4. **The briefing card** is shown by the opening itself, at the start of `arrival()`, before Florence's sentence "Here we are at my house…" and before Dad's scene: `await briefing({ id: 'surp', text: REWARDS.briefing })`, with `REWARDS` imported from `../../game/rewards-data.js`. The picture behind it is the porch and the front of the house at 10:00, with the van at its stop, Juno on the porch, and nothing moving that can be pressed. While `<body>` carries `data-brief="on"`, the opening shows no pointing ring and no bubble, and Dad's scene does not begin. When the card's button is pressed, `arrival()` goes on as now. Test picture T4.
5. **On a replay the ride is left out.** The opening takes one new address setting, `journey=off`. With it, and with no `at`, the opening begins at `arrival()` on the porch, and it writes the record as a whole play does (today a start at `?at=arrive` writes nothing). The game page opens the opening with `journey=off` after a replay is confirmed. The briefing card shows again, because the new attempt has not been briefed.
6. A child who opens the game part-way through an attempt does not see the card again, because `briefing()` returns at once when `m.briefed()` is true. A child who left the opening before pressing the card's button meets the opening from its title again, as now, and then the card.

Nothing in the approved briefing says that Florence can be wrong, so it is used word for word.

---

## 5. What the levels gain, and what is taken away

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call. All three kinds of sheet below belong to the shared house, so one change reaches every level.

- The device card of Sensor Vision, in `house/vision.js`: `speakable()` is called on the card each time it is opened or its words are written again.
- The clue card that opens beside Nook's hat, in `house/hat.js`, the same way.
- The said slip, in `house/said.js`, each time `show()` writes its lines.
- Juno's party list on the house map, in the game page, once it holds at least one sentence.

If a speaker button covers a word on any of these (test picture T8), the sheet's words move right by 44 pixels or the sheet grows by 44 pixels in width; no word is shortened. Nothing else gets a button: the bubbles above heads are gone in seconds and their lines stay on the said slip; the tags, the timetable, the names of bands and the labels of result pictures are labels; every result's sentence is already in Florence's band; the question sheet and the clipboard get theirs from the shared debrief code.

**Taken away.**

- In `levels/6-surprise/level.js`: the step `fact()` with its two states `card` and `card-closed`, the import of `factCard` and `WORDS as DISC_WORDS`, and the entry for `card-closed` in the list of next presses. "Next" after the clue choice goes on to what section 6.2 says.
- In `house/discoveries.js`: what section 3 lists.
- In the game page: `disc.reset()` and the loop that forgets instruction pages in `newGame()`, both of which the shared replay now does; the `map: row` option that made the discovery module add its own button; and `forgetPages` from the imports.
- The game has no jobs screen, so none is removed.

---

## 6. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today the child goes back to the house map after level 5 and opens the party from its tag, and the party runs the candles, the debrief, the questions, the clue choice, the fact card and the last moment at the garden door.

### 6.1 The moment the final challenge ends

The final challenge ends when the child keeps a half hour in Surprise Countdown and the level sends `{ operationSurprise: 'end', part: '5-surprise-countdown' }`, which it does today in `keep()`. Every discovery of the level has been awarded by then. On that message, if `m.isComplete()` is false, the game page marks level 5 in the list as now and calls `m.complete(DISCOVERIES)`. Whatever ending the child kept (the full surprise, the quiet one, or the one in which Dad knew), the mission is complete (decision 7). Level 5's files are not changed.

When the game page opens level 5 in an attempt that is not yet complete, it gives the level's last button the words `E-count-on` in place of "Back to the map of the house", through the `next` setting that exists. When that button is pressed and the level sends `next`, the game page starts the ending (section 6.3). When level 5 is played again from its tag after the attempt is complete, the button says "Back to the map of the house" and returns to the map, as now.

### 6.2 The party level is cut into pieces

`levels/6-surprise/index.html` takes two new address settings. Without them the level plays as it does today, less the fact card, so that its own checks still pass and the tag on the house map still plays the whole party.

| Setting | What it plays | How it ends |
|---|---|---|
| `seg=debrief` | The candles and Dad's line, "See what happened", the Mission Debrief on Juno's clipboard with both its pages, then Florence's three questions, then Dad asking Nook what it found out, Nook's shelf of clue cards, and the choice "Forget today's clues" or "Keep them for now" with everything that follows each, exactly as now. | The page sends `{ operationSurprise: 'debriefed', part: '6-surprise' }` when the button "Florence's three questions" is pressed. After the clue choice, the "Next" that today leads to the fact card sends `{ operationSurprise: 'asked', part: '6-surprise' }` and does nothing else; the picture stays as it is until the game page takes the frame away. |
| `seg=debrief&from=questions` | The party posed at once (the candles out, everybody cheering, as `candles({ instant: true })` does), then the first question. | As above. |
| `seg=debrief&from=clues` | The party posed at once, then Dad asking Nook. | As above. |
| `seg=farewell` | The party posed at once, then the last moment as now: the camera turns to the garden door, the ship's horn, the light on the horizon, Teddy's and Juno's lines, Florence's last sentence, and "Finish". | It sends `end` when the step begins and `next` on "Finish", as now. |

- `from` is not the checking setting `at`: with `from` the level writes the record as a whole play does.
- In `seg=debrief` and `seg=farewell` the level does not call `glass()` and does not show its title a second time; the title "Surprise!" shows only at the start of `seg=debrief` without `from`, and in a play without `seg`.
- Florence's sentence "Thank you. Those were my three questions." stays where it is, at the start of Dad's question to Nook. If the child pressed "Skip the questions" it is not said; the band then begins with the next sentence it has today.
- The debrief keeps its three headings and its five evidence cards. Nothing in it changes because the fact card is gone.

### 6.3 The game page runs the ending

On `next` from level 5 in the attempt's first completion, and whenever `endingWaits('surp')` is true when the game opens, the game page calls:

```js
closing({ id: 'surp', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` (stage 2; in stage 1 this step is left out of `steps`, and the ending passes over it) opens `../levels/7-party-studio/index.html` in the frame and is over when that page sends `{ operationSurprise: 'left', part: '7-party-studio' }`. While the studio is open inside the ending, the round map button over the frame does the same as the studio's own leave button.
- `debrief()` opens `../levels/6-surprise/index.html?seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `seg=debrief&from=clues` when the record's `party.quiz` already holds answers, and `seg=debrief&from=questions` when it does not.
- `reveal()` takes the frame away, shows the night map (section 9.1) with nothing on it that can be pressed, and calls `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`.
- `farewell()` opens `../levels/6-surprise/index.html?seg=farewell` and is over at `next`. The list gains 6 at the level's `end`, as now. The game page then goes to the world map, as "Finish" does today (decision 8).

The round map button is hidden over the frame during the debrief, the questions and the farewell. The glass is hidden by the shared code.

**A device that finished the game before this work.** If the list holds 6 and `m.rewards()` is empty when the game opens, the game page calls `m.complete(DISCOVERIES)` and then shows the night map and the reveal by itself, and after it the three choices. If the list holds 5 and not 6 and `m.isComplete()` is false, it calls `m.complete(DISCOVERIES)` and starts the ending from its beginning. Such a child never loses a discovery: the ledger on the device is the one they filled.

---

## 7. The reward pictures

New folder `game/rewards/` with `shoot.html`, which builds each scene from the shared house and people (`house/house.js`, `house/folk.js`) and sets `window.shotReady`. It copies from level 5 the figures of the Sun Room view and the five boxes of the party cloth (`sunCloth`), because they are not exported; it changes no level. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T7).

- **`postcard.jpg`: "SURPRISE!", seen from the doorway.** The Sun Room at the party's hour (`HOURS.party`), dressed with `house.dress({ bunting: true, balloons: true, plates: true, lanterns: true, cake: 10, candles: true })` in teal, with the lanterns' lights at 3 and the warm lamp over the table as at level 5's shout. The eight people stand in level 5's two rows behind the long table in their shout poses with laughing faces and teal paper hats: Pia, Teddy, Juno and Leo in front, Granny Wren, Uncle Ravi, Aunt Mabel and Mr Okoro behind. The cloth hangs to the floor with its teal band, the chairs are away, and the cake with ten sugar flowers and five lit candles stands at the table's east end. The eye and the point it looks at are level 5's (`eye: [25.0, 25.4, 1.5]`, `at: [25.45, 33.0, 2.4]` in plan east, plan south and height), and the field of view is 40 in place of 31, because the postcard is taller for its width than the game's picture. The dark edge of the bookcase at the left is put out of sight. It must show all eight faces whole, each at least 80 pixels wide in the picture of 1120, the whole cake, at least four lanterns glowing, and night blue in the windows behind. If a face is cut, the field of view may rise to 44; if a balloon crosses a face, that balloon is hidden. There are no words, no hat of Nook's and no round window in the picture.
- **`cover-s.jpg`: Florence's house from the front garden in the morning.** The house map's own camera (`CAM` in the game page) at `HOURS.map`, the house opened as on the map, Juno on the porch, Teddy and Granny Wren where the map puts them, and no tags, ribbons, list or hat.
- **`fact.jpg`: the photograph with a secret.** A pale table top, `#fbf6ec`, seen from the front and a little above, in warm soft light, with nothing else. On it stands a printed photograph leaning back 12 degrees: a white card 3.2 wide and 2.4 high and 0.06 thick, with a picture inside its white border made of flat blocks: a sky-blue upper part, a green strip at the bottom, the three-tier pink and cream cake of `house/rooms.js` made small in the middle, and two round balloons, one teal and one cream. Behind the photograph, pulled out 1.3 to the right and 0.5 upwards so that about a third of it shows, stands a second card of the same size in cream, `#fdf6ea`, with a darker dashed edge. On the part that shows are a map pin 0.9 high (a ball of 0.5 in `#c43a5a` on a short dark stem above a flat pale ring) and, under it, three short grey bars of different lengths that stand for writing. A thin dashed line in `#c43a5a` runs from the pin to the photograph's corner. There are no words, no figures and no real place in the picture.
- **`badge.png`: the sealed cake box.** The tall white cake box of `levels/1-cake-smuggler/props.js` (`cakeBox()`), tied with a teal ribbon and bow, seen from the front, a little from its left and a little from above, alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty. If `cakeBox()` has no ribbon, the builder adds a cross of two teal bands 0.12 wide and a bow of two teal blocks on its lid, in `shoot.html` only.
- **`invite.jpg` (stage 2): the studio at its shout.** The Surprise Party Studio's own view (section 8.2) on a sample world: bunting in coral, balloons in violet at six of their places, all six lanterns lit, a cloth band in green, paper hats in teal on five of the eight people, every person in a different pose, the cake with ten flowers and five lit candles, and confetti in the four party colours in the air. There are no tools, no hat of Nook's and no words in the picture.

`postcard-s.jpg` is made from `postcard.jpg` with the same script.

---

## 8. The creative play: Surprise Party Studio (stage 2)

### 8.1 What it is

The Sun Room is the child's own to dress for a party, with nothing asked. The child hangs bunting, balloons and lanterns, sets the table, builds up the cake, chooses colours, decides who is at the party, gives people paper hats and poses, and chooses the music. One button turns the lights down and makes everybody duck behind the table and spring up with "SURPRISE!", as often as the child likes; the camera stands in the doorway, so the party surprises the child. On a third tab the child can also set five of the house's helpers, as in Surprise Countdown, and Nook's party hat shows the clue cards that Nook would collect with those settings. Nothing is counted, marked, timed or judged, and Florence gives no result.

It is cheap because the room, the people with their poses and hats, the party things, Nook's hat with its flying clue cards, the clue cards themselves, the cheer and the party tune all exist. It is a new page in `levels/7-party-studio/` (`index.html`, `level.js`, `level.css`, `core.js`, `play.mjs`) that imports the shared house and changes none of it and no other level. Where it needs something that a level keeps to itself (level 5's `SUNSET` figures, its party cloth, its `tone()`, `SFX.cheer` and `SFX.music`, and level 6's `confetti()`), it holds its own copy.

### 8.2 The place and the view

- **The room.** `buildHouse(s, { hour: HOURS.party, open: 'none', colour })` with the bookcase slid open, and `buildFolk(house.root, { colour })`. The chairs of the long table are away, the party cloth hangs to the floor on the table's north side and round its ends, and the cake stands at the table's east end, as in level 5's Sun Room view.
- **The view** is level 5's Sun Room view with a wider field: the same eye and the same point looked at, and a field of view of 38. It never moves. Test picture T1 must show: the long table's top edge between 60 and 72 per cent of the way down the picture; the eight standing places with every face whole and at least 70 pixels wide at 1280 by 720; the whole cake; and the windows to the garden behind. If a face is narrower than 70 pixels, the field of view goes down by steps of 1 to no less than 34.
- **The people** stand in level 5's two rows (`SUNSET.front` and `SUNSET.back`, with their heights). Dad and Mum are not in the studio.
- **The tool rail** stands on the left of the picture, over the dark side of the bookcase, from 12 to 176 pixels across and from 70 pixels down to 16 pixels above Florence's band. Nothing of the party lies behind it.
- **Florence's band** keeps the kit's height. Its tray holds, in an upper row, three small still yellow buttons that choose which tools the rail shows, `C-tab-decorate`, `C-tab-guests` and `C-tab-helpers` (the open one is pressed in, with a dark edge and no shadow), and in a lower row the button `C-surprise` and the shared leave button at the right end. If the two rows do not fit in the band at 1280 by 720 in T1, the builder reports.
- **"Undo" and "Start again"** stand side by side at the top of the picture, 12 pixels from the top, with their right edge 20 pixels left of Nook's hat.
- **Nook's hat** stands at the top right as in every level (`makeHat(view, { colour })`), with only the words "Nook has n clues." beside it (the hat's `home(true)`); the words about Dad are never shown here.

### 8.3 The "Decorate" tab

The rail shows seven tools, each a yellow button 152 wide and 44 high with a small picture and its name. The child selects a tool, the places where it can act glow as yellow rings, and the child clicks a ring. Clicking a ring that is already filled takes the thing away. Every change is one step for "Undo".

| Tool | The places | What a click does |
|---|---|---|
| `C-tool-balloon` | Ten places: four to the left of the family and six to the right, starting at plan east 20.0, 20.7, 21.3 and 21.9 and at 28.4, 29.0, 29.6, 30.2, 30.8 and 31.4, all at plan south 34.2, at heights 2.2, 2.9, 2.4, 3.1, 2.3, 3.0, 2.5, 3.2, 2.4 and 2.9. | A balloon appears on its string with a soft pop and bobs; every third one is cream and the others take the balloons' colour. |
| `C-tool-lantern` | The six lanterns of `house/rooms.js`, at their own places. | The lantern is hung and lit, or taken down; the lit ones light the room, as `api.lanternLights` does. |
| `C-tool-bunting` | The two strings of bunting, each with one ring at its middle. | The string is hung or taken down. |
| `C-tool-plates` | One ring on the table. | The ten plates are laid or cleared. |
| `C-tool-cake` | Two rings on the cake: one on its side and one on its top. | The ring on the side adds one sugar flower, and after ten the next click starts again from none. The ring on the top lights one more candle, and after five the next click starts again from none. |
| `C-tool-cloth` | None. | It only shows the colours, for the band of the tablecloth. |
| `C-tool-colour` row | Four round buttons, 32 pixels, in coral, teal, violet and green (`PARTY`), each with a dark ring, shown at the foot of the rail while the balloon, bunting or cloth tool is selected, with a tick on the chosen one. | The colour is set for every thing of that kind at once: all balloons, both strings of bunting, or the cloth's band. |

- A place whose ring would lie within 30 pixels of a face, or over the cake, in test picture T1 with all eight people in, is moved sideways by up to 0.6 units; if it still fails, it is left out, and the builder says which.
- The house builds its party things in one colour. The studio changes a kind's colour by setting the colour of that kind's own materials: it gives the balloons, the bunting and the cloth's band materials of their own when the page is built, so that changing one kind never changes another.
- The room's own balloons (`house.party.children[1]`) stay out of sight in the studio; the studio's ten balloons are its own, built like them.

### 8.4 The "Guests" tab

- **Eight round face buttons**, in two columns of four, each 56 pixels across with the person's drawn face (`faceSVG()` of `house/folk.js`) on a yellow button and the person's name under the pointer. A button whose person is in the room is pressed in. A click brings that person up from behind the table with the small spring of level 5's shout (0.35 seconds) and a happy sound, or sends them down behind it.
- **`C-tool-hat`**: a small round yellow button, 24 pixels, shows 14 pixels above the head of each person in the room; a click puts a paper hat on that person or takes it off (`p.hat(on, colour)`). While this tool is selected the four colour buttons show, and the colour is set for all hats at once.
- **`C-tool-pose`**: the same small buttons above the heads; a click moves that person to the next of five poses, in this order: `stand`, `up`, `wave`, `out`, `hold`, each with a laughing or grinning face except `stand`, which smiles.
- Juno keeps her clipboard in every pose, as the people's code gives it.

### 8.5 The "Helpers" tab

This is the brief's "optional fictional smart-home privacy configurations using prewritten clues". The rail shows five rows, one for each thing that Surprise Countdown lets the child set, in its order: the music, Peep the doorbell camera, the Sun Room's blinds, the power meter and the hall speaker. Each row is the thing's name in plain ink and, under it, its choices as small yellow buttons with exactly the words that level 5 uses for them (`THINGS` and the two states of the blinds' cord in `levels/5-surprise-countdown/level.js`); the chosen one is pressed in. No new words are written for them.

What each choice does, and nothing more:

| Thing | Choice | Clue cards in Nook's hat | What else happens |
|---|---|---|---|
| The music | Nook's speakers in every room | `music-everywhere` and `music-title` | The party tune plays clean. |
| | The Sun Room's old record player | none | The party tune plays with the record's crackle. |
| | No music | none | No tune. |
| Peep | Record who comes | `door-drone` | |
| | Ring the chime only | none | |
| | Switched off | none | |
| The blinds | Open | `glow-seen` | |
| | Closed | none | |
| The power meter | Measure every room | `power-room` | |
| | Measure the whole house only | none | |
| The hall speaker | Collect everything | `heard-surprise`, but only from the moment of the next shout | |
| | Collect only what the job needs | none | |
| | Switched off | none | |

- The hat always holds exactly the cards that the present choices give. When a choice adds a card, the card flies from the row to the hat in 1.5 seconds and opens beside it (`hat.card()`), with the device and the words of `CARDS` in `house/nook.js`. When a choice takes a card away, the hat drops it (`hat.drop()`) and its count goes down. A click on the hat looks through the cards it holds, one by one, as a click on Nook's hub does on the house map.
- With the hall speaker on "Collect everything", the card `heard-surprise` flies to the hat one second after the shout of section 8.6, and stays until the speaker's choice is changed.
- Nothing ever says that a number of cards is good or bad, and no setting changes the shout.
- The studio's world begins with every helper on its first choice in the table, so that the hat holds five cards when the studio is first opened, and the child who wants to can find out how to empty it.

### 8.6 The shout

One yellow button, `C-surprise`, stands in the band's tray. It has the travelling outline from the child's third change in a visit until it has been pressed once; before and after that, nothing in the studio has the travelling outline.

1. The rail, the tabs, "Undo" and "Start again" go out of sight. The room dims to the dark of level 5's hiding (the overlay at 0.55, the lanterns' lights at 0.5), the tune stops, and everybody in the room ducks behind the cloth; if Teddy is in the room, his hair and eyes show above the table.
2. After 1.6 seconds everybody springs up in 0.35 seconds into the pose and the hat the child gave them, the lit lanterns go back to full, "SURPRISE!" stands across the top of the picture in white with a dark edge, 76 pixels high (the word level 5 already uses), the cheer sounds, the tune starts again, and confetti in the four colours the child chose falls for 3 seconds.
3. Florence says `C-say-surprise`. After 3.5 seconds the word fades and the tools come back.

With nobody in the room, the lights, the word and the confetti still come, with the party popper and no cheer. The shout writes nothing and earns nothing, and it is not a step for "Undo". The button can be pressed again at once.

### 8.7 Florence, the frame and the buttons

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the studio's view.
- Florence's band says `C-say-open` when the studio opens, `C-say-tool` while a tool with rings is selected, `C-say-helpers` the first time in a visit that the "Helpers" tab is opened, and `C-say-surprise` after a shout. She says nothing else.
- `creativeFrame({ key: 'opsurprise.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every change of sections 8.3 to 8.5. `onLeave` sends `{ operationSurprise: 'left', part: '7-party-studio' }` to the game page.
- The studio has no glass and never calls `found()`. The things in the room still answer the pointer as toys, through `house/alive.js`.
- The game page plays none of its pieces of music while the studio is open (`MUSIC.levels[7]` is `null`), as for level 5, because the studio plays the party tune.

### 8.8 What is kept

The whole creative world is plain data under `opsurprise.creative.v1`:

```js
{ v: 1, colours: { balloons, bunting, cloth, hats },            // each 'coral' | 'teal' | 'violet' | 'green'
  balloons: [true or false, ten times], lanterns: [true or false, six times], bunting: [true or false, twice], plates: true or false,
  flowers: 0 to 10, candles: 0 to 5,
  guests: { juno: { in: true or false, hat: true or false, pose: 0 to 4 }, … for all eight },
  helpers: { music: 'speakers' | 'player' | 'none', peep: 'record' | 'chime' | 'off', blinds: 'open' | 'closed', meter: 'rooms' | 'house', speaker: 'open' | 'funnel' | 'cork' } }
```

`write(data)` builds the whole room from such data at once, and `read()` gives it back. The first world, and the world after "Start again", is: all four colours the party colour that the child chose in the opening (`colour` in the record, or teal when there is none); no balloons; no lanterns; both strings of bunting; the plates laid; five sugar flowers and no candles; all eight people in, without hats, in the pose `stand`; and the helpers as section 8.5 says. Whether `heard-surprise` is in the hat is not kept; it is out again at each visit.

The studio reads one colour from the mission and nothing of its result, so `fromMission` is false and no question is asked at the end of a replay (decision 10). The studio never writes to the record, the list, the ledger or the rewards.

### 8.9 Opening it

"Continue Creating" on the three choices, the Passport's `?open=create`, and the `creative` step of the ending all open `../levels/7-party-studio/index.html` in the game page's frame. It is level 7 in name only: it is not in `LEVELS`, it has no tag on the house map, and it never changes the list. Opened from the three choices or from the Passport, its leave button and the round map button bring the three choices back.

---

## 9. The game page

### 9.1 The night map

One new state of the house map, used behind the reveal, the three choices, "My Discoveries" and the replay question: the map's own scene and camera with the marks set as if the list held every level (`setMarks(map, rec, [0, 1, 2, 3, 4, 5, 6])`), so that it is night and the Sun Room is lit with the family in it; the tags and their ribbons, Juno's list, Nook's hat on the hub, the row of small buttons and the globe button are out of sight; Florence's band is empty; and nothing in the picture takes a press. Test picture T5.

### 9.2 The house map

- **The small buttons at the top right** are, in this order: "My discoveries" (the ledger's own word, shown only while `hasDiscoveries({ id: 'surp', D: DISCOVERIES })` is true), "Start a new game" (shown once anything has been played) and the music button. "My discoveries" calls `myDiscoveries({ id: 'surp', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'surp', D: DISCOVERIES, keys: KEYS, onReplay })`.
- **After a replay is confirmed,** from this button or from "Replay Mission", the game page empties its own copy of the list and opens the opening with `journey=off`.
- The tags, the glide to a finished level's place, Juno's list, Nook's hub and its cards, and the toys stay as they are. The tag "Surprise!" still opens the whole party without `seg`, and its "Finish" still goes to the world map.

### 9.3 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()` (stage 2), it opens the studio; when the child leaves it, the night map and the three choices show. With `?open=replay` and `m.everComplete()`, it shows the night map and calls `askReplay()`; if the child says no, the three choices show. In stage 1, `?open=create` is passed over.
2. Otherwise, the two cases of "a device that finished the game before this work" in section 6.3.
3. Otherwise, if `endingWaits('surp')`, it calls `closing()` as in section 6.3, which goes on from the stage that was reached.
4. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the night map and `finishedChoices({ id: 'surp', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that the list is empty and `m.briefed()` is false. `onMap` shows the house map of section 9.2 with every tag open. In stage 1 the button "Continue Creating" that `finishedChoices()` gives back is hidden, because nothing lies behind it yet (decision 11).
5. Otherwise it opens the opening or shows the house map as now, with `offerStartHere()` before a first title.

The checking settings `?map=`, `?step=`, `keep`, `stay`, `speed`, `fx` and `disc` stay. `?step=7` opens the studio.

### 9.4 The messages it hears

Beside the present `end` and `next`: `debriefed` and `asked` from the party level, and `left` from the studio. `window.game` gains `stage: () => m.stage()` and `ending: () => document.body.dataset.ending || null` for the play scripts.

---

## 10. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. New scripts use ports 9640 to 9649, after the builder has checked that no other folder's notes name them. Each run writes to a new pictures folder.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | The studio with the "Decorate" tab open and all eight people in: the conditions of section 8.2, the rail with seven tools and the colour row clear of every face, the two rows of the tray, "Undo" and "Start again" left of the hat, and the balloon tool's ten rings clear of faces and cake. |
| T2 | The studio at the shout: every face whole, "SURPRISE!" clear of every head and hat, confetti falling, no tools. |
| T3 | The "Helpers" tab: five rows whole in the rail at 1280 by 720 with every choice's words whole, and a clue card open beside the hat clear of "Undo" and "Start again". If the five rows do not fit the rail's height, the rail may grow to 220 pixels wide with the choices side by side; if that fails, the builder reports. |
| T4 | The briefing card over the porch at 10:00, with no band, no ring and no bubble, and Juno and the van in the picture beside or below the card. |
| T5 | The night map with the three choices over it, and the same with the reveal over it. |
| T6 | The end of Surprise Countdown with the button `E-count-on`, and the first picture of `seg=farewell`. |
| T7 | One of each reward picture. |
| T8 | A device card, a clue card beside the hat, the said slip and Juno's list, each with its speaker button and every word whole. |
| T9 | The "Guests" tab with the hat tool selected: eight face buttons, and a small button above each head clear of the bunting and of the other heads' buttons. |

**Each level's own `play.mjs`** still passes and prints at its end the ids of the discoveries that its sample path earned. The opening's play presses the briefing card's button, and has one more route, `--replay`, which opens with `journey=off` and proves that the record is written. The party's play gains the routes `--seg-debrief` (to `asked`, with both clue choices), `--from-questions`, `--from-clues` and `--seg-farewell`, and its whole route no longer waits for a card. In stage 2 the plays of Cake Smuggler and Guest Pass Dash prove the two changed triggers: each earns its discovery on its sample path, and each has one short route in which the old condition is met and the new one is not, where nothing is awarded.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the world map, the ride, the briefing card, the porch, levels 1 to 5, `E-count-on`, (stage 2: the invitation, three changes in the studio, one shout, the leave button,) the candles, the debrief, three answered questions, the clue choice, the reveal with the stamp and the turned postcard, the farewell, "Finish", the world map, and the game opened again with the three choices. Its route `--closings` no longer looks for a card lying face down and expects the replay question after "Start a new game". Its route `--careless` stays.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100, and the sample path of `game/play.mjs` earned at least 75 (read from that run's printed ids).
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. `m.complete()` is called at level 5's `end` and not before, and a level 5 played again from its tag afterwards changes neither the stamp nor the stage.
4. Leaving during the debrief comes back at the debrief; leaving during the questions comes back at the first question, or at Dad's question to Nook when the answers are already kept; leaving during the reveal comes back at the reveal. (Stage 2: leaving during the studio by the corner button and opening the game again goes to the debrief, and "Continue Creating" then opens the studio with the saved world.)
5. A replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and (stage 2) the creative world, shows the briefing card again and leaves out the ride.
6. `?open=replay` and (stage 2) `?open=create` do what section 9.3 says.
7. A device whose list holds 6 and that has no rewards gets the reveal and then the three choices; a device whose list holds 5 and not 6 starts the ending.
8. A level played again from its tag earns nothing twice.
9. Stage 2, the studio: every tool places and takes back; each colour changes only its own kind; each helper's choice puts exactly its cards in the hat; `heard-surprise` comes only after a shout with the speaker on its first choice; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; the shout can be pressed twice in a row.
10. No page shows an id beginning `R-`, `S-`, `E-`, `C-` or `W-`, the word "points", a figure for discoveries, a padlock, a card lying face down, or a sentence saying that Florence can be wrong.
11. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for Operation Surprise has not changed. `house/nook-check.mjs` must still print "all proved".

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. This machine draws one or two pictures a second, so a whole play takes more than an hour and a slow page is not a fault. Whether the studio holds a child for nine minutes can only be seen with children.

---

## 11. What is removed, in one list

- The fact card, its envelope picture, its title word W9 and its five sentences, from the ledger, the party level and the play scripts.
- Florence's sentence about a card lying face down.
- The clue lines of the fifteen discoveries (no longer read).
- "Start a new game" as a wipe without a question.
- The child's walk back to the house map between Surprise Countdown and the party, in an attempt's first completion.

Nothing else of the game is removed. The "forget or keep" choice, the journey, the house map and every level stay.

---

## 12. The order and the size of the building work

A builder changes only the files named for it. The messages between the pages and the ids are fixed by this plan, so nobody waits for another's code.

**Stage 1: rewards and ending.** Four builders can work at the same time.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The house and the opening | `house/discoveries.js`, `house/vision.js`, `house/hat.js`, `house/said.js`, `house/house.css`, `levels/0-opening/` | The ledger's clean-up (section 3); the three speaker buttons; the briefing card in the opening and `journey=off`; the opening's play. T4, T8 (the three sheets). | Small |
| B. The party level | `levels/6-surprise/` | The fact step taken out; `seg` and `from` with their messages (section 6.2); the level's play routes. T6 (second picture). | Medium |
| C. The reward pictures | `game/rewards/` (new), `game/rewards-data.js` (new) | `shoot.html` and the postcard, its small copy, the cover, the fact picture and the badge. T7. | Medium |
| D. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 4 (points 1, 2 and 5), 6.1, 6.3 and 9, with the `creative` step left out and "Continue Creating" hidden. It writes against this plan from the first day, with a stand-in page that only sends the party level's messages, and joins the real level when builder B has finished. The speaker button on Juno's list. T5, T6 (first picture), T8 (the list). The whole play and the check script come last. | Medium |

After the four have finished: one whole play at both sizes, `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them. Stage 1 can then be released by itself: every child gets the briefing, the ending in the brief's order without the creative play, the postcard, the badge with its career sentence, the stamp and the fact, "Replay Mission" and "My Discoveries".

**Stage 2: the creative play and the two triggers.** Three builders, at the same time.

| Builder | Files | Work | Size |
|---|---|---|---|
| E. The studio | `levels/7-party-studio/` (new) | Everything in section 8, with its own `play.mjs`. It begins with T1 and T2, then T9 and T3. | Large |
| F. Two triggers | `levels/1-cake-smuggler/level.js` and `play.mjs`, `levels/2-guest-pass-dash/level.js` and `play.mjs` | The two changes of section 3 and their play routes. | Small |
| D again. The game page | The files of builder D | The `creative` step, `?open=create`, `?step=7`, "Continue Creating" shown, `MUSIC.levels[7]`, the studio's part of `play.mjs` and of `part2-check.mjs`. It starts when T1 of the studio has passed. | Small |

Builder C takes `invite.jpg` last, when the studio's shout exists (the file is in C's folder; nobody else writes there).

`games/ecotown/build.mjs` must copy `operation-surprise/game/rewards/` and, in stage 2, `operation-surprise/levels/7-party-studio/` to the built site. That file belongs to no builder of this plan, so the main session checks that the whole `operation-surprise` folder is copied and adds what is missing.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure; the machine that collects and guesses is always Nook. None may say "swipe", "tap", "points", "score", "locked" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's briefing, badge title and career sentence are used word for word and are not listed. The words of the helpers' choices, the people's names, "SURPRISE!" and the names of the levels are the game's own and are not written again.

**The rewards** (stage 1; the ids of the shared plan's section 11).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Operation Surprise, about a surprise that was kept | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: got the party ready with the house's help, and decided what each helper was allowed to collect. Not how well, and nothing about whether Dad was surprised. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Photograph with a Secret" | 6 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 1465), proofread: a digital photograph can hold information that cannot be seen in the picture; some cameras save where the photograph was taken inside the file; this is called metadata; sharing a picture can mean sharing more than we realise | 40 to 60 words |

**The ending** (stage 1).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `E-count-on` | The last button of Surprise Countdown, the first time it is finished in an attempt | Go on. It must be right whether the studio or the party's candles come next. | 3 words |

**The creative play** (stage 2).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-invite` | Florence's band on the invitation | That the Sun Room is the child's own now, to dress for any party they like, and that nothing here is tested | 25 words |
| `R-challenge` | Under the invitation's picture | The brief's optional challenge: get a surprise ready while the house collects only what it needs. An idea to try, not a task; Nook's hat shows what is collected. | 22 words |
| `C-tab-decorate`, `C-tab-guests`, `C-tab-helpers` | The three tab buttons | The names of the three sets of tools: decorations, the people at the party, the house's helpers | 2 words each |
| `C-tool-balloon`, `C-tool-lantern`, `C-tool-bunting`, `C-tool-plates`, `C-tool-cake`, `C-tool-cloth` | The six tool buttons of the first tab | The thing's plain name: a balloon, a lantern, bunting, plates, the cake, the tablecloth | 2 words each |
| `C-tool-hat`, `C-tool-pose` | The two tool buttons of the second tab | A paper hat; a pose (a word a child of eight knows for how somebody stands) | 2 words each |
| `C-surprise` | The big button in the tray | Turn the lights down and shout the surprise | 4 words |
| `C-say-open` | Florence's band when the studio opens | That the child can choose a tool at the left and click a yellow ring, and can press the surprise button whenever they like | 25 words |
| `C-say-tool` | Florence's band while a tool with rings is selected | Click a yellow ring to put the thing there, and click it again to take it away | 18 words |
| `C-say-helpers` | Florence's band, the first time the third tab is opened in a visit | That these are pretend settings for the house's helpers, and that Nook's hat shows the clues Nook would collect with them. No word about a right setting. | 28 words |
| `C-say-surprise` | Florence's band after a shout | A glad sentence about the party the child made. Nothing about how good it is, and nothing about clues. | 16 words |

Not listed, because other files hold them: the fifteen discoveries' sentences (written, in `house/discovery-words.js`); the shared words of the reveal, the three choices, the invitation's button, "Undo", "Start again" and the leave button (in `explorer/words.js`).

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **Nook stays the machine that collects, guesses and spills, and mini-game 3 keeps the name "Nook's Clue Chain".** The brief names Florence. This is the owner's rule that Florence is never wrong, applied as the built game applies it.
2. **Sensor Vision stays a button pressed on and off.** The brief says it is held. Holding a mouse button while moving the pointer to read a card is hard for a child of eight, and every level's instructions and play are built on the press.
3. **Party Probability stays Nook's hat with its count of clue cards and "Nook tells Dad at 12".** A count of cards that the child can read one by one shows why Nook guesses; a percentage would not.
4. **Nothing is added to the kitchen or the garden of Cake Smuggler** (no kitchen assistant, uneven paths or gusts), because each route already has its own play and its own trade-off.
5. **The fifteen discoveries keep their ids and points, and only two triggers are tightened.** Two events of Secret Spill! and the "explain the compromise" of Cake Smuggler stay a little different from the brief's lines, as section 3 says. Rewriting them would mean new steps inside two judged levels.
6. **The choice "Forget today's clues" or "Keep them for now" stays,** between the three questions and the reveal. The brief does not have it; it is the game's one decision about deleting data, and its confetti leads well into the postcard.
7. **The mission is complete when the child keeps any half hour,** also one in which Dad knew or something was missing. The brief's final challenge asks for a full surprise; the built game never fails a child, and the full surprise is rewarded by its discovery.
8. **"Finish" still goes to the world map,** and the three choices show when the game is next opened. The brief wants the three choices on a finished mission; they are there, one step later, and the journey on to Smart Port is kept.
9. **The Surprise Party Studio's shout surprises the child, not Dad.** The camera stands in the doorway, and Dad and Mum are not in the studio. It lets the child run a surprise as often as they like without any result to judge.
10. **The studio starts from a fixed room in the child's party colour, not from the result of the mission,** so no question about replacing it is asked after a replay. Starting from the child's own half hour would cost a second picture-maker and the question, for little gain: the child's cake and guests are one click away.
11. **In stage 1 "Continue Creating" is not shown,** because a button with nothing behind it is worse than two choices for a few weeks. If the owner would rather wait, stage 1 is simply not released before stage 2.
12. **The helpers' settings in the studio change only Nook's hat and the tune.** No setting can spoil the studio's surprise, and nothing says how many clue cards is good. The brief's optional challenge is an idea under the invitation and is never marked.
13. **The studio's helpers start on the choices that collect the most,** so that the hat holds five cards at first and there is something to find out. A child who never opens the third tab sees a hat with five clues and nothing more.
14. **The postcard is one ready-made picture for every child,** the shout in the Sun Room in teal, not a picture in the child's own party colour or with the child's own ending. A postcard made from the child's record would need the Sun Room built inside the game page.
15. **The badge's picture is the sealed cake box with its ribbon,** and its edge is Nook's pink-red. A camera with its eye shut was considered and was not chosen, because a camera on a badge can read as watching.
16. **A child who finished the game before this work gets the reveal at the next opening,** without playing anything again, and their stamp is settled from the discoveries they already have.
17. **The briefing card stands over the house after the ride,** and Florence's own sentences on the world map and at the house stay as they are.
18. **On a replay the title, the world map and the ride are left out,** as the shared plan says, and the game begins on the porch with the briefing card.

## What was and was not checked for this plan

Read for it: the brief's record of game 9; the shared plan, with its sections 1, 3, 5, 6, 8, 9, 10 and the head of 11 in full; the audit of this game; the READMEs of `explorer/` for the records, the rewards and read-aloud, and the heads of `closing.js`, `finished.js` and `catalogue.js`; the City Streets plan as the form to follow; the game page's code, whole; the house's README, its layout data, its party things in `rooms.js`, the ledger and the record; the party level's steps from the questions to the end, and its words; the opening's list of steps and its beginning; Surprise Countdown's things to set, its end step and its Sun Room view; the clue cards and `countdownRun()`; every line that awards a discovery; the notes of the joined game through round 4; and the contact sheet of the last play of levels 5 and 6, with two of its pictures at full size.

Not done: no picture was rendered and no page was opened. The studio's field of view, its rail, the ten balloon places, the small buttons above heads, the postcard's field of view and the fact picture are figures on paper, each with a test picture named above. The code of levels 1 to 4 was read only at the lines that award discoveries, so the exact names that builder F needs for "the number of clues of a way's latest result" and "the width of a visitor's band in a try" were not looked up. Whether the house's party things can be given materials of their own without changing `house/rooms.js` was not tried; the studio builds its own balloons and cloth, and for the bunting it sets the materials of the house's own bunting inside its own page. Whether the blinds of the Sun Room can be seen from the studio's view was not checked, and nothing depends on it. Whether the shared sheets show above the game page's frame was not tried; this plan avoids the question by taking the frame away before the reveal and the three choices. The sums of discoveries are worked out from the code as read, not run.
