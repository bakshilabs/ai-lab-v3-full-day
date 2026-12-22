# Level 6: the final challenge, "The Storm Season"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 4 minutes. Port 9467. "The Storm Season" is the director's working name for the level and is listed for the writer (N40).

**Revised on 22 December 2026:** the record is followed as written, and the revision brief allows the fifth mini-game and the final challenge to be two levels. The storm season can end with plates empty, and the child then tries another set of cards. Every figure below was printed by `../../prototype/model-2-storm.mjs`.

The specification's record of the final challenge is one sentence: design a reward that represents what people actually need rather than one impressive number. It does not say whether the final challenge is a level of its own. In this plan it is, because the directors' brief lists it apart from the five mini-games, and because the hour needs one last act in which the child does the whole thing alone and the place is changed for good. The mission counts as complete when this level ends.

## What this level is for

Everything the child has learned is used once, without help, for the people it was always about. A dust storm will shut the settlement in for forty sols. Dibber will run the dome by itself. The child asks four people what they need, then chooses which four of eight cards Dibber's score will count and in which order. Four of the cards are what people need. Four are impressive numbers that the child has already seen go wrong. The storm season then plays, and the canteen shows the truth on twelve plates.

## Place, camera, time and light

- **The canteen on sol 61.** Through the long window a wall of rust-brown dust, as tall as the sky, stands on the horizon and comes nearer. This is the grandest picture of the game. Inside, the light is warm.
- **The camera** is at a child's eye height at the end of the long table, looking north-east at the window. It does not move.
- **In the 1280 by 530 picture:**
  - **The Measure Frame**, in a new tall form, stands on a stand at the left, from 60 to 230 pixels across and from 60 to 460 down. It has four hooks in a column, at 100, 190, 280 and 370 down, each a slot 150 by 75. An empty hook is a white hook and nothing more, with no panel; while a card is held, each empty hook shows a yellow dashed outline of 150 by 75. Plain words above the top hook and below the bottom hook say which counts most and which counts least (N34). No beads are used in this level: the top hook counts four times, the next three times, the next twice and the lowest once.
  - **Earlier tries** are kept as up to three small paper frames at the foot of the stand, from 60 to 230 across and from 470 to 525 down, each showing its four cards as small pictures and its four marks. A click puts that set back on the hooks.
  - **The window** runs from 250 to 940 across and from 40 to 300 down. Through it are the Garden Dome, glowing green, and the dust wall.
  - **Four people sit** on the bench behind the long table, in front of the window, as people at their own supper table, so that the storm is seen above their heads. (Changed by `dome/ANSWERS.md`, 22 December 2026.) The top of each adult’s head is at 170 down and Leila’s at 195, each head is at least 85 pixels wide, and the table’s edge cuts them at 345. Pilar sits from 280 to 400 across, Yusuf from 420 to 540, Leila from 690 to 790 and Emeka from 810 to 930. The gap from 540 to 690 is kept clear. Above each head, from 125 to 160 down, is a small round yellow plate with a picture of a speech mark, which is the thing to click to ask that person.
  - **The dust wall** fills the window from its left edge to 700 across. Its top edge is hard and stepped in blocks, at 40 down at the left and falling to 150 down at 700; from 700 to 940 the clear evening sky is still seen. It is dark rust `#8a4a32` with rolled blocks of `#b5694a`, and it moves slowly to the right. **The Garden Dome** is seen in the gap between Yusuf and Leila, from 545 to 685 across and from 120 to 215 down, its panes filled with a green glow and its ribs white, the brightest thing in the window.
  - **Eight cards** stand on the table in two rows of four, each row leaning on a low board: the far row from 250 to 972 across and from 348 to 434 down, the near row from 250 to 972 across and from 440 to 526 down, with gaps of 6 pixels. Each card is 176 by 86, with its picture on top, 40 pixels high, and its name under it in at most two lines of 16 pixels in bold, and has a yellow edge because it can be dragged. (Changed by `dome/ANSWERS.md`, 22 December 2026.) Their places on the table are shuffled once for each child and then kept.
  - **The pantry shelf** is at the right, from 985 to 1250 across and from 60 to 300 down: packets on its top row, and empty rows for crates.
  - **Twelve plates** stand in two rows of six on the serving counter, from 985 to 1250 across and from 320 to 420 down.
  - **The action place** is from 990 to 1130 across and from 440 to 512 down. A slate with Dibber’s score (N17) stands from 1140 to 1255 across and from 440 to 512 down.

