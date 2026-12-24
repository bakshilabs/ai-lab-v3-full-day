# Community Planners: the proud test of the joined game, and the plan for the builder

Written on 24 December 2026 by a design reviewer who did not design or build the game. The judgment is made from pictures only: the contact sheets of the straight plays at 1366 by 768 and 1280 by 720, the careless play, the pictures of the map and the three choices, and about twenty pictures opened at full size. Movement, sound and the turning outline in motion could not be judged. No game file was changed.

The rules for this game stand as the owner set them on 22 December 2026: the Part 2 record is followed, with its budget and badge, and Florence is never wrong, incomplete or unsure. Nothing in this plan changes that.

## The four answers

### 1. Is it long enough?

Yes. Five levels with between 26 and 55 pictured steps each, an opening, the dream neighbourhood and a closing fill the 45 minutes that the record asks for, and levels 3 and 4 are, if anything, on the long side. Nothing should be added for length. Nothing needs to be cut either, because the long parts (the second year in level 3, the second fix at each door in level 4) are the child's own choice.

### 2. Does it need more activities or scenes?

No. The five kinds of play are truly different from each other: a table model with coins, poles and cloth that stretch, a calendar with a forecast, three doors seen from the pavement, and a square with five wishes and four places. The one scene that is missing is not in this game's folder: the shared world map has no place for Community Planners, so the child who finishes lands on a map where the neighbourhood they built does not exist and "Eco Town" is marked as next. That is fault 6 below and belongs to whoever may change the shared map.

### 3. Am I proud of it?

Not yet, but it is close. The place is the best thing in it: the map from the deck grows from a grey yard to a lived-in neighbourhood and then to dusk, and each stage shows the child's own choices. The neighbours have faces and bodies that show how they feel before any tick does. What stands in the way is small and exact: one sentence still shows as a code in square brackets, the yellow tabs cover faces, question 3 has one sensible answer and two that no child would choose, the enlarged card in the Mission Debrief shows half a sentence, and the map's band carries five small buttons from the first minute. With faults 1 to 5 repaired the answer is yes.

### 4. Am I impressed by the experience?

Yes, with two reservations. The first is density: Florence's proposal in level 2 is a tangle of dashed frames over the child's own frames and rings, and the result papers in levels 1 and 5 are set in small type. The second is that I have seen pictures only, so the Saturdays, the seasons and the coins hopping, which carry much of the experience, are not judged here.

## The three points the builder raised

1. **The yellow tabs at door 3.** They must change. A neighbour's face on a card is the information, and a 24-pixel tab over a 38-pixel face hides about a third of it. The change is fault 2.
2. **Four discoveries after a careless play.** This is acceptable and nothing changes. Levels 3 and 4 cannot be finished without lifting two cards and asking a neighbour, so those four sentences in "My Discoveries" are true of every child. The careless child still has no stamp, which is what matters. Add one sentence to `game/NOTES.md` saying that four of the twelve discoveries are earned by every child who finishes, and that this was accepted.
3. **The four small choices in `QUESTIONS.md`.**
   1. Opening on the three choices only when the rewards are done and step 7 is in the list: agreed, no change.
   2. The three choices at dusk with the lamps lit and the child's dream neighbourhood drawn when it belongs to the plan: agreed. The sheet is made smaller in fault 8.
   3. "Go to the photograph" having the turning outline only after the child has made something: agreed, no change.
   4. "See the arrival again" from the start: not agreed. It changes in fault 5.

## The faults, most important first

### 1. A sentence shows as a code in square brackets

At the first door in level 4, when Tovi's card is on Florence's slip and a wall, gateway or hedge is built, the result paper shows `[W296.d1.tovi]`. A child must never see this.

- The writer writes W296.d1.tovi (see "Words needed"). The builder puts it in `levels/4-resident-challenges/words.js` unchanged.
- Until the sentence exists, change nothing else. After it is in, search every `words.js` under `levels/` and `game/` for a value that begins with `[` and report any that are left.

