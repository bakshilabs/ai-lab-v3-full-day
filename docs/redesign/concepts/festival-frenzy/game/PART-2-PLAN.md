# Festival Frenzy and the remainder of Part 2: plan for the builders

Written on 27 December 2026 by the design director for Festival Frenzy, after the owner said "Carry out the remainder of the brief". The brief is `docs/briefs/mini-game-design-bible-part-2.txt`, and its record of game 7 runs from line 1037 to line 1183. The shared plan is `docs/redesign/PART-2-SHARED-PLAN.md` ("the shared plan"); this plan follows its section 9 and changes no shared file. The audit it answers is `docs/redesign/part-2-audit/festival-frenzy.md`.

This is a plan on paper. Nothing was built, rendered or played for it. Every size and camera in it is a figure that the builder proves with the named test picture before building the rest. A builder makes no design decision: where this plan is silent, or a figure fails its test picture, the builder stops and reports.

**The rules that win over the brief.** Florence is never wrong, incomplete or unsure. In this game the machine that learns from what visitors do, narrows what they see and boosts a clip that is not true is Tip, the festival's guide machine, and never Florence; wherever the brief's record says "Florence" for that machine, the game says Tip. The game is played with a mouse on a laptop screen, and no word says "swipe". No builder writes a sentence that a child reads: every new sentence has an id in "Words needed" at the end, and until the writer's text arrives the builder leaves the place empty and logs the id in the console. Yellow fill is only on things that can be pressed, the one most likely next press has the travelling outline, and a thing that only tells has no outline, pill or box. Clocks show figures. Clear words come before the space they sit in.

**The owner's later decisions on Festival Frenzy that stay**, because the brief does not speak against them: Tip as the recommender; the name "Pick the Line-up" for the first mini-game; the three questions as redesigned to the standard of 10 December; the high view of Go Viral! from round 3; the last picture of the finale with the odd light to the north; the home view from the balloon's basket with a banner for each level; and the words as the writer wrote them.

**Names used below.** Paths that begin with a folder name are under `docs/redesign/concepts/`. "The game page" is `festival-frenzy/game/game.js` with `index.html`. "A level" is one of the pages in `festival-frenzy/levels/` that the game page opens in a frame. "The record" is `festival.v1`. "The picture" is the part of the page above Florence's band, 1280 by 530 at 1280 by 720.

---

## 1. The mini-games of the record against what is built

