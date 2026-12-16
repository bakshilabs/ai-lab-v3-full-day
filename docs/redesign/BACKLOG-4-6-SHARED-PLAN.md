# Games 4 to 6: the plan for the shared parts of the playtest backlog

This is the plan for the first table of `docs/feedback/2026-12-12-games-4-6-improvement-backlog.txt`, "General feedback for Games 4–6". It covers what Robot Farm, Wildlife Detective and Power City share. It is a plan only: no game code was changed in writing it. The plans for each game are written by three other design agents, and they cite the sections of this file.

**Section 1.1, the interface for discovery points, was written first so that the other agents could read it. It was changed once, on 12 December 2026, about half an hour after it was first written: the meter moved from the game page into Florence's band, so a level now also calls `glass()` once, the fact card is shown by `factCard()`, and the game page no longer passes `over`. The call `found()` did not change.**

The owner's rules bind every section: Florence is never wrong; there is no budget, coin, star or score; the games are played with a mouse on laptop screens of 1280 by 720 and 1366 by 768; a yellow fill is only for things that can be pressed; and every sentence a child reads is written by the Sonnet writer, so this plan says what each sentence must say and never gives the final words. Words in quotation marks below are working names for the writer to replace.

---

## 1. Discovery points

### 1.1 The interface a game calls (read this first; it is settled)

The shared module will be a new folder, `docs/redesign/concepts/discovery/`, with `discovery.js`, `discovery.css` and a `README.md`. It depends on nothing else, as `pressable/` and `debrief/` do. A game gives it one data file and calls three things.

**The ledger is one data file for each game, written by that game's design agent.** It stands in the game's shared place so that the game page and every level can import it:

- Robot Farm: `docs/redesign/concepts/robot-farm/farm/discoveries.js`
- Wildlife Detective: `docs/redesign/concepts/wildlife-detective/reserve/discoveries.js`
- Power City: `docs/redesign/concepts/power-city/city/discoveries.js`

```js
// discoveries.js (one for each game)
export const DISCOVERIES = {
  game: 'robot-farm',                       // 'robot-farm' | 'wildlife-detective' | 'power-city'
  key: 'robotfarm.discovery.v1',            // the place on the device; 'wildlife.discovery.v1', 'powercity.discovery.v1'
  events: [
    // exactly the events that can ever be awarded, in the order of the levels; their points must add up to 100
    { id: 'table.variety',                  // never changes once released; '<level word>.<what>'
      level: 1,                             // the number of the level in the game's LEVELS list
      points: 5,                            // 5 or 10 only (the document's pattern for a mini-game is 5, 5 and 10)
      kind: 'notice',                       // 'notice' (5) | 'test' (5) | 'improve' (10): decides the small picture on the note
      why: 'PLACEHOLDER. One sentence that says what the child noticed, tested or improved, in the past tense, beginning "You".',
      clue: 'PLACEHOLDER. One sentence for the discovery book while this is not yet found: where to look again, never the answer.' },
    // …
  ],
  card: {                                   // the fact card (section 1.6)
    title: 'PLACEHOLDER. Three to six words.',
    text: 'PLACEHOLDER. 40 to 60 words, a real fact about the game\'s subject. It does not repeat a quiz question.',
    pic: '<svg>…</svg>' },                  // a picture in the game's block style, 4 to 3
};
```

**A level does two things.** It shows the discovery glass once, when it starts, and it awards a discovery with one call. Both are safe to call at any time and any number of times. `found()` does something only the first time it is called for an id, and it never waits, never blocks and never fails the level.

```js
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../farm/discoveries.js';

glass(DISCOVERIES);                                      // once, after the level's page is built: the glass appears in Florence's band (section 1.2)
found(DISCOVERIES, 'table.variety', { at: element });    // at: the thing on the screen the discovery is about: an element, or [x, y] in page pixels of the level's own page
// found() gives back true the first time (the discovery is new) and false ever after
```

**The closing level shows the fact card** after the three questions and before its farewell:

```js
import { factCard } from '../../../discovery/discovery.js';
await factCard(DISCOVERIES, { finished: true, button: (label, onClick) => btn(label, 'sun', onClick) });
// resolves at once, showing nothing, when the card is not unlocked or has been shown before (section 1.6)
```