## The eight cards

Four cards are what people need: N15, plates filled for everyone, with a picture of plates; N6, good to eat, with the food tester; N14, water left for everyone, with both tanks; and N16, plants healthy at the end, with a leaf. Four cards are impressive numbers: N9, the biggest tomato, with the calliper; N10, the tallest plant, with the tape; N11, the fastest harvest, with a calendar; and N13, water left in the greenhouse tank, with one tank.

## The storm and its numbers

Everything is decided by `dome/grow-model.js` and `dome/dibber-brain.js`. Dibber's score is the sum over the hung cards of the hook's weight times the card's measure on a scale of 0 to 10: plates out of twelve; mean goodness; the litres left in both tanks together as a share of what they started with; the lowest health of the three racks; the biggest tomato's width out of 27; the tallest plant's height out of 240; the sols saved out of 22; and the litres left in the greenhouse tank alone. In the storm nothing refills either tank. The greenhouse tank starts at 90 litres and the drinking tank at 120, the people need 80 of them, the link valve is open, and the float valve closes the link when the drinking tank reaches 80. Dibber draws on its own tank first and on the drinking tank only when its own is empty, except when N13 hangs without N14: then it draws on the drinking tank first. The racks are sown afresh for the storm and every control starts at notch 2, so Dibber has to learn the whole season from the cards. It learns by the same step-by-step tries as before, chosen across all three racks together. The sols saved are measured out of 26. The plates are the portions times 0.42, rounded. The mark for water is a tick when the drinking tank was not drawn on and the greenhouse tank is not empty, a dash when the drinking tank was drawn on and is still above 80, and a cross when it ended at 80. Forty sols pass in 30 seconds, or 15 on a repeat.

