# Level 1: Triage Desk

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. The words in quotation marks below are the plan's working words for the child's screen and are used exactly as written until the Sonnet 5.5 writer's words replace them; a place marked with a number such as (W7) takes its sentence from `../../WORDS-NEEDED.md` once it is written. Nothing on the screen says "trial" or "placeholder". About 7 minutes. Port 8912.

## What this level is for

The child puts six incidents in order and finds out that a report can be incomplete: the loudest message is not the most urgent, the quietest ones hide the people who cannot wait, and the only way to know is to ask. The child also sees priorities made plain: every incident is judged by the same three windows (how many people, is it getting worse, can they wait safely), not by who shouted or who rang first.

The hand answers telephones, chooses whom to ring back, and hangs cards on rails. There is no flying, no model and no lever here.

## Place, camera, time and light

- **The Call Room at 7:30.** A warm room with a long wooden desk, a kettle, a notice board and a glass front that looks east over the yard and down to Beacon Cross. The sun is just up, and long pink light comes in across the desk. Outside, the plough and the truck stand in the yard with Bo beside them, drinking tea and waiting.
- **The camera** is at the height of someone seated at the desk, looking along it towards the glass front. It does not move until the test.
- **The clock** is the Call Room's wall clock, in figures at least 20 pixels high, above the glass front. It shows the story time and there is no other clock on the screen.
- **Sam** sits at the left end of the desk, at least 340 pixels tall, turned towards the child, with headset and notepad. **Tally** stands behind Sam's shoulder, at least 180 pixels tall. Maple's head rests on the desk's far end.
- **On the desk**, in a row across the lower middle of the picture, are six things that can ring, each at least 96 pixels wide: four telephones (one is a radio handset) and two sensor lamps on small boxes.
- **The rails.** On the right half of the picture stands a wooden frame with three rails one above another, each with a plain painted name at its left end: "Now", "Soon" and "Can wait". Each rail has two hooks, a left one and a right one. The crew will go to the six places in the order of the hooks: the top rail from left to right, then the middle, then the bottom. A small plain number, 1 to 6, is painted under each hook so that the order is never in doubt. The names and numbers are painted on the wood, are not yellow, and have no pill or box.
- **A need card** is 150 pixels wide and 118 high: a picture of the place at the top, the place's name, and the three windows with their small pictures and words ("How many people?", "Is it getting worse?", "Can they wait safely?"). A window nobody knows shows a large question mark on a hatched ground.

## The six incidents

The times are the times the reports arrive. Each report's words are on the cream note or the pale blue slip clipped to the back of its card, and they show when the card is clicked.

- **A, Mr Finch's car.** A telephone, 7:31, which rings loudest and jumps on its cradle. Mr Finch: "URGENT! URGENT! My car is completely stuck in my drive! Send the plough AT ONCE!" Windows: 1 person; not getting worse; can wait: question mark. After a ring-back: "He is indoors with a pot of tea. He wants to drive to the shops." Can wait: "Yes".
- **B, Brook House.** A telephone, 7:33, with a soft ring. Nurse Lin: "Sorry to bother you. The heating has gone off at Brook House. I expect it will be fine." Windows: three question marks. After a ring-back: "Twelve people live here. The lounge is 17 degrees and getting one degree colder every 20 minutes." People: 12. Getting worse: "Yes". Can wait: "Not for long".
- **C, the school bus.** The radio handset, 7:36. Mo: "School bus stuck in a drift at the Ford. Eight children and me. The heater is working." Windows: 9 people; getting worse: question mark; can wait: question mark. After a ring-back: "The heater has fuel for three hours. The children are singing." Getting worse: "No". Can wait: "Yes".
- **D, 3 Pine Row.** A sensor lamp, 7:35, which gives one dull blink and one short note and then is quiet. The slip says: "Power cut. 3 Pine Row." Windows: three question marks. After a ring-back, in which Sam rings the house: "Mr Ade lives here. His breathing machine is running on its battery. The battery lasts until 9:10." People: 1. Getting worse: "Yes". Can wait: "Not for long".
- **E, the tree.** A sensor lamp, 7:40, which blinks fast in orange and repeats a note. The slip says: "TREE DOWN. Mill Lane. ROAD BLOCKED." Windows, all known, from the road camera: 0 people; not getting worse; can wait: "Yes".
- **F, the barn roof.** A telephone, 7:44. Farmer Wyn: "The snow on my barn roof is heavy and the roof is creaking." Windows: 0 people and 20 sheep; getting worse: "Yes"; can wait: question mark. After a ring-back: "The sheep are out in the yard shelter. Nobody is in the barn." Can wait: "Yes".

