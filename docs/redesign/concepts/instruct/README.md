# Instructions the child moves through: the shared module

This folder carries out section 4.3 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`. The rule it serves is section 4.2: no sentence that a child needs is ever replaced by a timer, and words change only when the child presses something ("Next", "Back", or the action the words asked for). Pictures may move and loop while the words wait.

The folder holds these files.

- `instruct.js` is the module. It loads `instruct.css` by itself, so a level only imports the module.
- `instruct.css` is the look of "Back", "Skip the instructions", the row of dots, the teal ring of `point()` and the drawn pointer of `ghost()`.
- `demo.html` is the demonstration page of section 4.5. Every sentence in its band is a sample that never ships (each begins with "Sample"). It is for checking only and is never copied to the site.
- `shots.mjs` takes the pictures of section 4.5 from the demonstration page at 1280 by 720 and runs the 30-second check. Run it with `node docs/redesign/concepts/instruct/shots.mjs` (it serves `docs/redesign` itself). The pictures and `sheet.jpg` are in `pictures/`.
- `NEW-WORDS.md` lists the module's four words for the Sonnet writer.

The module writes no sentence of its own. Its only words are "Next", "Back", "Show me" and "Skip the instructions" (`WORDS` in `instruct.js`), and a game can pass the writer's final words with `words`.

## How a level uses it

The three games (Robot Farm, Wildlife Detective, Power City) all build their levels on the level kit's `shell.js`, so the usual three functions are the kit's own `says`, `setTray` and `btn`. The path from a level's folder is `../../../instruct/instruct.js`.

```js
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { pages, hold, point } from '../../../instruct/instruct.js';

await pages([
  { say: ['One or two sentences.'], show: () => point(element), hide: () => point(null) },
  { say: ['…'], show: () => demo.play(), hide: () => demo.stop() },
  { say: ['…'], tryIt: { ready: () => childHasDoneIt(), showMe: () => demo.play() } },
], { say: says, tray: setTray, button: btn, last: 'Start', seen: 'robotfarm.table.told' });

