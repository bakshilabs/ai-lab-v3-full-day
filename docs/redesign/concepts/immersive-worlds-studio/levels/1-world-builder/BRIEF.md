# Level 1: World Builder

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 8 minutes. Port 9622.

## What this level is for

The child grows a walk-through world on the Stage for one visitor, with one stop that matters most, and it looks wonderful. Then the visitor walks it, with the child at their shoulder, and loses the way or walks past the stop without knowing it could be used. The child finds out that a world that looks impressive can still be confusing, and changes the layout until the route is clear for that visitor.

The record: "Choose a visitor, a learning purpose and a setting. Assemble a walk-through 3D scene from prebuilt environments, paths, objects, lighting and interactive points." "A visually impressive scene can still be confusing if visitors do not know where to go or what they can interact with."

## Place, camera, time and light

- **The Stage, late morning.** Three beams from the skylights lie across the floor from the upper right. Everything digital adds its own coloured light to the floor.
- **The building view.** The camera stands at the south edge of the Stage, 5 units above the floor, looking north and down by 35 degrees, so that the 12 by 8 squares lie as one wide rectangle, with the Gate at the left and the Way Out at the right. The Feedback Wall, empty, runs along the back with haze in front of it.
- **Marisol** stands in the left foreground, seen from the waist up, at least 300 pixels from the bottom of the picture to the top of her head, turned three quarters towards the Stage. **Tunde** kneels at the far side of the Stage by the floor lever, at least 150 pixels tall.
- **The three visitors**, Lena, Grandpa Emrys and Jun, wait at the Gate, each at least 150 pixels tall until one is chosen; the other two then sit on the bench by the Feedback Wall and watch.
- **The walk-through view.** For a walk the camera sinks in 1.5 seconds to 1 unit behind the visitor's right shoulder at the height of their eyes, and follows them. Their shoulder and the side of their face are in the left of the picture, at least 260 pixels tall. When the walk ends the camera rises back in 1.5 seconds. The camera never moves while the child holds anything.

## What is alive before the child does anything

Dust in the beams. The three seeds turn slowly on their stand, each with a tiny world inside. The visitors talk to each other with small gestures; Lena bounces on her toes. Tunde tests the lever and a line of floor squares flickers. Biscuit crosses the Stage. Once the world is grown, every piece shimmers and plays its own small movement.

## The arrangement in the picture of 1280 by 524

- Marisol: 10 to 190 across, 200 to 524 down.
- The Stage's squares: 210 to 940 across, 110 to 430 down. A square is about 60 pixels wide at the near edge and 50 at the far edge.
- The parts trolley, a real wooden trolley at the near edge of the Stage: 240 to 920 across, 440 to 515 down. On it, each on a yellow plate at least 56 pixels across: three lamps, two signposts, three short and three tall scenery pieces, and the path roller.
- The floor lever, at the far left corner of the Stage beside Tunde, on a yellow plate: about 215 across, 100 down. It is outside the top strip.
- The evidence column, 980 to 1270 across: the plan strip, from 100 to 330 down, which is a small flat plan of the Stage on which each walk's ribbon is drawn; under it, from 340 to 500, the three result lines after a walk.
- The tray: "Pause" (during a walk only), [stand at the Gate], [walk it], and the story button at the right end.

## The Stage and the two floor plans, in `studio/layout.js`

Squares are named by column 1 to 12 from the west and row 1 to 8 from the north. The Gate is on the west edge of (1,4) and the Way Out on the east edge of (12,4).

**The hub**, which is Tunde's plan: a path from (1,4) to (4,4); a ring round the middle, which is the edge of the block from (5,3) to (8,6); a path from (9,4) to (12,4); a spur north from (6,2) to (6,1); and a spur south from (7,7) to (7,8). As first laid, the landmark stands inside the ring on (6,4) to (7,5), the listen stop at (7,1), the hands stop at (6,8), the lift stop at (9,5) and the board at (3,3). No lamp or signpost is out.

