# Level 4: Model Checkpoint

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. About 8 minutes. Port 9645.

## What this level is for

A real shower falls on Willow Quay, three days before the big storm. The child goes out in it with Marisol, carrying a tablet that shows what the Twin expects from this rain, and measures the real water at four places. At one the Twin is right. At two it is wrong, and the reason can be seen standing in the street: the town has changed since the maps were drawn. At the fourth a sensor disagrees with everything else, and the right answer is to say the reading is uncertain and have it looked at. The child mends the Twin and watches its forecast move.

The record: "Compare the digital twin's predicted water levels with fictional stream gauges and street sensors. Identify where readings disagree, select a possible cause such as an outdated drain map or changed ground surface, and update the model." "A model is not the place itself."

The mistaken machines are the Twin, which is out of date in two places, and the street sensor at Ferry Steps. Florence states what each instrument reads and never says which is right until the evidence shows it.

## Place, camera, time and light

Day 3, 11:00, steady rain, outdoors, in the real town at full size. Soft grey light without shadows. Everything is wet: cobbles and tarmac reflect the sky and the lit shop windows, gutters run, puddles ring, and drops fall from the brim of Marisol's hat. The level begins with **the fly-out**: from the Twin's Mill Lane, through the rain-streaked glass, down into the real Mill Lane.

The camera stands in the street at the child's eye height, 1.3 metres, and never moves within a stop. Marisol is always in the left third, in waders and her green jacket, at least 320 pixels tall, turned towards the instrument. Between stops the camera travels along the real streets at walking height for 3 seconds.

## The arrangement in the picture of 1280 by 524

- **Marisol** takes 30 to 300 across.
- **The instrument** of the stop stands between 420 and 760 across and is at least 220 pixels tall, with its figures at least 22 pixels high.
- **Two or three other things** in the street carry yellow rings; each stop's list is below. None stands above 90 pixels down between 100 and 540 across.
- **The tablet** is held up in the right of the picture, 960 to 1260 across and 100 to 500 down, as a real object in a rain cover with drops on it. Its upper part, down to 250, shows the Twin from above with four yellow pins, one for each stop, and the child's place marked. Its lower part shows one tall staff with the Twin's band for the stop the child is at. This is the level's side column, and it is a thing in the scene.
- **The measuring staff** leans on Marisol's shoulder with a yellow ring at the stops where it is used.
- **The tray** holds the three cause buttons when they are needed, [the drain map is old], [the ground has changed] and [mark this reading uncertain], each with a picture, and the story button at the right.

## The four stops

The shower is 12 millimetres in one hour on damp ground. The Twin's ranges are for the complete Twin with the ready-made plan; the true figures come from the same shower on the true town.

| Stop | Instrument | The Twin's range | The real reading | What is in the street |
|---|---|---|---|---|
| Mill Brook footbridge (5, 5) | The stream gauge, read with the measuring staff | 30 to 40 | 35 | The brook, brown and fast; the brook-bank trees; a dipper on a stone |
| Mill Lane dip (6, 6) | Street sensor 1 | 15 to 25 | 5 | A wide new drain grate with "2025" cast in it and a strip of fresh black tarmac across the lane; a garden wall; a parked van |
| Fairground Field (5, 12) | Street sensor 2 | 0 to 5 | 15 | A supermarket car park where the tablet's map shows grass: trolleys, white lines, water sheeting off the tarmac into the road; the old fairground gate still standing |
| Ferry Steps (20, 8) | Street sensor 3, then the measuring staff on the numbered steps | 5 to 15 | The sensor says 45; the staff on the steps says 10 | Seaweed hanging over the sensor's eye; Tam in his shelter; the ferry rocking; the kerb, plainly not under half a metre of water |

After the right mend, the Twin's range at Mill Lane dip is 0 to 10 and at Fairground Field 10 to 20.

**Results that must come out** (`model-check.mjs`): the four ranges and four real readings within 5 centimetres, for the ready-made plan and for both starting boards of level 3; the two mended ranges hold their real readings; mending with the wrong cause leaves the real reading outside the range at every stop; a Twin told at Ferry Steps that its drain map is old gives a range that no longer holds the staff's 10.

## Step by step