| The record | The built level | Verdict |
|---|---|---|
| (No opening in the record) | `levels/0-opening/`, "A guide that knows nobody" | It stays as the game's opening. It gains the offer of Game 0 before its title and the briefing card after the landing (section 4). |
| 1. Swipe the Line-up | `levels/1-swipe-the-line-up/`, shown to the child as "Pick the Line-up" | It already is the record's mini-game. It stays unchanged. |
| 2. For You Festival | `levels/2-for-you-festival/` | It already is the record's mini-game. It stays, and gains one speaker button (section 6). |
| 3. The Bubble | `levels/3-the-bubble/` | It already is the record's mini-game. It stays, and gains one speaker button. |
| 4. Go Viral! | `levels/4-go-viral/` | It already is the record's mini-game in what the child does. It stays, and gains speaker buttons. Its three discoveries keep their triggers and are matched to the record's words as section 3 says. |
| 5. Fake Out! | The first part of `levels/5-fake-out/` (the clip, the checks and the notice) | It already is the record's mini-game. It stays, and gains speaker buttons. |
| Final challenge: "Keep recommendations useful, varied and trustworthy as popularity shifts crowds." | The second part of `levels/5-fake-out/` (Tip's three rules and the last hour, whose result has the three lines useful, varied and nobody set off), followed by the drone light show of `levels/6-finale/` | Nothing new is built. The mission is complete when the drones have drawn the child's emblem over the Main Stage (section 7). |
| Creative exploration, "Festival Studio" | Nothing | It is built new, as `levels/7-festival-studio/`, from the shared ground, its twenty attractions, its people, Tip's own rules and the walk of For You Festival (section 8). |

No mini-game is built new and none is rebuilt. Where the built game does not meet the record, said plainly:

- **The recommender is Tip, not Florence**, in every mini-game, in the briefing and in the final challenge. This is the owner's rule.
- **The first mini-game's name and action.** The record says "Swipe". The child flings an act to one side with the mouse, or clicks one of two buttons, and the level is called "Pick the Line-up".
- **The first mini-game's third discovery.** The record says the child "explains" how repeated choices narrow later recommendations. In the built level the child shows it by doing something different and seeing the kinds in Tip's line change. No explaining step is added (decision 3).
- **The record's "similar-looking choices" in the first mini-game** were not found in the level's brief by the audit or by this plan, and none is added (decision 4).
- **Go Viral!'s crowd is 300 figures**, not thousands, because that is what the plot holds with every figure on a path.
- **Go Viral!'s three discoveries in the record are about checking a claim**, which is what the child does in Fake Out! and not in Go Viral!. The built triggers stay, and section 3 says how each answers the record's words (decision 2).
- **The record's bubbles round music, food and sport in The Bubble** exist only as Ines's food bubble in Florence's second question. No second bubble is built (decision 5).
- **The final challenge is not a level of its own.** It is the second part of Fake Out! and the light show (decision 1).

---

## 2. The catalogue entry and the data

The game's id is `fest` and its prefix is `festival`, as `explorer/catalogue.js` already has them. The list of finished steps stays in `festival.game.v1` in the shape it has (each finished level by its number and by its name), because the start page and the maps read it.

New file `festival-frenzy/game/rewards-data.js`:

```js
export const REWARDS = {
  id: 'fest',
  title: /* R-title */ '',
  line: /* R-line */ '',
  picture: 'rewards/postcard-kite.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'algorithm-explorer', title: 'Algorithm Explorer',
    career: 'Recommendation system engineers design and test algorithms that suggest what people might enjoy watching, listening to or exploring next.',
    colour: '#7b52c9', picture: 'rewards/badge.png' },
  fact: { title: /* R-fact-title */ '', text: /* R-fact */ '', picture: 'rewards/fact.jpg' },
  concept: 'Algorithmic recommendations',
  briefing: /* R-briefing */ '',
  creative: { key: 'festival.creative.v1', invite: 'rewards/invite.jpg', line: /* R-invite */ '', challenge: /* R-challenge */ '', fromMission: false },
};
export const POSTCARDS = { kite: 'rewards/postcard-kite.jpg', wave: 'rewards/postcard-wave.jpg', leaf: 'rewards/postcard-leaf.jpg', drum: 'rewards/postcard-drum.jpg' };
export const KEYS = ['festival.v1', 'festival.game.v1'];   // what a replay clears; the quiz answers are inside festival.v1
export const NAMES = ['A guide that knows nobody', 'Pick the Line-up', 'For You Festival', 'The Bubble', 'Go Viral!', 'Fake Out!', 'The finale'];
```

The badge's title and the career sentence are the brief's, word for word. The badge's edge is the festival's violet, `#7b52c9` (`VIOLET` of `ground/layout.js`). The concept label on the screen comes from `explorer/words-written.js` (`W-concept-fest`), which already holds the writer's plainer label. The briefing is not the brief's word for word, because the brief's second and third sentences make Florence the machine that learns and recommends; the writer changes those two sentences to Tip and keeps the first as it stands (`R-briefing`, decision 6). `festival.flight.seen` is not in `KEYS`, so a replay does not show the flight as new.

---

## 3. The ledger: fifteen discoveries that add up to 100

The ledger exists in `festival-frenzy/ground/discoveries.js` and already adds up to 100: three events of 5, 5 and 10 in each of levels 1 to 5, each with its `kind` and with a `why` that the writer wrote and that begins "You". The child never sees a figure or the word "points"; each level already shows the glass with `glass(DISCOVERIES, { slip: 'top' })`. No trigger in any level changes.

One builder makes three changes to that file and nothing else:

1. Every `clue` is taken out, because the book no longer shows clues.
2. `card` is taken out whole, with its picture. The fact now lives on the postcard.
3. In `words`, the five entries about the card (`cardNotFinished`, `cardNeedsMore`, `cardNeedsBoth`, `keepCard`, `closedCard`) are taken out. `glassSays`, `myDiscoveries`, `bookTitle` and `closeBook` stay.

The record's fifteen events against the built ones, for the record of what was decided:

| Level | The record's event | The built event, unchanged | Points, kind |
|---|---|---|---|
| 1 | Notice a pattern in repeated recommendations | `lineup.pattern`: the why card is opened while Tip's line holds three or more acts of one kind | 5, notice |
| 1 | Deliberately choose an unfamiliar option | `lineup.fardoor`: an act Tip had not picked is called in from the far door and watched for four seconds | 5, test |
| 1 | Explain how repeated choices narrow later recommendations | `lineup.changed`: the child does something different and the kinds in Tip's line change | 10, improve |
| 2 | Inspect why a recommendation appeared | `routes.why` | 5, notice |
| 2 | Compare two recommendation profiles | `routes.compare`: two visitors' jars side by side | 5, test |
| 2 | Adjust inputs to create a more varied and useful result | `routes.learn`: a stop Tip would not have picked is put on a route, Tip learns from the walk, and the visitor has more "for you" kinds than before | 10, improve |
| 3 | Identify missing viewpoints or content | `bubble.outside` | 5, notice |
| 3 | Test a choice outside the established pattern | `bubble.test` | 5, test |
| 3 | Widen the filter bubble through deliberate action | `bubble.widen` | 10, improve |
| 4 | Check the source or evidence behind a popular claim | `viral.why`: the child looks at what Tip counted to put an act at the top of the Big Board, which is the evidence behind "popular" | 5, notice |
| 4 | Compare reliable and unreliable posts | `viral.megaphone`: two held plans at different strengths of Tip's megaphone, and the two crowds they made. This is the weakest match; the level has no posts. | 5, test |
| 4 | Decide whether to share, slow down or verify based on evidence | `viral.revise`: a plan, chosen from the counts, with nobody outside the ropes, no empty place and 30 or fewer fans missing | 10, improve |
| 5 | Inspect misleading cues | `fake.cues` | 5, notice |
| 5 | Compare competing explanations | `fake.sources`: proof collected from two different sources | 5, test |
| 5 | Identify the manipulation and explain why popularity is not evidence | `fake.notice`: a notice that says the clip is not true, with proof from two or more sources | 10, improve |

**The sums, to be proved by the check script of section 11 and not assumed.** The whole play's own sample path (`game/play.mjs`, which runs each level's sample path) must end at 75 or more, and the careless path must end below 75 and still finish the mission with the postcard and the badge. The script prints the ids each path earned. If the sample path ends below 75, the builder reports the ids it missed and changes nothing. Nothing in the game waits for a discovery.

---

## 4. The briefing and the opening of the game

The order when a first attempt begins is: the offer of Game 0, the title with "Start", the world map and the balloon flight, the landing, the briefing card, the two instruction pages, and then the opening as it is.

1. `game/index.html` already loads `explorer/player.js` first. The game page waits for `playerReady` before it reads any record.
2. Before it opens the opening for an attempt in which nothing has been played, the game page calls `await offerStartHere({ name: 'Festival Frenzy', then: location.href })`. The title itself stays inside the opening level, as now.
3. **The briefing card.** In `levels/0-opening/level.js`, at the end of `land()` and before `arrivePages(0)`, the level calls `await briefing({ id: 'fest', text: REWARDS.briefing })`. The balloon has landed and the gate with Marlo and Tip is in the picture, so the card stands over the place where the journey ends. `ST.phase` stays `'land'` while the card shows, so the game page keeps its round corner button out of sight. The level's lures and rings wait while `<body>` carries `data-brief="on"`. Test picture T4.
4. The same call stands before `arrivePages(0)` on the path of `?at=arrive-1`, so that a replay meets the card (it answers at once when this attempt has been briefed).
5. **A replay** opens the opening with `at=arrive-1`: the gate at once with the balloon tied, the briefing card, the two instruction pages, and on. It shows no title, no world map and no flight.
6. The two instruction pages stay as they are. `m.briefed()` keeps the card from showing again in the same attempt.

---

## 5. Changes inside the five mini-games

There are none to what the child does. Levels 1 to 5 change only by the speaker buttons of section 6, and Fake Out! keeps both its parts.

---

## 6. What a level's page gains, and what is taken away

**Sheets of the game's own that get `speakable()`** (shared plan, section 6.2). Florence's band needs no call. Each is a place where a whole sentence that the child needs stands outside the band.

