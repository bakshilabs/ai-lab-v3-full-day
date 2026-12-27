# Level 2: Balance Green Space and Density

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words are W47 to W78 and W260 to W262 in `../../WORDS-NEEDED.md`. About 10 minutes. Port 9402.

## What this level is for

Part 2: "Fit enough homes into the district without making it unpleasant or unsustainable." Twelve more families want to live in Willowbank and the only land left is the Top Yard, nine plots. The child stretches pole-and-cloth frames up and down to try how many floors each block should have and how much is left green, and watches a Saturday happen among the frames. The kind of play is resizing and rearranging. The AI moment is Part 2's: the child improves the goal they give Florence, rather than accepting "as many homes as will fit" as the whole problem.

The record's rules are all here. More homes give room for more families and can take away green space, comfort and wildlife. Too much open space makes the yard "unaffordable", because the yard's price is shared between its homes: the fewer homes, the more each one takes from a family's purse. And different groups value different things, so no arrangement is perfect for all.

The poles are a real thing: before a building is built, planners sometimes put up poles and netting at its full height so that the neighbours can see how tall it will be and where its shadow will fall.

## Place, camera, time and light

The Top Yard on a bright spring Saturday. The camera stands on the crew's scaffold tower at the edge of the river meadow, four metres up, and looks east across the yard. North is to the left of the picture, so shadows fall to the left where they can be seen. The camera does not move while the child plays; in the Saturday film it stays where it is and only the sun moves.

## The arrangement of the screen at 1280 by 720

- **The yard** fills the picture from 260 to 960 across and from 150 to 500 down as three rows by three columns in a three-quarter view. Row 1 (north) is at the left and row 3 (beside the bank) at the right; column a is nearest and column c furthest. A near plot is about 200 pixels wide and a far plot about 150. The river meadow runs along the bottom edge of the yard, and the bank, with First Street's painted plan beyond it, along the right.
- **A frame** is four corner poles with a band of cloth for each floor, each floor a different warm colour so that floors can be counted, and a plank platform at each floor. A frame of no floors lies flat and its plot is grass. Joined grass plots share one low hedge and grow a tree for every two plots.
- **The ring at the top** of each frame, or on the grass of a flat plot, is yellow, 56 pixels across. Dragging it up adds a floor for every 40 pixels, up to four, each with a rising note; dragging it down takes floors away, and at the ground the frame folds flat. A click on the ring instead stands a measuring pole beside the plot with five yellow marks, none to four, and a click on a mark sets the height.
- **The ring at the foot** of each frame, at its near corner, is yellow and smaller, 40 pixels. Dragging it to another plot swaps the two plots.
- **The shadow** of a frame is drawn all the time as it lies at midday: a frame of three floors darkens the plot to its north, and a frame of four floors the two plots to its north. A shadow on the far left falls on the lane outside the yard and touches nothing.
- **Wilf and the bird post** stand at the bottom left, from 20 to 200 across and 300 to 565 down; Wilf is about 200 pixels tall and faces the camera with his binoculars. The post has a paper sign with a yellow tab.
- **The gate** is at the bottom right, from 990 to 1265 across and 330 to 565 down, with the families and their suitcases in front of it, the nearest about 150 pixels tall and facing the camera. The list is a paper board on the gate with a yellow tab. Beside it on the gatepost hangs the price board, a paper board 110 pixels wide with a small picture of one home and its price in coins, two, three or four, drawn at least 22 pixels across; it changes at once whenever the number of homes changes. Each family at the gate holds an open purse with three coins that can be seen. Above the gate, from 1000 to 1265 across and 110 to 320 down, is the fence where the result list is pinned.
- **Florence's goal slip** is a strip of paper in the sky at the top of the picture, from 420 to 960 across and 20 to 110 down, headed with the working words "Florence's goal". It has room for six cards.
- **The rack of wish cards** stands on the meadow at the bottom of the picture, from 330 to 950 across and 505 to 565 down.
- "Let Saturday happen" is the story button. "Ask Florence" stands to its left whenever the slip has changed since she was last asked.

## The rules: `yard/poles-model.js`

Each floor of a frame is a home for one family. Greta's limit is four floors: the ground will not carry more. The price of one home is two coins when the yard has twelve homes or more, three coins when it has ten or eleven, and four coins when it has fewer; the price board shows it, and nobody works it out.

