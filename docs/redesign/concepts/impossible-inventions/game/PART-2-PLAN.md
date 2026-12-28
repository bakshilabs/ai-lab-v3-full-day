# Impossible Inventions and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Impossible Inventions, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 8 runs from line 1185 to line 1331. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/impossible-inventions.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size, place and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. The ideas in this game are made by Popper, the fair's idea machine, and every flaw in an idea is Popper's. The game is played with a mouse on a laptop screen, at 1280 by 720 and at 1366 by 768. No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on this game that stay**, because the brief does not speak against them: the ride from Festival Frenzy on the Bubble Trike, the yard map with its banners and the marks of the child's work, the three questions as they were redesigned on 14 December, the rosette with words, the writer's words, the round map button, and the repairs of the four proud rounds.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `impossible-inventions/game/game.js` with `index.html`. "A level" is one of the pages in `impossible-inventions/levels/` that the game page opens in a frame. "The record" is `inventions.v1`. "The yard" is `impossible-inventions/yard/`.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| The opening (not in the record) | `levels/0-opening/`, "A hat for a fish" | It stays. It gains the briefing card (section 4). |
| 1. Crazy Brief | `levels/1-crazy-brief/` | It already is the record's mini-game. It stays unchanged, apart from the ledger's words. |
| 2. Idea Storm | `levels/2-idea-storm/` | It already is the record's mini-game, with Popper in Florence's place. It stays, and gains one speaker button. |
| 3. Frankenstein Builder | `levels/3-frankenstein-builder/` | It already is the record's mini-game. It stays, with one change to when one discovery is given (section 3) and one speaker button. |
| 4. Crash Test | `levels/4-crash-test/` | It already is the record's mini-game. It stays, with one change to when one discovery is given (section 3) and one speaker button. |
| 5. Inventor Showdown | `levels/5-inventor-showdown/` | It already is the record's mini-game. It stays, and gains speaker buttons. |
| Final challenge | The ribbon defence and the rosette in Inventor Showdown, and the bedtime ride in `levels/6-prize-giving/` | Nothing new is built. The bedtime ride and the fair photograph become the last beat of the final challenge, and the mission is complete when the photograph has been taken (section 6). |
| Creative exploration, "Invention Workshop" | Nothing | It is built new, in a new folder `levels/7-invention-workshop/`, from the shed of Frankenstein Builder, the dome of Crash Test and the yard's eighteen parts (section 7). |

No mini-game is built new and none is rebuilt. Where the built game does not meet the record, said plainly:

- **The ideas are Popper's, not Florence's.** The record has the child judge "Florence's strange concepts", some of which "hide obvious practical flaws". That cannot be Florence under the owner's rule.
- **Crazy Brief has two reels and rule tickets, not three free decks.** The reels are the user and the need, and the tickets are the constraints, so the three decks are there. Only one pair on the reels is true (Pickle and the loft), so the child does not make up any brief they like, as the record's examples suggest. The record's later rounds with a budget or a material are not built; the one later constraint is the rain, which Crash Test adds to the brief.
- **Frankenstein Builder has no cost and no turning of parts.** A part costs weight and one of three brackets, the way up has a limit to what it can lift, and tags say how two parts get on. The child cannot carry every attractive part, which is the record's point. There are no prices, and parts snap into place without being turned (decisions 2 and 3).
- **Crash Test has four tests, not six.** The weigh-in is the record's overload, the ride with the egg is its drop, the wriggle is its shake and the rain is its soak. There is no heat test and no separate obstacle test (decision 4).
- **Inventor Showdown has no final score.** The rosette's words ("Made for Pickle", "Meets its brief", "Still in the workshop") stand for it. The three people who ask are always the same three (decision 5).
- **The recap prompts are not the record's three sentences.** The built questions ask about the same three ideas (constraints, what a test shows, which feedback matters) through the child's own evidence (decision 6).
- **The game is longer than the record's 45 minutes of core play.** Nothing is shortened (decision 12).

---

## 2. The catalogue entry and the data

The game's id is `inv` and its prefix is `inventions`, as `explorer/catalogue.js` already has them. The list of finished steps stays `inventions.game.v1` as `{ done: [...] }`, and the game is finished on the start page and the maps when the list holds 6, as now.

New file `impossible-inventions/game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'inv',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'inventor', title: 'Inventor',
    career: 'Product designers turn creative ideas into prototypes, test them and improve their designs.',
    colour: '#ef6a55', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Testing and improving ideas',
  briefing: /* R-briefing */ '',
  creative: { key: 'inventions.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: false },
};
export const KEYS = ['inventions.v1', 'inventions.game.v1'];   // what a replay clears; the quiz answers are inside inventions.v1
export const NAMES = ['A hat for a fish', 'Crazy Brief', 'Idea Storm', 'Frankenstein Builder', 'Crash Test', 'Inventor Showdown', 'The Prize-Giving'];
export const POSTCARD_KEY = 'inventions.postcard.v1';          // the child's own fair photograph; never in KEYS
```

The badge's title and the career sentence are the brief's, word for word. The badge's edge is the fair's coral, `#ef6a55` (`COL.paints.coral` in `yard/mats.js`). The concept label on the screen comes from `explorer/words.js` (`W-concept-inv`). The briefing is the writer's (decision 1).