**The trail**, which is Marisol's plan: from (1,4) to (3,4); north to (3,2); east to (8,2); south to (8,7); east to (10,7); north to (10,4); east to (12,4). It also has a short cut from (4,4) to (7,4) and a dead end from (11,7) to (12,7). As first laid, the landmark stands on (5,5) to (6,6), the listen stop at (5,1), the hands stop at (9,3), the lift stop at (12,6) and the board at (2,5). No lamp or signpost is out.

The child may have 30 squares of path in all. Every piece, lamp and signpost may stand on any square that is not path and does not hold another piece; a lamp lights the stop next to it; a signpost stands beside a fork and points down one branch, which the child sets by clicking it.

## The numbers, in `studio/visitor-model.js`

1. A visitor follows the path from the Gate. At a fork they take the branch with the strongest pull, and straight on when two are equal.
2. The pull of a branch is the largest of these: a signpost at that fork pointing down it; the landmark in view down it; a lamp-lit stop in view down it; an unlit stop in view down it; the Way Out in view down it.
3. A thing is in view when it is within 6 squares and no tall piece (the landmark or tall scenery) stands on the straight line to it.
4. A visitor uses a stop only when they pass beside it and it is marked, which means lit by a lamp or named by a signpost they have passed. At an unmarked stop they slow, look, and walk on, and a question mark of light stands over the stop.
5. Coming to the same fork a second time is a lost loop. They then take a branch they have not taken. At a third time they go to the Way Out by the shortest path. A dead end turns them back.
6. The three visitors weigh things differently.

| | Signpost | Landmark | Lit stop | Unlit stop | Way Out | Pace, squares a second |
|---|---|---|---|---|---|---|
| Lena | 2 | 7 | 4 | 1 | 2 | 1.4 |
| Grandpa Emrys | 6 | 3 | 3 | 1 | 2 | 0.7 |
| Jun | 4 | 3 | 3 | 1 | 5 | 1.0 |

**Results that must come out** (`model-check.mjs`):

- In the hub as first laid, each of the three visitors leaves without using any stop, and Lena makes a lost loop round the landmark.
- In the trail as first laid, each of the three takes the short cut and so never passes the listen stop, and Lena ends in the dead end and makes a lost loop.
- For each of the two plans, each of the three visitors and each of the three stops as the star stop (eighteen cases), the check finds at least one arrangement, using no more than the parts on the trolley and 30 squares of path, in which the walk has no lost loop and the star stop is used; it prints one for each.
- In the trail with the listen stop as the star stop, a signpost at (3,4) pointing north is enough for Grandpa Emrys and is not enough for Lena.
- No walk lasts longer than 40 seconds at normal speed.

## Step by step