| Group | What is counted | Glad | All right | Not happy |
|---|---|---|---|---|
| The families on the list | Floors in the whole yard, which sets the price of one home | 12 or more: a home for every family, at two coins, with one coin left in each purse | 10 or 11: a home takes all three coins, and one or two families still wait | Fewer: a home would take four coins, which no purse holds, so no family can move in |
| The six families who asked for a front door on the ground | Plots with a frame | 6 or more | 4 or 5 | Fewer |
| The children | The largest group of joined grass plots that are not in shadow | 4 or more | 3 | Fewer |
| Wilf and the birds | Grass plots joined, plot to plot, to the river meadow on the west | 3 or more | 2 | Fewer |
| Marta, for sun on every home | Frames that stand in another frame's shadow | None | 1 | 2 or more |

**Results that must come out.** The director ran every one of the 1,953,125 arrangements. In 37,374 of them no group is not happy. In none are all five glad, because six front doors leave at most three plots of grass and a game needs four. Four groups can be glad in two ways, and both must be reachable by hand: frames of two floors on six plots with three joined grass plots (front doors glad, the children all right), and five frames holding twelve families with four joined sunny grass plots (the children glad, front doors all right), for example row 1 as three, three and two floors and column c below it as two and two. Nine frames of four floors hold 36 families at two coins a home, with no grass, six frames in shadow and no birds. Six frames of one floor leave three plots of grass and a price of four coins, so nobody moves in. Three frames of four floors along row 1 hold all twelve families and leave six sunny grass plots, but only three front doors. `model-check.mjs` proves these again.

## What Florence does

Florence draws a plan for whatever is on her slip, and for nothing else. `forGoal(cards, frames)` chooses, in this order: the arrangement that makes the most of the wishes on the slip glad; then leaves none of them not happy; then, if the notice card is on the slip, has the most floors; then changes the fewest of the child's frames. `model-check.mjs` lists her plan for each of the 64 possible slips. The plan appears as dashed outlines at the heights she proposes, and "Use Florence's plan" stands in the tray. With all five wish cards on the slip there is no plan that makes everyone glad, and Florence says so, says which two wishes pull against each other in nine plots, shows one plan and offers "Show me another", which turns through three: one with six front doors, one with the big green and one with tall blocks along the north.

## Step by step

1. **Three pages** (W47 to W49). The first says what the poles and cloth are for. The second is a page to try with "Show me": the yard is flat, and the child drags one ring up and then down. The third shows the notice on the fence, which asks for as many homes as will fit, and says that Florence's slip holds the goal she is working to. The notice card is already on the slip.
2. **Florence's plan for the notice.** "Ask Florence" has the turning outline. Her plan is nine frames of four floors. Florence says that this is as many homes as will fit, which is what the notice asks (W50). The child may use it or build their own.
3. **"Let Saturday happen."** A film of twelve seconds, with "Pause". The sun crosses from right to left and the shadows swing and settle at midday. The families look at the price board and into their purses. Where the price is two or three coins they walk in from the gate, put their coins in Greta's tin at the gate as they pass, and stand on the floors, one family to a floor, and wave; families without a floor stay at the gate with their suitcases. Where the price is four coins every family stays at the gate, purse open, and the frames stand empty. Nobody is sad or cross; they wait. The twins and Tovi go to the largest sunny green and play if it is big enough, or stand with the ball if it is not. Birds fly up from the meadow along the joined grass, or stay on the meadow. Marta hangs washing at a frame; in shadow it hangs limp and she pulls on a cardigan.
4. **The result list** is pinned on the fence: five rows, each a small picture of what that group did, one whole sentence (W56 to W60, three forms each) and then a tick, a dash or a cross. After the notice plan Florence says that the plan did what the notice asked and that the notice asks only about homes (W51).
5. **The wishes.** Each group in the scene now has a yellow tab: the families at the gate, a couple among them with a pram and a walking frame, the twins and Tovi on the meadow, Wilf, and Marta with her washing basket. A click brings one sentence in a bubble (W61 to W65) and adds that group's wish card to the rack.
6. **The child changes the goal, the frames, or both.** A wish card is dragged onto the slip, or clicked and then the slip clicked; a card on the slip can be dragged off again. "Ask Florence" draws her plan for the new slip. The child can also stretch and swap frames by hand at any time, with or without Florence. The first time the price board changes from two coins, Florence says once why (W260): the yard's price is shared between its homes, so with fewer homes each one takes more coins. The two paper signs can be opened at any time: the list on the gate shows the twelve families as small figures, filled for each one that has a floor, the price of one home in coins beside a purse of three, and how many of the six front doors there are; the bird post's sign shows a small plan of the yard with the grass plots, the ones joined to the river and the largest sunny green marked.
7. **Saturday again,** as often as the child likes. Each Saturday stays as a small photograph on the fence, up to four, and a click shows it again. A repeated Saturday plays at twice the speed. From the second Saturday Florence asks what changed (W66).
8. **"Keep this yard"** stands in the tray after any Saturday. If a group is not happy Florence says which, and that the yard can be changed later from the map (W67).
9. **The hand-over.** From the deck, a film of fifteen seconds: the crew builds the whole neighbourhood, First Street from the painted plan and the Top Yard from the frames, floor by floor, with the cloth coming off as the walls go up. Families carry boxes in. Florence says W68. Greta says W69, held until "Next": people live here now, and the first year will show what the neighbourhood still needs.

