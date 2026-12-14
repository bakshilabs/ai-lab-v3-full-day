# Level 3: Navigation Malfunction

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. The words in quotation marks below are used exactly as written until the writer's file replaces them; a sentence marked "needed" is not written here, is listed in `../../WORDS-NEEDED.md`, and comes from the writer. Nothing on the screen says "trial" or "placeholder". About 8 and a half minutes. Port 8964.

## What this level is for

The child sits in the flight simulator and deliberately throws trouble at Compass, the navigation computer, to see whether it can cope when a flight is not ordinary. When Compass goes wrong, the child works out where the mistake came from. There are three kinds of cause and the child meets them by hand: a part that is reading wrongly, information that is out of date, and something Compass assumed that is no longer true. At the end two troubles arrive together, Compass says honestly "I cannot tell", and a person takes over.

## Place, camera, time and light

- **Inside the simulator cockpit in the Sim Dome, at 12:30 on day two.** The cockpit is a copy of Kestrel's capsule: small, padded and dim. The light is blue, and it comes from the instruments and from the window, so faces are lit from in front and can be read clearly. This is a dim scene of the blue and readable kind, never black.
- **The camera** is the child's own eyes in the right-hand seat, looking forward. It never moves in this level.
- **The window** fills the upper half of the picture from edge to edge. Through it is the simulated flight: the curve of the Earth, pale blue, low in the window, a dark blue sky above it with a few stars, and **the path**, a line of twelve large glowing rings leading away and upward, each numbered in figures from 1 to 12. The rings are pale teal, never yellow. When the simulated rocket is on its path, the next ring sits in the middle of the window. When it is off its path, the rings slide towards one side.
- **Zara** sits in the left-hand seat, seen in three-quarter view at the left edge of the picture, at least 380 pixels from the top of her head to her knee, in her pale blue flight suit, with her hands resting off the stick. **Tomas** leans in through the round hatch at the right edge, at least 300 pixels tall, with a tablet under his arm.
- **Compass** sits in the middle of the picture on top of the instrument panel, just under the window: the round unit with its ring of light and its arrow, at least 120 pixels across. A small sign beside it shows what Compass says.
- **The instrument panel** fills the lower third of the picture and is part of the cockpit, not an overlay. From left to right it holds: **three round instruments**, each at least 90 pixels across, which are Compass's three sources: "Star camera" (marked with a star), "Gyro" (marked with a spinning top) and "Ground radar" (marked with a dish); then, in the middle and larger, the screen **"Where are we?"**, at least 200 pixels wide, which shows the path as a straight band seen from above with a centre line and two edge lines; then **the fuel gauge**, with a hatched band labelled "usual"; then, clipped to the panel on the right, **two cards**: "Wind map", which carries a date and time in figures, and "Route plan", which shows the planned line through the twelve rings and has a clip for notices.
- **The trouble switches** are three big toggle switches in a row on a panel above the window, at the top edge of the picture, in its right-hand half and never nearer than 520 pixels to the left edge at 1280 by 720, so that the row beside the map button stays free for a discovery's slip. Each is at least 64 pixels across with a picture and words under it, printed on the panel: "A drifting gyro" (a tilted spinning top), "Yesterday's wind map" (a torn calendar page) and "A closed route" (a barrier).
- **A roll of grey tape** sits on the panel beside the three instruments.
- Booster is asleep on top of the simulator outside; his tail hangs in the corner of the hatch.

## Compass and the numbers

Everything here is decided by `base/compass-model.js`.

