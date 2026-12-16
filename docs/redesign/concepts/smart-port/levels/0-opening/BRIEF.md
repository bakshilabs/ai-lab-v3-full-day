# Level 0: the opening, "One machine, every job"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words in quotation marks below are the working words for the child's screen. Use them exactly as written until the Sonnet 5.5 writer's words arrive, write none of your own, and show no note anywhere that says "trial" or "placeholder". This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. About 4 minutes with the journey. Port 9101.

## What this level is for

Before the child is given a team, the child feels with their own hand why one machine cannot run a port. Atlas can do every job, but only one at a time, and the child is the one who has to choose where Atlas looks. However well the child plays, most of the boxes are still waiting at the end. The child then chooses the two personal marks that run through the whole game: a house flag, and what is inside a box of their own.

No discovery is made in this level. The discovery glass is not shown on the title, on the world map or during the ride. From the arrival at the quay it stands in Florence's band, with `glass(DISCOVERIES)`, as in every other level.

## Place, time and light

The west end of the quay at 06:00. The sky is deep blue overhead and peach over the sea, the port's lamps are still lit and throw warm pools on the stone, and the water is like glass. During the level the sun rises out of the sea at the left of the picture, so the last picture is in full gold light. The tide is high. The tower's digital clock runs from "06:00" to "06:45" during the toy, one minute for each second.

## The camera

At a child's height on Roll-call Square, looking east along the quay. Marla stands at the right in the foreground with her mug, at least 300 pixels tall, and Finn beside her at least 220 pixels tall. Atlas stands on its wheels at the foot of the tower at the left of the foreground, at least 280 pixels tall, with its nine job tags on its nine arms and one lamp on top of its cabinet. The quay runs away from the camera with four places along it, each clearly separate and each at least 110 pixels across: the harbour mouth with Sea Otter waiting outside, crane B over the Middle berth, the yard with one carrier, and far off at the top of the picture the gate with a line of lorries. The four places must not hide one another. The camera does not move during the toy.

## Step by step

1. **The title.** In a new game the level opens on the world seen from the height of the map, under slow block clouds, with the name "Smart Port" in large white words with a dark edge and one large yellow button, "Start". This is `titleBeat({ name: 'Smart Port', onStart })` from `../../../world/title.js`. "Start" is the next press and the only thing on the screen: there is no band, no map button and no glass. The press starts the music and the harbour's air and calls the arrival's `begin()`. The level must not build the quay's toy, start any clock or play any quay sound behind the title. If the opening is ever opened without the title (`?at=map` and later names), the arrival is made without `wait`.
2. **The world map.** The clouds part. The towns of games 1 to 9 are uncovered one after another, each with its tick, its word for finished and one rising note, and a ribbon of light runs along the roads from each to the next and on to the port. This is `arrive()` from `../../../world/arrive.js`, with `state: worldState('port')` from `../../../world/state.js`; the list of finished towns is never written by hand. The world is built with `buildWorld(parent, { streets: true })`, and the scene has the shared look, `mapLook()`. The sign of Smart Port pops last, on the south-east coast, with the shared word for next, and in `done()` it becomes the next press with the turning outline. At the same moment Florence says in the band: "Everything the city needs comes in by sea. Today the port needs a new shift leader. That is you." There is no separate button: the sign is the press. A press on the sign before the arrival has finished calls `finish()` and starts the journey. Section 6 of the direction says what the shared world files must learn before this step can be built whole, and what to do until then.
3. **The journey.** One press on the sign starts it. The camera dives to the water bus in one eased move of about 3 seconds, with north at the top until the last second and no cut. The water bus then leaves the jetty below Florence's house, runs down the river through the nature reserve, comes out on the sea, turns east along the coast and slides into the harbour as the sun's first edge shows, in 12 seconds. Florence, during the ride: "We are going down the river and along the coast. Look for the three tall cranes." There is nothing to click, and her box is never empty. The boat moves forward along one path and never reverses, pauses, jumps or changes scale; the camera stays on one side of it and turns by no more than 40 degrees in any second. Every heading on the path goes through `near()` from `../../../world/path.js`, and `checkPath()` and `compareCamera()` must both give an empty list under Node before any picture is taken. The boat's hum starts at the press, the music carries through, and the harbour's air fades in over the last third. On a later play a small still yellow button, "Skip the ride", stands at the left of the band; it goes straight to the arrival.
4. **The arrival and the instruction pages.** The boat stops and the camera settles at the quay in one move. The four places along the quay stand in yellow rings, but nothing in the picture can be pressed while the pages show. The pages are listed under "The instruction pages" below. The first press is possible at once.