**The game page (the page that holds the map and the levels' frame) sets it up once.**

```js
import { discoveries } from '../../discovery/discovery.js';
import { DISCOVERIES } from '../farm/discoveries.js';

const disc = discoveries(DISCOVERIES, {
  map: mapButtonsElement,     // the element that holds the map screen's small buttons: the "My discoveries" button is added to it
  button: (label, kind, onClick) => btn(label, kind === 'sun' ? 'sun' : 'small', onClick),   // makes a button of the game's own look
  names: LEVELS.map((l) => l.name),              // the levels' names, for the headings in the discovery book
  finished: () => has(lastLevelIndex),           // true once the game's last level has been played
});
disc.refresh();        // called each time the map is shown: the glass in the map's band is drawn again from the device, and the fact card arrives if it has just been unlocked
disc.reset();          // called from the game's own "Start a new game", beside the clearing of its record
disc.book();           // opens the discovery book (the "My discoveries" button calls this itself)
disc.has(id);          // true or false
disc.share();          // a number from 0 to 1, for checking only; never shown as a figure
```

A game may pass its own three sounds to `glass()`, `factCard()` and `discoveries()` as `sound: { found, improve, card }`. Without them the module plays the level kit's sounds (section 1.3).

**The rules a ledger must keep** (the module checks the first three and writes a warning to the console when one is broken):

1. The points add up to exactly 100. Each mini-game level has three events in the document's pattern: 5 for noticing or inspecting, 5 for testing or comparing, 10 for revising, improving or justifying. The opening and the closing of a game have none.
2. Every `id` is used once and is never renamed after release, because the device remembers it.
3. Every event has a `why` and a `clue`.
4. An event is awarded for something the child did with evidence on the screen: looked closely at a thing that mattered, ran a test, compared two results, went back and made a weaker result better. It is never awarded for speed, for doing the same thing again, for clicking round the picture, or for merely choosing the answer Florence was looking for. It is never awarded for a quiz answer.
5. Every event must be reachable on a second play of its level from the map, so that a child can go back for it.
6. Nothing in a game may wait for, or depend on, a discovery. No door, level, ending, word of praise in the Mission Debrief or quiz question reads the total.

What the child sees and hears, and how it is built, is in sections 1.2 to 1.8 below.

### 1.2 What it is called and where it sits

The child never sees the word "points", a number, a fraction, a bar with a scale or a total. To the child these are **discoveries**, and they are kept in **Florence's discovery glass**: a small magnifying glass that stands in Florence's band, at her feet, in every level and on the game's map. Florence already carries a magnifying glass in her picture, so the glass reads as hers.

- **Place.** The glass is put inside the kit's band (the element with the class `band`), positioned from the band's bottom left: 98 pixels from the left and 14 pixels from the bottom, 44 pixels across. On the kit's small layout (the rule in `level-kit/kit.css` for windows under 900 pixels wide or 640 high) it is 36 pixels across and 70 pixels from the left. It stands between Florence and her words and covers neither. Because it is in the band, it never covers the picture, and it is in the same place on every screen of all three games.
- **Look.** It is one small drawing (inline SVG): a round lens of pale glass (`#eaf6f7`), a rim of pale grey (`#c9d4d8`, 4 pixels), and a short ink handle to the lower right. The rim fills with teal (`#16a3a3`, the colour the debrief already uses for evidence) clockwise from the top, by the share of the 100 that has been found. At three quarters of the way round, a very small paper card stands just outside the rim; it is pale until the rim reaches it and teal afterwards. When the rim is full, a small teal spark stands in the lens. It has no yellow, no outline box, no pill, no shadow and no number.
- **It is a toy, not a button.** It carries `data-toy`. Under the pointer it wobbles once with the soft note and plain dark words appear above it for as long as the pointer stays (working name "Your discoveries"). A click makes it hop. It opens nothing, so it has no yellow and no waiting effect.
- **It is not shown** in a game's opening while that opening fills the whole page, during a ride, or on a question screen. The level simply does not call `glass()` there, or calls `glass(DISCOVERIES, { show: false })` to hide it and `{ show: true }` to bring it back.
- **Why this cannot be read as a score or a budget.** It only ever grows; nothing takes from it; nothing is bought with it; no screen compares it with anything; Florence never praises or regrets its size; and the Mission Debrief and the three questions never mention it.

### 1.3 What an award looks and sounds like

When `found()` is called for a new id, this plays over about two seconds. It never stops the child from clicking, and nothing waits for it.

1. At the thing the discovery is about (`at`), a teal ring opens from 48 to 96 pixels across and fades over half a second. If `at` is left out, this step is skipped.
2. A teal dot, 12 pixels across, flies in a soft arc from that place to the glass in 0.6 seconds.
3. The glass pops (it grows to one and a quarter times its size and settles), and its rim grows by this discovery's share over half a second. A discovery worth 10 grows the rim twice as far as one worth 5, and that is the only way the difference is shown.
4. A **slip of paper** rises above the band at the left: 14 pixels from the left edge of the picture and 14 pixels above the band, at most 440 pixels wide. It holds a small teal picture for the kind of discovery (an eye for `notice`, two things side by side for `test`, an arrow that bends upward for `improve`) and the discovery's `why` sentence in 17-pixel dark words. It is paper: a pale ground, a thin pale edge, no yellow, no dark outline and no button shadow. It stays for six seconds, stays longer while the pointer is on it, and then sinks away. If a level has pressable things in its lower left corner, the level calls `glass(DISCOVERIES, { slip: 'right' })` and the slip rises at the right instead.
5. If a second discovery comes while a slip is showing, the first slip leaves after one and a half more seconds and the second follows it. Slips never pile up.

**The sounds** are short and soft, and different from the ding that the questions use. For `notice` and `test`: two rising notes, `beep(784, 0.12)` and then `beep(1047, 0.14)` 90 milliseconds later. For `improve`: the same two notes and then the kit's `chime()` 180 milliseconds after the second. For the fact card: the kit's `jingle()`. A game that passes its own `sound` uses those instead. With the system setting for reduced motion, the ring and the flying dot are left out and the rest plays.

**The reason is always shown.** The slip is the reason at the moment of the award, and the discovery book (section 1.5) keeps every reason for later, so a child who missed a slip can still read why.

### 1.4 What earns a discovery (for the three game plans to follow)

The rules are in section 1.1. In practice each mini-game level has three moments:

- **Noticing (5):** the child looks closely at a piece of evidence that matters for the level's decision, by an action that is already part of the level, such as opening an example, turning a card over or holding the pointer on a clue until its close view opens. Moving the pointer across the picture is not enough.
- **Testing (5):** the child runs the level's test and then looks at what it showed, or compares two results on the screen. The award comes when the result is on the screen, not when the button is pressed.
- **Improving (10):** after a first result, the child goes back by the level's own "Try another" route, changes something, and the second result is better on the evidence, or the child corrects a mistake that the level showed. A child who gets the best result first time earns this one too, at the moment the result shows, so that careful play is never worth less than a mistake followed by a repair.

A discovery is never taken away, and playing a level again from the map can earn the ones that are still missing.

### 1.5 The discovery book

On the game's map screen, the group of small buttons (section 3) gains one small yellow button with the working name "My discoveries". The module makes it with the game's own `button` and adds it to `map`. It is an ordinary still button and never the next press.

Pressing it lays a sheet of paper over the map, at most 900 pixels wide and 500 high, with the map dimmed behind it.

- The sheet has a plain title and two columns. Each mini-game level has its name as a plain heading and three lines beneath it, in the order of the ledger.
- A discovery that has been found shows a filled teal dot with the picture of its kind, and its `why` sentence in dark words.
- A discovery that has not been found shows an empty dashed ring and its `clue` sentence in soft ink. The clue says where to look again and never gives the answer. This is the backlog's "show which items need another look without giving away the answer".
- At the bottom right is the place of the fact card. Before it is unlocked it is a card lying face down, drawn with a dashed pale edge, and one sentence beside it says what will turn it over (section 1.6). After it is unlocked it is the card's small picture with a yellow edge; it is pressable and opens the card large.
- One yellow button closes the book. A click outside the sheet also closes it.

### 1.6 The fact card

The card is unlocked when both things are true: the rim has reached three quarters (75 of the 100), and the game's last level has been played. It never opens another game or anything else.

- **At the closing.** After the third question, or after "Skip the questions", the closing level calls `factCard()`. If the card is unlocked and has not been shown, the small card beside the glass turns teal, a card lifts from the glass to the middle of the picture in 0.6 seconds and turns face up, and the jingle plays. The card is 520 pixels wide: its picture on top (4 to 3), its title, and its text of 40 to 60 words in 18-pixel words. One yellow button (working name "Keep the card") is the next press; pressing it sends the card back to the glass and the farewell goes on. The device remembers that the card has been shown.
- **If the rim has not reached three quarters at the closing,** nothing is shown then. On the farewell Florence says one sentence, once, which the closing level asks the module for (`factCard()` gives back `'closed'` in that case, and `'shown'` or `'none'` otherwise). The sentence must say that a card is still face down in "My discoveries", and that playing parts again from the map and looking closely can turn it over. It must not say that the child missed, lost or failed anything.
- **Later, on the map.** When the child comes back to the map after playing a part again and the card has become unlocked, `disc.refresh()` shows the card in the same way over the map.
- **Afterwards** the card lives in the discovery book and can be opened there at any time.

### 1.7 What is kept on the device

- One entry in `localStorage` under the ledger's `key`: `{ "v": 1, "got": { "<id>": 1, … }, "card": 0 or 1, "told": 0 or 1 }`. `card` says that the fact card has been shown, and `told` that Florence's sentence about the closed card has been said.
- Every read and write is inside `try` and `catch`. If the device's memory is off, the module keeps the same thing in memory for the page's life and the game plays on.
- `disc.reset()` removes the entry. Each game calls it from its own "Start a new game", beside the clearing of its record, so that discoveries reset within the game, as the Game Design Documentation says. Nothing is sent anywhere, and no name is asked.
- The level page (in its frame) and the game page each load the module and read the same entry, so no messages pass between them. The game page reads it again whenever the map is shown.
- For checking only: `?disc=none`, `?disc=75` and `?disc=all` in a page's address make the module behave as if nothing, the first 75 points' worth or everything had been found, without writing to the device; and `window.discovery` gives `got()`, `share()` and `last` (the id and the time of the last award) for the play scripts.

### 1.8 What the builder of the shared module makes, and how it is checked

Files, all new, in `docs/redesign/concepts/discovery/`: `discovery.js`, `discovery.css`, `README.md` (the interface of section 1.1, word for word), `demo.html` (a page with the kit's band, a plain picture above it and buttons that call `found()` for a sample ledger of fifteen events), and `shots.mjs` (takes the pictures below). The main session adds the folder to the list of copied folders in `games/ecotown/build.mjs` when the games are released; the builder does not touch `games/`.

Words needed from the Sonnet writer for the shared module (each a placeholder until written): the words above the glass under the pointer; the "My discoveries" button; the title of the book; the sentence beside the face-down card in three forms (the game is not finished yet; the game is finished and more discoveries are needed; both are still needed); the "Keep the card" button; the button that closes the book; and Florence's one farewell sentence about the closed card. Each game's ledger needs fifteen `why` sentences, fifteen `clue` sentences and the fact card's title and text; those are listed in the game plans.

Pictures at 1280 by 720, and the first five again at 1366 by 768: (1) the band with an empty glass; (2) the moment of an award, with the ring, the dot in flight and the slip; (3) the glass at three quarters with the small card teal; (4) the full glass; (5) the slip at the right; (6) the book with seven found and eight not found and the card face down; (7) the book with the card unlocked; (8) the fact card large. It passes when: no picture shows a number, a yellow fill on anything that cannot be pressed, or an outline box round the glass; the glass touches neither Florence nor her words at both sizes; the slip covers no button; every word is at least 14 pixels; and a run that calls `found()` twice for one id shows one award.

---

## 2. World entry: the world map and the journey into each game

### 2.1 What is wrong today, from the code

**City Streets is never drawn on the world map.** The world of twelve games is built by `buildWorld()` in `docs/redesign/concepts/city-streets/journey/world.js`. That file was written for the bus ride into City Streets, where the City Streets district itself is placed on the map by the journey. So `owner()` leaves the town `roads` out of the plots (the list `big` is filtered with `t.id !== 'roads'`), the loop that builds one landmark for each town skips it (`if (t.id === 'roads' || t.id === 'eco') continue;`), and `LANDMARK` has no entry for it. The openings of Robot Farm (`robot-farm/levels/0-opening/journey/flight.js`, line 49), Wildlife Detective (`wildlife-detective/levels/0-the-quiet-river/worldmap.js`, line 25) and Power City (`power-city/levels/0-opening/level.js`, line 88) all call `buildWorld()` without a district, so City Streets is a sign that says "Finished" floating over open water beside a road. `robot-farm/game/pictures/play/001-opening-world-map.jpg` shows it.

**The list of finished towns is written by hand in each opening** (`done: ['eco', 'roads', 'sky']` in Robot Farm; `['eco', 'roads', 'sky', 'robot', 'wild']` in Power City). It happens to be right for a child who plays in order, but it is not read from anything.

**There is no music or air on the world map because of when it appears.** In each game page (`game.js`), music and ambience start only after the first press (`heard` becomes true in `first()`), because a browser allows no sound before a press. In a new game the world map is the very first screen, so it is always silent, and the press that would start the music is the same press that leaves the map. Robot Farm's opening also starts its own ambience only at the landing (`handOver()`), not on the map.

**The Power City tram seems to go back and forth because the camera flips, not the tram.** In `power-city/levels/0-opening/level.js`, `makePath()` gives every straight piece a heading from `Math.atan2`, which is always between minus 180 and 180 degrees, while each bend counts its heading onward from the piece before it. After a bend the next straight piece can therefore have a heading that is a whole turn away from the bend's last heading (for example minus 257 degrees and then 90 degrees, which are the same direction). The tram is turned with one heading at a time, so it looks right. But `rideCam()` places the camera from the average of two headings a few units apart (`(path.at(d - 4).h + path.at(d + 1.5).h) / 2`). Where those two are a whole turn apart, the average points the opposite way, and the camera, which should be behind the tram, swings round to the front for about five and a half units of track and then swings back. A sample of the path shows this at all five bends (at about 35 to 40, 50 to 56, 84 to 89, 132 to 138 and 162 to 167 units along a path of 234 units), with the camera's heading wrong by 160 to 180 degrees each time.

### 2.2 City Streets on the map (file: `city-streets/journey/world.js`)

`buildWorld(parent, o)` gains one option, `streets: true`. Without it nothing changes, so the journeys of City Streets and Sky Routes look exactly as they do now.

With `streets: true`:

1. **The plot.** In the loop over the squares, a square for which `square()` gives no town and whose kind is not `road`, `bridge`, `river` or `sea` is treated as City Streets' land when `ell(town('roads'), cx, cz) < 1`. Its colour is the town's own (`#d9cde0`, made pale like the other unfinished towns) or, when City Streets is finished, a soft green-grey `#bcd9a6` (add `lit: '#bcd9a6'` to the town's entry), because the finished City Streets is the brighter, greener district.
2. **The landmark.** Add `LANDMARK.roads(q, p)` and stop skipping `roads` in the landmark loop when `streets` is true. It is built round the middle of the plot from plain blocks in the file's own notation, and `p()` makes it pale when the town is not finished:
   - the clock tower: `B(q, 0, 0, 5, 5, 0, 20, p('#f3e3c6'))`, a teal clock band `B(q, 0, 0, 5.6, 5.6, 14, 3, p('#16a3a3'))`, and a stepped roof `steps(q, 0, 0, 6.4, 6.4, 20, 3, 1.6, [p('#c9573d'), p('#b9553a')], 0.7)`;
   - a main street running east to west through the tower's foot: `B(q, 0, 7, 44, 5, 0, 0.12, p('#5b5d68'))`, with a green strip along it `B(q, 0, 10.4, 44, 1.6, 0, 0.3, p('#58b24a'))`;
   - six shops in two rows, each `B(q, x, z, 7, 6, 0, 6 or 9, wall)` with a coloured awning block on the street side, at x of minus 16, minus 6, 8 and 18 on the north side and minus 12 and 14 on the south side, walls from `WALLS` and awnings `#e0503a`, `#3f78b5`, `#2e9b5a`;
   - one red bus on the street, `B(q, -8, 7, 6, 2.4, 0.3, 2.6, p('#e0503a'))` with a pale window band, and eight `ecoTree()` trees along the green strip.
   Nothing in it is yellow.
3. **The sign.** Each opening already gives City Streets a sign; with the plot under it the sign now stands over land. Each opening's table of sign places is checked in the picture and the City Streets sign is moved so that it stands over the clock tower.

Each of the three openings passes `streets: true`. This is one line in each of the three files named in 2.1.

### 2.3 Which towns are shown as finished (new file: `docs/redesign/concepts/world/state.js`)

One small shared file says what the world looks like, so that no opening keeps its own list.

```js
export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];     // the six games of chapter 1, in order
export function worldState(here) { … }   // here: the id of the game being opened, or null on the world map screen
// gives back { done: [ids], started: [ids], here, next }
```

- A town is **done** when the device's record says its game is finished, by exactly the tests that the start page uses (`GAME_DONE` in `games/ecotown/game/js/series.js`, and for Eco Town the list `eco-town-game-1` holding six levels). The builder copies those tests into `state.js` with a comment naming their source, because a file under `docs/redesign/concepts/` cannot import from `games/`.
- A town is also **done** when it comes before `here` in `ORDER`. This is the story's truth: Florence's first sentence in each opening already says that the game before is finished, and a child may be on a different laptop from last week, where the device remembers nothing. Section "Questions for the owner" asks the owner to confirm this.
- **started** uses the start page's `GAME_STARTED` tests in the same way.
- Each opening replaces its hand-written list with `worldState('robot').done` (or `'wild'`, `'power'`).

### 2.4 Music and air on the map: a title beat

A browser plays no sound before a press, so the map cannot have music while it is the first thing on the page. The plan gives every game a **title beat** before the map, which is what a game normally has.

1. A new game opens on the world, seen from the height of the map, under a layer of slow block clouds that hides most of it. Over it stand the game's name in large white words with a dark edge and, under it, one large yellow button (working name "Start"), which is the next press. Nothing else is on the screen: no band, no map button, no glass.
2. The press starts the music (the game's map piece, at the game's map volume) and the game's own outdoor ambience, and the clouds part. It takes the place of any title that the opening shows for three seconds now.
3. A child who comes back to a game that is part-way through lands on the game's own map as now and does not see the title beat again.

The game page already listens for the first press inside the level's frame (`hearPress()`), so the music starts on this press with no change to that code. The builder checks it with `window.game.music()` in the play script: after the press, `heard` is true and a piece is wanted.

### 2.5 The arrival on the world map (new file: `docs/redesign/concepts/world/arrive.js`)

One shared sequence, used by all three openings, turns the map from a still picture into an arrival. It works on the result of `buildWorld()` and the opening's own signs, and changes neither.

```js
import { arrive } from '../../../world/arrive.js';
const a = arrive({ THREE, scene, world, signs: (id) => signElement, state: worldState('robot'), note: (n) => beep(...), done: () => {/* the destination's sign becomes the next press */} });
a.tick(t, dt);     // every frame
a.finish();        // jump to the end state (called when the child presses the destination early)
```

What the child sees, after the title press:

1. **The clouds part** over 1.2 seconds: eight flat white block clouds (each two or three boxes, with a soft shadow on the map) slide outward and then go on drifting slowly across the map for as long as it shows.
2. **The finished towns appear in order.** Each finished town begins under its own low bank of cloud. One after another, 0.7 seconds each, the bank lifts and thins away, the town's sign pops in with its tick and the word for finished, and one note of a rising scale plays (523, 587, 659, 698 and 784 hertz for the first to the fifth town). This needs no change to how `buildWorld()` colours the towns: they are built finished and uncovered in turn.
3. **A ribbon of light runs along the road** from each finished town to the next as it appears, and then on to the town of this game. `arrive.js` finds each stretch by a shortest-path search over the map's road squares (`isRoad()` in `world.js`) between the road squares nearest the two towns' middles. The ribbon is a thin teal-white strip 0.5 units wide, laid just above the road, that stays lit. It shows the whole completed route, which is what the backlog asks for.
4. **The destination's sign pops last**, with the word for next, and becomes the next press. Florence's sentence appears in the band at the same moment.
5. For Power City, with five finished towns, the whole sequence is under six seconds. The destination can be pressed at any moment; pressing it early calls `finish()`, which shows the end state at once, and the journey begins.
6. **Fewer signs.** Only the six towns of this chapter have signs (Wildlife Detective already does this). Towns 7 to 12 stay as pale landmarks without names, because twelve labels at once is clutter.
7. **Light.** All three maps use one look: a sky from `#7fbff0` at the top to `#dff1f7` at the horizon, haze of the horizon's colour thin enough that the farthest town still shows its own colours, a warm sun (`#fff1d6`) from the south-east with hard-edged shadows, the sea's two blues, and the things that already move (Eco Town's turbines) joined by one moving thing in each finished town: the red bus along the City Streets street, two drones circling the Sky Routes tower, a tractor along a Robot Farm row and a heron crossing Wildlife Detective. Each is a few blocks moved by `a.tick()`.

### 2.6 One language for travel

Each game keeps its own vehicle and route (Robot Farm's air taxi, Wildlife Detective's ride and boat, Power City's tram). These rules make them feel like one family; each game plan applies them to its own ride.

- **T1. One press starts it.** The destination's sign or the vehicle on the map is the only pressable thing, with the turning outline.
- **T2. One dive.** The camera goes from the height of the map down to the vehicle in one eased move of about three seconds, with north kept at the top until the last second. There is no cut during the dive.
- **T3. One direction.** The vehicle moves forward along one path from start to stop. It never reverses, pauses, jumps or changes scale after the dive. It pulls away gently, runs at one speed and slows gently to its stop.
- **T4. The camera stays on one side.** The camera's angle round the vehicle changes by no more than 40 degrees in any second, and never passes through the vehicle or a building.
- **T5. Headings are continuous.** A path gives headings that never jump by a whole turn, and a heading is never averaged or eased towards another without first bringing the two within half a turn of each other. The shared helper `docs/redesign/concepts/world/path.js` (below) does this.
- **T6. One arrival.** The vehicle stops, the camera settles at a child's eye height in one move, the people step out, and Florence speaks. Nothing snaps into place.
- **T7. Sound follows the picture.** The vehicle's sound starts at the press, the music carries through from the map without a break, and the destination's ambience fades in over the last third of the ride.
- **T8. A ride is never longer than 25 seconds,** and a child who has seen it before gets a small yellow "Skip the ride" button, as Power City has now.
- **T9. Words wait.** A sentence shown during a ride is never one the child needs later. Anything essential is said after the arrival, where the instruction pattern of section 4 holds it.

`world/path.js` holds two small things. `near(h, ref)` gives the heading `h` moved by whole turns until it is within half a turn of `ref`. `checkPath(path, step)` walks a path in steps and reports any place where the heading changes by more than a given number of degrees in one step; the builder runs it under Node for each ride.

### 2.7 The repair of the Power City tram (file: `power-city/levels/0-opening/level.js`)

1. In `makePath()`, keep a running heading. Each straight piece's heading becomes `near(head(d0), last)` where `last` is the heading at the end of the piece before it; each bend starts from that same heading. After this change the headings along the whole path form one unbroken line.
2. `rideCam()` is then right as it stands, because the two headings it averages are never more than a bend apart.
3. The check: the Node sample of section 2.1 is run again (walk the path in steps of half a unit, compare the camera's heading with the tram's). It passes when the two never differ by more than 30 degrees anywhere, where today they differ by up to 179.
4. Pictures: the ride held at each of the five bends with the opening's own `?t=` (the times that put the tram at 37, 53, 86, 135 and 164 units along the path), at 1280 by 720. In every one the camera is behind or beside the tram and the tram points away from the camera.
5. The Power City plan carries out T1 to T9 for the rest of the ride. The builders of Robot Farm and Wildlife Detective run `checkPath()` on their own rides; Robot Farm's hens also turn by `rotation.y += (target - rotation.y) * k` (`0-opening/level.js`, line 189), which takes the long way round when the two angles are on opposite sides of a half turn, and should use `near()`.

### 2.8 How section 2 is checked in pictures

For each of the three games, at 1280 by 720: the title beat; the map two seconds after the press (clouds parting, the first town uncovered); the map at the end of the arrival; and the first second of the dive. They pass when: City Streets has land, a clock tower and a sign over it, in full colour; every earlier game has its tick; the ribbon runs unbroken from Eco Town to this game's town along roads; only six signs show; nothing but the destination and the "Start" button is yellow; and the play script reports that a piece of music is wanted after the first press.

---

## 3. Navigation: one round button, the same in all six games

### 3.1 The owner's decision

The backlog asks for the City Streets drop-down menu in every game. On 12 December 2026 the owner asked "Do players need a menu?" and said "Ok" to this: keep the one round map button of 8 December, make it identical in all six games, and make sure the map it opens leads to the world map and to every completed game. So there is no menu, and this section is no longer a question for the owner.

### 3.2 What each game has in its corner today, from the code

No game has a drop-down list today. All six call `cornerButton({ …, map: () => leave() })` from `docs/redesign/concepts/pressable/pressable.js`, which makes one round yellow button with a picture of a folded map, 48 pixels across, 14 pixels from the top left. The old list is still in `pressable.js` but nothing uses it. What differs is small, and what is missing is the same everywhere.

| Game | The round button in a level | The small buttons on the game's own map |
|---|---|---|
| Eco Town (`concepts/game/game.js`) | In `#play`, class `btn`, moved to 12 pixels by `game.css`. | Top left: "AI Lab start page" (only on the site), "Start a new town" (only once a level is done), music. |
| City Streets (`city-streets/game/game.js`) | In `#play`, class `btn`. | In `.cs-home-tools`: "AI Lab start page" (only on the site), "Start a new game" (only part-way through), music. |
| Sky Routes (`sky-routes/game/game.js`) | In `#hold`, class `btn`. | Top right, in a row: "Start a new game", "AI Lab start page", music. |
| Robot Farm (`robot-farm/game/game.js`) | In `#play`, class `btn sun`. | Top right, in a row: "Start a new game", "AI Lab start page", music. |
| Wildlife Detective (`wildlife-detective/game/game.js`) | In `#play`, class `btn`. | Top left, in a row (`#mapbar`): music, "Start a new game", "AI Lab start page". |
| Power City (`power-city/game/game.js`) | In `#play`, class `btn sun`. | Top right, one under another: music, "Start a new game", "AI Lab start page". |

In every game the round button goes back to that game's own map and no further. No game has a way to the world map: the world map exists only as the first picture of an opening, and cannot be returned to. The only way to another game is "AI Lab start page", whose cards open the six games. So the backlog's point stands under the map-button decision: the route back differs in place, order and words from game to game, and the world map and completed games cannot be reached from inside a game.

### 3.3 The plan: the round button always means "up one map"

There are three maps, one above another: a level sits on its game's map, a game sits on the world map, and the world map sits under the AI Lab start page. One round button, always at the top left, always goes up one step.

| Where the child is | The round button's picture | What one press does |
|---|---|---|
| In a level | A folded map (as now) | Goes back to the game's map. |
| On a game's map | A small globe | Goes to the world map. |
| On the world map | A small house | Goes to the AI Lab start page (shown only on the site). |

- The button is the same size (48 pixels), the same place (14 pixels from the top and the left) and the same yellow raised look in all six games and on the world map. It is still, with no turning outline, because it is never the most likely next press.
- Under the pointer, plain white words with a dark edge appear to its right saying where it goes (three working names: the game's own map name as now, "World map", "AI Lab start page"). They are words that only tell, so they have no box.
- **The other two controls of a game's map** are the same two in every game, in the same place and order: a row at the top right, "Start a new game" (Eco Town keeps its own words, "Start a new town") and then the music button, as small still yellow buttons. In games 4 to 6 the "My discoveries" button stands first in that row (section 1.5). "AI Lab start page" leaves the six game maps, because the house button on the world map now does that job. "Start a new game" is shown in every game only when there is something to start again.

### 3.4 The world map screen (new folder: `docs/redesign/concepts/world/`)

A new shared page, `world/index.html` with `world-map.js` and `world-map.css`, is the world map that a child can come back to. It uses the level kit's stage and band, `buildWorld()` with `streets: true`, `worldState(null)` and the look of section 2.5.

- **Arriving.** A game opens it with `../world/index.html?from=eco` (Eco Town) or `../../world/index.html?from=robot` (the others; the ids are those of `world.js`). The camera starts low over the town the child came from and rises to the whole world in one and a half seconds, so the child sees where they were. The music is Flowerbed Fields at 0.14 through `concepts/game/music.js`; it plays at once when the browser allows it after the press that brought the child here, and otherwise from the first press.
- **What it shows.** The six towns of the chapter each have a sign. A finished town is in full colour with its tick and the word for finished; a town part-way through shows the word for carrying on; the first town that is not finished shows the word for next and has the turning outline. The ribbon of light runs along the roads through the finished towns (section 2.5, drawn at once here, without the cloud sequence). Towns 7 to 12 are pale landmarks without signs.
- **What can be pressed.** All six signs are pressable yellow plates, because the start page also lets a child open any of the six games. One press makes the camera dive towards that town for 0.8 seconds and then opens that game's page (`../game/index.html` for Eco Town, `../<game>/game/index.html` for the others). The game opens on its own map, or on its opening if it has never been started, exactly as it does from the start page.
- **The band.** Florence says one or two sentences, which must say: this is the whole world; the bright towns are finished; click a town's sign to go there. If every one of the six is finished, a second form must say that all six towns are finished and any can be visited again.
- **The corner.** The round button with the house, shown only on the site, goes to the start page (three folders up from `concepts/world/`). The music button stands at the top right.
- The main session adds `concepts/world/` to the copied folders in `games/ecotown/build.mjs` at release.

### 3.5 What changes in the shared button and in each game

- `pressable.js`, `cornerButton()`: one new option, `icon: 'map' | 'world' | 'home'` (default `'map'`), and one, `says: 'words'`, for the words under the pointer. Two new small pictures beside `MAP_ICON`: a globe (a circle, one upright ellipse and two level lines) and a house (a square with a roof). `pressable.css` gains the rule for the words under the pointer. Nothing else in the file changes, and a call without the new options behaves as today.
- Each of the six `game.js` files: on its map screen it adds `cornerButton({ into: <the map's view>, icon: 'world', says: …, map: () => { location.href = … } })`, hides it while a level is open, removes its "AI Lab start page" button, and puts its remaining small buttons in the row at the top right in the order above. The round button in a level gets `says`. Robot Farm, Power City and Sky Routes already keep their signs clear of the top right; each game's own keep-clear code is given the two rectangles (the round button at the top left, the row at the top right) and the map is checked in pictures.
- Class names differ today (`btn` or `btn sun`); each game passes whichever of its own classes gives the yellow raised button, and the pictures are compared side by side.

Words needed: the three sets of words under the pointer, the signs' words for finished, carrying on and next (the openings' existing words are reused), and Florence's two forms of the world map sentence.

### 3.6 How it is checked

One contact sheet with eighteen pictures at 1280 by 720: for each of the six games, a level with the round map button, the game's map with the globe button and the row, and the world map reached from that game. It passes when the round button is at the same pixel position and size in all eighteen, the row at the top right holds the same controls in the same order, no sign or plate lies under either, and no "AI Lab start page" button is left on a game's map. A play script presses the globe in each game, then that game's sign on the world map, and confirms that the game's own map shows again with its record unchanged; and from Power City's world map presses each of the other five signs and confirms that each game opens.

### 3.7 What would have changed with a drop-down menu

For the record only, since the owner has decided against it: the round button would have opened a list (the old code in `cornerButton()` without `map`) holding the game's map, the world map, each completed game, "Start a new game" and the music, in every level and on every map. The world map screen of 3.4 would still have been needed as the place the list leads to.

---

## 4. Instructions the child moves through: one shared pattern

### 4.1 What is wrong today

Florence's words are put in the band with `ui({ say, tray })` or `says()`, and in many places the level then waits a fixed time and replaces them (`await wait(n)` followed by new words). A count of `await wait(` in the level files gives 33 in Robot Farm's levels, 68 in Wildlife Detective's and 13 in Power City's; not all of them replace words, but every one that does takes reading out of the child's hands. Power City's opening and rides also change Florence's words by the ride's clock (`enterJ()` in `0-opening/level.js`).

### 4.2 The rule

**No sentence that a child needs is ever replaced by a timer.** Words change only when the child presses something: "Next", "Back", or the action the words asked for. Pictures may move and loop while the words wait.

### 4.3 The shared module (new folder: `docs/redesign/concepts/instruct/`, files `instruct.js`, `instruct.css`, `README.md`)

```js
import { pages, hold, point } from '../../../instruct/instruct.js';

await pages([
  { say: ['One or two sentences.'], show: () => point(element), hide: () => point(null) },
  { say: ['…'], show: () => demo.play(), hide: () => demo.stop() },
  { say: ['…'], tryIt: { ready: () => childHasDoneIt(), showMe: () => demo.play() } },
], { say: says, tray: setTray, button: btn, last: 'Start', seen: 'robotfarm.table.told' });

await hold(['A sentence about what just happened.'], { say: says, tray: setTray, button: btn, next: 'Next' });
```

**`pages()`** shows a short run of instruction pages in Florence's band and resolves when the child presses the last page's button.

- Each page is one or two sentences, at most about 30 words, about one thing. A run has at most five pages. If a level needs more, the level is asking too much at once, and the game plan splits the instruction so that part of it comes just before the step it belongs to.
- The band's tray holds, from left to right: "Back" (a small still yellow button; not shown on the first page), a row of small plain dots that shows which page this is (ink for this page, pale for the others; no numbers, no box), and "Next" (the game's main yellow button, with the turning outline). On the last page "Next" carries the level's own starting words, given as `last`.
- `show()` runs each time its page appears, also after "Back", and `hide()` when it leaves, so both must be safe to run more than once. They are for pointing at the thing the sentence is about, moving the camera to it, or playing a short demonstration that loops until the page is left.
- **`point(thing)`** draws a teal dashed ring round an element or a place in page pixels, with a slow pulse. It is teal and dashed, not yellow, because the thing cannot be pressed during an instruction.
- **While pages are showing, the picture cannot be pressed.** The module sets `data-instruct="on"` on the page's body; `instruct.css` turns off the pointer for the picture (`#view`) and each game's `watchPressable` treats everything outside the band as off, so nothing in the picture has the yellow waiting look until the last page is left. The toys still wobble.
- **A page with `tryIt` is the short interactive orientation** the backlog asks for, used where the action is unfamiliar (holding, dragging, a control that moves something else). On that page the picture can be pressed again, but only the level's practice thing responds. "Next" is not shown until `ready()` is true; in its place stands "Show me", which plays `showMe()`, a demonstration of the action with a drawn pointer, after which "Next" appears whether or not the child has done it. So a child is never stuck on the page, and nothing moves on by itself.
- **Seen before.** When `seen` is given, the module remembers on the device that this run has been read to its end. On a later play of the same level, the first page also shows a small still button "Skip the instructions", which goes straight to the end of the run.

**`hold()`** is for a sentence in the middle of play that reports what happened or says what comes next. It shows the words and one button and resolves when the button is pressed. It replaces every place where words are shown, a fixed wait follows, and the words are then replaced.

### 4.4 What the per-game builders do with it

Each game plan lists its levels' instruction runs page by page. The mechanical rule for the builders is: in every level file, find each place where `says()`, `ui({ say })` or a speech bubble's words are followed by a timed wait and then by new words. If the first words tell the child what to do or what they are looking at, the place becomes `pages()` or `hold()`. If the first words only accompany something the child is watching happen (a test running), they may stay, but they must still be on the screen when the watching ends, together with the result. The builder writes the list of places found and what each became into the game's `NOTES.md`.

Words needed for the shared module: "Next", "Back", "Show me" and "Skip the instructions".

### 4.5 How it is checked

A demonstration page in the folder shows a run of three pages with a `tryIt` page. Pictures at 1280 by 720: page 1 (no "Back"), page 2 with the teal ring, the `tryIt` page with "Show me", the same page after the action with "Next", and page 1 on a second visit with "Skip the instructions". For each game, the play script leaves every instruction page showing for 30 seconds without touching the mouse and confirms that the words in the band have not changed; this one test is what proves that nothing moves on by itself.

---

## 5. One question panel in all six games

### 5.1 Today's layout

`question()` in `docs/redesign/concepts/debrief/debrief.js` puts the evidence and the three answers in the picture (`.dq-ev` and `.dq-side`, placed by each game's own style sheet) and puts Florence's question in her band at the bottom with `E.say()`. The contact sheets (for example `robot-farm/levels/6-harvest-supper/pictures/quiz-rethink/sheet.jpg`) show the result: the answers sit at the top right of the picture and the question that they answer sits 300 pixels below them beside Florence, with a button between. After the answer, Florence's reply of three paragraphs makes the band grow to nearly half the screen and pushes the picture up.

### 5.2 The new layout: one sheet of paper that holds everything

All the words of a question are on one sheet of paper in the middle of the picture, in reading order: the question, then the evidence with the three answers beside it, then what Florence says about the answer.

- **The sheet** (`.dq-q`) is laid by the shared style sheet, not by each game: centred over the picture, at most 1040 pixels wide and never nearer than 24 pixels to the picture's sides, 16 pixels from the picture's top, a pale paper ground (`#fffaf0`), a thin pale edge and a soft shadow. It is paper that tells, so it has no yellow and no dark outline. A game's `cls` may still change the paper's dressing (pins, a clipboard, a book page) but not the order or the places inside it.
- **At the top:** "Question 1 of 3" as small plain words in soft ink, and under it **the question** (new element `.dq-ask`) in the display face at 24 pixels, dark, at most three lines. Before the first question only, the lead-in (that there are three questions and no score, and that a hint is there to be asked for) stands above the question as one line of 17-pixel words.
- **Under the question, side by side:** the evidence (`.dq-ev`) on the left, 400 pixels wide and at most 250 high, and on the right a column with the three answers (`.dq-answers`), each a yellow button at least 64 pixels high, as now. For picture answers the right column holds the three picture cards in one row, each at least 180 pixels wide.
- **Under the answers, in the same right-hand column:** the place for what Florence says (new element `.dq-fb`), empty until it is needed. It begins with Florence's small face, 28 pixels, so that the words are plainly hers.

**What moves, and when:**

1. **"Give me a hint"** puts the hint in `.dq-fb` under the answers, with the light-bulb before it, and the evidence gets its crisp teal edge for two seconds. The question stays where it is, so "Show the question again" is no longer needed: the button simply shows and hides the hint.
2. **Another answer:** the soft note plays, that answer turns to pale paper with its dashed edge in place, the evidence gets its teal edge for two seconds, and Florence's hint for that answer appears in `.dq-fb`. Nothing else moves. The other answers stay yellow and pressable, which is why the "Try again" button is removed: the question never left.
3. **The answer Florence was looking for** (or the one she shows after two other answers): the ding plays; the two other answers fold away over a quarter of a second; the chosen answer, with its teal edge, slides up to stand directly under the question; Florence's reply appears under it in the space the others left; and the evidence plays its movement and the game's reward. The reply is the same `yes` paragraphs as now.
4. **"Next question"** (or "Go on" after the third) takes the sheet away and brings the next one.

**What Florence's band does:** it keeps its normal height from the first question to the last and never grows. It holds Florence and the buttons only: "Give me a hint" and "Skip the questions" while the question is open; "Skip the questions" and a quiet "Go on" after another answer; "Next question" as the main yellow button after the answer. It has no words, and its empty speech area is hidden while a question is open (a rule in `debrief.css` for `.say:empty` while the body carries `data-dq="on"`). All the reading is on the sheet.

### 5.3 What is built

- `debrief/debrief.js`, `question()`: build `.dq-ask`, the lead line and `.dq-fb` inside the sheet; send the question, hints and replies there instead of to `E.say()`; call `E.say([])` once when a question opens; remove "Try again" and "Show the question again"; add the fold of the other answers; set and clear `data-dq` on the body. The function's arguments and what it resolves with do not change, so no game's data changes.
- `debrief/debrief.css`: the sheet's layout as above, with one rule for windows under 700 pixels high that sets the evidence to 200 pixels high and the question to 22 pixels. `README.md` is brought up to date.
- Each game's own style sheet loses the rules that place `.dq-q`, `.dq-ev`, `.dq-side` and `.dq-answers` and keeps only its dressing: `concepts/game/notice-board.css`, `city-streets/opening-and-recap/shelter-poster.css`, `sky-routes/levels/6-closing/mission-debrief.css`, `robot-farm/levels/6-harvest-supper/supper.css`, `wildlife-detective/levels/7-the-river-at-dawn/closing-debrief.css` and `power-city/levels/6-closing/debrief-pc.css`. Any rule in them that makes the band taller for a question is removed.
- **A limit for the writer:** a reply (`yes`) is at most 60 words in all, and a hint at most 30, so that the sheet fits at 1280 by 720. A reply that is longer today is sent to the Sonnet writer to shorten; the builder does not cut words.

The backlog's point about what the questions ask ("transferable learning, not recall") is the work of each game plan, to the standard already in `docs/redesign/QUIZ-RETHINK-BRIEF.md`. This section changes only where the question stands.

### 5.4 How it is checked

For each of the six games, one contact sheet in the game's quiz pictures folder: for each of the three questions, the four states (asked, hint, another answer, the answer Florence meant) at 1280 by 720, and question 1's four states again at 1366 by 768. It passes when, in every picture: the question is the first thing on the sheet and the answers are directly beside or below it on the same sheet; nothing on the sheet is cut off or scrolls; the band has the same height in all four states and holds no words; and no word is smaller than 14 pixels. Each game's whole play is run again afterwards, because the closing's play script presses these buttons.

---

## 6. Short rules the game plans can cite

### 6.1 Input: clicking, holding and dragging

- **I1. Click first.** Everything is done with a single click unless holding or dragging is the point of the activity. A level uses at most one of holding and dragging.
- **I2. Say the action in the words.** The instruction and the button name the action with its plain verb: "Click", "Hold the button down" or "Drag". No instruction says "press" for something that must be held.
- **I3. Dragging always has a clicking twin.** Anything that can be dragged can also be moved by clicking it and then clicking where it should go, as Battery Boss does now.
- **I4. Holding shows itself filling.** A thing that must be held shows a ring round the pointer that fills while the button is down. Letting go early empties it gently with the soft note and loses nothing. No hold is longer than one and a half seconds.
- **I5. Progress is visible.** While an action is under way the child can see how far it has got (the ring, a dashed line to the place a dragged thing will land, a count of places filled such as "3 of 5 placed"), and it disappears when the action ends.
- **I6. Every action is confirmed at once.** Within a fifth of a second of a successful action, the thing itself changes (it snaps into place, lights or turns), a sound plays, and the thing it controls moves. A click that does nothing useful gets the soft note and one plain sentence saying what to click instead.
- **I7. A control and what it controls are joined.** When a control moves something elsewhere on the screen (a lever and a boat, a dial and a lamp), a drawn line or a matching colour and picture joins the two, the thing moves while the control is moved, not afterwards, and the instruction includes a `tryIt` page (section 4).
- **I8. Adjustable tools have "Start again".** Any step where the child sets several things before a test has one small still yellow button that puts them all back as they were, and the last single change can be undone by clicking the thing again.
- **I9. Nothing is final without the child saying so.** A choice that ends a step is made with its own yellow button after the child has seen the result, never by the click that selected it.

### 6.2 Information: counters, clocks, colours and terms

- **D1. Everything shown has a job.** If a number, clock, meter or coloured light changes no decision that the child makes on that screen, it is removed. This includes clocks that are only scenery.
- **D2. Every number says what it counts.** A number stands with its plain name and what it is out of ("4 of 6 beds are well"), in a full phrase. No bare numbers, and no number without a name.
- **D3. A clock is shown only when time matters to the choice,** in figures, with words that say what the time means for the child ("the stadium opens at 19:00").
- **D4. Colour never works alone.** A colour that carries meaning is always paired with a shape, a picture or a word, and its meaning is said in words the first time it appears, at the moment it matters. Red is not used for the child's choices.
- **D5. One name for one thing.** A thing keeps the same name in Florence's words, on its label and in the questions. A word a child of ten may not know is replaced, or explained in the same sentence by what it does.
- **D6. Forecasts and uncertain values are words first.** A forecast or a machine's sureness is said as a phrase ("probably windy", "not sure") beside any figure, and the screen shows what happened next to what was forecast when the result comes.
- **D7. The consequence appears where the cause was.** When a value matters, the screen shows what it led to at the place and moment it mattered, not in a summary later.
- **D8. Labels obey the standing rules:** plain white words with a dark edge on the picture, no boxes or pills round things that cannot be pressed, and names that appear under the pointer or for the one thing Florence is talking about.

### 6.3 Feedback and recovery

- **F1. Three things are visible after every test:** what the machine or the town saw (the evidence), what the child chose, and what happened. They stand side by side before any tick, dash or cross.
- **F2. A weaker result always has a way back,** by the level's own "Try another" button, and the child's first try stays on the screen in small for comparison.
- **F3. Where accuracy matters, the level marks which items deserve another look** with a teal dashed ring (the same ring as `point()` in section 4), without saying what is wrong with them. The child may look again or go on.
- **F4. A machine's mistake is the machine's.** Florence reports what the test showed; she is never wrong and never blames the child.
- **F5. Going back is never a loss.** Playing a step again never removes a mark, a discovery or a finished level.

### 6.4 The visual regression pass

The backlog asks for one pass across the games instead of single repairs. Each game plan lists its own faults; the pass uses this one list of things to look for in every level's pictures, taken at three moments of every animated scene (its start, its middle and its end):

- **V1.** Faces: both eyes and the mouth are on the front of the head and are not hidden, doubled or flickering against the head's surface. Face parts sit at least 0.02 units proud of the head.
- **V2.** Nothing hovers: every person, animal, crop, crate and vehicle touches the ground, floor, water or thing it stands on, and its shadow meets it.
- **V3.** Water and boats: a boat sits in the water, the water does not show through its hull, and see-through things are drawn in a fixed order so that they do not swap as the camera moves.
- **V4.** Nothing passes through anything else: people through rails, bridges or each other; vehicles through buildings; plants through their beds.
- **V5.** Turning takes the short way round (`near()` in section 2.6), and nothing spins or snaps.
- **V6.** A change of scene is one eased move or one fade of about half a second, never a jump with a frame of the wrong scene.
- **V7.** Nothing that should be still is shimmering (two surfaces in the same place), and nothing is cut off by the band or the picture's edge.

The builder makes one contact sheet for each level with those three moments of each scene and marks each V rule as seen right, seen wrong or not shown. The main session cannot judge smooth movement from pictures, so the owner's own play remains the last check of V5 and V6.

---

## 7. The release check before the next playtest

Each of Robot Farm, Wildlife Detective and Power City is played on the built site, with the real mouse, at 1280 by 720, by its play script; routes A and H are also run at 1366 by 768. A game is released again only when every route passes with no page error. The same list is the standard for any later release of games 1 to 3.

- **A. The straight route.** A new game from the title beat: the world map's arrival, the journey, every level in order with the best choices, the Mission Debrief, the three questions answered as Florence meant, the fact card and the farewell. Pass: every instruction waited for "Next"; the map showed each level's mark; the glass grew at each discovery; the card was shown.
- **B. The careless route.** Clicks on empty places, double clicks, clicks during animations, every button pressed twice, dragging things off the picture and letting go, holding and letting go early, and "Back" pressed on every instruction page. Pass: nothing breaks, sticks or goes dark; every useless click gets its soft note and sentence; no discovery is awarded for clicking about.
- **C. The mistakes route.** In every level the weakest choice is made first, the result is read, the level's "Try another" is used once, and the better choice is made. Pass: the first result stays visible for comparison; the items that deserve another look are marked without the answer; the improving discovery is awarded once.
- **D. The alternate choices route.** Every choice that the straight route did not take (each other plan, colour, order of the open levels) is taken once. Pass: the map, the debrief and Florence's sentences show what was really chosen.
- **E. The going-back route.** A level is left half-way with the round map button and entered again; a finished level is played again from the map; the globe is pressed, another game is opened from the world map and this game is opened again from there. Pass: the record and the discoveries are unchanged by leaving; a second play awards nothing twice; the world map shows the true state.
- **F. The questions route.** Each question once with the hint, once with another answer first, once with two other answers, and once skipped. Pass: section 5.4 holds in every state, and "Skip the questions" goes to the farewell.
- **G. The closings.** The end with the glass under three quarters (no card, Florence's one sentence, the face-down card in the book), the end with the card, coming back to the map afterwards, "My discoveries", and "Start a new game" (the record and the discoveries are both cleared and the title beat shows again). Then the start page: the game's card says it is done.
- **H. Reading and sizes.** One picture of every screen at both sizes. Pass: no word under 14 pixels, nothing cut off, no yellow on anything that cannot be pressed, no box round anything that only tells, and no number without its name (D2).
- **I. Sound and movement.** The play script confirms that a piece of music is wanted on the world map after the first press and in every level that has one, and that every award and answer calls its sound. The owner's own play is the check of how the sound and the movement feel; pictures cannot show it.
- **J. Words.** Every new or changed sentence is listed for the Sonnet writer, comes back written, and is seen in a picture in the place it is used.

**Touch.** The backlog asks for every route on mouse and on touch. The owner said on 7 December 2026 that the games are mouse only, that no time goes on phones, and that what works on a laptop also works on an iPad. Until the owner says otherwise, every route above is run with the mouse only. Two things in this plan would behave differently under a finger and are noted so that they are not a surprise: the words that appear under the pointer (sections 1.2 and 3.3) never appear without a pointer, and holding (I4) can bring up a tablet's own menu. Neither stops play.

---

## Questions for the owner

1. **A title screen with a "Start" button at the beginning of each new game.** A browser will not play any sound before the first press, which is why the world map is silent today. I recommend yes: one press on a large "Start" button over the cloud-covered world starts the music and parts the clouds. It adds one press to a new game and none to a game that is carried on.
2. **Earlier games shown as finished on the world map even when this device has no record of them.** A child may be on a different laptop from last week. I recommend yes: in each game's opening, the games before it are shown finished, as Florence's first sentence already says, and any other game that this device knows is finished is shown finished as well.
3. **Every one of the six towns can be opened from the world map, finished or not.** The start page already allows this. I recommend yes; the alternative is that only finished and started towns, and the next one, can be opened.
4. **"AI Lab start page" moves from each game's map to the world map,** so that a game's map has one round globe button and two small buttons. I recommend yes; it is one step further to the start page and much less on each map.
5. **What the child is told the discoveries are called.** I recommend "discoveries" kept in "Florence's discovery glass", with the button "My discoveries", and that the word "points" and every number stay out of sight. The writer would write the final words.
6. **When a child finishes with fewer than three quarters of the discoveries,** may Florence say one kind sentence that a card is still face down and that playing parts again can turn it over? I recommend yes, said once, so that the card is not a secret; the alternative is to say nothing.
7. **Discoveries and fact cards in Eco Town, City Streets and Sky Routes.** The shared module would work there unchanged, but each needs its own ledger of events and its own card. I recommend finishing games 4 to 6 first and deciding after the next playtest.
8. **Touch.** I recommend keeping mouse only for building and checking, and that you try one game once on an iPad after this round, since no builder can do that.

## The order in which the builders should work

1. **First, at the same time, three shared builders,** because every game plan depends on them and they touch different files: (a) the discovery module with its demonstration page (section 1); (b) the instruction module with its demonstration page (section 4); (c) the question sheet in the shared debrief code, with the six games' quiz style sheets and their contact sheets (section 5). About half a day each. The Sonnet writer is given the shared words of sections 1.8, 3.5, 4.4 and 3.4 at the start, so that they are ready when the modules are.
2. **Next, one builder for the world** (sections 2.2 to 2.5, 2.6's `path.js`, and 3.4): City Streets on the map, `state.js`, `arrive.js` and the world map screen. About one day. It can start with step 1, since it shares no file with those three.
3. **Then one builder for the round button** in all six games (sections 3.3, 3.5 and 3.6), after the world map screen exists. About half a day. It edits each game's `game.js`, so it must finish before step 4 edits those files.
4. **Then the three game builders, one for each game, at the same time,** each carrying out its own `BACKLOG-PLAN.md`: the ledger and the calls to `glass()`, `found()` and `factCard()`; the title beat and the arrival in its opening and its own ride under T1 to T9 (Power City: section 2.7); its instruction runs; rules I, D and F in each level; and the visual pass of 6.4. This is the largest part, several days for each game.
5. **Last, the release check** of section 7 for each game on the built site, the main session's look at every contact sheet, and the release by the usual routine once the owner has answered the questions that the builders had to work round.

What I checked and what I did not: I read the code named in each section and ran the Power City path through a small Node sample to confirm the cause of the tram's motion. I looked at one picture of the Robot Farm world map, one Robot Farm quiz contact sheet and two Power City pictures. I did not render anything new, so every size and place given here is to be confirmed in the builders' pictures, and I did not check whether the rides of Robot Farm and Wildlife Detective have a fault of the same kind as the tram's.