After a replay is confirmed, the game page also removes `inventions.ride.seen` from the device and `inventions.build.stand` from the session, as `newGame()` does today.

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger stays `impossible-inventions/yard/discoveries.js` with its fifteen ids, its levels 1 to 5 and its points: three events in each mini-game, worth 5, 5 and 10, which is 20 for each mini-game and 100 in all. The child never sees a figure or the word "points". Four things change in the file:

1. The `card` entry and the picture `NOTE` are removed. The fact now lives on the postcard.
2. Every `clue` is removed, and so are the words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard`.
3. The `why` of `build.revise` and of `crash.test` are replaced by the writer's new sentences (`D-build.revise`, `D-crash.test`).
4. `yard/discoveries-check.mjs` is changed to match: fifteen events, 100 points, no clue and no card.

The record's fifteen events against the triggers, with the two that change:

| Id | Points, kind | The record's event | The trigger |
|---|---|---|---|
| `brief.need` | 5, notice | Identify the real need within an absurd request | As built. |
| `brief.compare` | 5, test | Compare two constraints | As built. |
| `brief.solvable` | 10, improve | Turn the brief into a specific problem worth solving | As built. |
| `storm.assume` | 5, notice | Inspect what the ideas assume | As built, with Popper's ideas. |
| `storm.combine` | 5, test | Combine or contrast two ideas | As built. |
| `storm.reject` | 10, improve | Reject an appealing idea because it fails an important constraint | As built. Every one of Popper's six ideas is drawn to look appealing, so no further test is added. |
| `build.inspect` | 5, notice | Check how parts interact | As built. |
| `build.test` | 5, test | Test a meaningful combination | As built. |
| `build.revise` | 10, improve | Revise after a conflict, cost or safety problem appears | **Changed.** It is given at a pull of the cord with a seat fitted, the first time one of these is true: a cross of an earlier try has gone in this try (as now, `gone && ST.tries.length > 1`); or the stand was too heavy at some moment since the last pull or since the level began (the state in which the level calls `Wd.setHeavy(true)`) and is not too heavy at this pull. It is no longer given for a first try that already has no cross. `at` stays the top of the stand. |
| `crash.inspect` | 5, notice | Inspect why the prototype fails | As built. |
| `crash.test` | 5, test | Test it under a different condition | **Changed.** It is given when the result of a second, different test is shown (two of the four kinds have at least one run), not when all four have run. `at` stays the gantry. |
| `crash.improve` | 10, improve | Improve the design based on the failure | As built. |
| `show.brief` | 5, notice | Compare the solution against the original brief | As built. |
| `show.alt` | 5, test | Compare it with a plausible alternative | As built. |
| `show.defend` | 10, improve | Defend the final design through evidence and trade-offs | As built. |

**The sums, to be proved by the check script of section 9.** Each level's own `play.mjs` prints at its end the ids that its sample path earned. The straight sample paths of the five levels must together earn 75 or more. The careless play of the whole game (`game/play.mjs --careless`, new) must end below 75 and still end with the postcard and the badge. If either sum fails, the builder reports and changes no trigger.

---

## 4. The briefing and the opening of the game

The order when a first attempt begins is: the offer of Game 0, the title with "Start", the world map, the ride on the Bubble Trike, the briefing card over the yard, and then Ms Fizz's welcome as now.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. Before it opens the opening for an attempt in which nothing has been played, the game page calls `await offerStartHere({ name: 'Impossible Inventions', then: location.href })`.
3. **The briefing card** is shown by the opening itself. In `levels/0-opening/level.js`, `arrival()` begins with `await briefing({ id: 'inv', text: REWARDS.briefing })`, after the ride has ended and the camera has come to rest in the yard, and before the bubble, the level's title and the first page. The card stands over the yard as the ride leaves it. While `<body>` carries `data-brief="on"`, the opening shows no bubble and no band, and its round map button is out of sight. Test picture T5.
4. Nothing else in the opening changes. Ms Fizz's "Welcome to the Impossible Inventions Fair!" stays, because she says it and the briefing does not welcome.
5. **A later attempt** leaves out the title, the world map and the ride: after a replay is confirmed, the game page opens the opening with `at=arrive`, and the briefing card shows there because the new attempt has not been briefed.
6. A click on the opening's banner on the yard map plays the ride again, as now (`at=ride`), and shows no card, because `m.briefed()` is true.

---

## 5. What the levels gain, and what is taken away

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call.

- Idea Storm: the opened small print of a ticket (the `.fold` of the ticket whose flap is lifted). The call is made each time a flap is lifted.
- Frankenstein Builder: the tag's card (`cardEl`, made in `openTag()`).
- Crash Test: the card that says what failed in the slow replay (`foundCard`).
- Inventor Showdown: each of the three request cards, once each when the cards are made.
- The Prize-Giving and the Invention Workshop: none of their own. The debrief board, the question sheet and the invitation get theirs from the shared code.

For each of these the builder takes one picture at 1280 by 720 with the button showing (test picture T8). If the button covers a word, the card's words move right by 44 pixels; if that cuts a word, the card grows wider.

Nothing else gets a button: the people's speech bubbles, the rule tickets, the names of parts, the weight dial and the rosette are labels or short speech.

**Taken away.**

- In the Prize-Giving: the fact card step (`showCard()` and the import of `factCard`), and the order of its steps (section 6).
- In the ledger: the card, the clues and the card's words (section 3).
- On the game page: `newGame()` as a plain wipe, its question `W.resetAsk` with its two buttons, and the `finished` option given to `discoveries()`. The shared `askReplay()` replaces them (section 8).
- The game has no jobs screen, so nothing of that kind is removed.

---

## 6. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today the Prize-Giving is one page that runs the bedtime ride, the debrief, the questions, the fact card, the fair photograph and good night.

### 6.1 The Prize-Giving page is cut into three pieces

`levels/6-prize-giving/index.html` takes one new address setting, `seg`. Without `seg` the page plays as it does today with the fact card left out (ride, debrief, questions, photograph, good night), writes no postcard and sends no `complete`, so that its own checks still pass and so that the level can be played again from its banner.

| `seg` | What it plays | How it ends |
|---|---|---|
| `ride` | Ms Fizz's opening, the lantern, and the bedtime ride, exactly as now. At the loft, where `W.lookBack` is held today, Florence's held sentence is `E-ride-bed` when the rider is Pickle; with Tin Pickle the held `W.notReady` stays. Then the camera goes to the photograph's view, Florence says the existing "Click the camera.", the child clicks the camera, and the photograph is taken with its cheer and its flash, as `photoStep()` and `takePhoto()` do today. The print is shown as today. | When the print is shown, the page keeps the photograph (section 6.2), writes `closing.photograph` as now, and sends `{ impossibleInventions: 'complete', part: '6-prize-giving' }`. The band then holds one yellow button, `E-ride-done`, with the travelling outline, which sends `{ impossibleInventions: 'next', part: '6-prize-giving', seg: 'ride' }`. |
| `debrief` | The fair stage at night. Florence's held sentence `W.lookBack`, then the Mission Debrief over its two pages and Florence's three questions, exactly as now. After the last answer or "Skip the questions", the band holds one yellow button, `E-after-questions`. | The page sends `{ impossibleInventions: 'debriefed', part: '6-prize-giving' }` when the button that opens the questions is pressed, and `{ impossibleInventions: 'asked', part: '6-prize-giving' }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question. |
| `farewell` | The photograph's view at night with the print of the child's photograph hung as in today's last picture (from `POSTCARD_KEY`, or from `closing.photograph`, or no print if neither is there), Juno's envelope and her words, Florence's "Good night, inventor…", and the existing button "Go to the world map". | The page sends `{ impossibleInventions: 'next', part: '6-prize-giving', seg: 'farewell' }` on the button. |