### 2. The yellow tabs cover the faces on the cards of level 4

File `levels/4-resident-challenges/level.css`, the rule `#lay .face i` (line 41). This rule serves every door, so all three doors change together.

- Change `width: 24px; height: 24px` to `width: 20px; height: 20px`.
- Change `right: -5px; bottom: -6px` to `right: -7px; bottom: -12px`. The tab then covers a corner 13 pixels wide and 8 pixels high at the lower right, which is the shoulder and not the eyes or the mouth.
- The whole 38-pixel face stays the thing that is pressed, as it is now, so the smaller tab does not make the target smaller.
- Move the row of faces up by 6 pixels inside its card, so that the tabs, which now hang 12 pixels below the faces, stay inside the card's lower edge. There are 13 clear pixels between the words "Also changes things for" and the faces at door 3, so nothing collides.
- Check with one picture of each door's first card at 1280 by 720 and one at 1366 by 768: both eyes and the mouth of every face are clear of yellow, and no tab crosses the card's border.

### 3. Question 3 has one sensible answer and two silly ones

File `levels/7-closing/words.js`, the entries `d1` and `d2` (lines 23 and 25), and any `d3` beside them. The owner's standard of 10 December 2026 is that the answers must be a real decision. "Halima had changed her mind about wanting to sleep" and "The wall was too hard for the crew to build" are not answers a child would weigh.

- The writer writes two new other answers for each door (see "Words needed", Q3.d1.b, Q3.d1.c and the same for the other doors). The right answers and the questions stay as they are.
- The builder replaces only the two other answers at each door, then runs `quiz-check.mjs --one-sheet` once to see that the sheet still fits at 1280 by 720.

### 4. The enlarged card in the Mission Debrief shows half a sentence

In "The important trade-off" the two cards are joined by the word "but". When the second card is enlarged, its caption reads "every block on the ground leaves less room for a big green." with a small first letter, and the enlarged card has nothing on it that says how to close it.

- When either trade-off card is enlarged, the caption under the large picture is the whole sentence: the first card's words without their last comma, then ", but ", then the second card's words. No new words are needed.
- The "What happened" cards keep their own captions.
- Add a round close button to the enlarged card: 36 pixels across, yellow like the map button, with a dark cross, its centre 10 pixels inside the card's top right corner. A click anywhere outside the card also closes it, as it may already do.
- While a card is enlarged, Florence's band keeps its sentence, and "Turn the page" and "Next" are inert and shown at 40 per cent opacity so that only the close button stands out.

### 5. The map's band carries too many small buttons

File `game/game.js`, the function `rest()` (line 44). From the first visit the band shows up to five small yellow buttons in two rows beside Florence's sentence, and "Replay Mission" appears as soon as level 1 is finished.

- "Replay Mission" shows only when step 7 is in the list of finished steps. Change the condition `d.some((i) => i > 0 && i < 6)` to `d.includes(7)`.
- "See the arrival again" shows only when step 1 is in the list of finished steps.
- So a child in the middle of the mission sees three small buttons in one row, in this order: "My Discoveries", "Back to the world map", the music button. A child who has finished sees five, as now.
- Change the answer to point 4 of `QUESTIONS.md` and the map's section of `NOTES.md` to say this.
- Check with `shot.mjs` for `?map=0`, `?map=3` and `?map=7` at 1280 by 720: one row of three, one row of three, and five.

### 6. The game ends on a world map that does not know it (not for this builder)

After the closing the child sees the shared world map without Community Planners, and Eco Town is marked "Next". This cannot be repaired from this folder. The main session should give it to an agent who may change `docs/redesign/concepts/world/`, with the figures already in `game/NOTES.md` ("What the shared world map needs") and with M8 from the writer. Until then the game should not be released.

### 7. Florence's proposal in level 2 is hard to read

In `levels/2-balance-green-space-and-density/`, while Florence's dashed proposal is shown with "Keep my plan" and "Use Florence's plan", the child's own frames and all the yellow rings stay at full strength under it, so two plans and about ten rings lie on top of each other.

