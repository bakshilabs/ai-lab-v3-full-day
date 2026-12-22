# Level 6: the final challenge, "The Storm Season"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 4 minutes. Port 9167. "The Storm Season" is the director's working name for the level and is listed for the writer (N40).

The specification's record of the final challenge is one sentence: design a reward that represents what people actually need rather than one impressive number. It does not say whether the final challenge is a level of its own. In this plan it is, because the directors' brief lists it apart from the five mini-games, and because the hour needs one last act in which the child does the whole thing alone and the place is changed for good. The mission counts as complete when this level ends.

## What this level is for

Everything the child has learned is used once, without help, for the people it was always about. A dust storm will shut the settlement in for forty sols. Dibber will run the dome by itself. The child asks four people what they need, then chooses which four of eight cards Dibber's score will count and in which order. Four of the cards are what people need. Four are impressive numbers that the child has already seen go wrong. The storm season then plays, and the canteen shows the truth on twelve plates.

## Place, camera, time and light

- **The canteen on sol 61.** Through the long window a wall of rust-brown dust, as tall as the sky, stands on the horizon and comes nearer. This is the grandest picture of the game. Inside, the light is warm.
- **The camera** is at a child's eye height at the end of the long table, looking north-east at the window. It does not move.
- **In the 1280 by 530 picture:**
  - **The Measure Frame**, in a new tall form, stands on a stand at the left, from 60 to 230 pixels across and from 60 to 460 down. It has four hooks in a column, at 100, 190, 280 and 370 down, each a slot 150 by 75. Plain words above the top hook and below the bottom hook say which counts most and which counts least (N34). No beads are used in this level: the top hook counts four times, the next three times, the next twice and the lowest once.
  - **Earlier tries** are kept as up to three small paper frames at the foot of the stand, from 60 to 230 across and from 470 to 525 down, each showing its four cards as small pictures and its four marks. A click puts that set back on the hooks.
  - **The window** runs from 250 to 940 across and from 40 to 300 down. Through it are the Garden Dome, glowing green, and the dust wall.
  - **Four people** stand behind the table in front of the window, from 110 to 375 down: Rosa from 300 to 420 across, Kofi from 470 to 590, Mina from 640 to 740 and Tam from 800 to 920. The adults are at least 250 pixels tall and Mina at least 200. Above each head, from 70 to 105 down, is a small round yellow plate with a picture of a speech mark, which is the thing to click to ask that person.
  - **Eight cards** lie on the table in two rows of four, from 280 to 900 across and from 385 to 520 down. Each is 140 by 60, with a picture and a name, and has a yellow edge because it can be dragged. Their places on the table are shuffled once for each child and then kept.
  - **The pantry shelf** is at the right, from 960 to 1250 across and from 60 to 300 down: packets on its top row, and empty rows for crates.
  - **Twelve plates** stand in two rows of six on the serving counter, from 960 to 1250 across and from 320 to 420 down.
  - **The action place** is from 960 to 1100 across and from 440 to 512 down. A slate with Dibber's score (N17) stands from 1115 to 1250 across and from 440 to 512 down.

## The eight cards

Four cards are what people need: N15, plates filled for everyone, with a picture of plates; N6, good to eat, with the food tester; N14, water left for everyone, with both tanks; and N16, plants healthy at the end, with a leaf. Four cards are impressive numbers: N9, the biggest tomato, with the calliper; N10, the tallest plant, with the tape; N11, the fastest harvest, with a calendar; and N13, water left in the greenhouse tank, with one tank.

## The storm and its numbers