- **A flight** is twelve rings and takes 10 real seconds at ordinary speed. Position is measured in ring-widths to the left or right of the centre of the path. The path is one ring-width wide on each side of its centre. If the simulated rocket is more than one ring-width from the centre, it has left its path and the simulation stops.
- **How Compass decides.** Each of the three sources tells Compass where it believes the rocket is. Compass takes the middle point of all the sources it is using and steers so that this point sits on the centre line. So if one source is wrong by 3, Compass is wrong by 1, and the rocket really flies 1 away from the centre. Compass never doubts a source by itself. If Compass has fewer than two sources that it can use, its ring blinks pale blue, a question mark shows, it says "I cannot tell.", and it stops steering.
- **"Where are we?"** shows one dot for each source the child has clicked: a star-shaped dot, a top-shaped dot and a dish-shaped dot, each where that source says the rocket is. The dots differ in shape as well as in colour.
- **Trouble 1, a drifting gyro.** From ring 4 the gyro reads wrongly, to the right, by half a ring-width more at each ring: 0.5 at ring 5, 2 at ring 8, 3 at ring 10. The other two sources are right. The simulation freezes at ring 8, where the rocket is two thirds of a ring-width off and the rings have slid to the left in the window. Left alone, the rocket leaves its path at ring 11. With the gyro covered, Compass flies the centre line.
- **Trouble 2, yesterday's wind map.** All three sources are right and agree. The wind map Compass has loaded is dated yesterday, and today's wind pushes the rocket sideways from ring 3. Compass keeps correcting late, flies crabwise and uses more fuel. The fuel needle falls below its "usual" band by ring 6, where the simulation freezes. Left alone, the fuel runs out at ring 10 and the simulation stops. With today's wind map loaded, Compass flies the centre line and the fuel stays in its band.
- **Trouble 3, a closed route.** All three sources are right and agree. At ring 3 a notice slip arrives on the clip of the route plan: "Rings 8 and 9 are closed. Storm." A dark blue-grey bank of storm cloud appears across rings 8 and 9 in the window. Compass does not read notices: it assumes that the route it planned is still open. The simulation freezes at ring 6, with the storm plainly ahead. Left alone, the simulation stops at ring 8. When Compass is given the notice, it flies a side path of four extra rings that curves round the storm and rejoins at ring 10.
- **The double trouble, set by Tomas:** the drifting gyro as above, and "Sun in the star camera", in which the star camera reads wrongly to the right by 2.5 ring-widths from ring 5 to ring 9. The simulation freezes at ring 5, where the three dots stand in three different places and the rocket is at the edge of its path. With only the gyro covered, Compass is wrong by 1.25 and the rocket leaves its path at ring 6. With only the star camera covered, the rocket leaves its path at ring 9. With both covered, Compass has one source and says "I cannot tell."
- **Covering a source that is not at fault** never helps: covering a good sensor in trouble 1 makes the rocket leave its path sooner, and in troubles 2 and 3 it changes nothing.

**Results that must come out** (proved by `base/model-check.mjs`):
- With no trouble, the rocket stays within a tenth of a ring-width of the centre for all twelve rings and the fuel stays in its band.
- Each of troubles 1, 2 and 3, left alone, stops the simulation before ring 12, and each is put right by exactly one of the five things the child can point at.
- In trouble 1 the gyro's dot stands at least one and a half ring-widths from the other two at the freeze. In troubles 2 and 3 the three dots are within a tenth of a ring-width of each other.
- In the double trouble, covering either sensor alone still ends with the rocket off its path, and covering both makes Compass say "I cannot tell."

## Step by step

### Part one: the ordinary flight

1. **The level opens with two instruction pages** (`pages()`, `seen: 'rocketbase.nav.told'`). Zara straps in and nods at the child.
   - Page `told-1`. Zara's bubble opens above her head and stays while the page shows: "Welcome to the simulator. Nothing in here is real, so nothing in here can hurt us. Compass does the steering." `point()` rings Compass. Florence: "This is Compass, the navigation computer."
   - Page `told-2`. `point()` rings the three instruments, one after another. Florence: "Compass works out where we are from the star camera, the gyro and the ground radar." The page's button is "Next".
   Then play begins. Tick's voice comes over the radio as two notes, and the sign by Compass shows Tick's words: "Ordinary flight. Clear route. Fresh wind map. All parts working." Florence: "Press Fly to watch an ordinary flight." The yellow button "Fly" is on the panel at the right, under the two cards, in its own fixed place. "Pause" stands at the left end of the band while any flight runs.
2. **The ordinary flight**, 10 seconds. The rings come towards the window and pass round it one by one, each dead centre; the Earth's curve sinks slowly; Compass's arrow points straight up the path; its sign says "On course." Tick: "Twelve rings of twelve. Navigation passed." Tomas grins and leans in further. Tomas: "Space is never that tidy. Choose some trouble for Compass. I will not tell it."

### Part two: one trouble at a time