- While the proposal is shown, hide every yellow ring if the rings cannot be dragged in that state. If they can be dragged, leave them.
- While the proposal is shown, draw the child's own frames at 30 per cent opacity.
- Give each block of the proposal a fill of the dashed line's teal at 15 per cent opacity on its faces, so that each block reads as a solid shape and not as a cage of lines.
- All three go back to normal the moment the proposal is put away, kept or used.
- Check with one picture of "second-plan" and one of "another-2" at 1280 by 720: the number of blocks and their heights in Florence's plan can be counted at a glance.

### 8. Small things

- **The result papers are set too small.** In level 1 the paper of results is in type of about 14 pixels. Set it at 16 pixels with 20 pixels between lines and widen the paper from about 310 to 350 pixels by moving its left edge to 925; its right edge stays. In level 5 the paper cannot be widened because Florence's slip ends at 960, so set its type at 15 pixels with 19 pixels between lines and let the paper grow downwards. Check that neither paper covers a neighbour's face or a place a piece can go.
- **The three choices hide the dusk.** In `game/game.css` the sheet behind the three buttons is about 620 by 300 pixels with 75 empty pixels above and below the buttons. Make it 620 by 200, centred in the 570-pixel picture (top at 185), with the buttons in the middle of it.
- **The discovery slip is a pill.** The slip that tells of a discovery (the eye and one sentence) has a pill shape, which the owner's standard keeps for things that can be pressed. Give it the look of the game's other papers: corners of 2 pixels, no outline, the same pin. It applies wherever the shared slip is drawn.
- **"Start my dream neighbourhood again"** stands beside two harmless buttons in level 6. Confirm that it asks before it clears anything. If it does not, report it and change nothing, because the question would need words.

## What was not checked

Movement, sound, music, the turning outline in motion, the long path of the dream neighbourhood, and every picture of every level at full size. The contact sheets of all plays were read, and full-size pictures were opened for the map, each level's densest screen, the Mission Debrief, question 3, the reward and the three choices.

## Words needed

The builder writes none of these. The writer writes them to the house rules in `tools/text/prompt.md` and the owner's word rules, and Florence is never wrong or unsure in any of them.

| Id | Where it stands | What it must say | Length limit |
|---|---|---|---|
| W296.d1.tovi | Level 4, first door, a row of the result paper before a tick, when Tovi's card is on Florence's slip and the wall, the gateway or the hedge is built. | What stayed as it was for Tovi: none of these fixes gives him the crossing to the river path that he asked for, and nothing got worse for him. It must be true beside a tick. Already described in `levels/4-resident-challenges/NEW-WORDS.md`. | 90 characters |
| Q3.d1.b | Closing, question 3 for door 1, an other answer. Replaces "The wall was too hard for the crew to build." | A believable wrong reading of the two pictures: that the first fix did not help Halima herself. The first picture shows a tick beside Halima, so the evidence on the sheet rules it out. | 50 characters |
| Q3.d1.c | Closing, question 3 for door 1, an other answer. Replaces "Halima had changed her mind about wanting to sleep." | A second believable wrong reading: that the first fix was fine for everybody and the child changed it only to make the place look nicer. The cross beside Amir rules it out. | 60 characters |
| Q3.d2.b, Q3.d2.c | The same two places for door 2 (the ramp, Tovi, with Wilf or the twins). | The same two wrong readings, said for the ramp and Tovi. | 50 and 60 characters |
| Q3.d3.b, Q3.d3.c | The same two places for door 3 (the bins, Amir), if `words.js` has a `d3` entry with answers of the same kind. | The same two wrong readings, said for the bins and Amir. | 50 and 60 characters |
| M8 | The town's sign and card on the shared world map (fault 6). Not shown by this game. | The name of the place and one sentence about planning a neighbourhood for five neighbours, as `WORDS-WRITTEN.md` already foresees. | As the other towns' cards |
