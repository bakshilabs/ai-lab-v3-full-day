# The shared shell of the Mars chapter

This folder gives games 13 to 18 the parts that must be the same in all six: the clocks and gauges, "Pause", the mark and the sounds of a failed try, the postcard with the badge and the stamp, the three choices on a finished mission, attempts, the frame of the creative play, the child's marks and the settlement's crest. `../AGREEMENT.md`, sections 5 and 6, is the rule behind it. A game calls it and changes nothing in it.

`far.js` in this folder is the map builder's; the notes at its top say how to use it.

## What a page needs

The page is a level kit page (`<html data-press-kit>`), and it loads `docs/redesign/ui/tokens.css`, `level-kit/kit.css`, `pressable/pressable.css` and `discovery/discovery.css`. The shell loads its own two style sheets by itself. From `<game>/levels/<n>/` the shell is `../../../mars-chapter/shell/`; from `<game>/game/` it is `../../mars-chapter/shell/`.

| You want | Call | From |
|---|---|---|
| The time of day, or the orbit clock | `clock()` | `figures.js` |
| Time left | `countdown()` | `figures.js` |
| Air, water, fuel, a tank, a measure | `gauge()` | `figures.js` |
| How sure a machine is | `sure()` | `figures.js` |
| "Pause" | `pauseButton()` | `figures.js` |
| The mark of a failed try | `lost()` | `figures.js` |
| The three sounds | `soundLost()`, `soundWon()`, `soundTimeUp()` | `figures.js` |
| A figure on a board or console in the 3D place | `onCanvas()` | `figures.js` |
| Finished levels, the completion, the stamp, a new attempt | `gameRecord()`, `stampEarned()`, `newAttempt()` | `attempt.js` |
| The postcard and the badge | `reveal()` | `rewards.js` |
| The three choices, "Start a new game" | `finishedChoices()`, `askReplay()` | `finished.js` |
| Save, undo, start again and leave in level 7 | `creativeFrame()` | `creative.js` |
| The child's colour on the map of Mars | `mark()`, `marks()` | `marks.js` |
| The invitation of the creative play | `invite()` | `creative.js` |
| The debrief, the questions, the reveal and the farewell in their order, taken up again where the child left | `ending()` | `ending.js` |
| Which page a game opens with, and the "My discoveries" button of its map | `howToOpen()`, `foundButton()` | `opening.js` |
| The settlement's crest | `crest()`, `crestImage()`, `crestBlocks()` | `crest.js` |

`keep.js` and `slip.js` are the shell's own. Do not call them.

Three scripts help a builder. `shoot.mjs` takes a game's reward pictures from its own pages, `part2-check.mjs` compares every sentence of a game's `game/rewards-data.js` with the writers' files, and `part2-play.mjs` proves with the mouse what the shared parts do on a game's own page. The notes at the top of each say how to run it.

## Figures

Every figure takes the same three settings. `into` is the element it goes in, usually `$('view')`. `at` is its place there, any of `{ left, right, top, bottom }` in pixels. `on` is what it stands on: `'picture'` (white with a thin dark edge, the usual one), `'paper'` (dark ink) or `'dark'` (white without an edge, for a dark board). Without `into` you get the element in `.el` and place it yourself.

```js
import { clock, countdown, gauge, sure, pauseButton, lost, soundWon } from '../../../mars-chapter/shell/figures.js';

const c = clock({ value: 16 * 60 + 40, sol: 3, into: view, at: { left: 40, top: 24 } });   // Sol 3 16:40
c.set(17 * 60);                      // minutes since midnight; c.set(420, 4) also changes the sol
const o = clock({ form: 'orbit', value: 0, into: view, at: { left: 40, top: 24 } });       // seconds, 00:00 to 90:00

const left = countdown({ seconds: 45, into: view, at: { right: 40, top: 24 }, onEnd: closeTheWindow });
left.start();                        // it runs by the machine's own clock, never by pictures drawn
left.add(20); left.stop(); left.left;
```

- A level whose own model keeps the time never calls `start()`. It calls `left.set(seconds)` as often as it likes. The red-orange of the last ten seconds, the triangle, the ticks of the last five, the low note and `onEnd` at 0 come by themselves in both ways.
- `form: 'seconds'` shows the figure with the word for seconds, as at the gates of Mars Landing. `sound: false` silences one countdown.
- `size` makes a clock larger on paper, for example `clock({ on: 'paper', size: 58, … })` for the card clock of Mars Mayor. On the picture the figures are never lower than 26 pixels.
- For checking, a game may read an address setting such as `?clock=5` itself and give it as `seconds`.

