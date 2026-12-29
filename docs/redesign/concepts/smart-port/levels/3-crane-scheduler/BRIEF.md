# Level 3: Crane Scheduler

**Changed on 29 December 2026 (Part 2, stage 3).** Section 5 of `../../game/PART-2-PLAN.md` replaces two things in this brief: the sentence "No clock runs while the child thinks" and step 6, "Going back". The 10:00 hour is still calm. From 11:00 a thin white ring round the port clock's figures fills in 20 seconds, and when it is full the next hour is worked from wherever the cranes stand. The small button "Pause" stops the ring, and "Go back one hour" is gone. The discovery `cranes.bottleneck` now needs a second plan, or the tide board read before the 10:00 hour (section 3 of the same plan).

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words in quotation marks below are the working words for the child's screen. Use them exactly as written until the Sonnet 5.5 writer's words arrive, write none of your own, and show no note anywhere that says "trial" or "placeholder". This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. About 9 minutes. Port 9104.

## What this level is for

Three agents each want the cranes, and each has made its own list without seeing the others' lists. The cranes are booked twice over and dither. The child learns that agents who share something need one plan that all of them can see, and that the plan has to respect the things that are true for everyone: the cranes cannot pass each other, the tide will not wait, and a crane that is being oiled cannot lift.

This level is a calm puzzle played in turns. No clock runs while the child thinks. The child's hand slides the great cranes themselves.

## Place, time and light

The quay from 10:00 to 16:00, the middle of the shift, played hour by hour. Big white clouds cross the sky and their shadows slide over the cranes, the ships and the water. The light comes from the sea beyond the ships, so the cranes are bright on the camera's side and the sea sparkles between the ships. The tide falls through the six hours: each hour the harbour wall shows one more course of wet stone, and by 14:00 a strip of weed and mud shows under the East berth.

## The camera

One camera, which does not move while the child plays. It stands on the roof of the quay shed, about as high as the cranes' cabs, looking south over the apron and the crane rail to the ships and the open sea. The three berths lie side by side across the picture, West at the right and East at the left, because the camera looks south. The rail runs across the picture at about the middle. Each crane is at least 260 pixels tall with its letter plain on its cab, and Lofty's face shows in the cab of crane B at least 70 pixels tall and also, large, in the spyglass at the top right whenever Lofty speaks. Jonah, on a ladder at crane C, is at least 150 pixels tall. Marla and Finn stand at the right edge on the shed roof beside the camera, at least 260 pixels tall, with the tide board beside them.

Because the camera looks south, the builder must take care with the words "west" and "east". The berths carry their names on big plain signs on the quay edge, "West berth", "Middle berth" and "East berth", and the child never needs the compass.

## The rail, the cranes and the ships

- The rail has six crane places, two in front of each berth, marked on the quay with white squares. Named from West to East they are W1, W2, M1, M2, E1 and E2. A crane stands on a place, never between two.
- The three cranes always stay in the order A, B, C from West to East, because they are on one rail. One crane stands on one place.
- At 10:00 crane A is on M1, crane B on M2 and crane C on E2.
- **Crane C is being oiled until 11:00.** Jonah is up a ladder at it with his oil can, and a painted sign hangs on its leg: "Being oiled until 11:00". The sign can be clicked, so it has a yellow edge. In the 10:00 hour it cannot be moved and cannot lift.
- **Northern Star** is at the East berth from 10:00 with 6 loads on deck. It is a deep ship, and it must be empty by 14:00, when the tide is low. The tide board shows "Low water 14:00".
- **Sea Otter** is at the Middle berth from 10:00 with 4 loads.
- **Puffin** arrives at the West berth at 12:00 with 2 loads. Until then the West berth is empty, and a small plain sign on it says "Puffin arrives 12:00".
- A load is a neat block of four boxes that a crane lifts in one go. Each ship shows its loads as blocks on its deck, so the child can count them.
- The shift ends at 16:00. There are six hours to plan: 10:00, 11:00, 12:00, 13:00, 14:00 and 15:00.

