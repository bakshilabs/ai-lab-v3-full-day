# Level 3: Reef Repair Crew

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 8 minutes.

## What this level is for

The child works Puffin's claw at the Broken Garden: frees a lost net and sets down four reef homes. Nothing here is a race. A load that is still swinging, or lowered in a hurry, lands hard, clouds the water or knocks a marker. The robot can do very fine work, and the child chooses the place and checks the result. The record: "The robot can perform precise work, but the child sets the target and checks the result."

## Place, camera, time and light

- **The Broken Garden, 80 metres down, at 14:30.** A slope of pale grey rubble between two patches of living reef, all blue-grey until the lamps touch it. The camera is in the water, 3 metres from the claw and level with it, so that the claw, the plot under it and the reef behind are all in the picture. Puffin's body is at the top left with its lamps pouring down.
- **Ama** is in a round window at the top right of the picture's main part, 160 pixels across, in her orange jacket, lit by her screen. She leans in when a load is low, nods at a gentle landing and puts a hand to her cheek at a hard one.
- **The claw** hangs from Puffin's arm on a wrist, 120 pixels across, with a level bubble in a small glass on the wrist.
- **The basket** under Puffin holds the four reef homes.
- The camera opens on Ama's face in her window, grows the window's view out into the sea in two seconds, and then does not move.

## The arrangement in the picture of 1280 by 530

- Puffin's body: 110 to 330 across, 95 to 230 down. The basket: 130 to 330 across, 240 to 330 down, with the four homes in it, each on a yellow plate at least 60 pixels wide.
- The work ground: 340 to 930 across, 200 to 520 down. Six plots, each a ring of white pebbles 100 pixels across, at (410, 420), (560, 400), (680, 450), (770, 340), (880, 430) and (700, 235). Plots 2 and 5 are on sloping ground. A tall living fan stands 50 pixels to the right of plot 4.
- The lost net lies across the old coral head at 400 to 540 across and 215 to 305 down, caught at three points that carry yellow rings when the net is the job.
- Ama's window: centred at 850 across, 110 down.
- The evidence column, 950 to 1280: the count of reef disturbed from 24 to 80 down, with its words; the placement strip from 90 to 330 down, one row for each set-down; a close look opens from 340 to 520 down.
- On the picture beside the claw, and moving with it, the lift lever: a yellow handle on a short upright slot, 150 pixels tall, always 90 pixels to the right of the claw. The wrist's two turn arrows, yellow, 56 pixels each, stand under the claw when a home is held.
- The tray: [from above] and [from the side], [test with the current], and the story button.

## The numbers, in `reef/claw-model.js` (not run; tune for feel)

- **Carrying.** The claw is picked up with a click and follows the pointer at up to 1 metre a second. The load swings: the swing grows with the pointer's speed and with every sharp turn, up to 30 degrees, and dies away in 2 seconds when the pointer is still. The level bubble shows it: in the middle when the swing is under 4 degrees.
- **Turning.** Each press of a turn arrow turns the wrist 30 degrees. A home fits its plot when its three feet lie inside the pebble ring; on the two sloping plots only one direction in four fits, and the home's shadow on the ground shows the feet.
- **Lowering.** The lift lever lowers the claw at the speed the handle is pulled. A height figure beside the claw shows metres above the plot.
- **Letting go.** A click on the claw opens it. A set-down is **gentle** if the swing is under 4 degrees, the height under 0.2 metres and the lowering speed at touch under 0.3 metres a second. Otherwise it is **hard**: a silt cloud, and the home sits crooked.
- **Two approaches.** [from above] brings the home straight down; Puffin's thrusters blow downward, so lowering faster than 0.3 metres a second raises silt even before touch. [from the side] slides it in low from the left with no downwash, but the load's path sweeps 60 pixels to the left of the plot, and at plot 4 a swing over 4 degrees brushes the tall fan.
- **Reef disturbed** counts one for each silt cloud, each touch of a living marker, a fan or a keep-clear stake, and each drag of the net across living reef.
- **The current test.** A slow push of water for 3 seconds. A crooked home, a home whose feet are not inside the ring, and a home on a sloping plot that was not turned to fit, rock visibly. A home that fits stands still.
- **The four homes** are a low dome, a tall frame, a flat tray of young coral and a tunnel. Any home fits any plot; there are six plots for four homes, and the child chooses.
- **The net.** Three snag points. A click with the claw within 30 pixels of a point, with the bubble in the middle, unhooks it. Lifting the net with a point still caught drags it across the living reef beside it: one disturbance for each point still caught. The freed net is folded into the basket's side pocket.
- **Help.** After two hard set-downs of the same home, "Show me" plays one gentle set-down with the drawn pointer.