await hold(['A sentence about what just happened.'], { say: says, tray: setTray, button: btn, next: 'Next' });
```

### `pages(list, opts)`

It shows a run of instruction pages in Florence's band and resolves when the child presses the last page's button. It resolves with `'done'` after the last button, `'skipped'` after "Skip the instructions", and `'cancelled'` after `cancel()` or when a new run is started over this one.

Each page is `{ say, show, hide, tryIt }`. `say` is a list of one or two sentences, of about 30 words at most, about one thing. A run has at most five pages (the module warns in the console when there are more). `show()` runs each time its page appears, also after "Back", and `hide()` runs when the page is left, also by the last button or the skip, so both must be safe to run more than once.

The options are these.

| Option | What it is |
|---|---|
| `say(paragraphs)` | The game's own function that puts Florence's words in the band. It is given one array. |
| `tray(elements)` | The game's own function that puts these elements in the band's tray in place of what was there. |
| `button(label, cls, onPress)` | The game's own function that makes a button and gives it back (the kit's `btn`). |
| `last` | The words on the last page's button, which are the level's own starting words. Without it the last button says "Next". |
| `seen` | A name for this run. When it is given, the device remembers that the run was read to its end, and a later play shows "Skip the instructions" on the first page. |
| `nextClass` | The classes that make the game's main yellow button. The default is `'sun'`. |
| `words` | `{ next, back, showMe, skip }`, to replace the module's four words with the writer's. |

What the tray holds, from left to right: "Skip the instructions" (only on the first page, and only when the run was read before), "Back" (not on the first page), the row of dots (only when there are two pages or more), and "Next", or the `last` words on the last page. "Next" is made by the game's `button` with the class `sun` (and `ins-next`), so each game's own pressable code chooses it as the most likely next press and gives it the turning outline. "Show me" is made by the same `button` with the class `ins-showme` and without `sun`: on a `tryIt` page the most likely next press is the practice thing in the picture, so "Show me" is a still yellow button of the main button's size, marked `data-press-own` and `data-press="quiet"`, with no turning outline and no shine (main session, 12 December 2026). "Back" and "Skip the instructions" are made by the same `button` with the classes `ins-small ins-back` or `ins-small ins-skip`; the module marks them `data-press-own` and `data-press="quiet"`, and `instruct.css` makes them small, still and yellow, with no turning outline and no shine. Every button the module makes also carries `data-instruct` (`next`, `last`, `back`, `skip`, `showme` or `hold`), so that a play script can find it.

While a run shows, the module sets `data-instruct="on"` on the page's body, or `data-instruct="try"` on a `tryIt` page, and takes it away when the run ends.

**A `tryIt` page.** "Next" is not shown until `ready()` is true. In its place stands "Show me", which plays `showMe()` (it may return a promise; the button keeps its place but cannot be seen or pressed while it plays). When `showMe()` has finished, "Next" appears, whether or not the child has done the action. The module asks `ready()` about seven times a second, and the moment it is true, "Next" takes the place of "Show me"; nothing else on the page changes. Once "Next" has appeared on a page it stays, also after "Back" and forward again.

**Seen before.** The device keeps one entry per run name, as `instruct:seen:<seen>` in local storage. A run is remembered when its last button or its skip is pressed. `forget('<seen>')` forgets one run and `forget()` forgets all of them, for a game's "Start a new game". When the device keeps nothing (a private window), the run simply never shows the skip.

**Starting again part-way.** A level that starts again while a run shows calls `cancel()`. The page's `hide()` runs, the ring goes, the body's mark goes, and the run's promise resolves with `'cancelled'`.

### `hold(words, opts)`

It shows one or two sentences in the middle of play and one button, and resolves when the button is pressed. The options are `say`, `tray` and `button` as for `pages()`, `next` for the button's words (default "Next") and `cls` for its classes (default `'sun'`). It does not hold back the picture. It replaces every place where words were shown, a fixed wait followed, and the words were then replaced.

### `point(thing, { pad })`

It draws a teal dashed ring with a slow pulse round the thing a sentence is about. It is teal and dashed, never yellow, because the thing cannot be pressed during an instruction. The ring sits in its own layer over the page and does not take the pointer.

`thing` may be an element (the ring is an oval round it, `pad` pixels outside it, 10 by default), a place in page pixels as `{ x, y, r }` (a circle) or `{ x, y, w, h }` (an oval centred on the place), a function that gives either of these (it is asked again every frame, for a place in a 3D picture that the camera moves past), or a list of these for several rings. `point(null)` takes every ring away. A new call replaces the rings that were there. The ring follows its element if the element moves.

For a place in a three.js picture, a level gives a function that turns the place into page pixels with its own camera, for example `point(() => { const v = spot.clone().project(cam); const r = canvas.getBoundingClientRect(); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, r: 60 }; })`.

### `ghost(steps)` (an optional helper for "Show me")

It draws a pointer (a white arrow with a dark edge) that glides from place to place and shows a press, for the demonstration of a `tryIt` page. Each step is `{ at, ms, press, hold, then, after }`: `at` is an element or a place `{ x, y }` in page pixels (or a function giving one), `ms` is how long the glide takes (700 by default), `press: true` shows a press there with a small teal ring, `hold` is a number of milliseconds to keep the button down (a teal ring fills round the pointer while it is held), `then()` is called at the moment of the press so that the level can make the thing answer as it would to the child, and `after` is a pause after the step (250 by default). It resolves when the pointer has gone, so `showMe: () => ghost([...])` works as it stands. The demonstration must not count as the child's own action: `ready()` should look at what the child did, not at what the picture shows.

## What the picture does while pages show

While the body carries `data-instruct="on"`, a press anywhere in the picture (`#view`) is held back by the module: the click, the pointer's down and up, the double click and the right click never reach the level. The pointer still moves over the picture, so the toys still wobble when the pointer passes over them, but a toy that answers a click does not answer it now. `instruct.css` also takes the pointer cursor away from the picture.

Two things are never held back: the round map button (`.press-corner`), so that the child can always leave the level, and anything a level marks with `data-instruct-free`.

On a `tryIt` page (`data-instruct="try"`), the 3D picture's canvas and anything marked `data-instruct-try` take presses again, and every other thing over the picture is still held back. The module cannot tell one place in the 3D picture from another, so the level makes sure that only its practice thing answers: its other hit boxes give `false` from `can()` while `document.body.dataset.instruct === 'try'`.

How this differs from the plan's words: section 4.3 says that `instruct.css` turns off the pointer for the picture. Turning the pointer off for `#view` with CSS would also stop the toys, which listen to the pointer on the canvas, and would make the round map button dead, while the same section says that the toys still wobble. The module therefore holds back the presses instead and leaves the pointer's movement alone, which gives both things the plan asks for. The design agent should confirm this reading.

## What each game must add