### 6.2 The child's own photograph is the postcard

At the flash in `seg=ride`, the page takes the picture a second time with `Wd.snap(840, 540)` and keeps it under `POSTCARD_KEY` as `{ v: 1, jpeg: <a JPEG of quality 0.8 as a data address>, rank }`, inside try. `rank` is 2 for the rosette "Made for Pickle", 1 for "Meets its brief" and 0 for "Still in the workshop". A kept photograph is replaced only when the new `rank` is the same or higher, so a replay that went less well never takes the earlier photograph away. A replay never clears this key.

At the reveal, the game page reads the key, draws the photograph into a canvas 1120 by 720 and gives that canvas as `picture`. If the key is missing or cannot be read, the ready-made `rewards/postcard.jpg` is used. The Passport always shows the ready-made `postcard-s.jpg`. Test picture T6.

### 6.3 The moment the final challenge ends

The final challenge is the ribbon defence in Inventor Showdown, and its last beat is the invention doing its job: the bedtime ride and the photograph. On the message `complete`, the game page adds 6 to the list of finished steps and calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp, and nothing found later in the attempt changes it. The child reaches this moment as now: Inventor Showdown ends, the yard map shows the invention on the tower, and the child clicks the banner of the Prize-Giving, which the game page opens with `seg=ride` while this attempt is not complete. Once this attempt is complete, that banner opens the page without `seg`.

### 6.4 The game page runs the ending

On the message `next` with `seg: 'ride'`, the game page calls:

```js
closing({ id: 'inv', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` opens `../levels/7-invention-workshop/index.html` in the frame and is over when that page sends `{ impossibleInventions: 'left', part: '7-invention-workshop' }`. The round yard-map button stays over the workshop, and during the ending a press on it does the same as the workshop's leave button. In stage 1 this step is left out, and the ending passes over it.
- `debrief()` opens the Prize-Giving with `seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens the Prize-Giving with `seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the night scene (section 8.1), and calls `reveal({ ...REWARDS, picture, stamped: m.stamped(), onDone })` with the picture of section 6.2.
- `farewell()` opens the Prize-Giving with `seg=farewell` and is over at `next`; the game page then goes to the world map, `../../world/index.html?from=inv`, as now.

The round yard-map button is hidden during the debrief, the questions, the reveal and the farewell.

---

## 7. The creative play: the Invention Workshop

### 7.1 What it is

The child's own shed, with every part of the fair on the pegboard and nothing asked. The child builds any machine from the eighteen parts, paints it, gives it a maker's mark and a name, keeps up to six machines on the board, and wheels any of them to the Crash Dome, where Tin Pickle tries it under the weigh-in, the ride, the wriggle and the rain as often as the child likes. A rocket tub that smashes its egg and a quiet hoist that keeps Tin Pickle dry are both welcome. Nothing is counted, marked, timed or judged: there are no ticks, no crosses, no brief, no rosette and no result from Florence.