- For You Festival: the visitor's speech bubble (`.bub`).
- The Bubble: Bo's speech bubble (`.bub`).
- Go Viral!: Marlo's speech bubble (`.bub`), and each of Florence's two plan cards (`.pcard`).
- Fake Out!: the speech bubble (`.bub`), the page the clip began on (`.srcpage`) and the crew's notice (`.notice`) once it has been posted and can no longer be changed.
- The Festival Studio's invitation gets its button from the shared `invite()`.

A bubble's contents are written again each time somebody speaks, so `speakable()` is called after each writing. Test picture T9 shows one of each at both sizes; if a button covers a word or lies outside the picture, the builder follows the rule of `explorer/speak/READ-ALOUD.md` (the button moves inside) and otherwise reports. Nothing else gets a button: the why card is pictures, the evidence cards are dragged, the route cards, counts, slats, signs and the programme board's lines are labels or are said in Florence's band.

**Taken away.**

- In the finale: the fact card step (`cardStep`, `?at=card`, `?at=card-closed`), the three jobs (`jobs`, `?at=jobs`, the two people `checker` and `designer` and the pool of light in `scene.js`, and the words `jobs` and `jobsSay`), and the import of `factCard`.
- In the ledger: the clues, the card and its words (section 3).
- On the game page: the question `W.resetAsk` with its two buttons and `newGame()`, which the shared `askReplay()` replaces; and the discovery module's own book button, which the shared "My Discoveries" sheet replaces.
- Nothing is taken from levels 1 to 5.

---

## 7. The ending, in order

The brief's order is final challenge, creative play, debrief and questions, reveal, farewell. Today level 6 is one page that runs the light show, the debrief, the questions, the fact card, the jobs, the question for the class and the last picture.

### 7.1 The finale is cut into three pieces

`levels/6-finale/index.html` takes one new address setting, `seg`, and plays one piece for each value. Without `seg` it plays the three pieces one after another, with the two new buttons below simply going on, so its own checks still pass.

| `seg` | What it plays | How it ends |
|---|---|---|
| `show` | The opening view with Marlo's button, then the light show: the drones draw the child's emblem, the friends cheer and the camera comes down, exactly as now. The banner does not come down. The glass shows. | When the cheer is over, the page writes `seen` to its field, calls `markStep('finale')` and sends `{ festivalFrenzy: 'complete', part: 'finale' }`. Florence's sentence "That is your emblem, over your festival." stays in the band with one yellow button, `E-show-done`, which sends `{ festivalFrenzy: 'next', part: 'show' }`. Test picture T7. |
| `debrief` | The emblem already hanging over the stage (the state of `lightShow(true)`), the Mission Debrief on the cloth banner with its two pages, then Florence's questions, exactly as now. After the last answer or "Skip the questions" the banner stays rolled, and the band shows one yellow button, `E-after-questions`. The glass does not show. | The page sends `{ festivalFrenzy: 'debriefed' }` when "Go on" under the banner is pressed, and `{ festivalFrenzy: 'asked' }` when `E-after-questions` is pressed. `?seg=debrief&at=q1` starts at the first question and asks all of them. |
| `farewell` | The emblem hanging, the friends in their places, then the question for the class with its three signs, then the last picture (the drones fly home, the camera turns, the odd light blinks to the north), exactly as now. The glass shows. | The page sends `{ festivalFrenzy: 'end', part: 'finale' }` when the last picture stands, and `{ festivalFrenzy: 'next', part: 'farewell' }` on its last button, which keeps the words "To the world map". |

All three questions are asked, as now, when their levels were played; in a whole mission that is always all three.

### 7.2 The moment the final challenge ends

The final challenge ends when the drones have drawn the emblem and the cheer is over. On the message `complete`, the game page awards nothing more, writes level 6 into the list of finished steps, and calls `m.complete(DISCOVERIES)`. Everything found up to that moment counts for the stamp, and nothing found later in the attempt changes it. The finale's banner on the home view opens `seg=show` while this attempt is not complete.

### 7.3 The game page runs the ending

On the message `next` from `show`, the game page calls:

```js
closing({ id: 'fest', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } });
```

- `creative()` opens `../levels/7-festival-studio/index.html` in the frame and is over when that page sends `{ festivalFrenzy: 'left', part: 'studio' }`. During the ending the round corner button over the studio does the same as the studio's own leave button. The studio does not start from the mission's result, so the question about replacing a world is never asked.
- `debrief()` opens `../levels/6-finale/index.html?seg=debrief` and is over at `debriefed`.
- `questions()` uses the frame that is already there and is over at `asked`. If the game was opened again at this stage, it opens `?seg=debrief&at=q1`.
- `reveal()` takes the frame away, shows the night scene (section 9.1) with nothing on it that can be pressed and no words in the band, and calls `reveal({ ...REWARDS, picture: POSTCARDS[emblem], stamped: m.stamped(), onDone })`, where `emblem` is the emblem in the record, or `kite` when there is none.
- `farewell()` opens `?seg=farewell` and is over at `next`; the page then goes to the world map, as the finale's last button does now.

The round corner button is hidden during the debrief, the questions, the reveal and the farewell. A child who left before the reveal meets the rest of the ending the next time the game is opened, because the game page asks `endingWaits('fest')` before anything else (section 9.3).

---

## 8. The creative play: Festival Studio

### 8.1 What it is

The festival is the child's own to arrange, with nothing asked. The child moves the nineteen stands about the ground, chooses who plays on the Main Stage and the colour of its curtain, dresses stands with balloons, lanterns and streamers, changes the emblem on every flag, turns afternoon into sunset or night, and sends the drones up. At any moment the child can pick one of three visitors, see Tip's ideas for that visitor laid as a ribbon across the festival as it stands, put one stand on the Big Board for everyone to hear about, and walk the route beside the visitor to see their face at each stop. Nothing is counted, marked, timed or judged, and Florence gives no result.

It is cheap because the ground, the stands with their performers, the Main Stage, the Big Board, the lanterns, the drones, the three visitors with their jars and likings, Tip's rule for picking and the walk on the real ground all exist. It is one new level folder, `levels/7-festival-studio/` (`index.html`, `level.js`, `level.css`, `scene.js`, `words.js`, `play.mjs`), which imports from `../../ground/`, takes `pathCells`, `corners`, `standAt`, `benchNear` and `RIBBON` from `../2-for-you-festival/scene.js`, and changes none of those files. `games/ecotown/build.mjs` already copies every level folder whose name begins with a figure, so nothing there changes.

### 8.2 The place and the three views