## The rule of an hour

In each hour, every crane that stands in front of a ship that is there and still has loads lifts one load. Two cranes at one ship lift two. A crane that lifts nothing in an hour, while some ship in port still has a load on deck at the end of that hour, has an idle hour. Crane C's hour of oiling is not an idle hour. Moving a crane takes no time. A ship is finished at the end of the hour in which its last load is lifted, and it sails at once, with one toot. If Northern Star still has a load at 14:00 it settles gently on the mud, tilts a very little, and waits for the evening tide: it is late. A ship on the mud can still be unloaded, but it cannot sail. Sea Otter and Puffin are late if they still have loads at 16:00.

The result is one object: `{ places: [six hours of three places], done: { star, otter, puffin }, late: [names], idle }`, where each `done` is the time the ship finished or `null`.

**Results that must come out:**
- Leaving the cranes where they start for all six hours gives Sea Otter done at 12:00, Northern Star late with 3 loads left at 14:00, and Puffin late.
- The plan A on M1, B on E1 at 10:00; the same at 11:00 with C lifting; the same at 12:00; then at 13:00 A on W1, B on M2 and C on E2; and at 14:00 A on W1: gives Northern Star done at 14:00, Sea Otter done at 14:00, Puffin done at 15:00, no ship late and no idle hour.
- Putting A and B both on Sea Otter at 10:00 and moving B to E1 from 11:00 gives Northern Star done at 14:00 exactly.
- Putting B on E1 only from 12:00 leaves Northern Star with 1 load at 14:00, and it is late.
- No plan can finish Northern Star before 14:00, so at best it sails on the very last of the tide.
- Leaving the cranes where they start gives 8 idle hours.

## The agents' three lists (shown, not played)

Before the child plans, the level shows what happened when each agent booked the cranes alone. This is a fixed scene of 8 seconds, not a result of the numbers.

Three small paper lists are pinned on the dark Port Board, shown in the spyglass: Beacon's, "All three cranes to Northern Star, because of the tide"; Tally's, "Crane B to Sea Otter first, for the cold boxes"; and Rumble's, "Crane A to Puffin, for the waiting lorries". Then the hours 10:00 and 11:00 play: crane B rolls towards the East berth, stops, rolls back towards the Middle berth, stops, and goes back again, lifting nothing; crane A waits behind it; crane C is being oiled and then lifts one load. At 12:00 Lofty's flag goes up and everything stops. Plain white words with a dark edge stand over the rail: "In two hours the cranes lifted 1 load".

## Step by step

1. **The level opens on the three lists and the muddle**, as the first run of instruction pages listed under "The instruction pages" below. Nothing starts by itself and nothing is replaced by a timer: the muddle plays when the child reaches its page, and plays again for as long as that page shows. The last page's button is "Start the six hours again".
2. **Back to 10:00.** The clock shows "10:00", the ships have all their loads, and the cranes stand at their starting places. The second run of instruction pages shows. Each crane that can be moved has a yellow ring round its cab. While a crane is held or chosen, the white squares it can reach turn into yellow plates and a dashed line shows where it will stand; no square glows. The tide board, the sign on crane C and the buffers each have a yellow edge, because each can be clicked. The first press is possible at once.
3. **The three things.** They can be clicked at any time, and they are not decisions.
   - Each card stays open until the child clicks anywhere else, and covers no crane cab and no white square.
   - The tide board, in a card: "Low water is at 14:00. Northern Star is deep. It must be empty by 14:00 or it will sit on the mud until this evening."
   - The sign on crane C, in a card: "Jonah is oiling crane C. It cannot move or lift until 11:00."
   - The buffer, which is the sprung iron stop between any two cranes, in a card: "The cranes share one rail. They cannot pass each other." If the child tries to slide a crane past another, it stops at the buffer with a soft clang and the same card opens.
