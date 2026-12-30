# Level 4: Abort Drill

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. The words in quotation marks below are used exactly as written until the writer's file replaces them; a sentence marked "needed" is not written here, is listed in `../../WORDS-NEEDED.md`, and comes from the writer. Nothing on the screen says "trial" or "placeholder". About 8 and a half minutes. Port 8965.

The level's name is the owner's. In the words the child reads, the drill is called "the emergency drill", and "abort" is explained once, by Captain Imani, as "stopping the flight to keep the crew safe".

## What this level is for

On launch day, trouble may come too fast for anybody to think. So the thinking is done now. The child decides in advance what Kestrel should do by itself for each kind of trouble at each moment, by wiring a board, and then runs drills with two test dummies in the seats to see whether each plan keeps them safe. The child finds out that the safest answer depends on the moment, that the gentlest safe answer is best when there is one, and that when nothing gentler is safe, giving up the flight to save the crew is the right plan.

## Place, camera, time and light

- **On the top platform of the launch tower at 17:00 on day two.** Low gold-pink light comes from the left. Far below and behind are the pad, the gravel, the calm sea to the horizon and the long shadows of the lightning masts. A light wind hums in the steelwork.
- **The camera** stands on the platform at a child's eye height, looking east along the crew arm. It does not move, except for the one cut described in step 8.
- **The capsule** of Kestrel fills the left half of the picture, close: the white cone with the child's patch, its hatch open towards the camera and its two round windows. Through the hatch and one window **Flop and Flump**, the two test dummies, can be seen strapped into the seats, each face at least 90 pixels across, with painted smiles. Above the capsule stands **the escape tower**, a thin spike with four small nozzles, newly fitted, reaching to the top edge of the picture.
- **Captain Imani** stands in the middle, at the rail, at least 330 pixels tall. **Zara** stands at the right edge beside a small stand that holds a practice control stick, at least 300 pixels tall. **Tomas** kneels by the hatch, tightening Flump's straps, at least 220 pixels tall. **Tick** is on its trolley at the far right, at least 160 pixels tall.
- **The fail-safe board** stands on two legs on the platform in the right half of the picture, in front of the rail, and is part of the scene, not an overlay. It is a large pale board, at least 520 pixels wide and 330 pixels tall, described below.
- **The drill clock** is a digital display on top of the board. It shows where the pretend countdown stands, for example "T-minus 30" or "T-plus 5".
- Booster lies on the warm housing of a floodlight. Two gulls stand on the rail.

## The board

