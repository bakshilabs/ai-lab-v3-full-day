# Build plan from the twenty engagement reports

The owner said on 31 December 2026: "in the cloud, follow the recommendations of The engagement reports". Asked about what the first draft of this plan held back, the owner then said: "yes, change the eco town levels too, and the music". So Eco Town's levels are planned here like any other game's, and the reports' proposals for music are planned too, with what is in the repository now.

This plan turns the twenty reports in this folder into work that Opus builders can carry out without making design decisions of their own. It was written by a design agent who read the reports and opened the code they name. It is a plan only. Nothing in it is built yet, and nothing in it is released without the owner's word.

The common finding of the reports is that the child chooses and then watches, where the child could do the thing by hand, and that a few shared pieces would lift every game. The plan has five parts: the shared pieces, the work in each game (with the music of every game in one section at its end), the order of work, what is held for the owner, and the sentences the writer must supply.

## 0. Rules for every builder

### 0.1 The rules every item keeps

1. Florence is never wrong, incomplete or unsure. A mistake belongs to another machine.
2. The games are played with a mouse: click, move, hold and drag. No work is done for phones.
3. Yellow fill (`--ui-sun`, `#ffd257`) is only for things that can be pressed, and only the most likely next press has the turning outline. No effect in this plan is yellow. Light that only tells is warm white (`#fff3d6`) or the game's own colour.
4. Things that only tell have no outline, pill, box or shadow. A toy never looks like a button and never changes the pointer to a hand.
5. Pictures stay crisp. No blur, haze veil, bloom or white sheet is laid over what the child looks at. A brightening is done by raising light or colour, never by a filter over the picture.
6. Every larger effect respects the reduced motion setting. The exact behaviour of each shared piece under that setting is written with the piece, and a builder uses the piece instead of writing a new test.
7. Nothing can be failed by slowness and nothing punishes. There are no streaks, punishing timers, rankings, chance rewards or pressure.
8. A hand-played action can always be completed. A plain click does the same thing wherever this plan says so, and a child who does nothing is never stuck where the level used to play by itself.
9. A hand-played action never changes what the level teaches or its result model. The level's record for the same choices is the same before and after the change.
10. No new words. A builder writes no sentence, label or sign that a child reads. Where an item needs words, it names a request in part 5, and the builder leaves a clearly marked gap until the writer has supplied it.
11. Clocks are digital.
12. No game grows by more than about two minutes of play. Each game's section gives the time its items add.
13. No plan item depends on a recording that does not exist. The only recorded sounds are `level-kit/sounds/note.mp3`, `ding.mp3` and `jingle.mp3`, and the only music is the four pieces in `game/music/`. Every other sound, and every layer of music, is made in the browser with Web Audio, as `community-planners/yard/sounds.js` already makes its sounds. Recordings that would make a game better are listed separately in section 2.19 for the owner to choose a source.
14. After a great moment (a wave, a burst of size large, a reward), the yellow rings and the turning outline wait three seconds before they return, and then only the most likely next press shows clearly. This comes from the Rescue Crew report and holds in every game.

### 0.2 Where builders may write

A builder of a game writes only inside that game's folder under `docs/redesign/concepts/`. Eco Town's folders are `levels/land`, `levels/getting-around`, `levels/food`, `levels/power`, `levels/school`, `trial` (the Homes level) and `game` (the joined game), except `game/music.js`, which is shared. A builder of a game never edits `engage/`, `explorer/`, `pressable/`, `level-kit/`, `debrief/`, `discovery/`, `world/`, `mars-chapter/shell/` or `game/music.js`. If a shared piece lacks something, the builder stops that item, writes what is missing in the game's `game/QUESTIONS.md`, and goes on with the next item. Builders use plain node commands only, keep scratch files in a folder of their own, stop only processes they started, and stop and report if a command is refused. Nobody commits or releases.

Each level runs as its own page inside the game's frame. A level imports a shared piece by a relative path, for example `import { carry3d } from '../../../engage/carry.js';`. `games/ecotown/build.mjs` must copy `docs/redesign/concepts/engage/` to the built site; one builder of batch 0 adds that one line and nothing else to the build.

### 0.3 The standard proof

Every item in part 2 is proved in the same way, and its own "Proof" sentence says only what the pictures must show.

1. **Pictures.** The builder writes a small script beside the level's `play.mjs` (named `engage.mjs`) that drives the level to the moment with real mouse events (`page.mouse.move`, `down` and `up`, never a call into the level's own functions), and takes three pictures 0.15 seconds apart during the moment and one picture after it, at 1280 by 720, into `<level folder>/pictures/engage/`. The file names begin with the item's id, for example `RF-1-a.jpg`.
2. **Mouse check, three ways.** The same script does the action by hand (hold or drag), then again by a plain click where the item says a click still works, and then by doing nothing where the item says the level then plays by itself. Each way must reach the same next step. The script prints one line for each way.
3. **Same result.** The builder runs the script once on the unchanged level first and keeps the printed record. After the change, the same choices must give the same result and record.
4. **Reduced motion.** The script runs once more with `page.emulateMedia({ reducedMotion: 'reduce' })` and takes one picture during the moment. The moment must still complete.
5. **The level's own play.** The level's `play.mjs` passes as it did before. If the play script fails because it expected the old timing, the builder repairs the script and says so in the level's `NOTES.md`.
6. **One contact sheet** of the pictures of all items of the game, `game/pictures/engage/sheet.jpg`, for the design agent and the main session. The builder does not judge whether an item is good enough. An independent design agent does that from the sheet.

Movement, sound, music and glow cannot be judged in the cloud machine. Each game's `NOTES.md` gets a section "Engagement round" that lists, for each item, what was pictured and what a person must still judge by playing and listening.

## 1. Shared pieces

There are ten shared pieces. Eight are new files in a new folder, `docs/redesign/concepts/engage/`, and two are changes to existing shared files (`game/music.js`, and `explorer/reveal.js` with `explorer/explorer.css`). The folder also holds `base.js`, `pieces.js`, `README.md` and `demo.html`.

`engage/base.js` gives three things that every piece uses. `reduced()` is true when the device asks for less movement (the same test as `REDUCED` in `explorer/sheet.js`). `setSpeed(k)` lets a level's fast play run every piece k times faster, so that play scripts with `SPEED` stay quick; every time in this part is divided by that number. `clampColour(c)` gives back cream (`#fff3d6`) in place of any colour within a small distance of `#ffd257`, so that no effect can be yellow by accident.

`engage/demo.html` shows each piece alone on a plain block scene, with one control for each. It is the sample that an independent design agent judges before any game is touched (see part 3).

### E1. The sound set (`engage/sound.js`)

**What it does.** It gives every game sounds for materials and for the hand, so that wood, soil, water, metal and snow each sound like themselves. It gives the rising row of notes and the closing chord that several reports ask for, and quiet beds of sound for a place.

**Where it comes from.** The two makers `tone()` and `hiss()`, the first-press unlock and `bed()` are copied from `community-planners/yard/sounds.js`. That file stays as it is, and Community Planners goes on using its own.

**Interface.**
- `sfx(name, { pitch = 1, gain = 1 } = {})` plays one sound. An unknown name plays nothing. Each call changes the pitch by a random amount of up to four per cent, so that a repeated action does not sound mechanical.
- The names are: `thud`, `knock` (wood), `clack`, `clunk` (heavy metal), `clink`, `creak`, `ratchet`, `twang`, `pop`, `slap`, `squeak`, `rustle`, `crumble` (dry soil), `squelch` (wet soil), `splash`, `plink` (a drop into glass or water), `puff`, `whoosh`, `flump` (snow), `hushh` (a soft "shh" made of noise), `roll` (a drum roll of noise bursts; `sfx('roll', { sec })`), and `paper`.
- `note(step, { base = 523 } = {})` plays step number `step` of a five-note scale (C, D, E, G, A, and on upwards) with the recorded note, through `beep()` of `level-kit/sound.js`, which plays `note.mp3` at the right pitch.
- `scale({ steps })` gives `{ next(), finish(complete) }`. `next()` plays the next note upwards. `finish(true)` plays the closing chord; `finish(false)` plays nothing more, so an incomplete row simply stops and is never answered by a sour sound.
- `chord({ size = 'm' })` plays a warm chord of three notes over 1.2 seconds. With `size: 'l'` it is followed by the recorded tune `jingle.mp3`; with `size: 's'` it is the recorded `ding.mp3` alone.
- `hum({ from = 180, to = 420 })` gives `{ set(k), stop() }`, a held tone whose pitch follows k from 0 to 1. It is used under a hold, a pull and a turn.
- `bed(name)` gives `{ stop() }`, a quiet sound under a scene. The names are `birds`, `wind`, `water`, `harbour`, `crowd`, `machines`, `rain` and `snow`. A bed has a gain of 0.03 and falls to nothing in 0.5 seconds on `stop()`.
- `quiet(k, sec)` lowers every sound of this set, beds included, to the share k over `sec` seconds; `breath()` in E6 uses it.

**Look and timing.** There is nothing to see. No sound is louder than a gain of 0.12 before the master gain of 0.5, because thirty laptops play in one room. No sound lasts longer than 1.6 seconds except `hum`, `roll` and a bed.

**Recordings used.** `level-kit/sounds/note.mp3` (through `beep()`), `ding.mp3` (through `chime()`) and `jingle.mp3` (through `jingle()`). Everything else is made in the browser.

**Rules.** It is silent until the child's first press, as the kit is. It obeys the same "Music off" choice as the music for its beds only; the small sounds follow the game's own sound setting where the game has one. Reduced motion does not change it.

**Used by.** Every other piece, and every game in part 2.

### E2. Carrying with weight (`engage/carry.js`)

**What it does.** A thing the child drags lags a little behind the pointer, tilts against the direction of travel, casts a shadow that shrinks as it nears the ground, leans towards a place that would take it, and lands with a small drop and a squash. It also gives the landing alone, for things that are set down by the game.

**Interface.**
- `carry3d(THREE, object, { weight = 'normal', shadow = null, places = [], pullWithin = 0.6 } = {})` for a three.js object, and `carryDom(el, { weight, places, pullWithin = 40 })` for a picture on the page. Both give `{ to(p), drop(place), miss(home), speed(), tick(dt), stop() }`.
- `to(p)` is called with the true point under the pointer (a `THREE.Vector3`, or page pixels for the page kind). `tick(dt)` moves the picture towards it. The level goes on deciding where the thing lands from the true point, never from the trailing picture.
- `drop(place)` plays the landing at `place` and gives a promise. `miss(home)` glides the thing back to `home` in 0.25 seconds with one soft `puff`, and is never shown as a fault.
- `speed()` gives the pointer's speed over the last 0.12 seconds, for a level that sends a thing off at the speed of the hand.
- `land(THREE, object, { weight = 'normal', material = 'wood', burst = null, at = null } = {})` plays the landing alone: the last small fall, the squash, the sound for the material, and a burst from E4 if one is given.

**Look and timing in numbers.** The picture follows the pointer as a critically damped spring. With `weight: 'light'` it is 0.04 seconds behind, with `'normal'` 0.07 seconds, and with `'heavy'` 0.16 seconds. The tilt against travel is proportional to speed, up to 12 degrees (6 degrees for heavy), and returns upright in 0.25 seconds when the hand stops. The shadow, if the level gives one, is 100 per cent of its size at the ground and 70 per cent at full lift. Within `pullWithin` of any place in `places`, the thing leans 6 degrees towards the nearest place; every place pulls equally, whether it is the right one or not, so that the pull never gives an answer away. The landing falls the last 8 per cent of the lift in 0.09 seconds, squashes to 90 per cent of its height for 0.08 seconds and springs back in 0.18 seconds.

**Sounds.** `sfx` by `material`: `knock` for wood, `clunk` for metal, `thud` for stone and heavy things, `slap` for paper and card, `squelch` for wet things, `flump` for snow.

**Rules.** Under reduced motion there is no tilt and no squash; the lag and the sound stay. The piece never decides whether a drop is right. A dropped thing that the level refuses goes back by `miss()`.

**Used by.** Start Here, Eco Town, Community Planners, City Streets, Robot Farm, Power City, Festival Frenzy, Impossible Inventions, Smart Port, Space Station, Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor.

### E3. The hand: hold, pull, turn and rub (`engage/hand.js`)

**What it does.** It gives four ways of doing a thing by hand, each with resistance, sound and a release, and each with a plain click that does the same.

**Interface.** Each function takes `view` (the element that receives the mouse) and a `hit(e)` function that says whether the pointer is on the handle, and gives `{ auto(), stop(), k() }`. `auto()` plays the whole action by itself, and it is what a plain click and the do-nothing path call.

- `hold({ view, hit, sec = 1.2, click = true, idle = 0, onProgress, onFull, onRelease })`. While the button is held on the handle, k climbs from 0 to 1 in `sec` seconds. If the child lets go early, k stays where it is and waits; nothing is lost, and the next hold goes on from there. At 1, `onFull()` is called once. With `click: true`, a press shorter than 0.25 seconds calls `auto()`, which fills the rest in 0.6 seconds. With `idle` greater than 0, `auto()` is called after that many seconds without a press.
- `pull({ view, hit, from, to, enough = 0.5, notches = [], click = true, onProgress, onDone })`. The handle is dragged along the straight line from `from` to `to` (page pixels). The handle moves by the pointer's travel times (1 minus 0.5 k), so it grows heavier towards the end. Letting go at or beyond `enough` finishes the pull by itself in 0.15 seconds and calls `onDone()`. Letting go before that springs the handle back in 0.2 seconds, and the child may pull again as often as they like. With `notches`, the handle drops into the nearest notch on release and `onDone(notch)` is called. A plain click on the handle calls `auto()`, which plays the pull in 0.4 seconds.
- `turn({ view, hit, centre, stops = [], coast = 0, turns = 0, click = true, onAngle, onStop })`. The handle is dragged round `centre`. With `stops` (angles in degrees), it settles on the nearest stop within 0.3 seconds of release, and a click on a stop's own place goes to that stop. With `turns` greater than 0, it counts turning in one direction and calls `onStop()` when that much has been turned; each quarter turn counts however small the circle the child draws. With `coast`, it turns on by up to that many degrees after a strong push and settles within 0.5 seconds.
- `rub({ view, hit, cells = [8, 5], enough = 0.85, onCell, onDone })`. While the button is held and moved over the area, each cell the pointer crosses is marked and `onCell(i, j)` is called. When the share `enough` of the cells is marked, the rest are marked by themselves in 0.3 seconds and `onDone()` is called. The level keeps its own button or click as the plain way.

**The wordless hint.** While a handle is the most likely next press and has not been touched for 3 seconds, the piece calls the level's `onHint(k)` so that the handle rocks 6 per cent of its travel in the direction it is to be moved and comes back, over 0.6 seconds. The handle itself carries the turning outline, as the next press does. No arrow and no word is added.

**Look and timing in numbers.** A held handle trembles by 1.5 pixels once k passes 0.7. A pull ticks at each tenth of its travel. A turn ticks at each 30 degrees.

**Sounds.** `hum` rises under a hold and a pull. `ratchet` ticks a turn. `clunk` ends a pull, `twang` plays on a spring back, `squeak` plays on a rub.

**Rules.** Nothing is timed against the child and nothing is lost by letting go. The strength, length or speed of the child's action is never passed to the level's result model: the level reads only "done" or the chosen notch or stop. Under reduced motion there is no tremble and the hint does not rock; the turning outline alone marks the handle.

**Used by.** Start Here, Eco Town, Community Planners, City Streets, Robot Farm, Wildlife Detective, Power City, Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port, Rescue Crew, Rocket Base, Space Station, Mars Landing, Mars Signal Crisis and Mars Mayor.

### E4. The small burst set (`engage/burst.js`)

**What it does.** It throws out a few small solid blocks of a chosen material from a point, lets them fall or drift, and clears them by itself.

**Interface.**
- `makeBursts(THREE, scene, { max = 240 } = {})` gives `{ burst(kind, at, { size = 's', dir = null, colour = null }), ring(kind, at, { radius = 1, sec = 0.5 }), tick(dt), clear() }`. `at` is a point in the scene. `dir` aims the burst (for example up and away from a blade).
- `burstDom(el, kind, { size = 's', colour })` does the same with up to 24 small squares on the page, for scenes that are drawn on the page and not in three.js.
- The kinds are `dust`, `soil`, `snow`, `sparks`, `drops`, `puff` (steam and breath), `leaves`, `chalk`, `streamers` and `confetti`.