The module cannot change the games' own files, so these changes are for the per-game builders (section 4.4). The three games each have one file that marks what can be pressed, and each needs the same rule added to its "off" test: while pages show, everything outside the band and the round map button is off, and on a `tryIt` page only the practice thing in the picture is pressable.

The rule, written once:

```js
// shared instruction pages (concepts/instruct/): nothing in the picture can be pressed while pages show; on a tryIt page only the practice thing
const instructOff = (el) => { const m = document.body.dataset.instruct; if (!m || el.closest('.band, .press-corner')) return false;
  return m === 'on' || (m === 'try' && !el.closest('[data-instruct-try]')); };
```

1. **Robot Farm, `docs/redesign/concepts/robot-farm/farm/click.js`.** Add `instructOff` above `quiet`, and change the line `const quiet = (el) => !!el.closest('[hidden], .press-corner-menu') || el.classList.contains('used') || el.getAttribute('aria-hidden') === 'true';` so that it ends with `|| instructOff(el);`. Because `pickNext` uses the same test, the "Next" in the band stays the only next press. In `lureLoop`, change the lure's test `can: () => { try { return !!p.can() && seen(p.mesh); } catch (e) { return false; } }` to `can: () => { try { return !!p.can() && seen(p.mesh) && document.body.dataset.instruct !== 'on'; } catch (e) { return false; } }`, so that no yellow ring lies on the ground while pages show.
2. **Wildlife Detective, `docs/redesign/concepts/wildlife-detective/reserve/click.js`.** Add `instructOff` above `offNow`, and change `export const offNow = (el) => el.matches(OFF) || gone(el) || getComputedStyle(el).pointerEvents === 'none';` so that it ends with `|| instructOff(el);`. In `lures()`, change `can: () => stage.cur === S && !!safe(p.can)` to `can: () => stage.cur === S && !!safe(p.can) && document.body.dataset.instruct !== 'on'`. Its `NEXT_ORDER` begins with `.btn.sun`, and "Back" and "Skip the instructions" are not `.btn.sun`, so "Next" is the one next press as it stands.
3. **Power City, `docs/redesign/concepts/power-city/city/click.js`.** Add `instructOff` above `clickLevel`, and in `clickLevel` change `const isOff = (el) => el.matches(OFF_CLASS) || (el.parentElement && el.parentElement.closest(OFF_ROUND)) || getComputedStyle(el).pointerEvents === 'none' || off(el);` so that it ends with `|| instructOff(el);`. `BAND_NEXT` takes the first `.tray .btn.sun`, which is "Next" (or "Show me"), because "Back" and the skip are not `sun`. Power City makes its lures in its own `game.js` and `0-opening/level.js`; where those lures stand during an instruction, their `can()` needs the same `document.body.dataset.instruct !== 'on'`.
4. **Levels whose band functions differ from the kit's.** `pages()` and `hold()` call `say` with one array and `tray` with one array of elements. A level whose own function takes another form passes a small adapter, for example Power City's Blackout Challenge (`const say = (...ps) => …`) passes `say: (ps) => say(...ps)`, and Robot Farm's Crop Doctor (`tray(place, end, row)`) passes `tray: (els) => setTray(els)` or its own wrapper. A level whose band keeps other things in the tray (Power City's Battery Boss puts its clock and result paper there) gives a `tray` function that keeps them and replaces only the buttons.
5. **The practice thing of a `tryIt` page.** If it is an element over the picture, the level gives it the attribute `data-instruct-try`. If it is a place in the 3D picture, the level's other hit boxes give `false` from `can()` while `document.body.dataset.instruct === 'try'`.
6. **"Start a new game".** Each game's start-again code may call `forget()` from this module, so that the skip does not show after the record is cleared. The plan does not say whether it should, so this is left to each game plan.
7. **The site build.** `games/ecotown/build.mjs` must copy `concepts/instruct/instruct.js` and `concepts/instruct/instruct.css` (not the demonstration page, the pictures or `shots.mjs`), in the same way as it copies `concepts/pressable/`. The main session does this at release.
8. **The play scripts.** Each game's play script leaves every instruction page showing for 30 seconds without touching the mouse and confirms that the words in the band have not changed (section 4.5). `shots.mjs` here shows one way to do it: read `#say` and the tray's contents, wait 30 seconds, and read them again. A script presses the module's buttons with `[data-instruct="next"]`, `[data-instruct="last"]`, `[data-instruct="back"]`, `[data-instruct="skip"]` and `[data-instruct="showme"]`, using `{ force: true }` because "Next" has the turning outline.