4. **Planning an hour.** The child slides any of the cranes to any free white square it can reach without passing another crane. Each crane the child moves in an hour is a decision. Cranes that are not moved stay where they are. The loads each crane would lift this hour are not shown in advance: the child sees it when the hour is worked.
5. **The button "Work this hour"** is yellow, sits in the action place and can always be pressed. The hour takes 4 seconds: each crane that can lift swings one load from the ship to the apron, the cloud shadows move on, the tide drops one course, and the clock flaps to the next hour. A crane with nothing to lift stays still and Lofty's face in its cab looks out and yawns. A ship that is finished toots and sails. At 12:00 Puffin slides in to the West berth. Florence gives one sentence after each hour, made from what happened, for example: "In that hour the cranes lifted 2 loads, and crane C was being oiled." or "In that hour crane A had nothing to lift."
6. **Going back.** A second yellow button beside the first, "Go back one hour", undoes the last hour worked and can be used as often as the child likes. It is not a decision and not a move on.
7. **The strip.** Along the top of the picture, starting 80 pixels from the left so that the round map button stays clear, a strip of six small frames fills in as the hours are worked. The strip has no box round it. Each frame is 150 pixels wide and shows the three cranes as letters over the three berths for that hour, with the time in figures. It is a picture of what the child did, not a chart to fill in, and it cannot be clicked.
8. **Low water.** When the 13:00 hour has been worked the clock shows "14:00". If Northern Star is empty it sails on the last of the tide. If not, it settles on the mud, its horn gives two short notes, and Florence says: "It is low water, and Northern Star still has 2 loads on deck. It must wait for this evening's tide." The child may go back an hour or carry on.
9. **The result, evidence first.** When the 15:00 hour has been worked, or when every ship has sailed, the quay stands as the six hours left it: empty berths, or a ship on the mud, or loads still on a deck. Then three lines of plain white words with a dark edge stand on the quay edge, one at each berth: "Northern Star sailed at 14:00", "Sea Otter sailed at 14:00", "Puffin sailed at 15:00", or, for a late ship, "Northern Star is waiting for the evening tide" or "Puffin still has 1 load". A fourth line over the rail says how many hours a crane stood idle, as a full phrase with its number and never as a label with a colon (sentence 21 in `WORDS-NEEDED.md`; until it is written the working words are "Idle crane hours: 0"). Florence's sentence is made from the same result, for example: "All 3 ships sailed on time and no crane stood idle. Every agent got what it needed from one plan." or "2 of 3 ships sailed on time. Northern Star missed the tide, because only one crane worked on it in the first hours." Then two marks: for "The ships sailed on time", a tick for three, a dash for two, a cross for one or none; and for "No crane stood idle", a tick for none or one idle hour, a dash for two or three, a cross for four or more. Each frame of the strip can now be clicked, on a yellow edge, to show the quay as it was in that hour. A ship that was late wears the teal dashed ring. When any ship was late or a crane stood idle for two hours or more, "Plan the six hours again" has the turning outline and "Put my plan on the Port Board" stays still; when all three ships sailed on time with at most one idle hour, the outline is on "Put my plan on the Port Board". Trying again: "Plan the six hours again" in the action place returns to 10:00 with the cranes at their starting places and the last plan's strip kept, pale, above the new one; hours in a new plan are worked at twice the speed, in 2 seconds, with Florence saying so. Earlier plans are listed as buttons with their strip. At the right end: "Put my plan on the Port Board". The first result is written to the record once.
10. **The Port Board.** The spyglass shows Atlas at the Port Board. Its flaps clatter and the child's strip appears on it, six frames wide, with the three lists unpinned and falling away. Beacon, Tally and Rumble each turn to look at it and give their notes. Lofty lowers its flag. Florence, made from the record: "Your plan is on the Port Board, where every agent can see it. Nobody needs a list of their own now." If a ship was late in the plan kept: "Your plan is on the Port Board, where every agent can see it. Northern Star is still waiting for the tide. You can come back and plan the six hours again." Button at the right end: "Play again", or the words given by `?next`.

## Discoveries

The level calls `glass(DISCOVERIES)` once, with the slip of paper in its usual place at the bottom left above the band, because the strip fills the top of the picture. Each discovery is given once with `found()`. Florence does not say the sentence in her band: the slip shows it.