5. **The toy, 45 seconds of the clock.** When the last page is left, Florence's box holds one sentence that stays until the first click (sentence 1 in `WORDS-NEEDED.md`), and the clock starts at the child's first click. A small still yellow button, "Pause", stands in the action place at the left of the band for as long as the clock runs: one press stops the clock, the beam and everything in the port, and one more press goes on (sentences 2 and 3 in `WORDS-NEEDED.md`). No place can be clicked while the toy is paused. Atlas's lamp throws a soft white beam to the place the child clicked, and that place works while the beam is on it. Every piece of work takes 3 seconds of beam.
   - The harbour mouth: a ship waiting there is guided to its berth. Sea Otter waits from the start. Puffin arrives outside at "06:20" and sounds its horn.
   - The crane: one box is lifted from a berthed ship to the quay.
   - The yard: one box on the quay is carried to the gate.
   - The gate: one box at the gate is loaded on a waiting lorry, and the lorry drives away.
   Each ship carries 6 boxes, so there are 12 in all. A lorry joins the line at the gate every 3 seconds until 12 have come, so all 12 are there before the end. Where there is nothing to do, the beam shines on nothing and Atlas's face shows a small shrug. At each place plain white words with a dark edge, with no box round them, say what is waiting there. Each is a number with its name in a full phrase, never a bare figure: the boxes still on the ship, the boxes on the quay, the boxes at the gate and the lorries in the line (sentences 4 to 7 in `WORDS-NEEDED.md`). The child may move the beam as often as they like, and a move takes no time. Florence's two sentences during the toy only accompany what the child is watching, and each is tied to what happens and not to a time: "While Atlas lifts a box, nobody is loading the lorries." shows the first time the beam has stood on the crane for 3 seconds while a lorry waits, and "Another ship is waiting outside. Atlas can only look one way." shows when Puffin sounds its horn at "06:20". Each stays until the next one or the result.