**Tally's order**, printed on one pale blue slip with three lamps lit and "Very sure": A, E, C, F, B, D. Its source card says: "Tally put first the reports with the most urgent words. After that it took them in the order they came in. Tally does not know what is behind a question mark."

## The numbers behind the test

The plough and the truck go together, at 8:00, to the six places in the order of the hooks, and reach them at 8:20, 8:40, 9:00, 9:20, 9:40 and 10:00.

- **Mr Ade (D).** Reached first or second: a fresh battery is fitted with time to spare. Reached third, at 9:00: "just in time, with ten minutes left". Reached fourth or later: Mrs Kaur from the Health Hut has pulled a spare battery over on her sledge and fitted it at 9:05. Mr Ade is well and cheerful in every case; the card then says "A neighbour got there first. That was too close."
- **Brook House (B).** The lounge is 17 degrees at 8:00 and loses one degree every 20 minutes until the crew restarts the boiler. Reached first or second (16 or 15 degrees): "warm enough". Reached third or fourth (14 or 13 degrees): "chilly: everyone is in coats". Reached fifth or sixth (12 or 11 degrees): "cold: everyone is wrapped in blankets with hot water bottles". Nobody is unwell in any case.
- **The bus (C), the barn (F), the car (A) and the tree (E)** are all well whenever they are reached. The children on the bus have "sung every song they know" if reached fifth or sixth.
- **The mark** for "The people who could not wait were reached first" is a tick if D and B are both on the "Now" rail, a cross if either is on the "Can wait" rail, and a dash otherwise.

**Results that must come out** (proved by `valley/day-check.mjs`):
- Tally's order gives Brook House at 9:40 and 12 degrees, Mr Ade's neighbour at 9:05, and a cross.
- D and B on the "Now" rail in either order gives a tick, with Mr Ade's battery fitted by 8:40 at the latest and Brook House at 15 degrees or warmer.
- Any order with D third gives "just in time, with ten minutes left".

## Step by step