**Look and timing in numbers.** The blocks are plain boxes between 0.04 and 0.09 units across in the game's block style, drawn as one instanced mesh. They are solid; they fade by shrinking, never by a soft transparent cloud. Size small is 8 blocks that live 0.5 seconds, size medium is 16 blocks for 0.8 seconds, and size large is 40 blocks for 1.4 seconds. Dust and puff rise slowly and drift; soil, drops and snow fall with gravity; sparks fly fast and die in 0.3 seconds; leaves, streamers and confetti flutter down in up to 2.2 seconds. A ring is 12 blocks that run outwards along the ground to `radius` in `sec` seconds. Colours come from the kind unless one is given, and pass through `clampColour`. Streamers and confetti are only ever used at size large and only where part 2 names them, so that the largest celebration is kept for the largest moments.

**Sounds.** None by itself. The caller plays the sound of the event.

**Rules.** No more than `max` blocks are alive at once; older ones are removed first. Under reduced motion every size plays as size small with 4 blocks, and rings are left out. A burst is never placed where it would cover a face, a figure the child must read, or a pressable thing.

**Used by.** Every game in part 2.

### E5. The success wave, the travelling pulse and the row of notes (`engage/wave.js`)

**What it does.** A success is shown as a movement of light that starts where the child acted and passes through the things in the scene, each answering as it is reached, with notes that rise and a chord at the end. The same file gives a bead of light that runs along a line.

**Interface.**
- `wave({ from, things, sec = 1.6, notes = true, size = 'm', wash = null })` gives a promise. `things` is a list of `{ at, on(k) }`. Each thing's `on()` is called when the wave reaches it; the delay is its distance from `from` divided by the greatest distance, times `sec`. With `notes`, each thing plays the next note of `scale()` and the last is followed by `chord({ size })`. `wash` is an optional `{ scene, THREE, colour, radius }`: a flat disc of light on the ground that grows from `from` to `radius` and fades. It is a wash on the ground and never a line or a ring, so that it cannot be taken for the rings that mark pressable places.
- `wave({ ..., out: true })` runs the same movement for things going off (lights going out), with one low `thud` for each thing and no chord.
- `pulse({ THREE, scene, path, sec = 1, colour, onPass = [] })` runs one bead of light with a short tail along `path` (a list of points). `onPass` is a list of `{ at: share, fn }` called as the bead passes. The bead stretches by 30 per cent as it leaves and squashes by 20 per cent as it arrives; its tail is 0.25 units long.
- `pulseDom({ from, to, sec, colour })` does the same between two points on the page.

**Look and timing in numbers.** A wave lasts 1.6 seconds by default and never more than 2.5 seconds. The wash is `#fff3d6` at 35 per cent strength unless the game's colour is given. No more than 24 things take part in one wave; where there are more, the level groups them.

**Sounds.** `note()` for each thing, `chord()` at the end, from E1. Twelve things or fewer each have their own note; more than twelve share notes in groups.

**Rules.** Under reduced motion every thing answers together after 0.2 seconds, with one chord and no wash. After a wave of size large the caller obeys rule 14 of part 0.1.

**Used by.** Every game in part 2 except Mars Landing.

### E6. The held breath, with the small camera moves (`engage/breath.js`)

**What it does.** For a short moment before a result, sound, music and light sink, so that what follows feels larger. The same file gives the three small camera moves that the reports ask for at such moments: slowed time, a jolt and a lean.

**Interface.**
- `breath({ sec = 0.5, sound = true, music = true, dim = null })` gives a promise that is kept after `sec` seconds. With `sound`, it calls `quiet(0.2, 0.15)` of E1 and brings the sounds back afterwards. With `music`, it sends the music dip of E7 and the return. `dim` is an optional function `dim(k)` that the level gives; it is called with k from 0 to 1 and back, and the level lowers its own light by up to 12 per cent.
- `slow(setRate, { rate = 0.33, sec = 0.6 })` calls the level's own `setRate` so that the level's animation runs at `rate` for `sec` seconds of real time, and then returns to 1 over 0.15 seconds.
- `jolt(camera, { strength = 3, sec = 0.25 })` shakes the camera by up to `strength` pixels at a picture 1280 wide, fading to nothing over `sec`. Rocket Base's own `VIEW.shake` stays for what already uses it.
- `lean(camera, { to, look, sec = 0.5, hold = 1, back = 0.5 })` moves the camera towards `to`, holds, and returns to where it was.
- `after(sec, fn)` calls `fn` after `sec` seconds; levels use it to bring their rings back three seconds after a great moment.
- `music(what)` sends a message to the game's music (E7) from inside a level's frame; `what` is one of the messages listed with E7.

**Look and timing in numbers.** A breath is between 0.3 and 1 second. Slowed time is never slower than a quarter speed and never longer than 1 second. A jolt is never more than 4 pixels and 0.4 seconds, and never comes more than once in 2 seconds. A lean is never longer than 3 seconds in all.

**Rules.** Under reduced motion the breath keeps its dip of sound and music, and `slow()`, `jolt()` and `lean()` do nothing, so the level simply goes on. No breath, slowing or lean ever starts while the child is in the middle of an action, and none hides a button the child needs.

**Used by.** Every game in part 2.

### E7. Music that listens (a change to `game/music.js`, with `engage/pieces.js`)

**What it does.** The music of every game changes within a level and through the hour. It dips before a test and returns after, it can sound far off or bright, it gains simple layers made in the browser as the child makes progress, and it can fall silent on purpose. It uses the four existing pieces only (`flowerbed-fields`, `summer-park`, `summer-sunday`, `eight-bit-medium`).

**The exact change to `game/music.js`.** Everything that exists stays and behaves as now for a caller that uses none of the new functions.
- Between `out` and the loudspeaker, add two filters in a row: a low-pass filter (open at 20,000 hertz) and a high-shelf filter at 3,000 hertz (at 0 decibels).
- Add `dipK = 1` beside `low`, and `const level = () => (low ? 0.3 : 1) * dipK;`, used wherever `low ? 0.3 : 1` now stands, so that reading aloud and a dip multiply and neither undoes the other.
- `export function dip(k = 0.35, sec = 0.4)` and `export function rise(sec = 0.8)` lower and restore the loudness. `dip(0, sec)` is true silence. Every dip starts a guard of 10 seconds that calls `rise()`, so that music can never be left low by a level that closes early.
- `export function mood(name, sec = 1.2)` moves the two filters and the loudness to one of five settings: `full` (as now), `low` (loudness 55 per cent), `far` (low-pass at 700 hertz and loudness 70 per cent, as if heard through a window), `thin` (low-pass open, a high-pass effect made by lowering everything under 900 hertz, loudness 50 per cent) and `bright` (high shelf at plus 4 decibels, loudness 110 per cent of the piece's set volume, never above 0.25).
- `export function layer(name, on, sec = 1)` turns one layer on or off. The layers are made with Web Audio in step with the piece's measured tempo: `pulse` (a soft low thump on every second beat), `shaker` (short ticks of noise on every beat), `drone` (a held soft tone on the first and fifth notes of the piece's key) and `bells` (a slow pattern of three high notes on the first, fifth and eighth notes of the key, one note each bar). Each layer has a gain of 0.04 or less.
- `export function stage(n)` sets how full the music is, from 0 to 3. Stage 0 is the piece in the mood `far`. Stage 1 is the piece in the mood `low`. Stage 2 is the piece `full` with `shaker`. Stage 3 is the piece `bright` with `shaker` and `bells`. A mood or layer set afterwards by a level holds until the level closes, and then the stage returns.
- A listener for the event `engage:music`, beside the listener for `explorer:reading`, with `detail` one of `{ dip: k, sec }`, `{ rise: sec }`, `{ mood: name }`, `{ layer: name, on }` or `{ stage: n }`. `music()` in `engage/breath.js` sends that event to its own window and to every window it sits in, exactly as `explorer/speak.js` sends `explorer:reading`, because the music plays in the game's page and the level runs in a frame.

**`engage/pieces.js`.** The layers need each piece's tempo and key. A builder measures them once with a small node script that decodes each of the four files in the pre-installed browser (`OfflineAudioContext`), finds the tempo from the spacing of loud onsets and the key from the strongest pitch classes, and writes `{ bpm, root, sure }` for each piece. If the strongest pitch class is less than 1.3 times as strong as the second, `sure` is false for that piece, and `drone` and `bells` then stay silent for it; `pulse` and `shaker` need only the tempo. The first and fifth notes fit a major and a minor key alike, so the mode need not be known. Whether the layers sit well must still be judged by a person's ears.

**Look and timing in numbers.** A dip takes 0.4 seconds down and 0.8 seconds back. A change of mood or stage takes 1.2 seconds. A layer fades in or out in 1 second.

**Rules.** The child's or the teacher's choice of "Music off" still wins over everything here, layers included. Nothing changes for a game or a level that calls none of this.

**Used by.** Every game, as section 2.19 sets out.

### E8. The reward moment (a change to `explorer/reveal.js` and `explorer/explorer.css`)

**What it does.** The postcard, the badge and the stamp, which every game shows through `reveal()`, arrive as a small event instead of simply being there. Because the file is shared, every one of the twenty games gains it.

**The exact change.** In stage one of `reveal()`:
1. **The postcard develops.** The picture on the front of the postcard begins as plain paper and comes up over 1.2 seconds, by its opacity going from 0 to 1 over a paper-coloured ground. It is not blurred at any point, and it is fully sharp at the end. The card itself rises 6 pixels and settles in the last 0.2 seconds, with `paper()`.
2. **The badge settles like a coin.** 0.5 seconds after the postcard begins, the badge drops 40 pixels into its place in 0.25 seconds and then rocks: three tilts of 10, 6 and 3 degrees to alternate sides over 0.7 seconds, with the recorded `ding.mp3` (through `chime()` of `level-kit/sound.js`) at the first touch. One band of light then crosses the badge once in 0.6 seconds, as the existing `ms-gleam` crosses the stamp.
3. **The words wait.** The badge's title and its career sentence appear when the badge has settled, not before.
4. **The first press still works at once.** A press anywhere during these 2 seconds finishes all of them immediately, as `hurry` already does for the stamp.

In stage two:
5. **The stamp leaves ink.** When the stamp lands (the existing `ms-land` and `thud()`), the card jumps 6 pixels and comes back in 0.18 seconds, and eight specks of the stamp's own gold ink spread from under its edge by up to 10 pixels in 0.25 seconds and stay.
6. **The tune.** When the last stage of the reveal is reached, `jingle()` of `level-kit/sound.js` plays once. `reveal()` takes a new option `tune` (default true), so that a game whose own closing already plays the tune at that moment can pass `tune: false`.

**Recordings used.** `ding.mp3` and `jingle.mp3`.

**Rules.** The new movements are added to the existing line `@media (prefers-reduced-motion: reduce)` in `explorer.css` and to the `REDUCED()` branches in `reveal.js`: under reduced motion the postcard, badge and ink are simply there, with the sounds. `myDiscoveries()` (the finished state, opened again later) shows everything at once with no arrival. Nothing is yellow. The sizes worked out in `fit()` do not change.

**Proof.** `explorer/rewards-demo/` already has `play.mjs`, `shots.mjs` and `check.mjs`. The builder adds four pictures of the arrival 0.3 seconds apart, one of the stamp's ink, and one under reduced motion, and runs `explorer/rewards-demo/check.mjs` and `explorer/words-check.mjs`. After that, one whole play of Eco Town and of one Mars game on the built site must reach and pass the reveal.

**Used by.** All twenty games.

### E9. Toy responses for scenery (`engage/toy.js`)

**What it does.** A thing that is only alive answers the pointer according to what it is made of. It gives the shared answer that City Streets (`alive/moves.js`) and Community Planners (`yard/alive.js`) each wrote for themselves, so that the other games can have it. Those two games keep their own files.

**Interface.**
- `respond(THREE, object, material, { strong = false, bursts = null } = {})` plays one answer on `object` and gives a promise. A game's own `alive.js` calls it from the place where it now lifts a thing by a few centimetres.
- `second(object)` is true when the same thing is clicked again within 4 seconds; the game then calls `respond(..., { strong: true })`, which plays a larger answer.
- The materials and their answers are: `cloth` (sways 8 degrees and settles in 0.6 seconds, `rustle`), `metal` (rattles by 2 pixels for 0.3 seconds, `clink`), `glass` (`plink`), `plant` (parts away from the pointer by 10 degrees and springs back in 0.4 seconds, `rustle`), `person` (a hop of 6 per cent of their height and a turn of the head towards the pointer), `machine` (a shiver and one blink of its lamp, `clack`), `water` (one ring from E4 and a small burst of drops, `plink`), `snow` (a shake, a medium burst of snow, `flump`), and `weightless` (drifts 0.3 units away, turns over once and comes home in 2.5 seconds).

**Rules.** A toy has no outline, no ring, no yellow and no hand pointer, and it is never needed to finish a step. A person never looks hurt or frightened. Nothing that can be pressed is given a toy answer. Under reduced motion the answer is the sound and a movement of at most 2 pixels.

**Used by.** Start Here, Eco Town, Rescue Crew, Space Station, Mars Farm and Mars Base.

### E10. A light in the hand (`engage/lamp.js`)

**What it does.** A warm pool of light follows the pointer through a scene that is already dark or dim, and things glint as it crosses them.

**Interface.** `lamp({ THREE, scene, camera, view, ground, radius = 2.2, colour = '#ffe2b0', strength = 6, lag = 0.08 })` gives `{ on(k), glints(list), tick(dt), stop() }`. `ground(e)` is the level's own function that gives the point in the scene under the pointer. `glints` is a list of `{ at, fn }`; when the light first crosses a point, its `fn` is called and `plink` plays, at most once in each pass.

**Look and timing in numbers.** The light is a real three.js light 1.2 units above the point, 0.08 seconds behind the pointer. It adds light and never lays a dark sheet over the picture. The level may lower its own light only so far that everything outside the pool stays at 35 per cent of its usual brightness or more.

**Rules.** True clues and false ones glint in exactly the same way, so that the light never gives an answer. Every pressable sign and ring stays visible without the lamp. Under reduced motion the lamp still follows the pointer, without the lag.

**Used by.** Wildlife Detective, Smart Port and Eco Town.

## 2. The work in each game

Each item gives where it is, what happens now, the exact change, the shared piece, the words it needs and its proof. "Standard proof" means part 0.3. The numbers in brackets are the proposal numbers in that game's report, where the picture of the moment is also named. After the items come the proposals left for later, with the reason. Each game's music is in section 2.19.

Two reasons for leaving a proposal for later recur, and they are named by one word each. **Large** means that the report itself calls it a large piece of work, or that it would add more than its share of the two minutes. **Design** means that it needs a design decision with test pictures by a design agent before a builder could carry it out (a new camera path, a new scene, a person seen close in a new way, or a change to how a main action is aimed). A proposal that would break a rule is in part 4.

### 2.0 Start Here (Game 0)

All work is in `docs/redesign/concepts/start-here/level.js` and `park.js`. The items add about 35 seconds to a game of five minutes.

**SH-1. The unloading lands with weight (1).**
- Now: `hopTo()` in `level.js` moves the bench, the swing and the flower bed from the cart in arcs with a squash of 16 per cent and `P.thud()`.
- Change: at the end of each arc, a ring of dust of radius 0.8 runs from the thing's foot, and the cart rises by 3 per cent and settles as each load leaves it. No dip of the whole picture is added.
- Shared piece: E4.
- Words: none.
- Proof: standard; the pictures show the ring of dust at the bench's feet.

**SH-2. The child unloads the cart by hand (2).**
- Now: one press on "Build it" in `goal()` does everything.
- Change: the press on "Build it" brings the cart in as now. Each of the three things then waits on the cart with a ring, the first one being the next press. The child drags a thing to its outline (drawn already by `P.outline`), or clicks it, and it goes there by `hopTo()`. A thing let go away from its outline goes back to the cart. After 8 seconds without a press, the remaining things unload themselves, one each second.
- Shared piece: E2 (`carry3d`, normal weight, the three outlines as `places`), E4 through SH-1.
- Words: none; "Build it" stays as it is.
- Proof: standard, three ways (drag, click, do nothing).

