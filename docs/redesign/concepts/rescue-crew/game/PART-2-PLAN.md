# Rescue Crew and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Rescue Crew, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 11 runs from line 1617 to line 1763. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/rescue-crew.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size, camera and place in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture and the plan's own rule for moving it does not mend it, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. In this game the machines that can be wrong are Tally, the station's helper, and Scout, the drone; Florence helps the child check them. The game is played with a mouse on a laptop screen, at 1280 by 720 and 1366 by 768. No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in. Say "pollution", never "smoke".

**The owner's later decisions on Rescue Crew that stay**, because the brief does not speak against them: the sentences beside a tick, dash or cross are short names of each check (16 December); the Override Room's summary gives no count (17 December); the three questions as they stand; the names of the levels painted on their signboards; the opening with the world map and the ride in the snowplough; and every word as the writer wrote it.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `rescue-crew/game/game.js` with `index.html`. "A level" is one of the pages that the game page opens in a frame. "The record" is `rescuecrew.v1`. "The valley" is `rescue-crew/valley/`, the game's own shared place, which this plan may change. "The station frame" is the frame of `valley/station.js`: x runs east, z runs south towards the yard, y is up from the ground floor, and `F` is the upper floor's height, 3.4.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| Mission briefing | `levels/0-the-big-snow/`, "The Big Snow" (not a mini-game) | The opening stays as it is. It gains the briefing card after the ride (section 4). |
| 1. Triage Desk | `levels/1-triage-desk/` | It already is the record's mini-game. It stays unchanged. |
| 2. Search Drone | `levels/2-search-drone/` | It already is the record's mini-game. It stays unchanged. |
| 3. Resource Board | `levels/3-resource-board/` | It already is the record's mini-game. It stays unchanged. |
| 4. Override Room | `levels/4-override-room/` | It already is the record's mini-game. It stays unchanged. |
| 5. Crisis Command, which is also the final challenge | `levels/5-crisis-command/` | It becomes the record's mini-game with one named change: the evening's clock runs by itself (section 5). |
| Debrief and recap | `levels/6-lanterns-on-the-hill/` | It stays, cut into pieces so that the ending can run in the brief's order, and without the fact card and the job signs (section 7). |
| Creative exploration, "My Rescue Command Centre" | Nothing | It is built new, in a new folder `levels/7-command-centre/`, from the open station of Crisis Command and the valley's own models (section 8). |

Where the built game does not meet the record, said plainly:

- **The record gives the recommendations and the drone's marks to Florence.** The built game gives them to Tally and to Scout, which is the owner's rule, and that stays.
- **Triage Desk has no running clock.** The record says the reports arrive "under time pressure". In the built level the telephones go on ringing whatever the child does, and Sam has time for only three calls before the crew leaves at 8:00, so the pressure is there in the story's time. No real clock is added (decision 2).
- **Search Drone's weather is snow showers**, where the record says smoke and rain. A snowed-in valley has snow, and the showers lower Scout's sureness as the record asks.
- **Resource Board has no road that closes.** In its second hour Trundle must charge and a new place needs help, which is the record's "resources become shared". Closed roads are what the next two levels are about (the bridge in the Override Room and Captain Ife's barrier at the Ford in Crisis Command), and none is added here (decision 3).
- **Crisis Command does not run in real time.** The record says the emergency "changes in real time" and its final challenge is "Respond quickly without turning speed into blind obedience". In the built level the clock stands still until the child presses a button. This is the one place where the built game truly falls short of the record, and section 5 changes it.
- **Three discoveries are worded a little differently from the record** (section 3). Their built triggers are kept.

---

## 2. The catalogue entry and the data

The game's id is `resc` and its prefix is `rescuecrew`, as `explorer/catalogue.js` already has them. The list of finished steps stays in `rescuecrew.game.v1` in its present shape, because the start page and the maps read it.

New file `rescue-crew/game/rewards-data.js`:

```js
import { word } from '../../explorer/words.js';
export const REWARDS = {
  id: 'resc',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'rescue-coordinator', title: 'Rescue Coordinator',
    career: 'Emergency planners coordinate teams, information and resources to help people during emergencies.',
    colour: '#d65a48', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Human oversight',
  briefing: word('W-brief-rescue'),
  creative: { key: 'rescuecrew.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: null, fromMission: false },   // added in stage 2
};
export const KEYS = ['rescuecrew.v1', 'rescuecrew.game.v1', 'rescuecrew.opening.ride'];   // what a replay clears; the quiz answers are inside rescuecrew.v1
export const NAMES = ['The Big Snow', 'Triage Desk', 'Search Drone', 'Resource Board', 'Override Room', 'Crisis Command', 'Lanterns on the Hill'];
```

The badge's title and the career sentence are the brief's, word for word. The badge's edge is the station's coral, `CORAL` of `valley/layout.js`. The briefing is the writer's `W-brief-rescue`, which is already written in `explorer/words-written.js`; the brief's own briefing is not used, because its last sentence asks when to trust Florence. The concept label on the screen comes from `explorer/words.js` (`W-concept-resc`), which already holds the writer's plainer words.

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger stays where it is, as `DISCOVERIES` in `valley/discoveries.js`, with its fifteen events, their ids, levels, kinds and points, and their `why` sentences (W50 to W64), all unchanged. Three events for each mini-game are worth 5, 5 and 10, so each mini-game holds 20 and the five hold 100. No `found()` call in any level changes. A device that already holds discoveries keeps them.

| Mini-game | Notice, 5 | Test, 5 | Improve, 10 |
|---|---|---|---|
| Triage Desk | `triage.ask` | `triage.sidebyside` | `triage.need` |
| Search Drone | `search.verysure` | `search.twoways` | `search.human` |
| Resource Board | `board.underside` | `board.compare` | `board.waited` |
| Override Room | `override.link` | `override.question` | `override.reason` |
| Crisis Command | `command.changed` | `command.note` | `command.evening` |

The exact first-time action for each is the one written under "Discoveries in this level" in that level's `BRIEF.md`, and it stays the rule.

Three events differ a little from the record's wording, and are kept as built (decision 4):

