# Level 1: ROV Pilot School

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 8 minutes. Leg 1 of this level is the game's signature interaction and is built first (`BUILDER-RULES.md`, section 1.2).

## What this level is for

The child flies Puffin round a practice course by its own camera, and finds that the pilot decides what the robot can see: fly low and fast and the camera goes blind in your own silt; put the lamps on full in cloudy water and they dazzle; cut a corner and the tether catches. Then the child takes one sample with the arm. The record: "the robot is an extension of the pilot and sensor position changes what it can observe".

## Place, camera, time and light

- **The control room at 08:30**: a dark container lit by screens. The camera sits at the child's seat, low, looking over the console at the great screen.
- **Mele** is in the left foreground, head and shoulders, three quarters towards the screen, at least 300 pixels from the bottom of the picture to the top of her head, lit teal and brown by the feed. She leans with the turns, winces at a bump and grins at a clean leg.
- **The great screen** is Puffin's camera feed, drawn live.
- **The console** runs across the bottom of the picture: brushed metal with real levers.
- The camera opens on Mele's face and moves to this view in two seconds, and then never moves.

## The arrangement in the picture of 1280 by 530

- Mele: 20 to 250 across, 130 to 530 down.
- The feed: 270 to 930 across, 16 to 388 down (660 by 372), with rounded corners. A discovery slip may lie over its top left corner for a few seconds; nothing pressable is there.
- The console: 270 to 930 across, 398 to 530 down. From the left: the height lever at 330 (three notches: low, middle, high); the thruster lever at 420 (three notches: gentle, steady, full); the stick, a yellow knob 64 pixels across on a dark pad 120 across, centred at 600 across and 464 down; the lamp lever at 760 (two notches: low, full); the camera lever at 850 (three notches: up, level, down). Each lever's handle is yellow and at least 56 pixels across, and its name stands under it in white.
- The evidence column, 950 to 1280: three gauges in a row from 24 to 130 down (camera clarity, battery, tether out); the side view from 140 to 370 down, which is Florence's exact drawing of the course from the side with Puffin, the tether and the bed; under the column on the console, the tether reel lever at 1010 (three notches: short, middle, long) and the arm's button at 1160, both from 410 to 520 down.
- A control not yet taught lies under a closed grey cover.

## The course and the numbers, in `reef/pilot-model.js` (not run; tune for feel)

- **Puffin** is 1 metre long. The stick's left and right turn it at up to 40 degrees a second; forward and back drive it. The thruster lever sets the top speed: gentle 0.5, steady 1 and full 2 metres a second. Puffin takes one second to reach speed and drifts for one second after the stick is centred. It leans 8 degrees into a turn. The height lever sets how far above the bed it flies: low 1 metre, middle 3, high 6; a change takes two seconds.
- **The stick** is picked up with a click and follows the pointer without holding, and a second click lets it spring back to the middle. Press, drag and release does the same.
- **Silt.** Silt is stirred when Puffin is at low height and faster than gentle, and by any bump on the bed. The cloud follows Puffin for 6 metres and hangs for 20 seconds. Clarity is 100 in clear water and falls to 15 inside a fresh cloud. Under 40 the feed is a brown-white veil and hoops cannot be seen beyond 2 metres.
- **Lamps.** Low lamps light 4 metres ahead; full lamps light 9 metres. With clarity under 60, full lamps make glare: the veil turns white and clarity falls by a further 20.
- **Tether.** 60 metres on the reel; the reel lever lets out 30, 45 or 60. At the end of what is out, Puffin is held and the tether hums. Slack beyond 15 metres more than the straight distance to the cage droops onto the bed. A snag happens when the tether is wrapped round two posts, or when it droops across a post's hook. A snagged Puffin stops; flying back the way it came for 3 metres frees it.
- **Bumps.** Touching a hoop, post or rock is a bump: a knock, a wobble, a puff of silt, and Puffin is pushed half a metre back. Bumps are counted.
- **The corridor** is 6 metres wide between rows of low keep-clear stakes. Puffin cannot leave it; the stakes turn it gently back.
- **Leg 1, the gully or the ridge.** From the cage's foot to hoop 3. The gully is 30 metres, straight, with a soft silt bed, and can only be flown at low height. The ridge is 45 metres, over bare rock, at middle or high. Hoop 3 stands where they meet.
- **Leg 2, the overhang.** 20 metres under a rock roof, dark. Hoop 4 hangs below the line of sight and hoop 5 above it; each is seen only with the camera lever down or up. The bed is silty.
- **Leg 3, the posts.** 30 metres round three posts with hooks. The inside line is 8 metres shorter and wraps the tether round two posts.
- **The sample bay.** A white tray with one clearly marked sample tube, striped red-orange and white. The arm's button reaches out when Puffin hovers within 1 metre and the tube is inside the ring on the feed. With clarity under 40 the ring cannot be seen and the arm does not find the tube.
- **Battery** falls from 100 to about 70 over the whole school and cannot run out here.
- **Help.** After three bumps in one leg, "Show me" flies the leg once with a drawn pointer, and the corridor widens to 8 metres for that leg.
- **Florence's mark.** When the next hoop is off the feed, a small teal arrowhead at the feed's edge points to where it is. It is exact.