1. **The level opens live.** Two telephones are already ringing gently, and they go on ringing while Florence's two instruction pages wait (see "Instruction pages and held sentences" below): "The calls are coming in." and "Click a ringing telephone or a blinking lamp to hear what it says." After the last page each ringing thing stands on a yellow plate. The six are equal choices, so none has the turning outline. The first action is possible within 4 seconds. A click on the desk or the room that does nothing gets the soft note and Florence's sentence (W7), which says to click a telephone or a lamp that is ringing.
2. **Answering.** A click on a ringing thing plays its report in a bubble by the thing, in the caller's words, with the caller's small portrait, or a small picture of the sensor. Sam writes, and the need card slides out onto the desk in front of the thing with its windows filled or question-marked. The other things begin to ring at four-second gaps until all six have rung, whatever the child does. D's lamp blinks once and falls quiet, so a child can easily leave it till last; it keeps its yellow plate until answered. A report's bubble stays until the child clicks elsewhere. When all six are answered, Florence: "Six places need the crew. Some cards have question marks. Nobody told us those things." This is held until the child presses "Next".
3. **Tally's order.** Tally ticks and prints its slip, which hangs at the top left of the rail frame, on a yellow plate. Florence: "Tally has put the six in order already, and it is very sure. Click Tally's slip to see how it chose." The slip is the next press. A click opens the source card with the words above; a click anywhere closes it. The child is never asked to accept or refuse Tally's order as a whole; the cards are theirs to hang.
4. **Ringing back.** Three small telephone tokens stand in a rack by Sam's hand, each on a yellow plate. This step begins with a run of two pages. Sam, in a bubble: "I have time to ring three of them back before the crew must leave at 8:00. Which three?" Then Florence, on a `tryIt` page with "Show me", says how to use a token (W11). The child drags a token onto a card with a question mark, or clicks a token and then a card. While a token is held, a dashed line runs from it to the card it would land on. Plain words beside the rack, shown only during this step, say how many of Sam's three calls are left, made from the count (W82). Sam rings, the answer is spoken in a bubble as written above, the question marks on that card turn into answers with a soft pop, and the story clock moves on five minutes. Each ring-back is a decision. A token dropped on card E, which has no question mark, goes back to the rack, and Sam says: "We know everything about the tree already." The child does not have to use all three. When the child has rung back at least one caller, or has pressed "Show me", a yellow button that goes on to hanging the cards (W83) stands at the right end of the band; it is the next press once all three tokens are used.
5. **Hanging the cards.** Each card on the desk is on a yellow plate. The step begins with a run of two pages from Florence: "Hang each card on a rail. The crew goes to the Now rail first, from left to right." and, on a `tryIt` page with "Show me": "You can drag a card, or click it and then click a hook." The child drags a card to a hook, or clicks the card and then the hook. Each card hung is a decision. Tokens that are left can still be used during this step. If the child holds a card over a hook that already has a card, both cards swing forward side by side with their three windows lined up, and two yellow buttons appear under them: "Swap them" and "Leave them". A card can be lifted off a hook and moved at any time. A small still yellow button (W84) at the left end of the band takes all six cards back to the desk.
6. **Ready.** When all six cards hang, the yellow button "Send the crew out" appears in its own fixed place, at the bottom of the glass front, beside the picture of Bo in the yard, and is the next press. If any hung card still has a question mark, Florence says so before the child presses: "Two of your cards still have question marks. You can send the crew anyway, or ring someone back first, if Sam has a call left." The button is pressed once.
7. **The test.** The camera turns in two seconds to look out through the glass front. The clock shows 8:00. Bo climbs up, the plough and the truck pull out of the yard, and the story clock runs from 8:00 to 10:00 in 10 seconds. As the crew reaches each place, a round picture, 130 pixels across, opens along the top of the glass, in the order of arrival, showing the place at that moment with its time in figures underneath: Mr Ade at his window with his thumb up and the battery's small level bar; the Brook House lounge with a thermometer in figures and the residents as the numbers above say; the bus with Mo and the children waving; and so on. Florence, during the run: "Watch the clock under each picture. That is when the crew arrived." This sentence only accompanies the run and is still in the band when the run ends. While the clock runs, a small still yellow button, "Pause" (W3), stands at the left end of the band; it holds the picture and the clock and becomes "Carry on" (W4).
8. **The result, evidence first.** The six round pictures stay. Under them, two plain cards give the facts in words made from the result, for example: "Mr Ade: a neighbour got there first, at 9:05. That was too close." and "Brook House: reached at 9:40. The lounge was 12 degrees." Any card that still had a question mark when the crew left now shows its true answers, with the small words "Now we know". Florence's sentence is made from the same result, for example: "The crew reached Mr Finch's car first, at 8:20. Mr Ade and Brook House could not wait, and they were reached fifth and sixth." Florence's sentence is held until the child presses "Next". Then the mark for "The people who could not wait were reached first" appears: a tick, a dash or a cross. If the mark is not a tick, the round pictures of the places that were reached later than they could safely wait carry the teal dashed ring, and Florence says once that the ringed things are worth another look (W5), without saying why.
9. **Inspecting.** Each round picture is on a yellow plate. A click shows it large, with the report beside it on its own paper and one sentence from Florence, for example: "The lamp for 3 Pine Row blinked once and said only 'Power cut'. It did not say who lives there. Sam found that out by ringing." or "Mr Finch said 'urgent' twice. He was indoors with a pot of tea."
10. **Trying again.** In the action place in the band: "Try the morning again". At the right end: "Finish" (moving on). After a mark that is not a tick, "Try the morning again" is the next press; after a tick, "Finish" is. "Try the morning again" turns the tower clock, seen through the glass, back to 7:45 in two seconds, while Florence says: "Let us go back to a quarter to eight. Your cards are where you left them, and Sam has three calls again. This time the morning will go twice as fast." The answers the child has already learned stay on the cards, because the child knows them now. Earlier tries are listed as small still yellow buttons, each with a tiny picture of its three rails, and can be shown again; the first try's six round pictures stay in small beside a later result. The first result is written to the record at step 8 of the first run and never replaced.
11. **The end.** The camera is back at the desk. Sam puts down the headset and smiles; Tally prints a small slip that says only "Noted."; through the glass the plough comes home. Florence, made from the last result, for example: "The people who could not wait were reached first. You found them by asking about the quiet reports." or "Everyone has been reached, and everyone is well. The quiet reports hid the people who could not wait. You can come back and try the morning again at any time." Then: "Juno is on the roof. A family has not come back from the wood." Button at the right end: "Play again", or the words given by `?next`.

## Discoveries in this level

The level calls `glass(DISCOVERIES, { slip: 'top' })` once and `found()` at the three moments below. In the "My discoveries" book this level's heading is "Triage Desk". The child never sees a number.

