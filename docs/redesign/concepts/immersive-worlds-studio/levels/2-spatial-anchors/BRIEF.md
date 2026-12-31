# Level 2: Spatial Anchors

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 8 minutes. Port 9623.

**This level holds the game's signature interaction, the walk-round.** It is the first thing built after the sample scene, as a prototype of steps 1 and 2 only, and it is judged before any other level is started (`BUILDER-RULES.md`, section 1).

## What this level is for

The child pins digital things to the real walls, floor and furniture of a room and then walks round them by turning the whole room with the hand. Some stay as if nailed down. Some slide, float away or sway, because the machine that holds them, Tack, can find few points on a blank, shiny or moving surface and is estimating. Some are too large and cut through the lamp, and some stand in the doorway. The child finds out that a spatial system estimates where things are and has to be checked from more than one side.

The record: "Place digital objects on floors, walls or marked surfaces in a simulated room. Rotate the view, adjust scale and test whether objects stay in the intended location as the viewpoint changes." "An anchor that is poorly placed makes an object float, drift or block a path."

## Place, camera, time and light

- **The Sample Room at midday.** It is a pretend sitting room, 6 units wide and 5 deep, with three walls 2.6 units high and no ceiling, standing on the south side of the hall. One beam from a skylight falls into it across the rug and climbs the brick wall. The hall behind is dim and hazy, with the child's world glowing softly on the Stage in the far left of the picture.
- **In the room:** bare wooden boards; a rug with a strong pattern of diamonds in the middle; the back wall of brick with a framed poster; the left wall plain white with nothing on it; the right wall with a large window and, beside it, a mirror in a frame; a long curtain at the window that moves in the air from a fan; a table at the back right with a lamp hanging 2.4 units above the floor; a sofa at the front left; a doorway in the back wall at its left end. The window and the mirror hold real reflections of the room.
- **The camera** looks at the middle of the room from 8 units away and 2.2 units up, and turns round it through 240 degrees, 120 to each side of the front. A wall that comes between the camera and the room sinks to knee height in a quarter of a second and rises again afterwards. This is the one level where the camera moves under the child's hand.
- **Tunde** stands in the left foreground, seen from the waist up, at least 300 pixels from the bottom of the picture to the top of his head; he steps aside as the view turns so that he is always at the left edge. **Tack** stands on its tripod at the front right corner of the room, at least 120 pixels tall, on a yellow plate.

## What is alive before the child does anything

The curtain moves. Dust drifts in the beam. The mirror shows the room and, small, Tunde. Tack's eye turns slowly from side to side and its ring of lamps breathes. The digital sign on the white wall shimmers, and so does the small fern on the rug. Biscuit passes the open side of the room.

## The arrangement in the picture of 1280 by 524

- Tunde: 10 to 200 across, 190 to 524 down.
- The room: 240 to 930 across, 90 to 430 down at the front view.
- **The floor ring:** a brass rail let into the hall's floor in front of the room, drawn as a shallow arc from 300 to 880 across and 445 to 505 down, with a round yellow handle 64 pixels across that slides along it. The handle is at the middle of the arc at the front view. At each end of the arc is a round yellow arrow button 56 pixels across, which turns the view by 30 degrees for each press.
- The evidence column, 980 to 1270 across: the walk-round strip from 100 to 500 down. Each row is one thing at one place and size: three small views of it, from the left, the front and the right, each 84 pixels wide, with its ghost; under them its slip in centimetres and two small signs for whether it fits and whether the way is clear.
- Tunde's tray of things, at step 5, is a real wooden tray he holds at 210 to 330 across and 330 to 420 down, with three yellow plates.
- The tray in the band: [ask Tunde to walk through] at step 6, and the story button at the right end.

## The numbers, in `studio/anchor-model.js`