1. **`flyout`.** From the Lantern Room, where rain runs down the glass and the Twin shows the shower as its light rain, the camera pushes in on the Twin's Mill Lane and through the glass. Florence's sentence is in the band throughout (W-K1).
2. **The pages `told-1` and `told-2`**, in the street at the footbridge. `told-1`: Marisol, the real rain, and that the tablet shows what the Twin expects (W-K2), with her bubble, which uses the words "gauge" and "sensor" and says what each is (W-K3). `told-2` is the page to try: lower the staff into the brook and slide its ring to the waterline (W-K4), with "Show me". The last page's button is [measure] (W-K5).
3. **`staff`, at the footbridge.** The child takes the measuring staff from Marisol's shoulder and lowers it into the brook with the pointer. It knocks on the bed and sways in the current. The waterline rides up and down it by 2 centimetres with the waves. A yellow ring on the staff is dragged to the waterline and clicks at every 5 centimetres; let go within 3 centimetres of the true line, it settles and the reading is taken, as a bright pin with its figure. Otherwise Marisol tilts her head, and Florence states that the ring is above or below the water (W-K6, two cases), and the child slides again.
4. **`carry`.** The pin is dragged to the tablet's staff, or the tablet is clicked. It lands on the Twin's band. Inside, the band glows once. The first pin to land makes `check.compare`. Florence states the Twin's range, the real reading, and that the reading is inside the range (W-K7). The stop's pin on the tablet's map turns from yellow to the child's flag. The three other pins are pressable; none has the outline, because the order is the child's.
5. **`walk`.** A click on a tablet pin walks the camera there in 3 seconds along the real streets, past things the child knows from the Twin. Florence names the place (W-K8, one for each stop).
6. **`sensor`, at Mill Lane dip, Fairground Field and Ferry Steps.** The sensor's box has a yellow ring. The child lifts its lid with an upward drag, or a click, and its screen shows a figure with its unit. The reading is taken as a pin. The second instrument read, at a different stop from the first, makes `check.points`.
7. **`outside`.** Carried to the tablet, the pin lands outside the band, trembles, and the band stays dull. Florence states the two figures and that the reading is outside the Twin's range (W-K9, two cases: lower, higher). She does not say why. Marisol looks up and down the street and says in a bubble that something here is not what the Twin thinks it is (W-K10). The ringed things in the street can now be clicked; each gives a close look for as long as the child wants, with one sentence of Florence's stating what is seen (W-K11, one for each ringed thing in the table above). On the tablet, a click on the map shows the Twin's layer for this square: its drains with the year 2009, or its ground cover with the year of the paved sheet in use.
8. **`cause`.** When a reading is outside the range, the three cause buttons stand in the tray with no outline. The child may press one at any time, before or after looking round.
   - **The right mend** at Mill Lane dip is [the drain map is old], and at Fairground Field [the ground has changed]. On the tablet the square is redrawn in a small wave: a new drain lid appears with the child's flag, or the grass turns to paved tiles. The band slides to its new place and now holds the pin, which settles, and the band glows. Florence states the old range, the new range and the reading (W-K12). The first right mend makes `check.update`.
   - **A wrong cause** redraws the square as that cause would, the band moves and still does not hold the pin, and the pin goes on trembling. Florence states the new range and that the reading is still outside it (W-K13). [undo that] stands in the tray, still, and puts the Twin back.
   - **[mark this reading uncertain]** pins the child's wavy flag on the reading and changes nothing in the Twin. At Mill Lane dip and Fairground Field, Florence states that the reading is marked uncertain and that the Twin has not been changed (W-K14), and the cause buttons stay, so the child can still mend.
9. **`steps`, at Ferry Steps only.** The sensor says 45, and its chirp is cracked. After the pin has landed outside the band, the measuring staff gets its ring. Tam comes out of his shelter and points at his painted steps, and his bubble says he reads the tide off them every day (W-K15). The child lowers the staff on the step, as in step 3, and reads 10. That pin lands inside the band, beside the trembling 45. Florence states the three figures: the Twin's range, the sensor and the staff (W-K16). Now [mark this reading uncertain] is the right press: the wavy flag goes on the 45, Marisol tags the sensor with a card on a string for Kofi to look at, and Florence states that two measures at this place agree with the Twin and one does not (W-K17). If it is the first right answer of the level, it makes `check.update`. If the child presses a cause here instead, the wrong-cause case of step 8 plays, and the staff's 10 is now outside the range as well.
10. **`done`.** [go on] is in the tray, still, once two stops have been read, and has the outline when all four are settled. Pressed, the tablet's map fills the right of the picture with the four stops, and four result lines stand beside it (W-K18 to W-K21): places measured, out of 4; readings inside the Twin's range at first, out of those measured; mends made to the Twin; readings marked uncertain. Florence's sentence is chosen by the record (W-K22, three cases: all four settled rightly; some left; a wrong mend left in). Marisol shakes the rain from her hat. A last bubble from Kofi, on the tablet, says he has found seaweed on the Ferry Steps sensor (W-K23), only if that reading was marked uncertain.

## Which press is the next one

The staff at step 3, the tablet at step 4, the sensor's lid at step 6. The tablet's pins, the ringed things and the cause buttons never have the outline.

## Discoveries (each once only)

