# The control room on Lookout Ridge

This folder holds the shared place of Orbit Rescue and the first step of `BUILDER-RULES.md`: the sample scene (`door.html`) and the signature interaction (`signature/index.html`). No level is built.

| File | What it gives |
|---|---|
| `names.js` | Every name of the game, once. |
| `approach-model.js` | The numbers of the close approach (approach 1 only) and `where(who, minute, aside)`, the one place both scenes read. |
| `layout.js` | Where everything stands, and the two views, `door` and `table`. |
| `fx.js` | The game's own effects on top of the shared shell's look: the move between two scenes (`through`), words drawn after the glow, the window's mirror, the band, the pinch and the gap ruler. |
| `mats.js`, `sky.js`, `room.js`, `things.js`, `folk.js` | Materials; the globe and what lies outside; the room; the things in orbit; the three people. |
| `table.js` | The orbit table: globe, lanes, band, rail, knob, handles, ghosts, looking glass, telescope's eye, pin, rim glass and name tags. |
| `orbit.js` | The same meeting at the scale of one unit to a kilometre, and `dive(T, O, k, t)`, the one camera path that keeps Herald at its pixel. |
| `sound.js` | The game's own sounds, on the shared shell's engine. `alive.js` holds the toys. |
| `signature/words.js` | The sentences, copied from `WORDS-WRITTEN.md`. |

The picture is 1280 by 530 in a page of 1280 by 720, and 1366 by 578 in a page of 1366 by 768, because Florence's band is 190 high.

`door.html?button=1` lays one yellow button on the picture. `signature/index.html?at=` opens a moment; the names are at the top of `signature.js`. `?plain=1` turns the costly passes off and `?speed=0.25` slows everything.

Two checks need no browser: `model-check.mjs` proves the numbers, and `scene-check.mjs` measures where things fall in the picture and reads the shaders for common slips. `JUDGMENT.md` is the judgment of the first version's pictures. Three scripts need the browser tool: `shoot.mjs` (stills, port 7200), `strip.mjs` (movement, port 7211) and `signature/mouse.mjs` (the real mouse, port 7203). Each writes a new folder under `pictures/`.