- **Noticing, `cranes.inspect`, kind `notice`.** The child finds the three things that are true for every agent. It is given when the child has opened all three cards (the tide board, the sign on crane C and the buffer), with `at` on the third. Working `why`: "You found the three things that are true for every agent."
- **Testing, `cranes.compare`, kind `test`.** The child plans the six hours two ways and sees both plans. It is given when a second plan that differs in at least one hour is finished and both strips are on the screen, the first pale above the second, with `at` on the two strips. Working `why`: "You planned the six hours two ways and can see what changed."
- **Improving, `cranes.bottleneck`, kind `improve`.** The child makes one plan with which every ship sails on time, where three separate lists had lifted one load in two hours. It is given at the first result in which all three ships sailed on time, also when that is the child's first plan, with `at` on the strip. The present words are two sentences and do not begin with "You", so a new `why` is needed (sentence 17 in `WORDS-NEEDED.md`).

**What the "My discoveries" book lists for Crane Scheduler:** these three lines, in this order, each with its `why` when found and its `clue` when not (sentences 18 to 20 in `WORDS-NEEDED.md`). The clue for the first must say that some things on the quay will tell the child something if they are clicked, without saying which. The clue for the second must say that the six hours can be planned a second time and the two plans set one above the other. The clue for the third must say that the deep ship cannot wait for the tide, and ask how many cranes it needs in the first hours, without giving the plan.

## The instruction pages

Two runs, made with `pages()`.

**The first run**, with `seen: 'smartport.cranes.told'` and `last: 'Start the six hours again'`:

1. Florence: "Beacon, Tally and Rumble each booked the cranes. None of them could see the others' lists." `show()` puts the three lists in the spyglass and rings them with `point()`. Address: `lists`.
2. Florence: "Watch crane B." `show()` plays the muddle of the hours 10:00 and 11:00, which takes 8 seconds, ends with Lofty's flag up, Lofty's bubble ("Two jobs both say they come first. I am asking a person.") and the white words over the rail, holds for 2 seconds and plays again, for as long as the page shows. `hide()` stops it. Address: `muddle`.
3. Florence: "Nobody was wrong. They needed one plan that they could all see. You are going to make it." The muddle's last picture stays. The button says "Start the six hours again". Address: `told3`.

**The second run**, at 10:00, with `seen: 'smartport.cranes.told2'`. Its last button says "Next".

1. Florence: "Three things are true for everyone. Click the tide board, the sign on crane C, and the buffer between two cranes to find them." `show()` rings the three with `point()`. Nothing opens on this page. Address: `plan1`.
2. A page that asks the child to try. Florence: "Then slide the cranes to where they should work this hour. Drag a crane by its cab, or click the cab and then click a white square." The cabs of cranes A and B and the white squares answer; the three cards do not open on this page. `ready()` is true once the child has moved a crane to another square, and the crane stays there. "Show me" plays `ghost()`: the drawn pointer drags crane A one square towards the West berth and back to where it stood, so that it shows the action and gives no plan away. Address: `plan2`.

On a later play, the first page of each run also offers "Skip the instructions".

## The next press, step by step

The pages: "Next", and on the first run's last page "Start the six hours again". At 10:00, before any card is open and before any crane has moved: the tide board, because Florence has just asked for it. As soon as all three cards have been opened or any crane has moved: "Work this hour", and it keeps the outline through all six hours. "Go back one hour" never has it. The result: "Plan the six hours again", or "Put my plan on the Port Board" when all went well. Then the last button.

## Review and recovery

"Go back one hour" undoes the last hour as often as the child likes. A crane can be moved again before the hour is worked. "Plan the six hours again" keeps the last plan's strip, pale, above the new one. Earlier plans stay listed and can be shown again, and after the result each frame of the strip shows its hour again. Going back loses nothing.

## What each choice changes

- Every place the child slides a crane to changes what is lifted that hour, and so which ships sail on time.
- On the port map: the Port Board shows the child's strip; the cranes stand where the plan left them; a late ship still lies at its berth, Northern Star with a strip of mud under her, until the child returns and plans again.