**Tack's dots on each surface:** the rug 46, the brick wall with its poster 38, the bare boards 30, the table top 22, the curtain 6, the white wall 3, the window glass 2, the mirror 0. With the lamps off, for the second play: the rug 20, the brick wall 16, the boards 12, the table top 22 under its own lamp, and the others as before.

**Strength** is the dots divided by 30, and never more than 1.

**Slip**, in centimetres, when the view is `a` degrees from the view at which the thing was pinned: (1 less the strength) times 80 times the sine of half of `a`. So at 120 degrees the white wall gives 62 centimetres, the window 65, the mirror 69, the curtain 55, the table top 19, and the rug, the brick and the boards none.

**How it slips:** on the white wall the thing slides sideways along the wall, away from the corner; on the window it slides down the glass; on the mirror it floats out into the room towards the viewer; on the curtain it also sways 15 centimetres with the cloth. On the table top it rocks a little.

**The marks:** up to 5 centimetres is steady; over 5 and up to 25 is a wobble; over 25 is slipping.

**The three things and their sizes.** The reading board hangs on a wall: 0.6, 1.0 or 1.6 units wide. The guide on its perch stands on the floor, the rug or the table top: 0.5, 0.8 or 1.2 units tall. The small landmark stands on the floor or the rug: 1.0, 2.0 or 3.2 units tall and half as wide.

**Fits:** a thing does not fit when its box crosses the box of the lamp, the table, the sofa, the poster's frame, the window's frame or a wall's top edge. The check is by boxes in `layout.js`.

**The way:** a lane 1 unit wide runs from the doorway to the sofa across the boards and one corner of the rug. A thing on the floor whose box crosses the lane blocks it.

**Results that must come out** (`model-check.mjs`): the sign on the white wall slips more than 40 centimetres at 90 degrees; the fern on the rug slips 0 at every angle; the largest landmark does not fit anywhere within 1 unit of the table and fits in the front right quarter of the room; the middle landmark on the rug's back left corner blocks the way and on its front right corner does not; there is at least one place and size for each of the three things at which it is steady, fits and leaves the way clear, with all three placed at once; and with the lamps off the rug gives a wobble of 23 centimetres at 120 degrees.

## Step by step