It is cheap because the shed, the stand, the dragging, the eighteen parts, the dome and the four films are the ones of Frankenstein Builder and Crash Test. It is a new page that imports `../3-frankenstein-builder/scene.js`, `../4-crash-test/scene.js`, `../6-prize-giving/mini.js` and the yard, and changes none of them.

### 7.2 The files

New folder `impossible-inventions/levels/7-invention-workshop/` with `index.html`, `level.js`, `level.css`, `dome.js`, `play.mjs` and `NOTES.md`.

- `level.js` and `level.css` begin as copies of Frankenstein Builder's. The builder takes out of the copy: the instruction pages and "Show me", the brief card, the tags and their card, the chalk test with its lines, tries and tabs, Juno's remarks and every bubble, "Fetch more parts from the tent", the end card, the glass and every `found()`, every write to the record, and the use of `inventions.build.stand`. What stays is the picture, the pegboard's plates, dragging a part to the stand or clicking a part and then its place, the yellow rings on the places a part can go, swapping, sending a part back, the weight dial with the stand's creak, the name board with its two reels, and `Wd.rollOut()`.
- `dome.js` holds the test (section 7.5). Into it the builder copies from `levels/4-crash-test/level.js` the functions `result()`, `playFilm()`, `cues()` and `animateControl()` and the code that makes the four controls on the desk, and takes out of the copies every plate, mark, bubble, sentence, replay, record and discovery.

### 7.3 The shed: place, camera and what the child can change

The place is `makeWorld()` of `3-frankenstein-builder/scene.js` as it stands: inside the child's shed at 13:30, one camera that does not move (`CAM`), with Juno, Nan Dot and Pickle where that level puts them and the toys' responses switched on with `alive()`. The cord of the chalkboard is put away with `Wd.setCordHandle(false)`. Test picture T1 proves everything in this section.

**The pegboard** keeps its box (`BOARDS.peg`). Above it stands one row of five small still yellow buttons that choose what hangs on it: `C-tab-ways`, `C-tab-seats`, `C-tab-extras`, `C-tab-paint` and `C-tab-mark`. The row is 440 pixels wide and 40 high and ends 4 pixels above the pegboard; the button that is open is pressed in, with a dark edge and no shadow. If a word does not fit, the row becomes two rows, three above two.

- **Ways up:** the six ways up of `yard/judge.js` (`WAYS`). **Seats:** the five seats (`SEATS`). **Extras:** the seven extras (`EXTRAS`), in two rows of four places. Each part hangs on a yellow plate with its existing name under it, as in Frankenstein Builder, and a part that is on the stand leaves an empty peg.
- **Paint:** five plates, each a paint tin in one of the five paints of `COL.paints`, with the paint's existing name from the opening. A click paints the invention on the stand at once. **Mark:** six plates, each with one of the six maker's marks of `STAMPS`. A click stamps the invention at once. The chosen paint and the chosen mark each carry a dark ring and a tick.
- **The stand** takes one way up, one seat and up to three extras; the low step uses no place, as in the mission. A place is filled, swapped and emptied exactly as in Frankenstein Builder. The stand may be empty.
- **The name.** One yellow button in the tray, `C-name`, swings the name board down and up. Its two reels hold the mission's five and five words.
- **The parts do their tricks** and the people and animals answer the pointer, as in Frankenstein Builder.

**The board of kept inventions** stands in the chalkboard's box (`BOARDS.chalk`), on the slate. It holds up to six yellow tabs in two columns and three rows. A tab is 148 pixels wide and 82 high: a picture of the invention in its paint, 132 by 56, made as `endCard()` of Frankenstein Builder makes its picture (`shot()` with `inventionWith()` from `6-prize-giving/mini.js`), and the invention's name under it in ink words of 14 pixels, on up to two lines. While nothing is kept, the slate shows `C-board-empty` in chalk-white words with no box.

- The yellow button `C-keep` in the tray hangs a copy of the stand's invention on the board. It is plain, with no yellow, while the stand is empty, while six are kept, or while the same invention with the same paint, mark and name already hangs there.
- A click on a tab opens a small paper slip beside it with two yellow buttons, `C-kept-stand` and `C-kept-down`. The first puts that invention on the stand in place of what is there; the second takes the tab down. A click anywhere else closes the slip. Test picture T3.

**The tray** of Florence's band holds, from the left: `C-name`, `C-keep`, a gap, `C-dome`, and the shared leave button at the right end. `C-dome` is plain while no way up is fitted. It has the travelling outline from the moment a way up and a seat are both fitted until it has been pressed once in the visit; nothing else in the workshop ever has the travelling outline.

**"Undo" and "Start again"**, from the shared frame, stand side by side at the top of the picture, 12 pixels from its top edge, beginning 84 pixels from its left edge, to the right of the round map button.

### 7.4 Florence, the frame and what is kept

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the shed.
- Florence's band says `C-say-open` when the workshop opens and `C-say-held` while a part is held or dragged. She says nothing about any invention.
- `creativeFrame({ key: 'inventions.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every change: a part fitted, swapped or sent back, a paint, a mark, a turn of a reel, an invention kept, taken down or put on the stand. A test in the dome is not a change. `onLeave` sends `{ impossibleInventions: 'left', part: '7-invention-workshop' }` to the game page.
- The whole creative world is plain data:

```js
{ v: 1,
  stand: { wayUp: id or null, seat: id or null, extras: [up to three ids, and 'step'], paint: 'teal' | 'coral' | 'navy' | 'plum' | 'green', stamp: one of STAMPS, name: [0 to 4, 0 to 4] },
  kept: [up to six objects of the same shape] }