- **`triage.ask`, worth 5 in code, kind `notice`.** Awarded the first time a ring-back turns a question mark into an answer. `at` is that need card. Its `why` must say that the child asked about a report and found out what it had not said. Its `clue` must say that some cards have question marks and that Sam can ring people back.
- **`triage.sidebyside`, worth 5, kind `test`.** Awarded the first time the child holds one card against another, so that the two stand side by side with their windows lined up, and then chooses "Swap them" or "Leave them". `at` is the pair of cards. Its `why` must say that the child compared two places window by window before choosing which comes first. Its `clue` must say that a card can be held against a card that is already hanging.
- **`triage.need`, worth 10, kind `improve`.** Awarded when a test ends with D and B both on the "Now" rail, when both had been rung back before the crew left, at the moment the result is on the screen. It is awarded on a first run or on any later one. `at` is the "Now" rail. Its `why` must say that the child found out who could not wait and sent the crew to them first. Its `clue` must say to find out more about the quietest reports before the crew leaves.

## What each choice changes

- The three ring-backs decide which windows are known when the child hangs the cards. The order of the hooks decides every time and every outcome, through `valley/day.js`.
- On the valley map: ploughed tracks lead from the station to the six places, numbered with small posts in the order the child sent the crew; Brook House's windows are warm; 3 Pine Row has a lit window with Mr Ade waving.
- The Day Book gets one line for each of the six places, with the time the crew arrived.
- In Override Room, Bo's log gives the time the tree on Mill Lane was cleared, which is the time the crew reached E in the last result here.

## The record

Field `triage`: `{ rungBack: [ up to three letters ], order: [ six letters, hook 1 to hook 6 ], first: { adeAt, adeBy: 'crew' | 'neighbour', brookAt, brookDegrees, mark }, last: { the same }, tries }`. Ready-made value: `rungBack: ['B', 'D', 'C']`, `order: ['D', 'B', 'C', 'F', 'E', 'A']`, `first` as Tally's order gives it (`{ adeAt: '9:05', adeBy: 'neighbour', brookAt: '9:40', brookDegrees: 12, mark: 'cross' }`) and `last` as `day.js` gives it for the ready-made order.

## Sounds

The kettle, quiet talk, the telephones' two-note chime (Mr Finch's is louder and quicker, Nurse Lin's is soft), the sensor lamps' notes, the click of a handset, Sam's pencil, Tally's tick and whirr, the kit's note for each card hung, a soft pop for each question mark answered, the plough's engine and scrape, the ding, the low wooden knock for a cross, and the tune.

## The four counts expected

Presses that only move on: 3 (the button W83, "Finish" and the last button). Presses on instruction pages and held sentences are counted apart. Decisions: at least 9 on the sample path. Longest wait: 10 seconds (the test). First action: within 4 seconds.

## The sample path for `play.mjs`

Read the two pages. Answer all six. Open Tally's slip. Read Sam's page, press "Show me", then ring back A, C and F. Press the button W83, read the pages, and hang the cards in Tally's order. Send the crew, press "Pause" and "Carry on" once. Open the round picture of 3 Pine Row, which carries a dashed ring. Try again: ring back B and D, hold B against A and swap them, move D to the first hook, C and F to "Soon", A and E to "Can wait". Send the crew. Finish. The three discoveries are awarded in the order `triage.ask`, `triage.sidebyside`, `triage.need`. With `--second`: open the level again and press "Skip the instructions" on each run.

## Instruction pages and held sentences

- **Run `rescuecrew.triage.calls`** (step 1), Florence. Page 1: "The calls are coming in." `point()` rings the row of six ringing things. Page 2: "Click a ringing telephone or a blinking lamp to hear what it says." The last button says "Next". The other four things begin to ring only after the last page.
- **Run `rescuecrew.triage.ringback`** (step 4). Page 1, Sam's bubble: "I have time to ring three of them back before the crew must leave at 8:00. Which three?" `point()` rings the rack of tokens. Page 2, Florence, a `tryIt` page: the sentence W11. The practice things are the tokens and the cards. `ready()` is true when the child has rung one caller back. "Show me" plays a drawn pointer that carries a token to the card of the tree and lets it slide back to the rack; nobody is rung and no call is used.
- **Run `rescuecrew.triage.hang`** (step 5), Florence. Page 1: "Hang each card on a rail. The crew goes to the Now rail first, from left to right." `point()` rings the three rails and then the numbers under the hooks. Page 2, a `tryIt` page: "You can drag a card, or click it and then click a hook." `ready()` is true when the child has hung one card. "Show me" plays a drawn pointer that lifts the card of the tree to hook 6 and puts it back on the desk.
- **Held with "Next":** "Six places need the crew…" (step 2); Florence's result sentence (step 8); "Let us go back to a quarter to eight…" (step 10); and each of Florence's two closing paragraphs (step 11).
- **Stays until the child's next action:** each report's bubble, Florence's sentence about Tally's slip, and her warning about question marks in step 6.
- On a second play, the first page of each run offers "Skip the instructions".

