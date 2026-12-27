# Rocket Base and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Rocket Base, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 12 runs from line 1765 to line 1911. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/rocket-base.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. In this game the machines that can fall short are a sensor, Tick (whose checklist is short) and Compass, and Florence reports what the instruments and the tests show. Where the brief says "Florence's alerts", "let Florence navigate" and "Florence flags one last unusual condition", the alerts stay the console's, the navigating stays Compass's and the last warning stays Wen's balloon panel, as built. The game is played with a mouse on a laptop screen, at 1280 by 720 and at 1366 by 768. No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on Rocket Base that stay**, because the brief does not speak against them: the three lift-off views of round 3; Go, Wait and No-Go as the names of the three decisions; the title screen, the world map and the ride that open the game; the round map button; the base map with its signboards and marks; the Evidence Wall; instruction pages with "Next" and "Back"; the form of Florence's questions (answerable from the evidence on the sheet, a real decision, "Give me a hint"); the words as the writer wrote them; and the music.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`; paths that begin with `base/`, `game/` or `levels/` are under `rocket-base/`. "The game page" is `game/game.js` with `index.html`. "A level" is one of the pages that the game page opens in a frame. "The record" is `rocketbase.v1`. "The list" is `rocketbase.game.v1`, the list of finished levels from 0 to 6. The picture above Florence's band is 1280 by 530 pixels at 1280 by 720.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| 1. Engine Fire | `levels/1-engine-fire/` | It already is the record's mini-game. It stays as it is. |
| 2. Shake Test | `levels/2-shake-test/` | It already is the record's mini-game, with the weighing dial as the record's "small weight". It stays, with two discovery triggers changed (section 3). |
| 3. Navigation Malfunction | `levels/3-navigation-malfunction/` | It already is the record's mini-game. It stays as it is. |
| 4. Abort Drill | `levels/4-abort-drill/` | It becomes the record's mini-game with one named addition: after the board has been wired and drilled, a short live drill in which three alarms come against a clock, the child looks and answers by hand, and the child's own board answers when the clock runs out (section 5). |
| 5. T-Minus 60, which is also the final challenge | `levels/5-t-minus-60/` | It already is the record's mini-game and its final challenge. It gains the second warning that its own brief designed and left unbuilt, so that a later run can rightly end in Go (section 6). |
| Creative exploration, "Rocket Workshop and Flight Playground" | Nothing | It is built new, in a new folder `levels/7-rocket-playground/`, on the base's beach, from the base, its people and the foam rocket's idea (section 9). |

The opening (`levels/0-opening/`) and the closing (`levels/6-closing/`) are not mini-games of the record. The opening stays and gains the briefing card. The closing is cut into pieces for the new order of the ending and loses the fact card and the three jobs (section 8).

Where the built game does not meet the record, said plainly:

- **Abort Drill is calm where the record is fast.** The record asks for "a high-speed emergency simulation" in which the child diagnoses the failure and chooses the procedure, with less time for failures nearer launch. The built level has the child decide everything beforehand on a board. The board is kept, because it is the record's own AI-literacy moment ("designed behaviour for uncertainty and failure") in a form a child can hold in the hand. The live drill of section 5 adds the fast part and gives the board its meaning: it is what answers when nobody has time.
- **The record's discovery "test delayed versus immediate response" is not what the built trigger rewards.** The built `abort.timing` rewards running one trouble at two moments. It is moved to the live drill, where an answer by hand and an answer left to the board can be compared (section 3).
- **The record's discovery "compare two possible weaknesses" is not what the built trigger rewards.** The built `shake.compare` rewards one part seen after two kinds of shake. It is changed to two different parts measured against their own limits (section 3).
- **One route to `shake.improve` needs no improvement.** A first long launch shake that happens to hold every part awards it. That route is taken away (section 3).
- **The record's escalation for T-Minus 60, "different final warnings change whether the correct call is launch or delay", is not built.** The level's own brief describes it as "the replay warning" and it was left out for time. Section 6 builds it.
- **In Navigation Malfunction the child does not choose between three buttons named "continue", "recalculate" and "fall back".** The child flies on, covers the instrument that Compass should stop trusting so that Compass works its path out again, or hands over to Zara. Those are the record's three choices as actions, and the level stays as it is (decision 5).
- **Nothing asks the child to say why speed was not the goal in Abort Drill.** Florence says it at the end of the live drill, from what the child did. The child's own justifying is in T-Minus 60, where evidence is pinned under the decision (decision 4).
- **The record's three recap prompts are not all asked.** The built first question is the record's first prompt and the built third question is its second. No question asks the third prompt, "Why can No-Go be correct?", by itself. Section 8.4 puts a new question about it in place of the question about the fuel pipe bracket.

---

## 2. The catalogue entry and the data

The game's id is `rock` and its prefix is `rocketbase`, as `explorer/catalogue.js` already has them. The list keeps its shape, `{ done: [...] }`, because the start page and the maps read it.

New file `game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'rock',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'mission-safety-lead', title: 'Mission Safety Lead',
    career: 'Aerospace test engineers check spacecraft systems carefully before they are used in real missions.',
    colour: '#e2572c', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Safety testing',
  briefing: 'Your rocket is almost ready for launch! Florence can help check its systems, but you\'ll need to investigate anything unusual. Can you decide when it\'s safe to begin the adventure?',
  creative: { key: 'rocketbase.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: false },   // stage 2
};
export const KEYS = ['rocketbase.v1', 'rocketbase.game.v1', 'rocketbase.ride.seen'];   // what a replay clears; the quiz answers are inside rocketbase.v1
export const NAMES = ['The opening', 'Engine Fire', 'Shake Test', 'Navigation Malfunction', 'Abort Drill', 'T-Minus 60', 'The closing'];   // LEVEL_NAMES of base/layout.js
export const POSTCARDS = { coral: 'rewards/postcard.jpg', teal: 'rewards/postcard-teal.jpg', violet: 'rewards/postcard-violet.jpg', sky: 'rewards/postcard-sky.jpg', leaf: 'rewards/postcard-leaf.jpg' };
export const POSTCARD_KEY = 'rocketbase.postcard.v1';   // { colour }: the colour of the rocket the child last launched; never in KEYS
```

The badge's title, the career sentence and the briefing are the brief's, word for word. The badge's edge is the orange of the launch tower and the recovery boat, `#e2572c`. The concept label on the screen comes from `explorer/words.js` (`W-concept-rock`), which already holds the writer's plainer label.

**The postcard carries the child's own colour.** The postcard is one ready-made picture in each of the five paint colours. When T-Minus 60 ends, the game page writes the colour of the child's Kestrel into `rocketbase.postcard.v1`. Wherever the game page calls `reveal()`, `myDiscoveries()` or `finishedChoices()`, it passes `{ ...REWARDS, picture: POSTCARDS[colour] }`, with the colour from that key, and coral when there is none. The Passport shows the ready-made coral picture, as the shared plan's section 1.6 allows.

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger stays in `base/discoveries.js`, with `game: 'rocket-base'` and `key: 'rocketbase.discovery.v1'`. Each of the five mini-games has 5 for noticing, 5 for testing and 10 for improving, which is 20 for each and 100 in all. The child never sees a figure or the word "points". No id changes.