1. **Pages `told-1` and `told-2`.** `told-1`: Tunde's bubble (W-SA1) says that every piece of a world is tried in this room before it goes on the Stage, and that he has pinned a sign to the wall and a fern to the rug. `told-2` is the page to try: Florence (W-SA2) asks the child to drag the handle and walk round them. "Show me" slides the handle 60 degrees and back with a drawn pointer. The handle has the outline.
2. **`round-1`.** The child drags the handle. The room turns with the hand: the view follows the handle within a quarter of a second, with a little glide when the hand stops, and a soft tick at every 30 degrees. As it turns, the sign leaves a pale ghost where Tunde pinned it and slides along the white wall, joined to the ghost by a thread of light that stretches; a small figure in centimetres rides on the thread and counts as it grows. The fern stays exactly on its diamond of the rug. Turning back brings the sign back to its ghost. Tunde watches the sign and rubs the back of his neck.
3. **`seen`, held, when the view has passed 60 degrees to either side.** Florence (W-SA3) states how far the sign is from where it was pinned, in centimetres, and that the fern has not moved. "Next".
4. **`tack`.** Tunde's bubble (W-SA4) says that Tack is what holds them, and explains "spatial computing" once, in one sentence. Tack's plate has the outline. A click starts Tack's sweep, which takes 5 seconds: a fan of teal light crosses the floor, climbs each wall in turn and passes over the furniture, and leaves a small dot at every point Tack can find again. The rug fills with dots; the brick fills; the white wall gets three; the glass two; the mirror none, and in the mirror the fan is reflected back into Tack's eye, which blinks. Each anchor pin now shows its roots, fine lines to the nearest dots: the fern's pin has a dozen and the sign's has two. Florence (W-SA5) asks the child to click a surface or a pin. A click on any surface or pin shows its count of dots as white words (W-SA6). The first such click makes `anchor.map`. Florence (W-SA7) then states the two counts, for the rug and for the white wall.
5. **`move`.** Florence (W-SA8) says that the sign can be pinned somewhere else. The sign's pin carries a yellow ring. As the child drags the sign, it follows the pointer across surfaces, lying flat to whichever it is over, and its roots reach live to the dots near it: many and bright over the brick, two thin ones over the glass. Its hum is steady where the roots are many and wavers where they are few. The child lets go and it is pinned. The child walks round again. When the view has reached 90 degrees to each side since the sign was moved, a row for the sign joins the walk-round strip under its first row, and this makes `anchor.second`. If the new row is steady, it also makes `anchor.fix`. Florence states the new figure (W-SA9, by case). The child may move it again as often as they like.
6. **`three`.** Tunde holds out his tray with the child's own three things, in the child's setting. Florence (W-SA10) says that each needs a place where it holds, fits the room and leaves the way clear. The child drags each into the room and pins it. A pinned thing has, at its top, a round yellow handle with two small arrows: dragging it up or down grows or shrinks the thing smoothly, and it settles into the nearest of its three sizes when let go; a click on the handle steps to the next size. A thing that cuts through something real shows the clip flare along the cut at once, while it is being grown, so the child feels the limit. After each change the child walks round; when the view has reached 90 degrees to each side, that thing's row is written. Things may be moved, resized and walked round as often as the child likes, and each thing keeps its first row and its newest.
7. **`walk-through`.** When each of the three things has a row, [ask Tunde to walk through] (W-SA11) shows, still. Tunde pulls his visor down and walks from the doorway to the sofa. If a thing is in the way he stops at it, tries to step round, and the striped bar rises at that thing; he steps back. If the way is clear he sits down, looks at each thing in turn and puts both thumbs up.
8. **`result`.** The three result lines show under the strip with their counts and then their marks (W-SA12 to W-SA14): things that stay in place out of 3, things that fit the room out of 3, and whether the way is clear. Florence's sentence is chosen from the record (W-SA15, four cases). The child may go on changing things, and the result is rebuilt after the next walk-through. [these are ready] (W-SA16) stands in the tray, with the outline only when all three lines are good.
9. **`again`.** After [these are ready], a still button [try it in the evening] (W-SA17) stands beside the story button. The room's lamps go off except the one over the table, the beam is gone, the digital things glow more strongly, and Tack sweeps again and finds fewer dots on the rug, the brick and the boards. The child's three things are walked round again where they are. The first result stays pinned.

## Which press is the next one

"Next" on pages. The handle at `told-2` and `round-1`. Tack at `tack`. Nothing at `move` and `three`, because where a thing goes is the child's decision; the thing still to be placed has the outline on its plate on the tray until it is lifted. [these are ready] when all three lines are good; otherwise nothing.

## Effects and sounds, by event

| Event | Seen | Heard |
|---|---|---|
| The room turns | Walls sinking and rising, reflections sliding in the window and mirror, the beam's dust seen from a new side | The low rolling that follows the hand's speed, a tick every 30 degrees; the working music thinned to its marimba |
| A thing slips | The ghost, the stretching thread, the counting figure | The thin string sound rising with the thread |
| A thing floats off the mirror | It drifts out into the room, and its reflection drifts the other way | The string sound with a slow wobble |
| Tack's sweep | The fan of light, dots appearing, the blink at the mirror | The slow sweep, with a rush of ticks on the rug and two on the glass |
| A thing is carried over surfaces | Roots reaching live to the dots | The hum, steady or wavering |
| A thing is pinned | The pin drives in and its roots pull tight | A firm click |
| A thing is grown into the lamp | The clip flare along the cut | A dry crackle |
| Tunde is blocked | He stops; the striped bar rises at the thing | His step stops; the soft bump |
| The way is clear and all hold | Tunde sits; the three things brighten together; Tack nods its whole head | The kit's ding; the music's instruments return |