Everything is decided by `dome/grow-model.js` and `dome/dibber-brain.js`. Dibber's score is the sum over the hung cards of the hook's weight times the card's measure on a scale of 0 to 10: plates out of twelve; mean goodness; the litres left in both tanks together as a share of what they started with; the lowest health of the three racks; the biggest tomato's width out of 27; the tallest plant's height out of 240; the sols saved out of 22; and the litres left in the greenhouse tank alone. In the storm nothing refills either tank. The greenhouse tank starts at 90 litres and the drinking tank at 120, the people need 80 of them, the link valve is open, and the float valve closes the link when the drinking tank reaches 80. Dibber cares for the three racks by the same step-by-step learning as before. Forty sols pass in 30 seconds, or 15 on a repeat.

**Results that must come out** (proved by `dome/model-check.mjs`; the builder tunes the tanks and the factor for plates by the smallest amount that makes all of them come out, and writes the changes in `QUESTIONS.md`):
- The four cards of need, with N14 on the first or second hook, in any order of the other three: 12 plates of 12, goodness 7 or more, the drinking tank at 80 or more and the greenhouse tank not empty at sol 40, and health 6 or more on every rack. Four ticks.
- The four cards of need with N14 on the lowest hook: the water runs short before sol 40, the float valve closes between sol 28 and sol 36, the last crop is thirsty, and the plates are 8 to 10. The mark for water is a dash.
- N13 hung without N14, on any hook: Dibber draws on the drinking tank, the float valve closes before sol 25, and the mark for water is a cross.
- N9 on the first or second hook: rack 1 grows tomatoes 21 centimetres across or more, and the plates are 9 or fewer.
- N10 on the first or second hook: one rack ends taller than 200 centimetres with nothing to pick, and the plates are 8 or fewer.
- N11 on the first or second hook: at least one rack is picked early, and the mark for goodness is a dash or a cross.
- One card alone gives that card's extreme, as it was seen in the earlier levels.
- No set of cards lets the drinking tank fall below 80.

## Step by step

1. **Two instruction pages** (`pages()`, `seen: 'marsfarm.storm.told'`).
   - Page `told-1`. Tam points through the window at the dust wall. Tam's bubble: W187. Florence: W188. `point()` rings the dust wall and then the two tanks drawn on the card N14.
   - Page `told-2`, the page that asks the child to try. `point()` rings the plate above Rosa's head, then a card, then the top hook. Florence: W189. The page is complete when one person has been asked or one card has been hung. "Show me" clicks Rosa's plate.
2. **Asking** (free, name `ask`). A click on a person's plate opens that person's bubble, which stays until another is opened: Rosa W190, Kofi W191, Mina W192 and Tam W193. Each says what that person needs through the storm, in their own way, and none names a card. After a person has been asked, a small picture stays above their head in place of the plate's speech mark: plates for Rosa, a leaf for Kofi, the food tester for Mina, both tanks for Tam. The small pictures are not yellow. The turning outline stands on the first person not yet asked, and when all four have been asked it stands on nothing.
3. **Hanging the cards** (a decision, name `hang`). The child drags a card to a hook, or clicks a card and then a hook. A card dropped on a full hook changes places with the card that was there. A card can be dragged back to the table. Florence: W194, which stays while the child works. No card and no hook has the outline.
4. **Starting the storm.** The button W195 stands in the action place from the moment one card is hung. It has the turning outline only when all four hooks are full.
5. **The storm season** (name `storm`). The dust wall arrives in three seconds and the window turns a dim red-brown, with streams of dust running past the glass. The Garden Dome glows through it, magenta and green. Dibber is seen as a small bright shape at work. The sol counter (W9) is drawn in plain white words at the top of the window and counts to 40. Every ten sols a trolley of crates rolls in from the tunnel and Rosa stacks them on the pantry shelf, where they stay. Whatever the cards make Dibber do is seen through the window on the nearest rack: giant tomatoes pressed against the glass, a plant up to the roof, a bare rack, or three full ones. If the float valve closes, there is a soft clunk and Tam looks at the drinking tank. "Pause" stands at the left end of the band. Florence's band holds W196 for the whole season. The discovery glass is hidden.
6. **The storm passes, and the evidence** (name `after`). In four seconds the dust thins and the sky is washed clear. Rosa fills the plates one after another. Plain white words give the count (N21). Tam holds up a board with the two tanks drawn on it, each with its level and its line, from 800 to 920 across and from 150 to 300 down. The plants are seen through the window. Then, and not before, four marks are drawn: beside the plates, beside the food tester on the counter, beside Tam's board and beside the window. Florence says one whole sentence for the case: W197a for four ticks, W197b otherwise, which must say which evidence fell short and that another set of cards can be tried.
7. **Trying again and going on.** In the action place: the button to try a different set of cards (W198), which sends this set down to the foot of the stand as a small paper frame, returns the people and the table as they were, and plays the next storm at twice the speed (W10). At the right end of the band: the story button, from the first result, never held back.
8. **The end** (held with `hold()`, name `end`). Mina takes the Frame from its stand and hangs it on the canteen wall beside her photograph of the giant tomato. Everybody sits down to full plates, or to what there is, with a silver packet on any empty plate. Dibber is seen through the window, still at work. Outside, the sun is going down small and pale inside a halo of blue. Rosa's bubble: W199. Florence: W200, which must invite the child to the Studio dome and say that it is theirs to play in.

