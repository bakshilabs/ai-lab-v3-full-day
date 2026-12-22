# Level 6: the final challenge, "The rule at dawn" (working name)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. The level's name on its signboard is W6.0. About 5 minutes. Port 9487.

## What this level is for

Part 2's final challenge is: "Separate real emergencies from false commands while keeping useful communication alive." The child has done that by hand for one rover, one rack of cards and one night. Here the child finds where the false orders have been coming from, and then writes the one rule that every machine in the settlement will apply for itself from now on. The rule is built from four possible checks. Two of them are about how an order looks, and two are about where it came from and whether anything else agrees. The child sees the dawn's real emergencies and false orders meet the rule, and can change it and run the dawn again.

**Revised on 22 December 2026: a dawn can be failed.** A run in which any of Old Echo's orders passes the gate is a failed dawn, named as such by the writer's sentence W6.12c and marked with a cross, and the plate cannot be fixed to the door on it. The button W6.15 is shown only after a run in which none of Old Echo's orders passed (a tick or a dash), or after the fourth failed run, so that every child can finish; in that last case the rule fixed is the child's own, and Florence's sentence W6.17c says truthfully what it lets through. This paragraph wins over any older sentence below.

This level uses no new kind of evidence. Everything in it was met in the five mini-games. It makes no discovery. It is where the mission is recorded as complete.

## Place, camera, time and light

- **The foot of the Big Dish at 06:10.** The sky is deep blue overhead with a cool blue glow low in the east, on the right. The dish is seen from below, lit by two work lamps, and fills the right half of the picture below the line of marks; its size is set by the procedure in `ridge/ANSWERS.md`, F1. (Changed by `ridge/ANSWERS.md`, 22 December 2026.) Earth is a point of blue-white light low in the sky at the left.
- **The camera** stands on the ridge at a child's eye height, looking north-east and up. It moves once, slowly, when the dish turns (step 3), and never while the child holds anything.
- **Noor, Rafi and Idris** stand in a loose group at the left, wrapped up, with mugs, between x 10 and 340 and below y 165; the nearest is at least 300 pixels tall, Rafi kneels in front so that all three faces show, and their mugs have lids. Mop sits on the ground in front of them at (350, 478), at least 90 pixels wide. (Changed by `ridge/ANSWERS.md`, 22 December 2026.)
- **The sky arc.** Across the sky from the lower left to the upper right runs a row of three small marks, each a pale cross with a digital time under it: the places in the sky that the night's false orders came from. The first is the one from Signal Chase. **Five yellow rings** stand in the sky, each 56 pixels across: one a step further along the line of the three marks, at (1010, 150); one on Kite, whose dot and thin track cross the sky higher up, at (700, 130); one on Earth, which is low in the sky just to the right of the people, at (380, 250); one at the first mark's own place, at (520, 330); and one in an empty part of the sky at (560, 160), well off the line of the marks. (Changed by `ridge/ANSWERS.md`, 22 December 2026.)
- **The listening screen** is a round screen on the dish's control hut at the bottom right, at x 1000 to 1260 and y 340 to 520, which shows what the dish hears and sees where it points.
- **The rule plate** (part two) stands on a low easel in the bottom middle, at x 430 to 930 and y 360 to 520: a pale metal plate with one line of engraved words from the writer (W6.9, it must say that a machine carries out an order only when both of these are true) and **two sockets**, each 110 pixels wide, at (600, 470) and (760, 470).
- **Four check tokens** stand on yellow plates in a row above the easel at (470, 300), (610, 300), (750, 300) and (890, 300), each 120 pixels wide: a picture and a few words from the writer (W6.t1 to W6.t4).
- **The gate** is a white arch on the roof of the control hut, through which the beam from the dish passes. It shows the plate's two checks as two small lamps.
- **The button that runs the dawn** (W6.10) is at (1130, 290). **The result strip** is pale paper at x 430 to 990 and y 100 to 240.

## The numbers

`ridge/rule-model.js` holds this table and decides every result. An order passes the gate only when every check in a socket is true of it.

**The four checks.**
1. It carries the crest.
2. It is marked urgent.
3. Its route begins at a place we know.
4. A second source agrees with it.

**The dawn's eight orders.**

| Order | Crest | Urgent | Known start | Second source |
|---|---|---|---|---|
| Real: the Ice Well's engineer asks for pump 1 (typed in a hurry) | no | no | yes | yes, the pump gauge |
| Real: the weather post asks for the shutters to be closed | yes | yes | yes | yes, the wind gauge |
| Real: the Signal House sends a rover for parts | yes | no | yes | yes, the sent log |
| Real: Earth asks for pad 2 to be cleared | yes | no | yes | yes, the lander timetable |
| Old Echo: all rovers to the canyon | yes | yes | no | no |
| Old Echo: greenhouse lamps off | yes | no | no | no |
| Old Echo: close the shutters and switch off Far Mast | yes | yes | no | yes, the wind gauge agrees with half of it |
| Old Echo: heaters off, which came in while Kite was overhead, so that its route seems to begin at Kite | yes | no | yes | no |

