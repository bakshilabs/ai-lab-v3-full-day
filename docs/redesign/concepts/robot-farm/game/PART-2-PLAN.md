# Robot Farm and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Robot Farm, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 4 runs from line 591 to line 737. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/robot-farm.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size, place and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. The machines that can be wrong or unsure are the four farm robots, Pip, Digby, Fern and Drip. So the "confidence estimate" in Crop Doctor stays Fern's and the prediction in Water Predictor stays Drip's, as built. The game is played with a mouse on a laptop screen, at 1280 by 720 and at 1366 by 768. No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clear words come before the space they sit in.

**The owner's later decisions on Robot Farm that stay**, because the brief does not speak against them: the title screen with "Start" and the flight from Sky Routes; the farm map with its signs, its marks of the child's work and the free order of the three summer levels; the peppers in Training Table and the muddy crops in Weed Hunt; the instruction pages with "Next" and "Back"; the questions as thought through again on 10 December, with "Give me a hint"; the child's first answers kept on the device; one round map button; and the words as the writer wrote them.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `robot-farm/game/game.js` with `index.html`. "A level" is one of the pages that the game page opens in a frame. "The supper" is `robot-farm/levels/6-harvest-supper/`. "The record" is `robotfarm.v1`.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| The mission briefing | `levels/0-opening/`, "A robot that has never seen a tomato" | The opening stays as it is. The approved briefing is added as the shared card when the flight lands (section 4). |
| 1. Training Table | `levels/1-training-table/` | It already is the record's mini-game. It stays unchanged. |
| 2. Weed Hunt | `levels/2-weed-hunt/` | It already is the record's mini-game. It stays unchanged. |
| 3. Crop Doctor | `levels/3-crop-doctor/` | It already is the record's mini-game, with the uncertainty given to Fern. It stays, and its symptom cards gain a speaker button. |
| 4. Water Predictor | `levels/4-water-predictor/` | It already is the record's mini-game, with the prediction given to Drip. It stays, and a bed's result card gains a speaker button. |
| 5. New Season Harvest, which is also the final challenge | `levels/5-new-season-harvest/` | It already is the record's mini-game and its final challenge. It stays unchanged. The mission is complete when the child leaves it after "Send the truck to the city" (section 6.1). |
| Creative exploration, "My Robot Farm" | Nothing | It is built new, in a new folder `robot-farm/my-farm/`, from the farm, the plants, the robots and the robots' brain that exist (section 7). |
| Debrief and the three recap prompts | The supper | The supper stays and is cut into pieces that the game page runs in the brief's order. It always asks three questions again, one for each of the record's prompts (section 5). |
| Postcard, badge, stamp and fact | The old fact card, which the shared code has already removed | They are built new with the shared reveal, at the supper table (sections 6 and 9). This is the first thing to build. |

No mini-game is built new and none is replaced. Where the built game does not meet the record, said plainly:

- **In Training Table the record drags labels on to the produce.** The built level drags the produce on to three headings. That stays (decision 15).
- **The record's New Season Harvest says "Different seasonal shifts can appear on replay".** The built level has one shift, the autumn evening, and a replay meets the same one. This plan builds no second shift (decision 1).
- **Three discoveries are looser than the record's wording** (section 3). They stay as built.
- **The record's third recap prompt, "When should the robot ask for help?", is asked today only of some children.** After this plan it is asked of every child (section 5).

---

## 2. The catalogue entry and the data

The game's id is `robot` and its prefix is `robotfarm`, as `explorer/catalogue.js` already has them. The list of finished steps stays the list of level numbers in `robotfarm.game.v1`, because the start page and the maps read it, and "finished" still means that the list holds 6.

New file `robot-farm/game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'robot',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'robot-trainer', title: 'Robot Trainer',
    career: 'Robotics engineers teach and test robots so they can work in different situations.',
    colour: '#2e8b57', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Learning from examples',
  briefing: 'Meet your new farm robot! It learns from the examples you show it, but unfamiliar crops might confuse it. Can you teach it to become a brilliant farming companion?',
  creative: { key: 'robotfarm.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: false },
};
export const KEYS = ['robotfarm.v1', 'robotfarm.game.v1'];   // what a replay clears; the quiz answers are inside robotfarm.v1
export const NAMES = ['A robot that has never seen a tomato', 'Training Table', 'Weed Hunt', 'Crop Doctor', 'Water Predictor', 'New Season Harvest', 'Harvest Supper'];
```

The badge's title, the career sentence and the briefing are the brief's, word for word. The badge's edge is a farm green and is never a yellow. The concept label on the screen comes from `explorer/words.js` (`W-concept-robot`), which already holds it.

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger stays `robot-farm/farm/discoveries.js` with its fifteen events, their ids, their points and their `why` sentences exactly as they are, so that a record already on a device stays true. Each mini-game has 5, 5 and 10, which is 20, and five mini-games make 100. The child never sees a figure or the word "points".

**Removed from that file:** every `clue`; the whole `card` (the fact "Thirsty Plants Have Warmer Leaves" and its drawing); and the words `cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard` and `closedCard`. Nothing else in it changes.

Each event against the record's ledger, with the trigger as it is built today. No trigger is changed.