3. **The child chooses a trouble.** Florence: "Flip one of the three switches above the window, then press Fly. Compass does not know which one you chose." The three switches have yellow handles. One switch can be on at a time; flipping another turns the first off. Choosing is a decision.
4. **The flight with trouble.** The child presses "Fly". The flight runs until its freeze. Just before the freeze the thing in the window goes visibly wrong: the rings slide to one side, or the fuel needle sinks and Compass's arrow strains to one side, or the storm bank stands across the path ahead. Compass's sign still says "On course." Zara's eyebrows go up. The simulation freezes with a soft chime; the rings stop. Florence: "I have paused the simulation. Compass says it is on course, but something is wrong. Click things on the panel to find out what."
5. **Looking.** Each of these is on a yellow ring and gives its evidence when clicked:
   - Each of the three instruments puts its dot on "Where are we?", and Florence says where it is, for example: "The gyro says we are far to the right of the centre." or "The star camera says we are on the centre line."
   - When all three dots are up, Florence compares them: "Two dots agree and one stands by itself." or "All three dots agree. The sensors are telling the same story, so the trouble is somewhere else."
   - The wind map: the card lifts and its date and time show large. Florence: "This wind map is from yesterday at 12:30." or, when it is today's, "This wind map is from today at 12:15."
   - The route plan: the card lifts with its clip. Florence: "A notice says rings 8 and 9 are closed. Compass's plan still goes through them." or "There are no notices. The plan matches the route."
   - The fuel gauge: "The fuel is below its usual band. Compass is working harder than it should." or "The fuel is in its usual band."
6. **Pointing at the culprit.** When the child has looked at two or more things, the roll of tape goes onto a yellow plate. The first time, this is a page that asks the child to try (`pages()` with `tryIt`, name `tape`, `seen: 'rocketbase.nav.tape'`), with `point()` on the tape; on later troubles the same words are Florence's plain instruction. Florence: "What do you think went wrong? Drag the tape onto the thing you want Compass to stop trusting, or click the tape and then click it. Then we fly again and see." The page is ready when the child has picked the tape up or put it on something. "Show me" plays a drawn pointer that clicks the tape, so that it lifts and the five places lift with it, and then clicks the tape's own plate to put it back; it tapes nothing, because showing a choice would be advice. The five things that can be pointed at lift and their rings thicken while the tape is held, without any glow: the three instruments, the wind map and the route plan. This is a decision. What happens depends on the thing:
   - A sensor is covered with a cross of tape, and Compass stops using it.
   - The wind map is taped over, and Tomas hands in today's map through the hatch.
   - The route plan is taped over, and Tomas hands Compass the notice, so that Compass plans again.
7. **Flying again to see.** The yellow button "Fly again" is in the Fly button's place. The flight runs again from ring 1 at twice the speed, 5 seconds, with the same trouble.
   - **If the culprit was right**, the rings come dead centre (or curve round the storm), the fuel stays in its band, and the flight reaches ring 12. Zara taps the panel twice. Florence gives the result with its kind of cause, and it is held (`hold()`, name `solved`) until the child presses "Next": "Twelve rings of twelve. The gyro was drifting. That was a part going wrong." or "Twelve rings of twelve. The wind map was a day old. That was out-of-date information." or "Twelve rings of twelve. Compass had assumed its route was still open. Its plan needed to change."
   - **If it was not**, the same thing goes wrong again and the simulation freezes at the same place. Florence, without blame: "The same thing happened, so that was not the cause. Take the tape off and look again." The tape comes off with a click on it. The child looks and points again, as often as needed.
8. **The next trouble.** Tomas takes the tape off everything. Florence: "That is one trouble Compass can now cope with. Flip a different switch." The switch already solved shows a small sticker of its picture on Compass's side, which is not yellow and has no outline. The child must solve two troubles to go on, and may solve all three. After two, the button "On to Tomas's test" appears at the right end of the band (moving on), and the third switch stays yellow.

### Part three: two troubles together