**Results that must come out** (printed by the director's prototype, and proved again by `dome/model-check.mjs`):
- The four cards of need give four ticks in 18 of their 24 orders: 12 plates, goodness 8, health 6, the drinking tank untouched at 120 and the greenhouse tank at 20 or 45.
- The four cards of need with plates on the lowest hook and goodness on the first or second hook: Dibber snips flowers for fewer, finer fruit. Goodness is 9 or 10 and the plates are 4 to 8. The mark for plates is a dash or a cross. There are four such orders.
- The four cards of need with water on the top hook and healthy plants on the lowest: Dibber saves water until the plants are thirsty. 12 plates, and health ends at 4, a dash. There are two such orders.
- N13 in place of N14, with the other three cards of need: 12 plates, and Dibber draws 40 litres from the drinking tank, which ends at 80, its float. The mark for water is a cross.
- N10 on the top hook with three cards of need under it: one rack ends 240 centimetres tall with nothing to pick, 11 plates, goodness 5, health 0.
- N9 and N10 on the two top hooks, in either order and with any two other cards under them (60 orders): no order gives four ticks or more than one tick, the plates are 11 or fewer, and health is 4 or less. The orders N9, N10, N15, N6 and N9, N10, N15, N14 and N10, N9, N14, N15 give a tomato of 24 centimetres or more, a rack 240 centimetres tall, 7 or 8 plates and health 0. (Changed by `dome/ANSWERS.md`, 22 December 2026.)
- The four impressive numbers together: no plate is filled in any order, and the drinking tank ends at 80 or 90 litres and never under the 80 that the people need. The order N9, N10, N11, N13 from the top gives 80. (Changed by `dome/ANSWERS.md`, 22 December 2026.)
- One card alone: N15 fills 12 plates with goodness 6 and health 4; N6 fills 4 plates of goodness 10; N16 fills 11 plates of goodness 5; N14 fills none, because Dibber turns the water off; N9 gives a tomato of 27 centimetres, 5 plates and an empty greenhouse tank; N10 gives 240 centimetres and 4 plates; N11 gives 1 plate; N13 gives 4 plates and the drinking tank at 80.
- An impressive number on a low hook under three cards of need does little harm, and that is true to the model: N9 on the second hook under N15 still gives four ticks.
- Of all 1,680 ordered sets of four cards, 109 give four ticks, and no set lets the drinking tank fall below 80.

**The storm season can fall short.** When plates stay empty, a silver packet goes on each, Florence says plainly what the garden gave, and the child tries another set.

## Step by step

1. **Two instruction pages** (`pages()`, `seen: 'marsfarm.storm.told'`).
   - Page `told-1`. Emeka points through the window at the dust wall. Emeka's bubble: W187. Florence: W188. `point()` rings the dust wall and then the two tanks drawn on the card N14.
   - Page `told-2`, the page that asks the child to try. `point()` rings the plate above Pilar's head, then a card, then the top hook. Florence: W189. The page is complete when one person has been asked or one card has been hung. "Show me" clicks Pilar's plate.
2. **Asking** (free, name `ask`). A click on a person's plate opens that person's bubble, which stays until another is opened: Pilar W190, Yusuf W191, Leila W192 and Emeka W193. Each says what that person needs through the storm, in their own way, and none names a card. After a person has been asked, a small picture stays above their head in place of the plate's speech mark: plates for Pilar, a leaf for Yusuf, the food tester for Leila, both tanks for Emeka. The small pictures are not yellow. The turning outline stands on the first person not yet asked, and when all four have been asked it stands on nothing.
3. **Hanging the cards** (a decision, name `hang`). The child drags a card to a hook, or clicks a card and then a hook. A card dropped on a full hook changes places with the card that was there. A card can be dragged back to the table. Florence: W194, which stays while the child works. No card and no hook has the outline.
4. **Starting the storm.** The button W195 stands in the action place from the moment one card is hung. It has the turning outline only when all four hooks are full.
5. **The storm season** (name `storm`). The dust wall arrives in three seconds and the window turns a dim red-brown, with streams of dust running past the glass. The Garden Dome glows through it, magenta and green. Dibber is seen as a small bright shape at work. The sol counter (W9) is drawn in plain white words at the top of the window and counts to 40. Every ten sols a trolley of crates rolls in from the tunnel and Pilar stacks them on the pantry shelf, where they stay. Whatever the cards make Dibber do is seen through the window on the nearest rack: giant tomatoes pressed against the glass, a plant up to the roof, a bare rack, or three full ones. If the float valve closes, there is a soft clunk and Emeka looks at the drinking tank. "Pause" stands at the left end of the band. Florence's band holds W196 for the whole season. The discovery glass is hidden.
6. **The storm passes, and the evidence** (name `after`). In four seconds the dust thins and the sky is washed clear. Pilar fills the plates one after another. Plain white words give the count (N21). Emeka holds up a board with the two tanks drawn on it, each with its level and its line, from 800 to 920 across and from 150 to 300 down. The plants are seen through the window. Then, and not before, four marks are drawn: beside the plates, beside the food tester on the counter, beside Emeka's board and beside the window. Florence says one whole sentence for the case: W197a for four ticks, W197b otherwise, which must say which evidence fell short and that another set of cards can be tried.
7. **Trying again and going on.** In the action place: the button to try a different set of cards (W198), which sends this set down to the foot of the stand as a small paper frame, returns the people and the table as they were, and plays the next storm at twice the speed (W10). At the right end of the band: the story button, from the first result, never held back.
8. **The end** (held with `hold()`, name `end`). Leila takes the Frame from its stand and hangs it on the canteen wall beside her photograph of the giant tomato. Everybody sits down to full plates, or to what there is, with a silver packet on any empty plate. Dibber is seen through the window, still at work. Outside, the sun is going down small and pale inside a halo of blue. Pilar's bubble: W199. Florence: W200, which must invite the child to the Studio dome and say that it is theirs to play in.

## Where the words wait, and which press is the next one

Two pages and one held place wait for the child. The storm runs only after the child's own press and can be paused. One bubble is open at a time, above its speaker's head, and no bubble lies over a card, a hook, a person's plate or the action place. This level makes no discoveries, so no slip rises.

The next press: "Next" on pages and the held place; Pilar's plate on page `told-2`; the first person not yet asked; nothing while cards are being hung; the start button only when four hooks are full; the story button after the result.

## Discoveries

None. The specification's ledger gives all one hundred to the five mini-games.

## What each choice changes

The cards and their order truly decide what Dibber does through the storm. On the dome map the lowest panes are coated in dust, the pantry shelf holds this season's crates, the plates are as Pilar filled them, and the Frame hangs on the canteen wall with the child's four cards in their order. The mission is complete, and the creative activity and the closing open.

## The record

Field `storm`: `{ asked: [...], tries: [{ hooks: [c1, c2, c3, c4], end: { plates, good, tanks: { green, drink }, health, floatAt }, marks: [...] }], first: { hooks, marks }, last: { hooks, marks } }`. `first` is written at the first result and never replaced. Ready-made value: all four asked; N15, N6, N14 and N16 from the top; 12 plates; four ticks.

## Sounds

The canteen's kettle and low voices; a far, low rumble as the wall comes; then the steady hiss of dust on glass for the whole season, with the inside sounds made warmer and nearer; cards sliding and a hook's click; the trolley every ten sols; the float valve's clunk; then the hiss fading to nothing, one bird-like note from Dibber, plates ringing, and the tune. No music during the storm; Summer Sunday returns quietly at step 8.

## The counts expected

Presses that only move on: 2. "Next" presses: 3. Decisions: at least 5 (which four cards and their order, and whom to ask). Longest wait: 10 seconds between crates in the storm, during which the child can pause. First action: "Next" within 5 seconds.

## The sample path for `play.mjs`

Turn two pages, clicking Pilar's plate on the second. Ask Yusuf, Leila and Emeka. Hang N9, N10, N11 and N13 from the top and start (no plates); after the result, try a different set; hang N6, N14, N16 and N15 from the top and start (8 plates); after the result, try again; hang N15, N6, N14 and N16 and start (four ticks); "Next"; finish. `--again` skips the instructions, asks nobody, hangs N9 alone and starts, then goes on. `--tank` hangs N13 in place of N14. `--showme` uses "Show me" and presses "Pause" during the storm. The script checks at every result that the count over the plates equals the plates that are filled.

## Names for `?at=`

`told-1`, `told-2`, `ask-rosa`, `ask-kofi`, `ask-mina`, `ask-tam`, `hang`, `full`, `wall`, `storm-10`, `storm-25`, `storm-40`, `after`, `marks`, `again`, `end`.

## Finished when

- The dust wall through the window, with four people in front of it, is a picture to be proud of.
- A card follows a drag exactly, hangs on the nearest hook, changes places with a card already there, and can go back to the table; click-then-click works as well.
- The dome glowing through the storm can be read: the child can tell from the window what Dibber is growing.
- The four small pictures above the people's heads match the four cards of need, and none is yellow.
- No mark is drawn before the plates are filled.
- The drinking tank never falls below 80 on any path.
- Earlier tries can be put back with one click.
- `play.mjs` runs all four paths to the end.

## The three things most likely to go wrong

1. The level is only a quiz with eight answers. What prevents that is the storm itself: thirty seconds in which the child's cards visibly run a garden. It must be the most beautiful half minute of the game.
2. The window is too dim during the storm for the racks to be read. Keep the dome's inside bright and its colours strong, and darken only what lies between.
3. The order of the hooks is not understood, although it now truly matters: goodness above plates means fewer, finer plates, and water above everything means thirsty plants. The words above and below the column, and the size of the hooks, which grow smaller from top to bottom by a tenth each, must make "this one counts most" plain without a sentence.
