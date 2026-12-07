# Level 0: the opening, "One machine, every job"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 4 minutes with the journey. Port 9101.

## What this level is for

Before the child is given a team, the child feels with their own hand why one machine cannot run a port. Atlas can do every job, but only one at a time, and the child is the one who has to choose where Atlas looks. However well the child plays, most of the boxes are still waiting at the end. The child then chooses the two personal marks that run through the whole game: a house flag, and what is inside a box of their own.

There are no Discovery Points in this level.

## Place, time and light

The west end of the quay at 06:00. The sky is deep blue overhead and peach over the sea, the port's lamps are still lit and throw warm pools on the stone, and the water is like glass. During the level the sun rises out of the sea at the left of the picture, so the last picture is in full gold light. The tide is high. The tower's digital clock runs from "06:00" to "06:45" during the toy, one minute for each second.

## The camera

At a child's height on Roll-call Square, looking east along the quay. Marla stands at the right in the foreground with her mug, at least 300 pixels tall, and Finn beside her at least 220 pixels tall. Atlas stands on its wheels at the foot of the tower at the left of the foreground, at least 280 pixels tall, with its nine job tags on its nine arms and one lamp on top of its cabinet. The quay runs away from the camera with four places along it, each clearly separate and each at least 110 pixels across: the harbour mouth with Sea Otter waiting outside, crane B over the Middle berth, the yard with one carrier, and far off at the top of the picture the gate with a line of lorries. The four places must not hide one another. The camera does not move during the toy.

## Step by step

1. **The world map.** The map of twelve games is shown with games 1 to 9 finished and Smart Port glowing softly on the south-east coast. Florence: "Everything the city needs comes in by sea. Today the port needs a new shift leader. That is you." One yellow button in the story place: "Sail to Smart Port".
2. **The journey, 12 seconds.** The water bus leaves the jetty below Florence's house, runs down the river through the nature reserve, comes out on the sea, turns east along the coast and slides into the harbour as the sun's first edge shows. Florence, during the ride: "We are going down the river and along the coast. Look for the three tall cranes." There is nothing to click, and her box is never empty.
3. **Arrival.** The camera settles at the quay. Marla, in a bubble: "Good morning. This is Atlas. Atlas has run this port alone for years." Atlas blinks slowly and its reels turn. Florence: "Atlas can do every job in the port, but Atlas has only one lamp. Work happens only where the lamp points. Click a place to point the lamp there." The four places each stand in a yellow ring. The first action is possible within 25 seconds of the arrival.
4. **The toy, 45 seconds of the clock.** The clock starts at the child's first click. Atlas's lamp throws a soft white beam to the place the child clicked, and that place works while the beam is on it. Every piece of work takes 3 seconds of beam.
   - The harbour mouth: a ship waiting there is guided to its berth. Sea Otter waits from the start. Puffin arrives outside at "06:20" and sounds its horn.
   - The crane: one box is lifted from a berthed ship to the quay.
   - The yard: one box on the quay is carried to the gate.
   - The gate: one box at the gate is loaded on a waiting lorry, and the lorry drives away.
   Each ship carries 6 boxes, so there are 12 in all. A lorry joins the line at the gate every 3 seconds until 12 have come, so all 12 are there before the end. Where there is nothing to do, the beam shines on nothing and Atlas's face shows a small shrug. A small plain counter at each place shows what is waiting there, as figures with a picture: boxes on the ship, boxes on the quay, boxes at the gate, lorries in the line. The child may move the beam as often as they like, and a move takes no time. Florence, at 15 seconds: "While Atlas lifts a box, nobody is loading the lorries." Florence, at 30 seconds: "Another ship is waiting outside. Atlas can only look one way."