| Id | Points, kind | The record's event | The trigger | Verdict |
|---|---|---|---|---|
| `engine.inspect` | 5, notice | Inspect warning signs | At a warning, the child clicked a gauge and its pair stands side by side. | Stays. |
| `engine.test` | 5, test | Test a likely cause | At a warning and before choosing an action, the child tapped a wire or asked Gus, and what it showed is on the screen. | Stays. |
| `engine.safe` | 10, improve | Choose a safety-first action based on evidence | At a warning the child eased back to "Low", looked at two or more things and chose the action the evidence supported. | Stays. |
| `shake.inspect` | 5, notice | Inspect vibration evidence | After a shake of the child's own, the child has read the paint line of a third part. | Stays. |
| `shake.compare` | 5, test | Compare two possible weaknesses | **New.** The child has asked Priya to measure a second, different part that moved a little, and her answer for it is on the screen (`S.measured` holds two parts). `at` is the ring of the part just measured. | Changed in stage 1. Its `why` is the writer's `D-shake.compare`. Florence's sentence about the kind of shake (`WD.compare`) is still said once, where it is said now. |
| `shake.improve` | 10, improve | Improve the design or escalate a concern | As built, without its last route: the line `if (S.launches.length === 1 && r.held === 8) …` in `improveAfter()` is taken out. The three routes that follow from evidence stay. | Changed in stage 1. |
| `nav.sources` | 5, notice | Check more than one navigation source | In one freeze, the third dot has gone up. | Stays. |
| `nav.compare` | 5, test | Compare competing readings | The child has seen one freeze in which one dot stood apart and one in which all three agreed. | Stays. |
| `nav.diagnose` | 10, improve | Identify whether the issue is data, hardware or a faulty assumption | The child covered a culprit and the next flight reached ring 12. | Stays. |
| `abort.triggers` | 5, notice | Inspect trigger conditions | The child has opened all three trouble lamps. | Stays. |
| `abort.timing` | 5, test | Test delayed versus immediate response | **New, in stage 3.** In the live drill, one alarm has two results on the board, one answered by the child's hand and one in which the clock ran out and the board answered. It is awarded when the second of the two results is shown. `at` is that alarm's socket. | Changed in stage 3, with the live drill. Until then the built trigger stays. Its `why` is the writer's `D-abort.timing`. Florence's sentence "The moment matters" is still said once, where it is said now. |
| `abort.safest` | 10, improve | Take the safest defensible action | A full drill has ended with 6 of 6 safe, after the child moved at least one plug because of what a drill showed. | Stays. |
| `count.review` | 5, notice | Review unresolved risks | The child has asked all five stations and has opened a card on the Evidence Wall. | Stays. |
| `count.compare` | 5, test | Compare launch and no-go evidence | At the warning, the child has looked at both Tick's checklist and the balloon panel. On a run with the second warning (section 6): at both Tick's checklist and one of the three things that show the hatch. | Stays; widened in stage 3. |
| `count.justify` | 10, improve | Make and justify the final decision | The child has kept a decision with evidence pinned to it that covers it. | Stays. |