1. **Pages `told-1` to `told-3`.** `told-1`: Marisol's bubble (W-WB1) says that a world is made for somebody, and asks who this one is for. `told-2`: Florence (W-WB2) says that each visitor at the Gate will say what they hope for when clicked. `told-3` comes later, at step 5.
2. **`who`.** A click on a visitor opens their bubble with their goal in their own words (W-WB3 to W-WB5) and stands a still yellow button beside them, [design for this visitor] (W-WB6). No visitor has the outline. When one is chosen the other two go to the bench.
3. **`seed`.** Marisol holds out the stand of three seeds; each has a yellow ring at its foot and its name under it (W-WB7). Florence (W-WB8) asks the child to carry one to the Stage. The child drags a seed over the floor, where the squares under it glow in the setting's colours, and lets go. The seed sinks into the floor, a ring of light runs outwards to the edges of the Stage, and the world grows from the Gate eastwards in 4 seconds, piece by piece, in the hub plan as first laid. The camera pulls back half a unit while it grows and the working music gains its instruments one at a time.
4. **`purpose`.** Marisol holds out the star pennant, a small white flag on a pole with a star of eight points, on a yellow plate. Florence (W-WB9) says that one stop is what this world is for. As the pennant is carried over a stop, that stop plays its trick and its purpose shows as white words above it (W-WB10 to W-WB12). It is planted on the stop where it is dropped. It can be moved at any time.
5. **`told-3`, the page to try.** Florence (W-WB13) asks the child to see the world as the visitor will, with [stand at the Gate]. "Show me". The press sinks the camera to the visitor's eyes at the Gate for as long as the child likes, and the visitor's goal stands in their bubble; a second press rises back. In the hub the landmark fills the view and the lift stop behind it cannot be seen. This makes `world.goal`.
6. **`walk-1`.** [walk it] has the outline. The camera sinks to the shoulder and the visitor walks. "Pause" is in the tray. On the plan strip the ribbon draws itself as they go. At each fork the visitor's head turns from branch to branch and the rim of the thing that pulls them brightens for a moment, so that the reason can be seen. At an unmarked stop they slow and look, and the question mark stands over it. At a lost loop they stop, look both ways, and the ribbon's crossing glows. The walk ends at the Way Out.
7. **`result-1`, held.** The camera rises. The ribbon lies on the floor of the Stage with its loops and question marks. The pennant droops. The three result lines show with their counts and then their marks (W-WB14 to W-WB16): whether the way was found, how many of the three stops were used, and whether the star stop was used. The visitor says in a bubble what happened to them, in their own words (W-WB17, by case). Florence states what the ribbon shows (W-WB18). "Next".
8. **`lever`.** Tunde's bubble (W-WB19) says that Marisol would lay it out another way, and that the lever swaps the floor. The lever has the outline. One press folds the hub's path into the floor and unrolls the trail, with the pieces moving to the trail's first places in 2 seconds. The lever can be pressed at any time from now on; a plan the child has changed is kept as the child left it.
9. **`walk-2` and `result-2`.** As steps 6 and 7 for the trail, at twice the speed if the child wishes. When both ribbons are on the plan strip, side by side in two small plans, `world.compare` is made. Florence (W-WB20) states what differs between the two ribbons, as counts.
10. **`build`.** Florence (W-WB21) says that the Stage is the child's to change. Everything on the trolley and on the Stage can now be used: the path roller paints squares of path as it is dragged and takes up a square that is clicked; any piece can be dragged to another square; a lamp or a signpost can be carried from the trolley; a signpost is clicked to turn it. A small figure by the roller shows squares of path left out of 30 (W-WB22). If the Gate and the Way Out are not joined, [walk it] is not shown, the squares at the gap carry teal dashed rings, and Florence states where the path stops (W-WB23).
11. **`walk-n` and `result-n`.** The child walks it as often as they like. Each result joins the plan strip, which keeps the first result and the two most recent. When a walk after a change has no lost loop and uses the star stop, the pennant lifts and flaps, the star stop's rim runs with light, the visitor laughs and turns to wave at the camera, and `world.revise` is made if an earlier walk showed a fault.
12. **`keep`.** After any walk that follows a change, [keep this world] (W-WB24) stands in the tray, still, beside [walk it]; after a clean walk it has the outline. Florence's sentence is chosen from the record (W-WB25, four cases). The kept world is the one on the Stage. The story button goes on.

## Which press is the next one

"Next" on pages. Nothing at `who`, `seed` and `purpose` except the thing Florence asks to be carried, whose plate has the outline until it is lifted. [stand at the Gate] at `told-3`. [walk it] at `walk-1` and `walk-2`. The lever at `lever`. Nothing during `build`. [keep this world] after a clean walk.

## Effects and sounds, by event

| Event | Seen | Heard |
|---|---|---|
| A seed is carried | Squares under it glow in its colours; the visitors' heads follow it | The carried hum, in the setting's key |
| The world grows | The ring of light, then each piece materialising from the Gate eastwards; coloured light spreading on the floor and up the brick | The materialise run for each piece, overlapping into a rising chord; the setting's air fading in; the music gaining instruments |
| A path square is painted | The square fills with light and a small ripple runs to its neighbours | A marimba note a step higher for each square of the drag |
| A piece is dropped | A soft bounce; a ring on the floor | A thump and the piece's own note |
| [stand at the Gate] | The camera sinks; near things soften; the landmark towers | The music thins; the visitor's breath of wonder, two notes |
| A fork | The pulling thing's rim brightens | A soft rising note towards it |
| An unmarked stop | The question mark of light | One bending note |
| A lost loop | The crossing glows red-orange; the visitor looks both ways | The two notes that turn back; steps slow |
| The star stop is used | The stop plays in full: the lift rises through the leaves with the visitor on it, or the Macaw speaks with ribbons of sound, or the butterflies settle on outstretched hands | The stop's own sound, the bright three notes, the kit's ding |
| The floor is swapped | Path squares fold down like tiles and others rise | A run of tiles clicking over |