5. **The result, evidence first.** At "06:45" the beam goes out and everything stops where it is. The camera stays. The line of lorries at the gate and the boxes still on the ships are plain to see. Then a plain wooden tag hangs by the gate: "3 of 12 boxes reached a lorry" (the figure is the child's own). Florence's sentence is made from the same count: "You helped Atlas move 3 of the 12 boxes. 9 lorries are still waiting. Nobody could do better with one lamp." If the child moved none: "No box reached a lorry yet. 12 lorries are waiting. Even with a helper, one lamp is not enough." There is no tick or cross here, because nothing was right or wrong. Two buttons: "Try once more" in the action place, which runs the toy again at the same speed, and "Meet the team" at the right end.
6. **The team arrives.** The shed door behind Atlas rolls up and the four agents come out one after another into the sunrise and stop in a row, each giving its own notes: Beacon, Lofty, Tally and Rumble. This takes 6 seconds. Atlas looks at them and its reels spin faster. Marla: "Four new agents. Each one does one kind of job." Florence: "A team needs a flag. Choose the house flag for your shift."
7. **The house flag.** Four flags, each at least 120 pixels wide, hang on a line across the picture, each on a yellow plate: coral and white stripes, a teal cross on white, a violet diamond on white, and deep blue and white squares. A click hoists that flag on the tower's mast, and it appears on each crane cab and on each agent's side, one after another, with a snap. Clicking another flag changes it. This is a decision.
8. **Your own box.** Finn points at Sea Otter's deck, where one box now carries the child's flag on its doors and the number "07". Finn: "That one is yours. What is inside?" Three large picture cards on yellow plates: "Kites", "Bicycles" and "Drums". A click paints a small picture of that thing on the box's side. This is a decision. Florence: "Box 07 is yours. Keep an eye on it today."
9. **The end.** Florence: "First the team needs its jobs. Atlas is holding all of them." Button at the right end: "Give out the jobs", or the words given by `?next`.

## The numbers behind it

- Work at a place needs the beam for 3 seconds without a break. If the beam leaves early, that piece of work starts again.
- A ship must be guided before the crane can lift from it. A box must be lifted before it can be carried, and carried before it can be loaded.
- The most that perfect play can move in 45 seconds is 4 boxes. The builder proves with `port/sim-check.mjs` that no order of clicks moves more than 4 of the 12.
- **Results that must come out:** no clicks moves 0 boxes; perfect play moves 4; pointing at the harbour mouth once and then only at the crane moves 0 boxes to a lorry and leaves 6 boxes on the quay; and the number of lorries waiting at the end is always 12 less the boxes moved.

## What each choice changes

- Where the child points the lamp decides which boxes move and where the queues grow.
- The flag is shown on the tower, the cranes and the agents in every later level and on the port map. The contents are painted on box 07 wherever it appears, and are in the photograph in the closing.

## Trying again

"Try once more" runs the toy again as often as the child likes. The first result is recorded once.

## The record

Field `flag`: `{ flag, inside, first: { moved }, last: { moved }, tries }`. `flag` is `'stripes'`, `'cross'`, `'diamond'` or `'squares'`. `inside` is `'kites'`, `'bicycles'` or `'drums'`. Ready-made value: `{ flag: 'stripes', inside: 'kites', first: { moved: 2 }, last: { moved: 2 } }`.

## Sounds

Lapping water and one gull; the water bus's soft electric hum; Atlas's low notes and reel whirr; a soft sweep when the beam moves; a crane's hum, a carrier's trundle and a lorry's quiet pull-away; Puffin's horn; each agent's notes as it comes out; a flag's snap; the tune at the end.

## The four counts expected

Presses that only move on: 3 ("Sail to Smart Port", "Meet the team" and the last button). Decisions: 2 (the flag and the contents), with the live toy counted as play and not as decisions. Longest wait: 12 seconds (the journey). First action: within 25 seconds of the arrival.

## The sample path for `play.mjs`

Sail; in the toy, point at the harbour mouth, the crane, the yard, the gate, and then at the crane for the rest of the time; read the result; try once more with the best order; meet the team; choose the teal cross, then change to stripes; choose "Bicycles"; end.

## Names for `?at=`

`map`, `ride`, `arrive`, `toy`, `result`, `team`, `flag`, `box`, `end`.

## Finished when

- The four places are separate, each can be clicked on its own middle, and the beam plainly points at the one chosen.
- A child can see the lorries queue and the second ship wait without reading a word.
- Florence's count equals the wooden tag for every way of playing.
- Marla, Finn and Atlas are at the sizes given, and their faces follow what happens.
- The sun has plainly risen between the first picture and the last.
- The chosen flag shows on the mast, on three cranes and on four agents, and box 07 carries the flag and the picture.

## The three things most likely to go wrong

1. The far places are too small or lie behind the crane's legs, so the child cannot click the gate. Lay the quay out so that each of the four places has clear space round it, and check by clicking the dead middle of each.
2. The toy feels like a test the child is failing. Atlas must look grateful and a little flustered, never sad, and Florence's words must put the limit on the one lamp, not on the child.
3. The dawn is too dark to read. The lamps' warm pools and the peach sky must light the faces from the first picture.