```

- `write(data)` builds the stand, the paint, the mark, the name and the board from such data at once, and `read()` gives it back. The pictures on the tabs are made again from the data each time and are not kept.
- The first world, and the world after "Start again", has the invention of the child's mission on the stand (`build` and `mark` of the record at that moment, with the ready-made values for whatever is missing) and nothing on the board. Because the world is a collection that a child adds to, a replay of the mission never asks whether to replace it (`fromMission: false`, decision 9).
- The workshop has no glass, never calls `found()`, and never writes to the record, the ledger or the rewards.

### 7.5 The dome: Tin Pickle tries it

A press on `C-dome` plays `Wd.rollOut()` in the shed while the dome's world is made (`makeWorld()` of `4-crash-test/scene.js`, made once in a visit), and the picture then cuts to the dome at that level's rig view (`CAM.rig`), with the stand's invention on the practice tower in the child's paint and mark, Tin Pickle in its seat, and Gus, Nan Dot, Juno and Pickle where Crash Test puts them. Test picture T2.

- The four controls stand on the desk as in Crash Test, each yellow, with its existing name, and none with the travelling outline. A press plays that test's film once at normal speed with its sounds, and the world then rests in the film's last moment for 1.5 seconds and goes back to its resting pose. While a film plays the four controls are plain. Any control can be pressed again, in any order, as often as the child likes.
- What happens follows from the parts, as in the mission: the crane's balance shows the weight, the egg comes out whole, cracked or smashed, Tin Pickle stays in or wriggles out, and the seat fills with rain or stays dry. Nothing marks any of it, no plate or card appears, and Florence says only `C-say-dome`, once, when the dome appears.
- **An invention that cannot lift, or has no seat.** The builder first takes test picture T4: the ride's film for the balloon bunch with the tin tub, and for the rope hoist with no seat. If either film does not pose the invention sensibly, then for such an invention the ride, the wriggle and the rain each play the weigh-in's film in their place and Florence's band says `C-say-heavy` or `C-say-noseat`; the builder reports which was needed.
- The tray holds one yellow button, `C-dome-back`, and the shared leave button. "Undo" and "Start again" are out of sight in the dome. `C-dome-back` cuts back to the shed with everything as it was.

### 7.6 Opening it

"Continue Creating" on the three choices, the same words on a small button of the yard map (section 8.2), the Passport's `?open=create`, and the `creative` step of the ending all open `../levels/7-invention-workshop/index.html` in the game page's frame. It is the game's level number 7 in name only: it is not in `LEVELS`, it has no banner, and it never changes the list of finished steps.

---

## 8. The game page

### 8.1 One scene of its own for the ending

"The night scene" is the yard map as it is when every level is done (the map's own camera, the light of 20:30, the invention on the tower, the rosette on the shed door), with the banners, their poles and knobs, the small buttons, both round corner buttons and the band's own sentence out of sight, and with nothing in it pressable. It is shown behind the reveal, the three choices, "My Discoveries" and the replay question. Test picture T7.

### 8.2 The yard map

- **The small buttons at the top right** are, in this order: "My discoveries" (the module's own word, shown only while `hasDiscoveries({ id: 'inv', D })` is true), "Continue Creating" (stage 2 only, shown only while `m.everComplete()` is true), "Start a new game" (shown once anything has been played), and the music button.
- "My discoveries" opens the module's book of what has been found while the mission has never been completed, and calls `myDiscoveries({ id: 'inv', rewards: REWARDS, D, names: NAMES, onDone })` once it has.
- "Start a new game" calls `askReplay({ id: 'inv', D, keys: KEYS, onReplay })`. After a replay is confirmed, the game page clears the two extra marks of section 2 and opens the opening as section 4, point 5, says.
- Everything else on the map stays: the banners, the marks, the close looks, Florence's sentence and the round globe button.

### 8.3 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()`, it opens the workshop; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the night scene and calls `askReplay()`. In stage 1, `?open=create` shows the yard map.
2. Otherwise, if `endingWaits('inv')`, it calls `closing()` as in section 6.4, which goes on from the stage that was reached.
3. Otherwise, **for a child who finished the game before there were rewards** (the list holds 6, `m.everComplete()` is false and `m.attempt()` is 1): it calls `m.complete(DISCOVERIES)` and then `closing()` with only the `reveal` step, over the night scene, with the ready-made postcard; the yard map follows.
4. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the night scene and `finishedChoices({ id: 'inv', D, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list of finished steps is empty and `m.briefed()` is false. `onMap` shows the yard map. In stage 1 this point is left out and the yard map shows.
5. Otherwise it opens the opening for a new game, with `offerStartHere()` first, or shows the yard map, as now.

`?step=` and `?map=` for checking stay, and so do `speed`, `fx`, `plain`, `fps` and `disc`.

### 8.4 The messages it hears

Beside the present `end`, `next` and `fetch`: `complete`, `debriefed` and `asked` from the Prize-Giving, `next` with `seg`, and `left` from the workshop. A `next` from the Prize-Giving without `seg` (the level played again from its banner) goes back to the yard map and no longer to the world map.

---

## 9. The reward pictures

New folder `impossible-inventions/game/rewards/` with `shoot.html`, which builds each scene from the yard and the levels' own scene files and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T9).

- **`postcard.jpg`: the fair photograph.** The photograph's view of the Prize-Giving (`photoView()` and `CAM.photo` of `levels/6-prize-giving/scene.js`) at 20:30 with the ready-made record: the Sausage Lift (the rope hoist, the kennel pod, the safety strap and the umbrella) in teal with the cog mark and the rosette "Made for Pickle", and everybody round it half a second into the cheer, as `takePhoto()` poses them: Juno and Gus cheering, Nan Dot and Mr Bao waving, Pickle wagging. There is no border and there are no words but the name on the invention's own name board. If the faces cannot be read at the Passport's size, the same people and camera are shot at the light of 18:30 (`HOURS.showdown`) for the ready-made files only, and the builder reports it.
- **`cover-s.jpg`: the yard in the morning.** The yard map's own camera (`MAPCAM` in the game page) at 9:30, with the haze at half its strength, every person at their place, Popper at the tent, and no banners or poles.
- **`fact.jpg`: the wallpaper nobody wanted.** One corner of a room, seen level from the front. The back wall, of pale plaster, has one strip of wallpaper 2 units wide from floor to ceiling in pale sea-green, covered with a grid of small clear half-balls (`ball()`, 0.09 across, 0.16 apart), and the top corner of the strip peels forward. On a workbench of the shed's planks in front of the wall, to the right of the strip, stands a parcel 0.9 wide wrapped in the same bubbled sheet and tied with brown string, with a red paper label on it, and beside the parcel one blue-and-white teapot stands whole and unwrapped. Light comes from the upper left. There are no words in the picture.
- **`badge.png`: the balloon bunch lifting the wicker basket.** `invention()` with `{ wayUp: 'balloons', seat: 'basket', extras: [] }` in teal with the cog mark, seen from the front and a little from the left, with the balloons filling the upper half of the middle circle and the basket the lower third, alone on plain pale paper `#fffdf6`, leaving the square's corners empty.
- **`invite.jpg`: a ridiculous machine in the shed (stage 2).** The workshop's own picture, without its buttons: on the stand, the rocket boosters with the tin tub, the horn, the glitter trail and the umbrella in coral with the kite mark; the pegboard open at "Extras"; three tabs on the board; Juno with both arms up, Nan Dot looking over her glasses and Pickle looking up at the machine.

