# Notes on the first step

The first version was pictured on 31 December 2026 and judged from its pictures by a design agent that did not build it (`JUDGMENT.md`). The change that the judgment asked for has been made in code since then. **No picture has been made of the changed version**, so what is written under "What was changed" is what the code is meant to do, together with what plain Node measured.

## What the pictures of the first version showed

- The look passed, the interaction passed and the effects passed. The experience did not yet pass.
- Nearness can be read on the table from the side: passed, with repairs. The band reads as a band: passed, with repairs. The table and the orbit are one scene at two scales: **failed**, because the dive was a dissolve into another view.
- The figures contradicted each other: Florence gave a range while the rim glass showed another moment.
- There were no page errors, and every step of the mouse play answered.

## What was changed

1. **The dive is one camera path.** The camera flies in to Herald and swings round it, and Herald stays at one and the same pixel from the table to the end. In the first half the room fades, and the band, Herald and C4 stay in the same places and at the same sizes. In the second half the real Earth fades in behind the band. It is held still in the picture, so its rim keeps its place. Nothing bright stands at the meeting place. The camera rides beside Herald, so the meeting place is Herald with its safety ring. The return is the same path backwards.
2. **One moment has one pair of figures.** `closest()` in `signature.js` is the only place a range comes from. Florence's sentence and the rim glass both use it, and the knob glides to that moment in a second and a half. When the child takes the knob again, the rim glass follows the knob and Florence gives no figures.
3. **The pinch keeps the old pair in sight**, pale above the new pair, for the same three seconds as the old band.
4. **The rim glass** is a tilted plate of glass on two copper feet on the near rim. It has no outline, and the line about the band's width is gone.
5. **Names stand on real things.** Herald, C4 and "5 kilometres" are on copper plates on the looking glass's frame, each joined by a thin line. Herald and C4 have a small name beside them on the table. Sweep's name is on its own dial, and its best figure is drawn as a guess, with a dashed ring and see-through figures.
6. **Words and figures are drawn after the glow**, white with a thin dark edge. The time over the knob has no pill and the ruler's figure rides on its line.
7. **Light.** The globe's glow is lower and its city lights are pale peach. The nearest lamp warms one side of each face, and the table's blue on people is about a fifth of what it is on the room. The shine on the glass, the rail and the markers is lower. The lamps throw cones with dust, the window mirrors the table, and the dish is sharper.
8. **The band** keeps a rose edge line on both sides, and the stretch that the telescope can see is a solid bright core in it.
9. **The travelling outline** is on one thing at a time, which `goal()` names: the knob until it has been moved, then what the sentence is about.
10. **Yellow is only for what can be pressed now.** The knob, the two arrows, the two handles and the telescope's eye are yellow while they can be pressed. Otherwise they are copper.
11. **The code uses the shared shell** (`careers-chapter/shell/`): its look, its hand (`grip`, `slide`) and its sound engine. What stays here is what the shell does not have: the change of scale between two scenes, words drawn after the glow, the band and its pinch, lines of a set width in pixels, the gap ruler, and the window that lets the view outside through.

The people were not remodelled. Only the light on them changed.

## What plain Node measured in the changed version

- `model-check.mjs`: every figure of approach 1 comes out. The figures at the closest moment are 1 and 39 before the look, 11 and 16 after it, and 13 and 15 after Sweep's radar.
- `scene-check.mjs`, at both sizes: Herald's pixel moves by less than a hundredth of a pixel through the dive and the return, the Earth's rim keeps its place while it can be seen, nothing solid comes between the camera and Herald, and C4 stays in the picture. Rafael's whole head has 24 clear above it at 1280 and 32 at 1366, and his bubble starts clear of it. The rim glass, Sweep's figures and the three tags are all at least 12 inside the picture.

## Not judged by anybody yet

- How the changed version looks, first of all whether the dive now reads as one move, and whether the shared look has made the room too light or too dark. `GRADE` and `DIM` in `fx.js` hold those numbers.
- How the movement feels in the hand.
- Any sound. Every sound is made in code as a stand-in, and there is no music in this step.

## Beyond the Mars games, and not yet

1. **Visual.** The judge passed the look: lamp cones, a window that mirrors the room, and a table that lights it. Not yet: the changed light has not been seen.
2. **Interactive.** One hand on the knob moves the sky, the band, the figures and the sound together, and the interaction passed. Not yet: its weight has not been felt.
3. **Effects.** The pinch and the two ghosts are new to this game and passed. Not yet: the first dive failed and the new one has only been measured.
4. **Experience.** The child sees doubt as a width and makes it smaller by looking. Not yet: this did not pass, and only the first approach exists.
5. **Sound and music.** The sound is written to follow the hand and the gap. Not yet: nobody has heard it, there is no music, and there are no recordings.

## The proud test

- Is it long enough? For a sample, yes. It is not a level.
- Does it need more activities or scenes? Yes: the other approaches, and the choice of lifting Herald.
- Am I proud of it? Not yet. The dive has to be seen first.
- Am I impressed by the experience? Not yet, for the same reason.

## Rules for every later level

These come from the judgment.

1. One moment has one set of figures, and every place that shows it takes it from the same call.
2. Every figure has an owner and a kind: whose it is, and whether it is measured, worked out or a guess.
3. Skin keeps its own colour. Coloured light may take at most a third of a face.
4. Nothing is brighter than the evidence, unless an event caused it.
5. A thing that a sentence names carries its name in the scene, on a real surface.
6. Figures stand on real surfaces and are wholly in view at both sizes.
7. A dashed line means a guess, and nothing else.
8. A head is whole, with 12 clear above it, and no bubble covers a face.
9. A camera move that changes scale keeps three things in view, and has a strip of frames at both sizes.
10. Every drag is also shown to work as a click and then a click.
11. The travelling outline is on the thing that the sentence names, and the sentence changes as soon as the child has done it.
12. An effect that cannot be seen in a picture counts as absent.

## Different from the plan

- The looking glass shows Herald towards its lower left and not in its middle, so that a range of 39 kilometres and a ring of 5 share one true measure. The judge agreed.
- The drawn direction aside was turned, so that the two drawn things are nearest at the pass itself.
- In the dive the Earth is a globe of 200 units and Herald flies 7 above its ground, so that its rim curves behind the band. It is not to the scale of the rest.
- The rim glass stands on the near rim, so part of the rim is seen behind and below it. "Clear of the timber" is read as: nothing of the timber lies in front of it.