- **The ground.** `buildGround(s, { hour: 17, emblem, banners: false })`, with Tip at its home post as on the home view, the crowd of the home view (`crowdPlan(110, { skip: ['tentSpur'] })`) drawn at the scale Go Viral! uses for its high view (`FIG3`, 1.35), and `makeAlive` over the ground so that everything still answers the pointer as a toy.
- **The build view** is Go Viral!'s high view, moved so that the ground is in the middle: `{ eye: [0, 58, 24], at: [0, 0, -4.5], fov: 39, minAspect: 2.4 }`. Test picture T1 must show the whole oval ground with the Main Stage and all nineteen stands, clear of the two columns of buttons at the left and right, with each stand's ring at least 40 pixels across at 1280 by 720. If a ring is smaller, the builder may lower `fov` to no less than 36; if the ground then no longer fits, the builder reports.
- **The stage view**, used while the "Main Stage" tools are open: `{ eye: [0, 9, 14], at: [0, 4.5, -22], fov: 40 }`, reached by a glide of 1.2 seconds. Test picture T2 must show the whole Main Stage with its roof and curtain, and the performer on it at least 90 pixels tall.
- **The walk view** is For You Festival's own: the camera of `camTick()` in `levels/2-for-you-festival/level.js`, copied into the studio's `scene.js`, which follows the visitor along the path and comes round in front of them at each stop. During the walk the small crowd is hidden and the stands keep their own people. Test picture T3.

### 8.3 The buttons round the picture