- `board.underside` is turning a piece over and then sending it where its underside says. The record says "inspect which resources are scarce". The underside is where the child learns that each helper can do one thing this hour, which is what makes the helpers scarce.
- `override.question` is asking the one question about a report the child has opened. The record says "test its likely consequence". The answer to the question (Scout's photograph of the bridge, for example) is what shows what Tally's plan would lead to.
- `command.note` is setting what Tally wrote on a card beside what a person said. The record says "compare competing priorities". It is the moment in the evening where the child weighs one place's need against Tally's plan for the crew.

**What is taken out of the file** (builder A): the fifteen `clue` sentences (W65 to W79) and the `clue` field; the `card` entry with its title and text (W80, W81) and the whole of `cardPicture()`; and the words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard`. The shared discovery module no longer shows a card or a clue. The words `glassSays`, `myDiscoveries`, `bookTitle` and `closeBook` stay.

**The sums, to be proved by the check script of section 11.** The ready-made day of `valley/record.js` (`READY`), played by the game's play script, earns all fifteen, which is 100. A child who answers "Go ahead" to everything, rings nobody back and tries nothing twice earns nothing, or `triage.ask` alone if one call is made, and finishes the mission with the postcard and the badge. Nothing in the game waits for a discovery.

The child never sees a figure or the word "points". The Command Centre and the pieces of the closing never call `glass()` or `found()`.

---

## 4. The briefing and the opening of the game

The order when a first attempt begins is: the offer of Game 0, the title with "Start", the world map, the ride in the snowplough, the night in the tower, the briefing card, and then Captain Ife's first sentence and the choice of colour.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. Before it opens the opening for an attempt in which nothing has been played, the game page calls `await offerStartHere({ name: 'Rescue Crew', then: location.href })`.
3. The game page adds `brief=1` to the opening's address whenever it opens it for a new attempt.
4. **The briefing card is shown by the opening's own page**, `levels/0-the-big-snow/level.js`, because the journey ends inside that page. A new function `toColour()` calls `await briefing({ id: 'resc', text: REWARDS.briefing })` and then `colourStep()`. `settle()` calls `toColour()` where it calls `colourStep()` today, and so does the `AT === 'colour'` path of `begin()`. The card is asked for only when the page is in the game's frame or its address has `brief=1`; a picture of the level by itself with `?at=colour` is unchanged. While the card shows, `ST.phase` is `'brief'`, Captain Ife's bubble and the flags are not yet shown, and the band is out of sight as the shared card arranges. The card stands over the watch tower's room at 6:30, with Captain Ife and Tally behind it. Test picture T4.
5. The game page's `watch()` adds `'brief'` to the phases during which the round map button is hidden.
6. **A replay** (section 9) opens the opening with `at=colour&brief=1`: no title, no world map and no ride, the tower room at 6:30, the briefing card, and then the choice of colour. `m.briefed()` keeps the card from showing again in the same attempt.

The opening's own words do not change. Captain Ife's "Good morning, Commander. Today you are in charge." follows the card well, because the card speaks about the mission and she speaks to the child.

---

## 5. The one change inside Crisis Command: the clock runs

It is made in `levels/5-crisis-command/level.js`, `level.css`, `BRIEF.md` and `play.mjs` by one builder, in stage 3. The day's sums in `valley/day.js` do not change, and what a slip without an answer does when a quarter passes stays exactly as built.

- **A quarter lasts 120 seconds** in the first run of the evening and 80 seconds in "Run the evening again". Both are divided by the page's `speed`. The time counts only while the child can act: it stands still while an instruction page or a held sentence shows, while a quarter is passing, during the opening pages, and while "Pause" is on.
- **Every clock in the station shows it.** The clocks move on one story minute at a time, fifteen to a quarter (every 8 seconds in the first run), with `X.S.setTime()`. No bar, ring or countdown is drawn; the clocks are the only sign, as in a real station.
- **Two minutes before the quarter is up** (story time), the tower bell sounds once (`SOUND.chime`). If the child is looking at the whole station, Florence's band says `K-soon`. In a room the bell sounds and the band keeps its words.
- **When the quarter is up,** an open slip, source card, large thing or "Change it" sheet closes without giving an answer; if the child is in a room, the level does what "Back to the whole station" does; and the quarter then passes exactly as it does today after the second press of the button, without the warning. While it passes, Florence's band says `K-passed`.
- **The button "Let a quarter of an hour pass" stays,** with its warning about rooms that still have a slip, for a child who is ready sooner.
- **"Pause"** is a small still yellow button at the left end of the band on the whole-station view and in a room, with the existing words W3 and W4. It holds the clocks and everything that moves. The section "Pause" of the level's `BRIEF.md` is rewritten to say this.
- After 17:00, when only the tower is left, no clock runs.
- A new address setting `?clock=off` keeps the clock still, for single pictures. The play script plays with the clock on and proves three things: that a quarter passes by itself when nothing is pressed; that an open slip is closed without an answer when it does; and that "Pause" holds the time. Test picture T8 shows the station two minutes before a quarter is up, with the band's sentence and "Pause".

The discoveries of the level keep their rules. `command.evening` still needs ten slips on time and no crew sent wrongly, so a child who looks first at everything runs out of time, and a child who lets everything go ahead sends crews wrongly, which is the record's final challenge.

---

## 6. What a level's page gains, and what is taken away

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call. This is stage 3 work.

- Every source card. `sourceCard()` in `valley/cards.js` calls `speakable()` on the card it returns, so every level's source cards have the button with one change.
- Triage Desk, Search Drone and Resource Board: the two cards of facts under each result, as one sheet.
- Search Drone: the sheet "Compare the two ways".
- Override Room: the answer to the child's one question, when it lies in the tray.
- Crisis Command: the open slip, the note of a person shown large, and the sheet "Your three answers".
- Lanterns on the Hill: the Day Book's page of notes.

Nothing else gets one. People's speech bubbles, the need cards' windows, the rails, the signboards, the flags with times and the count lines are short, or are labels, or are said again in Florence's band. Test picture T9 shows one sheet of each kind with its button and every title whole; where the button covers a title, the title moves right by 44 pixels.

**Taken away.**

- In `valley/discoveries.js`: the card, the clues and the five words named in section 3.
- In Lanterns on the Hill: the fact card step with its import of `factCard`, the sentence about a card lying face down, the three job signs with their sentences and styles, and the address values `?at=card`, `?at=jobs` and `?at=end-closed`.
- On the valley map: the question "Start again from the beginning?" with its two buttons, which the shared `askReplay()` replaces; the call `disc.reset()`; and the discovery module's own "My discoveries" button and book on the map, which the shared sheet replaces.
- The fact about heat cameras is no longer shown anywhere. The brief's fact for this game is the rescue robot.

---

## 7. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today level 6 is one page that runs the lanterns, the debrief, the questions, the fact card, the class's question, the job signs and good night.

### 7.1 The moment the final challenge ends

The final challenge ends when the child presses "Finish" in Crisis Command and the level sends `{ rescueCrew: 'end', part: '5-crisis-command' }`. On that message the game page writes 5 into the list as now and calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp. When Crisis Command is played again later in the same attempt, the call gives the same answer.

When the level then sends `next`, and the ending has not begun in this attempt (`m.isComplete()` is true and `m.stage()` is null), the game page does not go back to the valley map. It calls:

```js
closing({ id: 'resc', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

In stage 1 the `creative` step is left out, and the ending passes over it.

### 7.2 The closing level is cut into pieces

`levels/6-lanterns-on-the-hill/index.html` takes one new address setting, `seg`.

| `seg` | What it plays | How it ends |
|---|---|---|
| (none) | The whole closing as today without the fact card and the job signs: the lanterns arrive, the Day Book, the Mission Debrief and its page of notes with the commander's mark, the three questions, the banner with the class's question, and good night. This is what the signboard "Lanterns on the Hill" opens once the ending has been seen, and what the leader's link `?closing=1` opens. | As today: `end`, and `next` on its last button. |
| `debrief` | The lanterns arrive, Captain Ife's sentence, the Day Book, the Mission Debrief and its page of notes, and then the three questions on the same page. After the last answer or "Skip the questions", the camera stays on the yard, Florence's band says `E-after-say`, and one yellow button, `E-after-questions`, has the travelling outline. | The page sends `{ rescueCrew: 'debriefed', part: '6-lanterns-on-the-hill' }` when "Florence has three questions" is pressed, and `{ rescueCrew: 'asked', part: '6-lanterns-on-the-hill' }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question, with everyone already in the yard. |
| `farewell` | Everyone is already in the yard (`quietArrive()` without the Day Book). The camera goes to the whole yard, the banner unrolls with the class's question, and "Say good night" leads to the good night as today: the people gather near the camera and lift their lanterns, Captain Ife speaks of the rocket stand while its light climbs, and Florence says good night. | As today: `end` when the light has begun to climb, and `next` on the last button, which goes to the world map. |

In the good night, the people still walk to their places and lift their lanterns as now; only the three wooden signs are gone, and the pause that waited for them (1.1 seconds) goes with them. Test picture T5 shows the good night at the moment the signs used to stand, to prove that the picture is not empty: Captain Ife, Sam, Juno and Nurse Lin must be among the faces nearest the camera.

### 7.3 The five steps

- `creative()` (stage 2) opens `../levels/7-command-centre/index.html?ending=1` in the frame and is over when that page sends `{ rescueCrew: 'left', part: '7-command-centre' }`. The round map button over the frame does the same as the page's leave button during this step.
- `debrief()` opens `6-lanterns-on-the-hill/index.html?seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `?seg=debrief&at=q1`.
- `reveal()` takes the frame away and shows the valley map as the list makes it (the valley at 18:00, with the road lamps lit and every window warm), with every signboard out of sight, the corner buttons hidden and nothing pressable, and calls `reveal({ ...REWARDS, stamped: m.stamped(), onDone })`. Test picture T3.
- `farewell()` opens `6-lanterns-on-the-hill/index.html?seg=farewell`. On its `end` the game page writes 6 into the list. On its `next` the page goes to the world map, as the closing does today.

The round map button is hidden during the debrief, the questions, the reveal and the farewell, as the glass is.

A child who left before the reveal meets the rest of the ending the next time the game is opened, because the game page asks `endingWaits('resc')` before anything else (section 9.2).

### 7.4 The Mission Debrief and the three questions

Both stay as they are. The brief's three prompts are "Does confidence equal certainty?", "How does triage work?" and "When should a recommendation be overridden?", and the built questions are those three, in that order: Scout's "Very sure" at two marks, the report from the place that could wait least, and what told Tally's sound plan from the other. The debrief keeps its three headings, its page of notes and the commander's mark.

---

## 8. The creative play: My Rescue Command Centre

### 8.1 What it is

Beacon Station stands open at the front like a doll's house, with the crew at work in it, and it is the child's own. The child chooses the crew's colour and makes its emblem, paints the station and each room, sets the time of day and the snow, puts furniture in the rooms, paints Tally, Scout, Trundle and the three vehicles and gives each a hat, a flag or a lamp, and moves Tally to the room they like. The crew use what the child puts down: someone sits in the armchair, someone takes a mug from the tea trolley, and Maple goes to lie in her bed. One button gathers everyone in the yard for a crew photograph. Nothing is driven, sent out, tested, counted, timed or judged, and there is no rescue in it, as the brief asks.

It is cheap because the open station, its five places, the people, the machines and the light for every hour are the ones of Crisis Command and the valley. It is a new folder, `levels/7-command-centre/`, with `index.html`, `level.js`, `level.css`, `things.js`, `emblem.js` and `play.mjs`. It imports `makeScene` from `../5-crisis-command/scene.js` and everything else from the valley, and it changes none of them.

### 8.2 The place and the views

- **The scene** is `makeScene()` of Crisis Command as it stands: the station open, the five crew and Captain Ife at their places (`HOME`), Tally in the Call Room, Scout on its pad, Trundle at its charger, the vehicles in their bays and Maple by the desk. The studio hides the Snow Table's barrier and plough piece, and sets no slips.
- **The whole view** is that scene's `CAMS.station`. Every room, the drone deck, the bays and the flag are in the picture. Test picture T1.
- **A room view** for each of the five places. Four are that scene's `CAMS.call`, `CAMS.map`, `CAMS.deck` and, for the crew hall and the bays together, a new camera with its eye at (1.2, 2.1, 7.6) and its target at (1.2, 1.2, 0) in the station frame, with a field of view of 50. The Override Room's is new: eye (0, F + 1.9, 4.8), target (0, F + 1.0, −0.6), field of view 50. Test picture T2 shows each room view with all its spots marked.
- **A machine view** for each of the six machines: the eye is 3.4 units in front of the machine (towards the yard), 0.9 units to its left and 0.6 units above its top, looking at its middle, with a field of view of 40; for a vehicle the eye is 6.5 units in front. The camera glides between views in 0.9 seconds.
- **The photograph view** is the postcard's camera (section 10).

### 8.3 What the child can change

Florence's band keeps its height. At the left of its tray stand four small still yellow buttons that choose which tools show: `C-tab-crew`, `C-tab-station`, `C-tab-rooms` and `C-tab-machines`. The one that is open is pressed in, with a dark edge and no shadow. The tools of the open tab stand in two rows to their right. At the right end of the tray stand the photograph button and the shared leave button. Test picture T1 shows the "Crew" tab open.

A colour button is a round plate 44 pixels across, white and raised, with a disc of the colour inside a dark ring; the chosen one has a dark tick. No colour offered anywhere is a yellow.

**Crew.** Everything here changes the whole station at once.

- Row 1, eight colour buttons: the five of `COLOURS` (teal, purple, blue, green, pink) and three more, orange `#e8823a`, navy `#2f4a8a` and red `#c8423a`. The colour goes to `V.setColour()`, so the scarves, the stripes on the machines and vehicles, the flag, the ring of the drone pad and the beacon all change.
- Row 2, the emblem: six picture buttons (snowflake, lantern, paw print, star, mountain, heart) and three ground buttons (round, shield, diamond). `emblem.js` draws the emblem on a canvas of 256 by 256: the ground in the crew's colour with a dark rim of 10 pixels, and the picture in white, in plain block shapes; the first three pictures are the shapes of `levels/6-lanterns-on-the-hill/pics.js`. The emblem shows on the flag (the flag's cloth takes a canvas picture of the crew's colour with the emblem in its middle, as `drawFlag()` of the opening's `scene.js` does), on every pennant in a room, and on every machine's small flag.

**Station.**

- Row 1, six paint buttons for the outside boards: coral `#d65a48` (as built), pine `#2f6a52`, sky blue `#4a86c8`, plum `#7a4a8a`, cream `#efe4cc` and charcoal `#4a5266`. The studio finds the materials of the station whose colour is `CORAL` when the page is built, keeps that list, and sets their colour. It never changes a material that something outside the station shares: where a material is shared, it gives the station's meshes a copy first.
- Row 2, four time buttons with a small picture of a low sun, a high sun, a setting sun and a moon (`C-time-morning`, `C-time-afternoon`, `C-time-dusk`, `C-time-night`), and one button that turns the falling snow on and off (`C-snow`). The times are 8:00, 14:00, 17:00 and 20:30: `V.setHour()` gets 8, 14, 17 and 20.5, every clock shows the time in figures, the windows of the valley and the road lamps are lit at dusk and at night, the rooms' lights follow with `S.lights()` at 0.4, 0.3, 0.8 and 1, and `S.night()` gets 0, 0, 0.6 and 1. The change glides in 1.2 seconds. Snow on is `V.setSnowfall(0.35)`.

**Rooms.** With this tab open on the whole view, each of the five places has one round yellow door button on it, as in Crisis Command, with its name under the pointer (the existing names of the Call Room, the Map Room and the drone deck, and `C-room-override` and `C-room-hall`). A click goes into that room's view. In a room the tray holds, from the left: the small still yellow button `C-room-back`; six paint buttons for this room's inside boards in a block of three by two (as built, sage `#a8c4a0`, pale blue `#bcd4e8`, rose `#e8c0c0`, lilac `#cdbfe6` and cream `#efe4cc`); and ten furniture buttons in two rows of five, each 112 pixels wide and 60 high with a small picture and its name under it.

- The paint finds the room's inside boards by their built colour (`#e9d6b4` for the Call Room, `#d8c8a8` for the Map Room, `#2f5a4a` for the Override Room, `#c8ccd4` for the hall and bays), with copies where a material is shared. The drone deck has no inside boards, and its six paints colour its low wall instead (as built is coral).
- **The furniture.** Eight things stand on a floor spot and two hang on a wall spot. With a furniture button selected, the free spots of its kind in this room glow as yellow squares 0.9 units across on the floor, or as yellow bars on the wall; a click on one puts the thing there, and the button stays selected. With nothing selected, a click on a thing lifts it out and puts it away, and dragging it to another free spot of its kind moves it. A second click on the selected button, or a click on nothing, lets go of it. Every thing can be had as often as there are spots.

| Id | The thing, in blocks, in world units | Stands on | How the crew use it |
|---|---|---|---|
| `rug` | A flat mat 1.6 by 1.1 and 0.04 high, in the crew's colour with a white border | floor | A person who walks over it stops for one second and looks down |
| `plant` | A clay pot 0.4 square and 0.35 high with three green blocks to 1.1 high | floor | A person stops by it and holds out one hand ("hold") |
| `armchair` | A seat 0.8 square and 0.45 high with a back to 1.0 and two arms, deep green, with a cushion in the crew's colour | floor | A person sits in it ("sit") |
| `shelf` | A bookshelf 1.0 wide, 0.35 deep and 1.7 high, in oak, with three rows of books in five colours | floor | A person stands at it with one arm up ("point") |
| `lamp` | A dark post 1.6 high with a warm pale shade that glows | floor | A person stands under it; the shade glows brighter at dusk and night |
| `bed` | Maple's bed: a low box 0.9 by 0.7 and 0.18 high with a cushion in the crew's colour | floor | Maple walks to the bed put down last and lies in it |
| `trolley` | A tea trolley 0.8 by 0.45 and 0.8 high with a kettle and three mugs | floor | A person stands at it with a mug ("mug"), and steam rises |
| `radio` | A small table 0.5 square and 0.6 high with a radio and its aerial | floor | The radio plays (`SOUND.radio`) when a person stops at it, and three small notes rise |
| `lights` | A string of nine small lamps, 2.4 long, hanging in a shallow curve, in white and the crew's colour by turns, which twinkle | wall | None; they glow brighter at dusk and night |
| `pennant` | A pennant 0.7 wide and 0.9 high with the crew's emblem | wall | A person below it looks up at it |

- **The spots,** in the station frame. Each room has four floor spots, and the three rooms with a clear back wall have two wall spots at 2.1 above their floor on the back wall (z = −3.3).

| Place | Floor spots (x, z) | Wall spots (x) |
|---|---|---|
| Call Room, floor 0 | (−6.5, −2.3), (−2.5, −2.3), (−2.6, 2.3), (−5.2, 2.6) | −5.3, −2.9 |
| Map Room, floor F | (−6.4, 0.5), (−2.5, 2.4), (−2.5, −2.4), (−4.5, 2.7) | −6.4, −2.6 |
| Override Room, floor F | (−1.2, 2.3), (1.2, 2.3), (−1.3, −2.6), (1.3, −2.6) | −1.2, 1.2 |
| Crew hall and bays, floor 0 | (−1.2, −2.4), (0.9, −2.6), (−1.3, 0.6), (0.2, −0.8) | none |
| Drone deck, floor F | (3.0, 2.2), (9.2, 2.2), (3.2, −2.4), (9.2, −2.2) | none |

These figures were read from the code and not seen. Test picture T2 shows every spot as a numbered marker in its room's view. A spot must be whole inside the picture above the band, at least 0.9 units clear of every built thing and of every person's and machine's home place, and not behind a wall. The builder may move a spot by up to 1.0 unit to meet this, and reports any spot that cannot be mended so.

**Machines.** With this tab open on the whole view, Tally, Scout, Trundle, the plough, the truck and the van each stand on a yellow ring. A click goes to that machine's view. The tray then holds: the small still yellow button `C-machine-back`; six paint buttons for the machine's body (as built, white `#f4f6fa`, graphite `#3a3e48`, blue `#3d78d8`, green `#3c9a4c` and pink `#e2649a`); four buttons for something on top (`C-extra-none`, `C-extra-hat`, `C-extra-flag`, `C-extra-lamp`); and, for Tally only, `C-tally-move`.

- **The body paint.** In `level.js` the builder lists, for each machine, the colours of its body as `valley/machines.js` builds it (for Tally `#1f5a45` with its two trims, for Scout `#f4f6fa` and `#e4e8ee`, for Trundle and the vehicles `CORAL` and their darker top). The studio gives those meshes materials of their own and sets the paint on the first colour and the paint darkened by 15 per cent on the others. The crew's stripe, the wheels, the lamps, Tally's dial and Scout's rotors keep their colours.
- **Something on top.** A bobble hat (a block 0.5 square and 0.3 high in the crew's colour, a white brim 0.08 high and a white bobble 0.18 across), a small flag (a dark mast 0.9 high with a flag 0.4 by 0.3 carrying the emblem, which waves), or a lamp (a dark foot with a warm block 0.2 across that glows and dims slowly). It sits at the middle of the top face of the machine's bounding box; on a vehicle it sits on the middle of the cab's roof. On Scout each is made at 0.6 of these sizes.
- **Moving Tally.** With `C-tally-move` selected, the picture glides back to the whole view and Tally's four places of the Crisis Command scene (`TALLY.call`, `TALLY.bays`, `TALLY.map`, `TALLY.deck`) glow as yellow rings; a click moves Tally there in a short roll with `SOUND.whirr`, and the picture stays on the whole view.

### 8.4 The station alive

This is the whole of the rule, and it is written in the studio's own file.

- Every 7 seconds, one of the five crew who is in a room with at least one floor thing walks to the nearest thing that nobody is using, uses it for 3.5 seconds in the way the table says, and walks back to their place. They take turns in the order Sam, Juno, Bo, Kofi, Nurse Lin; the "crew hall" is Bo's and Kofi's room, the Call Room is Sam's, the Map Room is Captain Ife's and the drone deck is Juno's, and Captain Ife takes a turn after Nurse Lin. With nothing placed they stay at their work.
- When a thing is put down, the person of that room turns to it and nods, with `SOUND.hm`.
- Maple walks to the bed put down last, in whichever place it is on the ground floor, and lies in it; a bed upstairs is used by nobody, and Maple looks up at it.
- Every thing the child places, every extra on a machine and the flag are given to `alive()` with `life.add()`, so that each wobbles and sounds under the pointer as a toy. A selected tool always wins over a toy.

### 8.5 The crew photograph

One yellow button, `C-photo`, stands at the right of the tray, to the left of the leave button. It has the travelling outline from the child's third change in a visit until it has been pressed once; before and after that, nothing in the studio has the travelling outline.

On a press the tools go, the picture glides in 1.6 seconds to the photograph view, and the five crew and Captain Ife walk out to a line across the yard, 9 units in front of the station, 1.5 units apart, with Maple in front of them and Tally at the left end; the places are those of `STANDS.yard` in `valley/layout.js`, moved forward to that line. Scout lifts from its pad and hovers beside the tower, the vehicles' headlamps come on, and everyone turns to the camera and waves. After 1.5 seconds the picture flashes white for 0.15 seconds with `SOUND.camera`. A copy of the picture as it is at that moment then slides to the middle of the picture as a paper photograph, 520 pixels wide, with a white border of 14 pixels, turned 2 degrees, with a hard shadow and no outline. Florence says `C-say-photo`, and one yellow button, `C-photo-back`, puts everyone back and returns to the whole view. The photograph is not kept, and it can be taken as often as the child likes. The press writes nothing and earns nothing.

### 8.6 Florence, the frame and the buttons

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: null, onStart })`, shown the first time in each visit over the whole view. The brief gives this game no optional challenge.
- Florence's band says `C-say-open` when the studio opens, `C-say-room` when a room view opens, `C-say-machine` when a machine view opens and `C-say-tool` while a furniture button or `C-tally-move` is selected. She says nothing else, except at the photograph.
- `creativeFrame({ key: 'rescuecrew.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every change of section 8.3; a thing moved by dragging is one change. "Undo" and "Start again" stand side by side in the top right corner of the picture, 12 pixels from its edges. `onLeave` sends `{ rescueCrew: 'left', part: '7-command-centre' }` to the game page.
- The studio has no glass and never calls `found()`.
- The page's sound bed is `SOUND.ambience('command')`, and its music is the valley map's piece.

### 8.7 The starting world, and what is kept

The whole creative world is plain data under `rescuecrew.creative.v1`:

```js
{ v: 1, colour: 'teal' | … one of the eight, emblem: { picture: 'lantern' | …, ground: 'round' | 'shield' | 'diamond' },
  boards: 0 to 5, time: 'morning' | 'afternoon' | 'dusk' | 'night', snow: true or false,
  rooms: { call: { paint: 0 to 5, things: [{ kind, spot: 0 to 5 }] }, map: {…}, override: {…}, hall: {…}, deck: {…} },   // spots 0 to 3 are the floor's, 4 and 5 the wall's
  machines: { tally: { paint: 0 to 5, extra: 'none' | 'hat' | 'flag' | 'lamp', room: 'call' | 'bays' | 'map' | 'deck' }, scout: {…}, trundle: {…}, plough: {…}, truck: {…}, van: {…} } }
```

`write(data)` builds the whole station from such data at once, and `read()` gives it back. The first world, and the world after "Start again", is the station as built, in the afternoon with the snow on, with nothing placed, every paint "as built" and Tally in the Call Room; its colour and its emblem's picture are the ones the child chose in the opening of the present attempt (`crew` in the record), on the round ground, or teal and the lantern when the record has none. The world does not start from the mission's result in any other way, so a replay never asks whether to replace it, and `fromMission` is false. The studio never writes to the record, the ledger or the rewards.

### 8.8 Opening it

"Continue Creating" on the three choices, the Passport's `?open=create`, the `creative` step of the ending and the eighth signboard on the valley map (section 9.1) all open `../levels/7-command-centre/index.html` in the game page's frame. It is the game's level number 7 in name only: it is not in `LEVELS`, it has no place in the order of the levels, and it never changes the list of finished steps.

---

## 9. The game page

### 9.1 The valley map

- **The small buttons at the top right** are, in this order: "My discoveries" (the existing words, shown only while `hasDiscoveries({ id: 'resc', D: DISCOVERIES })` is true), "Start a new game" (shown once anything has been played), and the music button. "My discoveries" calls `myDiscoveries({ id: 'resc', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'resc', D: DISCOVERIES, keys: KEYS, onReplay })`. The page no longer calls `discoveries()` of the discovery module.
- **After a replay is confirmed,** `onReplay` also forgets nothing more by itself (the shared record clears the keys and this game's instruction marks), reads the empty list, and opens the opening with `at=colour&brief=1` (section 4).
- **The eighth signboard** (stage 2) is shown only when `m.everComplete()` is true. It is a yellow board like the others, with the name `C-sign` painted on it, on a post 5 units high whose foot stands at 0.76 of the picture's width and 0.44 of its height (read through the far camera as the other posts are). It is never the next press and never has a snow cap or a band. A click opens the Command Centre; when the child leaves it, the valley map shows again without a glide. Test picture T6 shows the map at night with all eight boards: the new board must not touch another board, a post's mark or the corner buttons. The builder may move its foot inside the box from 0.70 to 0.84 of the width and 0.36 to 0.50 of the height to meet this, and reports if no place in the box does.
- Florence's sentence when every level has been played (`W.all`) stays.

### 9.2 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()`, it opens the Command Centre; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the valley map with nothing pressable and calls `askReplay()`; if the child keeps the game, the three choices show.
2. Otherwise, if `endingWaits('resc')`, it calls `closing()` as in section 7.1, which goes on from the stage that was reached.
3. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the valley map as the list makes it, with nothing on it pressable, and calls `finishedChoices({ id: 'resc', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list of finished steps is empty and `m.briefed()` is false. `onMap` makes the valley map pressable, with every signboard open. This is stage 2; in stage 1 a finished game opens on its valley map as now.
4. Otherwise it opens the opening for a new game, with `offerStartHere()` first, or shows the valley map, as now.

`?step=`, `?map=`, `?closing=1`, `?stay`, `speed`, `fx`, `plain`, `fps` and `disc` stay.

### 9.3 The messages it hears

Beside the present `end`, `next` and `start`: `debriefed` and `asked` (from the closing with `seg=debrief`) and `left` (from the Command Centre). A level that was opened from its signboard after the ending has been seen answers `end` and `next` by going back to the valley map, as now; this holds for Crisis Command and for "Lanterns on the Hill" too, except that the whole closing's last button still goes to the world map.

---

## 10. The reward pictures

New folder `rescue-crew/game/rewards/` with `shoot.html`, which builds each scene from the valley with `buildValley()` and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T10). Every picture uses the teal crew colour and the lantern emblem.

- **`postcard.jpg`: "the station on the night everyone was reached".** Beacon Station at 17:20 in the blue evening, open at the front, with every room lit and warm against the blue snow, light snow falling (`0.25`), the beacon lit in teal with its beam, the road lamps and every window of the valley lit behind. The crew are at work in their rooms at the places of the Crisis Command scene: Sam at the telephones, Captain Ife at the Snow Table, Juno on the deck with Scout on its pad with its lamp on, Bo and Kofi in the hall with Trundle, and Tally in the Call Room with its three lamps lit. The plough stands half out of its bay with its headlamps on. In the yard, in the left third and nearest the camera, Nurse Lin and Mr Ade stand half turned to the camera with lanterns raised, and Maple sits beside them looking up at the tower; a line of five lanterns on poles runs from them towards the station's door. The camera's eye is at (−4, 2.6, 26) in the station frame and it looks at (1.5, 6.6, 0) with a field of view of 40, so that the whole tower with its beacon stands in the upper right third. If the beacon is cut off, the eye moves back by up to 4 units; if a face in the yard is smaller than 90 pixels high in the picture of 1120 by 720, the two people and Maple move up to 3 units towards the camera. Anything more is reported.
- **`cover-s.jpg`: the valley in the morning.** The valley map's own camera (`V.cameras.valley`, 1.5 times nearer, as the game page uses it) at 9:00, with no signboards, the plough on the hill road and the beacon unlit.
- **`fact.jpg`: the rescue robot on a training course.** A clear winter morning at 10:00 in the station's yard. In the middle, a robot of Trundle's family climbs a low heap of training blocks: Trundle's coral body without its sled, with its two runners replaced by two dark tracks (each a box 0.22 wide, 0.3 high and 1.5 long with five small grey wheel blocks along its side), and on its top a short mast 0.5 high carrying a camera (a dark box 0.3 by 0.22 by 0.26 with a blue round lens and a small warm lamp). The heap is twelve plain grey blocks between 0.5 and 1.2 units across, with one wooden ramp and one plank, 2.4 wide and 0.8 high in all, and it stands between two striped barriers and four orange cones, so that it reads as a practice course and not as a real ruin. At the right, behind a barrier, Juno holds her tablet towards the camera at 20 degrees; the tablet's screen shows, in flat blocks, what the robot's camera sees: the inside of the heap, with a teddy bear in a rescue scarf sitting in it. The camera is low, 1.1 units above the yard and 7 units from the robot, a little to its left, with a field of view of 42. There are no words in the picture, and no person is in the heap.
- **`badge.png`: the lantern room of the watch tower.** The top of the station's tower alone (the lantern room with its ring of windows, its coral under-side, its snow cap and the beacon lit warm white on top), seen from the front and a little below, on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty. It is made by building the station and showing only its `tower` group from the lantern room's floor upwards.
- **`invite.jpg`: a station someone has made their own** (stage 2). The Command Centre's whole view on a sample world: night, snow on, sky blue boards, the purple crew colour, the star on the shield; an armchair with Sam sitting in it and a string of lights in the Call Room; a plant, a pennant and the tea trolley with Captain Ife holding a mug in the Map Room; Maple in her bed in the hall; Scout in pink with a bobble hat; Trundle with a small flag; and the truck in white with a lamp on its cab.

---

## 11. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. Port numbers for new scripts are 9650 to 9659; the existing scripts keep port 8911.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | The Command Centre's whole view with the "Crew" tab open: every room, the deck, the bays and the flag clear of the band; the four tab buttons, eight colour buttons, six emblem pictures and three grounds in two rows, the photograph button, the leave button, and "Undo" and "Start again" in the top right corner, with nothing over the station and nothing cut off. |
| T2 | Each of the five room views with its spots as numbered markers, and the tray of a room: "Back", six paints, ten furniture buttons with their names whole, and the leave button. |
| T3 | The reveal over the valley map at 18:00 with no signboards and no corner buttons. |
| T4 | The briefing card over the watch tower's room at 6:30, with no band, bubble or flags. |
| T5 | The good night without the job signs. |
| T6 | The valley map at night with eight signboards. |
| T7 | A machine view of Scout and of the truck, each with a hat, with the tray of a machine. |
| T8 | Crisis Command two minutes before a quarter is up. |
| T9 | One sheet of each kind in section 6 with its speaker button. |
| T10 | One of each reward picture. |
| T11 | The crew photograph: the line in the yard at the flash, and the paper photograph with its button. |

**Each level's own `play.mjs`** still passes. The opening's plays with `brief=1` and presses the card's button. The closing's plays the whole closing and each `seg`, and `quiz-check.mjs` opens `?seg=debrief&at=q1`. Crisis Command's proves the three points of section 5. The Command Centre's own `play.mjs` goes through every tab, places and lifts one of each thing, paints one room and one machine, moves Tally, takes the photograph, and proves undo, "Start again" and a reload.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the world map, the ride, the briefing card, the six levels up to "Finish" in Crisis Command, then (from stage 2) the invitation, three changes in the Command Centre, one photograph and the leave button, then the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell and the world map; and, opened again, the three choices. Its `--careless` route also answers "Go ahead" to everything, skips the questions, and must end with a whole reveal that has no stamp and no word about one; its old check of "No, keep my game" becomes a check of the shared replay question.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100, the ready-made day earns all fifteen, and the careless route earns 5 or nothing.
2. With 70 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. Leaving during the Command Centre by the corner button and opening the game again goes to the debrief, and "Continue Creating" then opens the Command Centre with the saved world.
4. Leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal.
5. A replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the creative world, shows the briefing card again and never the ride, and asks nothing about the creative world.
6. `?open=create` and `?open=replay` do what section 9.2 says.
7. A level played again from its signboard earns nothing twice, and Crisis Command played again does not start the ending a second time.
8. The Command Centre: every tool places and takes back; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; the record, the ledger and the rewards are the same before and after a visit.
9. No page shows an id beginning `R-`, `C-`, `E-`, `K-` or `W-`, the word "points", a figure for discoveries, a padlock, a face-down card, a job sign, or a sentence saying that Florence can be wrong.
10. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for Rescue Crew has not changed. `valley/day-check.mjs` must still give 25 passed, because no sum has changed.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether 120 seconds is the right length for a quarter, and whether the Command Centre holds a child for nine minutes, can only be seen with children.

---

## 12. The order and the size of the building work

Within a stage the builders work at the same time, because no two change the same file. The messages between the pages and every id are fixed by this plan, so nobody waits for another's code.

### Stage 1: rewards and ending

This is the first thing to build, because the shared code has already taken the old fact card out of this game. After it the child has the briefing card, the postcard, the badge with its career sentence, the stamp and the fact, the ending in the brief's order without the creative play, "My Discoveries", and "Start a new game" that can no longer wipe what was earned. The three choices and the Command Centre are not in it: a finished game still opens on its valley map. It can be released by itself.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The pictures and the data | `game/rewards/` (new), `game/rewards-data.js` (new), `valley/discoveries.js` | The four reward pictures of section 10 without the invitation, and their small copies; the data file without `creative`; the ledger file's clean-up. T10. | Medium |
| B. The levels | `levels/0-the-big-snow/level.js` and `play.mjs`, `levels/6-lanterns-on-the-hill/` | The briefing card in the opening; the closing cut into pieces, without the card and the job signs, with its messages. T4, T5. | Medium |
| C. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 4 (points 1 to 3, 5 and 6), 7.1, 7.3 without `creative`, 9.1 without the eighth signboard, and 9.2 points 2 and 4. It writes against this plan from the first day and joins the levels as they arrive. T3. Checks 1, 2, 4, 5, 7, 9 and 10. | Medium |

### Stage 2: the Command Centre and the three choices

| Builder | Files | Work | Size |
|---|---|---|---|
| D. The Command Centre | `levels/7-command-centre/` (new) | Everything in section 8, with its own `play.mjs`. It begins with T1 and T2, then the "Crew" and "Station" tabs, then the rooms and the life of section 8.4, then the machines and T7, then the photograph and T11. | Large |
| E. The game page and the invitation | `game/game.js`, `game.css`, `play.mjs`, `part2-check.mjs`, `game/rewards-data.js`, `game/rewards/` | The `creative` step, the three choices, `?open=`, the eighth signboard, the `creative` entry in the data, and `invite.jpg` when the whole view exists. T6. Checks 3, 6 and 8. | Small |

### Stage 3: the record's own difference, and the speaker buttons

| Builder | Files | Work | Size |
|---|---|---|---|
| F. Crisis Command | `levels/5-crisis-command/` | Section 5, and this level's three `speakable()` calls. T8. | Medium |
| G. The speaker buttons | `valley/cards.js`, and one or two `speakable()` calls in each of `levels/1-triage-desk/level.js`, `levels/2-search-drone/level.js`, `levels/3-resource-board/level.js`, `levels/4-override-room/level.js` and `levels/6-lanterns-on-the-hill/level.js` | Section 6's list. T9. | Small |

After each stage: one whole play at both sizes, the careless play, `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them. `games/ecotown/build.mjs` must carry `levels/7-command-centre/` and `game/rewards/` to the built site; the main session confirms this in the built site before a release, because that file is not a builder's of this plan.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure; a report or a plan that is wrong is Tally's or Scout's. None may say "swipe", "tap", "points", "score", "locked", "smoke" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The badge's title and the career sentence are the brief's, word for word, the briefing is already written as `W-brief-rescue`, and none of the three is listed.

**The rewards.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Rescue Crew: the station on the night everyone in the valley was reached | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: was in charge for a whole day, looked at where the machines' reports came from, and decided each time whether to go ahead, look first or change the plan. Not how well. | 28 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Rescue Robot" | 4 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 1761), proofread: some rescue robots are made to travel through damaged buildings and rubble; their cameras send pictures back to the rescue team, so people can look into dangerous places without having to go in straight away | 35 to 55 words |
| `R-invite` | Florence's band on the invitation (stage 2) | That Beacon Station is the child's own now, to paint, furnish and decorate as they like, and that nothing here is tested and nobody needs rescuing | 28 words |

**The ending.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `E-after-say` | Florence's band after the three questions | That those were her questions, and that she has something for the child to keep. It is said to every child. | 18 words |
| `E-after-questions` | The button after the three questions | Go on | 3 words |

**Crisis Command's clock** (stage 3).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `K-soon` | Florence's band, two story minutes before a quarter is up | That the quarter of an hour is nearly over, and a slip without an answer will have to wait | 20 words |
| `K-passed` | Florence's band while a quarter passes by itself | That a quarter of an hour has passed | 10 words |

**The Command Centre** (stage 2). The names of the Call Room, the Map Room and the drone deck, "Undo", "Start again" and the leave button are existing words.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-sign` | The eighth signboard, and the name of the level | The brief's name of the creative play, "My Rescue Command Centre", or a plainer one a child would say | 4 words |
| `C-tab-crew`, `C-tab-station`, `C-tab-rooms`, `C-tab-machines` | The four tab buttons | Crew colours; Station; Rooms; Machines | 3 words each |
| `C-time-morning`, `C-time-afternoon`, `C-time-dusk`, `C-time-night` | Under the pointer on the four time buttons | Morning; Afternoon; Dusk; Night | 1 word each |
| `C-snow` | The snow button | Snow, said so that the same button turns it on and off | 3 words |
| `C-room-override`, `C-room-hall` | Under the pointer on two door buttons | The Override Room; the crew hall and vehicle bays | 5 words each |
| `C-room-back`, `C-machine-back` | The small button in a room and at a machine | Back to the whole station | 5 words |
| `C-thing-rug`, `C-thing-plant`, `C-thing-armchair`, `C-thing-shelf`, `C-thing-lamp`, `C-thing-bed`, `C-thing-trolley`, `C-thing-radio`, `C-thing-lights`, `C-thing-pennant` | The ten furniture buttons | Rug; Plant; Armchair; Bookshelf; Lamp; Maple's bed; Tea trolley; Radio; String of lights; Pennant | 3 words each |
| `C-extra-none`, `C-extra-hat`, `C-extra-flag`, `C-extra-lamp` | The four buttons for something on top | Nothing on top; Bobble hat; Flag; Lamp | 3 words each |
| `C-tally-move` | The button at Tally | Move Tally to another room | 5 words |
| `C-photo` | The button | Crew photograph | 3 words |
| `C-photo-back` | The button under the photograph | Back to my station | 4 words |
| `C-say-open` | Florence's band when the studio opens | That the child can change anything in the station, and that the crew will use what is put in their rooms | 25 words |
| `C-say-room` | Florence's band in a room | Choose a colour for the walls, or choose a thing and click a glowing place to put it there | 22 words |
| `C-say-machine` | Florence's band at a machine | Choose a colour, and something for it to wear on top | 16 words |
| `C-say-tool` | Florence's band while a thing or "Move Tally" is selected | Click a glowing place | 10 words |
| `C-say-photo` | Florence's band at the photograph | That this is the child's crew at the child's station. Nothing about whether it is good. | 14 words |

Heard and never shown, as labels for the eight colours, the six emblem pictures, the three grounds and the eleven paints: the writer gives one plain name for each (for example "orange", "star", "shield", "sage green"), three words at most, under the ids `C-name-` followed by the name used in this plan.

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **The clock runs by itself in Crisis Command,** 120 seconds to a quarter, with a bell, "Pause" and the button to go on sooner. The brief says the final challenge happens in real time and is about speed, and the built level had no speed in it. This sets aside the game's earlier rule of no timer, for this one level. If the owner would rather keep the still clock, stage 3's builder F is simply not started, and nothing else in this plan depends on it.
2. **Triage Desk gets no real clock.** Its pressure stays in the story's time (three calls before 8:00). Two timed levels in one hour would wear a child out before the final challenge, where the clock means most.
3. **Resource Board gets no closing road.** A closed road there would need new sums for the whole level; closed roads are in the two levels that follow.
4. **The fifteen discoveries keep their built triggers,** including the three that are worded a little differently from the record, so that no child's found discoveries change meaning.
5. **Tally and Scout keep the part the brief gives to Florence,** and the briefing is the writer's version, in which the machines send the misleading reports.
6. **The fact changes from heat cameras to the rescue robot,** as the brief says. The heat-camera sentences and picture are removed and kept only in the repository's history.
7. **The three job signs go,** and the one approved career sentence beside the badge replaces them, as the shared plan decides for every game.
8. **The ending is run from pieces of the built closing.** The lanterns arrive before the debrief and the good night comes after the reveal, so the postcard is given in the middle of the evening in the yard, with the valley map behind it and not the yard.
9. **The postcard is one ready-made picture for every child,** the open station on the night everyone was reached, in teal. The child's own station is the Command Centre and its crew photograph.
10. **The badge's picture is the tower's lantern room with its beacon,** and its edge is the station's coral.
11. **The Command Centre is design only,** as the brief says: no driving, no flying, no dispatch and no scenario. Its one show is the crew photograph, which sends nobody anywhere.
12. **The crew photograph is not kept on the device,** because a picture is large and the station it shows is kept anyway.
13. **The child's Command Centre does not change the valley map or any level.** The map shows the mission's colour and marks, and a replay may choose another colour. The brief says creative play has no effect on the mission.
14. **The Command Centre starts with the colour and emblem of the present attempt and with nothing else from the mission,** so a replay never asks about replacing it.
15. **Three colours are added in the Command Centre only** (orange, navy and red), and three emblem pictures (star, mountain, heart) with three grounds. The opening's choice of five colours and three emblems does not change.
16. **The resource pieces of the Snow Table are not customised.** The brief says "where feasible"; the three vehicles and three machines that the pieces stand for are, and the small pieces are not on the table in this scene.
17. **The Command Centre has a signboard of its own on the valley map** once the mission has been completed, so that the child's creation has a door in their own valley and not only on the three choices.
18. **The journey (world map and ride) plays in the first attempt only;** a replay begins in the watch tower with the briefing card.
19. **People's speech bubbles get no speaker button.** They are short, and a button would cover the speaker's face.
20. **No optional challenge is offered in the Command Centre,** because the brief gives this game none.

## What was and was not checked for this plan

Read for it: the brief's catalogue rules and its record of game 11; the shared plan's sections 0, 1, 3, 5, 6, 8, 9 and 10; the audit of this game; the READMEs of `explorer/`; the City Streets and Smart Port plans as examples; the whole of the game page and of `valley/discoveries.js`, `record.js` and the valley's README; the steps of the closing, of the opening and of Crisis Command in their code; the briefs of Triage Desk and Resource Board, and the discovery sections of the Override Room and Crisis Command; the builders of Tally, Scout and Trundle; the head and the last lines of `station.js`; the Crisis Command scene; the contact sheet of the last whole play; and two full pictures of Crisis Command (the whole station and the Call Room).

Not done: no picture was rendered and no page was opened. The furniture spots, the room and machine cameras, the postcard's camera and the eighth signboard's place are figures on paper, each with a test picture and a rule for mending it. The station's inside was read from two pictures and from a few lines of code, so a spot may fall on a built thing that this plan did not see. Whether `makeScene()` of Crisis Command can be used unchanged by a second page was not tried; if it cannot, builder D reports before copying anything. Whether the shared briefing card shows well inside a level's own page in the game's frame was not tried (T4 proves it). The sums of 100 and of 5 or nothing are worked out from the briefs and the ready-made record, not run. The vehicles' body colours and the code that passes a quarter in Crisis Command were read only in part.