- **Down the left side of the board** are three trouble lamps, one above the other, each a round lamp at least 64 pixels across with a picture and a name: **"Hatch sensor blinks"** (a door with a question mark), **"Compass says: I cannot tell"** (Compass's ring with a question mark) and **"Engine pressure falls"** (a gauge with its needle low).
- **Beside each lamp are two sockets**, side by side, under two headings that run across the top of the board: **"On the pad, before the engines start"** and **"After lift-off"**. That makes six sockets. A wire comes out of each socket and ends in a round plug.
- **Down the right side of the board** are four response posts, one above the other, each at least 120 pixels wide with a picture and a name: **"Carry on"** (an arrow straight ahead), **"Hold the countdown"** (the red octagon with the white bar), **"Hand control to the pilot"** (a hand on a stick) and **"Escape"** (the capsule under a parachute). Each post can take any number of plugs.
- **Under each socket** is a small round disc, at least 56 pixels across, which runs the drill for that socket.
- **Under each socket, after its drill has been run**, a small result picture shows what happened, as described in step 7. It is painted on the board, it is not yellow, and it has no pill or outline of its own.
- **Beside the board's foot**, a small still yellow button whose words are needed (W16) puts all six plugs back in "Carry on". It shows only when a plug has been moved.
- When the level opens, all six plugs are in "Carry on".

## The outcomes

Everything here is decided by `base/abort-model.js`. A drill has one of three outcomes: **safe, and the flight goes on**; **safe, but the flight is lost**; or **no safe plan**, in which the drill is stopped.

On the pad, before the engines start:
- **Hatch sensor blinks.** Carry on: no safe plan, because nobody knows whether the hatch is shut. Hold: safe, and the flight goes on, because Tomas looks at the hatch, finds it shut and the clock starts again. Hand control to the pilot: no safe plan, because there is nothing to steer on the pad and the clock runs on. Escape: safe, but the flight is lost.
- **Compass says: I cannot tell.** Carry on: no safe plan. Hold: safe, and the flight goes on, because Compass is given time to find its sources. Hand control to the pilot: no safe plan, for the same reason as above. Escape: safe, but the flight is lost.
- **Engine pressure falls.** Carry on: no safe plan. Hold: safe, and the flight goes on, because the engines were never lit and Gus can look. Hand control to the pilot: no safe plan. Escape: safe, but the flight is lost.

After lift-off:
- **Hatch sensor blinks.** Carry on: no safe plan. Hold: no safe plan, because a rocket in the air cannot be held. Hand control to the pilot: safe, and the flight goes on, because the pilot looks at the hatch handle from her seat and reads the second sensor. Escape: safe, but the flight is lost.
- **Compass says: I cannot tell.** Carry on: no safe plan. Hold: no safe plan. Hand control to the pilot: safe, and the flight goes on. Escape: safe, but the flight is lost.
- **Engine pressure falls.** Carry on: no safe plan. Hold: no safe plan. Hand control to the pilot: no safe plan, because nobody can fly a rocket whose engines are failing. Escape: safe, but the flight is lost. This is the one case where giving up the flight is the best plan there is.

**Results that must come out** (proved by `base/model-check.mjs`):
- With every plug in "Carry on", 0 of 6 drills end safely.
- With every plug in "Escape", 6 of 6 end safely and 0 flights go on.
- With every plug in "Hold the countdown", 3 of 6 end safely.
- The best board is Hold for all three on the pad, Hand control to the pilot for the hatch sensor and for Compass after lift-off, and Escape for engine pressure after lift-off. It gives 6 of 6 safe and 5 flights going on, and no board gives 6 safe with more than 5 going on.

## How a drill looks

A drill is pretend, and everybody on the platform says so. Kestrel never leaves the pad in this level. Each single drill takes at most 9 seconds.

- **The start.** The drill clock runs for two seconds to its moment ("T-minus 30" for on the pad, "T-plus 5" for after lift-off, where a soft rumble and a shake of the picture stand for a pretend lift-off, and Tick's sign says "Pretend lift-off"). The trouble lamp lights with the two-note chime. A spark of light runs along the wire from the socket to its response post.
- **Carry on.** The clock runs on. Nothing answers the trouble. After two seconds the drill freezes, the red octagon shows on the drill clock with the words "Drill stopped: no safe plan", and Flop and Flump's heads flop forward together. Nothing else happens. Imani shakes her head once.
- **Hold the countdown, on the pad.** The clock stops with a clunk and shows the octagon and "Holding". For the hatch, Tomas leans in, looks and gives a thumbs up; for the others, Imani nods at her tablet. The clock starts again. The teal circle shows.
- **Hold the countdown, after lift-off.** The octagon tries to show, the clock runs on regardless, and the drill freezes with "Drill stopped: a rocket in the air cannot be held."
- **Hand control to the pilot, after lift-off.** Zara takes the practice stick, the hand-on-stick picture lights, and she flies for two seconds, leaning with the stick. For the hatch she also points two fingers at her eyes and then at the hatch. The teal circle shows.
- **Hand control to the pilot, on the pad.** Zara takes the stick, looks at it, looks at Imani and shrugs. The clock runs on. The drill freezes with "Drill stopped: there is nothing to steer yet." For engine pressure after lift-off, she pulls the stick and nothing answers, and the drill freezes with "Drill stopped: the pilot cannot fly without engines."
- **Escape.** This is real, and it is the spectacle of the level (step 8).

## Step by step

1. **The level opens with two instruction pages** (`pages()`, `seen: 'rocketbase.abort.told'`). Tomas pulls Flump's last strap tight and pats the painted face. Imani turns from the rail.
   - Page `told-1`. Imani's bubble opens above her head and stays while the page shows: "If something goes wrong on launch day, there may be no time to think. So we do the thinking today. This board tells Kestrel what to do by itself. That is called a fail-safe." `point()` rings Flop and Flump at the capsule's window. Florence: one sentence that is needed (W17).
   - Page `told-2`. `point()` rings, in turn, the three trouble lamps, the two headings and the four posts. Florence: one or two sentences that are needed (W18). The page's button is "Next".
   Then play begins. Tick prints a line. Tick, in a bubble that stays until a disc is pressed: "Ordinary plan. Nothing goes wrong. Carry on." Florence: "Tick's plan has every wire in Carry on. Press the disc under a socket to run that drill and see what Carry on does." The six discs are yellow. "Pause" stands at the left end of the band while any drill runs.
2. **The first drill.** The child presses any disc. The drill runs with "Carry on" and ends with "Drill stopped: no safe plan." Then, held (`hold()`, name `stopped`): Florence: "Nothing answered the trouble, so the drill was stopped. Flop and Flump are only dummies." "Next". Then one page that asks the child to try (`pages()` with `tryIt`, name `plug`), with `point()` on the six plugs: Florence: "Now give Kestrel a better plan. Drag a plug to a different post, or click a plug and then click a post." The page is ready when the child has picked a plug up or moved one. "Show me" plays a drawn pointer that clicks one plug, so that the wire stretches and the four posts lift, and then clicks that plug's own post to put it back; it moves no plug, because showing a choice would be advice. The page's button is "Next".
3. **Looking at the troubles.** Each trouble lamp carries a yellow ring. A click lights it and opens a small card beside it that says what it senses: "The hatch has two sensors. One of them is blinking. Nobody knows yet whether the hatch is shut." or "Compass has fewer than two sources it can use. It has said so." or "The engines' pressure is falling. They are losing their push." Florence, the first time: "It helps to know what each trouble means before you choose its plan."
4. **Wiring.** All six plugs are on yellow plates. While a plug is held, the four posts lift and their rings thicken, without any glow, and the camera is still; the wire stretches from its socket to the pointer. Each plug placed is a decision. A plug can be moved as often as the child likes. When a plug is moved, the result picture under its socket clears, because that plan has not been drilled.
5. **Running drills.** The child presses any disc to run that socket's drill with its present wire. This causes something and does not count as moving on. Florence says what happened in one sentence, with the reason from the list of outcomes, and the sentence stays until the child's next click. Three are written: "Hold worked. Tomas looked, the hatch was shut, and the clock started again.", "Hold did nothing. A rocket in the air cannot be held." and, for Escape, "Escape kept the crew safe and gave up the flight." The other eight are needed (W19 to W26), one for each remaining kind of outcome.
6. **The same trouble at two moments.** The first time the child has run one trouble at both of its moments, Florence says once: "The same trouble needed a different plan after lift-off. The moment matters."
7. **The result pictures.** After a drill, the small picture under its socket shows the outcome in shape and words, never colour alone: the teal circle with "Safe. Flight goes on.", a parachute with "Safe. Flight lost.", or the red octagon with "No safe plan."
8. **Escape.** The first time any drill is run with its plug in "Escape", it is shown in full, 9 seconds. The four nozzles of the escape tower fire with white flame and a sharp whoosh; the capsule leaps off the top of Kestrel, up and away to the right over the sea; the camera cuts to a wide view from the beach, low, with oystercatchers running in the foreground; three orange and white parachutes open with a flap; the capsule swings and comes down on the calm sea with a splash; the orange recovery boat is already on its way. The camera cuts back to the platform, where a crane is setting a second practice capsule on top of Kestrel. Flop is pulled out of the hatch of the boat's capsule in a small picture in the corner of the drill clock, waving one floppy mitten. Imani: "Both dummies safe. But that capsule is wet through, and Kestrel will not fly this month." Florence: "Escape kept the crew safe and gave up the flight." Later Escape drills in this level play a short form of 3 seconds: the whoosh, the capsule gone, a parachute in the far sky, and the crane.
9. **The full drill is offered** when the child has run at least three drills, with at least one at each moment. The yellow button "Run all six drills" appears on the platform rail under the board, in its own fixed place. Florence: "When your board is ready, Captain Imani will run all six drills one after another."
10. **The full drill**, 12 seconds. Imani blows a short whistle. The six drills run in turn at two seconds each, in short form: the lamp, the spark along the wire, the response, and the result picture appearing under the socket. Flop and Flump are thrown about, flop, and are propped up again by Tomas between drills. Zara takes the stick when it is hers.
11. **The result, evidence first.** The six result pictures stand under their sockets. Then a strip prints from the drill clock and Imani reads it; it gives two counts, for example "6 of 6 drills ended safely. 5 of 6 flights went on." Florence says the strip's own two sentences, so that the two always agree, and then one more that depends on the board:
    - If any drill had no safe plan: "Two drills had no safe plan. Look at their sockets and try a different post." (with the true count; the form for exactly one drill is needed, W27). Each such socket gets the teal dashed ring that means "this deserves another look".
    - If all six were safe and fewer than five flights went on: "Every drill ended safely. Some of these troubles have a gentler safe plan that keeps the flight as well. Escape is for when nothing else is safe."
    - If all six were safe and five flights went on: "Every drill ended safely, and Kestrel only gave up the flight when nothing else was safe. For failing engines after lift-off, Escape was the best plan there was."
    The mark comes last and it is for safety only: a tick when 6 ended safely, a dash when 4 or 5 did, a cross when 3 or fewer did. The count of flights carries no mark.
12. **The live drill** (Part 2, stage 3). See "The live drill" at the end of this file.
13. **Trying again.** Two buttons. On the rail: "Change the board and drill again". At the right end of the band: "Finish" (moving on). "Change the board and drill again" returns to step 4 with the wires as the child left them. Repeat drills play at twice the speed, and Florence says so. Earlier full drills stay listed on the rail as buttons, "First drill", "Second drill" and so on, each with a small picture of its board and its two counts, and each can be shown again without running. The result of the first full drill is written to the record at step 11 of the first try and never replaced.
14. **The end.** Tomas lifts Flop and Flump out and sits them against the rail, where they flop over. Imani paints a small parachute badge on a card for the Evidence Wall. Imani: "Now Kestrel knows what to do when we do not have time to tell it." Florence: "The four tests are done. Launch is before dawn tomorrow." Button at the right end: "Play again" when opened by itself, or the words given by `?next`.

## Where the words wait, and which press is the next one

- **Nothing here moves on by itself.** The two opening pages, the held sentence after the first drill and the page for the plug wait for the child. The words that accompany a drill the child is watching pass with the drill, and the sentence that says what happened stays until the child's next click. The first Escape is watched for 9 seconds; Imani's bubble and Florence's sentence after it stay.
- **One bubble and one card at a time.** No bubble or card covers a plug, a post, a disc or a lamp, and nobody on the platform is hidden by the board.
- **The next press**: "Next" on each page and on the held sentence; in step 1 the disc under the first socket ("Hatch sensor blinks", on the pad). **No plug and no post ever has the turning outline**, because the wiring is the child's own decision. After a plug has been moved, the disc under its socket has the outline, because that plan has not been drilled. When nothing is waiting to be drilled, the first trouble lamp that has not been looked at has it, and after all three, nothing has it until "Run all six drills" is offered, which then has it. After the result the outline is on "Change the board and drill again" when any drill had no safe plan, and on "Finish" when all six were safe.
- **"Pause"** is a small still yellow button at the left end of the band while a single drill, the first Escape or the full drill runs. It stops the drill clock, the picture and the sound where they are, and the same button carries on.
- **The slip of a discovery rises at the left** (the module's default), over the foot of the capsule, where nothing can be pressed.
- **Review and recovery.** Earlier full drills stay listed on the rail and can be shown again. A plug can be moved as often as the child likes, all six can be put back at once, and "Change the board and drill again" takes away no badge and no discovery.

## Discoveries (each once only, with the shared module's `found()`)

The level calls `glass(DISCOVERIES)` once when its page is built. The slip carries the discovery's sentence, and Florence does not say it as well.

- `abort.triggers`, noticing: the child has clicked the third of the three trouble lamps and its card is open. `at` is that lamp. The slip says: "You found out what each trouble means."
- `abort.timing`, testing: in the live drill, one alarm has one result answered by the child's hand and one answered by the board when the clock ran out. It is awarded when the second is shown; `at` is that alarm's socket. Florence's sentence in step 6 is still said where it was.
- `abort.safest`, improving: a full drill has ended with 6 of 6 safe, after the child moved at least one plug because of what a drill showed. `at` is the board. The slip says: "You changed the plan after the drill showed you something, and now every drill ends safely."

## What each choice changes

- Every drill's outcome comes from the child's wire for that socket, through `base/abort-model.js`.
- On the base map: the escape tower is on Kestrel's tip, an orange and white parachute is spread to dry on the beach, Flop and Flump sit in deckchairs outside the crew house, the parachute badge is on Kestrel and the fifth flag is up.
- The Evidence Wall's fourth card shows the child's board and its two counts. In T-Minus 60, any socket that still has no safe plan is set by Captain Imani before the countdown, and the card says so.

## The record

Field `abort`: `{ wiring: { hatchPad, compassPad, enginePad, hatchAir, compassAir, engineAir }, looked: [ trouble ... ], drills: [ { trouble, moment, response, outcome } ... ], first: { safe, kept }, last: { safe, kept }, tries, live: { answers: [ { trouble, when, by, looked, response, outcome } ... ], tries } }`. `live` is the first live drill of the visit and is written once. Each wire is `carry`, `hold`, `pilot` or `escape`. Ready-made value: the best board, with `first` as `{ safe: 5, kept: 4 }` and `last` as `{ safe: 6, kept: 5 }`.

## Sounds

Wind in the steelwork and the sea far below; a soft "pock" for a plug pulled and a firmer one for a plug pushed home; a quick rising run of notes for the spark along the wire; the two-note warning chime; the clunk of the clock holding; a low falling tone for "no safe plan", never a buzzer; the whoosh and pop of the escape tower, the flap of parachutes and a splash; Imani's whistle; the ding for a result with a tick; the tune at the end.

## The counts expected

Presses that only move on: 2 ("Finish" and the last button). "Next" presses: 4 on the sample path (two opening pages, the held sentence and the page for the plug). Decisions: at least 6 on the sample path (six plugs). Longest wait: 12 seconds (the full drill). First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the two pages, waiting 30 seconds without the mouse on each. Run the drill for the hatch sensor on the pad with Carry on. Press "Next" on the held sentence and pick a plug up on the page for the plug. Click the three trouble lamps. Move the hatch plug on the pad to Hold and run it. Move the hatch plug after lift-off to Hold and run it (it does nothing). Move it to Hand control to the pilot and run it. Move all three engine and Compass plugs: Compass on the pad to Hold, Compass after lift-off to Escape, engine on the pad to Escape, engine after lift-off to Escape; run engine after lift-off (the full Escape). Run all six drills (6 safe, 3 flights went on). Change the board: Compass after lift-off to Hand control to the pilot, engine on the pad to Hold. Run all six again (6 safe, 5 went on). Finish. The `--again` path uses "Skip the instructions", presses "Show me" on the page for the plug, presses "Pause" in the middle of the first Escape, puts all six plugs back with the one button once, and leaves engine after lift-off on Hand control to the pilot for the first full drill. Each path takes a picture of every discovery's slip as it appears.

## Names for `?at=`

`told-1`, `told-2`, `board`, `first-drill`, `stopped`, `plug`, `lamps`, `wiring`, `escape`, `beach`, `full-drill`, `result`, `live`, `alarm`, `live-result`, `end`. Every one opens alone.

## Finished when

- Dragging and click-then-click both work for every plug and every post, a wire never hides another socket's disc, and a plug dropped anywhere else goes back to the post it came from with a word from Florence: "Push the plug into one of the four posts."
- All six wires can be followed by eye from socket to post when they are in the best board and when they are all in one post.
- The three outcomes can be told apart by shape and words under every socket.
- The Escape is shown in full once, with the cut to the beach and back, and nobody on the platform is hidden by the board during it.
- Flop and Flump can be seen through the hatch and the window in every drill.
- Florence's counts equal the strip and the six result pictures on every try.
- Imani, Zara and Tomas are at the sizes given and react in every drill.
- Every page and the held sentence are unchanged after 30 seconds without the mouse; "Show me" leads to "Next" and moves no plug; and "Skip the instructions" shows on a second visit.
- Only one thing has the turning outline in every picture, no plug and no post ever has it, and nothing glows.
- Each of the three slips appears at the left above the band and covers nothing that can be pressed.
- "Pause" stops a drill within a fifth of a second and nothing moves while it is paused.
- Every pointing ring rings its target and stays on the screen at 1280 by 720 and at 1366 by 768.
- `play.mjs` runs both paths to the end and is changed whenever a step of this level changes.

## The three things most likely to go wrong

1. The board is a tangle of six wires that cross. Give each socket's wire its own gentle curve and its own pattern of stripes, keep the sockets on the left and the posts on the right, and check the picture with every plug in "Escape" and with the best board.
2. The board hides the people and the capsule, so the level looks like a diagram. Keep the capsule and the dummies in the left half, Imani between, and the board in the right half no wider than the size given.
3. A stopped drill looks like a disaster. It must be still and quiet: the picture freezes, the words appear, two sack-cloth heads flop. No flash, no bang, no red wash over the picture.

## The live drill

Copied from section 5 of `../../game/PART-2-PLAN.md`; section numbers in it are that plan's.

This is made in `levels/4-abort-drill/` and in `base/record.js` (the `abort` field only) by one builder. `base/abort-model.js` is not changed: every outcome comes from `drill(trouble, when, response)` as now. The level's `BRIEF.md` gets one section at its end, "The live drill", that copies this section, and its steps 12 and 13 are renumbered after it.

### 5.1 What it is

When the full drill of six has been run and its result is on the board, Captain Imani runs three alarms without saying which is coming. Each has a clock that is shorter than the one before. The child may look at the trouble's lamp to find out what it is, and then presses one of the four response posts. If the clock runs out first, the board answers with the plug the child wired for that socket. So the child finds out two things with their own hand: that looking for a moment finds a gentler safe answer than the fastest one, and that a plan made beforehand is what keeps the crew safe when there is no time.

### 5.2 Step by step

1. **The way in.** At the result of a full drill (the brief's step 11), the yellow way on at the right end of the band is `A-live-go` in place of "Finish", until the live drill has been run once in this visit. "Change the board and drill again" stays on the rail.
2. **Imani explains, held** (`hold()`, name `live`). Imani, in a bubble, `A-live-imani`. Florence, `A-live-say`. "Next".
3. **The board changes its dress.** The six result pictures of the full drill are cleared. The three sockets that the live drill uses stay bright: "Hatch sensor blinks" on the pad, "Compass says: I cannot tell" on the pad, and "Engine pressure falls" after lift-off. The other three sockets, their wires and their discs go to 40 per cent. No plug can be moved during the live drill.
4. **An alarm.** The warning chime sounds, the trouble's lamp lights and blinks, and the beacon on the rail turns. The drill clock shows where the pretend countdown stands. Under the drill clock a white bar, 240 pixels wide and 10 high with a dark edge, runs empty from right to left in the alarm's time. The four response posts stand on yellow plates and can be pressed. The lit lamp has a yellow rim and can be pressed. Nothing has the travelling outline, because the answer is the child's own.

   | Alarm | The drill clock shows | The bar's time |
   |---|---|---|
   | 1. Hatch sensor blinks, on the pad | "T-minus 40" | 20 seconds |
   | 2. Compass says: I cannot tell, on the pad | "T-minus 8" | 14 seconds |
   | 3. Engine pressure falls, after lift-off | "T-plus 5" | 8 seconds |

5. **Looking.** A press on the lit lamp opens its card beside it, with the same words as in the wiring step. The bar goes on running while the card is open. The card closes when a post is pressed or the bar is empty.
6. **Answering by hand.** A press on a post stops the bar. A spark runs from the lamp straight to that post, the response plays in its short form of two seconds, and the result picture appears under the socket with the small ink words `A-live-hand` under it. The first time "Escape" is used in this visit and it has not been shown in full yet, it is shown in full, as the brief's step 8 says.
7. **The clock runs out.** When the bar is empty, the spark runs along the child's own wire from the socket to the post where its plug stands, the response plays in the same short form, and the result picture appears with the small ink words `A-live-board` under it.
8. **Florence says what happened** in the level's existing sentence for that outcome. When the board answered, she first says `A-live-timeout`. The sentence stays until the child presses "Next", which is the next press, and the next alarm follows two seconds after it.
9. **After the third alarm, the result.** The three result pictures stand under their sockets, each with its small words. Florence says one of two sentences. `A-live-end-best` is said when the three alarms ended, in order, with the flight going on, the flight going on, and the crew safe with the flight lost, and the child opened a lamp's card in at least one alarm before answering it by hand. `A-live-end-other` is said in every other case. There is no tick, dash or cross for the whole drill, and no count.
10. **Trying again.** The discs under the three bright sockets are yellow, and a press on one runs that alarm again with its own clock. When an alarm has an earlier result, that result's picture stays at half size to the left of the new one, with its own small words. Florence says `A-live-try` once, after the first result. On the rail, "Change the board and drill again" goes back to the wiring with the wires as they are and the live results cleared. At the right end of the band is "Finish", which is the next press.
11. **"Pause".** While a bar runs, a small still yellow button stands at the left end of the band's tray, with the words "Pause" and "Play" that T-Minus 60 already uses. One press stops the bar and makes the posts and the lamp plain, and one more press lets the bar go on. The bar also waits while an instruction page shows. With `?speed=`, the bar's times are divided by the speed.

The discovery `abort.timing` is awarded at step 10 or step 7, at the moment one alarm first has one result by hand and one by the board (section 3).

### 5.3 The record

The field `abort` gains `live: { answers: [{ trouble, when, by: 'hand' | 'board', looked: true or false, response, outcome }], tries }`. It holds the first live drill's three answers and is written once, when the third alarm of the first live drill ends. The ready-made value in `base/record.js` gains `live: { answers: [hatch on the pad, by hand, looked, hold, goesOn], [compass on the pad, by hand, not looked, hold, goesOn], [pressure after lift-off, by board, not looked, escape, lost]], tries: 1 }`. Nothing else reads it yet.

Test picture T8 shows alarm 3 half-way through its bar: the clock at "T-plus 5", the bar half empty, the lit lamp with its card open, the four posts on yellow plates, "Pause" in the tray, the result pictures of alarms 1 and 2 under their sockets with their small words whole, and nothing over the capsule or a face. A second picture shows one socket with an earlier result at half size beside a new one. If the two do not fit under a socket with their words whole, the builder reports.

Ready-made states: `?at=live` (the live drill from its start), `?at=alarm` (the third alarm held half-way) and `?at=live-result` (the end, with two earlier results at half size). In `play.mjs` the sample path opens the lamp and holds in alarm 1, holds at once in alarm 2, lets the clock run out in alarm 3, and then runs alarm 1 again and lets its clock run out; `--hasty` presses "Escape" at once in all three.