| Id | Points, kind | The record's wording | The built first-time action | Verdict |
|---|---|---|---|---|
| `table.why` | 5, notice | Inspect whether examples are varied | The child clicks a tomato that Pip was unsure of or put wrongly, and sees the page it matched | Looser than the record: the child inspects one example and its match, not the spread of the book. Kept. |
| `table.missing` | 5, test | Add or compare a missing example type | A new kind of example repairs the result | Meets it. |
| `table.lopsided` | 10, improve | Improve the set after a bias or blind spot | The child changes Kit's book and Pip sorts more peppers rightly | Meets it. |
| `weeds.why` | 5, notice | Check why the robot called a plant a weed | The first click on a plant that Digby got wrong | Meets it. |
| `weeds.shade` | 5, test | Test a lookalike or uncertain plant | On a later try, the child tags a plant in the oak's shade and sends Digby | Looser: the plant is hard to see, not a lookalike. Kept. |
| `weeds.mud` | 10, improve | Correct a false positive or negative from evidence | Fewer crops pulled on a later try, or none on the first | Meets it. |
| `doctor.look` | 5, notice | Inspect more than one symptom | The child looks under a leaf, or wipes the mud off one | Meets it in spirit. |
| `doctor.compare` | 5, test | Compare two possible causes | Two or more symptom cards looked at | Meets it. |
| `doctor.revise` | 10, improve | Revise when the evidence does not support the first diagnosis | "Change what you did" after three days | Meets it. |
| `water.soil` | 5, notice | Check weather, soil or crop information | Two beds probed, or an unsure bed probed | Meets it. |
| `water.compare` | 5, test | Compare a prediction under different conditions | The child opens a bed's result after a day | Looser: it compares the guess with what happened. Kept. |
| `water.rain` | 10, improve | Adjust the plan when a simple pattern fails | The flags changed after the forecast changes, and both beds well | Meets it. |
| `harvest.why` | 5, notice | Inspect what has changed since training | The child opens a good apple that Pip threw away | Meets it. |
| `harvest.test` | 5, test | Test the robot in a new seasonal condition | An idea tried and its result shown | Meets it. |
| `harvest.update` | 10, improve | Update the system or escalate to human judgement | A later run gets more apples right, or the first gets all twelve | Meets its first half. |

**The sums, to be proved by `game/discoveries-check.mjs` (section 11).** The total is 100. The script's attentive straight path, which uses no "try again" beyond the first in each level, must reach 75 or more. Its careless path, which clicks through, must end under 75 and still finish the mission with a whole postcard and badge. If the attentive path ends under 75, the builder stops and reports the figure; no trigger is changed without a new decision.

---

## 4. The briefing and the opening of the game

The order when a new attempt begins is: the offer of Game 0, the title with "Start", the world map and the flight as they are, the briefing card when the flight has landed, and then the opening's own first step with Nell, Pip and the tomato.

1. The game page imports `'../../explorer/player.js'` first and waits for `playerReady` before it reads any record.
2. The title beat is inside the opening's page. In `levels/0-opening/level.js`, where `titleBeat()` is called for a new game, the level first calls `await offerStartHere({ name: 'Robot Farm', then: framed ? window.parent.location.href : location.href })`, so that Game 0 comes back to the game page and not to the level alone.
3. The title, the map sentence `W.map` and the flight stay as they are.
4. **The briefing card.** At the landing, in the place where the level says `W.meet` today, the level first calls `await briefing({ id: 'robot', text: REWARDS.briefing })`, and says `W.meet` when the card's button has been pressed. The card stands over the farmyard at dawn with Nell and Pip in it, and the band is out of sight while it shows. The tomato in Nell's basket takes no press and has no lure until the card has gone. Test picture T4.
5. `m.briefed()` keeps the card from showing again in the same attempt. A level opened with `?at=` never shows it.
6. In a replay the opening plays as it does today after "Start a new game": the title, the flight with its "Skip the ride" button, and then the briefing card again.

---

## 5. Florence's three questions

Every child is asked three questions again, one for each of the record's prompts. The forms that exist are kept with their words, their evidence and their hints; they are put in a new order, and each question gains a fallback so that it is never left out. All of this is in `levels/6-harvest-supper/quiz.js`.