## Where the words wait, and which press is the next one

Two pages and one held place wait for the child. The storm runs only after the child's own press and can be paused. One bubble is open at a time, above its speaker's head, and no bubble lies over a card, a hook, a person's plate or the action place. This level makes no discoveries, so no slip rises.

The next press: "Next" on pages and the held place; Rosa's plate on page `told-2`; the first person not yet asked; nothing while cards are being hung; the start button only when four hooks are full; the story button after the result.

## Discoveries

None. The specification's ledger gives all one hundred to the five mini-games.

## What each choice changes

The cards and their order truly decide what Dibber does through the storm. On the dome map the lowest panes are coated in dust, the pantry shelf holds this season's crates, the plates are as Rosa filled them, and the Frame hangs on the canteen wall with the child's four cards in their order. The mission is complete, and the creative activity and the closing open.

## The record

Field `storm`: `{ asked: [...], tries: [{ hooks: [c1, c2, c3, c4], end: { plates, good, tanks: { green, drink }, health, floatAt }, marks: [...] }], first: { hooks, marks }, last: { hooks, marks } }`. `first` is written at the first result and never replaced. Ready-made value: all four asked; N14, N15, N6 and N16 from the top; 12 plates; four ticks.

## Sounds

The canteen's kettle and low voices; a far, low rumble as the wall comes; then the steady hiss of dust on glass for the whole season, with the inside sounds made warmer and nearer; cards sliding and a hook's click; the trolley every ten sols; the float valve's clunk; then the hiss fading to nothing, one bird-like note from Dibber, plates ringing, and the tune. No music during the storm; Summer Sunday returns quietly at step 8.

## The counts expected

Presses that only move on: 2. "Next" presses: 3. Decisions: at least 5 (which four cards and their order, and whom to ask). Longest wait: 10 seconds between crates in the storm, during which the child can pause. First action: "Next" within 5 seconds.

## The sample path for `play.mjs`

Turn two pages, clicking Rosa's plate on the second. Ask Kofi, Mina and Tam. Hang N15, N9, N6 and N16 from the top and start; after the result, try a different set; hang N15, N6, N16 and N14 from the top and start; after the result, try again; hang N14, N15, N6 and N16 and start; "Next"; finish. `--again` skips the instructions, asks nobody, hangs N9 alone and starts, then goes on. `--tank` hangs N13 in place of N14. `--showme` uses "Show me" and presses "Pause" during the storm. The script checks at every result that the count over the plates equals the plates that are filled.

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
3. The order of the hooks is not understood. The words above and below the column, and the size of the hooks, which grow smaller from top to bottom by a tenth each, must make "this one counts most" plain without a sentence.
