# The Yard, first playable piece (1 January 2027)

**Written, and never run.** The Mac's safety check refused `play.mjs`, so no picture of this page exists and nobody has seen it. Only the syntax of each script has been checked, and the names it takes from the shared files have been compared by reading.

## What the child can do, as written

- The sky starts with a Storm watcher, a Silent satellite, a Reuse station, an Inspection dock and one Peek at the dock.
- Four drawers hold eight pieces. A piece is dragged to a lane, or clicked and then clicked again on a place. A wave of light runs round the lane, and every wing that it passes shines.
- A new helper flies one loop round the Earth and docks with small jets.
- The Sun is dragged along its ring. Day turns to night, the city lights come up, and each thing that comes out of the Earth's shadow has a glint run along its wing.
- A helper's hook draws a rope of light to a satellite (fly round and photograph), a station (dock) or an old thing (tow it to the Reuse station, where a new satellite is made ten seconds later; with no station it is brought down with a rose trail).
- The eye plate rides behind the helper in one camera move, for about twelve seconds or until "Come back".
- The arrows turn the view, and each lane has a bead that changes its pace.
- The sky is kept under `orbitrescue.creative.v1`.

## Files

`index.html`, `yard.css`, `yard.js` (the play), `stage.js` (the picture and the camera), `craft.js` (the pieces), `flight.js` (lanes and helpers' flights), `sound.js`, `words.js` (W-Y1 to W-Y6, copied letter for letter), `play.mjs` (a play with a real mouse, which also takes the pictures).

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/orbit-rescue/lookout/sky/play.mjs wide=1280 high=720 port=7200
```

## Where it does not yet meet `BLENDER-BUILD.md`

- The Earth is the one drawn in code in `../sky.js`, not the NASA pictures of day, night, cloud and city lights. Making the smaller pictures was refused.
- The craft are the shapes of `../things.js`, and the inspection dock is made the same way in `craft.js`. None is a model made in Blender. `make` in `KINDS` is the only thing to change when there are models.

## Not built yet

The fan (Colour, Emblem, Back to the tray: a piece can only be dragged back), Undo and Start again, the opening invitation and dive, the other seven pieces of W-Y3, the photographs as pictures to keep, and music.