**Results that must come out** (proved by `ridge/model-check.mjs`):
- Checks 3 and 4: all four real orders pass and all four of Old Echo's are stopped. A tick.
- Check 3 alone: Old Echo's order to the heaters passes. Check 4 alone: Old Echo's order to Far Mast passes.
- Checks 1 and 3: the Ice Well's order is stopped and Old Echo's order to the heaters passes. Checks 1 and 4: the Ice Well's order is stopped and the order to Far Mast passes.
- Checks 1 and 2: only the weather post's order passes of the real ones, and two of Old Echo's pass.
- Checks 2 and 3: none of Old Echo's pass, and three real orders are stopped. A dash.
- Any rule with check 1 stops the Ice Well's order. Any rule with check 2 stops the Signal House's and Earth's orders.
- The mark is a tick when all four real orders pass and none of Old Echo's does; a dash when none of Old Echo's passes and a real order is stopped; a cross when any of Old Echo's passes.

## Step by step

### Part one: where they came from

1. **Two instruction pages** (`pages()`, `seen: 'marssignal.rule.told'`).
   - Page `told-1`. Rafi's bubble (W6.1): it must say that every false order of the night came in from the sky, and that the marks show where. `point()` rings the three marks.
   - Page `told-2`. Florence (W6.2): it must say that the Big Dish can look at one place in the sky, and ask the child to choose where. The page's button is "Next". (W6.2 is chosen from two forms by the record of Signal Chase: one where the first mark is the child's own flag, one where it came from the night's logs.)
2. **Choosing where to look.** Each of the five rings is a decision, and none has the turning outline.
3. **The dish turns**, 3 seconds, with its whirr; the camera eases a little to follow it and stops. The listening screen shows what is there:
   - an empty part of the sky, or the first mark's place: stars and a flat line. Florence (W6.3): nothing is there now;
   - Kite: Kite large and cheerful, blinking, with its own log beside it, which lists no orders sent in the night. Florence (W6.4): Kite is there, and its log shows it sent none of these;
   - Earth: the blue-white point, and the Earth clock: 20 minutes each way. Florence (W6.5): a question to Earth and its answer take 40 minutes, and Earth's messages come through the Big Dish and not through a sky bowl;
   - the place further along the line: one second of silence. Then a small, old, dusty satellite drifts into the screen, with a cracked panel, a dented dish and one slow lamp, and its three falling notes are heard clearly for the first time.
   A place that has been looked at keeps a small plain mark, and the child chooses again until Old Echo is found.
4. **Old Echo** (two held sentences, `hold()`, names `echo-1` and `echo-2`). Noor reads the name plate through the screen. Noor's bubble (W6.6): it must say that this is Echo, a relay satellite from the first survey, switched off nine years ago. Florence (W6.7): it must say what the dish's log now shows: that a solar storm woke it, that it is sending again the orders it stored years ago, and that it copies the crest from the newest message it hears. "Next". Then Rafi's bubble (W6.8a): it must ask whether it can simply be switched off. Florence (W6.8b): it must say that an order to sleep can be sent when it next passes, this evening, and that until then its orders will keep arriving. "Next". The question mark in the sky is replaced by Old Echo's own small sign.

### Part two: the rule

5. **One instruction page** (name `told-3`). The easel and the four tokens rise. Florence (W6.11): it must say that the gate will apply the child's rule to every order by itself, so that nobody has to check by hand, and that a check is put on the plate by dragging it to a socket or by clicking it and then the socket. `point()` rings the two sockets. The page's button is "Next".
6. **Building the rule.** A token dragged to a socket, or clicked and then the socket clicked, sits in it. This is a decision. A token in a socket is taken out by dragging it away or by clicking it and then its own plate. One socket may be left empty. No token and no socket has the turning outline. A click on a token that is not held shows, on the listening screen, a small picture of what that check looks at.
7. **Running the dawn.** When at least one socket is filled, the button W6.10 (it must say: run the dawn) is yellow and is the next press. The run takes 12 seconds. The eight orders come in one after another along the beam, as white beads, in a mixed order. At the gate each bead's card stands up small for a moment, the gate's lamps show each check as met or not met (a filled lamp or an empty one), and the bead goes on with a ring or sinks hollow. Out on the plain, small and far, each order that passes does its work: a pump lamp steadies, shutters close, a rover sets off, a pad is cleared; or rovers wander to the canyon, the Greenhouse goes dark, Far Mast's lamp goes out, the Base's windows dim.
8. **The result, evidence first.** The plain stays as the run left it. Then the result strip shows two rows of four small cards: the four real orders above and Old Echo's four below, each with a small sign for passed or stopped that is a shape and not only a colour. Then one whole sentence from the writer for the case (W6.12a when all four real orders passed and all four of Old Echo's were stopped; W6.12b when none of Old Echo's passed and some real orders were stopped; W6.12c when some of Old Echo's passed), and Florence says the strip's own words. A click on any small card enlarges it on the listening screen with its four checks shown as met or not met. The mark comes last.
9. **Trying again.** On the easel's foot: W6.13 (it must say: change the rule and run the dawn again). Earlier rules stay listed under the strip as small buttons, each showing its tokens, and each can be shown again. Repeats run at twice the speed (W6.14). The first result is written to the record once.
10. **Fixing the plate.** A second button on the easel's foot, W6.15 (it must say: fix this rule to the door), is shown after a result with a tick or a dash, or after the fourth failed run. It is the child's own word that the rule is final. Rafi stamps the child's three shapes under the two checks and carries the plate to the Signal House wall at the left edge of the picture, where he screws it on.
11. **The end.** The sun comes up, small, with its blue glow. Across the plain a small steady lamp lights on each machine in turn, from the nearest to the farthest. Noor's bubble (W6.16): it must say that the machines will check for themselves now and that the people can sleep. Florence, from the record (W6.17a for a rule with a tick, W6.17b for a dash, W6.17c for a cross): each must say truthfully what the rule on the door lets through and what it stops, without blame, and W6.17b and W6.17c must say that the rule can be changed from the ridge map at any time. The mission is written to the record as complete at this moment. The button at the right end is the words given by `?next`, or "Play again".