9. **Tomas's test.** Tomas holds up two fingers. Tomas: "Now my favourite. Two troubles at once: the drifting gyro, and the Sun shining straight into the star camera." Florence: "Two things are wrong at the same time. Press Fly." The flight freezes at ring 5.
10. **Looking.** The child puts up the three dots. They stand in three different places. Florence: "No two dots agree. I cannot tell from these which sensor is right." The tape is on its yellow plate.
11. **One tape.** The child tapes one sensor and flies again. Whichever it is, the rocket still slides off its path, and the simulation freezes. Florence: "Compass is still off its path. One of the two sensors it is using must be wrong as well." The first tape stays on.
12. **Two tapes.** The child tapes a second sensor. If the two taped are the gyro and the star camera, Compass's ring blinks pale blue, a question mark shows, and its sign says "I cannot tell. I have only one source." If one of the two taped is the ground radar, the flight still goes wrong when flown, Florence says "That did not help. Try covering a different one.", and the child changes the tape. When Compass says "I cannot tell.", Florence: "Compass has one source left and nothing to check it against. So Compass says it cannot tell. That is the right thing for it to say." One yellow button appears in the Fly button's place: "Hand over to Zara". This is a decision.
13. **A person flies.** Zara takes the stick. Zara: "I have it." She flies the rest of the path in 6 seconds by looking out of the window and at the ground radar: the rings come back to the middle, a little unevenly, with a human wobble. Twelve of twelve. Zara lets go of the stick and shakes her hand out. Zara: "Not as smooth as Compass. But I knew which way was up."
14. **The result, evidence first.** A strip of paper prints from the panel and Tomas pins it by the hatch: the troubles the child solved, each with its picture and its kind of cause, how many times the child pointed before each was found, and the last line, "Two troubles together: Compass said it could not tell, and Zara flew." The line for each solved trouble has two forms, found at the first try and found after more than one, and all six are needed (W31 to W36). Florence says the strip's last line in its own words. A tick follows when the hand-over was made, and a dash when the child went on without it.
15. **Trying again and going on.** Two buttons. In the Fly button's place: "Throw more trouble" (which returns to step 3 with all three switches open and the stickers kept). At the right end of the band: "Finish" (moving on). Flights on a repeat play at twice the speed, and Florence says so. Earlier strips stay pinned by the hatch and can be clicked to be read again. The result of the first try is written to the record at step 14 of the first try and never replaced.
16. **The end.** Tomas paints a small compass-star badge on a card for the Evidence Wall. Florence: "Compass has met trouble on the ground, where it is safe to meet it. But what should Kestrel do by itself when something goes wrong on launch day?" Button at the right end: "Play again" when opened by itself, or the words given by `?next`.

## Where the words wait, and which press is the next one

- **Nothing here moves on by itself.** The two opening pages, the page for the tape and the held result of each solved trouble wait for the child. Compass's sign and the words that accompany a flight the child is watching pass with the flight; at a freeze Florence's sentence stays until the child clicks something.
- **One bubble and one lifted card at a time.** No card, bubble or sign covers a switch, an instrument, the map screen, the tape or the Fly button.
- **The next press**: "Next" on each page and each held result; "Fly" for the ordinary flight. **None of the three switches has the turning outline**, because which trouble to throw is the child's own choice; once a switch is on, "Fly" has it. At a freeze the outline stands on the first thing in this order that has not been looked at: the star camera, the gyro, the ground radar, the fuel gauge, the wind map, the route plan. When two things have been looked at the tape's plate has it. **While the tape is held none of the five places has it.** With the tape on something, "Fly again" has it. In Tomas's test the order is the same, and when Compass says "I cannot tell." the outline is on "Hand over to Zara". After the result it is on "Finish".
- **"Pause"** is a small still yellow button at the left end of the band while any flight runs, also Zara's own. It stops the rings, the fuel, Compass and the sound where they are, and the same button carries on.
- **The slip of a discovery rises at the top** (`glass(DISCOVERIES, { slip: 'top' })`), beside the map button, because the whole instrument panel at the foot of the picture can be pressed. The switches stand to the right of it.
- **Review and recovery.** A culprit that was not the cause is put right by taking the tape off and looking again, as often as needed, and Florence never blames. Earlier strips stay pinned by the hatch and can be clicked to be read again. "Throw more trouble" takes away no badge, sticker or discovery.

## Discoveries (each once only, with the shared module's `found()`)

The level calls `glass(DISCOVERIES, { slip: 'top' })` once when its page is built. The slip carries the discovery's sentence, and Florence does not say it as well.

- `nav.sources`, noticing: in one freeze, the third dot has gone up on "Where are we?". `at` is that screen. The slip says: "You asked all three sources, not just one."
- `nav.compare`, testing: the child has seen one freeze in which one dot stood apart and one freeze in which all three agreed, at the moment the second of the two is on the screen. `at` is "Where are we?". The slip says: "You found that sensors can agree and Compass can still be wrong."
- `nav.diagnose`, improving: the child pointed at a culprit and the flight after it reached ring 12. It is made the first time this happens, even after earlier tries that did not, because the proof is the flight. `at` is the thing that was taped. The slip says: "You changed one thing, flew again, and the flight proved it."