**Results that must come out:** the gully at full speed reaches hoop 3 first and arrives with clarity under 40; the ridge at steady arrives with clarity over 90; the gully at gentle raises no silt; full lamps in a fresh cloud are worse than low lamps; the inside line at the posts with the reel on "long" snags, and the outside line with "middle" does not; a child who waits 20 seconds in a cloud can see again.

## Step by step

1. **Pages `told-1` to `told-3`.** Mele and the seat (W-P1). The three gauges, with a teal ring round them and the word that each can be clicked (W-P2). The stick, with "Show me" (W-P3): the drawn pointer picks up the knob, flies forward and round, and lets go. The last page's button is [start the dive] (W-P4).
2. **`checks`, at any time before [start the dive].** The three gauges carry yellow rings. A click on **camera** opens its card: the feed is black because the lens cap is on (W-P5), and Mele's hand reaches into the side view and lifts the cap off; the feed comes alive. A click on **battery** opens its card with the figure and a row of cells (W-P6). A click on **tether** opens its card, and in the side view the whole tether glows from cage to Puffin with its length in metres (W-P7). The third card makes `pilot.checks`. If the child starts without clicking, Mele lifts the cap herself as the dive starts.
3. **`leg1-choose`, held.** Florence states the two ways and their lengths, and nothing more (W-P8). "Next". The thruster and height levers lose their covers.
4. **`leg1`.** The child flies. The feed shows the water rushing, the hoops coming, and the silt. The side view shows Puffin, the tether and the cloud. Mele reacts. There is no next press with an outline while Puffin is flying.
5. **`leg1-strip`.** At hoop 3 the feed freezes for a second and a leg strip opens in the evidence column over the side view: a drawn line of clarity along the leg, the bumps as dots, the levers as they were set, and the stopwatch's seconds. Florence states what happened in one sentence chosen from the record (W-P9, four cases). The tray shows [fly this leg again] (W-P10), still, and [go on] (W-P11) with the outline. A second flight's strip stands beside the first. Two strips by different ways make `pilot.routes`.
6. **`leg2`.** The lamp and camera levers lose their covers; one page shows each (W-P12, W-P13). The child flies under the roof and finds hoops 4 and 5. Its strip is as in step 5 (W-P14, three cases).
7. **`leg3`.** The reel lever loses its cover (W-P15). The child flies round the posts. A snag stops Puffin; Florence states where the tether is caught (W-P16) and the side view flashes the place. Its strip is as before (W-P17, three cases).
8. **`sample`.** Puffin reaches the bay. If the water is cloudy the ring cannot be seen; Florence states the clarity and how many seconds silt takes to settle (W-P18). The arm's button loses its cover and carries the outline once the tube is in the ring. The arm unfolds, the claw closes with two clacks, and the tube goes into the basket.
9. **`home`.** Puffin flies itself back to the cage along the child's own path, at twice the speed, with the tether reeling in. The result stands in the evidence column: the three leg strips, then three lines, each a short name of a check with its figure and then its mark (W-P19 to W-P21): how clear the camera was at the sample, bumps, and snags. The stopwatch's total is shown without a mark. Florence's sentence is chosen from the record (W-P22, four cases). The tray shows [fly the course again] (W-P23) and the story button [go on] (W-P24).

`pilot.revise` is made at any leg strip where a leg that had a silt-out (clarity under 40 at its end), a snag or a bump has been flown again with a different way or a different lever setting, and the new strip is free of that consequence.

## Raising the level here

- **Visual:** the room is lit only by the screens, and the feed's colour plays on Mele's face. The feed has the camera's bulge, soft dark edge and streaking specks. The console is a real desk with depth.
- **Interactive:** the stick has weight: lean, lag and drift. Every lever clicks into notches and Puffin answers at once on the feed and in the side view.
- **Effects:** the silt veil that rolls over the feed from the edges; glare; the lamp reveal on the hoops' red stripes; the tether's hum and flash; Mele's hand lifting the lens cap.
- **Experience:** the moment to tell a friend about is flying blind in your own silt cloud and having to sit and wait while it settles.
- **Sound and music:** thrusters that follow the stick; speaker sea; the knock of a bump; the silt hush; the rope hum; the working music, which drops to bass and bells at each leg strip.

## The record

`pilot: { first, shown, tube }`, where `first` and `shown` are `{ legs: [{ way, thrust, height, lamps, reel, clarityEnd, bumps, snags, seconds }], clarityAtSample, bumps, snags, seconds }`. Ready-made: the gully at full with clarity 30, then the ridge at steady with 95; one bump under the roof; one snag at the posts, then none; clarity 90 at the sample.

## Pictures to prove it

At both sizes: each of the three gauge cards; the feed clear, half clouded and blind; glare; hoop 4 found with the camera down; the snag with the side view flashing; the arm on the tube; each leg strip with two flights side by side; the result. Each discovery's slip at the moment it appears, with the feed behind it.

## Finished when

A person has flown it with a real mouse and says that the stick feels good; every result that must come out comes out in `model-check.mjs`; nothing but the stick's knob, the lever handles, the arm's button, the gauge rings before the dive and the tray is yellow; the slip never covers a hoop that matters; Mele's face is never under a card; with the sound off, the veil, the side view and the strips tell everything; the careless mouse run never sticks.