```js
const air = gauge({ shape: 'air', value: 8, danger: 4, into: view, at: { left: 1040, top: 16 }, height: 82 });   // out of 10
air.set(3);                          // the level moves, the figure counts, and at 4 or under it warns
gauge({ shape: 'fuel', value: 64, max: 100, unit: '%', danger: 30, line: 20, below: '#6d3a5c', into: view, at: { left: 40, top: 160 } });
```

- `shape` is `air`, `heat`, `water`, `power`, `fuel` or `tank`, or SVG text of your own for a box of 24 by 24, in which `"C"` stands for the colour. `colour` changes the level's colour. Never use a yellow.
- `danger` is your plan's own threshold: at that figure or under it the warning shows. `line` draws a line across the glass, `lineShape` puts a small shape beside it, and `below` colours the level under the line. `name` puts words under the figure, `unit` stands right after it, and `height` (82 to 200) and `width` set the size. The figure keeps its size however small the glass is.
- Mars Base has 70 pixels for a gauge at the top right. With `height: 82` the shape, the glass and a figure 22 pixels high fit; 70 is the smallest it goes.
- The glass always stands upright. The horizontal bar of Mars Landing is not made here (see "What the shell does not do").

```js
sure({ name: 'Beady', value: 61, into: view, at: { left: 740, top: 170 } }).set(94);   // the figure counts to its new value in one second
```

`name` must be given, and Florence's name is refused.

```js
const pause = pauseButton({ stops: [left], onPause: () => model.stop(), onResume: () => model.go() });
setTray([pause.el, testButton]);     // it takes the left end by itself. Leave it out of the tray when no clock moves
```

While paused the picture is dimmed and takes no press, and no other button of the band is shown. `stops` holds countdowns that run by `start()`; stop your own model, tweens and loops in `onPause`. `pause.paused` says how it stands.

```js
lost({ text: W.windowClosed, into: resultSheet });   // after the evidence. It also plays the sound; sound: false leaves it out
```

The text is one whole sentence that says what happened. It never states the aim. `on: 'picture'` is for a sentence over the picture. After it, offer exactly one yellow button that tries again, with the class `sun next`.

`onCanvas(ctx, { text: dayText(1000), x, y, size, ink, sand, danger })` paints the same figures on a canvas. `dayText()`, `orbitText()` and the `.text` of a countdown give the text. Set `texture.needsUpdate = true` afterwards. To redraw a board when a countdown changes, use `onTick`.

## Finishing a level, and the end of the mission

```js
import { gameRecord, stampEarned } from '../../../mars-chapter/shell/attempt.js';
const rec = gameRecord('marsfarm');
rec.finish(3);                       // at the end of each level, 0 to 8
rec.done(); rec.has(3); rec.isComplete(); rec.attempt();

// at the end of level 6 only, after its last discovery was awarded:
rec.finish(6); rec.complete(); const stamped = stampEarned('marsfarm', DISCOVERIES);
```

The record is `<prefix>.game.v1 = { done, complete, attempt }`. `stampEarned()` asks the discovery module once in each attempt and keeps the answer in `<prefix>.rewards.v1`, so calling it again later in the closing gives the same answer, and it stays true for ever once it was true.

## The postcard, the badge and the stamp

```js
import { reveal } from '../../../mars-chapter/shell/rewards.js';
reveal({ prefix: 'marsfarm', picture: 'postcard.jpg', title: '…', line: W.celebrate,
  badge: { slug: 'martian-farmer', title: 'Martian Farmer', career: '…', colour: '#2e8b57', draw: (ctx, size) => { /* plain shapes on a square of `size` */ } },
  fact: { title: '…', text: '…', picture: 'fact.jpg' },
  stamped: stampEarned('marsfarm', DISCOVERIES), onDone: nextScene });
```

- `picture` is 14 to 9 (1120 by 720 is sharp) and `fact.picture` is 4 to 3 (800 by 600). Each may be an address, SVG text, a canvas or an image. `badge.colour` is the notched edge. The badge's middle is a circle, so keep the corners of `draw`'s square empty.
- It puts `line` in Florence's band and its own button in the tray, and it writes the rewards. After the last press everything is taken away and `onDone()` is called; the band is yours again, so set it.
- Keep these data in one file of your game (for example `rewards-data.js`), because the joined game needs the same object for "My Discoveries".
- `reveal()` gives back `{ press(), turn(), stage, over, close() }` for a play script.
- Yellow things of your own that stand in the picture with `data-press` are hidden while a sheet of the shell is open. Things in the 3D picture are not: stop your lures and glows first.