## The next press and the address of each step

| Address | What it shows | The one next press |
|---|---|---|
| `calls-1`, `calls-2` | the two pages over the ringing desk | "Next" |
| `calls` | the desk with things ringing | none; the ringing things are equal choices |
| `answered` | all six cards out, Florence's held sentence | "Next" |
| `tally` | Tally's slip on the frame | Tally's slip |
| `tally-source` | the source card open | none |
| `ringback-1` | Sam's page | "Next" |
| `ringback-2` | the `tryIt` page for the tokens | none ("Show me" is still; the tokens are the practice things) |
| `ringback` | a ring-back answered | the button W83, once all tokens are used |
| `hang-1`, `hang-2` | the two pages about the rails | "Next" on page 1; none on the `tryIt` page |
| `hang` | cards part hung | none |
| `sidebyside` | two cards side by side | none; "Swap them" and "Leave them" are equal |
| `ready` | all six hung | "Send the crew out" |
| `test` | the morning running, with "Pause" | none |
| `result` | the six round pictures, the cards and the held sentence | "Next" |
| `mark` | the mark, with the dashed rings when it is not a tick | "Try the morning again", or "Finish" after a tick |
| `inspect` | one round picture shown large | none |
| `again` | the clock turning back | "Next" |
| `end` | the end | the last button |

## Review and recovery

- Before the crew leaves, every card can be lifted and moved, the button W84 clears the rails, and the source card and every report can be read again.
- After a result, every round picture opens large with its report, the dashed rings mark what is worth another look, "Try the morning again" goes back with the child's cards where they were and the answers already learned still on them, and every earlier try can be shown again.
- A ring-back cannot be taken back within one morning, because the call has been made; trying the morning again gives Sam three calls again.

## Pause

"Pause" (W3) and "Carry on" (W4) stand at the left end of the band while the morning runs from 8:00 to 10:00. The play script presses "Pause" at 9:00, waits ten seconds, and checks that the clock and the picture have not moved.

## The play script

`play.mjs` is written with this level and changed in the same piece of work whenever a step, a page or a button changes, together with the joined game's `game/play.mjs`. Besides the rules' checks it takes a picture of the discovery slip at each of the three awards and checks that it covers nothing pressable.

## Finished when

- Sam's face can be read, Sam looks at whatever the child is doing, and Sam is at the size given.
- Every report's words are whole and readable in its bubble, and a bubble never covers a card, a hook or another ringing thing.
- A question mark window is plainly different from an answered one without relying on colour.
- The side-by-side view lines up the three windows of the two cards exactly, and its two buttons do not cover either card.
- The six round pictures and their times are readable, appear in the order of arrival, and never cover the view of the yard.
- Florence's times and places equal the cards on every try.
- Nobody in any round picture looks unwell or afraid, for any order the child can make.
- No button appears where the child has just pressed another.
- Every instruction page waits for the child, every `point()` ring is round its target at both screen sizes, and "Show me" uses no call and hangs no card.
- At most one thing has the turning outline in every picture, and it is the one the table names.
- The discovery slip covers nothing pressable when it appears, and no picture shows a number of discoveries or the word "points".
- The words that say how many calls Sam has left are plain words with no box, and are gone when the step ends.

## The three things most likely to go wrong

1. The desk is crowded: six ringing things, six cards, three tokens, Sam and the rails. Give each its own strip of the picture, open one bubble at a time, and let a card take the place of its ringing thing on the desk.
2. The child thinks Tally's slip is the right answer to copy. Tally's slip must look like a machine's paper (pale blue, dotted edge, lamps), must never be yellow apart from the plate that shows it can be clicked, and Florence must never recommend it.
3. Mr Ade's and Brook House's late outcomes frighten. Keep them exactly as written: a neighbour with a sledge, coats and blankets, hot water bottles, and smiling faces.