---

## 10. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. Port numbers for new scripts are 9580 to 9589; a builder first checks that no other folder's notes name the port it picks. Builders use plain node commands only, keep their scratch files in a folder of their own, stop only processes they started, and stop and report if a command is refused.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | The workshop's shed with the pegboard open at "Extras" (seven plates), the five tab buttons with every word whole, a machine on the stand, six tabs on the board with every name whole, the tray's four buttons, and "Undo" and "Start again" at the top, with nothing over the stand, Juno's face, Nan Dot or Pickle. A second picture has the "Paint" tab open and the name board down. |
| T2 | The dome with the stand's machine on the practice tower in its paint, Tin Pickle in the seat, the four controls, and the tray's two buttons; and one moment of the ride's film for the rocket boosters with the tin tub. |
| T3 | The slip with its two buttons beside a tab, whole and inside the picture. |
| T4 | The ride's film for an invention that cannot lift and for one with no seat (section 7.5). |
| T5 | The briefing card over the yard at the end of the ride, with no band, bubble, title or corner button. |
| T6 | The reveal with a child's own photograph as the postcard, over the night scene, and the same with the ready-made postcard. |
| T7 | The night scene with the three choices over it. |
| T8 | One picture of each sheet of section 5 with its speaker button, every word whole. |
| T9 | One of each reward picture. |
| T10 | The end of the `ride` piece: the print of the photograph and the one button `E-ride-done`. |

**Each level's own `play.mjs`** still passes, and prints at its end the ids of the discoveries that its sample path earned. Frankenstein Builder's sample path must still earn `build.revise` (it changes the balloon bunch after a cross), and one new route, `--clean`, fits the rope hoist, the kennel pod and the strap, pulls the cord once and must not earn it. Crash Test's sample path must earn `crash.test` at its second test. The Prize-Giving's `play.mjs` plays the page without `seg` in the new order and takes `--seg=ride`, `--seg=debrief` and `--seg=farewell`; with `--seg=ride` it proves the kept photograph and the `complete` message.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the world map, the ride, the briefing card, the six levels to the end of Inventor Showdown, the banner of the Prize-Giving, the bedtime ride and the photograph, then (stage 2) the invitation, three changes in the workshop, one invention kept, one test in the dome and the leave button, then the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell and the world map. With `--careless` it clicks through and must end with a whole reveal that has no stamp and no word about one.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100; the straight plays earn 75 or more and the careless play earns less.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. Leaving during the debrief or the questions comes back at the debrief or at the first question; leaving during the reveal comes back at the reveal.
4. A replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the creative world; a replay that ends "Still in the workshop" keeps the earlier photograph, and one that ends "Made for Pickle" replaces it.
5. A record that holds 6 in its list and has no rewards gets the reveal once, with the ready-made postcard, and then the yard map.
6. "Start a new game" asks the shared question, and after it the opening shows the briefing card with no title, world map or ride.
7. A level played again from its banner earns nothing twice and changes neither the list nor the rewards; the Prize-Giving played again writes no postcard.
8. Stage 2: leaving the workshop during the ending, by its button and by the round map button, goes on to the debrief; "Continue Creating" then opens it with the saved world; `?open=create` and `?open=replay` do what section 8.3 says.
9. Stage 2, the workshop: every part of the eighteen fits and comes back; each paint and mark shows; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; six can be kept and a seventh cannot; the four tests play for ten different inventions without a page error; `found()` awards nothing; and `inventions.v1`, the ledger and the rewards are the same before and after a visit.
10. No page shows an id beginning `R-`, `D-`, `C-`, `E-` or `W-`, the word "points", a figure for discoveries, a face-down card, a padlock, or a sentence saying that Florence can be wrong.
11. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for this game has not changed.