## The moment a child would tell a friend about

Walking through the world you have just grown, at the visitor's shoulder, and watching them turn the wrong way because your own giant tree is in the way of the sign.

## Discoveries (each once only)

- `world.goal`: step 5, when the camera has reached the visitor's eyes and the landmark and pennant are on the Stage. `at` is the visitor.
- `world.compare`: step 9, when both ribbons stand on the plan strip. `at` is the plan strip.
- `world.revise`: step 11, as given there. `at` is the pennant.

## What each choice changes

The setting, the plan, every piece and the pennant are the world on the Stage for the rest of the game, on the studio map and on the postcard. The first note is pinned on the Feedback Wall: the chosen visitor's words about the first walk (from `studio/wall.js`).

## The record

`world: { visitor, setting, star, plan, path, pieces, lamps, signs, first, shown }`, where `first` and `shown` are `{ loops, used, star }`. Ready-made: Lena, the Rainforest, the lift stop as the star stop, the trail with its short cut taken up and a lamp at the lift stop; first result two loops, no stops and no star; shown result no loops, two stops and the star.

## The counts expected

`moveOn` 5, `decisions` at least 6, `nexts` 5, `firstAction` within 30 seconds, `longestWait` at most 12 seconds apart from a walk, which has "Pause" and can be played at twice the speed from the second walk on.

## The sample path for `play.mjs`

The pages; Lena; the Rainforest seed; the pennant on the lift stop; [stand at the Gate] twice; [walk it]; "Next"; the lever; [walk it]; "Next"; take up the four squares of the short cut; a lamp beside the lift stop; a signpost at (10,7) turned north; [walk it]; [keep this world]; the story button. A second path, `--careless`, drops the seed off the Stage, paints path at random until none is left, breaks the path, and keeps the world after a walk with a lost loop.

## Names for `?at=`

`told-1`, `told-2`, `who`, `seed`, `purpose`, `told-3`, `gate-view`, `walk-1`, `result-1`, `lever`, `walk-2`, `result-2`, `build`, `walk-n`, `result-n`, `keep`.

## Finished when (each with a picture at both sizes)

1. The grown world in the building view glows, lights the floor and the brick, is reflected, and reads as a place a child would want to walk into. All three settings are pictured.
2. In the walk-through view the visitor's shoulder and face are at least 260 pixels tall and the path ahead can be read.
3. The view from the Gate in the hub shows the landmark hiding the lift stop.
4. A lost loop and a question mark are each pictured in the walk and on the floor afterwards.
5. The trolley, the lever and every piece can be clicked with the real mouse, and no square of the Stage lies under the trolley, the evidence column or the top strip.
6. A painted path of ten squares is pictured mid-drag with the roller under the pointer.
7. The result lines show after the ribbon and before any mark.
8. `mouse.mjs` paints a path, moves a piece, turns a signpost and walks the world with the real mouse.
9. The model's results come out.

## The three things most likely to go wrong

1. A child may build a layout the model handles oddly, such as a path of one wide block. The check also walks 200 random layouts and confirms that every walk ends at the Way Out within 40 seconds.
2. From the shoulder, tall scenery may hide the whole picture. Tall pieces within 1 square of the camera fade to bare outlines of light.
3. The squares at the far edge are about 50 pixels wide, under the 56 asked of a target. A square under the pointer grows to 60 while the roller or a piece is held; the builder pictures it.