**SH-3. The child turns the sun (12).**
- Now: in the prediction, `tw(5, … P.time …)` runs the clock from morning to afternoon by itself.
- Change: the sun becomes the next press. The child drags it along its arc; `P.time` follows the sun's place on the arc, the shadow and the digital clock follow `P.time` as they do now, and on release the sun stays where it is. A plain click on the sun, or 6 seconds without a press, runs the existing five seconds. When `P.time` reaches the afternoon value the step ends as now, whichever way it got there. The existing "Show me" keeps its meaning.
- Shared piece: E3 (`pull` along the straight line between the two ends of the arc, with `enough: 1`, so that the child may stop and go back as they like).
- Words: none.
- Proof: standard, three ways; one picture with the sun half-way and the shadow half-way.

**SH-4. The match is a small event (13).**
- Now: when the shadow reaches the patch, the patch fades, `jingle()` plays and Gran waves.
- Change: a breath of 0.5 seconds comes first. Then the edge of the pale patch brightens once to warm white and fades in 0.4 seconds, a medium burst of leaves falls from the tree, Gran leans back, and only then does `jingle()` play.
- Shared piece: E6, E4.
- Words: none.
- Proof: standard; the leaves do not cover Gran's face.

**SH-5. The splash is worth seeing (5).**
- Now: `P.drop()` throws a ring of small drops and two notes play.
- Change: two rings run over the water, of radius 0.6 and 1.1, 0.2 seconds apart; the ball bobs three times and settles low; the two ducks paddle 1 unit away and shake their tails; `sfx('splash')` replaces the two notes.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard.

**SH-6. The swing can be pushed (15).**
- Now: after the choice, the swing rides by itself through `ride()`.
- Change: a click on the swing adds one push: its arc grows by a third, up to twice its usual arc, `sfx('creak')` plays, and it settles back over 4 seconds. The swing has no ring and no hand pointer.
- Shared piece: E9 (its rules), E1.
- Words: none.
- Proof: standard; a picture at the top of a pushed arc.

**SH-7. The child turns over the three closing photographs (16).**
- Now: in `closing()`, three paper lines with photographs arrive by themselves with waits of 2.6 to 4.2 seconds.
- Change: the three photographs lie face down in a row. The first is the next press. A click turns it over in 0.4 seconds with `sfx('paper')` and shows its line as now; the next then becomes the next press. After 5 seconds without a press, the next photograph turns by itself, so the closing is never longer than it is now.
- Shared piece: E1.
- Words: none; the three lines are unchanged.
- Proof: standard, two ways (click, do nothing).

**SH-8. The other two places can still be tried (11).**
- Now: a child who chooses the shade first never sees the sun scene or the gate scene.
- Change: on the success screen, the two other places are shown as two small pictures without labels, each pressable, and "Next" stays the next press. A click plays that place's existing scene and returns to the success screen.
- Shared piece: none.
- Words: request W-SH-1.
- Proof: standard; "Next" alone has the turning outline.

**SH-9. Repair: reduced motion.** `level.js` has no test for reduced motion. Every item above goes through the shared pieces, which test it. The builder also wraps the existing camera glide to the clue and the existing squash in `hopTo()` in `reduced()` from `engage/base.js`: under the setting the glide is a cut and the squash is left out.

**Left for later.** The word that flies into its gap (9) is Design: it belongs in the kit's `sentenceRow()`, which every game with word buttons uses, and a change there must be tried in all of them. Florence turning to the pointer (3), the comedy of the wrong places (10) and the park's goodbye (17) are Design, because each is new animation of the people. The magnifying glass over the park (8) is in part 4.

### 2.1 Eco Town (game 1)

Eco Town is live and its six levels were built first, so its builder works with most care: every item is added beside what exists, a plain click always works as now, and each level's `play.mjs` and the joined game's `game/check.mjs` must pass unchanged. The levels are `levels/land`, `levels/getting-around`, `trial` (Homes), `levels/food`, `levels/power` and `levels/school`, joined in `game`. The items add about 60 seconds to the hour.

**ET-1. The reward moment (38).** Nothing is built in Eco Town's own files. E8 changes `explorer/reveal.js`, and `game/game.js` already calls `reveal()`. The proof is one whole play on the built site through the reveal.

**ET-2. A breath before every test (3).**
- Where: the start of the test in each of the six levels (the function that the test button calls).
- Now: the test begins with a camera move and a sentence.
- Change: the press on the test button is followed by `breath({ sec: 0.6 })` with the level's light lowered by 8 per cent, and then the test begins exactly as now.
- Shared piece: E6.
- Words: none.
- Proof: standard, in Land and in one other level.

**ET-3. Land: homes land, the storm hits the water, and the bank falls with weight (8, 5 and 7).**
- Where: `levels/land/level.js`, `put()`, the storm, and `fall()`.
- Now: a placed home pops up in 0.45 seconds; the river in the storm is a flat surface with white dashes; columns of earth drop one after another with a thud and a splash.
- Change: a placed home lands with `land()` (material `thud`) and a small burst of dust at its foot. During the height of the storm, a ring of drops of radius 0.3 shows on the river at a random place eight times a second. Half a second before the first column of the bank falls, `sfx('creak')` plays and the grass above it drops by 2 per cent; each column that lands throws a small burst of soil, and the first and the last fall each have a jolt of 3 pixels. No lightning is added (part 4). What floods and what stays dry is unchanged.
- Shared piece: E2, E4, E6.
- Words: none.
- Proof: standard; the level's result for each of the three plans is unchanged.

**ET-4. Getting around: paving goes down with a rhythm, and a joined home is answered (12 and 13).**
- Where: `levels/getting-around/place.js`, `s.pen.move()`, `act()` and `react()`.
- Now: squares are laid as the pointer passes, each with a note out of five pitches; a joined home opens its gate with two notes.
- Change: each stone drops 0.3 units, squashes to 90 per cent and sits flat in 0.12 seconds, with `sfx('clack')` under its note. While the child keeps drawing without lifting the button, the notes climb the scale by one step for each stone; lifting the button starts the scale again. When a home is joined, one pulse of 0.8 seconds runs along the new path from the shops to the gate, and a small chord plays before `react()` goes on as now.
- Shared piece: E1, E5.
- Words: none.
- Proof: standard; a long path drawn in one drag and the same path drawn in three give the same morning.

**ET-5. Homes: walls, floors and the roof land with weight (17 and 20).**
- Where: `trial/trial.js`, `rise()` and the lowering of the roof, with `trial/home.js`.
- Now: a wall grows upwards, a floor slides down three units with one low note, and the roof comes down on ropes in 1.3 seconds with one long low note.
- Change: a timber wall ends its rise with `sfx('knock')`, and a brick wall with `sfx('clack')`. A floor ends its slide with `land()` and a small burst of dust along its front edge. The roof stops 0.15 units above the walls for 0.3 seconds with `sfx('creak')`, then lands with `land()` (heavy), a ring of dust of radius 1.5, a jolt of 2 pixels, and the family raising their arms. The brick home goes on being built as brick, as the owner asked.
- Shared piece: E2, E4, E6, E1.
- Words: none.
- Proof: standard, for the timber home and the brick home.

**ET-6. Homes: insulation is swept into the wall (18).**
- Where: `trial/trial.js`, the filling of a wall with insulation.
- Now: one click fills one wall, and one person stops shivering.
- Change: a wall that can be filled also answers a rub: holding the button and moving along the wall fills it cell by cell, with `sfx('puff')` at each third. When enough is filled the rest fills by itself, and the level goes on exactly as after the click. A plain click fills the wall as now.
- Shared piece: E3 (`rub`, cells 6 by 2).
- Words: none.
- Proof: standard, two ways; the home's warmth in the test is the same in both.

**ET-7. Food: the water is poured and the picking has a sweep (23 and 25).**
- Where: `levels/food/level.js`, `tapOne()` and `fly()`.
- Now: one click on the barrel, the tank or the switch starts the water; one click sends one fruit in an arc to the crate.
- Change: in the community gardens, after the click on the barrel, the beds also answer a rub: holding the button and moving over a bed darkens its soil cell by cell with small bursts of drops, and each plant in a wet cell lifts by 5 per cent. After 4 seconds without a press the water finishes by itself as now. At picking, holding the button and moving over a bed picks every ripe fruit the pointer crosses, each with `sfx('pop')` and the existing `fly()`. A plain click picks one fruit as now. In the other two plans only the sounds change: `sfx('splash')` for water and `sfx('pop')` for picking.
- Shared piece: E3 (`rub`), E4, E1.
- Words: none.
- Proof: standard, two ways; the harvest and the two checks are unchanged.

**ET-8. Power and School: the battery and the bell rope (30 and 34).**
- Where: `levels/power/level.js`, the saving of spare power; `levels/school/bus.js`, the rope.
- Now: the battery's cells light one by one with rising notes; the rope is dragged down and the bell rings.
- Change: each bead that goes into the battery ends with `sfx('plink')` under its note. The bell rope is moved by `pull`, so that it grows heavier towards the end and springs back when it is let go early; the bell rings at the end of the pull exactly as now, and a plain click on the rope rings it too.
- Shared piece: E1, E3 (`pull`).
- Words: none.
- Proof: standard.

**ET-9. The map: each new place grows in four beats (35).**
- Where: `game/town.js`, `s.build()`.
- Now: the plot vanishes, dust rises, the place stretches up in 1.3 seconds and a chime plays.
- Change: the place rises in four steps of 0.3 seconds, to a quarter, a half, three quarters and the whole of its height, each with the next note of the scale and `sfx('knock')`, and the last with a ring of dust and the existing chime. The whole takes 1.3 seconds, as now.
- Shared piece: E1, E4.
- Words: none.
- Proof: standard, for the first place and the sixth.

**ET-10. The child lights the finished town at dusk (36).**
- Where: `game/town.js` and `game/game.js`, the finished town at dusk, with `s.flash()`.
- Now: the town is lit already, `chime()` plays and the camera comes down.
- Change: the town begins with its windows dark. Each of the six places lights when the pointer passes over it, with the next note of the scale and one pulse along the path to the next place. When all six are lit, or after 6 seconds without the pointer moving, the rest light in a wave and a large chord plays, and the dusk goes on as now.
- Shared piece: E5.
- Words: none.
- Proof: standard, two ways (light by hand, do nothing).

**ET-11. The scenery answers (40).**
- Where: each level's own list of toys, and the trees, bushes and water of the six levels.
- Now: a few chosen things are toys, and the rest of the picture is still.
- Change: in each level, trees and bushes answer as the `plant` material, water as `water`, and flags and washing as `cloth`. Nothing that can be pressed is given an answer.
- Shared piece: E9.
- Words: none.
- Proof: standard, in Land and in School.

**ET-12. Repair: reduced motion.** The new work goes through the shared pieces.

**Left for later.** The pale copy under the pointer before a thing is placed (2) is Design: it belongs in `hitBox()` of the kit, which other games use, and must be tried in all of them. The first plan held over the second (4), a home that is dragged to a new place (9), the postcard taken by hand (15), the materials made by the child (16), the warm air as a creature (19), the front wall dragged open (21), frost on the cold home (22), the harvester that is driven (26), the turbine's first push (31) and the notice board that points at the town (37) are Design: each changes how a step is played or adds a new drawn thing. The walking bus that gathers a tune (32) is planned as music in section 2.19. The lightning (6) is in part 4.

### 2.1b Community Planners

The items add about 40 seconds.

**CP-1. The held piece has weight and lands (3 and 4).**
- Where: `levels/1-place-housing-and-services/table.js`, `T.carry` and `T.letGo`.
- Now: `T.carry` sets the piece exactly at the point under the pointer, and `T.letGo` glides it to its plot in 0.16 seconds with a wooden sound.
- Change: `T.carry` passes the point to `carry3d` (normal weight) and the piece follows by `tick`. `T.handAt` and `T.handPx` go on giving the true point, so that `T.lift` marks the same plot as now. `T.letGo` ends with `land()` with a small burst of dust at the piece's edge, and the pieces on the four neighbouring plots hop by 2 per cent of their height.
- Shared piece: E2, E4.
- Words: none.
- Proof: standard; the plot that is marked while carrying is the one under the pointer, not under the trailing piece.

**CP-2. Floors stack with a rising clack (10).**
- Where: `levels/2-balance-green-space-and-density/level.js`, `setFloors(i, n, was)`.
- Now: each step adds or removes a floor of frame with a cloth sound and a changed number.
- Change: a floor that is added rises from inside the one below in 0.18 seconds, goes 6 per cent too high and settles, with `sfx('clack')` at a pitch one step of the scale higher for each floor. A floor that is removed folds down in 0.14 seconds with a pitch one step lower. A frame of four floors or more sways by 1 degree for 1 second after the last change. The cloth sound stays.
- Shared piece: E1.
- Words: none.
- Proof: standard; dragging the ring up and down quickly leaves the right number of floors.