At the left edge of the picture, 16 pixels in and starting 96 pixels from the top (under the game page's round corner button), stand four yellow plates one above another, each 160 by 52 pixels with a small picture and its name: `C-tab-move`, `C-tab-stage`, `C-tab-dress` and `C-tab-visitors`. They choose which tools show; the one that is open is pressed in, with a dark edge and no shadow. At the right edge, 16 pixels in and starting 16 pixels from the top, stand the tools of the open tab, in a column 190 pixels wide. "Undo" and "Start again" from the shared frame stand side by side at the lower left corner of the picture, 16 pixels from its edges. The shared leave button stands at the right end of the band's tray. Nothing covers the ground. Test picture T1.

Every change below calls `f.changed()` and is kept at once.

**Move things** (`C-tab-move`). There are no tools. Each of the nineteen stands (every attraction but the Main Stage) has a flat yellow ring on the ground round it, 3.6 units across. A click on a stand lifts it 0.6 units and darkens its ring's edge; a click on a second stand makes the two change places in a hop of 0.5 seconds, each with its sign, flag, people and dressing; a click on the lifted stand again puts it down. A stand takes the place and the facing of the stand it changes with: its group's position and turn, and its `front`, are exchanged. The studio keeps `plotOf[id]`, the id of the attraction whose first place the stand now has. The visitor's ribbon, when one is laid, follows at once.

**Main Stage** (`C-tab-stage`). The camera glides to the stage view. Six yellow plates choose who plays: `C-act-brass`, `C-act-loop`, `C-act-controller`, `C-act-pizza`, `C-act-skip` and `C-act-paint`, each with the kind's picture sign (`kindSvg`). The curtain opens (`stage.open(1)`), the lights come up (`stage.lit(1)`), and the chosen act, made with `performer(stage.g, act)` at one and a half times its size on the middle of the stage, 1.3 units up, performs on a loop. Under the six plates is a row of three round colour buttons, 44 pixels across, each with a dark ring and a tick on the chosen one: wine `#8a2a4a`, deep blue `#2f5fb8` and teal `#14a3a0`; they change the material of `stage.curtain.l` and `stage.curtain.r`. Leaving the tab glides back to the build view.

**Decorate** (`C-tab-dress`). From the top: three plates for dressings, `C-deco-balloons`, `C-deco-lanterns` and `C-deco-streamers`; a row of four round buttons with the four emblems (`emblemSvg`), which call `ground.setEmblem()` and change Tip's emblem; a row of three small plates that carry only a small picture (a sun, a low sun, a moon) and the figures "15:00", "19:30" and "21:30", which call `ground.setHour()` and set the Lookout's digital clock, with the stage's beams on at 21:30 only; and one plate, `C-deco-drones`, which sends the twelve drones up into their ring over the stage or back to their rack (`ground.drones.fly(1)` or `(0)`).
- With a dressing selected, the nineteen rings glow. A click on a stand gives it that dressing; a click on a stand that has that dressing takes it off; a stand has one dressing at a time.
- The three dressings are built from the ground's own blocks, in the stand's own space, about these sizes in world units. Balloons: a thin post 3.0 high at the back right corner (1.5, 0, -1.2) with five balls of radius 0.34 in the five kinds' colours bunched at its top, bobbing. Lanterns: two posts 3.2 high at the front corners (±1.5, 0, 1.4) with a string between them that sags by 0.4 and carries five paper lanterns of radius 0.2, in the ground's own lantern material, so that they are paper by day and warm at dusk and night. Streamers: a pole 4.2 high at the middle of the back (0, 0, -1.3) with six ribbons 0.08 wide running down to a circle of radius 1.8 at a height of 2.4, alternately the emblem's colour and cream, swaying with the ground's wind. Each is added to `alive` as `'cloth'`.

**Visitors** (`C-tab-visitors`). From the top: three plates with the faces and the existing names of Ines, Tariq and Wren; under them, in plain pictures with no box, the chosen visitor's five jars with their marbles and the five kinds' signs (from `VISITORS[v].jars`); and one plate, `C-tool-board`.
- A click on a visitor's plate chooses them (a second click lets them go). The visitor, made with `named()`, stands at the gate at 2.2 times their size, and Tip's route for them is laid on the ground at once: a flat strip 0.8 units wide, 0.03 above the ground, in that visitor's colour and white pattern from `RIBBON`, along the path cells from the gate to each stop in turn, with the white figures 1 to 4 with a thin dark edge standing over the four stops.
- With `C-tool-board` selected, the nineteen rings glow. A click on a stand puts it on the Big Board: the board's top slat turns to that stand's kind (`ground.board.show(0, kind)`), and a Tip post (`tipPost()`) stands at the stand's front right corner with its arms pointing at it. A click on that stand again takes it off. One stand at a time can be on the board.
- One yellow button, `C-walk`, stands in the band's tray to the left of the leave button while a visitor is chosen. It has the travelling outline from the first time a visitor is chosen in a visit until it has been pressed once; before and after that, nothing in the studio has the travelling outline.

### 8.4 Tip's ideas, exactly

The studio writes these rules in its own `scene.js` and changes nothing in `ground/tip.js`.

- The kind of the Main Stage is the kind of the act on it: music for `brass` and `loop`, games for `controller`, food for `pizza`, sport for `skip`, making for `paint`. Every other stand keeps its kind wherever it stands.
- `order[k]` is the ids of the attractions of kind `k`, in the fixed order of `ATTRACTIONS`.
- The four stops are `picks(VISITORS[v].jars, { n: 4, order })`. If a stand is on the Big Board and is not among the four, it takes the place of the fourth.
- The place of a stop is the place of `plotOf[id]`: its cell for distances (`dist`, from the gate), its `front` for the path (`pathCells`), and `standAt(plotOf[id])` for where the visitor stands.
- The visitor walks the stops in order. If the next stop would take them past `VISITORS[v].limit`, counted as in `walk()`, they go to the nearest bench (`benchNear`) and sit, and the walk ends there.
- The face at a stop is the visitor's liking for that stop's kind: 3 a grin, 2 a smile, 1 a flat face, 0 a yawn (`FEEL` of the opening's `words.js`).

### 8.5 The walk

On `C-walk` the picture fades to the walk view, the tools and tabs are replaced by one yellow button, `C-walk-back`, which ends the walk at any moment, and Florence says `C-say-walk`. The visitor, at their own size, walks from the gate along the ribbon at For You Festival's pace. At each stop the stand performs (`acts[id].perform()`, or the act on the Main Stage), the camera comes round in front of the visitor, the visitor shows the face of section 8.4 for 2.2 seconds, and they walk on. The dressings, the emblem, the hour, the drones and the Tip post beside the stand on the board are all there, at the visitor's height. After the last stop, or at the bench, the visitor waves, and after 2 seconds the picture fades back to the view the child came from and Florence says `C-say-back`. Nothing is said about whether the route was good. The walk writes nothing and earns nothing.

### 8.6 Florence, the frame and the invitation

- The invitation is the shared `invite({ picture: REWARDS.creative.invite, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart })`, shown the first time in each visit over the build view. The challenge is the brief's own: help a visitor discover something unexpected. Nothing ever marks it as done.
- Florence's band says `C-say-open` when the studio opens, and one sentence when each tab is opened: `C-say-move`, `C-say-stage`, `C-say-dress` and `C-say-visitors`. She says nothing else except the two sentences of the walk.
- `creativeFrame({ key: 'festival.creative.v1', read, write, onLeave })` gives the saving, "Undo", "Start again" and the leave button. `onLeave` sends `{ festivalFrenzy: 'left', part: 'studio' }` to the game page. "Start again" comes back to the first world.
- The studio has no glass and never calls `found()`.

### 8.7 What is kept

The whole creative world is plain data under `festival.creative.v1`:

```js
{ v: 1, plotOf: { <each of the nineteen ids>: <an id> }, act: 'brass' | 'loop' | 'controller' | 'pizza' | 'skip' | 'paint', curtain: 0 to 2,
  dress: { <id>: 'balloons' | 'lanterns' | 'streamers' }, emblem: 'kite' | 'wave' | 'leaf' | 'drum', hour: 0 to 2, drones: true or false,
  board: <an id> or null }
```

`write(data)` puts the whole festival into that state at once, without a hop, and `read()` gives it back. The first world, and the world after "Start again", is the ground as the mission has it: every stand in its own place, `brass` on the stage, the wine curtain, no dressing, the emblem from the record (`kite` when there is none), the hour 0 with the ground's light set to 17:00 in place of 15:00 for this first world only, no drones and nothing on the board. The chosen tab, the chosen visitor and the walk are not kept. The studio never writes to the mission's record, the ledger or the rewards.

### 8.8 Opening it

"Continue Creating" on the three choices, the Passport's `?open=create`, and the `creative` step of the ending all open `../levels/7-festival-studio/index.html` in the game page's frame. It is level 7 in its folder's name only: it is not in `LEVELS`, it has no banner, and it never changes the list of finished steps. Opened from "Continue Creating" or the Passport, the leave button and the round corner button both come back to the three choices.

---

## 9. The game page

### 9.1 The night scene

The home view already shows the festival at 21:30 with the stage lit and the drones in their ring once level 6 is in the list. That view, with the banners' names hidden, no banner answering the pointer and no words in the band, is "the night scene". It stands behind the reveal, the three choices, the replay question and "My Discoveries". Test picture T5.

### 9.2 The home view

- **The small buttons at the top right** are, in this order: "My discoveries" (the ledger's own word, shown only while `hasDiscoveries({ id: 'fest', D })` is true), "Start a new game" (shown once anything has been played) and the music button. "My discoveries" calls `myDiscoveries({ id: 'fest', rewards: REWARDS, D, names: NAMES, onDone })`. "Start a new game" calls `askReplay({ id: 'fest', D, keys: KEYS, onReplay })`. The game page no longer gives `map` to `discoveries()` and no longer calls `disc.reset()` or `disc.refresh()`.
- The banners, their states, the glide after a level and Florence's sentences stay as they are. A finished level can be played again from its banner, as now, and earns nothing twice.
- After a replay is confirmed, the game page opens the opening with `at=arrive-1` (section 4).

### 9.3 What it does when it opens

In this order, after `playerReady`:

1. If the list of finished steps holds level 6 and `m.everComplete()` is false and `m.isComplete()` is false (a child who finished the game before there were rewards), it calls `m.complete(DISCOVERIES)` and goes on with step 3, so that this child also gets the ending and the reveal (decision 12).
2. With `?open=create` and `m.everComplete()`, it opens the Festival Studio; when the child leaves it, the three choices show. With `?open=replay` and `m.everComplete()`, it shows the night scene and calls `askReplay()`.
3. Otherwise, if `endingWaits('fest')`, it shows the night scene and calls `closing()` as in section 7.3, which goes on from the stage that was reached.
4. Otherwise, if `m.everComplete()` and nothing of a new attempt has been played, it shows the night scene and `finishedChoices({ id: 'fest', D, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate, onReplay, onMap })`. "Nothing of a new attempt has been played" means that this attempt is complete, or that its list of finished steps is empty and `m.briefed()` is false. `onMap` shows the home view of section 9.2.
5. Otherwise it opens the opening or shows the home view as now, with `offerStartHere()` before a first opening.

`?step=`, `?map=` and `?finale=1` for checking stay, and so do `speed`, `fx`, `plain`, `fps`, `disc` and `stay`. The leader's link `?finale=1` opens `seg=show`.

### 9.4 The messages it hears

Beside the present `end` and `next` of levels 0 to 5: from the finale `complete` and `next` with the part `show`, `debriefed`, `asked`, `end`, and `next` with the part `farewell`; and `left` from the studio.

---

## 10. The reward pictures

New folder `festival-frenzy/game/rewards/` with `shoot.html`, which builds each scene from the shared ground and the finale's `scene.js` and sets `window.shotReady`. The pictures are taken with `explorer/art/shoot.mjs` at the sizes of the shared plan's section 1.6. One test picture of each is judged before the set is kept (T8).

- **The postcard, in four copies: "your emblem over your festival".** `postcard-kite.jpg`, `postcard-wave.jpg`, `postcard-leaf.jpg` and `postcard-drum.jpg` are the same picture with the four emblems, so that every child's postcard carries the emblem the child chose. `postcard-s.jpg` is made from the kite copy and is what the Passport shows. The scene is the finale's place (`buildPlace` of `levels/6-finale/scene.js`) at 21:30 with the show finished (`show.go(); show.hang(); show.late(1)`): the emblem drawn in drone lights over the Main Stage, the stage open and lit with its beams, the lanterns warm, and the friends (Marlo, Pia, Tariq, Wren, Ines, Bo, Tip and Crumbs) in their places of the finale's first view, all turned to the camera and grinning, Pia and Tariq with their arms up. The camera stands at `[0, 1.35, -2]`, level with a child's eyes, looks north and up by 22 degrees, with a field of view of 60, so that at 1120 by 720 the friends' heads and shoulders run along the bottom of the picture, the stage fills the middle and the whole emblem stands in the upper third. If the emblem is cut off, the camera moves back by up to 3 units; if a face is cut off, the tilt comes down by up to 4 degrees; if neither is enough, the builder reports.
- **`cover-s.jpg`: the festival in the afternoon.** The ground's own home camera (`CAMERAS.home`) at 14:30 with no banners, the crowd of the home view and Tip at its home post.
- **`fact.jpg`: the musical fingerprint.** Luna Loop (`named(…, 'luna')`) stands at the left third on a plain cream floor against a plain deep violet wall, at her microphone, seen from the front and a little above. From the microphone a sound wave runs to the right as a row of fourteen upright bars, 0.18 wide and 0.28 apart, whose heights rise and fall between 0.3 and 1.6, in violet, teal and coral by turns. Over the last five bars the row bends into the left side of a fingerprint that fills the right third: seven arcs, one inside another, each a thin curved bar in the same three colours, the widest 2.6 across, with the arcs open at the bottom as a fingerprint's ridges are. The bars that bend take the first places of the outer arcs, so that the wave is seen to become the print. There are no words in the picture.
- **`badge.png`: Tip with its jars.** `tipBot()` with the jars `{ music: 3, games: 5, food: 2, sport: 4, making: 1 }` and the kite emblem, seen from the front and a little to its left, its eyes on the camera, alone on plain pale paper `#fffdf6`, filling the middle circle and leaving the square's corners empty.
- **`invite.jpg`: a festival being arranged.** The Festival Studio's build view, with no buttons, on a sample world at 19:30: the lanterns warm, the drones in their ring, the painter on the Main Stage behind a teal curtain, six stands dressed (two of each dressing), the Pottery Wheel on the Big Board with its Tip post, Wren at the gate and her ribbon running to four stops, and one stand lifted in mid-hop. It is taken last, when the studio exists.

---

## 11. The checks, the play scripts and the test pictures

Every picture is taken at 1280 by 720 and at 1366 by 768, one test picture first and then the full set on one contact sheet. New scripts use ports 9570 to 9579, after the builder has checked that no other folder's notes name the port; the game's own `play.mjs` keeps port 8907. Every run writes to a new pictures folder.

**Test pictures that prove an arrangement before the rest is built.**

| | What it must show |
|---|---|
| T1 | The studio's build view with "Decorate" open: the whole ground, the four tab plates at the left, the full column of tools at the right, "Undo" and "Start again" at the lower left, the leave button in the band, nothing over the ground, and every ring at least 40 pixels across. |
| T2 | The stage view with the painter on the Main Stage and the six act plates and three colour buttons at the right. |
| T3 | The walk view at a stop: the visitor's face towards the camera, the stand behind them with a dressing, and `C-walk-back` in the band. |
| T4 | The briefing card over the gate after the landing, with no band and no round corner button. |
| T5 | The night scene with the three choices over it. |
| T6 | The studio's "Visitors" tab: Wren chosen, her jars, her ribbon with the figures 1 to 4 readable on the ground, a stand on the Big Board with its Tip post, and `C-walk` with the travelling outline. |
| T7 | The end of the show piece: the emblem whole over the stage, the friends, Florence's sentence and the one button. |
| T8 | One of each reward picture, with all four postcards side by side. |
| T9 | One speaker button on each sheet of section 6, with every word whole. |
| T10 | "My Discoveries" over the night scene with the stamp, and without it. |

**Each level's own `play.mjs`** still passes, and prints at its end the ids of the discoveries that its sample path earned. The opening's script presses the briefing card's button. The finale's script plays the three pieces in order and each alone, and no longer visits the card or the jobs; its `words-check.mjs` loses the removed words.

**`game/play.mjs`** plays the new order: the offer of Game 0 passed over, "Start", the map, the flight, the briefing card, levels 0 to 5, the show piece, the invitation, one change in each of the studio's four tabs, one walk, the leave button, the debrief, three answered questions, the reveal with the turned postcard, the farewell, and the arrival on the world map; then it opens the game again and meets the three choices. Its flags `--careless`, `--back` and `--questions` stay; `--closings` now ends at "My Discoveries" and the replay question.

**New script `game/part2-check.mjs`** proves, each as a named check:

1. The ledger adds up to 100, has no clue and no card, and the two paths of section 3 end at 75 or more and below 75; it prints both sums and the ids.
2. With 74 found there is no stamp and no word about one; with 75 there is. (It sets the ledger on the device for this.)
3. The postcard at the reveal carries the emblem in the record, for each of the four emblems and for none.
4. Leaving during the studio by closing the page and opening the game again goes to the debrief, and "Continue Creating" then opens the studio with the saved world.
5. Leaving during the questions comes back at the first question; leaving during the reveal comes back at the reveal.
6. A replay shows the briefing card and no flight, and a replay to the end with fewer discoveries keeps the badge, the postcard, the stamp and the creative world, and asks nothing about replacing a world.
7. `?open=create` and `?open=replay` do what section 9.3 says, and a record that holds level 6 with no rewards gets the ending.
8. A level played again from its banner earns nothing twice.
9. The studio: two stands change places and the ribbon follows; every tool sets and takes back; "Undo" goes back one change at a time to the start of the visit; "Start again" asks once and clears only the creative world; a reload brings the whole world back; `found()` awards nothing while it is open; the walk can be left at any moment; a route that passes the visitor's limit ends at a bench; and a stand on the Big Board that is not among Tip's four takes the fourth place.
10. No page shows an id beginning `R-`, `C-`, `E-` or `W-`, the word "points", a figure for discoveries, a padlock, a face-down card, the three jobs, the word "swipe", or a sentence saying that Florence learns from visitors, recommends or can be wrong.
11. No page error and no missing file at either size.

`explorer/done-agree.mjs` must still pass, because the meaning of "finished" for Festival Frenzy has not changed.

**What cannot be checked here.** Sound, the voice, smooth movement and glow need a person on a classroom laptop. Whether the studio holds a child for nine minutes can only be seen with children.

---

## 12. The order and the size of the building work

The work is in two stages. Stage 1 is complete in itself and can be released before stage 2 exists.

### Stage 1: rewards and ending

It gives the briefing, the new order of the ending without the creative play, the postcard with its stamp and fact in place of the removed fact card, the badge with its career sentence, "My Discoveries", the replay that keeps what was earned, and the speaker buttons. In stage 1 the game page leaves the `creative` step out of `closing()`, which passes over it, and does not show the three choices: a finished game opens on its home view as now. Four builders work at the same time, because no two change the same file; the messages between the pages are fixed by this plan.

| Builder | Files, and nobody else touches them | Work | Size |
|---|---|---|---|
| A. The ledger, the opening and the speaker buttons | `ground/discoveries.js`, `levels/0-opening/`, `levels/2-for-you-festival/`, `levels/3-the-bubble/`, `levels/4-go-viral/`, `levels/5-fake-out/` | Section 3's three changes; the briefing card in the opening and its play script; the speaker buttons of section 6; each level's play script prints its discoveries. T4, T9. | Small |
| B. The finale | `levels/6-finale/` | The three pieces and their messages; the card and the jobs taken out; its play script and word check. T7. | Medium |
| D. The pictures and the data | `game/rewards/` (new), `game/rewards-data.js` (new) | The four postcards, the cover, the fact's picture and the badge, with their small copies. T8. | Medium |
| E. The game page | `game/game.js`, `game.css`, `index.html`, `play.mjs`, `part2-check.mjs` (new), `game/NOTES.md` | Sections 7.2, 7.3, 9.1, 9.2 and 9.3 without the studio; it writes against this plan from the first day with a stand-in finale that only sends the messages, and joins the real pieces as they arrive. T10. The whole plays and checks 1 to 3, 5 to 8, 10 and 11 come last. | Medium |

Stage 1 is finished when the whole play and the careless play pass at both sizes, `part2-check.mjs` passes the checks named for builder E, and a design agent who did not build it has looked at the contact sheets.

### Stage 2: the Festival Studio

| Builder | Files | Work | Size |
|---|---|---|---|
| C. The studio | `levels/7-festival-studio/` (new) | Everything in section 8, with its own `play.mjs`. It begins with T1, then "Move things" and "Decorate", then T2 and the Main Stage, then T6, T3 and the visitors with the walk. It can begin while stage 1 is being built, because it touches no file of stage 1. | Large |
| D, again | `game/rewards/invite.jpg`, `rewards-data.js` (the `creative` entry) | The invitation's picture, when the studio's build view exists. | Small |
| E, again | The game page's files | The `creative` step, the three choices, `?open=create`, T5, and checks 4 and 9. | Small |

After stage 2: one whole play at both sizes, the careless play, all of `part2-check.mjs`, and one contact sheet of each, looked at by a design agent who did not build them.

---

## Words needed

For the writer, to the house rules in `tools/text/prompt.md` and the owner's word rules. No sentence may say or suggest that Florence can be wrong, incomplete or unsure, or that Florence is the machine that learns from visitors and recommends; that machine is Tip. None may say "swipe", "points", "score", "locked" or "solution". Lengths are the most the place was designed for; if a clear sentence needs more, the place is made larger. The brief's badge title and career sentence are used word for word and are not listed. The fifteen `why` sentences of the ledger, the names of the three visitors and the word "My discoveries" are already written and are kept.

**The rewards** (ids of the shared plan's section 11). Stage 1, except the last two.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `R-briefing` | The briefing card | The brief's briefing with its first sentence kept word for word ("Have you ever wondered why a computer keeps suggesting things you might like?"), and its second and third sentences changed so that the festival's guide machine, Tip, learns from what visitors do, and the child discovers how Tip's suggestions shape what people see, choose and miss | 40 words |
| `R-title` | The postcard's title | A name for the postcard of Festival Frenzy, about the child's emblem over the festival at night | 6 words |
| `R-line` | Florence's band at the reveal | What the child did: taught Tip, found ways out of a bubble, and checked a clip before it was passed on. Not how well. | 25 words |
| `R-fact-title` | The back of the postcard | The brief's topic, "The Musical Fingerprint" | 4 words |
| `R-fact` | The back of the postcard | The brief's selected draft (line 1181), proofread: music recognition makes a digital signature from a song's sound and compares it with a collection of known songs to find a match, a little like knowing a person by a fingerprint | 40 to 60 words |
| `R-invite` | Florence's band on the invitation | That the festival is the child's own now, to move about, dress and light as they like, and that nothing here is tested | 25 words |
| `R-challenge` | Under the invitation's picture | The brief's optional challenge: help a visitor discover something unexpected. An idea to try, not a task. | 20 words |

**The ending.** Stage 1.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `E-show-done` | The button when the emblem is drawn | Go on | 3 words |
| `E-after-questions` | The button after the questions | Go on | 3 words |

**The Festival Studio.** Stage 2.

| Id | Place | What it must say | Most |
|---|---|---|---|
| `C-tab-move`, `C-tab-stage`, `C-tab-dress`, `C-tab-visitors` | The four tab plates | Move things; Main Stage; Decorate; Visitors | 3 words each |
| `C-act-brass`, `C-act-loop`, `C-act-controller`, `C-act-pizza`, `C-act-skip`, `C-act-paint` | The six act plates | The Brass Badgers; Luna Loop; the players with the giant controller; the cook who spins pizza dough; the skippers; the painter. Each as a short name a child can read on a plate. | 4 words each |
| `C-deco-balloons`, `C-deco-lanterns`, `C-deco-streamers`, `C-deco-drones` | Four plates | Balloons; Lanterns; Streamers; Drone lights | 2 words each |
| `C-tool-board` | The plate in "Visitors" | Put a stand on the Big Board | 6 words |
| `C-walk` | The button in the band | Walk the route | 3 words |
| `C-walk-back` | The button during the walk | Back to the festival | 4 words |
| `C-say-open` | Florence's band when the studio opens | That the child can change anything in the festival, and that the visitors and Tip will use it as it is | 25 words |
| `C-say-move` | "Move things" opened | Click a stand, then click another, and the two change places | 16 words |
| `C-say-stage` | "Main Stage" opened | Choose who plays on the Main Stage and the colour of its curtain | 16 words |
| `C-say-dress` | "Decorate" opened | Choose a decoration and click a stand to dress it; the emblem, the time of day and the drones can change too | 24 words |
| `C-say-visitors` | "Visitors" opened | Choose a visitor to see Tip's ideas for them on the festival as it is now; a stand on the Big Board is one that Tip tells everyone about | 30 words |
| `C-say-walk` | The walk begins | That these are Tip's ideas for this visitor, on the festival the child made. Nothing about whether they are good. | 18 words |
| `C-say-back` | The walk is over | That the child is back above the festival and can go on changing it | 14 words |

---

## Decisions taken on recommendation

Each can be overruled by the owner; the cost of changing it later is given where it is large.

1. **No new final challenge is built.** The second part of Fake Out! (Tip's three rules and the last hour, judged as useful, varied and trustworthy) is read as the brief's final challenge, and the drone light show ends it. A level of its own would be a truer reading of the brief's layout; it would be a new medium-sized level that repeats what Fake Out! already ends with.
2. **Go Viral! keeps its three discoveries about ranking and crowds.** The brief's three for that mini-game are about checking a claim and comparing posts, which the child does in Fake Out!. Two of the built events answer the brief's words fairly (looking at the evidence behind "popular", and choosing a plan from the counts); "compare reliable and unreliable posts" has no true match, because Go Viral! has no posts. Following the brief to the letter would mean adding posts to Go Viral!, a medium change to a level that has had three rounds of work.
3. **The first mini-game's third discovery is earned by acting, not by explaining.** No step in which the child explains the narrowing is added.
4. **No look-alike acts are added to Pick the Line-up** for the brief's escalation, and **no second bubble is added to The Bubble**.
5. **The names the child sees stay**: "Pick the Line-up", and Tip for the recommender.
6. **The approved briefing is changed in two sentences**, so that Tip and not Florence learns and recommends. The brief calls briefing copy locked; the owner's rule about Florence wins, because in this game the recommender narrows what people see and boosts a clip that is not true.
7. **The fact is the brief's "The Musical Fingerprint"**, and the built fact "Machines count how long you look" goes with the old card. The new fact is about recognising songs, not about recommending them, as the brief chose.
8. **The three jobs go**, replaced by the one career sentence beside the badge, as the shared plan decided for every game. "Festival organiser" and "Fact-checker" were closer to what the child did than the brief's one career.
9. **The three questions stay as redesigned** and are not replaced by the brief's three prompts, which they already cover.
10. **The postcard carries the child's own emblem**, from four ready-made pictures. The Passport's small postcard always shows the kite.
11. **The mission is complete at the end of the light show**, not at the end of Fake Out!, so the creative play follows a celebration and the finale's banner still means something on the home view.
12. **A child who finished the game before there were rewards** gets the ending from the creative play onwards the next time the game is opened, and so the postcard and the badge. The other choice is to give that child nothing until a replay.
13. **The studio does not start from the child's mission**, apart from the emblem, because the mission's festival is not laid out by the child. A replay therefore never asks about replacing the creative world.
14. **In the studio the stands change places with each other** and cannot be put on open grass, removed or added, because the paths, the crowd's loops and Tip's rules are only true for the twenty places. This is the largest limit on "design the festival".
15. **A stand on the Big Board joins every visitor's route**, in the fourth place. This rule is new, made for the studio from what Go Viral! teaches, and it is how the optional challenge can be met. Nothing marks the challenge as met.
16. **Three visitors, not four.** Bo is left out because the game gives him no walking limit.
17. **The studio moves stands by click and click only**, with no dragging, to keep the build small.
18. **The studio shows visitors' faces and nothing else**: no smiles counted, no distance, no kinds.
19. **During the ending, the round corner button over the studio goes on to the debrief**, as the leave button does.
20. **The badge's picture is Tip with its jars**, and its edge is the festival's violet.
21. **The music is unchanged**, and the studio plays the home view's piece.

## What was and was not checked for this plan

Read for it: the brief's record of game 7; the shared plan, whole; the audit of Festival Frenzy; `explorer/README.md`, `REWARDS.md` and `speak/READ-ALOUD.md`; City Streets' plan as the worked example; the game page's code; the ledger, the record, the layout, Tip's rules, the model and the head of the ground's code; the finale's steps and its last two functions; the opening's phases and words; the walk camera and the path helpers of For You Festival; the triggers of all fifteen discoveries; the heads of Fake Out! and Go Viral!; `games/ecotown/build.mjs` for which folders it copies; and the contact sheets of the whole game at 1366 by 768 and of the ground's eight postcards, with one full-size picture of For You Festival's walk.

Not done: no picture was rendered and no page was opened. The studio's three cameras, the two columns of buttons, the sizes of the rings and the dressings, the postcard's camera and the fact's picture are figures on paper, each with a test picture named above. The sums of the sample path and the careless path were not worked out, because the levels' sample paths were not read; the check script proves them. The code of `performer()` was read only at its head, so the builder of the studio may find that an act needs its stand's own props to perform on the Main Stage, and reports it. Exchanging two stands' places was judged from `buildAct()` alone; if a stand keeps a place elsewhere (in the crowd's rows, in `alive` or in a sound), the builder reports it. Whether the elements named for speaker buttons hold whole sentences at every step was judged from their names in the code and not from pictures; T9 proves it. Whether `discoveries()` can be called without `map` was not tried.