6. **The result, evidence first.** At "06:45" the beam goes out and everything stops where it is. The camera stays. The line of lorries at the gate and the boxes still on the ships are plain to see. Then plain white words with a dark edge stand by the gate: "3 of 12 boxes reached a lorry" (the figure is the child's own). Florence's sentence is made from the same count: "You helped Atlas move 3 of the 12 boxes. 9 lorries are still waiting. Nobody could do better with one lamp." If the child moved none: "No box reached a lorry yet. 12 lorries are waiting. Even with a helper, one lamp is not enough." There is no tick or cross here, because nothing was right or wrong. Two buttons: "Try once more" in the action place, which runs the toy again at the same speed, and "Meet the team" at the right end, which is the next press with the turning outline. After a second try the first result stays on the screen in small, as its own white words above the new ones, so that the child can compare the two.
7. **The team arrives.** The shed door behind Atlas rolls up and the four agents come out one after another into the sunrise and stop in a row, each giving its own notes: Beacon, Lofty, Tally and Rumble. This takes 6 seconds. Atlas looks at them and its reels spin faster. Marla: "Four new agents. Each one does one kind of job." Florence: "A team needs a flag. Choose the house flag for your shift."
8. **The house flag.** Four flags, each at least 120 pixels wide, hang on a line across the picture, each on a yellow plate: coral and white stripes, a teal cross on white, a violet diamond on white, and deep blue and white squares. A click hoists that flag on the tower's mast, and it appears on each crane cab and on each agent's side, one after another, with a snap. Clicking another flag changes it, as often as the child likes. This is a decision. While no flag is chosen, nothing has the turning outline. Once one is hoisted, the yellow button "Next" stands at the right end with the turning outline, and the flag is settled only when the child presses it.
9. **Your own box.** Finn points at Sea Otter's deck, where one box now carries the child's flag on its doors and the number "07". Finn: "That one is yours. What is inside?" Three large picture cards on yellow plates: "Kites", "Bicycles" and "Drums". A click paints a small picture of that thing on the box's side, and a click on another card paints that one instead. This is a decision. While nothing is chosen, nothing has the turning outline; then "Next" stands at the right end with it. When the child presses "Next", Florence says: "Box 07 is yours. Keep an eye on it today."
10. **The end.** Florence: "First the team needs its jobs. Atlas is holding all of them." Button at the right end: "Give out the jobs", or the words given by `?next`.

## The instruction pages

One run, made with `pages()` from `../../../instruct/instruct.js`, with `seen: 'smartport.opening.told'`. The last page's button says "Next".

1. Marla's bubble, which stays for this page: "Good morning. This is Atlas. Atlas has run this port alone for years." Atlas blinks slowly and its reels turn. Florence: "Atlas can do every job in the port, but Atlas has only one lamp." `show()` rings Atlas's lamp with `point()`. Address: `told1`.
2. Florence: "Work happens only where the lamp points." `show()` rings the four places and plays a pale loop in which the beam swings to the crane and one box rises; the loop is drawn in pale see-through blue, moves no real box and changes no count. Address: `told2`.
3. A page that asks the child to try. Florence: "Click a place to point the lamp there." The four places answer a click: the beam swings to the place clicked. No work is done and the clock does not start on this page. `ready()` is true once the child has clicked a place. "Show me" plays `ghost()`: the drawn pointer glides to the crane's ring and clicks it, and the beam swings there. Address: `told3`.

On a later play, page 1 also offers "Skip the instructions", which goes straight to the toy.

## The next press, step by step

The title: "Start". The world map: the sign of Smart Port, once it has popped. The pages: "Next" (on page 3 nothing in the band has the outline until "Next" appears; the practice thing is the four rings). The toy: nothing has the outline, because where to point the lamp is the child's free choice. The result: "Meet the team". The flag and the box: nothing until one is chosen, then "Next". The end: the last button.

## Review and recovery

The child can run the toy again with "Try once more" as often as they like, and the first result stays on the screen in small. The flag and the contents of the box can each be changed until "Next" is pressed. The toy can be paused. Going back loses nothing.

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

Presses that only move on: 6 ("Start", the sign of Smart Port, "Meet the team", "Next" after the flag, "Next" after the box, and the last button). Presses on the three instruction pages are counted apart. Decisions: 2 (the flag and the contents), with the live toy counted as play and not as decisions. Longest wait: 15 seconds (the dive and the ride together, on a first play). First action: possible at once on the pages, and within 5 seconds of leaving the last page.

## The sample path for `play.mjs`

Press "Start". Wait for the arrival on the world map and press the sign of Smart Port. Ride. Read page 1; go on to page 2, back to page 1 and on again; on page 3 press "Show me", then click the yard yourself, then "Next". In the toy, point at the harbour mouth, the crane, the yard and the gate; press "Pause" and go on again; then point at the crane for the rest of the time. Read the result. Try once more with the best order and check that the first result still shows in small. Meet the team. Choose the teal cross, then change to stripes, then "Next". Choose "Kites", then change to "Bicycles", then "Next". End. Then open the level a second time and check "Skip the ride" and "Skip the instructions". The play script is written with the level and changed whenever a step or a page changes.

## Names for `?at=`

`title`, `map` (the end of the arrival, with the sign as the next press), `ride`, `told1`, `told2`, `told3`, `toy`, `paused`, `result`, `again` (a second result with the first in small), `team`, `flag`, `box`, `end`.

## Finished when

- The four places are separate, each can be clicked on its own middle, and the beam plainly points at the one chosen.
- A child can see the lorries queue and the second ship wait without reading a word.
- Florence's count equals the white words beside it for every way of playing.
- Marla, Finn and Atlas are at the sizes given, and their faces follow what happens.
- The sun has plainly risen between the first picture and the last.
- The chosen flag shows on the mast, on three cranes and on four agents, and box 07 carries the flag and the picture.

- The title shows the name and "Start" and nothing else, and nothing of the quay runs behind it.
- On the world map every one of games 1 to 9 shows as finished, the ribbon runs unbroken to the port, and only the sign of Smart Port has the turning outline.
- `checkPath()` and `compareCamera()` give empty lists for the water bus's route, and the camera never swings round the boat.
- Each of the three instruction pages still shows the same words after 30 seconds without a press, the ring on each page is whole on the screen at 1280 by 720 and at 1366 by 768, and "Back" works on pages 2 and 3.
- "Pause" stops the clock and the port, and nothing is lost by it.
- Nothing that only tells has a box, a plate or a pill, no number stands without its name, and at each step only the thing named above has the turning outline.

## The three things most likely to go wrong

1. The far places are too small or lie behind the crane's legs, so the child cannot click the gate. Lay the quay out so that each of the four places has clear space round it, and check by clicking the dead middle of each.
2. The toy feels like a test the child is failing. Atlas must look grateful and a little flustered, never sad, and Florence's words must put the limit on the one lamp, not on the child.
3. The dawn is too dark to read. The lamps' warm pools and the peach sky must light the faces from the first picture.