**CP-3. The child holds a button and builds (15).**
- Where: `levels/2-balance-green-space-and-density/outside.js`, the building film in `build`.
- Now: the film plays for fifteen seconds by itself.
- Change: the film gains one pressable button in Florence's band. While it is held, the film runs at one and a half times its speed with the hammer and saw sounds in time; when it is let go, the film runs on at its usual speed. The film therefore never takes longer than it does now, and a child who does nothing sees what they see now.
- Shared piece: E3 (`hold`, with `onProgress` setting the film's rate).
- Words: request W-CP-1 (the button's label).
- Proof: standard, two ways (hold, do nothing).

**CP-4. The fix is felt as it is dragged (21).**
- Where: `levels/4-resident-challenges/level.js`, `moveGrip(e)`.
- Now: the ring and the thing under it move together, silently.
- Change: while the grip moves, the wall plays `sfx('crumble')` at each half unit, the hedge plays `sfx('rustle')` and drops a small burst of leaves at each unit, and the bicycle stand plays `sfx('clink')` at each half unit. Nothing else changes.
- Shared piece: E1, E4.
- Words: none.
- Proof: standard.

**CP-5. The good Saturday grows into a party (25).**
- Where: `levels/5-final-challenge/level.js` (`saturday`, `result`) and `square.js` (`saturday`, `pose`).
- Now: when all five wishes are met, the film ends and the marks come.
- Change: when all five wishes are met, the film runs on for 5 seconds before `result`: a breath of 0.4 seconds, then a wave from the middle of the Square through the five residents, each of whom raises both arms and turns to the camera as the wave reaches them, and a large burst of streamers from each of the two posts. When four wishes or fewer are met, the film runs on for 2 seconds in which the residents whose wishes were met wave once, with a small chord. No ending shames anyone and nothing is counted.
- Shared piece: E6, E5, E4 (streamers at size large, the only place in this game).
- Words: none.
- Proof: standard, for a Saturday with five wishes met and one with three.

**CP-6. The clash is a comedy (26).**
- Where: `levels/5-final-challenge/square.js`, the ball that flies into the garden in `saturday`.
- Now: the ball goes into the garden at one speed.
- Change: as the ball crosses the hedge, time slows to a third for 0.5 seconds, the five residents turn their heads to the ball, and it lands with `sfx('thud')` and a small burst of leaves.
- Shared piece: E6 (`slow`), E4.
- Words: none.
- Proof: standard.

**CP-7. Repair: the sentence beside the three choices.** When a finished mission opens with the three choices, `showChoices()` in `game/game.js` says the game's own sentence `W258`, and `finishedChoices()` in `explorer/finished.js` then says the shared sentence `W-choices-say` over it, so the game's play script reports a fault ("a finished mission opens with the three choices"). The repair is in `community-planners/game/finished.js`: `own(o)` passes `words: { ...(o.words || {}), 'W-choices-say': W258 }`, with `W258` imported from `map-words.js`, so that the shared sheet says the game's own sentence. No sentence is reworded. The proof is the game's `play.mjs` passing that line.

**CP-8. Repair: reduced motion.** The new work goes through the shared pieces.

**Left for later.** The walking dots that pour while the piece is held (5), the marks that come from the people (8), the shade that sweeps over the garden (11) and the year that slides under the hand (19) are Design: each needs the level's drawing of trails, people or seasons to be rearranged, with test pictures. The ghost of each upgrade in the weather (16) is Large. Pairs that answer each other (27), paint under the hand (28) and the wave round the street (29) wait for a round on the creative play.

### 2.2 City Streets

The items add about 25 seconds.

**CS-1. The air clears like a curtain (16).**
- Where: `redesign-the-street/part.js`, `airTo()`.
- Now: the haze fades evenly.
- Change: when the child's street is tested and the air becomes cleaner, the haze is removed from left to right over 1.6 seconds, by `airTo()` being driven along the street instead of over the whole picture at once; behind its edge the birds of the district return and `sfx('rustle')` plays once, followed by a medium chord. When the air does not become cleaner, `airTo()` behaves as now.
- Shared piece: E5 (`wave` with the street's things in order from left to right), E1.
- Words: none.
- Proof: standard; one picture with the edge half-way along the street. The street behind the edge is sharp.

**CS-2. The lever opens the district (27).**
- Where: `opening-and-recap/closing.js`, `openDistrict()` and `busesGo()`.
- Now: three gate lights come on with rising notes, the barrier lifts, a tune plays and the buses go.
- Change: the existing press that opens the district becomes a lever beside the gate, which is the next press. The child pulls it down; the three gate lights come on at a third, two thirds and the whole of the pull. At the end a breath of 0.4 seconds comes, the barrier flies up, a large burst of streamers leaves each gate post, and every toy of the district hops in a wave from the gate to the far end (through the district's own `alive/moves.js`). A plain click on the lever does all of it.
- Shared piece: E3 (`pull`), E6, E5, E4 (streamers at size large, the only place in this game).
- Words: none; the sentence that asks the child to open the district stays true, because a click still opens it.
- Proof: standard, two ways.

**CS-3. The stop is held on a breath (19).**
- Where: `shuttle-test/hall.js` and `shuttle-test/game.js`, the test in which the shuttle brakes before the model dog.
- Now: the brake sounds, the shuttle stops or does not, and the result comes.
- Change: in the last two metres time slows to a third for 0.6 seconds, a small burst of drops leaves each front tyre, and the nose of the shuttle dips by 3 degrees and rocks back. A breath of 0.6 seconds follows before the existing result plays. The result itself, and what the shuttle does, are unchanged.
- Shared piece: E6 (`slow`, `breath`), E4.
- Words: none.
- Proof: standard, for a test the shuttle passes and one it does not.

**CS-4. The strip is carried with weight and lands (13, in a smaller form).**
- Where: `redesign-the-street/part.js`, `showGhost()` and the drop.
- Now: a flat label follows the pointer, and the strip unrolls in half a second after it is dropped.
- Change: the label that follows the pointer is carried by `carryDom` with normal weight and tilts with the hand. When it is dropped on the street, the strip unrolls as now and ends with `sfx('slap')` and a small burst of dust at the far end. The place where it lands is decided from the pointer, as now.
- Shared piece: E2, E4.
- Words: none.
- Proof: standard.

**Left for later.** The route as an elastic ribbon (9) and the strip that unrolls under the hand (the rest of 13) are Design: each replaces how the main action is aimed and needs trying with a mouse. The camera frame for the photograph (4) and the clock under the child's hand (22) are Large. The ghost of the first morning (11) and the practice night that the child feeds (20) are Design.

### 2.3 Sky Routes

The items add about 30 seconds.

**SR-1. The drone flies with weight (7).**
- Where: `levels/1-pilot-licence/level.js`, `flyStep`, and the copy in `drone-playground/flight.js`.
- Now: the speed is set at once to seven, or to two and a half while the button is held.
- Change: the speed moves towards its target with a time of 0.5 seconds. The drone's nose dips by up to 8 degrees in proportion to its speed, it banks by up to 14 degrees into a turn, and it rears up by 6 degrees while it brakes. The parcel under it swings as a pendulum of up to 10 degrees. The path the drone follows over the ground is not changed, so the route is as easy as now and the report at the end counts what it counted before. The same change is made in `drone-playground/flight.js`.
- Shared piece: none (a few lines in each file).
- Words: none.
- Proof: standard; two pictures in a turn that show the bank, and the level's flight report for the same mouse path is the same before and after.

**SR-2. The town answers the rotors (8).**
- Where: `levels/1-pilot-licence/level.js`, `lowOver`.
- Now: people wave and the herons rise.
- Change: while the drone is below the height at which `lowOver` already acts, a ring of dust of radius 1.2 follows the point on the ground under it once each 0.4 seconds; over the lake the ring is of drops; a tree it passes within 1.5 units drops a small burst of leaves once. Over people nothing is added to what happens now.
- Shared piece: E4.
- Words: none.
- Proof: standard.

**SR-3. A gentle landing is felt (11).**
- Where: `levels/1-pilot-licence/level.js`, `touch`.
- Now: a thud plays and a ring of dust shows.
- Change: at the touch, `touch` reads the speed it already knows. At or below the speed the level calls gentle, the pad's rim lights come on in a wave from the outside to the middle with a medium chord, and the drone's feet settle by 4 per cent. Above it, the feet bounce once by 10 per cent and the parcel hops and settles, with `sfx('thud')`, and the rim does not light. A closed circle of rim lights is the shape that shows the gentle landing, so colour is not alone.
- Shared piece: E5, E2 (`land`).
- Words: none.
- Proof: standard, for a gentle landing and a heavy one.

**SR-4. The last flight is the child's (29).**
- Where: `levels/6-closing/level.js`, the farewell with the seeds, using `drone-playground/flight.js`.
- Now: a click sends the drone off, and it flies away by itself for six seconds.
- Change: after the click, the drone follows the pointer over the hills for up to 15 seconds, with the flight of SR-1. While the mouse button is held, seeds fall as a small burst of leaves in the fleet's colour once each 0.3 seconds. After 15 seconds, or after 4 seconds in which the pointer has not moved, the drone flies away by itself as it does now. Nothing is counted and nothing can go wrong.
- Shared piece: E4.
- Words: none.
- Proof: standard, two ways (steer, do nothing).

**SR-5. The end of Thirty in the Sky is answered (26, in a smaller form).**
- Where: `levels/5-thirty-in-the-sky/level.js`, `endLook`.
- Now: trails show over the town at night and one chime plays.
- Change: a breath of 0.8 seconds comes first, in which the level's own light falls by 12 per cent. Then the thirty pads light in a wave from the depot outwards, in groups, each group with its note, ending in a large chord, and a large burst of sparks in the fleet's colour rises from the depot. The full show made of the child's own rules is left for later.
- Shared piece: E6, E5, E4.
- Words: none.
- Proof: standard.

**Left for later.** The last challenge played in the sky (23), the night show in the shape of the child's route map (the rest of 26) and the tangle that the child tries (13) are Large. The ride behind the emergency drone (20) and the replay as comets (12) are Design, because each is a new camera path over the town. The gap stretched between two drones (16) is Design: it replaces a control whose three stops and words must stay.

### 2.4 Robot Farm

The items add about 45 seconds.

**RF-1. The tomato has weight and the page takes it (5 and 6).**
- Where: `levels/1-training-table/level.js`, `follow(e)` and `putOnPage(c, labelIndex)`.
- Now: `follow` puts the tomato exactly under the mouse with no turning, and `putOnPage` moves it in a short arc with a pop.
- Change: `follow` passes the point to `carry3d` with light weight (0.04 seconds, so that dropping stays exact), and the tomato rolls by its travel. `putOnPage` ends with `land()` (material `squelch` at half gain), and a thin line of dark ink draws itself round the tomato on the page in 0.3 seconds. The line is the ink colour of the book and is not yellow.
- Shared piece: E2.
- Words: none.
- Proof: standard.

**RF-2. Pip's thought is a thread of light (7).**
- Where: `levels/1-training-table/level.js`, `rideOne`, with the nearest example that `farm/eye.js` already holds.
- Now: the tomato shows in Pip's eye window and Pip flicks it into a crate.
- Change: before the arm moves, one pulse of 0.4 seconds runs from the tomato on the belt to the example in the book that `farm/eye.js` names as nearest, and that page lifts by 4 per cent and settles. It is shown for the first four tomatoes of a run and for every tomato that goes into the wrong crate, and for no others.
- Shared piece: E5 (`pulse`).
- Words: none.
- Proof: standard; the pulse ends on the page that the match card names.

**RF-3. The all-right belt holds its breath (10).**
- Where: `levels/1-training-table/level.js`, `showResult`.
- Now: a perfect result plays `chime` only.
- Change: when every tomato is right, after the crates have been shown, a breath of 0.5 seconds comes, then a wave from Pip through the crates (each hops by 5 per cent), the swallows of the barn and Grandad Joe, who raises his cap, with a medium chord. It takes no more than 2 seconds. Any other result is as now.
- Shared piece: E6, E5.
- Words: none.
- Proof: standard.

**RF-4. The plant comes out with a fight (13).**
- Where: `levels/2-weed-hunt/level.js`, `pullOut`.
- Now: the plant lifts with a pop and is laid down.
- Change: for a weed, the stalk stretches to 115 per cent of its height over 0.2 seconds with `sfx('creak')`, comes free with `sfx('pop')` and a small burst of soil from the hole. For a crop, the same movement is half as large, with no burst and no creak. The length of `pullOut` grows by no more than 0.2 seconds, and a second run stays as quick as now.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard.

**RF-5. The child pulls the last weed (14).**
- Where: `levels/2-weed-hunt/level.js`, after the result of the run.
- Now: the child only tags, and Digby pulls.
- Change: after the result of a run that has been kept, one weed three times the usual size stands at the edge of the field and is the next press. The child drags it upwards; it stretches with the pull, and at the end it comes free with `sfx('pop')`, a medium burst of soil, and Kit sitting down backwards and getting up again. A plain click does the same, and after 8 seconds without a press Digby pulls it. It is not counted in the run and does not change the result.
- Shared piece: E3 (`pull`, upwards), E4.
- Words: request W-RF-1.
- Proof: standard, three ways.

**RF-6. The mud is rubbed off (20).**
- Where: `levels/3-crop-doctor/level.js`, `wipeLeaf`.
- Now: a button takes the mud off in three steps.
- Change: the muddy leaf also answers the mouse: holding the button and moving over the leaf clears the mud cell by cell, with `sfx('squeak')` at each third of the leaf. When enough is cleared the rest goes by itself and the level goes on exactly as after the third press of the button. The button stays and works as now.
- Shared piece: E3 (`rub`, cells 6 by 4).
- Words: none.
- Proof: standard, two ways (rub, button).

**RF-7. The probe is pushed in by hand (26).**
- Where: `levels/4-water-predictor/level.js`, `probe`.
- Now: Nell walks over and pushes the probe in, and a blue band shows on the stick.
- Change: when a bed is clicked, Nell walks over as now and holds the probe over the soil, and the probe is the next press. The child pulls it down. In a dry bed `sfx('crumble')` plays at each tick of the pull and a small burst of soil shows at the end; in a damp bed `sfx('squelch')` plays once at the end. The blue band then shows as now. A plain click on the probe, or 3 seconds without a press, lets Nell push it in as now. Each bed takes no longer than it does now.
- Shared piece: E3 (`pull`, downwards), E4, E1.
- Words: none.
- Proof: standard, three ways, for one dry bed and one damp bed. The reading is the same in each way.

**RF-8. Repair: reduced motion.** The new work goes through the shared pieces.

**Left for later.** The hose that the child aims and the water that soaks in (27 and 28) are Design, because the level teaches a prediction about water and the hose must be shown not to change it. The lanterns that light with each apple (33) are Design, because the result's words must first be checked against a row that is partly dark. The field that wakes on the map (38) waits for a shared arrival on the map, which is not one of the ten pieces.

### 2.5 Wildlife Detective

The items add about 30 seconds.

**WD-1. The shutter is pulled up (7).**
- Where: `levels/1-night-cameras/level.js`, `openShutter()`.
- Now: a click opens the shutter and the light changes over three seconds.
- Change: the shutter's handle is pulled upwards. The share of the pull sets how far the shutter is open and how far the existing change of light has gone, with `sfx('ratchet')` at each tick. Letting go beyond half finishes it; a plain click plays the existing three seconds.
- Shared piece: E3 (`pull`).
- Words: none.
- Proof: standard, two ways; one picture with the shutter half open and a band of light on the desk.

**WD-2. The weed is torn off Buoy 3 (16).**
- Where: `levels/3-rain-on-the-river/level.js`, the step after the buoy has been lifted.
- Now: the ranger pulls the ball of weed away by herself.
- Change: the ball of weed becomes the next press. The child pulls it away from the buoy; it stretches with the pull, `sfx('squeak')` plays at each tick, and at the end it comes away with `sfx('slap')` and a small burst of drops, and the canoe rocks by 2 degrees. The sensor then reads again as now. A plain click, or 6 seconds without a press, lets the ranger pull it as now.
- Shared piece: E3 (`pull`), E4.
- Words: none.
- Proof: standard, three ways. The mistake stays the buoy's.

**WD-3. The rafts are hauled in (25).**
- Where: `levels/6-the-rescue-plan/level.js`, `pullRaft(r, quick)`.
- Now: a click on each of six rafts plays about two seconds.
- Change: a press on a raft begins a pull towards the bank: the raft follows the share of the pull along the path that `pullRaft` already uses, with `sfx('creak')` at each tick. At the end it slides in as now with a small burst of drops. A plain click plays `pullRaft` as now. The six rafts take no longer than now.
- Shared piece: E3 (`pull`), E4.
- Words: none.
- Proof: standard, two ways.

**WD-4. A lantern at the bow finds the signs (10).**
- Where: `levels/2-follow-ripple/level.js`, with `setDusk`.
- Now: the river darkens as the journey goes on, and much of the picture cannot be read.
- Change: a lamp follows the pointer over the water and the banks. The wet prints and the fish scales that the level already places are given to `glints`, together with an equal number of plain stones and reeds, so that the light does not single out the clues. `setDusk` is limited so that nothing outside the pool falls below 35 per cent of its daytime brightness. The arrow signs keep their own light.
- Shared piece: E10.
- Words: none.
- Proof: standard; three pictures along the journey in which the animal being followed and every sign can be made out.

**WD-5. The three weeks answer the hand (27).**
- Where: `levels/6-the-rescue-plan/level.js`, `weeks`.
- Now: the three weeks run for twelve seconds by themselves.
- Change: the weeks run by themselves as now. If the child presses on the picture while they run, time follows the hand: it runs at double speed while the button is held and stops on that day when it is let go, and after 3 seconds without a press it runs on by itself. The digital day counter is unchanged.
- Shared piece: E3 (`hold`, with `onRelease` pausing).
- Words: none.
- Proof: standard, two ways.

**WD-6. The animals come home after a breath (28).**
- Where: `levels/6-the-rescue-plan/level.js`, the end of `weeks`.
- Now: the kingfisher lands, Ripple crosses and Day 21 is held for three seconds.
- Change: the clear pool lies empty for a breath of 1 second. Then the animals arrive in a wave over 2.4 seconds, in the order fish, kingfisher, heron, Ripple, each with its note, ending in a large chord. The music that rises here is in section 2.19.
- Shared piece: E6, E5.
- Words: none.
- Proof: standard.

**WD-7. The ring gathers its threads (20).**
- Where: `levels/4-the-whole-picture/level.js`, the dragging of the ring.
- Now: threads light and notes play as the ring is dragged.
- Change: each thread that the ring holds plays the next note of one scale as it is taken and gives up its note when it is let go, so that four held threads make the whole row. When all four are held and the ring is let go, a breath of 0.4 seconds comes, a large chord plays, and the level's own light over the pool rises by 10 per cent for 1 second. The ring never moves by itself towards an answer.
- Shared piece: E1 (`scale`), E6.
- Words: none.
- Proof: standard.

**Left for later.** The paddled canoe (9) is Large. The ghosts of the missing animals (2), Ripple beside the canoe (11) and the torch over the photograph (4) are Design: each needs an animal drawn in a new way or a photograph lit in a new way, with test pictures.

### 2.6 Power City

The items add about 35 seconds.

**PC-1. The lights go out as a wave (27).**
- Where: `levels/5-blackout-challenge/level.js`, `runPart()`.
- Now: the waiting places darken together with one sound.
- Change: the places that are to wait go dark as a wave outwards (`out: true`) from the harbour end to the hills over 2 seconds, each with one low `thud`. The places the child protected, and the hospital, do not flicker at any moment. A breath of 1 second follows, in which only the rain is heard.
- Shared piece: E5, E6.
- Words: none.
- Proof: standard; the hospital is lit in every picture.

**PC-2. Dawn is conducted by the child (30).**
- Where: `levels/5-blackout-challenge/level.js`, `bringBack(id)`.
- Now: each place comes on with the same note.
- Change: each place that is brought back plays the next note of one scale, and a small burst of sparks shows at its roof. The last place is followed by a large chord and a wave through every lit window of the city.
- Shared piece: E1 (`scale`), E5, E4.
- Words: none.
- Proof: standard.

**PC-3. The tap becomes a wheel (21).**
- Where: `levels/4-grid-balancer/level.js`, `tapClick(t)` and the three plates.
- Now: a click on one of three plates chooses the setting, and the handle turns by itself.
- Change: the handle is dragged round its hub and settles on the nearest of the three settings, which are its three stops. On settling it calls `tapClick(t)` for that stop, exactly as a click does. A click on a plate works as now. "Pause" is unchanged.
- Shared piece: E3 (`turn`, three stops).
- Words: none.
- Proof: standard, two ways; an hour played by the wheel and by the plates gives the same result.

**PC-4. The child carries the lantern up (32).**
- Where: `levels/6-closing/level.js`, `takeLantern()`.
- Now: a click flies the lantern to the beacon by itself.
- Change: a press on the lantern picks it up. It is carried with normal weight, and its light (the level's existing lantern light) moves with it. Let go within 1.2 units of the beacon, it flies the rest of the way and `takeLantern()` goes on as now; let go anywhere else, it glides back to its place. A plain click plays `takeLantern()` as now.
- Shared piece: E2.
- Words: none.
- Proof: standard, two ways.

**PC-5. The cloud is a real cloud (10).**
- Where: `levels/2-weather-watch/level.js`, `setCloudPx`.
- Now: the cloud sits exactly under the mouse.
- Change: the cloud's picture is carried with heavy weight and stretches by up to 15 per cent along its travel. `setCloudPx` is given the middle of the cloud as it is seen, not the pointer, so that the sums and the picture agree.
- Shared piece: E2.
- Words: none.
- Proof: standard; the shadow and the solar roofs that dim are under the seen cloud.

**PC-6. Light runs from the hill to the jars (12).**
- Where: `city/city.js`, `flow`, as used by `levels/2-weather-watch/level.js`.
- Now: dots move along the lines while the jars fill.
- Change: in Weather Watch, once each 1.5 seconds while power is being made, one pulse of 1 second runs from the turbine or the solar roofs down the cable to the jar and ends with `sfx('plink')`. At night no pulse runs. The dots stay.
- Shared piece: E5 (`pulse`).
- Words: none.
- Proof: standard.

**PC-7. The guess stands in the street (8).**
- Where: `levels/1-demand-detective/level.js`, `testStep`.
- Now: the evening runs and is compared with the guess.
- Change: during the test, each lantern of the child's guess stands in the street as a pale copy with a dashed edge. As each real lantern lights, one that matches plays `sfx('clink')` and its pale copy goes; one that does not match leaves its pale copy standing and swinging by 6 degrees. The result that follows is unchanged.
- Shared piece: E1.
- Words: none.
- Proof: standard; the pale copies are not yellow.

**PC-8. Six towns together (34).**
- Where: `levels/6-closing/level.js`, `sixAlight()`.
- Now: a pulse, a jingle and a cheer for three and a half seconds.
- Change: a breath of 0.8 seconds comes first. Then one pulse runs along each line between the towns at the same time (1.2 seconds), a wash of light crosses the land from the beacon, and a large burst of sparks rises over each town in the child's colour, with a large chord before the existing jingle. Florence's band is emptied for these 4 seconds.
- Shared piece: E6, E5, E4.
- Words: none.
- Proof: standard.

**Left for later.** Balance shown by the whole city (22) is Large in its pictures; its music is planned in section 2.19. The jar that holds its breath (18) and the sloshing jars (3) are Design. The beam swung over the land (33) is Design, because the land would need its own night picture.

### 2.7 Festival Frenzy

The items add about 40 seconds.

**FF-1. Flinging an act has weight (8).**
- Where: `levels/1-swipe-the-line-up/level.js`, the drag of an act and `leave()`.
- Now: the act moves flat along a line, and `leave()` walks it off at one pace however the child threw.
- Change: the act is carried with normal weight, so that it leans against the pull. On release, `speed()` chooses one of two exits: below 600 pixels a second the act slides off on its heels in 0.6 seconds; at or above it the act leaves in a low arc in 0.5 seconds with `sfx('whoosh')`. In both, the act's arms are up and its face is laughing, and it waves once from the edge of the stage. Which side the act went to, and everything the level records, is decided as now.
- Shared piece: E2.
- Words: none.
- Proof: standard, with a gentle release and a hard one. In every picture the act is plainly enjoying it; the design agent checks this on the sheet before the item is accepted, and if it cannot be made plain the item is dropped.

**FF-2. A crowd that truly cheers, in front of the stage and at the finale (10 and 37).**
- Where: `ground/crowd.js`, and its use in `levels/1-swipe-the-line-up/level.js` and `levels/6-finale/level.js`.
- Now: the cheer is a small bob, and level 1 has no crowd.
- Change: `ground/crowd.js` gains three movements: `lean(side)` (heads lean 8 degrees to a side), `clap()` (0.6 seconds) and `jump()` (both arms up, at times spread over 0.4 seconds, with a wave from front to back). Level 1 places two rows of heads and shoulders along the bottom of the picture, below the two buttons and below the act's face; they lean the way the act is pulled and clap on release. The finale calls `jump()` when the emblem is done.
- Shared piece: E5 (the wave's timing).
- Words: none.
- Proof: standard; in level 1 no head covers a button or the act.

**FF-3. The child sets the finale off in three presses, and the emblem bursts (35 and 36).**
- Where: `levels/6-finale/level.js` and `scene.js`.
- Now: one press starts the drones, which draw the emblem in about eight seconds, and the emblem then glows.
- Change: Marlo's box has three switches without words. Only one is pressable at a time, and it is the next press. The first lifts the drones with `hum`; the second makes the lanterns of the meadow come on in a wave; the third draws the emblem as now. When the last line closes, a breath of 0.4 seconds comes, the emblem's light rises once by 20 per cent over 0.5 seconds (a rise of light, never a white sheet and never a quick flash), a large burst of streamers falls over the crowd, and FF-2's `jump()` runs with a large chord. After 6 seconds without a press, the next switch is pressed by Marlo.
- Shared piece: E6, E5, E4 (streamers at size large, the only place in this game).
- Words: none.
- Proof: standard, two ways.

**FF-4. The child brings the stamp down (33).**
- Where: `levels/5-fake-out/level.js`, `postNotice()`.
- Now: a button is clicked and a thump plays.
- Change: the stamp is held: it rises as the hold fills and trembles at the top, and when the fill completes it slams down with `sfx('thud')`, a jolt of 3 pixels, and one pulse from the stamp to each big screen. `postNotice()` then goes on as now. A plain click on the button does the same in 0.6 seconds.
- Shared piece: E3 (`hold`), E6 (`jolt`), E5 (`pulseDom`).
- Words: none.
- Proof: standard, two ways.

**FF-5. The child carries the little stall, and the path lights (15 and 16).**
- Where: `levels/2-for-you-festival/level.js` and `scene.js`, the drag from the model to a slot.
- Now: a flat round picture follows the mouse exactly, and the ribbon is drawn again at once on a drop.
- Change: the round picture is carried with light weight and lands in its slot with `land()`. The ribbon is then drawn from stop to stop as one pulse of 0.8 seconds with `sfx('clack')` at each stop. A missed drop goes back by `miss()`.
- Shared piece: E2, E5.
- Words: none.
- Proof: standard.

**FF-6. The wheel builds pressure (21).**
- Where: `levels/3-the-bubble/level.js`, the turning wheel.
- Now: each notch gives two clacks and the film grows by a small step.
- Change: the wheel is turned by hand with its notches as stops; `hum` rises between notches and `sfx('pop')` plays as each window opens. A click on a notch goes there as now.
- Shared piece: E3 (`turn`).
- Words: none.
- Proof: standard, two ways.

**FF-7. The first new thing Bo loves is an event (23).**
- Where: `levels/3-the-bubble/level.js`, the hour after the window opens.
- Now: a smiling face is added to a hole in the tray.
- Change: the first time in each hour that Bo meets a new thing he loves, time slows to a half for 0.5 seconds, Bo jumps with both arms up, and a medium burst of confetti in that thing's colour rises behind him. It happens once in an hour and never again in the same hour.
- Shared piece: E6 (`slow`), E4.
- Words: none.
- Proof: standard.

**Left for later.** The camera that goes down to the crowd in Go Viral! (25) and the crowd that leans while a slat is in the hand (26) are Design: the view of Go Viral! has already needed three rounds, and a new camera there must be proved with test pictures by a design agent. The bubble that bends to the mouse (20) is Design.

### 2.8 Impossible Inventions

The items add about 40 seconds.

**II-1. The part is carried and bolted on (17, in a smaller form).**
- Where: `levels/3-frankenstein-builder/level.js`, `startDrag(id)` and `fitPart(id, p)`.
- Now: a small flat picture (`dragImg`) follows the pointer stiffly, and `fitPart` changes the stand with a clank.
- Change: `dragImg` is carried by `carryDom`: the balloons with light weight and a steady lift of 8 pixels above the pointer, the tin tub with heavy weight, and every other part with normal weight. The joints of the stand are its `places`. `fitPart` ends with `sfx('clunk')`, a small burst of sparks at the joint, and a shake of the stand by 2 degrees for 0.3 seconds. Clicking a part and then a joint works as now.
- Shared piece: E2, E4.
- Words: none.
- Proof: standard.

**II-2. The four test controls are worked by hand (23).**
- Where: `levels/4-crash-test/level.js` and `scene.js`.
- Now: the lever, the key, the knob and the tap are single clicks.
- Change: the lever is pulled down; the key is wound two whole turns; the knob is turned to its one stop; the tap is turned a quarter turn. Each then starts its test exactly as its click does, with the same strength every time. A plain click on each works as now.
- Shared piece: E3 (`pull`, and `turn` with `turns: 2` for the key).
- Words: none.
- Proof: standard, two ways for each of the four; each test's result is the same by hand and by click.

**II-3. Time slows as the egg flies (24).**
- Where: `levels/4-crash-test/scene.js`, `pose()`, in the ride test.
- Now: the test plays at one speed.
- Change: from the moment the egg leaves its cup, time slows to a third for 0.8 seconds, with a breath of sound over the same time, and returns as the egg is caught or lands. The cause of the result stays in full view.
- Shared piece: E6.
- Words: none.
- Proof: standard.

**II-4. The prize is worth waiting for (32).**
- Where: `levels/5-inventor-showdown/level.js`, `hearResult`.
- Now: eight quick ticks in about half a second, a bell and a rosette.
- Change: `sfx('roll', { sec: 2 })` plays while the stage's light rests on each invention in turn for 0.4 seconds and ends on the child's. A breath of 0.3 seconds follows, then the bell as now, the rosette, a large burst of streamers in red and cream from each side of the stage, and a wave through the people watching, who raise their arms.
- Shared piece: E1, E6, E5, E4 (streamers at size large, the only place in this game).
- Words: none.
- Proof: standard.

**II-5. The lever is pulled and Popper builds up (1 and 2).**
- Where: `levels/0-opening/level.js`, the lever and Popper's rattle.
- Now: a click plays the lever, and Popper rattles for a second.
- Change: the lever is pulled down with `enough: 0.5`. Popper's rattle is followed by a breath of 0.25 seconds in which Popper is quite still, and the capsule then comes out with a medium burst of puff. The whole wait is under 2 seconds the first time and under 1 second on every later pull. A plain click works as now.
- Shared piece: E3 (`pull`), E6, E4.
- Words: none.
- Proof: standard, two ways.

**II-6. The cord is pulled (19, the cord only).**
- Where: `levels/3-frankenstein-builder/level.js`, the chalkboard's cord.
- Now: the cord is a click.
- Change: the cord is pulled down and springs back with `sfx('twang')` and a small burst of chalk. The drawing then plays as now. A plain click works as now.
- Shared piece: E3 (`pull`), E4.
- Words: none.
- Proof: standard, two ways.

**Left for later.** The chalk dog that falls out of his drawing (the rest of 19), the grand exits of thrown-out ideas (14), the wrong invention going wrong in front of its person (7) and the rocket trial (30) are Design: each is new comic animation of a character and must be judged from test pictures. The replay that runs like film (27) is Design. The splat that reaches the watcher (25) is in part 4.

### 2.9 Operation Surprise

The items add about 30 seconds. The ending in the Sun Room has had three rounds of design; the two items there add to it and change nothing that those rounds settled.

**OS-1. The child holds the hush and lets it go (25).**
- Where: `levels/5-surprise-countdown/level.js`, `ending(r)`.
- Now: the ending plays by itself: Dad comes in, the dark lasts about two seconds, and the family rises.
- Change: when the dark begins, the picture is the next press. While the child holds the mouse button, the family stays down and the dark goes on for up to 4 seconds; one hat wobbles and `sfx('squeak')` plays once. Then the lamp above the table comes on by itself, and letting go (or the 4 seconds ending) lets the family rise as now. Letting go before the lamp plays `sfx('hushh')` and the family stays down until the dark has lasted its usual two seconds. A child who does nothing sees the ending exactly as it is now.
- Shared piece: E3 (`hold`, `sec: 4`, with no click path, because doing nothing already plays the ending).
- Words: request W-OS-1.
- Proof: standard, three ways (hold to the lamp, let go early, do nothing).

**OS-2. The room explodes with joy (26).**
- Where: `levels/5-surprise-countdown/level.js`, `ending(r)`, at the shout.
- Now: people rise, there is a cheer and the word is shown.
- Change: at the instant the family rises, the lanterns come on in a wave from the middle of the room outwards in 0.6 seconds, the existing popper sound of `house/house-sound.js` plays twice, and a large burst of confetti in the child's party colour falls from each side of the room. No burst is placed within the part of the picture that shows Dad's face or the word.
- Shared piece: E5, E4 (confetti at size large, the only place in this game).
- Words: none.
- Proof: standard; Dad's face and the word are clear in every picture.

**OS-3. A lost flower is seen to go, and a near miss is felt (7 and 8).**
- Where: `levels/1-cake-smuggler/core.js`, `loseFlower()`, and the level's dangers.
- Now: the count changes with a flutter, and nothing shows when a danger is passed safely.
- Change: when a flower is lost, one sugar flower leaves the box in an arc of 0.6 seconds, bounces once on the ground and lies there, and Juno's hand reaches for it. The first time each danger is passed safely, a small burst of drops lands behind Juno's heel and her shoulders drop once. Nothing in how flowers are lost changes.
- Shared piece: E4.
- Words: none.
- Proof: standard.

**OS-4. The marbles meet and fuse (17).**
- Where: `levels/3-nooks-clue-chain/machine.js`.
- Now: marbles roll down and meet in the round chambers.
- Change: when two marbles meet in a chamber they circle each other twice in 0.5 seconds, a small burst of sparks shows, `sfx('clink')` plays, and the joined marble leaves at 120 per cent of a marble's size. The pictures on the marbles stay readable.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard.

**OS-5. Sensor Vision sweeps through the house (3).**
- Where: `levels/0-opening/level.js` and the house's own switch of Sensor Vision in `house/`.
- Now: the room changes at once with a hum.
- Change: switching Sensor Vision on runs a wave from the eye button through the machines of the house, each waking with its note and its threads; switching it off runs the wave back. The first use takes 0.9 seconds and every later use 0.4 seconds.
- Shared piece: E5.
- Words: none.
- Proof: standard.

**OS-6. The thread is plucked (21).**
- Where: `levels/4-secret-spill/level.js`, the pink thread.
- Now: the child clicks a yellow knot and the view glides to the next.
- Change: while the pointer moves along the thread, the thread bends by up to 6 pixels towards it and `note()` plays, one step higher for each tenth of its length. When a knot is clicked, one pulse runs ahead along the thread to the next knot before the glide. The knot stays the only yellow thing.
- Shared piece: E1, E5 (`pulse`).
- Words: none.
- Proof: standard.

**Left for later.** The cake that wobbles by the carrier's speed (6) is Large. The camera's eye as real light (9), the ride along the thread (22), the guilty person going red (23) and Dad's longer reaction (27) are Design.

### 2.10 Smart Port

The items add about 30 seconds.

**SP-1. The levers are thrown and the wagon goes (11).**
- Where: `levels/2-container-sort/level.js`, the row levers.
- Now: a lever is a click, and the wagon rolls for three seconds.
- Change: the lever is pulled over until it drops with `sfx('clunk')`, a small burst of sparks shows at the points, the box lands on its wagon with `land()` and a jolt of 2 pixels, and the wagon rolls as now. From the fourth box on, the wagon's roll is 2 seconds. A plain click works as now.
- Shared piece: E3 (`pull`), E2 (`land`), E4, E6 (`jolt`).
- Words: none.
- Proof: standard, two ways.

**SP-2. The great box turns with its own weight (10).**
- Where: `levels/2-container-sort/level.js`, `turnBy(d, child)`.
- Now: the box turns exactly with the mouse and stops when the mouse stops.
- Change: the box is turned with `coast: 90`, and it settles on its nearest side within 0.5 seconds with `sfx('creak')`. `ST.turnedByChild` counts the child's own turning as now, not the coasting.
- Shared piece: E3 (`turn`).
- Words: none.
- Proof: standard; every side can be reached and read.

**SP-3. The medicine gets through (28, in a smaller form).**
- Where: `levels/5-port-rush/level.js`, where `ST.spyView = 'hospital'` is set for 4.5 seconds.
- Now: words, a chime and the small round picture.
- Change: a breath of 0.6 seconds comes first. The round picture of the hospital grows to twice its size for its 4.5 seconds, the hospital's windows light in a wave from the ground floor up with their notes, and a medium chord ends it. When the medicine is late, the round picture shows the hospital lit calmly with a small chord, and nothing suggests harm to anyone.
- Shared piece: E6, E5.
- Words: none.
- Proof: standard, for the medicine on time and late.

**SP-4. The storm arrives (26).**
- Where: `levels/5-port-rush/level.js`, the last hour, with the wind figure.
- Now: a number rises and a small set of cups turns faster.
- Change: once the wind passes the safe limit, small bursts of drops run sideways across the control room's window once each 0.5 seconds, the quay lamps sway by 4 degrees, and `sfx('whoosh')` plays at half gain with each gust. There is no lightning.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard; the wind figure and every button stay clear.

**SP-5. The lamp's beam follows the hand, in the opening and at the goodnight (2 and 31).**
- Where: `levels/0-opening/level.js` (the toy with four rings) and `levels/6-closing/level.js` (the lamp and its flashes).
- Now: a click on a ring sends the beam there; at the goodnight a click makes three flashes and one ship answers.
- Change: in the opening, the beam follows the pointer across the quay, and the four ringed places stay the only places where Atlas works; a click on a ring works as now. At the goodnight, the beam follows the pointer over the sea; each ship it crosses lights its own lamp once and plays its note, and when every ship has answered, or on a plain click, the existing three flashes and the ending play.
- Shared piece: E10, E1.
- Words: none.
- Proof: standard, two ways in each level.

**Left for later.** The hook worked by the child (15) and the lantern through the fog (20) are Large. The trial hour seen from the box (8), the ship's leaving and the tide (17 and 18) are Design.

### 2.11 Rescue Crew

The items add about 30 seconds.

**RC-1. The valley lights in a wave, and the rings wait (28 and 29).**
- Where: `levels/5-crisis-command/level.js`, `toTower()` and `lampRun()`.
- Now: five lamps come on with five rising notes, each window lights with a beep, and a yellow ring appears round each place as its window lights and stays over the view.
- Change: in the tower, a breath of 0.8 seconds comes first, and one great switch on the desk is the next press. On the press, `sfx('clunk')` plays, and the five road lamps and then the twelve windows light in one wave over 2.4 seconds, each with its note, ending in a large chord. A window that stays dark stays a quiet gap, with no note. The lit windows are drawn 40 per cent larger and warmer than now. No ring is shown during the wave or for 3 seconds after it; then the rings return, and only the most likely one has the turning outline. After 6 seconds without a press the switch is thrown by itself.
- Shared piece: E6, E5.
- Words: request W-RC-1.
- Proof: standard, two ways; one picture in the middle of the wave with no yellow ring anywhere in it.

**RC-2. The reunion is seen at the height of the child (14).**
- Where: `levels/2-search-drone/level.js`, `familyPlay()`.
- Now: the camera looks down from above while the children run to Maple.
- Change: for `familyPlay()`, the camera stands 0.5 units above the snow, 3 units from Maple, looking at the door. Time slows to a half for 0.8 seconds as Maple leaps. The existing tune waits until the children reach her.
- Shared piece: E6 (`slow`).
- Words: none.
- Proof: before the change is kept, four test pictures of the new view are judged by an independent design agent, because the faces are simple when seen close. If the agent says no, the item is dropped and the view from above stays.

**RC-3. Going lower blows the snow away (12).**
- Where: `levels/2-search-drone/level.js`, `goLower()`.
- Now: a ring round the button fills with a hum.
- Change: while the button is held, a ring of snow of growing radius (from 0.5 to 2 units) runs outwards from the point under the drone once each 0.4 seconds, and the trees within 2 units sway by 5 degrees. When the hold is full, the snow in the air has cleared and the picture is still, so that the child can judge what is seen.
- Shared piece: E4.
- Words: none.
- Proof: standard; the last picture is clear of snow in the air.

**RC-4. The plough throws the snow (1).**
- Where: `levels/0-the-big-snow/level.js`, the ride into the valley.
- Now: the plough drives over the bridge on a clean road.
- Change: a small burst of snow leaves the blade to the side once each 0.3 seconds for the whole ride. While the child holds the mouse button, the blade drops by 0.1 units with `sfx('clunk')` and the bursts are medium. The ride ends by itself as now.
- Shared piece: E4.
- Words: none.
- Proof: standard, two ways.

**RC-5. The chain of reasons breaks or holds (22).**
- Where: `levels/4-override-room/level.js`, the naming of the weak link.
- Now: a link snaps and drops with a clink.
- Change: when the named link is weak, the chain trembles for 0.4 seconds with `sfx('creak')`, the link breaks with a small burst of sparks, and everything that hung from it swings down by 20 degrees and settles. When it holds, the chain pulls straight and a medium chord plays. The weak link is always Tally's.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard, for a link that breaks and one that holds.

**RC-6. A stamped slip sends a vehicle out (26).**
- Where: `levels/5-crisis-command/level.js`, `stamp(k, kind)`.
- Now: a vehicle's hum is heard.
- Change: when a slip is stamped, the garage door seen from the window rolls up in 0.4 seconds, its light falls on the yard, and the vehicle of that slip drives out past the window in 1 second. If slips are stamped quickly, the vehicles leave one after another, 0.5 seconds apart.
- Shared piece: E1.
- Words: none.
- Proof: standard, with three slips stamped quickly.

**RC-7. Every tree has a load of snow to drop (33).**
- Where: `valley/alive.js`.
- Now: a click gives a "flump" and a small shake.
- Change: a clicked tree answers as the `snow` material, and stays green until the level is opened again. Every fifth tree in the order of `valley/alive.js`'s own list also sends one bird up; it is always the same trees.
- Shared piece: E9, E4.
- Words: none.
- Proof: standard.

**RC-8. Repair: the crew photograph is white.** In `levels/7-command-centre/level.js`, at the flash, the sheet in the recorded picture (`025-L7-photograph.jpg`) is almost entirely white. The builder makes the photograph come up out of plain paper in 1.2 seconds, by its opacity, and limits the flash before it to a rise of the room's light of 0.2 seconds that never covers the picture with a white sheet. The proof is three pictures 0.4 seconds apart, of which the last shows every face.

**RC-9. Repair: reduced motion.** The new work goes through the shared pieces.

**Left for later.** The ten empty seconds filled with the rescue (6) are Large. The pieces that plough through snow on the table (17) and the heat picture that sweeps across (13) are Design. The telescope that is soft and then sharp (3) is in part 4.

### 2.12 Rocket Base

The items add about 30 seconds.

**RB-1. The plunger is pushed down and held (1).**
- Where: `levels/0-opening/level.js`, `pressDown()`.
- Now: one click squashes the plunger for a fifth of a second.
- Change: the plunger is held: it sinks as the hold fills over 1 second, the foam rocket trembles on its stand, and at the bottom the rocket leaves with the existing "pomp" and a ring of dust on the grass. A plain click does the same in 0.6 seconds. The flight is the same however long the child holds.
- Shared piece: E3 (`hold`), E4.
- Words: none.
- Proof: standard, two ways; the four flights are the same by hold and by click.

**RB-2. The child holds the launch key (28).**
- Where: `levels/5-t-minus-60/level.js`, the last ten seconds before `liftOff()`.
- Now: the count runs with beeps, steam comes from six and flame from three.
- Change: at five, one key on the desk becomes the next press. While the child holds it, `hum` rises with the count. The count runs to zero and `liftOff()` follows whether the child holds, lets go or does nothing; if the key is not held at three, Wen's hand holds it. Nothing is lost by any of the three.
- Shared piece: E3 (`hold`).
- Words: request W-RB-1.
- Proof: standard, three ways; the lift-off is the same in each.

**RB-3. The light comes first and the sound after (29).**
- Where: `levels/5-t-minus-60/level.js`, `liftOff()`, in the view from the lawn.
- Now: the plume, the shaking and the sound begin together.
- Change: on the lawn, the plume and the level's own light rise first for 1 second in silence, and the shadows lengthen. Then the roar begins, the coats flap, and a jolt of 3 pixels plays. No white sheet covers the picture at any moment.
- Shared piece: E6.
- Words: none.
- Proof: standard; the rocket and the people are sharp in every picture.

**RB-4. The shaking grows, the rings step back, and then there is silence (12 and 13).**
- Where: `levels/2-shake-test/level.js`, `runShake()` and `longLaunch()`.
- Now: the table moves and drums sound for five seconds, with the yellow rings for looking still round the rocket.
- Change: while the table shakes, the rings for looking are hidden, and they return when it stops. The shake is played in three steps of rising strength, with a jolt of 1, 2 and 3 pixels at the strongest setting only. After the last beat, a breath of 1 second follows in which one washer spins and settles with `sfx('clink')`. What breaks and what holds is decided by `base/shake-model.js` as now.
- Shared piece: E6.
- Words: none.
- Proof: standard; a picture during the shake has no ring in it.

**RB-5. Full power is felt in the room (6).**
- Where: `levels/1-engine-fire/level.js`, the first burn.
- Now: the lever clunks, the flame shows and the gauges quiver.
- Change: as the lever rises, `hum` rises with it, the mugs on the shelf move 2 pixels at each step, and at full power a jolt of 2 pixels plays once. The jolt stops before the gauges are to be read.
- Shared piece: E1, E6.
- Words: none.
- Proof: standard; the gauges are readable in the picture after.

**RB-6. Each ring is a gate of light and a note (18).**
- Where: `levels/3-navigation-malfunction/level.js`, `flight()`.
- Now: a chime sounds and the ring vanishes at the window.
- Change: each ring the rocket passes through plays the next note of one scale and sends a small burst of sparks past the edge of the window. Twelve rings in a row end with a medium chord; a flight that misses rings simply does not finish the row. The compass stays clear of sparks.
- Shared piece: E1 (`scale`), E4.
- Words: none.
- Proof: standard.

**RB-7. Repair: reduced motion.** The new work goes through the shared pieces, and the existing `VIEW.shake` calls in levels 0, 1, 2, 4, 5 and 6 are wrapped in `reduced()` so that they do nothing under the setting.

**Left for later.** The flight home flown by the child (17) is Large. The camera that chases the foam rocket (2) and the escape that is ridden (25) are Design, because each is a new camera path.

### 2.13 Space Station

The items add about 35 seconds.

**SS-1. The child turns the bolt (11).**
- Where: `levels/2-spacewalk-fix/level.js`, the job with the bolts.
- Now: a tool is chosen on a card and Bobbin turns the bolt.
- Change: after the tool is chosen, the bolt's head is the next press. With the right tool, the child turns it three quarter-turns, with `sfx('ratchet')` at each, and the bolt floats free. With a wrong tool, the tool slides off at the first quarter with `sfx('squeak')` and the bolt stays, exactly as the level now shows a wrong tool. A plain click on the bolt, or 5 seconds without a press, lets Bobbin turn it as now.
- Shared piece: E3 (`turn`, `turns: 0.75`).
- Words: request W-SS-1.
- Proof: standard, three ways, with the right tool and a wrong one.

**SS-2. A perfect catch is a different event (5).**
- Where: `levels/1-cargo-catch/level.js`, `caught(by, q, cm)`.
- Now: the claw closes and the marks flash for a quarter of a second.
- Change: when the two marks are within the distance the level already calls steady (`Q.steady`), time slows to a third for 0.2 seconds, one pulse runs round the claw's fingers, and `sfx('clunk')` plays. Any other catch holds as now, and the crate swings by 6 degrees and settles. No word or figure grades the catch.
- Shared piece: E6 (`slow`), E5 (`pulse`).
- Words: none.
- Proof: standard, for a steady catch and an edge catch.

**SS-3. The array wakes (14).**
- Where: `levels/2-spacewalk-fix/level.js`, the end of the repair.
- Now: the work is done and the words come.
- Change: before the words, the array turns 20 degrees to the sun in 1.5 seconds, and the station's windows light in a wave along its length with a medium chord.
- Shared piece: E5.
- Words: none.
- Proof: standard.

**SS-4. The latching is worth the wait (18).**
- Where: `levels/3-docking-duel/level.js`, the moment of docking.
- Now: a hush, then the latches, and the wings open.
- Change: the twelve latches close in a wave round the ring in 1.2 seconds, each with its note and its lamp, ending in a medium chord, with one jolt of 2 pixels at the first touch.
- Shared piece: E5, E6.
- Words: none.
- Proof: standard.

**SS-5. The sample leans towards the tool (19).**
- Where: `levels/4-mystery-sample/level.js`, `play()`, for the magnet test.
- Now: each test runs by itself for about two seconds.
- Change: for the magnet test, the child carries the magnet with light weight. The grains lean towards it by an angle that grows as it comes within 1.5 units, and within 0.3 units the test finishes as `play()` finishes it now; a sample that is not magnetic does not move at all. A plain click on the tool runs `play()` as now. The card fills only when the test is finished.
- Shared piece: E2.
- Words: none.
- Proof: standard, two ways, with a magnetic sample and one that is not.

**SS-6. The lights come on along the Garden (29, without the new camera).**
- Where: `levels/6-station-expansion-day/level.js`, `lit()`.
- Now: the hose fills for eight seconds, then a cut to the crew inside the lit Garden, and the tune.
- Change: before the cut, the Garden's lamps come on in a wave from its far end over 1.6 seconds, seen from outside, with a medium chord. The cut and the tune follow as now.
- Shared piece: E5.
- Words: none.
- Proof: standard.

**SS-7. The station answers when it is touched (32).**
- Where: `station/alive.js`.
- Now: a touched thing lifts by five centimetres with a tick.
- Change: things that are only alive answer as the `weightless` material. Nothing that can be pressed drifts.
- Shared piece: E9.
- Words: none.
- Proof: standard.

**Left for later.** Swift seen in the window (15) is Large. The first step outside (10) and the slide through the Garden's window (the rest of 29) are Design, because each is a new camera path that needs test pictures. The Garden carried by hand (27) is Design: it must be shown that it cannot touch the station.

### 2.14 Mars Landing

The items add about 35 seconds.

**ML-1. The child lowers Petrel the last metre (27).**
- Where: `levels/6-touchdown/level.js`, `ringPress` and `touch(fuelling, onDown)`.
- Now: a press on the ring starts `touch()`, which lowers the craft in five seconds by itself.
- Change: after the press on the ring, the craft's height in `touch()` follows a hold: while the button is held the craft sinks at the speed it sinks now, and while it is not held the craft hovers. The four feelers touch with four notes of one scale. If the child has not pressed for 4 seconds, Zara brings her down as now. The landing is the same in every case.
- Shared piece: E3 (`hold`, `sec: 5`, `idle: 4`), E1.
- Words: request W-ML-1.
- Proof: standard, two ways (hold with one pause, do nothing).

**ML-2. The dust hits the ground and rolls away (28).**
- Where: `levels/6-touchdown/level.js`, `touch()`, at `sfx('feet')`.
- Now: the dust thickens as the craft comes down.
- Change: at the touch, a ring of dust of radius 6 runs out over the plain in 1.2 seconds, a jolt of 3 pixels plays once, and the legs settle with `land()`. The four seconds of quiet that follow are unchanged.
- Shared piece: E4, E6, E2.
- Words: none.
- Proof: standard.

**ML-3. The small landing in Terrain Trainer is a real test (6).**
- Where: `levels/1-terrain-trainer/level.js`, `judge()`.
- Now: the small lander drops on a side view with a thud or a creak.
- Change: on good ground it lands with `land()` and a small burst of dust at each foot. On a slope it leans 10 degrees, slides 0.3 units with `sfx('crumble')` and stops. On rocks it rocks twice by 6 degrees. The tick or the cross appears 0.4 seconds after it is still.
- Shared piece: E2, E4.
- Words: none.
- Proof: standard, for the three kinds of ground.

**ML-4. The Bouncer's bounces (17).**
- Where: `levels/3-sensor-fusion/level.js`, the landing of the Bouncer.
- Now: it bounces in a small window with puffs and a chime.
- Change: each bounce squashes the Bouncer to 70 per cent on contact, sends a small burst of dust, and plays a note one step lower than the last. The number and height of the bounces are as the level has them now.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard.

**ML-5. The flag is pulled up (30).**
- Where: `levels/6-touchdown/level.js`, the planting of the child's flag.
- Now: Tomas plants it and it rises.
- Change: the flag's cord is the next press and is pulled down to raise the flag. At the top the flag hangs open on its bar. A plain click, or 5 seconds without a press, raises it as now. The music that begins here is in section 2.19.
- Shared piece: E3 (`pull`).
- Words: none.
- Proof: standard, three ways.

**ML-6. The first boot is seen from the ground (29).**
- Where: `levels/6-touchdown/level.js`, the first step.
- Now: it is seen from in front, with a footprint.
- Change: for the first boot only, the camera stands 0.15 units above the ground, 1.2 units from the foot of the ladder. A small burst of dust rises and falls straight down. The picture then returns to the present view.
- Shared piece: E4.
- Words: none.
- Proof: two test pictures are judged by an independent design agent before the change is kept; if the agent says no, the present view stays.

**Left for later.** The stick in Final Descent (23), the fall seen through the window in Sensor Fusion (14) and Petrel leaning through the storm (18) are Large. The wall of dust (19) is Design. Dawdle's driving (31) waits for a round on the creative play.

### 2.15 Mars Base

The items add about 30 seconds.

**MB-1. Carried things have weight, and every place pulls (1 and 2).**
- Where: `levels/kit/kit.js`, `K.draggable`, and `holdAt` in `levels/1-sensor-hunt/level.js`.
- Now: the thing is put at the pointer in every frame, and the nearest place is found only on release.
- Change: both pass the pointer to the carry piece with normal weight, with every place that could take the thing as `places`. On release the thing lands with `land()` and the existing `clip` sound. The place is found from the pointer, as now.
- Shared piece: E2.
- Words: none.
- Proof: standard, in Sensor Hunt and in one level that uses `K.draggable`.

**MB-2. A pulse runs through the chain when a stage is mended (3).**
- Where: `hab/chain.js` and its use in `levels/4-fault-chase/` and `levels/5-life-support-crisis/`.
- Now: the gauge's figure changes, a tone sounds and Emeka cheers.
- Change: when a stage is mended, one pulse in the system's own colour runs from that stage along the line to the machine at the end in 1.5 seconds, each stage it passes plays the next note, and the machine at the end starts as now.
- Shared piece: E5 (`pulse`).
- Words: none.
- Proof: standard; the storm clock's time is the same with and without the pulse.

**MB-3. A stamp that stamps (26).**
- Where: `levels/kit/chase.js`.
- Now: the mark is put on the tile with a `stamp` sound.
- Change: the stamp rises 20 pixels, comes down in 0.1 seconds, lands with `land()`, and the other tiles hop by 2 pixels.
- Shared piece: E2.
- Words: none.
- Proof: standard.

**MB-4. The brush, taken further (34).**
- Where: `levels/6-one-cause/level.js`, `brush` and `glass`.
- Now: the dust is wiped along the mouse's path and the figure climbs.
- Change: each stroke sends a small burst of dust in the direction of the stroke, and `sfx('rustle')` plays at a pitch that rises with the speed of the stroke. When the last patch is cleaned a small chord plays. The plain click that cleans the glass works as now.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard, two ways.

**MB-5. The quiet after the storm (33).**
- Where: `levels/5-life-support-crisis/level.js`, `win` and `recovery`.
- Now: the crew cheer, the lamps flicker for three seconds, and a sheet of results covers the picture.
- Change: when the third system is mended, the storm's `hiss` falls to nothing over 1.5 seconds, a breath of 1 second follows, the rooms light in a wave, and the sheet of results comes after 4 seconds in all or at the child's first press, whichever is sooner.
- Shared piece: E6, E5.
- Words: none.
- Proof: standard, two ways (wait, press).

**MB-6. The storm grows and answers the repairs (30).**
- Where: `levels/5-life-support-crisis/level.js`, `hiss.level(0.5)`, and `levels/kit/storm.js`.
- Now: the storm stays at one loudness.
- Change: the storm's loudness is 0.35, 0.5 and 0.65 in the three thirds of the level's clock. Each time a system is mended it falls by 0.15 and the room that system serves stops trembling. The clock, its "Pause" and what counts as mended are unchanged, and nothing flashes.
- Shared piece: E1.
- Words: none.
- Proof: standard.

**MB-7. Rooms that land in the studio (38).**
- Where: `levels/7-mars-base-studio/`.
- Now: a room is placed with the sounds `drop` and `click`.
- Change: a placed room lands with `land()` and a ring of dust of radius 1, and its windows light 0.3 seconds later. The next room may be picked up at once.
- Shared piece: E2, E4.
- Words: none.
- Proof: standard, with three rooms placed quickly.

**MB-8. Repair: reduced motion.** The new work goes through the shared pieces.

**Left for later.** The day run in the whole picture (23) is Large. The tester that trembles in the hand (12) and the warm shape pulled through the chain (11) are Design.

### 2.16 Mars Farm

The items add about 25 seconds.

**MF-1. The dials reach the room while they turn (9).**
- Where: `levels/1-greenhouse-tuner/level.js`, `setCare`, with the flow, the lamp and the heater in `dome/`.
- Now: the water, the light and the heat take a new setting in whole steps.
- Change: while a dial is turned, the stream's width, the lamp's strength and the heater's ripple follow the dial's angle continuously, and `hum` follows it. The plants wait for the existing "Grow for ten sols", and the setting the level records is the whole step, as now.
- Shared piece: E1.
- Words: none.
- Proof: standard; a picture with a dial between two steps.

**MF-2. Growing that can be watched (10).**
- Where: `levels/1-greenhouse-tuner/level.js`, `growTen`.
- Now: the plants are redrawn larger as the light passes once for each sol.
- Change: for the four plants in front, each step of growth goes 6 per cent too far and settles, and each plant that is healthy at that sol plays the next note of one scale, so that a healthy rack ends on a medium chord and a sick one stops short. The length of `growTen` is unchanged.
- Shared piece: E1 (`scale`).
- Words: none.
- Proof: standard, for a healthy rack and a sick one.

**MF-3. A longer breath before the giant tomato falls open (17).**
- Where: `levels/2-biggest-tomato-challenge/level.js`, `cut`.
- Now: the tomato is replaced by two halves with a splash.
- Change: Pilar's knife touches the skin, a breath of 0.6 seconds follows, and then the halves fall as now, with a medium burst of drops over the edge of the trolley.
- Shared piece: E6, E4.
- Words: none.
- Proof: standard.

**MF-4. Plants that move like plants (1).**
- Where: `dome/plants.js` and `dome/alive.js`.
- Now: a plant under the pointer gives the same small lift and tick as every toy.
- Change: the plant under the pointer answers as the `plant` material. Only that one plant moves.
- Shared piece: E9.
- Words: none.
- Proof: standard.

**MF-5. Beads that drop, bounce and ring (23).**
- Where: `levels/4-reward-remix/level.js`, `drop`.
- Now: the bead falls down the rod in a fifth of a second with a `bead` sound.
- Change: the bead lands with `land()` and bounces once by 15 per cent of its size, and each bead on a rod plays one step higher than the last.
- Shared piece: E2, E1.
- Words: none.
- Proof: standard.

**MF-6. The wall of dust arrives (31).**
- Where: `levels/6-storm-season/level.js`, `run`.
- Now: the wall crosses the window in three seconds with streaks and wind.
- Change: 1 second before the wall, the cups on the table tremble by 1 pixel. As it arrives, small bursts of dust strike the window once each 0.4 seconds, and the lamps sway by 4 degrees. Nothing flashes.
- Shared piece: E4.
- Words: none.
- Proof: standard.

**MF-7. Every plant has its own entrance in the studio (34).**
- Where: `levels/7-greenhouse-studio/level.js`, `drop`.
- Now: the plant's own note plays and it falls a short way.
- Change: the pot lands with `land()` and a ring of soil of radius 0.4, and the plant grows from the pot in 0.3 seconds with a small overshoot. The plant's own note is unchanged.
- Shared piece: E2, E4.
- Words: none.
- Proof: standard.

**MF-8. Repair: reduced motion.** The new work goes through the shared pieces.

**Left for later.** The ghost of Dibber that acts out its logbook (20) is Large. Searching by torchlight (19) is Design, because it changes when the rings can be seen. Farm work during the long trial (26) is Design, because it must not look like a task.

### 2.17 Mars Signal Crisis

The items add about 20 seconds.

**MS-1. Messages that feel alive (1).**
- Where: `ridge/beads.js`, with `ping` in `ridge/ridge-sound.js`.
- Now: a message is a small bead that slides along its beam at an even speed.
- Change: the bead stretches by 30 per cent as it leaves and squashes by 20 per cent as it arrives, draws a tail of 0.25 units in its own colour, and the mast that receives it sways by 2 degrees. Its speed along the beam and its time of arrival are unchanged.
- Shared piece: E5 (the look of `pulse`, applied in `ridge/beads.js`).
- Words: none.
- Proof: standard, with eight beads at once still readable.

**MS-2. The meeting point (18).**
- Where: `levels/2-rover-rescue/level.js` and `scene.js`.
- Now: the bead travels, and the bead and the rover meet.
- Change: after the message has been sent, when the bead is within the last fifth of its way, a breath begins and lasts until the meeting. At the meeting the rover stops with a small burst of dust in front of its wheels, and a medium chord plays. Where they meet is decided by `ridge/rover-model.js` as now.
- Shared piece: E6, E4.
- Words: none.
- Proof: standard.

**MS-3. Success that can be seen (4).**
- Where: each level's result with a tick, through one new function in `ridge/`.
- Now: a tick appears and two beeps play.
- Change: a breath of 0.5 seconds comes before the tick. Then a wash of light spreads on the ground from the place the child put right, and each mast it reaches lights its lamp. The wash is a disc on the ground and not a ring.
- Shared piece: E6, E5.
- Words: none.
- Proof: standard, in Signal Chase and in one other level.

**MS-4. The test in Signal Chase builds up (14).**
- Where: `levels/1-signal-chase/level.js`, `play`.
- Now: beads spread from the flag for five and a half seconds with a note at each place.
- Change: the places answer with the rising notes of one scale. The last place waits 0.5 seconds longer before it answers. When all eleven are right, a medium chord plays and the table's own light rises by 10 per cent for 1 second. The second try stays at double speed.
- Shared piece: E1 (`scale`).
- Words: none.
- Proof: standard.

**MS-5. The levers are heavy and drop into their notches (30).**
- Where: `levels/5-colony-blackout/level.js`, the levers.
- Now: a click or a drag moves a lever with a `lever` sound.
- Change: each lever is pulled with its three notches, and drops into the nearest with `sfx('clunk')`. A click on a notch works as now. The level's night model reads the notch, as now.
- Shared piece: E3 (`pull` with `notches`).
- Words: none.
- Proof: standard, two ways.

**MS-6. The three shapes sing (8, the opening only).**
- Where: `levels/0-opening/level.js`, `shape`.
- Now: each shape is drawn with the sound of a pen.
- Change: each of the three shapes also plays its own note (steps 0, 2 and 4 of the scale), so that the child's pattern is a tune of three notes. The tune is never needed to answer anything.
- Shared piece: E1.
- Words: none.
- Proof: standard.

**MS-7. Weight in carried things (3).**
- Where: the drags of the flag, the stamp, the field dish and the cards, in the levels that have them.
- Now: each follows the pointer exactly.
- Change: each is carried with normal weight (the flag and the cards with light weight) and lands with `land()`. The point that decides where it lands stays the pointer.
- Shared piece: E2.
- Words: none.
- Proof: standard, in two levels.

**MS-8. A network that plays music (40).**
- Where: `levels/7-network-builder/net.js`.
- Now: signals run with the colour and the tune the child chose.
- Change: each kind of piece plays one fixed step of the same scale as a signal passes through it. No more than three notes sound at once; a fourth is left out.
- Shared piece: E1.
- Words: none.
- Proof: standard.

**Left for later.** Results played in the real window in False Orders (28) and the meeting with Old Echo (36) are Large. The child's tune carried through the later levels (the rest of 8) is Design.

### 2.18 Mars Mayor

The items add about 30 seconds.

**MM-1. Power that can be seen (16).**
- Where: `levels/2-city-crisis/level.js`, the setting down of a block, with `homes` and `lamps` in `city/city.js`.
- Now: the block sits on its plate, and the city changes only when time runs.
- Change: when a block is set on a place, that neighbourhood's windows light in a wave over 0.8 seconds with their notes; when the block is taken away they go out in 0.4 seconds. This shows what the power reaches. What the day brings is decided when time runs, as now.
- Shared piece: E5.
- Words: none.
- Proof: standard; the day's result for the same blocks is unchanged.

**MM-2. Buildings arrive with joy (37).**
- Where: `levels/7-my-mars-city/level.js` (`drop1`) and `settlement.js` (`sync`).
- Now: the finished building is in its place at once with the same `plate` sound for every piece, and a piece dropped in a wrong place goes back to the tray.
- Change: a placed piece grows from 60 per cent to its full height in 0.3 seconds with a small overshoot, lands with `land()` and a ring of dust of radius 0.6, and plays a sound by its kind (`knock` for a home, `puff` for a dome, `creak` for a mast, `rustle` for a tree). A piece let go where it cannot stand stays in the hand. The next piece may be placed while the last is still growing.
- Shared piece: E2, E4, E1.
- Words: none.
- Proof: standard, with three pieces placed quickly and one refused.

**MM-3. Every choice runs through the city (1).**
- Where: `city/machines.js`, `tubeLine`, and one new function in `city/` that each level calls before its result film.
- Now: the picture cuts to another place, where the result plays as a film.
- Change: before the cut, one pulse runs down the teal tube from the desk in 1 second. From the fourth decision of a level on, it takes 0.5 seconds.
- Shared piece: E5 (`pulse`).
- Words: none.
- Proof: standard, in Mayor for a Day.

**MM-4. A card can be flicked into its tray (10).**
- Where: `levels/1-mayor-for-a-day/level.js`, the card held over the trays.
- Now: the card follows the hand, the tray under it lifts, and on release the card slides in.
- Change: the card is carried with light weight. A card let go within 60 pixels of a tray is drawn into that tray. A card let go while moving faster than 700 pixels a second goes to the tray that its line of travel meets, and if that line meets no tray it comes back to the hand. In every case the card lands with `sfx('slap')` and the papers in the tray hop. A card let go slowly between two trays glides back to the desk, as now. No card is ever filed in a tray that the child did not aim at.
- Shared piece: E2.
- Words: none.
- Proof: standard, with a slow drop, a flick at a tray and a flick at no tray.

**MM-5. The lever winds the morning back (27).**
- Where: `levels/4-goes-too-far/level.js`, `pull`.
- Now: the arm turns with two sounds, waits half a second and shows the square.
- Change: the lever is pulled down by hand. During the pull, the beads on Abacus's front run and the room's lamp falls by 10 per cent. A plain click works as now, and from the third pull on the wait is 0.25 seconds.
- Shared piece: E3 (`pull`).
- Words: none.
- Proof: standard, two ways.

**MM-6. Water comes back as water (28).**
- Where: `levels/4-goes-too-far/level.js`, `set`.
- Now: each thing changes in turn with its own sound.
- Change: when the fountain, a tap or a sprinkler comes back, a small burst of drops (12 at most) rises from it, `sfx('splash')` plays at half gain, and the fountain rises once to 130 per cent of its height.
- Shared piece: E4, E1.
- Words: none.
- Proof: standard.

**MM-7. Abacus wakes and looks at its maker (32).**
- Where: `levels/5-build-2-0/level.js`, `turnOn`.
- Now: the cap goes on, there is a wait, and the square is shown with five runners.
- Change: after the cap, a breath of 0.6 seconds comes with the room's light down by 12 per cent. The beads light row by row with the rising notes of one scale, the eye opens in 0.5 seconds and turns to the camera, and the five runners raise an arm in a wave with a medium chord.
- Shared piece: E6, E1, E5.
- Words: none.
- Proof: standard.

**MM-8. Repair: the slip over the plate in City Crisis.** In `levels/2-city-crisis/`, the slip about a discovery covers one of the round plates for a moment. The builder moves the slip's place so that it clears every plate at 1280 by 720 and at 1366 by 768, and proves it with a picture at each size at the moment the slip shows.

**MM-9. Repair: reduced motion.** The new work goes through the shared pieces.

**Left for later.** The storm that arrives and the real storm as a finale (15 and 19) are Design. Rules fitted into the machine as parts (30) and neighbours that belong together (38) are Large.

### 2.19 Music in every game

Every game's music is carried out with E7 and the beds of E1. Nothing here needs a recording that does not exist: each game keeps the pieces it plays now, and gains the dip, the moods, the layers and the stages. The owner's choice of "Music off" silences all of it.

#### What every game does

Each game's builder makes these four changes, in the game's own `game/game.js` and levels.

- **MU-a. Music through the hour.** In `game/game.js`, where the game now calls `playPiece()` for its map and for a level, it also calls `stage(n)`. On the game's map and inside a level, n is 1 while no level or one level is finished, 2 while two or three are finished, and 3 from four finished levels on. The opening of a game is stage 0 until the child's first press that starts the story, so that every game begins as if its music were coming from a little way off, and opens out.
- **MU-b. A dip before every test.** Each test, trial or run that the child starts begins with `breath()`, which lowers the music and brings it back. Many items in sections 2.0 to 2.18 already place a breath; where a level's test has none, the builder adds `breath({ sec: 0.4 })` at its start.
- **MU-c. A lift after a good result.** After the best result of a level (the same condition under which the level now plays its happiest sound), the level sends `{ mood: 'bright' }` for 6 seconds and then lets the stage return. Any other result sends nothing, so no result is ever marked by music as poor.
- **MU-d. The closing.** The game's closing and its reward play at stage 3 whatever has gone before, and the reveal of the postcard begins with a dip of 0.5 seconds.

The proof for music is by script and by ear. The script reads `loudness()` and `playing()` of `game/music.js` (both exist for checking) and a new checking function `state()` that E7's builder adds, which gives the mood, the layers and the stage; it prints them at each named moment. A person must still listen to each game once, because the cloud machine has no loudspeaker.

#### What each game does besides, and what a new recording could add

For each game, the first sentence gives what is built now in addition to MU-a to MU-d. The second gives the recording that would make it better, with its mood, length and tempo, for the owner to choose a source. No recording is needed for the first sentence.

- **Start Here.** The bed `birds` plays under the park, and the music falls to the mood `low` while the child turns the sun. A recording would help little here; none is asked for.
- **Eco Town.** Each level's own piece stays; the storm in Land plays in the mood `far` with the bed `rain`, the cold night in Homes in the mood `thin`, and in School each friend who joins the walking bus turns on one layer in the order `pulse`, `shaker`, `drone`, `bells`, so that the whole line walks in time (report proposal 32). A recording that would help: one warm town theme in three matching versions (sparse, middle, full), calm and hopeful, 90 seconds each and able to loop, about 96 beats a minute.
- **Community Planners.** The game keeps its own beds; the music falls away in the second before each film, stays in the mood `low` under it, and the good Saturday (CP-5) is played at stage 3. A recording that would help: a neighbourhood tune for a small band (guitar, clarinet, hand drum), friendly, 90 seconds, about 104 beats a minute.
- **City Streets.** The music is in the mood `far` while the street is full of cars, moves to `low` after the first change the child keeps, to `full` after the street test is passed, and to `bright` at the opening of the district (report proposal 31). A recording that would help: a light city piece with a walking bass, 2 minutes, about 110 beats a minute.
- **Sky Routes.** The music is in the mood `thin` while the child flies in the Pilot Licence, with the drone's own hum carrying the tune's place; the emergency flight in Make Way plays with the layer `pulse` alone and the piece dipped to 20 per cent; the end of Thirty in the Sky (SR-5) is stage 3. A recording that would help: an airy piece with a slow rise, 2 minutes, about 84 beats a minute, and a 20-second flourish for the night show.
- **Robot Farm.** The bed `birds` plays in the yard; the piece falls to `low` while the child thinks at the book and the table, and rises for a run of the belt. A recording that would help: a farmyard tune (banjo or ukulele, whistling), cheerful and unhurried, 90 seconds, about 100 beats a minute.
- **Wildlife Detective.** Levels 1 to 6 keep the sounds of the place and no music, as now, until the animals come home (WD-6): there `summer-sunday` begins from silence in the mood `far` and opens to `full` over 6 seconds, the first music of the whole level. A recording that would help most of all the games: a tender river theme for a few instruments (piano, a low flute), 60 seconds for the homecoming and a 2-minute quiet version for the dawn, about 72 beats a minute.
- **Power City.** In Grid Balancer the layers `shaker` and `bells` play while the beam is level and fall away, one after the other, as it tips, so that balance is heard as well as seen, with the beam still there for a child who does not listen (report proposal 22, the music only). In the blackout the music dips to silence as the lights go out (PC-1), and each place the child brings back at dawn (PC-2) turns on one layer, in the order `pulse`, `drone`, `shaker`, `bells`. A recording that would help: an evening city piece in four separate parts that fit together (bass, chords, rhythm, melody), 60 seconds each and able to loop, about 92 beats a minute.
- **Festival Frenzy.** The bed `crowd` plays on the meadow; each of the three switches of the finale (FF-3) turns on one layer, and the emblem is stage 3. A recording that would help: a festival headliner piece that builds, 60 seconds, about 120 beats a minute, and a 4-second recorded cheer of a crowd of children and families.
- **Impossible Inventions.** The music dips to silence for the drum roll of the prize (II-4) and returns at stage 3 with the rosette. A recording that would help: a comic workshop tune (tuba, toy piano), 90 seconds, about 112 beats a minute, a real 2-second drum roll with a cymbal, and a short recorded cheer.
- **Operation Surprise.** In Cake Smuggler the piece falls to the mood `thin` while Juno stands still, the layer `pulse` plays while she walks, and the music dips to 15 per cent while the camera's cone is within one tile of her (report proposal 10). In the Sun Room the music is silent from the dark until the shout, and returns at stage 3 with OS-2. A recording that would help: a tiptoe piece (plucked strings, soft clarinet) and a party piece on the same tune, 60 seconds each, about 100 and 124 beats a minute.
- **Smart Port.** The bed `harbour` plays on the quay; the music is in the mood `low` during planning and `full` while the port runs; the storm (SP-4) is the mood `thin` with the layer `pulse`; the medicine (SP-3) dips to silence and returns `bright`. A recording that would help: a working harbour piece with a steady pulse, 2 minutes, about 96 beats a minute.
- **Rescue Crew.** The bed `snow` plays in the valley; the music is in the mood `far` through the night of the big snow; the reunion (RC-2) and the lighting of the valley (RC-1) each begin from a dip to silence and return `full`. A recording that would help: one tune in a quiet version (piano alone, 2 minutes, about 70 beats a minute) and a full version (strings added, 60 seconds) for the valley's lights.
- **Rocket Base.** The music dips to 20 per cent whenever an engine or the shake table runs, so that the machine is what is heard; the last ten seconds before lift-off play with the layer `pulse` alone; the music returns at stage 3 when the rocket has cleared the tower. A recording that would help: a launch piece that climbs for 40 seconds to one great chord, about 100 beats a minute.
- **Space Station.** The music stays in the mood `low` through the station, which is quiet on purpose, and dips to silence for the spacewalk's first handle and for the docking's hush; the lit Garden (SS-6) is the first time the piece plays `full`. A recording that would help: a slow, wide piece with long notes, 2 minutes, about 60 beats a minute.
- **Mars Landing.** The practice levels play in the mood `low`; Dust Storm moves to `thin` as the dust comes and to the layer `drone` alone inside it; Final Descent is the layer `pulse` alone with the engine; Touchdown is silent, as now; and the piece plays `full` for the first time when the flag is raised (ML-5), followed by the recorded `jingle.mp3` (report proposal 36, with the existing pieces). A recording that would help: a landing theme heard first as one low line (30 seconds) and then whole (60 seconds), solemn and warm, about 76 beats a minute.
- **Mars Base.** The music is in the mood `low` in the rooms; in Life-support Crisis it is in the mood `thin` with the layer `pulse`, and each system that is mended removes the thinness by a third; the quiet after the storm (MB-5) is silence, and the rooms' wave returns the piece `full`. A recording that would help: a homely base tune (soft synthesiser, kalimba), 90 seconds, about 88 beats a minute.
- **Mars Farm.** The growing in Greenhouse Tuner (MF-2) plays over the piece dipped to 40 per cent, so that the plants' notes are the tune; the storm (MF-6) is the mood `far`. A recording that would help: a light greenhouse tune (marimba, whistling), 90 seconds, about 104 beats a minute.
- **Mars Signal Crisis.** The music is in the mood `thin` through the night; in Rover Rescue it falls to the layer `drone` alone as the message nears the rover (MS-2); the rule at dawn returns the piece `full`. A recording that would help: a mysterious night piece that resolves to a warm morning version, 60 seconds each, about 80 beats a minute.
- **Mars Mayor.** The music is in the mood `low` at the desk; the storm in City Crisis is the mood `thin` with the layer `pulse`; the waking of Abacus (MM-7) is silence and then stage 3. A recording that would help: a civic tune with a small brass band, proud and kind, 90 seconds, about 96 beats a minute.

Every recording above is a wish and not a need. Any that the owner supplies must be free to use and its licence recorded, as the four existing pieces are.

## 3. The order of work

The cloud machine has four processors and plays are slow, so no more than five builders work at once, and each builder runs one browser at a time.

**Batch 0: the shared pieces.** Four builders, who touch different files.
- Builder A writes `engage/base.js`, `engage/sound.js` (E1), `engage/burst.js` (E4), `engage/wave.js` (E5) and `engage/breath.js` (E6).
- Builder B writes `engage/carry.js` (E2), `engage/hand.js` (E3), `engage/toy.js` (E9) and `engage/lamp.js` (E10).
- Builder C changes `explorer/reveal.js` and `explorer/explorer.css` (E8), and adds the one line to `games/ecotown/build.mjs` that copies `engage/`.
- Builder D measures the four pieces, writes `engage/pieces.js`, and changes `game/music.js` (E7). When that is done, builder D checks with the existing games' own checks that a game which calls none of the new functions sounds as before (`loudness()` and `playing()` give the same values at the same moments in Eco Town and City Streets).
- When A and B are done, builder A writes `engage/demo.html` and `engage/README.md` and makes one contact sheet of every piece, with each piece shown also under reduced motion.
- **Gate.** An independent design agent judges the sheet of the demo and the pictures of the reward moment against part 1. No game is started until that agent says the pieces match the numbers. The main session looks at the sheet. The music's layers should be heard once by a person on a machine with a loudspeaker before batch 1, if one is to hand; if not, the games go on and the layers are judged when the owner plays.

**Batch 1.** Start Here, Eco Town, Community Planners, City Streets and Sky Routes.

**Batch 2.** Robot Farm, Wildlife Detective, Power City, Festival Frenzy and Impossible Inventions.

**Batch 3.** Operation Surprise, Smart Port, Rescue Crew, Rocket Base and Space Station.

**Batch 4.** Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor.

**What may be built at the same time.** Every game's builder writes only inside that game's own folders, and no game's folder is used by another game, so any games may be built at the same time. Eco Town's builder is the only one who writes in `levels/`, `trial/` and `game/` (but not `game/music.js`). Three things must not happen at the same time as a batch of games: a change to anything in `engage/`, `explorer/`, `level-kit/` or `game/music.js`; a build of the site (`games/ecotown/build.mjs`), which reads every folder; and a whole play of a game whose builder is still working.

**At the end of each batch.** Each builder makes the game's contact sheet. An independent design agent, who did not build the game, judges each sheet against this plan and writes what must be repaired; the builder repairs it once. Then each game is played whole once at 1280 by 720, two games at a time at most, and the main session looks at the sheets. One build of the site and one whole play of each changed game on the built site come after batch 4. Eco Town is live, so its whole play on the built site is run with the most care, through all six levels, the Mission Debrief, the three questions and the reward. Nothing is released without the owner's word.

**If a shared piece must change after batch 0.** The builder who needs it writes the need in the game's `game/QUESTIONS.md`. The main session gathers these at the end of the batch, a design agent decides, and one builder changes the shared piece between batches, never during one.

## 4. Held for the owner

After the owner's answer about Eco Town and the music, only proposals that would break a rule are held. They are not built.

- **Flashes of lightning** (Eco Town 6, Mars Landing 19, Mars Base 30, Mars Mayor 15). A quick flash over the whole picture is a risk for some children, and larger effects must respect the reduced motion setting. The plan leaves lightning out everywhere. Smart Port's report itself asks for none.
- **The telescope that is soft and then snaps sharp, and breath that mists the glass** (Rescue Crew 3). A soft picture breaks the rule that pictures stay crisp.
- **A white bloom or a white sheet over the picture** (Rocket Base 29 as the report words it; the photographs that develop from a white sheet in Rescue Crew 32 and Impossible Inventions 34). The plan builds the rise of light and the developing picture without ever covering the picture in white (RB-3, RC-8, E8).
- **Things laid over what the child looks at**: the splat that slides down the picture (Impossible Inventions 25) and the magnifying circle that dims the park (Start Here 8).
- **Flinging an act off the stage** (Festival Frenzy 8) is built as FF-1 only if its pictures show the act plainly enjoying it. If the owner would rather no performer is thrown at any speed, FF-1 should be dropped.
- **Proposals that would add more than about two minutes or change how a level is played**: the final challenge of Sky Routes played in the sky (23), the paddled canoe in Wildlife Detective (9), the hook in Smart Port (15), the camera frame in City Streets (4), the stick in Mars Landing (23) and the flight home in Rocket Base (17). Each is its report's first or second choice for its game. Each would need the owner's word that the game may grow or its level may change, and then a design agent's plan with test pictures.

## 5. Words the writer must supply

The builder leaves a marked gap for each of these and writes nothing in it. The writer (the Sonnet 5.5 agent, with `tools/text/prompt.md` and the owner's word rules) supplies each, and the main session checks it. Each sentence must say "click" or "hold", never "tap" or "swipe", and must stay true for a child who uses the plain click.

- **W-SH-1, Start Here, SH-8.** One short sentence from Florence on the success screen, which tells the child that they may look at what happens in the two other places before going on.
- **W-CP-1, Community Planners, CP-3.** The label of one button that the child may hold to make the builders work faster during the building film.
- **W-RF-1, Robot Farm, RF-5.** One short sentence, said by Kit or by Florence, that invites the child to pull out the one big weed that is left.
- **W-OS-1, Operation Surprise, OS-1.** One short sentence from Florence in the dark, which tells the child that they may hold the mouse button to keep everybody hidden until the lamp comes on.
- **W-RC-1, Rescue Crew, RC-1.** One short sentence from Florence in the tower, which asks the child to click the switch and see the valley.
- **W-RB-1, Rocket Base, RB-2.** One short sentence, said by Wen, that invites the child to hold the launch key with him for the last five seconds.
- **W-SS-1, Space Station, SS-1.** One short sentence from Florence that invites the child to turn the bolt with the chosen tool.
- **W-ML-1, Mars Landing, ML-1.** One short sentence from Zara that invites the child to hold the mouse button to lower Petrel, and says that letting go makes her hover.

No other item needs new words, and no item in Eco Town or in the music needs any. Where an item turns a click into something that can also be pulled, turned, rubbed or held, the sentence already on the screen stays true, because the click still works, and the handle's own small rocking movement shows the other way without a word.
