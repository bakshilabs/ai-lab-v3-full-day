# Smart Port and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Smart Port, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 10 runs from line 1469 to line 1616. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/smart-port.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. In this game the mistakes belong to the agents, the slips and the messages between agents, as they do today. The game is played with a mouse on a laptop screen, and no word says "swipe" or "tap". No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on Smart Port that stay**, because the brief does not speak against them: the title with "Start", the world map and the water bus ride; the opening toy with Atlas and one lamp; the house flag and box 07; the port map with its boards, its marks and its changing light; the close looks at the Port Board and box 07; "Pause" in the live parts; the instruction pages with "Next", "Back" and "Show me"; and the look of the three questions' sheet with "Give me a hint".

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `smart-port/game/game.js` with `index.html`. "A level" is one of the pages in `smart-port/levels/` that the game page opens in a frame. "The record" is `smartport.v1`. "The list" is `smartport.game.v1`.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| (No mini-game: the mission's opening) | `levels/0-opening/`, "One machine, every job" | It stays. It gains the briefing card (section 4). |
| 1. Agent Jobs | `levels/1-agent-jobs/` | It already is the record's mini-game. It stays, with one discovery's trigger widened (section 3). |
| 2. Container Sort | `levels/2-container-sort/` | It already is the record's mini-game. It stays unchanged. |
| 3. Crane Scheduler | `levels/3-crane-scheduler/` | It becomes the record's mini-game with one named change: the port clock runs while the child plans (section 5). |
| 4. Hand-off Debugger | `levels/4-hand-off-debugger/` | It already is the record's mini-game. It stays unchanged. |
| 5. Port Rush, which is also the final challenge | `levels/5-port-rush/` | It already is the record's mini-game and its final challenge. It stays, with one discovery's trigger widened. |
| Mission debrief and recap | `levels/6-closing/`, "Lights on the water" | It stays, cut into pieces and put in the brief's order, and its second question is replaced (sections 6 and 7). |
| Creative exploration, "Port Builder" | Nothing | It is built new, in a new folder `smart-port/levels/7-port-builder/`, from the port, the boxes, the ships and the vehicles that exist (section 8). |

Where the built game does not meet the record, said plainly:

- **Agent Jobs: "define what information each agent receives".** In the built level the child gives out responsibilities, and what each agent can see is fixed and shown on its card. The child does not choose it. This plan leaves that as it is, because the child does decide what one agent tells the next in Hand-off Debugger, where the lines of Lofty's message are stamped on by the child (decision 2).
- **Agent Jobs: the escalation with more kinds of cargo.** The trial hour always carries the same six boxes. No second, harder hour is built (decision 3).
- **Crane Scheduler: "while time continues".** The built level is a calm puzzle in turns. Section 5 makes the clock run.
- **The first recap prompt, "Why use specialist agents?".** No built question asks it. Section 7 replaces the second question with one that does.
- **Three discoveries** are given for a little less than the record asks (`jobs.inspect`, `cranes.bottleneck` and `rush.inspect`). Section 3 puts them right.

---

## 2. The catalogue entry and the data

The game's id is `port` and its prefix is `smartport`, as `explorer/catalogue.js` already has them. The list keeps its shape, `{ done: [...] }`, and the mission still counts as finished on the maps when the list holds 6, or when the rewards say `once`.

New file `smart-port/game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'port',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'port-coordinator', title: 'Port Coordinator',
    career: 'Logistics planners coordinate people, transport and resources to make sure goods reach the right place.',
    colour: '#1f7f86', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'AI agents working together',
  briefing: 'This port has a team of AI helpers, each with a different job. They need to communicate and work together. Can you keep everything moving when things get busy?',
  creative: { key: 'smartport.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: false },
};
export const KEYS = ['smartport.v1', 'smartport.game.v1'];   // what a replay clears; the quiz answers are inside smartport.v1
export const NAMES = ['One machine, every job', 'Agent Jobs', 'Container Sort', 'Crane Scheduler', 'Hand-off Debugger', 'Port Rush', 'Lights on the water'];
```

The badge's title, the career sentence and the briefing are the brief's, word for word. The badge's edge is the port's teal, `#1f7f86`. The concept label on the screen comes from `explorer/words.js` (`W-concept-port`), which already holds the writer's label. In stage 1 the `creative` entry is left out of the file, and it is added in stage 2 (section 12).

Every call below is section 9.2 of the shared plan, with `mission('port')`, `D` being `DISCOVERIES` of `smart-port/port/discoveries.js`, `keys: KEYS` and `names: NAMES`.

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger stays in `smart-port/port/discoveries.js` with its fifteen ids, its key `smartport.discovery.v1`, and 5, 5 and 10 for each of the five mini-games, which is 100. The opening, the closing and Port Builder award nothing. The child never sees a figure or the word "points".

**Taken out of the file:** every `clue`, the whole `card` entry with its drawing, and the words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard`. The shared book no longer shows any of them.

Twelve triggers stay exactly as they are built. Three change, and each changed one gets a new `why` from the writer.

| Id | Points, kind | The exact first-time action and the state needed | What the child sees; `at` |
|---|---|---|---|
| `jobs.inspect` (changed) | 5, notice | The child has opened the cards of all four new agents and Marla's card. It is awarded at the click that opens the fifth of the five. Atlas's card is not needed. | The card that has just opened, which says what that agent or person can see and do; `at` is that card. |
| `jobs.compare` | 5, test | As built: a second trial hour with different tags is on the screen with the first in small above it. | The two rows; `at` is the two rows. |
| `jobs.boundary` | 10, improve | As built: a trial hour ends with tag 9 on Marla and Marla opening box 05. | Marla at the open box; `at` is Marla. |
| `sort.inspect` | 5, notice | As built: the child turns one of the tricky boxes so that its telling side faces the camera. | The side of the box that disagrees with its slip; `at` is the box. |
| `sort.test` | 5, test | As built: the ship's own list for a tricky box stands beside the slip. | The two papers side by side; `at` is the list. |
| `sort.correct` | 10, improve | As built: the first result in which a box whose slip the child stamped went on in good order. | That box at its lorry or its row; `at` is the box. |
| `cranes.inspect` | 5, notice | As built: all three cards are open (the tide board, the sign on crane C and the buffer). | The third card; `at` is the third card. |
| `cranes.compare` | 5, test | As built: a second plan that differs in at least one hour is finished and both strips are on the screen. | The two strips; `at` is the two strips. |
| `cranes.bottleneck` (changed) | 10, improve | A result in which all three ships sailed on time, and either this is the child's second or later plan, or the child opened the tide board's card in this plan before the 10:00 hour was worked. | The three ships' lines on the quay edge; `at` is the strip. |
| `handoff.trace` | 5, notice | As built: the hand-off cards of all four agents are open. | The fourth card; `at` is that card. |
| `handoff.test` | 5, test | As built: the test card for "Lofty to Tally" is on the screen. | What the message left out; `at` is the test card. |
| `handoff.repair` | 10, improve | As built: the first test of three boxes in which all three reach the right place. | The three boxes at their lorries; `at` is the third box. |
| `rush.inspect` (changed) | 5, notice | During one shift the child has opened the hand-off cards behind events of two different agents (Rumble, Tally or Lofty). It is awarded when the second of them opens. | The second card in the spyglass; `at` is that canister. |
| `rush.compare` | 5, test | As built: a second, different shift's result is on the screen with the first in small above it. | The two strips; `at` is the two strips. |
| `rush.coordinate` | 10, improve | As built: a shift ends with the medicine in time and nothing gone wrong. | The hospital's lit windows; `at` is the hospital. |

**The sums, to be proved by the check script of section 11.** Each level's sample path in its own `play.mjs` earns all three of its discoveries, so the whole play ends at 100. A child who presses only the next press in every level ends below 75, and finishes the mission with the postcard and the badge. Nothing in the game waits for a discovery.

---

## 4. The briefing and the opening of the game

The order when the first attempt begins is: the offer of Game 0, the title with "Start", the world map, the water bus ride, the arrival and the instruction pages, the toy with Atlas's lamp, its result, the four new agents coming out of the shed, **the briefing card**, the house flag, box 07, and then the port map.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. Before it opens the opening for an attempt in which nothing has been played, the game page calls `await offerStartHere({ name: 'Smart Port', then: location.href })`.
3. **The briefing card stands over the team.** In `levels/0-opening/level.js`, `teamStep()` plays the six seconds in which Beacon, Lofty, Tally and Rumble come out and stop in a row, and Marla says her sentence. Then, before Florence's sentence about the flag, the level sets `ST.phase = 'brief'`, takes Marla's bubble away, and calls `await briefing({ id: 'port', text: REWARDS.briefing })`. When the card's button is pressed, the phase goes back to `'team'` and the flag step follows as now. The card resolves at once if this attempt has had its briefing, so a child who plays the opening again from its board does not meet it twice. Test picture T4 must show the card with the five agents standing in the picture round it and no band, glass or corner button.
4. In the game page, `watch()` adds `'brief'` to the phases during which the frame is "whole", so that the round map button is out of sight while the card shows.
5. **A later attempt** (after "Replay Mission") opens the opening at `?at=told1`, which is the arrival on the quay without the title, the world map or the ride. The toy, the team and the card follow as in the first attempt.

The card comes at the team's arrival and not at the end of the ride, because its first sentence says that the port has a team, and until that moment the port has only Atlas (decision 1).

---

## 5. The one change inside Crane Scheduler: the clock runs

This is made in `levels/3-crane-scheduler/level.js`, `level.css` and `play.mjs` by one builder. `port/sim.js` is not changed: a plan is still six hours of three crane places, and every result of the brief still comes out.

- **The first hour is calm.** At 10:00 nothing runs. The child reads the three cards and slides the cranes, and presses "Work this hour" as now.
- **From 11:00 the clock runs.** After each hour has been worked, a thin white ring round the port clock's figures fills in 20 seconds. When it is full, the next hour is worked from wherever the cranes stand. The child may press "Work this hour" sooner.
- **The ring waits** while a crane is held or chosen, while a card is open, while an instruction page shows, and while the port is paused. It never takes a crane out of the child's hand.
- **"Pause"** is a small still yellow button in the action place beside "Work this hour", with the existing words of the opening's pause button (sentences 2 and 3 of `WORDS-NEEDED.md`). One press stops the ring and one more press lets it go on. The cranes can still be moved while the port is paused.
- **"Go back one hour" is taken away.** The recovery is "Plan the six hours again", which exists and keeps the earlier plan's strip. When a plan is made again, the ring runs in every hour after the first press of "Work this hour".
- **Florence** says `K-clock` once, in place of her sentence after the 10:00 hour of the first plan, and after that her sentences after each hour are as now.
- With `?speed=`, the ring's 20 seconds are divided by the speed like every other time in the level.

Test picture T8 shows the ring half full at 12:00 with "Work this hour" and "Pause" in the band, and nothing covering a crane cab. The level's `BRIEF.md` gets one paragraph at its top that says this section replaces its sentence "No clock runs while the child thinks" and its step 6.

---

## 6. What a level's page gains, and what is taken away

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call.

- Agent Jobs: each agent's card.
- Crane Scheduler: each of the three cards.
- Hand-off Debugger: the test card.
- Port Rush: each switch's card, and the question card that an agent brings.

Nothing else gets one: the slips, the ship's list, the tags, the strips, the white result lines and the canisters' notes are labels, figures or already said in Florence's band. Test picture T9 shows one of each of these five sheets with its button, and no word or target under the button.

**Taken away.**

- In the closing: the fact card step (`toCard`, the `closed` step and its sentence), the three job portraits with `W.jobs` and `W.jobsSay`, and the import of `factCard`.
- In the ledger file: the things named in section 3.
- In the game page: the question "Start again from the beginning?" with its two buttons and `newGame()`, which the shared `askReplay()` replaces, and the `finished` and `map` options given to `discoveries()`, because "My discoveries" now opens the shared sheet.
- In Crane Scheduler: "Go back one hour".

---

## 7. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell.

### 7.1 The moment the final challenge ends

The final challenge ends when the child presses "Keep this shift" in Port Rush and the level sends `{ smartPort: 'end', part: '5-port-rush' }`. On that message the game page writes 5 into the list as now and calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp. When Port Rush is played again later in the same attempt, the call gives the same answer.

When the level then sends `next`, and the ending has not been run in this attempt, the game page does not go back to the port map. It calls:

```js
closing({ id: 'port', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

In stage 1 the `creative` step is left out, and the ending passes over it.

### 7.2 The closing page is cut into pieces

`levels/6-closing/index.html` takes one new address setting, `seg`.

| `seg` | What it plays | How it ends |
|---|---|---|
| (none) | The whole closing as today without the fact card and the jobs: the canister, the Mission Debrief and its notes, the three questions, the photograph, Beacon's lamp, the two blue lamps. This is what board 6 on the port map opens once the ending has been seen. | As today: `end`, and `next` on its last button. |
| `debrief` | The canister, the Mission Debrief and its page of notes, and then the three questions on the same page. After the last answer or "Skip the questions" the band shows the existing thanks (only if the third question was answered) and one yellow button, `E-after-questions`. | The page sends `{ smartPort: 'debriefed', part: '6-closing' }` when "Florence's three questions" is pressed, and `{ smartPort: 'asked', part: '6-closing' }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question. |
| `farewell` | The canister with the photograph of box 07 in City Streets, Beacon's lamp and Kittiwake leaving on the tide, the two blue lamps across the river, and the last button to the world map. | As today: `end` when the blue lamps are lit, and `next` on the last button. |

### 7.3 The five steps

- `creative()` opens `../levels/7-port-builder/index.html?ending=1` in the frame and is over when that page sends `{ smartPort: 'left', part: '7-port-builder' }`. The round map button over the frame does the same as the page's leave button during this step.
- `debrief()` opens `6-closing/index.html?seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `?seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the port map as the list makes it (the sunset map, with Kittiwake at her berth with her lamps lit), with every board away, the corner buttons hidden and nothing pressable, and calls `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`. Test picture T5.
- `farewell()` opens `6-closing/index.html?seg=farewell`. On its `end` the game page writes 6 into the list. On its `next` the page goes to the world map, as the closing does today.

The round map button is hidden during the debrief, the questions, the reveal and the farewell, as the glass is.

### 7.4 The three questions

The brief's prompts are, in order: why use specialist agents, what goes wrong in a hand-off, and which exceptions need a person. The built first and third questions are the second and third prompts and stay as they are. The built second question, about the cold box that nobody plugged in, is taken out, and a new question about specialists becomes the first. The order is then: the new question, the three messages, the three evenings.

**The new first question.** It is the idea that failed the question standard on 14 December, built this time on one fair test. The evidence is three rows, each the same trial hour of Agent Jobs with Sea Otter's six boxes, drawn with the closing's existing `P.jobsPic()` and a small row of owners:

1. Atlas holds all nine jobs: 2 of 6 boxes reached the right lorry.
2. Every job is with the agent or person it fits: 6 of 6.
3. The lifting was given to Beacon, and every other job to the one it fits: 0 of 6, with Beacon's flag up and the boxes still on the ship.

The three figures are taken from `jobs()` in `port/sim.js` when the page is built, not written by hand. The question (`Q-spec-ask`) asks why the second team got every box through. The three answers are words: the one Florence means says that each job is with the one who can see and reach its place, so the jobs go on at the same time (`Q-spec-a2`, standing second); the tempting one says that the new agents are quicker machines than Atlas (`Q-spec-a1`), which the third row rules out, because a new agent with a job that does not fit moved nothing; and the third says that the second team had less work to do (`Q-spec-a3`), which the rows rule out, because all three had the same six boxes. When Florence shows the one she meant, the evidence moves: in row 1 Atlas's lamp ring hops from place to place, in row 2 four small rings pulse at four places at once, and in row 3 Beacon's flag rises. If the child's own kept team is one of the three rows, the child's house flag stands at the end of that row. Test picture T7.

`RIGHT` in `level.js` becomes `[1, 1, 1]`, the record's `close.quiz` keeps three entries in the new order, and the old `Q2`, `q2Yes`, `P.q2Pic` and their styles are removed.

---

## 8. The creative play: Port Builder

### 8.1 What it is

A new, empty dock beside the port, which is the child's own to lay out. The child puts down berths, cranes, roads, storage bays and decorations on a board of squares, and the dock works all the time: ships come in to the berths, cranes lift their boxes, a carrier drives the child's roads to the storage bays and on to the gate, and lorries take the boxes away. Where something is missing the cargo simply waits there, and nothing is counted, marked, timed or judged. One button brings the camera down to the quay, to stand in the dock at a person's height, and one switch turns the day to night with every lamp lit.

It is cheap because the sea, the sky, the light, the far port with its lighthouse, the boxes, the ships, the carrier, the lorries, the people and the animals are the ones that exist. New are the ground of the dock, nine small pieces built from blocks, and one small set of rules for the cargo.

### 8.2 The place and the two views

- **The scene.** `portScene(hour, { half: 90, centre: [60, 0, 0] })` and `buildPort(s, { hour, flag, lorries: 0, yard: 'full' })`, with `hour` 10 by day and 20.5 by night, and `flag` the child's house flag from the record. The real port therefore lies to the west with its cranes, its tower and its lighthouse.
- **The East Dock.** A new block of ground, built by this level only, from x 54 to 108 and z -30 to 18, with its top at y 0, in the port's paving, with the port's stone wall face on its south and east sides (the builder copies the look of the quay wall with plain blocks in the same three colours). The board is 8 columns by 5 rows of squares of 6 units, from x 60 to 108 and z -12 to 18. Column 0 is the west column and row 0 the north row. The south row (row 4) and the east column (column 7) are quay squares, in the port's concrete; the rest are yard squares. North of the board a fixed road runs from square (2, 0) to the north out of sight, through a gate of two posts and a lifted barrier, with a low fence along z -12 on both sides of it.
- **The build view.** `eye: [112, 44, 44], at: [82, 1, 0], fov: 40`. Test picture T1 must show all forty squares, each at least 56 pixels wide and 30 pixels deep in the picture at 1280 by 720, the water on the south and east sides with room for a ship on each, the gate, and the real port's cranes beyond the dock at the upper left. If a square is smaller, the builder moves the eye towards `at` along the same line by up to 10 units. Anything more is reported.
- **The quay view.** `eye: [62, 2.4, 15], at: [104, 5, 8], fov: 52`: a person's height at the west end of the south quay, looking east along it, with the sky, the ships on the right and the child's cranes overhead. Test picture T2. The camera glides between the two views in 1.4 seconds.
- **Day and night.** The whole scene is built again from the saved world at the other hour, behind a cut of 0.3 seconds through the paper colour. At night `port.setNight(1)` lights the real port, and the child's lamps, hut windows and ships' lamps glow.

### 8.3 The pieces

One piece stands on one square. Each is built from the port's blocks (`mats.js`) at about these sizes, and each is tagged for `alive.js`, so that it wobbles and sounds under the pointer.

| Piece | Where it may stand | Stock | What it is |
|---|---|---|---|
| Berth | South row, columns 1 to 5, or east column, rows 1 to 3; never within 3 squares of another berth on the same side | 3 | Two dark bollards 0.8 high at the water's edge and a white enamel sign 2.2 high with the berth's figure, "1", "2" or "3" |
| Crane | Any quay square but the corner (7, 4) | 4 | Four legs 9 high on a footprint of 4.4 by 4.4 in the chosen colour, a white beam on top, a white boom 13 long that reaches 9 units out over the water, a small glass cab, and a dark spreader 4.6 long on two wires |
| Road | Any square | no limit | A flat dark tile with white dashes that join to the roads beside it |
| Storage bay | Any square | 8 | A white painted outline on the ground; it holds up to six boxes, two side by side and three high |
| Lamp | Any square | 6 | A dark mast 7 high with a pale head; at night the head glows and a soft pale disc of 5 units lies on the ground under it; one gull sits on it |
| Flag mast | Any square | 3 | A pole 8 high with the child's house flag, 2.4 by 1.6, and four pennants in the chosen colour |
| Tree | Any square | 8 | A clay tub 1.6 square with a small tree, 3.4 high in all |
| Bench | Any square | 4 | A bench 2.4 wide with one of the port's people sitting on it: Finn, Priya, Asha and Tam, in that order |
| Hut | Any square | 3 | A white hut 4.4 by 3 and 3.4 high with a stepped roof in the chosen colour, a door, and a window that glows at night |

Square (2, 0) is always road and cannot be changed. The chosen colour is one of four, the colours of the four house flags: coral `#ec6a52`, teal `#1f9a96`, violet `#7f5ac2` and blue `#2c5aa8`.

### 8.4 How the child builds

Florence's band keeps its usual height. In its tray stand the tools in two rows: in the first row "Berth", "Crane", "Road", "Storage bay" and "Take away"; in the second row "Lamp", "Flag mast", "Tree", "Bench" and "Hut". Each is a yellow button with a small picture and its name (`B-tool-*`). At the right of the tray stand four round colour buttons with a dark ring and a tick on the chosen one, then the day and night switch (`B-day`, `B-night`; the one that is on is pressed in, with a dark edge and no shadow), then "Look around" (`B-look`), and at the right end the shared leave button. "Undo" and "Start again" from the shared frame stand side by side in the top right corner of the picture, 12 pixels from its edges. Test picture T1 shows all of this with nothing over the board.

- The child clicks a tool, and every square where that piece may stand turns into a yellow plate. A click on a plate puts the piece there with a thud. The tool stays chosen, so that several roads can be laid one after another, and a second click on the tool puts it down.
- A tool with none left is plain, with no yellow, and cannot be chosen.
- With "Take away" chosen, every piece but the fixed road has a yellow plate under it, and a click lifts it out. The boxes in a storage bay that is taken away go with it.
- While a tool is chosen, Florence's band says that piece's one sentence (`B-say-berth` and the others), which says what the piece does and what it needs beside it. With no tool chosen it says `B-say-open`.
- Nothing has the travelling outline, because what to build is the child's free choice, with one exception: "Look around" has it from the child's fifth change in a visit until it has been pressed once.
- `f.changed()` is called after every piece put down or taken away, every change of colour and every change between day and night.

### 8.5 The dock at work

The rules are a new file of plain functions with no picture, `levels/7-port-builder/build-sim.js`, with a check `build-sim-check.mjs`. "Beside" means sharing an edge.

- **A ship** slides in from the sea to each berth 2 seconds after the berth is put down, in 4 seconds, and lies alongside with its middle at the berth's square. The ships are Sea Otter, Puffin and Kittiwake in turn. Each brings six boxes on its deck in the seven box colours. When its last box has been lifted it sounds its horn, slides out in 4 seconds, and the next ship comes 5 seconds later. A berth that is taken away sends its ship out.
- **A crane** serves the nearest berth on its own side that is at most 2 squares away. When that berth's ship has a box and fewer than two boxes stand at the crane's foot, the crane lifts one box in 5 seconds and sets it down at its foot, on the landward half of its own square. A crane with no ship in reach, or with two boxes at its foot, stands with its boom raised.
- **The carrier** is one straddle carrier, and its home is the gate square. It drives only on road squares, along their middles, at 8 units a second, and rounds each corner. When it is free it takes the next job, turn and turn about between the two kinds when both exist:
  - an "in" job: a box at the foot of a crane that has a road beside it, when a storage bay with room has a road beside it and the two roads are joined; the carrier takes the box to that bay;
  - an "out" job: a box in a storage bay that has a road beside it which is joined to the gate square; the carrier takes the box to the gate.
  It picks up and sets down in 0.6 seconds each, and it always takes the shortest way. With no job it waits at the gate.
- **A lorry** waits on the fixed road just north of the gate. When the carrier sets a box on it, it drives away north, and the next lorry backs in after 3 seconds.
- **What a missing piece looks like.** Boxes wait on the ship, at the crane's foot or in the bays, and the thing that cannot go on stands still. Florence says nothing about it, no ring marks it and no count shows it.

`build-sim-check.mjs` must prove: with the starting world, at least six boxes leave by the gate in 180 seconds; over 300 random worlds and 180 seconds each, nothing throws, the carrier is never off a road square, no bay ever holds more than six boxes, no box is ever in two places or lost, and no two ships ever overlap.

### 8.6 The starting world, and what is kept

```js
{ v: 1, colour: 0, night: false,
  cells: { '3,4': 'berth', '4,4': 'crane', '4,3': 'road', '3,3': 'road', '2,3': 'road', '2,2': 'road', '2,1': 'road',
           '5,3': 'bay', '0,1': 'lamp', '6,0': 'tree' } }
```

This is the first world and the world after "Start again". It already works: one ship, one crane, one road to the gate and one bay, so the child sees the cargo move before changing anything. The whole creative world is this plain data under `smartport.creative.v1`. `write(data)` builds the whole dock from it at once, with the ships already at their berths and the bays empty, and `read()` gives it back. The boxes in transit are not kept. The world does not start from the child's mission (`fromMission: false`), so a replay never asks about replacing it. Port Builder reads only the house flag from the record and never writes to the record, the ledger or the rewards.

### 8.7 Florence, the frame and opening it

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the build view.
- `creativeFrame({ key: 'smartport.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. With `?ending=1`, `onLeave` sends `{ smartPort: 'left', part: '7-port-builder' }`; without it, the page sends `{ smartPort: 'next', part: '7-port-builder' }` and the game page shows the port map.
- "Look around" glides to the quay view, hides the tools, and shows one yellow button, `B-look-back`, which glides back. Florence says `B-say-look`.
- The level has no glass and never calls `found()`.
- **Opening it.** It is level number 7 in name only: it is not in `LEVELS`, it has no board on the port map, and it never changes the list. "Continue Creating" on the three choices, the Passport's `?open=create`, the `creative` step of the ending, and one small still yellow button `B-map-builder` in the port map's row at the top right (shown once `m.everComplete()` is true) all open it. Its music is the port map's piece.

---

## 9. The game page

### 9.1 The port map

- **The small buttons at the top right** are, in this order: "My discoveries" (the module's own word, shown only while `hasDiscoveries({ id: 'port', D })` is true), `B-map-builder` (stage 2, section 8.7), "Start a new game" (shown once anything has been played) and the music button. "My discoveries" calls `myDiscoveries({ id: 'port', rewards: REWARDS, D, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'port', D, keys: KEYS, onReplay })`.
- **After a replay is confirmed** the game page opens the opening at `?at=told1` (section 4), with the frame "whole" until the port's first instruction page.
- The boards, the marks, the close looks and the globe button stay as they are. Board 6 is open only once the ending has been seen in some attempt or reached in this one; until then the ending itself leads there.

### 9.2 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()`, it opens Port Builder; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the port map with nothing pressable and calls `askReplay()`. (Stage 2.)
2. Otherwise, if `endingWaits('port')`, it calls `closing()` as in section 7.1, which goes on from the stage that was reached.
3. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the port map with nothing pressable and `finishedChoices({ id: 'port', D, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list is empty and `m.briefed()` is false. `onMap` makes the port map pressable. (Stage 2. In stage 1 the game page shows the port map in this case, as it does today.)
4. Otherwise it opens the opening or shows the port map as now, with `offerStartHere()` before a title.

`?step=`, `?map=`, `speed`, `fx`, `plain`, `fps`, `disc`, `cam` and the other checking settings stay.

### 9.3 The messages it hears

Beside the present `end` and `next`: `debriefed` and `asked` from the closing, and `left` from Port Builder.

---

## 10. The reward pictures

New folder `smart-port/game/rewards/` with `shoot.html`, which builds each scene from `smart-port/port/` and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T10).

- **`postcard.jpg`: "lights on the water".** The closing's own balcony scene, made with `makeWorld({ flag: 'stripes' })` of `levels/6-closing/scene.js` at its opening camera: Marla and Finn on the tower's balcony in the foreground, turned half towards the camera and smiling, the port lit for the night beyond them, the cranes outlined in small lamps, Kittiwake at the Middle berth with all her deck lamps lit, and the lamps' long reflections on the water. Marla is in the left third and Kittiwake in the right half. No words are in the picture. If a face is hidden or the ship is cut by the edge, the builder may turn the camera by up to 8 degrees and reports anything more.
- **`cover-s.jpg`: the port in the morning.** The port map's own camera (`MAPCAM`) at 09:40, with the three ships at their berths, the yard full, and no boards.
- **`fact.jpg`: the fridge that crosses oceans.** Sea Otter at sea under a clear morning sky (hour 9), seen from her side and a little above, with open water behind and no land. On her deck stand three boxes in a row. The middle one is a white box with its fridge unit at one end (`container({ colour: 'white', fridge: true })`) whose near long side is left out, so that the inside is seen: the builder builds this one box from blocks at the box's own size (5.4 by 2.4 by 2.2), with a floor, a far wall, a roof and two ends, the inside painted pale blue-white. Inside stand eight brown crates in two rows, each holding a green-yellow bunch of bananas made of three curved blocks, and three small pale snowflake marks float in the cold air near the fridge end. The boxes on each side of it are coral and teal and closed. There are no words in the picture.
- **`badge.png`: a box on the crane's hook.** One coral box seen from its door end and a little to one side, with the striped house flag on its doors, hanging level from a dark spreader bar on four short wires, alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty.
- **`invite.jpg`: a busy dock of the child's own kind** (stage 2). Port Builder's build view by day on this sample world, taken 40 seconds after it is built so that boxes are in the bays and on the road: colour 1; berths at (2, 4) and (7, 2); cranes at (3, 4), (1, 4) and (7, 3); roads at (3, 3), (2, 3), (2, 2), (2, 1), (4, 3), (5, 3), (6, 3) and (6, 2); bays at (3, 2), (4, 2) and (5, 2); lamps at (0, 0) and (7, 0); a flag mast at (0, 4); trees at (0, 2), (4, 0) and (5, 0); a bench at (1, 1); a hut at (6, 0).

---

## 11. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. Port numbers for new scripts are 9570 to 9579.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | Port Builder's build view with the starting world and the "Road" tool chosen: all forty squares at the sizes of section 8.2, the yellow plates, both rows of tools, the colour buttons, the day and night switch, "Look around", the leave button, and "Undo" and "Start again" in the top right corner, with nothing over the board. |
| T2 | The quay view by day and by night on the sample world of `invite.jpg`. |
| T3 | The port map with every level played: "My discoveries", the Port Builder button, "Start a new game" and the music button in one row, clear of every board. |
| T4 | The briefing card over the row of five agents, as section 4 says. |
| T5 | The reveal over the sunset port map, with no board and no corner button. |
| T6 | The join of the East Dock to the real port, seen from the build view and from the port map's camera turned to look east: no gap, no wall face showing through, and nothing of the real port standing on the new ground. |
| T7 | The new first question with its three rows and three answers, and the same after Florence has shown the one she meant. |
| T8 | Crane Scheduler at 12:00 with the ring half full, as section 5 says. |
| T9 | The five sheets with their speaker buttons, as section 6 says. |
| T10 | One of each reward picture. |

**Each level's own `play.mjs`** still passes, and prints at its end the ids of the discoveries that its sample path earned, which must be all three. Agent Jobs' sample path opens Marla's card. Crane Scheduler's play lets the ring fill once, presses "Pause" once, and no longer presses "Go back one hour". Port Rush's sample path opens canisters of two agents in one shift. The closing's `play.mjs` plays the whole page without the card and the jobs, and then `?seg=debrief` and `?seg=farewell` each by itself.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the world map, the ride, the toy, the team, the briefing card, the flag and the box, the five mini-games from their boards, the invitation, five changes in Port Builder, "Look around" and back, night and day, the leave button, the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell, and the world map. Its careless route clicks through and must end with a whole reveal that has no stamp.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100, the whole play ends at 100 and the careless play ends below 75.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. Leaving during Port Builder and opening the game again goes to the debrief, and "Continue Creating" then opens Port Builder with the saved world.
4. Leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal; leaving during the farewell comes back at the farewell.
5. A replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the creative world, and shows the briefing card again without the ride.
6. `?open=create` and `?open=replay` do what section 9.2 says.
7. A level played again from its board earns nothing twice.
8. Port Builder: every tool places and "Take away" lifts; no plate ever shows where a piece may not stand; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; the cargo of the starting world reaches the gate.
9. No page shows an id beginning `R-`, `D-`, `B-`, `K-`, `Q-`, `E-` or `W-`, the word "points", a figure for discoveries, a face-down card, a padlock, the three job portraits, or a sentence saying that Florence can be wrong.
10. No page error and no missing file at either size.

`port/sim-check.mjs` and `explorer/done-agree.mjs` must still pass unchanged.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether the running clock in Crane Scheduler is comfortable for a child of eight, and whether Port Builder holds a child for nine minutes, can only be seen with children.

---

## 12. The order and the size of the building work

The work is in three stages. Each stage is complete in itself and can be released when its checks pass. Inside a stage, no two builders change the same file.

### Stage 1: rewards and ending

This is the first thing to build, because the shared code has already taken the old fact card out of this game. After it the child has the briefing card, the postcard, the badge with its career sentence, the stamp and the fact, the ending in the brief's order without the creative play, "My Discoveries", and "Start a new game" that can no longer wipe what was earned. The three choices and Port Builder are not in it: a finished game still opens on its port map.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The pictures and the data | `game/rewards/` (new), `game/rewards-data.js` (new), `port/discoveries.js` | The four reward pictures of section 10 without the invitation, and their small copies; the data file without `creative`; the ledger file's clean-up and the three new `why` ids. T10. | Medium |
| B. The levels | `levels/0-opening/level.js`, `levels/1-agent-jobs/level.js` and `play.mjs`, `levels/5-port-rush/level.js` and `play.mjs`, `levels/6-closing/` | The briefing card in the opening; the two widened triggers; the closing cut into pieces, without the card and the jobs, with its messages. T4. | Medium |
| C. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 4 (points 1, 2, 4 and 5), 7.1, 7.3 without `creative`, 9.1 without the Port Builder button, and 9.2 points 2 and 4. It writes against this plan from the first day and joins the levels as they arrive. T3, T5. Checks 1, 2, 4, 5, 7, 9 and 10. | Medium |

### Stage 2: Port Builder and the three choices

| Builder | Files | Work | Size |
|---|---|---|---|
| D. Port Builder | `levels/7-port-builder/` (new) | Everything in section 8, with its own `play.mjs`. It begins with T6 and T1, then `build-sim.js` and its check, then the pieces, then T2. | Large |
| E. The game page and the invitation | `game/game.js`, `game.css`, `play.mjs`, `part2-check.mjs`, `game/rewards-data.js`, `game/rewards/` | The `creative` step, the three choices, `?open=`, the Port Builder button on the map, the `creative` entry in the data, and `invite.jpg` when the build view exists. Checks 3, 6 and 8. | Small |

### Stage 3: the record's own differences

| Builder | Files | Work | Size |
|---|---|---|---|
| F. Crane Scheduler | `levels/3-crane-scheduler/` | Section 5 and the changed trigger of `cranes.bottleneck`. T8. | Medium |
| G. The first question and the speaker buttons | `levels/6-closing/`, and one `speakable()` call in each of `levels/1-agent-jobs/level.js`, `levels/4-hand-off-debugger/level.js` and `levels/5-port-rush/level.js` (and builder F adds Crane Scheduler's) | Section 7.4 and section 6's list. T7, T9. | Medium |

After each stage: one whole play at both sizes, the careless play, `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them. `games/ecotown/build.mjs` already copies the whole of `concepts/smart-port/`, so the new folders reach the built site with it; the main session confirms this in the built site before a release.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure, and none may say "swipe", "tap", "points", "score", "locked" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's briefing, badge title and career sentence are used word for word and are not listed.

**The rewards** (ids of the shared plan's section 11).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Smart Port, about the port's lights on the water at the end of the shift | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: gave a team of agents their jobs, mended what they tell each other, and chose what they bring to a person. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "A Fridge That Crosses Oceans" | 5 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 1613), proofread: some shipping containers are large refrigerators; they keep bananas and other fruit at the right temperature across oceans; without them much food would spoil before it reached the shops | 40 to 60 words |
| `R-invite` | Florence's band on the invitation | That the East Dock is empty and is the child's own to lay out, and that nothing here is tested | 25 words |
| `R-challenge` | Under the invitation's picture | The brief's optional challenge: make a dock that is good to look at and still has room for the cargo. An idea to try, not a task. | 20 words |

**Three discoveries.** One sentence each, in the past tense, beginning "You", for the slip and the book. 14 words at most. The other twelve keep their present sentences.

| Id | What it must say |
|---|---|
| `D-jobs.inspect` | You found out what each agent, and Marla, can see and do |
| `D-cranes.bottleneck` | You saw what the tide needed, and made a plan with every ship away on time |
| `D-rush.inspect` | You looked at what two different agents were told during the shift |

**Crane Scheduler.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `K-clock` | Florence's band after the 10:00 hour of the first plan | That from now on the clock keeps going, that the next hour starts when the ring round the clock is full, and that the child can press "Pause" at any time | 30 words |

**The ending.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `E-after-questions` | The button after the three questions | Go on | 3 words |

**The new first question.** To the standard of `docs/redesign/QUIZ-RETHINK-BRIEF.md`. The three answers must be of about the same length.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `Q-spec-row1`, `Q-spec-row2`, `Q-spec-row3` | The name of each row of the evidence, before its figure | Atlas has every job; each job is with the one it fits; Beacon was given the lifting | 8 words each |
| `Q-spec-ask` | The question | Why did the team in the second row get every box to its lorry? | 16 words |
| `Q-spec-a1` | The first answer | The new agents are quicker machines than Atlas | 14 words |
| `Q-spec-a2` | The second answer, the one Florence means | Each job is with the one who can see and reach its place, so the jobs go on at the same time | 20 words |
| `Q-spec-a3` | The third answer | The second team had fewer boxes to move | 14 words |
| `Q-spec-clue` | "Give me a hint", before any answer | Look at the third row: Beacon is a new agent too | 20 words |
| `Q-spec-hint1` | After the first answer | Beacon is one of the new agents, and with the lifting it moved no box, so speed is not the reason | 30 words |
| `Q-spec-hint3` | After the third answer | All three rows had the same six boxes from Sea Otter | 30 words |
| `Q-spec-yes` | Florence's reply to the answer she meant; a function of the child's own kept team where it is one of the rows | That one machine can be in only one place, and a new agent with a job that does not fit can do nothing; a team works when every job has an owner who can see and reach it | 60 words |

**Port Builder.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `B-tool-berth`, `B-tool-crane`, `B-tool-road`, `B-tool-bay`, `B-tool-remove` | The first row of tools | Berth; Crane; Road; Storage bay; Take away | 2 words each |
| `B-tool-lamp`, `B-tool-mast`, `B-tool-tree`, `B-tool-bench`, `B-tool-hut` | The second row of tools | Lamp; Flag mast; Tree; Bench; Hut | 2 words each |
| `B-day`, `B-night` | The switch | Day; Night | 1 word each |
| `B-look`, `B-look-back` | The two buttons | Look around; Back to building | 3 words each |
| `B-map-builder` | The small button on the port map | Port Builder | 2 words |
| `B-say-open` | Florence's band when Port Builder opens and while no tool is chosen | That the child can choose a piece and click a yellow square to put it there, and that the ships, the cranes and the carrier will use the dock as it is | 28 words |
| `B-say-berth` | The berth chosen | A ship comes to every berth; a berth goes on the edge of the water | 20 words |
| `B-say-crane` | The crane chosen | A crane lifts boxes from a ship at a berth close to it, and sets them down at its foot | 22 words |
| `B-say-road` | The road chosen | The carrier drives only on roads; a road beside a crane or a storage bay lets it reach them, and the roads lead to the gate | 26 words |
| `B-say-bay` | The storage bay chosen | A storage bay holds six boxes until the carrier takes them to the gate; it needs a road beside it | 24 words |
| `B-say-remove` | "Take away" chosen | Click a piece to lift it out | 10 words |
| `B-say-deco` | A lamp, flag mast, tree, bench or hut chosen | That this is to make the dock the child's own, and it can go on any free square | 18 words |
| `B-say-look` | Florence's band in the quay view | That this is the child's dock, seen from the quay. Nothing about whether it is good. | 14 words |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **The briefing card comes when the four new agents arrive, not at the end of the ride.** The shared plan puts the card straight after a game's journey. Here that would announce "a team of AI helpers" a moment before Marla says that Atlas has run the port alone for years. At the team's arrival the card is true and the team stands in the picture behind it. The cost is that the child plays the lamp toy for about two minutes before the briefing.
2. **In Agent Jobs the child still does not choose what information each agent receives.** The record asks for it. The child does choose what one agent tells the next in Hand-off Debugger. Building it into Agent Jobs as well would mean a new step, new rules and new results for that level, which is a medium piece of work and would lengthen a level that already runs its eight minutes.
3. **No harder second hour in Agent Jobs** with more kinds of cargo. The record names it as escalation for a replay. It can be added later without touching anything else.
4. **Crane Scheduler's clock runs, gently, with "Pause".** This follows the record's "while time continues" and overrules the first director's calm puzzle in turns. The first hour is still calm, each later hour waits 20 seconds, the ring waits while a crane is held or a card is open, and "Go back one hour" goes. It is the decision in this plan that most changes how a level feels, and it is in stage 3 so that it can be left out without holding anything else back.
5. **`cranes.bottleneck` is no longer given for a lucky first plan.** It needs a second plan, or the tide board read before the first hour. A child who reads nothing and plans perfectly at once goes without those 10, and can still reach the stamp.
6. **The question about the cold box that nobody plugged in is replaced** by a new first question, "Why use specialist agents?", as the record lists it, built on three fair rows of the same trial hour. The idea of the old question, that a job needs an owner, is carried by the new question's third row and by Agent Jobs itself.
7. **The three job portraits go** (harbour master, crane driver, lorry driver), and the one approved career sentence about logistics planners stands beside the badge, as the shared plan decided for every game.
8. **The fact changes** from "The box that fits everywhere" to the brief's "A Fridge That Crosses Oceans". The old fact and its drawing are deleted from the game.
9. **The postcard is one ready-made picture for every child,** the night port from the tower's balcony with the striped flag, and not a picture with the child's own flag. The child's own flag flies in Port Builder.
10. **Port Builder is a new dock beside the port, not the port itself rearranged.** The real port's landmarks are fixed by five levels that use them. The child's own dock keeps the real port in sight across the water.
11. **Port Builder has one carrier and no lorries inside the dock,** so that no two vehicles can ever seem to collide. The dock is therefore a little slower than a real one, and the cargo moves all the same.
12. **Port Builder starts from a small working dock, not from empty ground,** so that the child sees how cargo moves before reading anything. "Start again" comes back to it.
13. **Port Builder has no agents to give jobs to,** as the brief says, and no counts of boxes moved. Any count would turn free play into a result.
14. **Port Builder has a day and night switch and a view from the quay.** Neither is in the brief. Both are cheap, and seeing your own dock lit at night is this game's own kind of pleasure.
15. **Port Builder has no board on the port map,** only a small button, because the new dock lies outside the port map's picture.
16. **After a replay the ride is left out but the lamp toy is played again,** because the briefing card follows the toy.
17. **In stage 1 a finished game still opens on its port map,** and the three choices arrive with Port Builder in stage 2, so that "Continue Creating" never leads nowhere.
18. **The badge's picture is a coral box on a crane's hook,** and its edge is the port's teal.

## What was and was not checked for this plan

Read for it: the brief's catalogue rules and its record of game 10; the shared plan, whole; the audit of Smart Port; the READMEs of `explorer/` (records, rewards and read-aloud); the City Streets plan as the worked example; the game page's code, whole; the closing's code, whole; the port's README, layout, record and ledger; the briefs of the opening, Agent Jobs, Crane Scheduler, Port Rush and the closing's questions; Crane Scheduler's notes; and the contact sheet of the whole play with one picture of the port map.

Not done: no picture was rendered and no page was opened. The East Dock's join to the real port, its two cameras, the sizes of the squares and of the nine pieces, and the reward pictures are figures on paper, each with a test picture named above. `buildPort()` was read only at its head, so the builder of Port Builder may find something of the real port standing where the new ground goes, and reports it (T6). The closing's `scene.js` and its balcony camera were not read; the postcard relies on that view as the contact sheet shows it. `jobs()` in `port/sim.js` was not run for the new question's three rows; the figures 2, 6 and 0 are those the level's brief says must come out. The levels' sample paths were not run to confirm that each earns all three discoveries after the changed triggers.