## The discoveries

- `poles.both` (5): the first moment at which both the list on the gate (the record's housing indicator, with the homes and their price) and the bird post's sign (its green-space indicator) have been opened in this visit. W70.
- `poles.mix` (5): the first Saturday whose number of frames or whose number of floors differs from an earlier Saturday's in this visit. W71.
- `poles.weak` (15): the first Saturday in which a group that had the lowest state on the Saturday before is better, and no group is not happy. W72.

## Where the words wait, and which press is the next one

The pages and W69 wait for "Next". The next press is: the ring of plot a2 on the page to try; "Ask Florence" while the slip has changed; "Let Saturday happen" whenever a frame has changed since the last Saturday; the gate families' tab after the first result; then nothing, because the next change is the child's own; "Keep this yard" when no group is not happy.

## What each choice changes

The built Top Yard in every later picture: its blocks at the child's heights in brick with stepped roofs, its green with the hedge, its trees and the children's game, and the birds if the grass reaches the river. The list of roofs that level 3's sun roofs go on. The photograph at the closing.

## How the child tries again

Frames can be stretched, swapped and tested without limit. "Lay every frame flat" is a small still button at the left of the tray and asks once. Coming back from the map opens the yard as poles again, at the heights the child kept, with a held sentence that the child is trying a change (W73); keeping it rebuilds the yard on the map.

## The record

Field `poles`: `{ saturdays, slips: [...], asked, used, floors: [9 figures, row 1 first], first: { list, doors, play, birds, sun }, kept: { ... } }`. Ready-made value: floors `[3, 3, 2, 0, 0, 2, 0, 0, 2]`, `saturdays: 3`, `asked: 2`, slips `[['notice'], ['notice', 'play', 'birds'], ['list', 'doors', 'play', 'birds', 'sun']]`.

## Sounds

Cloth flapping; coins dropping into the tin at the gate; a rising note for each floor and a falling one for each taken away; a soft thump as a frame folds flat; suitcase wheels; a football; birdsong that grows with the joined grass; washing pegs.

## The counts expected

Presses that only move on: at most 4. Decisions: at least 8. Longest wait: 12 seconds. First action within 30 seconds.

## The sample paths for `play.mjs`

Careful: use the notice plan; Saturday; open both signs; hear all five wishes; add the children's and Wilf's cards; ask; use; Saturday; add the rest; ask; "Show me another" twice; use the big green; lower one frame by hand; Saturday; keep. `--few`: six frames of one floor, Saturday, to show the price of four coins and the families waiting. `--careless`: stretch every frame to four and to none several times, swap frames during the film, drop cards outside the slip, keep after the notice plan. `--own`: build six frames of two floors by hand without asking Florence, and keep.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `notice-plan`, `price-two`, `price-three`, `price-four`, `saturday-noon`, `result-notice`, `wishes`, `slip-three`, `ghost`, `sign-list`, `sign-birds`, `another`, `big-green`, `six-doors`, `keep-unhappy`, `building`, `moved-in`.

## Finished when

- `model-check.mjs` gives the counts above and Florence's plan for all 64 slips.
- The floors of any frame can be counted at both sizes, on the far column as well as the near.
- The price board's coins and a purse's three coins can be counted at both sizes, and in the film it is plain from the picture alone why the families walk in or wait.
- A shadow on grass, a shadow on a frame and sunny grass differ at a glance, with the colours taken away as well.
- A tall frame in column a hides no ring of a frame behind it: the rings of the far columns are drawn above the near frames' tops, or the near frame's cloth fades while the pointer is behind it.
- The slip, the rack, the result list and both signs cover no ring at either size.
- The five things the groups do in the film can each be told apart in a still picture of the midday moment.

## The three things most likely to go wrong

1. Near frames hide far ones. Prove the worst case, nine frames of four floors, in one test picture before building anything else.
2. The frames look like finished buildings. They are thin poles, coloured cloth and planks; sky shows through every floor.
3. Stretching by 40 pixels a floor overshoots. The frame snaps to whole floors, and the floor number shows as a figure on the top band while the ring is held.