## The record

Field `cranes`: `{ plan: [six hours of { A, B, C }], first: { onTime, idle, done }, last: { onTime, idle, done }, tries }`. A place is `'W1'`, `'W2'`, `'M1'`, `'M2'`, `'E1'` or `'E2'`. Ready-made value: the second plan under "Results that must come out", with `first` as `{ onTime: 1, idle: 8 }` and `last` as `{ onTime: 3, idle: 0 }`.

## Sounds

Wind, ropes and gulls; the deep hum and click of a crane rolling, with a soft iron clang at the buffer; a low "bong" for each load set down; the Port Board's flap for each hour; a ship's toot when it sails and two short notes when it sits on the mud; Lofty's whistle; Jonah's oil can squeaking; the ding and the tune.

## The four counts expected

Presses that only move on: 2 ("Put my plan on the Port Board" and the last button). Presses on the five instruction pages, of which "Start the six hours again" is one, are counted apart. Decisions: at least 5 crane moves in a plan that works, usually 6 to 10. Longest wait: 4 seconds (an hour being worked); the muddle of 8 seconds plays on a page that the child can leave at any moment. First action: possible at once on the pages, and within 5 seconds of leaving the last page.

## The sample path for `play.mjs`

Read the first page; on the second, watch the muddle once through and check that it plays again; go back to the first page and forward again; read the third and press "Start the six hours again". Read the first page of the second run; on its second page press "Show me", then move crane A one square yourself and back, then "Next". Open the tide board's card. Try to slide crane A past crane B. Work the 10:00 and 11:00 hours without moving anything. Move B to E1 and work 12:00. Work 13:00 without moving. Read the low-water words. Work 14:00 and 15:00 after moving A to W1. Read the result. Plan the six hours again with the second plan under "Results that must come out", opening the sign on crane C on the way. Click two frames of the strip. Put the plan on the Port Board. End. Then open the level a second time and check "Skip the instructions" on both runs and that no discovery is given twice. The play script is written with the level and changed whenever a step or a page changes.

## Names for `?at=`

`lists`, `muddle`, `told3`, `plan1`, `plan2`, `plan10` (10:00 after the pages), `card` (the tide board's card open), `hour` (an hour being worked), `lowwater`, `result`, `again`, `board`, `end`.

## Finished when

- A crane slides with the hand, stops at the buffer and never passes through another crane, a ship or a box, however the child drags.
- The cab rings, the white squares, the strip, the spyglass, the tide board and the berth signs never overlap one another at 1280 by 720 or at 1366 by 768, and a crane's boom never hides another crane's cab ring.
- All the results that must come out do come out, proved by `port/sim-check.mjs`, and Florence's counts equal the white words beside them on every plan.
- The falling tide can be seen from hour to hour without reading the board.
- The loads on each ship's deck can be counted by eye.
- Lofty's face in the spyglass, and Marla, Finn and Jonah, are at the sizes given.

- Each of the five instruction pages still shows the same words after 30 seconds without a press, the muddle starts only on its page, and each ring is whole on the screen at both sizes.
- Each of the three discoveries is pictured at the moment it is made, and its slip, ring and dot cover nothing that can be pressed.
- Nothing that only tells has a box, a plate or a pill, no number stands without its name, nothing glows, and at each step only the thing named above has the turning outline.

## The three things most likely to go wrong

1. The cranes' booms and legs cover one another and the ships, so the child cannot tell which crane is where. Give each crane's cab clear sky behind it from this camera, and put its letter on the cab and on its leg.
2. The muddle at the start is read as the child's own failure, or is too quick to follow. Crane B's back-and-forth must be slow and plain, the three lists must be on show as it happens, and Florence must say that nobody was wrong.
3. The puzzle is solved by luck and the reason is lost. Florence's sentence after each hour, and the sentence for a late ship, must name the cause in plain words: which crane had nothing to lift, or how few cranes were on the deep ship.