## The moment a child would tell a friend about

Dragging the ring and watching the sign slide off the wall on a thread while the fern on the rug does not move at all.

## Discoveries (each once only)

- `anchor.map`: step 4, at the first click on a surface or pin after the sweep has finished. `at` is Tack.
- `anchor.second`: at the moment a second row for the same thing is written. `at` is that thing.
- `anchor.fix`: at the moment a row is written that is steady, fits and leaves the way clear, for a thing whose earlier row, or whose walk-through, showed a slip, a cut or a blocked way. `at` is that thing's pin. Tunde's sign counts, so every child can make it.

## What each choice changes

The three things stay in the Sample Room, where the child put them, and are seen through its open side from the studio map. Every piece of the child's world on the Stage carries a small anchor pin from now on. A note from Tunde goes on the Feedback Wall (`studio/wall.js`).

## The record

`anchors: { sign, things, first, shown, evening }`, where `things` is a list of three `{ id, surface, x, y, size, slip, fits, clear }` and `first` and `shown` are `{ steady, fit, clear }`. Ready-made: the sign moved to the brick wall; the board on the brick wall at the middle size; the guide on the rug at the middle size; the landmark at the front right of the boards at the largest size; first result one steady, two fitting and the way blocked; shown result three, three and clear.

## The counts expected

`moveOn` 4, `decisions` at least 6, `nexts` 3, `firstAction` within 30 seconds, `longestWait` at most 6 seconds (Tack's sweep).

## The sample path for `play.mjs`

The pages with "Show me"; the handle to 90 degrees left, then right; "Next"; Tack; a click on the rug and on the white wall; the sign to the window, a walk-round, then to the brick wall, a walk-round; the board on the white wall, the guide on the table top, the landmark at its largest beside the table; walk-rounds; [ask Tunde to walk through]; the board to the brick wall, the landmark to the front right; walk-rounds; [ask Tunde to walk through]; [these are ready]; the story button. A second path, `--careless`, uses only the arrow buttons, pins everything to the mirror, and leaves with the way blocked.

## Names for `?at=`

`told-1`, `told-2`, `round-1`, `seen`, `tack`, `swept`, `move`, `three`, `sized`, `walk-through`, `blocked`, `result`, `again`.

## Finished when (each with a picture at both sizes)

1. The room at the front view: the beam on the rug, reflections in the window and the mirror, the hall hazy behind, Tunde at his size.
2. Three pictures of the sign at 0, 60 and 120 degrees, with the ghost, the thread and the figure, and the fern on the same diamond of the rug in all three.
3. Tack's sweep half-way, and the room after it, with dots that can be counted on the white wall and the glass.
4. A thing being carried over the brick with many roots and over the glass with two.
5. The largest landmark cutting the lamp with the clip flare, and Tunde stopped at a thing with the bar risen.
6. The ring's handle and both arrow buttons are clicked with the real mouse, and a walk-round by arrows alone writes the same row as one by dragging.
7. Nothing of the strip lies over the room, and the top strip is clear at every view.
8. At no angle does a wall hide a thing the child has pinned.
9. The model's results come out.

## The three things most likely to go wrong

1. On the cloud machine the room is drawn once or twice a second, so the turn will look like steps there. The view's angle must follow the handle by the machine's clock, and the proof of smoothness is the owner's laptop, not the cloud. The builder says so.
2. A slip measured in centimetres may be too small to see at this distance. One unit is 100 centimetres and the room is 690 pixels wide, so 62 centimetres is about 70 pixels at the front view; if the builder's picture shows less than 40, the camera comes nearer, and the builder says so.
3. Dragging a thing across surfaces may jump between a wall and the floor at their join. The thing keeps to the surface it is on until the pointer is 20 pixels past the join.