**Results that must come out:** a home carried at a walk and held still for 2 seconds can always be set down gently; from above with a fast pull always clouds; from the side at plot 4 with a swing brushes the fan and with a steady hand does not; every home on a sloping plot rocks unless turned to the fitting direction; the net lifted after three unhooks disturbs nothing.

## Step by step

1. **Pages `told-1` to `told-3`.** Ama and the Broken Garden (W-R1). The markers: living reef carries small green flags with a leaf shape, and keep-clear stakes are striped red-orange and white; each can be clicked (W-R2). The page to try, with "Show me" (W-R3): the drawn pointer carries the claw, waits for the bubble, pulls the lever slowly and lets go. [start work] (W-R4).
2. **`markers`, before the first home is lifted.** A click on a green flag opens its card in the close look: what lives there (W-R5). A click on a striped stake opens its card: why nothing may touch it (W-R6). One of each makes `repair.markers`, and the lamps swing to light that patch in colour for three seconds.
3. **`net`.** Ama's bubble (W-R7). The three snag points carry rings. The child steadies the claw at each and clicks. Then the claw's ring is on the net's middle and the lift lever raises it. The strip gains a row.
4. **`homes`.** The four homes on their plates carry no outline, and neither do the plots, because which home goes where is the child's decision. A click on a home closes the claw on it. The child carries it, turns it, chooses [from above] or [from the side] (W-R8, W-R9), lowers it and lets go. The strip gains a row: the approach, a small drawing of the swing and the speed at touch, and what happened.
5. **A gentle set-down** rings softly, and within three seconds two or three small fish swim in from the blue and take up places in the home, and the nearest fan opens. **A hard set-down** thumps, clouds the picture round the plot for 20 seconds, and Florence states the swing and the speed (W-R10).
6. **`current`.** When all four homes are down, [test with the current] (W-R11) has the outline. The water pushes; loose homes rock, with small curved marks beside them, and the strip shows which. Florence states how many stood and how many rocked (W-R12).
7. **`mend`.** A click on any home lifts it again, and it can be turned, moved to another plot and set down again. [test with the current] can be pressed as often as the child likes. A home that rocked, clouded or touched a marker, and that now stands in the test with no new disturbance, makes `repair.again`. Set-downs by both approaches, each with a row on the strip, make `repair.ways`.
8. **`result`.** The lamps widen and the whole garden is in colour, with the fish in the homes. A small tag in the child's colour is on each home. Three lines stand in the evidence column, each a short name with its figure and then its mark (W-R13 to W-R15): homes that stand in the current, out of four; reef disturbed; the net. Florence's sentence is chosen from the record (W-R16, three cases), and Ama's bubble answers it (W-R17, two cases). The tray shows [work on it again] (W-R18), which returns to step 7, and [go on] (W-R19).

## Raising the level here

- **Visual:** the camera is in the water beside the claw. Colour lives only in the lamp pools, and the pools move as Puffin shifts. Silt hangs and thins. The mended garden, lit wide at the end, is the most beautiful picture of the level.
- **Interactive:** the load has weight. It swings with the hand, the bubble slides with it, and the lever lowers at the hand's speed. The skill is stillness.
- **Effects:** the sway bubble; silt; life arriving; the net's slither; the curved marks of a rocking home.
- **Experience:** the moment to tell a friend about is the fish moving into the home seconds after a gentle set-down.
- **Sound and music:** the claw's motor follows the lever; two clacks; a soft tap or a thump with the hush; three drop notes as fish arrive; the twang of each snag; the slow rush of the current test; the working music, low.

## The record

`repair: { first, shown, homes: [{ kind, plot, turn }], net }`, where `first` and `shown` are `{ stood, disturbed, setDowns: [{ approach, swing, speed, gentle }] }`. Ready-made: the net freed cleanly; homes on plots 1, 2, 4 and 6; one hard set-down from above and one rocking home on plot 2, both mended; reef disturbed 1.

## Pictures to prove it

At both sizes: both marker cards; the claw at a snag point with the bubble centred; a home carried with a wide swing and with none; the shadow of the feet on a sloping plot, fitting and not fitting; a gentle set-down with fish arriving; a hard one with its cloud; the fan brushed; the current test with one home rocking; the result. Each discovery's slip as it appears.

## Finished when

A person has carried and set down a home with a real mouse and says the weight feels right; the lift lever never leaves the picture or lies under Ama's window or the evidence column at any claw position; no plot, plate or snag ring is closer than 110 pixels to another pressable thing or lies under anything; every result that must come out comes out; with the sound off, the bubble, the height figure, the cloud and the strip tell everything; Ama's face is at least 150 pixels across.