## A finished mission, and playing it again

In the joined game, when it opens and `rec.isComplete()` is true:

```js
import { finishedChoices, askReplay } from '../../mars-chapter/shell/finished.js';
finishedChoices({ prefix: 'marsfarm', D: DISCOVERIES, keys: ['marsfarm.quiz.v1'], rewards: REWARD_DATA,
  onCreate: () => openLevel(7), onReplay: () => openLevel(0), onMap: showMap });
```

- `D`, `keys` and `rewards` are needed beyond the agreement's call. "Replay Mission" clears the ledger `D` and every key in `keys`; "My Discoveries" shows the postcard from `rewards`, which is the object you give `reveal()` without `stamped` and `onDone`. The Passport label comes from the prefix.
- `onDiscoveries` is only a notice that the button was pressed. `openBook` replaces the discovery module's own book if your game opens it another way.
- "Start a new game" on your map is `askReplay({ prefix, D, keys, onReplay })`: the same question and the same new attempt.
- A new attempt leaves the rewards, the creative world (`.studio.v1` or `.creative.v1`) and `mars.marks.v1` alone, even if you list them in `keys` by mistake. During it `complete` is false, so your game opens on its map, and `rewards('<prefix>')` from `attempt.js` still says that the mission was once completed.
- `newAttempt()` calls the instruction module's `forget()`, which clears the seen instructions of every game on the device, as the agreement asks.

## The creative play

```js
import { creativeFrame } from '../../../mars-chapter/shell/creative.js';
buildEmptyWorld();                                     // first: this is what "start again" comes back to
const f = creativeFrame({ key: 'marsfarm.studio.v1', read: () => ({ beds, colours }), write: (w) => { beds = w.beds; colours = w.colours; redraw(); }, onLeave: toClosing });
shelf.append(f.undoButton, f.resetButton);             // where your brief puts them
setTray([f.leaveButton]);
f.changed();                                           // after every change the child makes: it saves and can then be undone
```

`read()` gives the whole world as plain data and `write()` builds it from such data at once. Call `changed()` at the end of a change (when a thing is put down, not while it is dragged). The undo button is not shown while there is nothing to take back, and keeps its place. Undo goes back to the start of the visit, and starting again can itself be undone. `f.steps` is how many changes can be undone. Pass `words: { undo, reset, leave, resetAsk, resetYes, resetNo }` if your brief has its own words.

## Marks and the crest

```js
import { mark, marks } from '../../../mars-chapter/shell/marks.js';
mark('mland', { colour: '#1f9e98' }); mark('mland', { place: 'shelf' });      // the two are joined
import { crest, crestImage, crestBlocks } from '../../../mars-chapter/shell/crest.js';
badge.innerHTML = crest(48);                           // SVG text, for a page
ctx.drawImage(await crestImage(256), 0, 0);            // for a texture
wall.add(crestBlocks(THREE, { size: 3 }));             // 3 wide, facing +z, its middle at 0, 0
```

The ids are `station`, `mland`, `mbase`, `mfarm`, `signal` and `mayor`, with the data the agreement lists in section 4.6. On a flag narrower than about 40 pixels in the picture, use the texture and not the blocks.

## Words

`words.js` holds every word, and `NEW-WORDS.md` lists them for the writer. Any call takes `words: { key: '…' }`.

## What the shell does not do

- It has no speaker button, no Passport, no briefing card and no Game 0. The clear place that a brief keeps for a speaker beside the fact is the empty paper under the fact's picture.
- It has no horizontal gauge and no lamps. Mars Landing's bar and Mars Mayor's ten lamps are drawn on things of the place by those games; use `onCanvas()` for their figures, with `danger: true` at the plan's threshold.
- It does not make a part gentler after two failures; the level counts its own failures.

## Checking

`demo.html?view=figures`, `reveal`, `choices`, `creative` or `crest` shows each piece; `&stamped=1` or `0` sets the stamp. The scripts use ports 9530 and 9531.

```
NODE_PATH=$(npm root -g) node shots.mjs            # every picture at 1280 by 720 and 1366 by 768, and two contact sheets in pictures/
NODE_PATH=$(npm root -g) node shots.mjs only=05    # one picture
NODE_PATH=$(npm root -g) node play.mjs             # plays the demo and prints one line for each thing proved
```

`window.demo.F.SOUNDS` in the demo, and `SOUNDS` of `figures.js` in a game, hold the names of the last sounds played, for play scripts.