## Where the words wait, and which press is the next one

- Nothing moves on by itself. The pages and the two held sentences wait.
- **The next press**: "Next" on pages and held sentences; **no ring in the sky, no token and no socket ever has the outline**; W6.10 when a socket is filled; after a result, W6.13 when the mark is a cross or a dash, and W6.15 when it is a tick.
- No "Pause": the 12-second run is watched.
- **The slip place is not used**, because this level makes no discovery. The discovery glass still shows in the band.
- **Review and recovery.** Any place in the sky can be looked at again. Tokens come out as easily as they go in. Earlier rules stay listed. The level can be opened again from the ridge map, where it begins at part two, and a new plate replaces the old one.

## What each choice changes

The plate on the Signal House door on the ridge map shows the child's two checks and three shapes. Every machine on the ridge map carries its small steady lamp. The domes are lit. Old Echo's sign stands in the sky. The Mission Debrief's trade-off card is made from this level's first and last rules.

## The record

Field `rule`: `{ looked: [..], found, first: { checks: [..], realPassed, echoPassed }, last: { ... }, tries, fixed: [..], done: true }`. Ready-made value: `first` checks 1 and 3; `last` and `fixed` checks 3 and 4.

## Sounds

The dawn quiet; the dish's whirr and click; a flat hiss for empty sky; Kite's bright double blip; one second of silence, then Old Echo's three slow falling notes, clear and a little sad; a token's metal click in a socket; the gate's two small tones for each check, high for met and low for not met; the screwdriver; and one long, quiet chord as the lamps light across the plain.

## The counts expected

Presses that only move on: 2. "Next" presses: 5. Decisions: at least 4 (a place in the sky, two tokens, and fixing the plate). Longest wait: 12 seconds. First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the pages; look at Kite; look at the place along the line; "Next" twice; "Next"; put checks 1 and 3 on the plate; run (a cross); change: take out check 1, put in check 4; run (a tick); fix the plate; finish. The `--again` path looks at Earth and at the empty sky first, runs check 1 alone (a failed dawn), checks that W6.15 is absent, runs checks 2 and 3, enlarges two small cards, and fixes that rule with a dash.

## Names for `?at=`

`told-1`, `told-2`, `sky`, `look-empty`, `look-kite`, `look-earth`, `echo-0`, `echo-1`, `echo-2`, `told-3`, `plate`, `holding`, `run`, `gate`, `result-tick`, `result-dash`, `result-cross`, `card-large`, `fixed`, `end`.

## What a builder must picture to prove it

At both sizes: the dish at dawn with the three people, the three marks and the five rings; each of the four things the listening screen can show, with Old Echo drawn old and not wicked; the easel with its four tokens and every word on them whole; a token in the hand with the sockets lifted; a bead at the gate with its card and the two lamps; the result strip in its three forms; the plate on the wall with the child's shapes; the lamps lit across the plain at sunrise.

## Finished when

- The five rings, four tokens, two sockets and two buttons never crowd: only the sky's rings show in part one, and only the easel's things in part two.
- Old Echo cannot be found without looking, and each wrong place gives its own true evidence.
- A token can be placed and removed by drag and by click, and a token dropped anywhere else returns to its plate with a soft sound and a sentence from Florence (W6.18).
- The strip, the gate's lamps, the plain and Florence's sentence always agree, because all are made from one result, and `model-check.mjs` proves every result above.
- Florence never says which checks to choose.
- The mission is recorded as complete when the plate is fixed, and the plate cannot be fixed on a failed dawn before the fourth.

## The three things most likely to go wrong

1. The four tokens read as a quiz with one right answer hidden. Let each token show what it looks at when clicked, and let the run show each order meeting each check, so that the answer is found by testing.
2. The plain is too far away for the consequences to be seen. Keep them as large, plain changes of light (a lamp out, a glow gone, a row of headlamps moving), and let the strip carry the detail.
3. The reveal of Old Echo is rushed. Keep the second of silence and the two held sentences.