**What cannot be checked here.** Sound, the voice, smooth dragging and glow need a person on a classroom laptop. Whether the workshop holds a child for nine minutes can only be seen with children.

---

## 11. The order and the size of the building work

### Stage 1: rewards and ending

Stage 1 can be released by itself. It gives the briefing card, the changed ledger, the new order of the ending without the creative play, the child's photograph as the postcard, the badge with its career sentence, the stamp and the fact, "My discoveries" as the shared sheet, and "Start a new game" as a replay that keeps what was earned. In stage 1 a finished game opens on its yard map as now, the three choices are not shown, and the Passport's "Continue Creating" leads to the yard map. Three builders work at the same time, because no two change the same file; the messages and the ids are fixed by this plan.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The six level pages | `yard/discoveries.js`, `yard/discoveries-check.mjs`, `levels/0-opening/`, `levels/2-idea-storm/`, `levels/3-frankenstein-builder/`, `levels/4-crash-test/`, `levels/5-inventor-showdown/` | The ledger's four changes; the two changed triggers; the briefing card in the opening; the speaker buttons; the play scripts' printed ids and the `--clean` route. T5, T8. | Small |
| B. The closing and the pictures | `levels/6-prize-giving/`, `game/rewards/` (new), `game/rewards-data.js` (new, written on the first day) | The three pieces of the Prize-Giving and their messages; the kept photograph; the fact card taken out; the four reward pictures of stage 1 and the small copy. T9, T10. | Medium |
| C. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 4 (points 1, 2 and 5), 6.3, 6.4 and 8, without the workshop and the three choices. It writes against this plan from the first day, with a stand-in page that only sends the Prize-Giving's messages, and joins the real page when it arrives. T6, T7. The whole plays and the check script come last. | Medium |

After the three have finished: one whole play at both sizes, the careless play, `part2-check.mjs` (checks 1 to 7, 10 and 11), and one contact sheet, looked at by a design agent who did not build them.

### Stage 2: the Invention Workshop

| Builder | Files | Work | Size |
|---|---|---|---|
| D. The workshop | `levels/7-invention-workshop/` (new), and `game/rewards/invite.jpg` with its entry in `shoot.html` | Everything in section 7, with its own `play.mjs`. It begins with T1, then T4 and T2, then T3, and builds the rest only when those have been judged. | Large |
| C again. The game page | The same files as in stage 1 | The `creative` step, the three choices, "Continue Creating" on the yard map, `?open=create`, and checks 8 and 9. | Small |

Builder D can start while stage 1 is being built, because it touches no file of stage 1. `games/ecotown/build.mjs` must carry `levels/7-invention-workshop/` and `game/rewards/` to the built site; that file is not a builder's of this plan, so the main session checks it.

No new mini-game is built, so there is no third stage.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure, and none may say "swipe", "tap", "points", "score", "locked" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's badge title and career sentence are used word for word and are not listed.