- `check.points`: the second instrument read, at a different stop. `at` is that instrument.
- `check.compare`: the first pin landing on the tablet's band. `at` is the tablet's staff.
- `check.update`: the first right mend, or the right uncertain mark at Ferry Steps after the steps were measured. `at` is the redrawn square on the tablet, or the wavy flag.

## Raising the level here

- **Visual.** This is the only mini-game outdoors and it must feel like being out in the rain: streaks at an angle, splashes on every flat thing, rings in every puddle, water running along the kerb and turning into the new grate, the brook brown and quick with foam at the bridge, shop windows glowing warm, breath showing. After four levels of the pale Twin, the colour and wetness of the real town is the point.
- **The feel of the main action.** The staff has length and weight: its foot swings behind the pointer, it knocks on the bed, the current pushes it downstream a little and the child's hold pulls it straight. The ring slides with a click at each 5 centimetres while the waterline bobs. The sensor's lid lifts against a spring.
- **Effects.** The fly-out through streaked glass. The real pin dropping on the band: settling and glowing inside, trembling outside. The Twin's square redrawn on the tablet in a small pin wave, and the band sliding to its new place. At Fairground Field, water sheeting off the car park exactly where the tablet shows grass. At Ferry Steps, seaweed swinging over the sensor's eye each time a wave slaps the wall.
- **The moment.** Looking down at a wide new drain with "2025" on it, and at a tablet that says there is no drain there.
- **Sound and music.** The out-in-the-rain piece starts as the fly-out lands. Rain on a hood, close, for the whole level; gutters; a car far off on a wet road. The staff knocks on the bed and the brook chuckles round it; the ring clicks. A sensor's latch and chirp, cracked and too fast at Ferry Steps. A pin inside the band is a clean bell between the band's two notes; outside, the same bell a tritone away. The mend is a small pin wave and the band's two notes sliding. Tam's shelter door, the ferry's ropes creaking.

## What each choice changes

The Twin keeps its mends and its wrong mends: every later forecast is made with them. A square mended rightly carries the child's flag on the Twin. The Ferry Steps sensor wears its tag in the real town. A stop that was not visited stays as the Twin had it, and in the final challenge the real water there falls outside the Twin's range.

## How the child tries again

Every reading can be taken again, every mend undone, and every stop visited again from the tablet. On a second play of the level the same shower falls and the same things are true.

## The record

`check: { first, shown }`, each `{ stops: { brook, lane, field, steps: { read, inside, cause, right } }, uncertain: [...] }`. Ready-made: all four read; the two right mends; Ferry Steps marked uncertain after the steps were measured.

## The counts expected

`moveOn` 4, `decisions` at least 6, `nexts` 3, `firstAction` within 30 seconds of the last page, `longestWait` at most 6 seconds.

## The sample path for `play.mjs`

The fly-out; the pages with "Show me"; the staff, the ring set 10 too high, then right; the pin to the tablet; the Mill Lane pin; the lid; the pin to the tablet; the grate's close look; the tablet's drains layer; [the ground has changed], then [undo that], then [the drain map is old]; Fairground Field; the lid; the car park's close look; [the ground has changed]; Ferry Steps; the lid; the pin; the staff on the steps; [mark this reading uncertain]; [go on]. A second path, `--careless`, reads two stops, presses [mark this reading uncertain] at the lane and goes on.

## Names for `?at=`

`flyout`, `told-1`, `told-2`, `brook`, `staff-in`, `ring`, `inside`, `walk`, `lane`, `lid`, `outside-low`, `grate`, `layer-drains`, `mend-drain`, `wrong-cause`, `field`, `outside-high`, `carpark`, `mend-ground`, `steps`, `sensor-45`, `steps-staff`, `uncertain`, `done`.

## Finished when (each with a picture at both sizes)

1. Each of the four streets is a wet, lit picture with Marisol at her size and the instrument's figures readable.
2. The staff in the brook shows the waterline and the ring with its figure.
3. The tablet's band and its pins can be read, and a pin inside the band can be told from one outside it without colour.
4. The new grate and the car park can each be recognised in their close looks, and the tablet's layer beside them shows the year.
5. The mended band holds the pin at both stops.
6. At Ferry Steps the 45 and the 10 stand side by side on the tablet with the band.
7. No bubble, close look or slip lies over the tablet, the instrument, a ringed thing or the tray.
8. `mouse.mjs` lowers the staff, slides the ring and lifts a lid with the real mouse, by drag and by click.

## The three things most likely to go wrong

1. Rain can turn a picture grey and flat. Each street has one warm lit window and wet reflections, and the people's faces are lit from the tablet.
2. The cause buttons could be pressed as a guess. The wrong cause is shown honestly, with the band moving the wrong way, and can be undone.
3. The child may think the sensor at Ferry Steps is Florence's reading. Florence's sentences always name the instrument.