## What each choice changes

- Which trouble flies, what Compass does and whether a fix works are all decided by `base/compass-model.js` from the child's switches and tape.
- On the base map: Compass is seen through the capsule window with a sticker for each trouble it has met, the screen over the Sim Dome's door shows the child's last flown path, the compass-star badge is on Kestrel and the fourth flag is up.
- The Evidence Wall's third card lists the troubles the child solved and the hand-over.

## The record

Field `nav`: `{ solved: [ { trouble, tries } ... ], double: { taped: [ source ... ], handedOver }, first: { trouble, tries }, last: { solvedCount, handedOver }, tries }`. Ready-made value: `solved` holds the drifting gyro with 1 try and the closed route with 2 tries; `double` is `{ taped: [ 'gyro', 'star' ], handedOver: true }`.

## Sounds

The low hum of the simulator; a heavy click for each switch; a soft rising tone as each ring passes, the same note when centred and a lower one when off centre; Compass's two soft notes; the pause chime; the rip of tape; a low falling tone when the simulation stops, never a buzzer; radio notes for Tick; the ding for a flight of twelve rings; the tune at the end. The eight-bit piece belongs to the joined game and plays quietly here.

## The counts expected

Presses that only move on: 3 ("On to Tomas's test", "Finish" and the last button). "Next" presses: 5 on the sample path (two opening pages, the page for the tape, and the held results of two troubles). Decisions: at least 7 on the sample path (two switches, three tapes in part two, two tapes and the hand-over in part three). Longest wait: 10 seconds (the ordinary flight). First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the two pages, waiting 30 seconds without the mouse on each. Fly the ordinary flight. Flip "A drifting gyro"; fly; put up three dots; tape the gyro; fly again (twelve of twelve). Flip "A closed route"; fly; put up three dots; look at the wind map; tape the wind map; fly again (the same thing happens); take the tape off; look at the route plan; tape the route plan; fly again (twelve of twelve). On to Tomas's test; fly; put up three dots; tape the gyro; fly again; tape the star camera; hand over to Zara; finish. The `--again` path uses "Skip the instructions", presses "Show me" on the page for the tape, presses "Pause" in the middle of a flight, and tapes the ground radar first in Tomas's test. Each path takes a picture of every discovery's slip as it appears.

## Names for `?at=`

`told-1`, `told-2`, `ordinary`, `choose`, `freeze`, `dots`, `tape`, `not-it`, `fixed`, `solved`, `double`, `cannot-tell`, `zara`, `result`, `end`. Every one opens alone.

## Finished when

- The rings are plainly centred in an ordinary flight and plainly to one side in a troubled one, and the storm bank is plain at the freeze of trouble 3.
- The three dots differ in shape, and "one stands apart" can be seen at a glance on "Where are we?".
- Dragging and click-then-click both work for the tape and all five things, and tape dropped anywhere else goes back to its plate with a word from Florence: "Put the tape on a sensor, the wind map or the route plan."
- A wrong culprit always leads to the same trouble showing again, and never to a dead end or an empty box.
- Zara and Tomas are at the sizes given, lit from in front, and react at every step.
- No card, bubble or sign covers a switch, an instrument, the map screen, the tape or the Fly button.
- Compass's "I cannot tell." is shown with the blinking ring, the question mark and the words together.
- Every page and every held result is unchanged after 30 seconds without the mouse; "Show me" leads to "Next" and tapes nothing; and "Skip the instructions" shows on a second visit.
- Only one thing has the turning outline in every picture, no switch and no place for the tape ever has it, and nothing glows.
- Each of the three slips appears at the top beside the map button and covers no switch.
- "Pause" stops a flight within a fifth of a second and nothing moves while it is paused.
- Every pointing ring rings its target and stays on the screen at 1280 by 720 and at 1366 by 768.
- `play.mjs` runs both paths to the end and is changed whenever a step of this level changes.

## The three things most likely to go wrong

1. The cockpit is too dark to read. The instruments and the window must light the panel and both faces, and a picture taken at the freeze must show every label without strain.
2. The child cannot see that the rocket is off its path, because rings in a dark sky give no sense of sideways. Keep the next ring large, draw a faint line through the centres of the rings, and slide the whole line across the window.
3. The panel becomes a wall of small instruments. There are only eight things on it; keep each at the size given, keep the map screen the largest, and put nothing else on the panel.