**The clean-up of the ledger file, in stage 1.** The whole `card` entry (the old fact and its drawing) is taken out, because the fact is on the postcard. Every `clue` is taken out, because clues are no longer shown. The words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard` are taken out. `LEVEL_WORDS`, the function `ev` and the comment that says "NOT FINISHED" are taken out, and the file's first comment says what the file is. `base/discoveries-check.mjs` is changed so that it no longer asks for a clue or a card and still proves that the points add up to 100 and that every event has a `for` and a `why`.

**The sums, to be proved by the check script of section 12.** The sample path of the whole play must earn 75 or more. A child who clicks through, taking the first thing offered each time and never looking twice, must end below 75 and must still finish the mission with the postcard and the badge. The script prints which ids each path earned. If the whole play's sample path earns less than 75, the builder reports it and changes no trigger. Nothing in the game waits for a discovery.

---

## 4. The briefing and the opening of the game

The order when the first attempt begins is: the offer of Game 0, the title with "Start", the world map, the ride with the capsule, the arrival on the launch lawn, **the briefing card**, Captain Imani's page, the paint and the patch, and the rest of the opening as now.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. Before it opens the opening for an attempt in which nothing has been played, the game page shows its base map as an empty list makes it, with every signboard away, the corner buttons hidden and nothing pressable, and calls `await offerStartHere({ name: 'Rocket Base', then: location.href })`. Then it opens the opening as now.
3. **The briefing card stands over the launch lawn.** In `levels/0-opening/level.js`, `land()` brings the camera onto the lawn. At the start of `toldPages()`, before Imani's bubble and the page `told-1`, the level sets `ST.phase = 'brief'`, clears Florence's band, and calls `await briefing({ id: 'rock', text: REWARDS.briefing })`. When the card's button is pressed, the phase becomes `'pages'` and the page follows as now. The card resolves at once if this attempt has had its briefing, so "Change Kestrel's colour and patch" on the base map never shows it. Test picture T4 must show the card with Tick at its left, Captain Imani at its right, the hall's door above it, and no band, glass or corner button.
4. In the game page, `watch()` adds `'brief'` to the phases during which the frame is "whole", so that the round map button is out of sight while the card shows.
5. **A later attempt** (after "Replay Mission") opens the opening with a new address setting, `begin=lawn`, which starts a real play at `land()`: no title, no world map and no ride, and then the card, the page and everything after it, with the record written and the messages sent as in a whole play. The setting `at=` stays for checking only.

The card comes at the arrival and not before the ride, because it speaks of "your rocket", and the lawn is where the child first sees Kestrel standing in the hall's door.

---

## 5. Abort Drill gains the live drill (stage 3)

This is made in `levels/4-abort-drill/` and in `base/record.js` (the `abort` field only) by one builder. `base/abort-model.js` is not changed: every outcome comes from `drill(trouble, when, response)` as now. The level's `BRIEF.md` gets one section at its end, "The live drill", that copies this section, and its steps 12 and 13 are renumbered after it.

### 5.1 What it is

When the full drill of six has been run and its result is on the board, Captain Imani runs three alarms without saying which is coming. Each has a clock that is shorter than the one before. The child may look at the trouble's lamp to find out what it is, and then presses one of the four response posts. If the clock runs out first, the board answers with the plug the child wired for that socket. So the child finds out two things with their own hand: that looking for a moment finds a gentler safe answer than the fastest one, and that a plan made beforehand is what keeps the crew safe when there is no time.

### 5.2 Step by step

1. **The way in.** At the result of a full drill (the brief's step 11), the yellow way on at the right end of the band is `A-live-go` in place of "Finish", until the live drill has been run once in this visit. "Change the board and drill again" stays on the rail.
2. **Imani explains, held** (`hold()`, name `live`). Imani, in a bubble, `A-live-imani`. Florence, `A-live-say`. "Next".
3. **The board changes its dress.** The six result pictures of the full drill are cleared. The three sockets that the live drill uses stay bright: "Hatch sensor blinks" on the pad, "Compass says: I cannot tell" on the pad, and "Engine pressure falls" after lift-off. The other three sockets, their wires and their discs go to 40 per cent. No plug can be moved during the live drill.
4. **An alarm.** The warning chime sounds, the trouble's lamp lights and blinks, and the beacon on the rail turns. The drill clock shows where the pretend countdown stands. Under the drill clock a white bar, 240 pixels wide and 10 high with a dark edge, runs empty from right to left in the alarm's time. The four response posts stand on yellow plates and can be pressed. The lit lamp has a yellow rim and can be pressed. Nothing has the travelling outline, because the answer is the child's own.

   | Alarm | The drill clock shows | The bar's time |
   |---|---|---|
   | 1. Hatch sensor blinks, on the pad | "T-minus 40" | 20 seconds |
   | 2. Compass says: I cannot tell, on the pad | "T-minus 8" | 14 seconds |
   | 3. Engine pressure falls, after lift-off | "T-plus 5" | 8 seconds |

5. **Looking.** A press on the lit lamp opens its card beside it, with the same words as in the wiring step. The bar goes on running while the card is open. The card closes when a post is pressed or the bar is empty.
6. **Answering by hand.** A press on a post stops the bar. A spark runs from the lamp straight to that post, the response plays in its short form of two seconds, and the result picture appears under the socket with the small ink words `A-live-hand` under it. The first time "Escape" is used in this visit and it has not been shown in full yet, it is shown in full, as the brief's step 8 says.
7. **The clock runs out.** When the bar is empty, the spark runs along the child's own wire from the socket to the post where its plug stands, the response plays in the same short form, and the result picture appears with the small ink words `A-live-board` under it.
8. **Florence says what happened** in the level's existing sentence for that outcome. When the board answered, she first says `A-live-timeout`. The sentence stays until the child presses "Next", which is the next press, and the next alarm follows two seconds after it.
9. **After the third alarm, the result.** The three result pictures stand under their sockets, each with its small words. Florence says one of two sentences. `A-live-end-best` is said when the three alarms ended, in order, with the flight going on, the flight going on, and the crew safe with the flight lost, and the child opened a lamp's card in at least one alarm before answering it by hand. `A-live-end-other` is said in every other case. There is no tick, dash or cross for the whole drill, and no count.
10. **Trying again.** The discs under the three bright sockets are yellow, and a press on one runs that alarm again with its own clock. When an alarm has an earlier result, that result's picture stays at half size to the left of the new one, with its own small words. Florence says `A-live-try` once, after the first result. On the rail, "Change the board and drill again" goes back to the wiring with the wires as they are and the live results cleared. At the right end of the band is "Finish", which is the next press.
11. **"Pause".** While a bar runs, a small still yellow button stands at the left end of the band's tray, with the words "Pause" and "Play" that T-Minus 60 already uses. One press stops the bar and makes the posts and the lamp plain, and one more press lets the bar go on. The bar also waits while an instruction page shows. With `?speed=`, the bar's times are divided by the speed.

The discovery `abort.timing` is awarded at step 10 or step 7, at the moment one alarm first has one result by hand and one by the board (section 3).

### 5.3 The record

The field `abort` gains `live: { answers: [{ trouble, when, by: 'hand' | 'board', looked: true or false, response, outcome }], tries }`. It holds the first live drill's three answers and is written once, when the third alarm of the first live drill ends. The ready-made value in `base/record.js` gains `live: { answers: [hatch on the pad, by hand, looked, hold, goesOn], [compass on the pad, by hand, not looked, hold, goesOn], [pressure after lift-off, by board, not looked, escape, lost]], tries: 1 }`. Nothing else reads it yet.

Test picture T8 shows alarm 3 half-way through its bar: the clock at "T-plus 5", the bar half empty, the lit lamp with its card open, the four posts on yellow plates, "Pause" in the tray, the result pictures of alarms 1 and 2 under their sockets with their small words whole, and nothing over the capsule or a face. A second picture shows one socket with an earlier result at half size beside a new one. If the two do not fit under a socket with their words whole, the builder reports.

---

## 6. T-Minus 60 gains its second warning (stage 3)

This is made in `levels/5-t-minus-60/` by one builder, with one new file `base/hatch-model.js`. It carries out the section "The replay warning" of the level's `BRIEF.md`, which is the design; what follows settles the points that section leaves open.

- **When it comes.** The first run of launch morning in an attempt always has the high-wind warning, as now, and that run is the one written to the record and the one that completes the mission. In the same visit, runs alternate: the second has the hatch warning, the third the wind again. When the level is opened again from the base map and the record already holds `count`, the first run of that visit has the hatch warning.
- **The warning.** At 52 the chime sounds and the beacon turns on the Crew console, not on Wen's. The sign there shows the warning's words, `N-hatch-warn`. Tick's sign says `N-hatch-tick`, which must say that hatch sensor 1 reads shut, that all twelve checks pass, and that Tick is continuing. Imani holds the clock as now. Florence, held, says `N-hatch-held`.
- **The four things to look at**, each with a yellow ring: the hatch panel on the Crew console, which opens large with two lamps, sensor 1 steady with the word for shut and sensor 2 blinking (`N-hatch-panel`); the pad camera's screen, which opens large and shows the capsule's hatch closed with the crew arm beside it (`N-hatch-cam`); the capsule screen, where Zara says, in a bubble, `N-hatch-zara`; and Tick's checklist, in which the one line about the hatch names sensor 1 only.
- **Florence sums up without advising**, held, once two or more have been looked at: `N-hatch-know`. It must say what sensor 2 shows, what sensor 1, the camera and Zara each show, and that the decision is the child's.
- **The decisions.** "Go" starts the clock again and the launch follows as now. "Wait" keeps the clock stopped while Tomas reaches over and presses the hatch from inside, which takes three seconds on the capsule screen and changes nothing; the clock on the wall moves on five minutes, Florence says `N-hatch-waited`, and the child decides again with the same evidence. "No-Go" is held with `N-hatch-nogo`; the next morning opens with both hatch lamps steady and no warning, and the count runs to the launch.
- **Pinning.** The things that can be pinned on this run are the hatch panel, the pad camera, the capsule screen, Tick's checklist and the four cards of the Evidence Wall. `base/hatch-model.js` gives `covers(decision, evidence, waited)`: "Go" is covered by the hatch panel, the pad camera or the capsule screen; "Wait" is covered by the hatch panel, and only before the first wait of the run; "No-Go" is covered by nothing. A decision that is not covered gets Florence's guiding sentence, `N-hatch-guide`, in the place of the present one, and the child may keep it or take it back, as now.
- **The result** is the row of pinned cards as now, each with its time, the words for the hatch warning in place of the high wind (`N-hatch-row`), the decision and the evidence. Florence's one sentence made from the row has two forms: `N-hatch-result-go` and `N-hatch-result-other`.
- **Nothing else changes**: the three lift-off views, the radio call, "Run launch morning again", "Finish" and the end.

Test picture T9 shows the hatch warning held: the beacon on the Crew console, the four rings, Tick's sign, Imani's bubble, and the clock at "T-minus 50 and holding", with no ring under a bubble.

---

## 7. What a level's page gains, and what is taken away

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call. In this game the people and the machines speak in bubbles, and their words are said nowhere else, so every bubble gets a button.

- In every level and on the closing: the one function that shows a person's or a machine's bubble calls `speakable()` on the bubble when its words are in. Test picture T10 shows one bubble of each level with its button; if the button covers the speaker's name, the name moves right by 44 pixels.
- Engine Fire: the heat picture opened large, with its sentence.
- Shake Test: the close look at a part, with its words and Priya's answer.
- Navigation Malfunction: the wind map card, the route plan card, and the printed strip by the hatch when it is opened.
- Abort Drill: a trouble lamp's card, and the strip from the drill clock.
- T-Minus 60: the balloon reading opened large, Tick's checklist opened large, a card of the Evidence Wall opened large, and in stage 3 the hatch panel and the pad camera's screen.
- The closing: the page of notes.
- The base map: the Evidence Wall opened from Launch Control, as one sheet.

Nothing else gets one: gauges, dials, signs, the clocks, plates, the result pictures and the pinned rows are labels or figures, or are already said in Florence's band.

**Taken away.**

- In the closing: the fact card step (`fact()`, the steps `card` and `no-card`, the import of `factCard` and the sentence about a card lying face down), and the three jobs (`jobs()`, the job cards, `WD.jobs` and `WD.jobsSay`). The career sentence beside the badge replaces the jobs.
- In the closing's last picture: the line "Chapter 3 is coming.", because Chapter 3 is built. The writer's `F-ch3` stands in its place.
- In the ledger file: the things named in section 3.
- In the game page: the question "Start again from the beginning?" with its two buttons and `newGame()`, which the shared `askReplay()` replaces; and the `map`, `button` and `finished` options given to `discoveries()`, because "My discoveries" now opens the shared sheet.
- In the closing's questions (stage 3): the question about the fuel pipe bracket, with its notebook page, its captions and its replies.

---

## 8. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell.

### 8.1 The moment the final challenge ends

The final challenge ends when the first run of launch morning has shown its result and the level reaches its end step, where it sends `{ rocketBase: 'end', part: 'count' }`. On that message the game page writes 5 into the list as now, writes the colour of the child's Kestrel into `rocketbase.postcard.v1`, and calls `m.complete(DISCOVERIES)`. The last discovery of the level is awarded before that moment, so everything found counts for the stamp. When T-Minus 60 is played again later in the same attempt, the call gives the same answer.

When the level then sends `next`, and the ending has not been run in this attempt (`m.stage()` is null), the game page does not go back to the base map. It calls:

```js
closing({ id: 'rock', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

In stage 1 the `creative` step is left out, and the ending passes over it.

### 8.2 The closing page is cut into pieces

`levels/6-closing/index.html` takes one new address setting, `seg`.

| `seg` | What it plays | How it ends |
|---|---|---|
| (none) | The whole closing as today without the fact card and the jobs: the radio call, the clipboard, the Mission Debrief and its notes, the three questions, the second radio call, the look up the white trail, the world and the red light. This is what signboard 6 on the base map opens once the ending has been seen. | As today: `end`, and `next` on its last button. |
| `debrief` | The radio call, the clipboard, the Mission Debrief and its page of notes, and then the three questions on the same page. After the last answer or "Skip the questions", the band shows Florence's existing closing sentence (W102, only if the last question was answered) and one yellow button, `E-after-questions`. | The page sends `{ rocketBase: 'debriefed', part: 'closing' }` when the way on to the questions is pressed, and `{ rocketBase: 'asked', part: 'closing' }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question. |
| `farewell` | The second radio call with the small red light, Wen's two words, the look up the white trail, the world of twelve games, the dark sky with the red disc, Florence's last sentence, the line `F-ch3` under the disc, and the last button. | As today: `end` at the end step, and `next` on the last button. |

Florence's sentence at the radio call and Imani's sentence at the clipboard stay. The discovery glass is not shown in any piece.

### 8.3 The five steps

- `creative()` opens `../levels/7-rocket-playground/index.html?ending=1` in the frame and is over when that page sends `{ rocketBase: 'left', part: 'playground' }`. The round map button over the frame does the same as the page's leave button during this step. The creative world does not start from the mission, so `askReplaceWorld()` is never called.
- `debrief()` opens `6-closing/index.html?seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `?seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the base map as the list makes it (sunrise, the pad empty, the white trail), with every signboard away, the corner buttons hidden and nothing pressable, and calls `reveal({ ...REWARDS, picture: POSTCARDS[colour], stamped: m.stamped(), onDone })`. Test picture T5.
- `farewell()` opens `6-closing/index.html?seg=farewell`. On its `end` the game page writes 6 into the list. On its `next` the page goes to the world map, `../../world/index.html?from=rock`, as the closing does today.

The round map button is hidden during the debrief, the questions, the reveal and the farewell, as the glass is.

### 8.4 The three questions

The brief's prompts are, in order: what an unusual reading should trigger, what testing proves, and why No-Go can be correct. The questions keep the form the owner approved on 10 December: each is about something on its own sheet and has three answers that a child who played could hold.

- **Question 1 stays as built.** It is the question from Engine Fire about why a new sensor could not cure the second warning, and its reply ends with what an unusual reading should make the team do: look at the partner sensor first.
- **Question 2 is the built third question, unchanged**, moved up one place: what the team knew at 05:42, with the high wind at 95 and Kestrel tested to 50. It is the brief's "What does testing prove?".
- **Question 3 is new, in stage 3, and replaces the question about the fuel pipe bracket.** It is the brief's "Why can No-Go be correct?", built on one fair comparison.
  - **Asked when** the record's `count` holds one decision or more.
  - **The evidence, on the left**, is three rows, each one morning that began at 05:42 with the high wind at 95, drawn from `morning()` in `base/wind-model.js` when the page is built and never written by hand. Each row has a small picture and the figures it ends with. Row 1, "Go": the wall clock stopped at "T-minus 10" with the red octagon, and its caption `Q-nogo-row-go`, which must say that the fail-safe stopped the clock. Row 2, "Wait": two balloons, the clock at 06:22 with the high wind at 35, and the caption `Q-nogo-row-wait`, which must say that Kestrel lifted off at 06:24. Row 3, "No-Go": the pad at dawn with Kestrel made safe, the next morning's high wind at 30, and the caption `Q-nogo-row-nogo`, which must say that Kestrel lifted off the next morning. The pictures are the closing's existing pictures for the trade-off cards (`pics.js`), with the clock picture for row 1. If the child's own morning is one of the three rows, the child's patch stands at the end of that row.
  - **The question (`Q-nogo-ask`)** must ask what No-Go gave up and what it kept.
  - **The answers** are words, in this order: `Q-nogo-a1`, that it gave up the whole mission, which is tempting and which row 3 rules out, because Kestrel flew the next morning; `Q-nogo-a2`, that it gave up one day and kept Kestrel out of a wind that nobody had tested, **which is the answer Florence means**; and `Q-nogo-a3`, that it gave up nothing, because the launch went ahead in the end, which row 3 rules out, because the lift-off was a day later than in row 2. The programmer finds the answer from the model: the row for No-Go ends in a launch, and its day is later than the row for Wait.
  - **Florence's reply** has three forms by the child's first decision: `Q-nogo-reply-wait`, `Q-nogo-reply-nogo` and `Q-nogo-reply-go`. Each must end with the idea that stopping costs something real and can still be the right decision when nobody knows what would happen.
  - **The hints**: `Q-nogo-hint` before answering must send the child to the last figures of rows 2 and 3; `Q-nogo-hint-a1` must point at the lift-off in row 3; `Q-nogo-hint-a3` must point at the two days.
  - **The movement of the evidence** when Florence shows the answer she meant: the day in row 3 pulses, then the octagon in row 1, then the words for the tested line. **The reward:** Captain Imani nods.
  - `debrief.quiz` in the record keeps three entries in the new order. The built `q2()`, its notebook picture and its styles are removed.

Until stage 3, the three built questions are asked in their built order.

---

## 9. The creative play: Rocket Workshop and Flight Playground

### 9.1 What it is

On the beach of Rocket Base, the morning after the launch, the child has a big foam rocket of their own. In the workshop the child chooses its nose, its fins, its two colours, its patch and the trail it leaves. In the playground Wen stamps on the air plunger, the rocket pops into the sky, and the child flies it with one stick: push up and it puffs upward, lean left or right and it drifts that way. The child can bring it down gently so that it stands on its tail, hop it from the sand to a raft on the sea, bump the weather balloons, or let it flop on the sand, which is funny and breaks nothing. Nothing is counted, marked, timed or judged, and nothing is required: the rocket can stay on its stand for as long as the child likes.

It keeps the brief's limits. The rocket is foam, the launcher is an air plunger of the kind in the opening, and there is no fuel, no countdown, no checklist and no procedure of a real launch. It also carries the fact on the postcard in the child's own hand: a rocket that comes back and lands on its tail.

It is a new level, `levels/7-rocket-playground/`, with `index.html`, `level.js`, `level.css`, `scene.js`, `craft.js`, `flight.js`, `flight-check.mjs` and `play.mjs`. It imports the base (`base/base.js`, `folk.js`, `mats.js`, `rocket.js`, `alive.js`, `base-sound.js`) and changes none of it.

### 9.2 The place and the two views

- **The base.** `buildBase(s, { hour: 10, people: [], haze: 0.45 })`, with `B.setRocket('flown')`, `B.setTrail(false)` and the five flags up. It is a bright, breezy morning. Kestrel has gone, and the pad stands empty in the distance.
- **The flight plane** is the upright plane at z = 28, running from west to east across the beach: grass at the left, the sand sloping down to the right, and the sea from about x = 33. The rocket moves only in this plane. It may fly between x = 6 and x = 46 and up to 13 units above the grass.
- **The stand** is at x = 11 on the grass: a wooden trestle with an upright tube, a hose and a round foot plunger 0.9 units across, built like the launcher of `foamModel()` in `base/rocket.js`, four times as large. Wen stands beside the plunger.
- **The playground view** is from the beach, at a child's eye height, looking north: `eye: [26, groundAt(26, 57) + 1.6, 57]`, looking level at the plane, `fov: 38`, with the camera's `shift` set so that the picture shows the plane from 6 units below the grass to 14 units above it. The builder sets the shift, gives its value in the notes, and proves it with test picture T1. T1 must show: the stand and Wen at the left, the whole slope of sand, the sea at the right with the two raft places, sky over at least three fifths of the picture, the launch tower and the empty pad small in the distance at the left, and the jetty and the orange boat behind the plane at the right. In the foreground, 7 units from the camera in the left third, Gus and Priya stand side by side, half turned to the sea, each at least 200 pixels tall, watching the rocket with their heads. Booster the cat lies on a striped deck chair in the foreground at the right, clear of the band. Nothing in the foreground may cover the plane between x = 14 and x = 46.
- **The workshop view** is close on the stand: `eye: [15.5, groundAt(11, 28) + 1.5, 36.5]`, `at: [11, groundAt(11, 28) + 2.6, 28]`, `fov: 40`. The rocket stands on its stand and is at least 280 pixels tall. In this view Gus stands at the rocket's left with a spanner, at least 120 pixels tall with his face to the camera, and Priya at its right with her clipboard. Test picture T2. The two views cut with a fade of 0.4 seconds, and the people are put in their places for the view during the fade.
- **Three weather balloons** float on strings in the sky of the plane, at (18, 9), (30, 12) and (41, 8) in x and height above the grass: pale round balloons 1.2 units across, each with a small card hanging under it. Two gulls stand on the stand's trestle. The seal lies on the first raft place when no pad is there.

### 9.3 The rocket and its parts

`craft.js` builds the rocket from the kit's cylinders, cones and boxes, 4 units tall with its nose, standing on its tail. It gives `craft(parent)` with `set(world)` and `root`.

- **The body** is a cylinder 0.42 in radius and 2.4 tall in the body colour, with two bands 0.22 tall in the trim colour, a round window 0.3 across with dark blue glass and a trim ring, and a dark nozzle cone under it. The patch is a disc 0.26 in radius on the front, under the window.
- **Three noses**: `0`, a plain cone 1.0 tall; `1`, a round dome 0.7 tall; `2`, a long thin cone 1.3 tall with a small ball on its tip. The nose is in the trim colour.
- **Three kinds of fins**, four of each, in the trim colour: `0`, small straight fins 0.5 tall and 0.4 deep; `1`, swept-back fins 0.9 tall and 0.7 deep whose tips reach below the nozzle; `2`, big round fins, each a flat disc 0.9 across.
- **The colours** are the five of `BANDS` in `base/mats.js` and white. The body may be any of the six, and the trim any of the five.
- **The patches** are the four of `PATCHES` in `base/rocket.js`.
- **Three trails**: `0`, soft white puffs, made with `steam()`; `1`, three ribbons in the trim colour, 2 units long, that wave behind the nozzle; `2`, clear bubbles with a pale rim that rise and pop after one second.

**What the fins do.** The fins change how the rocket flies, and Florence says so in one sentence when a kind is chosen (`C-fin-say-0`, `C-fin-say-1`, `C-fin-say-2`). The small fins turn quickly and fall fast. The swept fins are steady. The round fins float down slowly. The nose, the colours, the patch and the trail change only the look.

### 9.4 The flight

`flight.js` holds the flight without three.js, so that `flight-check.mjs` can prove it. Distances are in units and times in seconds.

- **The state** is the place of the rocket's tail (x, y) and its speed (vx, vy).
- **The stick** gives two numbers: `sx` from -1 to 1 and `sy` from 0 to 1 (only upward counts).
- **Each moment**: `vy += (15 * sy * lift - 7) * dt` and `vx += side * sx * dt`; then both speeds lose `drag * speed * dt`. `lift` is 1 up to 13 units above the grass and falls evenly to 0 at 15 units. Beyond x = 6 on the left and x = 46 on the right a breeze pushes back with `3 * distance` units a second squared, and the windsock on the stand points the way of the breeze.
- **By the fins**: small, `side` 9 and `drag` 0.9; swept, `side` 6 and `drag` 1.4; round, `side` 6 and `drag` 2.0.
- **The launch** from the stand gives `vy = 12`.
- **How it looks**: the rocket leans by 4 degrees for each unit a second of `vx`, to 22 degrees at most, and always keeps its nose up. The trail shows while `sy` is above 0.1 and for the first second after the launch.
- **Coming down** onto the grass, the sand or a pad: if the speed downward is 4.2 or less and the speed sideways is 3 or less, the rocket **stands**: it lands on its tail with one small bounce and a soft thud. Otherwise it **flops**: it tips over onto its side with the opening's sliding whistle and "flumpf", bounces once and lies still, and Booster lifts his head. Coming down onto the sea beside a raft, it **splashes** and then bobs upright like a cork.
- **Standing on the pad**, with the tail inside the pad's ring: the pad's small flag pops up, the ring glows teal for two seconds, Gus and Priya throw their arms up, and the kit's jingle plays. This happens every time, the same way, and nothing keeps a count.
- **Taking off again.** A rocket that stands anywhere takes off again when the stick is pushed up, so the child can hop from place to place. A rocket that has flopped or splashed stays where it is until the child presses `C-back`, and then Wen reels it back to the stand along a thin line in one second.
- **The balloons** swing away when the rocket touches them and swing back in two seconds, with a soft "boing". The gulls hop when it passes within 2 units.

`flight-check.mjs` proves, with no stick: each kind of fins comes down within half a unit of the stand; the small and the swept fins flop and the round fins stand; with the stick held up at 0.5 every kind hovers or climbs; and no flight can leave x from 4 to 48 or rise above 15.5.

### 9.5 The stick and the buttons

Florence's band keeps its height. Test pictures T1 and T2 prove each arrangement.

**In the playground view**, from left to right in the tray: two small still yellow buttons one above the other, `C-to-shop` and `C-tool-pad`; then the stick; then one yellow button, `C-launch`; then the shared leave button at the right end.

- **The stick** is a ring 132 pixels across, drawn as a dark line on the paper, with a round yellow knob 56 pixels across in its middle, raised. While the mouse button is held down anywhere inside the ring, the knob goes to the pointer, and it follows the pointer for as long as the button is held, staying inside the ring. `sx` and `sy` are the knob's distance from the middle, as shares of the ring's radius. When the button is let go, the knob springs back to the middle. No key on the keyboard does anything.
- **`C-launch`** shows while the rocket is on its stand, and Wen stamps on the plunger when it is pressed. While the rocket is anywhere else, the same place holds `C-back`.
- **The travelling outline** is on `C-launch` until the first launch of a visit, and then on the knob until it has been held once. After that nothing in the playground has it.
- **`C-tool-pad`** makes the four pad places glow as yellow discs: on the sand at x = 19 and x = 26, and on the sea at x = 38 and x = 44. A click moves the landing pad there. The pad is the round teal mat with a white middle and a teal ring, 3.2 units across, with a small flag on a short pole at its edge. On the sand it lies level on a low wooden frame. On the sea it lies on a raft of pale planks that bobs by a tenth of a unit. The tool is plain while the rocket is in the air.

**In the workshop view**, from left to right: three small still yellow tab buttons one above another, `C-tab-shape`, `C-tab-paint` and `C-tab-trail`, of which the open one is pressed in with a dark edge and no shadow; then the open tab's choices in two rows; then one yellow button, `C-to-fly`; then the leave button.

- **Shape**: the three noses in the upper row and the three kinds of fins in the lower, each a small picture 64 pixels square on a yellow plate with its name under it (`C-nose-0` to `C-nose-2`, `C-fin-0` to `C-fin-2`). The chosen one has a dark ring and a tick.
- **Paint**: in the upper row six round colour buttons for the body, and in the lower row five for the trim and four round patches. Each is 44 pixels across on a yellow plate 52 pixels across, and the chosen one has a dark ring and a tick. The two rows have the small ink words `C-paint-body` and `C-paint-trim` at their left.
- **Trail**: three small pictures on yellow plates with their names (`C-trail-0` to `C-trail-2`).
- When a part is chosen, Gus fits it with his spanner in one second and the rocket gives a small hop. When a colour is chosen, Priya rolls it on in one second. The kit's note sounds for each.

"Undo" and "Start again" of the shared frame stand side by side in the top right corner of the picture, 12 pixels from its edges, in both views.

### 9.6 Florence

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the workshop view. The optional challenge is the brief's: land on the landing pad.
- Florence says `C-say-open` when the workshop opens, the fins' sentence when a kind of fins is chosen, and `C-say-fly` the first time the playground view opens in a visit. The first time in a visit that each of these happens she says one plain sentence about it: the rocket stands (`C-say-stand`), flops (`C-say-flop`), splashes (`C-say-splash`) or stands on the pad (`C-say-pad`). After that only the picture and the sounds answer. She gives no result and never compares one flight with another.

### 9.7 What is kept, and opening it

The whole creative world is plain data under `rocketbase.creative.v1`:

```js
{ v: 1, nose: 0 to 2, fins: 0 to 2, body: 'white' | 'coral' | 'teal' | 'violet' | 'sky' | 'leaf', trim: 'coral' | 'teal' | 'violet' | 'sky' | 'leaf',
  patch: 'kestrel' | 'comet' | 'star' | 'lighthouse', trail: 0 to 2, pad: 0 to 3 }
```

- `write(data)` builds the rocket and puts the pad in its place at once, and `read()` gives the data back. `creativeFrame({ key: 'rocketbase.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every choice in the workshop and every move of the pad. A flight is not a change and is not saved: the rocket is on its stand whenever the level opens.
- **The first world**, and the world after "Start again", is: nose 0, fins 1, a white body, the trim in the colour of the child's Kestrel and the patch of the child's Kestrel (from `patch` in the record, or coral and the kestrel when there is none), trail 0 and the pad at x = 26. A replay of the mission never changes a saved world and never asks about it.
- `onLeave` sends `{ rocketBase: 'left', part: 'playground' }` to the game page.
- The level never calls `glass()` or `found()` and never writes to the record, the ledger or the rewards.
- "Continue Creating" on the three choices, the Passport's `?open=create`, the `creative` step of the ending, and a small still yellow button `C-map-button` in the row at the top right of the base map (shown once `m.everComplete()` is true) all open the level in the game page's frame. It is level number 7 in name only: it is not in `LEVELS`, it has no signboard, and it never changes the list. The game page plays the base map's music over it.

---

## 10. The game page

### 10.1 The base map

- **The small buttons at the top right** are, in this order: "My discoveries" (the module's own word, shown only while `hasDiscoveries({ id: 'rock', D })` is true), `C-map-button` (stage 2), "Start a new game" (shown once anything has been played) and the music button. "My discoveries" calls `myDiscoveries({ id: 'rock', rewards, D, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'rock', D, keys: KEYS, onReplay })`.
- **After a replay is confirmed** the game page opens the opening with `begin=lawn` (section 4), with the frame "whole" until the lawn's first page.
- The signboards, the marks, the glides, the roll-out, the Evidence Wall and the globe button stay as they are. Signboard 6 is open only once the ending has been seen in some attempt or reached in this one; until then the ending itself leads there.

### 10.2 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()`, it opens the playground; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the base map with nothing pressable and calls `askReplay()`. (Stage 2.)
2. Otherwise, if `endingWaits('rock')`, it calls `closing()` as in section 8.1, which goes on from the stage that was reached.
3. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the base map with nothing pressable and `finishedChoices({ id: 'rock', D, keys: KEYS, rewards, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list is empty and `m.briefed()` is false. `onMap` makes the base map pressable. Test picture T6. (Stage 2. In stage 1 the game page shows the base map in this case, as it does today.)
4. Otherwise it opens the opening or shows the base map as now, with `offerStartHere()` before a title.

`?step=`, `?map=`, `speed`, `fx`, `disc`, `cam`, `plates`, `glide` and the other checking settings stay.

### 10.3 The messages it hears

Beside the present `end` and `next`: `debriefed` and `asked` from the closing, and `left` from the playground.

---

## 11. The reward pictures

New folder `game/rewards/` with `shoot.html` and `shoot.js`, which build each scene from the base and set `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T7). No file of a level or of `base/` is changed for them; where a level's scene has what a picture needs and does not export it, the builder copies those lines into `shoot.js`.

- **`postcard.jpg` and its four sisters: lift-off, seen from the crowd.** It is the second lift-off view of T-Minus 60 as round 3 proved it (`LAWNV` and the five people in `levels/5-t-minus-60/scene.js`): the camera at a child's eye height on the open grass south of the base, five of the crowd in the lower right seen from behind and from the side with their arms up, the hall at the left edge, the launch tower with Kestrel beside it at the left of the middle, the sea and the pink and gold line of the sunrise along the horizon. Kestrel has risen 14 units, so that the whole flame of three cones and the top of the white steam are clear of the pad and the five flags. There is no clock, no button and no word in the picture. `?shot=postcard&colour=` takes each of the five colours, with the kestrel patch; coral is `postcard.jpg`, and the others are `postcard-teal.jpg`, `postcard-violet.jpg`, `postcard-sky.jpg` and `postcard-leaf.jpg`. `postcard-s.jpg` is made from the coral one. If a head in the crowd covers the flame, the camera moves to its left by up to 2 units; if that is not enough, the builder reports.
- **`cover-s.jpg`: the base on a bright afternoon.** The base map's own camera (`MAPCAM` in the game page) at 16:00, with Kestrel standing on the pad in plain white, the five flags down and no signboards.
- **`fact.jpg`: the rocket that comes back.** A plain booster with no markings of any real company: a white cylinder 30 units tall and 6 wide with one sky-blue band, four dark legs folded out at its foot, and four small dark grid squares near its top. It comes down tail first, upright, 8 units above a round concrete landing pad 20 units across with a teal ring and a white middle, on the round 3 flame of three cones, 9 units long, with white steam spreading over the pad. The pad stands on the shore with the calm sea behind it in daylight (hour 11). From the top left of the sky a thin pale dashed line curves down to the booster's nose, to show where it came from. The camera is low on the shore, 60 units from the pad, looking a little up, with the booster in the right half and the open sky and the dashed line in the left. There are no words in the picture.
- **`badge.png`: the capsule under its three parachutes.** Kestrel's capsule, white with one coral band, hanging under the three orange and white parachutes of Abort Drill's escape, seen from the side and a little below, alone on plain pale paper `#fffdf6`. The three canopies fill the upper half of the middle circle and the capsule the lower third, with the lines between them, and the square's corners are empty.
- **`invite.jpg`: the rocket coming down to the raft** (stage 2). The playground view with this world: nose 2, round fins, a sky-blue body, coral trim, the comet patch, the ribbons, and the pad on the sea at x = 38. The rocket is at x = 34, 5 units above the sea, leaning 8 degrees to the right, with its ribbons streaming up behind it. Gus points at it and Priya has both hands up, in the foreground at the left; the seal on the far raft place looks up; one balloon is swinging.

---

## 12. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. A new run of pictures goes into a new folder; no builder stops another's run or deletes its pictures. The playground's own server uses port 8969, and the other scripts keep the ports of `base/layout.js`. Builders use plain `node` commands only, and stop and report if a command is refused.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | The playground view as section 9.2 says, with the rocket on its stand, the pad at x = 26, the stick, `C-launch`, the two small buttons, the leave button, and "Undo" and "Start again" in the top right corner, with nothing over the plane. A second picture shows the rocket at x = 40 and 10 units up with its trail, and the pad on the raft at x = 44. |
| T2 | The workshop view with the "Paint" tab open: the rocket at least 280 pixels tall, Gus and Priya with their faces seen, three tabs, two rows of choices with every plate whole, and `C-to-fly`. |
| T3 | The base map with three levels played: "My discoveries", "Start a new game" and the music button in the row, and no button for the playground. |
| T4 | The briefing card over the launch lawn, as section 4 says. |
| T5 | The reveal over the sunrise base map, with the postcard in a colour other than coral, the badge with its career sentence whole, and no signboard showing. |
| T6 | The three choices over the base map. |
| T7 | One of each reward picture, and the five postcards side by side. |
| T8 | The live drill, as section 5.3 says. |
| T9 | The hatch warning held, as section 6 says. |
| T10 | One bubble of each level with its speaker button, and each sheet of section 7 with its button, with no word or target under a button. |
| T11 | The new third question: three rows whole at their natural size, three answers, and the child's patch at the end of one row. |

**Each level's own `play.mjs`** still passes, and prints at its end the ids of the discoveries that its sample path earned.

- `levels/0-opening/play.mjs` passes the briefing card on its sample path, and has a new path, `--replay`, that opens with `begin=lawn`.
- `levels/2-shake-test/play.mjs` must earn `shake.compare` on its sample path, which measures the fuel pipe bracket and the cable bundle.
- `levels/4-abort-drill/play.mjs` (stage 3) plays the live drill on its sample path: it opens the lamp and holds in alarm 1, holds at once in alarm 2, and lets the clock run out in alarm 3; then it runs alarm 1 again and lets the clock run out, which must earn `abort.timing`. A path `--hasty` presses "Escape" at once in all three.
- `levels/5-t-minus-60/play.mjs --again` (stage 3) meets the hatch warning on its second run, looks at the panel and the camera, pins the camera and says Go. A path `--hatch-wait` waits once and then says Go.
- `levels/6-closing/play.mjs` plays the whole closing without the card and the jobs, and has two new paths, `--seg=debrief` and `--seg=farewell`, that check the messages.
- `levels/7-rocket-playground/play.mjs` (stage 2) chooses one of everything in the workshop, undoes one choice, moves the pad to the sea, launches, holds the stick up and to the right for three seconds, lets the rocket come down, presses `C-back`, leaves, opens the level again and proves that the world came back.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the world map, the ride, the briefing card, the six levels, then (stage 2) the invitation, three choices in the workshop, one launch and the leave button, then the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell, and the world map. Its `--careless` route clicks through and must end with a whole reveal that has no stamp and no word about one. Its `--closings` route no longer looks for a card lying face down.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100; the whole play's sample path earned 75 or more and the careless route less than 75; both lists of ids are printed.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. Leaving during the playground by the round map button and opening the game again goes to the debrief, and "Continue Creating" then opens the playground with the saved world. (Stage 2.)
4. Leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal.
5. A replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the creative world. The replay opens on the lawn with the briefing card and without the ride. The postcard's colour is the colour of the newest launch.
6. `?open=create` and `?open=replay` do what section 10.2 says. (Stage 2.)
7. A level played again from its signboard earns nothing twice, and T-Minus 60 played again does not start the ending a second time.
8. The playground: every choice shows on the rocket; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; the stick does nothing after the mouse button is let go; `C-back` works from a flop and from a splash. (Stage 2.)
9. No page shows an id beginning `R-`, `D-`, `C-`, `A-`, `N-`, `Q-`, `E-`, `F-` or `W-`, the word "points", a figure for discoveries, a padlock, a card lying face down, the three job cards, "Chapter 3 is coming", or a sentence saying that Florence can be wrong.
10. No page error and no missing file at either size.

`base/discoveries-check.mjs`, `base/model-check.mjs` and `explorer/done-agree.mjs` must still pass. The meaning of "finished" for Rocket Base on the maps has not changed: the list holds 6, or the rewards say `once`.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether the stick feels good in the hand, whether 4.2 is the right speed for a gentle landing, and whether the playground holds a child for nine minutes can only be judged by a person playing, and in the end by children. The cloud machine draws one or two pictures a second, so a builder cannot feel the flight at all; `flight-check.mjs` and the play script are the only proof here.

---

## 13. The order and the size of the building work

The work is in three stages. Each stage is complete in itself and can be released when its checks pass. Inside a stage, no two builders change the same file.

### Stage 1: rewards and ending

This is the first thing to build, because the shared code has already taken the old fact card out of this game. After it the child has the briefing card, the postcard in their own colour, the badge with its career sentence, the stamp and the fact, the ending in the brief's order without the creative play, "My Discoveries", and "Start a new game" that can no longer wipe what was earned. The three choices and the playground are not in it: a finished game still opens on its base map.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The pictures, the data and the ledger | `game/rewards/` (new), `game/rewards-data.js` (new), `base/discoveries.js`, `base/discoveries-check.mjs` | The reward pictures of section 11 without the invitation, with the five postcards and the small copies; the data file without `creative`; the ledger's clean-up and the id `D-shake.compare`. T7. | Medium |
| B. The levels | `levels/0-opening/level.js` and `play.mjs`, `levels/2-shake-test/level.js` and `play.mjs`, `levels/6-closing/` | The briefing card and `begin=lawn` in the opening; the two changed triggers in Shake Test; the closing cut into pieces, without the card and the jobs, with its messages and the line `F-ch3`. T4. | Medium |
| C. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Section 4 (points 1, 2, 4 and 5), sections 8.1 and 8.3 without `creative`, section 10.1 without the playground's button, and section 10.2, points 2 and 4. It writes against this plan from the first day, with stand-in pages that only send the messages, and joins the levels as they arrive. T3, T5. Checks 1, 2, 4, 5, 7, 9 and 10. | Medium |

### Stage 2: the playground and the three choices

| Builder | Files | Work | Size |
|---|---|---|---|
| D. The playground | `levels/7-rocket-playground/` (new) | Everything in section 9, with its own `play.mjs`. It begins with T1 and T2, then `flight.js` and its check, then `craft.js`, then the stick, then the workshop. | Large |
| E. The game page and the invitation | `game/game.js`, `game.css`, `play.mjs`, `part2-check.mjs`, `game/rewards-data.js`, `game/rewards/` | The `creative` step, the three choices, `?open=`, the playground's button on the map, the `creative` entry in the data, and `invite.jpg` when the playground view exists. T6. Checks 3, 6 and 8. | Small |

### Stage 3: the record's own differences

| Builder | Files | Work | Size |
|---|---|---|---|
| F. Abort Drill | `levels/4-abort-drill/`, `base/record.js` (the `abort` field), `base/discoveries.js` (the `for` and `why` of `abort.timing` only) | Section 5, the changed trigger and the bubbles' and sheets' speaker buttons of that level. T8. | Medium |
| G. T-Minus 60 | `levels/5-t-minus-60/`, `base/hatch-model.js` (new) | Section 6, the widened `count.compare`, and that level's speaker buttons. T9. | Medium |
| H. The third question and the other speaker buttons | `levels/6-closing/`, and the `speakable()` calls in `levels/0-opening/level.js`, `levels/1-engine-fire/level.js`, `levels/2-shake-test/level.js`, `levels/3-navigation-malfunction/level.js` and `game/game.js` (the Evidence Wall) | Section 8.4 and the rest of section 7's list. T10, T11. | Medium |

After each stage: one whole play at both sizes, the careless route, `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them. `games/ecotown/build.mjs` copies the whole of `concepts/rocket-base/`, so the new folders should reach the built site with it; the main session confirms this in the built site before a release.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure, and none may say "swipe", "tap", "points", "score", "locked" or "solution". Where a machine falls short, the sentence names that machine: a sensor, Tick or Compass. Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's briefing, badge title and career sentence are used word for word and are not listed.

**The rewards** (ids of the shared plan's section 11). Stage 1, except the last two.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Rocket Base, about the morning Kestrel flew | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: tested the rocket four ways and made the launch decision from the evidence. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Rocket That Comes Back" | 5 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 1909), proofread: rockets were long built to be used once; engineers have now built boosters that come back and land after a launch, so they can fly again. No company's name. | 40 to 60 words |
| `R-invite` | Florence's band on the invitation (stage 2) | That this foam rocket is the child's own to build and fly on the beach, and that nothing here is tested | 25 words |
| `R-challenge` | Under the invitation's picture (stage 2) | The brief's optional challenge: bring the rocket down so that it stands on the landing pad. An idea to try, not a task. | 20 words |

**The discoveries.** One sentence each, in the past tense, beginning "You", for the slip and the book. 14 words at most.

| Id | What it must say | Stage |
|---|---|---|
| `D-shake.compare` | You had two parts measured, and compared each with its own limit | 1 |
| `D-abort.timing` | You answered an alarm yourself, and then let your board answer the same alarm | 3 |

**The ending.** Stage 1.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `E-after-questions` | The button after the three questions | Go on | 3 words |
| `F-ch3` | The line under the red disc in the closing's last picture, in place of "Chapter 3 is coming." | That Chapter 3, on Mars, is ready and waiting. It must not say that anything is coming later. | 8 words |

**The playground.** Stage 2. The colours and the patches have no names on the screen.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-map-button` | The small button on the base map | The playground's name, from the brief's "Flight Playground" | 3 words |
| `C-tab-shape`, `C-tab-paint`, `C-tab-trail` | The three tab buttons | Shape; Paint; Trail | 2 words each |
| `C-nose-0`, `C-nose-1`, `C-nose-2` | Under the three noses | Pointed nose; round nose; long nose | 2 words each |
| `C-fin-0`, `C-fin-1`, `C-fin-2` | Under the three kinds of fins | Small fins; swept fins; round fins | 2 words each |
| `C-trail-0`, `C-trail-1`, `C-trail-2` | Under the three trails | Puffs; ribbons; bubbles | 1 word each |
| `C-paint-body`, `C-paint-trim` | At the left of the two rows of colours | Body; nose and fins | 3 words each |
| `C-fin-say-0` | Florence's band, small fins chosen | That small fins turn quickly and come down fast | 16 words |
| `C-fin-say-1` | Swept fins chosen | That swept fins fly steadily | 14 words |
| `C-fin-say-2` | Round fins chosen | That big round fins float down slowly | 14 words |
| `C-to-fly` | The button in the workshop | To the playground | 3 words |
| `C-to-shop` | The small button in the playground | To the workshop | 3 words |
| `C-tool-pad` | The small button in the playground | Move the landing pad | 4 words |
| `C-launch` | The button while the rocket is on its stand | Launch | 1 word |
| `C-back` | The button while the rocket is anywhere else | Back to the stand | 4 words |
| `C-say-open` | Florence's band when the workshop opens | That the child can change every part of the rocket, as often as they like | 22 words |
| `C-say-fly` | Florence's band, the first time in the playground | That "Launch" sends the rocket up; then hold the mouse button on the stick and move it up to puff upward, and left or right to steer | 32 words |
| `C-say-stand` | Florence's band, the first gentle landing of a visit | That the rocket came down gently and is standing on its tail, and that pushing the stick up lifts it off again | 24 words |
| `C-say-flop` | The first flop of a visit | That the rocket came down fast and flopped over, that it is foam and nothing is broken, and that "Back to the stand" fetches it | 26 words |
| `C-say-splash` | The first splash of a visit | That the rocket is floating, and that "Back to the stand" fetches it | 18 words |
| `C-say-pad` | The first time in a visit that the rocket stands on the pad | That the rocket is standing on the landing pad, like a rocket that comes back | 18 words |

**The live drill of Abort Drill.** Stage 3. "Pause" and "Play" are the existing words of T-Minus 60.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `A-live-go` | The yellow way on after the full drill | On to the live drill | 5 words |
| `A-live-imani` | Captain Imani's bubble | That now three alarms will come without warning, each with less time than the one before | 24 words |
| `A-live-say` | Florence's band, held | That the child can click the lit lamp to see what the trouble is and then click a plan; and that if the clock runs out, the board answers with the plug the child wired | 40 words |
| `A-live-hand` | Small words under a result picture | Answered by you | 3 words |
| `A-live-board` | Small words under a result picture | Answered by your board | 4 words |
| `A-live-timeout` | Florence's band, before the outcome's sentence | That the clock ran out, so the board answered with the plan the child had wired | 18 words |
| `A-live-try` | Florence's band, once, after the first result | That any alarm can be run again from its disc, and that the child can also let the clock run out to see what the board does by itself | 30 words |
| `A-live-end-best` | Florence's band at the live drill's result | That every alarm ended safely; that looking at the hatch alarm first found a gentler safe plan than escaping at once; and that the quickest answer was not the aim, the safest one was | 40 words |
| `A-live-end-other` | Florence's band at the live drill's result | Plainly what happened in the three alarms, made from the three outcomes without blame, and that any alarm can be run again | 40 words |

**The second warning of T-Minus 60.** Stage 3. The writer starts from the section "The replay warning" of `levels/5-t-minus-60/BRIEF.md`.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `N-hatch-warn` | The sign on the Crew console | That hatch sensor 2 is blinking | 6 words |
| `N-hatch-tick` | Tick's sign | That hatch sensor 1 reads shut, all twelve checks pass, and Tick is continuing | 14 words |
| `N-hatch-held` | Florence's band, held | That one of the hatch's two sensors has started to blink, and the other reads shut | 24 words |
| `N-hatch-panel` | Under the hatch panel opened large | That sensor 1 reads shut and sensor 2 is blinking | 14 words |
| `N-hatch-cam` | Under the pad camera's screen opened large | That the camera on the crew arm shows the hatch closed | 14 words |
| `N-hatch-zara` | Zara's bubble | That she can see the hatch's handle from her seat, and it is locked | 16 words |
| `N-hatch-know` | Florence's band, held | What is known: sensor 2 is blinking; sensor 1, the camera and Zara all show the hatch shut; the decision is the child's | 40 words |
| `N-hatch-waited` | Florence's band after a wait | That Tomas pressed the hatch and nothing changed; sensor 2 still blinks, and the other three still show it shut | 28 words |
| `N-hatch-nogo` | Florence's band, held, after No-Go | That the launch is stopped for today, and the team will fit a new sensor tonight | 22 words |
| `N-hatch-guide` | Florence's band, a decision the evidence does not cover | That the pinned evidence does not show what the decision needs, and which things in the room show whether the hatch is shut. Not which decision to take. | 30 words |
| `N-hatch-row` | On a pinned card in the result's row | The hatch warning's short name, in the place where a wind card says "High wind 95" | 5 words |
| `N-hatch-result-go` | Florence's band at the result | That the child looked closer, three things showed the hatch shut, and the child said Go: looking closer can end in Go | 34 words |
| `N-hatch-result-other` | Florence's band at the result | Plainly what the child decided and what the evidence showed, without blame | 34 words |

**The new third question.** Stage 3. A reply is at most 60 words and a hint at most 30.

| Id | Place | What it must say |
|---|---|---|
| `Q-nogo-ask` | The question | Three mornings began the same way, with the high wind at 95. What did No-Go give up, and what did it keep? |
| `Q-nogo-row-go`, `Q-nogo-row-wait`, `Q-nogo-row-nogo` | The captions of the three rows | Go: the fail-safe stopped the clock at T-minus 10. Wait: the wind fell to 35 and Kestrel lifted off at 06:24. No-Go: the next morning's wind was 30 and Kestrel lifted off then. One form for all three. |
| `Q-nogo-a1` | First answer | It gave up the whole mission |
| `Q-nogo-a2` | Second answer, the one Florence means | It gave up one day, and kept Kestrel out of a wind that nobody had tested |
| `Q-nogo-a3` | Third answer | It gave up nothing, because Kestrel launched in the end |
| `Q-nogo-reply-wait`, `Q-nogo-reply-nogo`, `Q-nogo-reply-go` | Florence's reply, by the child's first decision | What the child chose that morning, without blame, ending with the idea: stopping costs something real, and it can still be the right decision when nobody knows what would happen |
| `Q-nogo-hint` | The hint before answering | Look at how rows 2 and 3 end |
| `Q-nogo-hint-a1` | The hint after the first answer | Look at what happened the next morning in row 3 |
| `Q-nogo-hint-a3` | The hint after the third answer | Compare the day of the lift-off in rows 2 and 3 |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **Abort Drill keeps its board and gains a live drill against a clock.** The brief asks for a fast emergency in which the child reacts. Replacing the board with that would throw away the level's best idea and its built work; leaving the board alone would not be the brief's mini-game. The live drill has a clock, which the owner's older rules did not allow and the brief does. Nothing can be failed in it: when the clock runs out the child's own board answers, and every alarm can be run again.
2. **The live drill has "Pause",** as every other clock in the games has.
3. **The discovery for "delayed versus immediate" is an answer by hand compared with an answer left to the board.** The built discovery for one trouble at two moments is given up for it; Florence still says that the moment matters.
4. **The child is not asked to say why speed was not the goal.** Florence says it from what the child did. Asking for it would need a second pinning step in a level that already has a board, six drills and three alarms.
5. **Navigation Malfunction is not changed.** Its three actions are the record's "continue, recalculate or fall back" without those names on buttons.
6. **Shake Test shows weight on its dial and no cost,** as built. The brief says "small weight or cost".
7. **Go, Wait and No-Go keep their names,** not the brief's GO, HOLD and ABORT. "Hold" and "abort" already mean something else in Abort Drill.
8. **Every path of T-Minus 60 still ends with a launch,** on that morning or the next. The brief's handoff says that a successful decision launches Chapter 3, and a game that ended with the rocket on the ground would have no ending.
9. **The second warning, the blinking hatch sensor, comes only on a later run of launch morning.** The first run always has the high wind, because the Mission Debrief, the questions and the old fact are all built on it. A child who never runs launch morning again never meets the warning where Go is right. Making the first warning differ from child to child would be truer to the brief and would mean a second debrief and a second set of questions.
10. **The question about the fuel pipe bracket is taken out** for a new question on the brief's third prompt, "Why can No-Go be correct?". The bracket question is a good one and was approved in form on 10 December; keeping it would leave the game's main idea without a question of its own. The other two prompts are met by built questions, which stay.
11. **The fact changes** from high winds above the pad to the brief's "The Rocket That Comes Back". The winds are still taught in T-Minus 60 itself.
12. **The three job cards go,** and the brief's one career sentence stands beside the badge. Gus, Priya and Wen lose their moment in the closing.
13. **"Chapter 3 is coming." is replaced,** because the Mars games are built.
14. **The closing has no question for the class.** The brief puts the leader's discussion after the reveal and outside the game.
15. **The postcard is ready-made in five colours,** and the child gets the one in the colour of their own Kestrel. The patch is too small to see on it. The Passport shows the coral one for everybody.
16. **The badge's picture is the capsule under its three parachutes,** and its edge is orange.
17. **The briefing card stands over the launch lawn, after the ride,** and a replay starts there without the title, the world map or the ride.
18. **The creative play is a foam rocket on the beach, not Kestrel.** The brief asks for a fictional rocket and no realistic operating instructions, and a foam rocket with an air plunger is safe for a child to copy.
19. **The "joystick-style controls" are one stick on the screen, held with the mouse button.** No keyboard key and no real joystick does anything.
20. **The fins change how the rocket flies, and the round fins always land gently.** A child who finds the flying hard has an easy rocket to choose, and nobody is told that it is the easy one.
21. **Nothing in the playground is counted or kept except the rocket's design and the pad's place.** No count of landings, no best flight, and no mark for the optional challenge. The pad's flag pops up the same way every time.
22. **The creative world does not start from the mission,** apart from taking the child's colour and patch the first time. So a replay never asks whether to replace it.
23. **The playground opens from a small button on the base map,** not from a signboard, because the map's signboards already crowd each other.
24. **Every speech bubble gets a speaker button.** In this game the people's words are said nowhere else, so a child who cannot read them would be lost without it. It adds one small yellow button to many pictures.
25. **The built question order changes only in stage 3,** and stage 1 is released with the three built questions.

## What was and was not checked for this plan

Read for it: the brief's catalogue rules and its record of game 12; the shared plan, whole; the audit of Rocket Base; the READMEs of `explorer/` (records, rewards, read-aloud) and of `discovery/`; City Streets' plan as the worked example and Smart Port's plan for the form of a game that already has a ledger; the game page's code; the notes of the joined game after its four rounds; the briefs of the opening, Abort Drill, Navigation Malfunction, T-Minus 60 and the closing; the ledger, the record and the two small models (`abort-model.js`, `wind-model.js`); the triggers of Shake Test, Abort Drill, Navigation Malfunction and T-Minus 60 in their code; the head of the opening's lawn and of the foam model; the closing's steps and messages; one contact sheet of the whole game, and the two lift-off pictures that the postcard is taken from.

Not done: no picture was rendered and no page was opened. The beach was not looked at from the playground's camera, so the slope of the sand, the height of the sea in the picture and what stands behind the plane are read from the base's layout and are proved only by T1; if the beach does not give the picture section 9.2 describes, the builder reports before building anything else. The flight's numbers were worked out by hand and not run. The live drill's two pictures under one socket, the speaker buttons on the bubbles and the hatch warning's four rings are figures on paper, each with its test picture. Whether a setting `at=` of the opening writes the record was not read, which is why a replay gets its own setting. Whether the sample path of the whole play earns 75 was not run; check 1 reports it. Whether `games/ecotown/build.mjs` copies a new level folder without a change was read from one line only.