**Question 1, "Why do varied examples matter?"** It is form A when its condition is true (the first belt put a tomato in the wrong crate), and otherwise form B (Kit's peppers). When the record does not show that the child played the peppers, form B is still asked, from Kit's book, which is the same for every child, and Florence's reply is `QT.B.yes` with no closing sentence about what the child did. Form C is no longer a form of question 1.

**Question 2, "What is a false positive?"** It is form D when its condition is true (the first run pulled up a muddy crop), then form E, as now. When neither is true, the present question 3 is asked here instead: the red apples in the shadow that Pip threw away, with its words, evidence and hints unchanged. After Florence's "yes" reply in any of these forms, one new sentence is added that gives the mistake its name: `Q-fp-digby` after forms D and E, and `Q-fp-pip` after the apples.

**Question 3, "When should the robot ask for help?"** It is the present form C, asked of every child, with a tomato that Pip was not sure of and asked Grandad Joe about. The tomato and the book are the first of these that gives one:

1. the child's first book on the first belt (`DATA.table.belt`), which is form C as it is today, with `QT.C.ask`;
2. the child's last book on the belt of Midnight tomatoes (`DATA.table.midnight`), with `QT.C.ask`;
3. the ready-made first book (`READY.table`) on the first belt and then on the Midnight belt, with the question `Q3-ask-would` and the label `Q3-label-would` in place of `QT.C.ask` and `QT.C.unsure`, because this child did not see it happen;
4. the opening's green tomato against the one-tomato book, with `SPECS.opening`, and the same two new sentences.

The answers, the hints, the clue and the two replies (`yesFar` and `yesTie`, which both end by saying that asking was the right thing to do) are form C's, unchanged. The check script proves that cases 3 and 4 each give a tomato that Pip is not sure of.

The lead-in and the thanks are always the forms for three questions, and the button before them always says "Florence's three questions". The forms for two, one and no questions are removed.

---

## 6. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today the child comes back to the farm map after New Season Harvest and clicks the Harvest Supper sign, and the supper runs the book, the debrief, the questions, the fact card, the class's question, the three jobs and good night.

### 6.1 The moment the final challenge ends

New Season Harvest sends its `end` message when the child has pressed "Send the truck to the city". The mission is complete at the moment the child then leaves that level for the first time in this attempt, by its last button or by the round map button. In `leave()`, when the level just played is number 5, the list of finished steps holds 5, and `m.isComplete()` is false, the game page calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp, and nothing found later in the attempt changes it.

The game page then shows the farm map and the arrival as today: the camera glides to the orchard, the farm turns to autumn and the truck is loaded. While this plays, Florence says `M-after-harvest` in place of the present sentence that tells the child to click the sign in the farmyard. When the arrival has finished and the camera is back, the signs stay out of sight, and after one second the game page begins the ending.

### 6.2 The supper is cut into pieces

`levels/6-harvest-supper/index.html` takes one new address setting, `seg=ending`. Without it the supper plays whole, as it does today without the fact card and the jobs, so that it can be played again from its sign and its own checks still pass.

With `seg=ending` the supper plays these pieces in one frame, and sends a message to the game page at the end of each.

| Piece | What it plays | The message at its end |
|---|---|---|
| The debrief | The child opens the picture book and turns its pages, then "See the first day and the last" shows the Mission Debrief, exactly as now. | `{ robotFarm: 'debriefed' }` when the button "Florence's three questions" is pressed. |
| The questions | The three questions of section 5. After the last answer or "Skip the questions", Florence's thanks stays in the band (only if the third question was answered) with one yellow button, `E-after-questions`. | `{ robotFarm: 'asked' }` when that button is pressed. |
| The reveal | The camera glides in 2 seconds to the wide view of the table (`CAMS.wide`), and everybody at the table looks at the child. The level then calls the shared `reveal({ ...REWARDS, stamped: mission('robot').stamped(), onDone })` in its own page. On `onDone` everybody claps once (`clap`) and Pip hops. Test picture T9. | `{ robotFarm: 'revealed' }` on `onDone`. |
| The farewell | The class's question card with "Say good night", and then the good night with Rosa, the truck, the moon and Biscuit, as now, without the three job cards. | `{ robotFarm: 'end' }` when the good night has settled, as now, and `{ robotFarm: 'next' }` on its last button. |

`seg=ending&at=q1` starts at the first question, `at=reveal` starts at the reveal, and `at=question` starts at the class's question, each with the camera and the people placed as that piece needs them.

**Removed from the supper:** the import and the call of `factCard`; Florence's sentence about a card lying face down; the three job cards, their words `W.jobs`, and the nods that answered them; and the forms of the lead-in, the thanks and the button for fewer than three questions. The three old puzzles stay in the file, unused, as they are.

### 6.3 The game page runs the ending

```js
closing({ id: 'robot', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` opens `../my-farm/index.html` whole in the frame and is over when that page sends `{ robotFarm: 'left', part: 'my-farm' }`. Until stage 2 of the work is built, this step is left out and the ending passes over it.
- `debrief()` opens `../levels/6-harvest-supper/index.html?seg=ending` whole in the frame and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens the supper with `seg=ending&at=q1`.
- `reveal()` uses the same frame and is over at `revealed`. Opened again at this stage, it opens `seg=ending&at=reveal`.
- `farewell()` uses the same frame and is over at `next`. Opened again at this stage, it opens `seg=ending&at=question`. At `end` the game page adds 6 to the list of finished steps, as now.

After the farewell the game page takes the frame away and shows the farm map at night with Florence's present sentence for a finished farm. From stage 2 on, the three choices then show over it (section 8.3).

The round map button is over My Robot Farm, where it does what the leave button does. It is out of sight during the debrief, the questions, the reveal and the farewell.

A child who left before the reveal meets the rest of the ending the next time the game is opened, because the game page asks `endingWaits('robot')` before it shows anything (section 8.3).

**A child who finished the game before there were rewards.** When the game opens and its list of finished steps holds 6 while `m.everComplete()` is false, the game page calls `m.complete(DISCOVERIES)` at once and runs the ending from its beginning, so that this child also gets the postcard and the badge.

---

## 7. The creative play: My Robot Farm

### 7.1 What it is

Nell gives the child a patch of Long Field and a robot of their own. The child plants crops and weeds wherever they like, chooses which of the four robots works the patch and how it looks, puts farm things round the patch, ties "Keep" and "Pull" tags on any plants as the robot's examples, can make it rain, and sends the robot down the rows to see what it does with the plants it was not shown. The child can then click any plant to see what the robot saw. Nothing is counted, marked, timed or judged, and Florence never says that the robot or the child was right or wrong.

It is cheap because the place is Long Field at the oak, where Weed Hunt is played, with its shade, its wet mud and its sun; the seven plants, the four robots, the tags, the robot's roll along a row, the pull of a plant and the card of what a robot sees all exist; and the robot decides with the same brain, `digby(plant, tags)` of `farm/brain.js`. It is a new page that imports the farm's shared files and changes one of them by one option (section 7.3). It never imports or changes `levels/2-weed-hunt/level.js`; what it needs from that file (the ground of the patch with its mud, the tags' look, the figures of the roll and of the arm's reach) the builder copies into the new page's own files.

### 7.2 The place and the two views

- **The farm.** `farmScene(10, …)` and `buildFarm(s, { season: 'summer', time: 10, emblem, near: [-30.6, 19.5] })`: a summer morning at 10:00. `emblem` is the child's own from the record.
- **The patch** is the four rows of nine squares of `WEED_PATCH` in `farm/layout.js`: 36 squares. The three western columns lie in the oak's shade, the three middle columns in the wet mud and the three eastern columns in the sun, as in Weed Hunt, and a plant's `zone` is its column's.
- **The build view** looks north across the patch from the south: eye `[-30.6, g + 7.0, 30.0]`, looking at `[-30.6, g + 0.2, 19.9]`, field of view 40, where `g` is the ground's height at the patch. The oak's crown is treated as Weed Hunt's own camera rule treats it. Test picture T1 must show all 36 squares, both rows of places for things, the robot at its waiting place and the heap's place, with nothing of the interface over them.
- **The row view** is used only while the robot works. It is Weed Hunt's own low view behind the robot (`rowPose()` there): the eye 1.3 to the east of the robot, 0.86 above the ground and 2.25 to the south, looking at a point 0.3 to the west, 0.62 up and 0.3 to the north, field of view 47. Test picture T2 must show the robot from behind and a little to the side with a plant in its arm, the plants of its row ahead, the things of the northern row behind, and nothing between the camera and the robot.
- **The robot's waiting place** is `[-37.6, 21.6]`, facing east. **The heap** of pulled plants is at `[-23.6, 19.5]`.
- **Twelve places for things:** six along the north at z 16.2 and six along the south at z 24.4, each at x `-35.6 + 2.0 × k` for k from 0 to 5. The southern row is that far out so that no thing stands between the row view's camera and the robot.

### 7.3 What the child can change

Florence's band keeps the height it has in Weed Hunt. At the left of its tray stand four small still yellow buttons that choose which tools show: `C-tab-plants`, `C-tab-robot`, `C-tab-things` and `C-tab-teach`. The tools of the open tab stand in two rows. The open tab and the chosen tool are pressed in, with a dark edge of 3 pixels, no shadow and a small ink tick on the upper right corner, so that what is selected can be seen without colour alone. Test picture T1.

**Plants.** Seven tools, each a small picture of the plant with its name: `C-plant-carrot`, `C-plant-lettuce`, `C-plant-kale`, `C-plant-pumpkin`, `C-plant-thistle`, `C-plant-dock` and `C-plant-bindweed`. There is no stock; every kind can be planted as often as the child likes. With a tool selected, the empty squares glow as small yellow squares, and a click plants one there with a soft pop. With no tool selected, a click on a plant lifts it out, and dragging a plant to an empty square moves it. A plant in a mud column is drawn with mud on its leaves (`plant(…, { mud: true })`).

**Robot.**
- Four round buttons with the heads of Pip, Digby, Fern and Drip choose which robot works the patch. All four use the same brain here.
- Six round colour buttons, each with a dark ring and a tick on the chosen one, paint the robot's trim: `#f2604f`, `#13a294`, `#8a5ad6`, `#3f9fe6`, `#e9873a` and `#3fb07a`. For this, `robot()` in `farm/robots.js` takes one new option, `trim`; without it the robot is built exactly as now.
- Four round buttons choose the emblem on its side (apple, bee, raindrop, leaf), with the child's own chosen at the start.
- Four buttons choose what it wears on its head: nothing, `C-hat-straw`, `C-hat-woolly` or `C-hat-flowers`. The straw hat is a flat disc 0.34 in radius and 0.03 thick in `#d9b96a` with a crown 0.16 in radius and 0.12 high and a band in the trim colour. The woolly hat is a rounded dome 0.2 in radius in the trim colour with a white bobble 0.06 in radius. The flower crown is a green ring with eight small balls 0.045 in radius, white and pink (`#e0679a`) in turn. Each sits on the top of the robot's head; the builder reads that height from the robot's own parts and writes the figure for each robot in the notes.
- Every change is seen at once on the robot at its waiting place, and the robot gives a hop.

**Farm things.** Eight tools, each a small picture with its name: `C-thing-crate`, `C-thing-basket`, `C-thing-pumpkin`, `C-thing-hen`, `C-thing-duck`, `C-thing-hive`, `C-thing-scarecrow` and `C-thing-lantern`. With a tool selected the free places glow as small yellow squares, and a click puts the thing there. With no tool selected, a click on a thing lifts it out and dragging moves it to a free place.
- The crate of tomatoes, the basket, the pumpkin (size 0.3), the hen and the duck are the farm's own (`crate()`, `basket()`, `pumpkin()`, `hen()`, `duck()`).
- The beehive is a white box (`#f4efe4`) 0.5 wide, 0.5 deep and 0.45 high on four short legs, with a pitched roof in `#b5653a` and the farm's `bees()` above it.
- The scarecrow is a post 1.5 high and 0.08 square with a crossbar 1.1 long at 1.1 up, a sack head 0.16 in radius in `#d9c9a6` with two dark dots for eyes, the straw hat above, and a shirt 0.5 wide, 0.45 high and 0.12 deep in the robot's trim colour.
- The lantern is a dark post 1.2 high with a warm lamp 0.1 in radius (`#ffd9a0`) and a small warm light, as over the supper table.
- **What responds.** The hen and the duck wander within 1.2 of their place, never on to a square, and hop aside when the robot comes within 1.5. The bees drift in 4 seconds to hover 0.6 above the nearest thistle or bindweed, stay 5 seconds and fly home. The scarecrow's hat wobbles when the robot passes within 3. Each thing is given to the farm's `alive()`, so that it also answers the pointer as a toy.

**Teach.**
- Two tools, with Weed Hunt's own words "Keep" and "Pull". With one selected, every plant has a thin pale ring, and a click ties that tag to the plant, in Weed Hunt's own look. A click on a tagged plant with the same tool takes the tag off. Any number of plants may be tagged. The tagged plants are the robot's book.
- One button makes it rain: `C-rain`. A shower of 3 seconds falls, the light dims a little and comes back, and afterwards the three sun columns are muddy too: their plants are drawn with mud and their zone is mud. The button's words are then `C-sun`, and a press brings the sun out in 2 seconds and makes the three eastern columns sun again. The middle columns are always mud and the western columns always shade.
- **"Send the robot"**, `C-send`, stands at the right of the tray, to the left of the shared leave button, whatever tab is open. It is plain words with no fill while no plant has a tag. It has the travelling outline from the moment two plants have tags and at least one plant has none, until it has been pressed once in this visit. Nothing else in My Robot Farm ever has the travelling outline.

### 7.4 The robot works the patch

On `C-send` the picture glides to the row view, the tools are replaced by one yellow button, `C-stop`, which ends the run at any moment, and Florence says `C-say-run`.

The robot rolls from its waiting place along the southern row from west to east, then the next row from east to west, and so on to the northern row, at 2.4 units a second, with the offset from the plants and the reach of the arm that Digby has in Weed Hunt. It passes empty squares and tagged plants without stopping; a tagged plant is an example and is never touched. At every plant without a tag it stops and decides with `digby(weedPlant(kind, zone), tags)`:

- **Keep:** its lamp shows that it is sure, it nods, and after 0.6 seconds it rolls on.
- **Pull:** its lamp shows that it is sure, its arm pulls the plant in 1 second, and the plant flies to the heap, where the heap grows. A small ring of sticks marks the square.
- **Not sure:** its lamp turns to the colour the levels use for "not sure", it waits 1.2 seconds and rolls on, and a small blue flag on a thin stick stands beside the plant.

When the last row is done, or on `C-stop`, the robot rolls back to its waiting place, the picture glides back to the build view, the tools come back, and Florence says `C-say-ran`. Now a click on any untagged plant, flag or ring of sticks, with no tool selected, shows the farm's own card of what the robot saw (`robotEye` and `matchCard` of `farm/eye.js`): the plant as squares of colour with the heading `C-eye-saw`, the closest tagged plant with its tag under the heading `C-eye-closest`, and one sentence that says what the robot did: `C-eye-kept`, `C-eye-pulled` or `C-eye-unsure`. The card has no tick, no cross and no word such as right or wrong. It gets a speaker button from `speakable()`.

One small still yellow button, `C-back`, stands beside `C-send` while any plant is on the heap. It puts the pulled plants back in their squares and takes away the rings and the flags. The first change the child makes to the patch after a run does the same. A run changes nothing that is kept.

### 7.5 Florence, the frame and the buttons

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the build view.
- Florence says `C-say-open` when the patch opens, `C-say-tool` while a plant or thing tool is selected and `C-say-tag` while "Keep" or "Pull" is selected. She says nothing else except the two sentences of the run.
- `creativeFrame({ key: 'robotfarm.creative.v1', fresh, read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `f.changed()` is called after every planting, lifting, move, tag, change of the robot, thing and change of the weather. The leave button stands at the right end of the tray. "Undo" and "Start again" stand side by side in the top right corner of the picture, 12 pixels from its edges. `onLeave` sends `{ robotFarm: 'left', part: 'my-farm' }` to the game page.
- The page has no discovery glass and never calls `found()`.
- The music is Summer Park at 0.14, the piece of Weed Hunt, with the farm's morning ambience.

### 7.6 What is kept

The whole creative world is plain data under `robotfarm.creative.v1`:

```js
{ v: 1,
  robot: { who: 'pip' | 'digby' | 'fern' | 'drip', paint: 0 to 5, emblem: 'apple' | 'bee' | 'raindrop' | 'leaf', hat: 'none' | 'straw' | 'woolly' | 'flowers' },
  plants: [36 times: a kind, or null],          // row by row from the south, each row from west to east
  tags: [36 times: 'Keep', 'Pull' or null],
  rain: true or false,
  things: [{ kind: 'crate' | 'basket' | 'pumpkin' | 'hen' | 'duck' | 'hive' | 'scarecrow' | 'lantern', spot: 0 to 11 }] }
```

`write(data)` builds the whole patch from such data at once, and `read()` gives it back. The first world, and the world after "Start again", is Long Field as Weed Hunt begins: the 36 plants of `DATA.weeds.tagRows` and `DATA.weeds.testRows` in their own squares, no tags, no rain, no things, and Digby in his own teal (`paint: 1`) with the child's emblem and no hat. The emblem is read from the record only when this first world is made. The page never writes to the record, the ledger or the rewards. Because the world does not start from the child's mission, a replay never asks whether to replace it.

### 7.7 Opening it

The `creative` step of the ending, "Continue Creating" on the three choices, the Passport's `?open=create` and a sign on the farm map (section 8.2) all open `../my-farm/index.html` whole in the game page's frame. It is the game's level number 7 in name only: it is not in `LEVELS`, and it never changes the list of finished steps.

---

## 8. The game page

### 8.1 What changes on the farm map

- **The small buttons at the top right** are, in this order: "My discoveries" (the module's own word, shown only while `hasDiscoveries({ id: 'robot', D: DISCOVERIES })` is true), "Start a new game" (shown once anything has been played) and the music button. "My discoveries" calls `myDiscoveries({ id: 'robot', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone })`. The game page no longer gives the discovery module its row of buttons or its `finished` test; it keeps the module for the glass in the map's band.
- **"Start a new game"** calls `askReplay({ id: 'robot', D: DISCOVERIES, keys: KEYS, onReplay })`. `onReplay` empties the page's own list and opens level 0 whole, as `newGame()` does today. The page's own question `W.resetAsk` with its two buttons, and the call `disc.reset()`, are removed.
- Florence's sentence for the map after New Season Harvest becomes `M-after-harvest`.

### 8.2 The sign for My Robot Farm (stage 2)

Once `m.everComplete()` is true, the map has one more sign, with the words "My Robot Farm", which are the brief's. Its post stands at `[-24, 26]` in Long Field and its picture is a robot's head with a straw hat. It looks like a played sign, can be pressed, and is never the next press. Test picture T3 must show it clear of the Weed Hunt sign, the Water Predictor sign and the small buttons; the map's own `unclutter` may move it as it moves the others.

### 8.3 What it does when it opens

In this order, after `playerReady`:

1. With `?open=create` and `m.everComplete()`, it opens My Robot Farm; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the map and calls `askReplay()`. Until stage 2 is built, `?open=create` shows the map.
2. Otherwise, if `endingWaits('robot')`, or if the list holds 6 and `m.everComplete()` is false (section 6.3), it runs the ending, which goes on from the stage that was reached.
3. Otherwise, from stage 2 on, if `m.everComplete()` and nothing of a new attempt has been played, it shows the map with nothing on it pressable and calls `finishedChoices({ id: 'robot', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that the page's list is empty and `m.briefed()` is false. `onMap` shows the map with every sign open.
4. Otherwise it shows the map or opens level 0, as now.

`?step=`, `?map=`, `speed`, `fx`, `plain` and `fps` stay for checking.

### 8.4 The messages it hears

Beside the present `end` and `next`: `debriefed`, `asked` and `revealed` from the supper with `seg=ending`, and `left` from My Robot Farm.

---

## 9. The reward pictures

New folder `robot-farm/game/rewards/` with `shoot.html`, which builds each scene from the farm's shared files and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T10). No picture has words in it.

- **`postcard.jpg`: "Pip's first good harvest".** The autumn orchard of New Season Harvest (`levels/5-new-season-harvest/orchard.js`) at 17:30, in low golden light. The camera is among the people, 1.0 above the ground: from Pip's place `p`, the eye is at `[p.x + 2.6, g + 1.0, p.z + 3.4]`, looking at `[p.x, g + 0.7, p.z]`, field of view 42. Pip stands a third of the way from the left, facing the camera, with its proud face and its lamp sure, holding one red apple up towards the camera. Kit and Mina cheer on either side of it. Grandad Joe stands behind with his camera on its strap. The market truck, loaded with crates of apples, is in the right third behind them, and the apple trees with red apples close the picture at the back. The sun is behind the camera's left shoulder, so the faces are lit. Pip wears no team emblem, because the postcard is the same for every child.
- **`cover-s.jpg`: the farm on a summer morning.** The farm map's own view, eye `[-16, 24, 64]`, looking at `[4, 4, -14]`, field of view 46, in summer at 10:00, with the people and the four robots in their map places at the map's size and with no signs.
- **`fact.jpg`: the strawberry-picking robot.** A close view inside the greenhouse, in soft daylight: a raised bed of straw-coloured soil with three low strawberry plants. A strawberry plant is new: a mound of seven rounded dark green leaves about 0.3 across. Six strawberries hang at its edge; each is a red ball 0.05 in radius, stretched 1.3 times downwards, with a small green cap and five tiny pale dots. A robot arm comes in from the upper right: a white enamel arm with one teal joint, ending in three soft pale blue fingers, each a rounded box 0.03 thick and 0.12 long, closed gently round one ripe strawberry that is half hidden under a leaf. The arm is not Pip's, because Pip has no such hand. The camera is 0.9 from the strawberry, 0.35 above the bed, with a field of view of 30, and the strawberry in the fingers is a little left of the middle.
- **`badge.png`: Pip with its picture book.** Pip from the front and a little to its left, with its happy face, holding an open book in front of its body: a red cover (`#f2604f`) 0.46 wide and 0.6 high, and a cream page with one red tomato painted on it. Pip wears no emblem. It stands alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty.
- **`invite.jpg`: my own robot in my own patch.** My Robot Farm's row view on a sample world: Pip in orange paint with the straw hat and the bee emblem, in the second row from the south, with a thistle in its arm; three plants ahead of it with tags; the scarecrow, the beehive with its bees and a hen in the northern row of things behind; the oak at the left. It is taken last, when the row view exists.

---

## 10. Sheets that get a speaker button

Florence's band needs no call. These sheets of the game's own get `speakable()`:

- the card of what a robot sees and its closest example (`matchCard()` in `farm/eye.js`, once, which reaches Training Table, Weed Hunt, New Season Harvest and My Robot Farm);
- each symptom card in Crop Doctor;
- a bed's result card in Water Predictor;
- the class's question card in the supper;
- the page of a picture book on the farm map.

Test picture T11 shows each with its button and every word whole. If the button covers a card's first words, those words move right by 44 pixels. Nothing else gets one: the signs, the tags, the headings of the book, the boards of counts and the people's speech are labels or are already said in Florence's band.

---

## 11. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. Port numbers for new scripts are 9570 to 9579; a builder first checks that no other folder's notes name the port it picks. A builder uses plain node commands only, writes each run to a new pictures folder, and stops and reports if a command is refused.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | My Robot Farm's build view with the "Plants" tools open: all 36 squares, both rows of places for things, the robot, the four tabs with the open one plainly marked, seven tools in two rows, "Send the robot" as plain words, the leave button, and "Undo" and "Start again" in the top right corner, with nothing over the patch. |
| T2 | The row view during a run, as section 7.2 says. |
| T3 | The farm map of a completed game with the sign "My Robot Farm" in Long Field and the three small buttons, nothing overlapping. |
| T4 | The briefing card over the farmyard at the landing, with no band and no lure on the tomato. |
| T5 | The night map with the three choices over it. |
| T9 | The reveal at the supper table: the postcard and the badge on the shared sheet, the people at the table seen round it, Florence's sentence in the band, and nothing of the supper's own interface showing. One with the stamp and one without. |
| T10 | One of each reward picture. |
| T11 | The five sheets of section 10 with their speaker buttons. |
| T12 | The card of what the robot saw in My Robot Farm, once each for kept, pulled and not sure. |

**Each level's own `play.mjs`** still passes. The supper's `play.mjs`, `quiz-check.mjs` and `check.mjs` are changed for three questions always, for no fact card and no jobs, and gain a run with `seg=ending` that proves the four messages in order and each `at=` start. `quiz-check.mjs` also proves, for the sample record, the poor record and an empty record, that three questions are asked, which form each one takes, and that cases 3 and 4 of question 3 each give a tomato that Pip is not sure of.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the flight, the briefing card, the six levels, the arrival after the harvest, (from stage 2) the invitation, three plantings, two tags, one run and the leave button in My Robot Farm, then the debrief, three answered questions, the reveal with the stamp and the turned postcard, the farewell, and (from stage 2) the three choices.

**`game/discoveries-check.mjs`** proves the sums of section 3.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. With 74 found there is no stamp and no word about one; with 75 there is. It sets the ledger on the device for this.
2. A discovery earned by playing an earlier level again after New Season Harvest was left does not change the stamp of this attempt.
3. Leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal; leaving during the farewell comes back at the class's question.
4. A record that holds 6 in its list and has no rewards runs the ending once and then has the badge and the postcard.
5. "Start a new game" asks the shared replay question; a replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the creative world.
6. The supper opened from its sign after the ending plays whole, shows no reveal, no fact card and no jobs, and changes no reward.
7. (Stage 2) Leaving My Robot Farm during the ending, by the leave button and by the round map button, goes on to the debrief. `?open=create` and `?open=replay` do what section 8.3 says, and each of the three choices does what it says.
8. (Stage 2) My Robot Farm: every tool places and takes back; a run pulls, keeps and leaves plants exactly as `digby()` answers for the same tags; "Stop" ends a run; the pulled plants come back; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the world back; `found()` awards nothing while it is open; no travelling outline shows except on "Send the robot" as section 7.3 says.
9. No page shows an id beginning `R-`, `C-`, `E-`, `M-`, `Q-`, `Q3-` or `W-`, the word "points", a figure for discoveries, a face-down card, a padlock, or a sentence saying that Florence can be wrong or unsure.
10. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for Robot Farm has not changed.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether My Robot Farm holds a child for nine minutes can only be seen with children.

---

## 12. The order and the size of the building work

### Stage 1: rewards and ending

This stage can be released by itself. After it the game has the briefing card, the ledger without clues or a card, three questions always, the ending in the brief's order without the creative play, the postcard, the badge, the stamp and the fact, "My Discoveries" and the shared replay. It does not yet show the three choices; a completed game opens on its farm map.

Four builders can work at the same time, because no two change the same file. The messages and the ids are fixed by this plan, so nobody waits for another's code.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. Data and pictures | `game/rewards-data.js` (new, written first, on the first day), `game/rewards/` (new), `farm/discoveries.js` | The data; the removals of section 3; `shoot.html` and the postcard, its small copy, the cover, the fact picture and the badge. T10. | Medium |
| B. The opening and the cards | `levels/0-opening/`, `farm/eye.js`, `levels/3-crop-doctor/`, `levels/4-water-predictor/` | The offer of Game 0 and the briefing card in the opening; the speaker buttons of section 10 in the levels. T4, and its part of T11. | Small |
| C. The supper | `levels/6-harvest-supper/` | The three questions of section 5; `seg=ending` with its four messages and its `at=` starts; the reveal at the table; the removals of section 6.2; the speaker button on the class's question; its three scripts. T9. | Medium |
| D. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `discoveries-check.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 6.1, 6.3, 8.1, 8.3 and 8.4 without the creative step and the three choices; the speaker button on the picture book's page. It writes against this plan from the first day, with a stand-in page that only sends the supper's messages, and joins the real supper when it arrives. The whole play and the check script come last. | Medium |

After the four have finished: one whole play at both sizes, the careless path, checks 1 to 6, 9 and 10 of `part2-check.mjs`, and one contact sheet, looked at by a design agent who did not build them. `games/ecotown/build.mjs` must copy `game/rewards/` to the built site; that file is not a builder's of this plan, so the main session sees to it.

### Stage 2: My Robot Farm and the three choices

| Builder | Files | Work | Size |
|---|---|---|---|
| E. My Robot Farm | `my-farm/` (new), `farm/robots.js` (the one option `trim`), and, after builder A has finished, the `invite` picture in `game/rewards/shoot.html` | Everything in section 7, with its own `play.mjs`. It begins with T1 and T2, then the plants and the tags and one run, then the robot's looks, the things and the rain. T12, and the invitation's picture last. | Large |
| F. The game page joins it | The files of builder D, after stage 1 is finished | The `creative` step, the three choices, `?open=create`, the sign of section 8.2, and checks 7 and 8. T3, T5. | Small |

Builder F can write against a stand-in page that only sends `left`, and joins the real page when builder E's first run works. The main session adds `concepts/robot-farm/my-farm/` to the build.

There is no stage 3: no mini-game is built new.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure, and none may say "swipe", "tap", "points", "score", "locked" or "solution". A robot may be wrong or not sure. Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's briefing, badge title, career sentence and the name "My Robot Farm" are used word for word and are not listed. "Keep" and "Pull" are Weed Hunt's existing words.

**The rewards** (ids of the shared plan's section 11).

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-title` | The postcard's title | A name for the postcard of Robot Farm, about a robot that learned from the child's examples | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: chose and changed the examples that the robots learned from, and tested them when the season changed. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Strawberry-Picking Robot" | 5 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 735), proofread: scientists have built a robot with soft fingers that picks delicate strawberries; it uses cameras and AI to find the fruit even when leaves hide it, and holds it gently so that it is not squashed | 40 to 60 words |
| `R-invite` | Florence's band on the invitation | That Nell has given the child a patch of Long Field and a robot of their own, to plant, dress and teach as they like, and that nothing here is tested | 25 words |
| `R-challenge` | Under the invitation's picture | The brief's optional challenge: make a tricky patch for the robot to learn from. An idea to try, not a task. | 20 words |

**The map and the ending.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `M-after-harvest` | Florence's band on the farm map while the arrival after New Season Harvest plays | That the market truck is loaded with the child's crates of apples (the sentence takes the number of crates). Nothing about clicking a sign. | 20 words |
| `E-after-questions` | The button after the three questions | Go on | 3 words |

**The questions.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `Q-fp-digby` | Added to Florence's reply after forms D and E of question 2 | That Digby said "weed" about a plant that was a crop, and that people who build robots call this kind of mistake a false positive | 28 words |
| `Q-fp-pip` | Added to Florence's reply when question 2 is the red apples in the shadow | That Pip said "rotten" about apples that were good, and that people who build robots call this kind of mistake a false positive | 28 words |
| `Q3-ask-would` | Question 3, in cases 3 and 4 | The question of form C for a child who did not see it happen: with this book, Pip would ask Grandad Joe about this tomato; why? | 22 words |
| `Q3-label-would` | The label beside Pip with its "not sure" lamp, in cases 3 and 4 | That with this book Pip would not be sure, and would ask | 10 words |

**My Robot Farm.**

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-tab-plants`, `C-tab-robot`, `C-tab-things`, `C-tab-teach` | The four tab buttons | Plants; My robot; Farm things; Teach the robot | 3 words each |
| `C-plant-carrot`, `C-plant-lettuce`, `C-plant-kale`, `C-plant-pumpkin`, `C-plant-thistle`, `C-plant-dock`, `C-plant-bindweed` | Seven tools | The plant's name, as the levels already call it | 2 words each |
| `C-hat-straw`, `C-hat-woolly`, `C-hat-flowers` | Three buttons, under the pointer | Straw hat; Woolly hat; Flower crown | 2 words each |
| `C-thing-crate`, `C-thing-basket`, `C-thing-pumpkin`, `C-thing-hen`, `C-thing-duck`, `C-thing-hive`, `C-thing-scarecrow`, `C-thing-lantern` | Eight tools | Crate of tomatoes; Basket; Pumpkin; Hen; Duck; Beehive; Scarecrow; Lantern | 3 words each |
| `C-rain`, `C-sun` | The weather button in its two states | Make it rain; Bring the sun out | 4 words each |
| `C-send` | The button | Send the robot | 3 words |
| `C-stop` | The button during a run | Stop the robot | 3 words |
| `C-back` | The small button after a run | Put the plants back | 4 words |
| `C-say-open` | Florence's band when the patch opens | That this patch and this robot are the child's own, and that the robot learns only from the plants the child tags | 25 words |
| `C-say-tool` | Florence's band while a plant or thing tool is selected | Click a glowing place to put it there | 12 words |
| `C-say-tag` | Florence's band while "Keep" or "Pull" is selected | Click a plant to tie this tag to it; tagged plants are the robot's examples | 18 words |
| `C-say-run` | Florence's band when a run begins | That the robot is working the rows with the examples it was given (the sentence takes the robot's name). Nothing about how well. | 16 words |
| `C-say-ran` | Florence's band when a run ends | That the robot has finished, and the child can click any plant to see what the robot saw | 18 words |
| `C-eye-saw` | Heading on the card | What the robot saw (takes the robot's name) | 4 words |
| `C-eye-closest` | Heading on the card | The closest example in its book | 6 words |
| `C-eye-kept`, `C-eye-pulled`, `C-eye-unsure` | The card's one sentence | That the robot kept this plant because its closest example was tagged "Keep"; that it pulled this plant because its closest example was tagged "Pull"; that no example was close enough, so it was not sure and left the plant for the child. Each takes the robot's name. None says right or wrong. | 20 words each |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **No mini-game is built new, and no second season is built for a replay.** The brief says that different seasonal shifts can appear on replay. A second shift (a frosty or misty morning, for example) needs new apples, a new run of the robots' model and new words, and would be a large piece of work in the final challenge. A replayed mission meets the same autumn evening.
2. **Three questions for every child, one for each of the brief's prompts.** This replaces the owner's "may ask two" of 12 December, as the shared plan says. The question about the red apples in the shadow, which every child is asked today, is now asked only when the child's Weed Hunt gave no false positive of its own. The questions keep the form the owner approved on 10 December: each is asked from evidence on its own screen.
3. **The ledger's triggers stay as built on 14 December,** although three of them are looser than the brief's wording (section 3). Changing them would change what a child's existing record means.
4. **The stamp is settled when the child leaves New Season Harvest,** as the shared plan says for every game. A child can no longer turn the reward over by playing earlier levels again after the harvest; a new try at the stamp is "Replay Mission". This replaces what the owner agreed on 12 December for the fact card.
5. **The fact changes** from "Thirsty Plants Have Warmer Leaves" to the brief's "The Strawberry-Picking Robot", and the old fact is shown nowhere.
6. **The three jobs at the supper go,** and the one career sentence beside the badge replaces them, as the shared plan says.
7. **The ending begins by itself** when the farm map's arrival after the harvest has finished. The child no longer clicks the Harvest Supper sign to reach the supper the first time; the sign stays on the map for playing the supper again.
8. **The postcard and the badge are given at the supper table,** inside the supper's own page, with the family round the child, and not over the farm map.
9. **A child who finished Robot Farm before there were rewards is taken through the ending once more** the next time the game is opened, so that they get the postcard and the badge. The other way is to give them nothing until they replay.
10. **My Robot Farm does not start from the child's own mission.** It starts as Long Field looked at the beginning of Weed Hunt, with Digby and the child's emblem. So a replay never asks whether to replace it, and one picture-drawing file is saved. A patch that begins with the child's own Weed Hunt tags would be more personal and a medium piece of extra work.
11. **Any of the four robots can work the child's patch,** and all four use Digby's brain there, although in the mission only Digby weeds.
12. **Nothing in My Robot Farm says whether the robot was right.** The child sees crops on the heap or weeds left standing and can look at what the robot saw. The brief's "experiment with training examples and conditions" is met by the tags, the three kinds of ground and the rain.
13. **The rain makes mud at once and the sun dries it at once.** It is a toy for trying conditions, not weather.
14. **Stage 1 does not show the three choices.** "Continue Creating" would open nothing until My Robot Farm exists, so a completed game opens on its farm map until stage 2.
15. **Training Table keeps dragging the produce on to the headings,** not labels on to the produce as the brief words it.
16. **In a replay the flight plays again,** with its "Skip the ride" button, because that is what "Start a new game" does today. The shared plan expects the journey to be left out of a replay.
17. **The postcard is one ready-made picture for every child,** and Pip wears no team emblem on it. The child's own emblem is on the robot in My Robot Farm.
18. **The fact's picture shows a robot arm that is not Pip's,** because the fact is about a real robot with soft fingers.
19. **The badge's picture is Pip holding its picture book,** and its edge is farm green.

## What was and was not checked for this plan

Read for it: the brief's catalogue rules and its record of game 4; the shared plan, whole; the audit of Robot Farm; the READMEs of `explorer/`; City Streets' plan as the worked example and the reviewer's round on its Street Studio; the game page's code at its beginning and its end; the ledger; the supper's steps, its question forms and how each form is chosen; the opening's words and its title; where each discovery is awarded in the five mini-games; the end of New Season Harvest; and what the farm's shared files export (the brain, the plants, the robots, the animals and the layout of the weed patch).

Not done: no picture was rendered and no page was opened. The two views of My Robot Farm, the twelve places for things, the place of the map's new sign and the cameras of the reward pictures are figures on paper, each with a test picture named above. Weed Hunt's code was read only at its cameras and its discoveries, so the builder of My Robot Farm may find that the mud, the tags or the robot's roll need more copying than this plan foresees, and reports it. Whether all four robots have the same movements as Digby was not read. Whether the shared reveal sits well over the supper's own page was not tried; the Mars games call it from a level's page in the same way, and T9 proves it here. The sums of the ledger's two paths were not run. Which tomato question 3 finds in cases 3 and 4 was not run.