**The rewards and the briefing.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-briefing` | The briefing card | The brief's approved briefing (line 1193), with its first and last sentences kept as they are, and its middle sentence changed so that the wonderfully unusual ideas come from Popper, the fair's idea machine, and not from Florence; it must still say that an impressive invention is not always a useful one | 40 words |
| `R-title` | The postcard's title | A name for the postcard of the Impossible Inventions Fair, about an invention made for the one who needs it | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: wrote the brief, chose from Popper's ideas, built, tested and changed the invention, and answered the people who wanted something else. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Wallpaper Nobody Wanted" | 5 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 1329), proofread: two engineers tried to make a textured wallpaper, it was not a success, and the material turned out to be useful for protecting things in parcels; a failed invention can become a different success | 40 to 60 words |
| `R-invite` | Florence's band on the invitation | That the shed and every part of the fair are the child's now, to build anything useful or ridiculous, and that nothing here is tested for a prize | 25 words |
| `R-challenge` | Under the invitation's picture | The brief's optional challenge as an idea to try, not a task: a machine of only three parts that keeps Tin Pickle dry in the rain | 20 words |

**The two discoveries whose sentences change.** One sentence each, in the past tense, beginning "You", for the slip and the book. 16 words at most.

| Id | What it must say |
|---|---|
| `D-build.revise` | You changed a part after the chalkboard or the weight dial showed a problem, and the problem went |
| `D-crash.test` | You tested your invention in a second, different way |

**The ending.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `E-ride-bed` | Florence's held sentence at the loft, after the ride with Pickle | That Pickle is in bed, and that there is time for one photograph of the invention before the fair closes | 20 words |
| `E-ride-done` | The button when the photograph has been taken | Go on | 3 words |
| `E-after-questions` | The button after the three questions | Go on | 3 words |

**The Invention Workshop.** The names of the eighteen parts, the five paints, the four tests, the words of the two name reels and "Wheel it to the Crash Dome" are the existing words of the game.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-tab-ways`, `C-tab-seats`, `C-tab-extras`, `C-tab-paint`, `C-tab-mark` | The five tab buttons | Ways up; Seats; Extras; Paint; Mark | 2 words each |
| `C-name` | Tray button | Name it | 3 words |
| `C-keep` | Tray button | Keep it on the board | 5 words |
| `C-dome` | Tray button | The existing "Wheel it to the Crash Dome", to be confirmed as it stands | 6 words |
| `C-dome-back` | Tray button in the dome | Back to my shed | 4 words |
| `C-kept-stand`, `C-kept-down` | The two buttons on a tab's slip | Put it on the stand; take it down | 5 words each |
| `C-board-empty` | Chalk words on the empty board | That inventions the child keeps will hang here | 8 words |
| `C-say-open` | Florence's band when the workshop opens | That every part is on the pegboard, and the child can build, paint and name whatever they like and keep the ones they like best | 28 words |
| `C-say-held` | Florence's band while a part is held | Click a glowing place to fit it there | 12 words |
| `C-say-dome` | Florence's band when the dome appears | That Tin Pickle will try the machine, and the child can press any of the four controls as often as they like | 24 words |
| `C-say-heavy` | Florence's band, only if T4 needs it | That this machine cannot lift Tin Pickle, so it stays on the ground. A plain fact, with no advice. | 16 words |
| `C-say-noseat` | Florence's band, only if T4 needs it | That this machine has no seat, so Tin Pickle has nothing to ride in. A plain fact, with no advice. | 16 words |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **The approved briefing is changed in its middle sentence,** so that the unusual ideas are Popper's. As written it gives them to Florence, and in this game those ideas have flaws. The brief calls its briefings locked, so this is the owner's to confirm.
2. **No cost or budget is added to Frankenstein Builder.** The record says that parts have cost and that the child cannot afford every attractive feature. The built level makes the same point with weight and three brackets. Prices and a purse of fair tickets would be a medium build: new numbers for sixteen parts, a new readout, new instruction pages and words, and every sample play checked again.
3. **Parts are not turned by the child.** They snap into their places. Turning would decide nothing in this model.
4. **Crash Test keeps four tests.** A heat test and a separate obstacle test would each be a new film, new facts in the judge and new words, and nothing in the story of a dog's lift is heated.
5. **The rosette's words stand for the record's final score,** and the three people in Inventor Showdown stay the same three in a replay.
6. **The three questions stay as built,** not the record's three prompts, because the built ones ask about the same ideas from the child's own evidence, which is the owner's standard of 10 December.
7. **The fact changes from the sticky note to the brief's Bubble Wrap topic,** and the sticky note card is removed.
8. **The mission is complete when the fair photograph has been taken after the bedtime ride,** not at the rosette, and the child's own photograph is the postcard. The photograph therefore moves from the end of the closing to before the creative play. A replay replaces the photograph only when it ends at least as well.
9. **The workshop is a collection and is never replaced by a replay.** "Start again" is the only way the newest mission invention comes onto the stand.
10. **The workshop's test is the Crash Dome's four films with Tin Pickle, with no marks,** and not the chalkboard. Comic failures are part of the play, and nothing calls them failures.
11. **`build.revise` is no longer given for a clean first try,** because the record gives it for revising after a problem appears. A careful child can still reach the stamp without it. `crash.test` is given at the second different test, as the record words it.
12. **Nothing in the core game is shortened** to make room for the creative play, although the game already runs longer than the record's 45 minutes. The creative play can be left at once and opened again at any time.
13. **A child who finished the game before there were rewards** is given the reveal the next time the game is opened, with the ready-made postcard and with the stamp settled from the discoveries they still hold.
14. **The briefing card stands over the yard at the end of the ride,** inside the opening level, and a replay shows it without the ride.
15. **The Prize-Giving played again from its banner** plays in its old order and changes no reward.
16. **The badge's picture is the balloon bunch lifting the wicker basket,** and its edge is the fair's coral.
17. **In stage 1 the three choices are not shown,** because "Continue Creating" would have nothing to open. They arrive with the workshop.

## What was and was not checked for this plan

Read for it: the brief's record of game 8; the shared plan, whole; the audit of this game; the READMEs of `explorer/` (records, rewards and read-aloud); the City Streets plan as the form; the yard's README, ledger, record and judge data; the game page's code; the head and the list of functions of Frankenstein Builder, Crash Test and the Prize-Giving, the end of Inventor Showdown, and the exports of the three scene files; the round 4 section of the game's notes.

Not done: no picture was rendered, no page was opened and no contact sheet was looked at. The workshop's layout, the dome's films for odd inventions, the briefing card over the yard and the night scene are figures on paper, each with a test picture named above. The code of the dragging, of `pose()` and of `cues()` was read only by its headings, so builder D may find that a copied function needs more of its level than this plan foresaw, and reports it. The sums of the straight and careless plays were not worked out from the code. Whether `Wd.snap()` gives a clean picture at 840 by 540 was not tried. How the opening's band and bubble behave under `data-brief="on"` was not tried.
