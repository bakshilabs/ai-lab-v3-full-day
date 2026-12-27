# Level 1: Place Housing and Services

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W15 to W46 and W253 to W257 are in `../../WORDS-NEEDED.md`. About 10 minutes. Port 9401.

## What this level is for

Part 2: "Turn an empty district into a functioning neighbourhood." The child drags homes and services onto a table model of First Street, pays for each from Greta's tin, sees at once how far each neighbour would have to walk and what the plan has taken from the tin, asks Florence for a plan for one neighbour or for everyone, and compares her plan with their own. The kind of play is dragging and placing. The AI moment is Part 2's: Florence can propose a plan, and the child still decides what a good neighbourhood means.

## Place, camera, time and light

Inside the Planning Hut on the late winter morning. Timber walls, a small stove at the left with a kettle, one hanging lamp over the table, the digital clock on the wall showing 09:40. Behind the neighbours a wide window shows the grey yard. The camera stands at the near side of the table at a child's eye height, looks across it and slightly down, and does not move in this level.

## The arrangement of the screen at 1280 by 720

- **The table top** is a trapezoid: its far edge runs from 300 to 880 across at 190 down, and its near edge from 130 to 1010 across at 520 down. On it is the model of First Street: five columns by four rows of plots drawn as pale squares with a thin gap between them for paths. Row 1 is at the far edge and row 4 at the near edge. A painted grey strip along the near rim is the Port Road, with one toy lorry. A painted blue strip along the left rim is the river. Plots A1, A2 and B1 are painted as long grass with a small "soft ground" stake. Plots C1, D1 and E1, along the far edge, are sloping ground: a low green wedge of the bank rises behind each, and each has one pale coin-sized dent at its back corner where the coin for its wall goes. The Old Bus is a fixed teal model on C2. A plot on the far row is about 110 pixels wide and one on the near row about 170.
- **The people** stand behind the far edge as six figures seen from the chest up, each about 105 pixels wide with a face about 70 pixels high, heads between 45 and 150 down: Greta at 250 across, then Wilf at 370, Marta with the twins' heads in front of her at 490, Amir at 610, Halima at 730 and Tovi at 850. Greta's head is below the clear corner. Each neighbour holds a small paper card against their chest with a yellow tab on its corner.
- **The right panel,** from 1040 to 1265 across, is the hut's wall. From 20 to 250 down hangs the cork board with room for two photographs, one above the other. From 265 to 560 down is a bare strip of wall where an opened need card, or the result list, is pinned.
- **The tray of pieces** is a wooden tray on the table's near rim, from 400 to 990 across and from 525 to 565 down. Each piece is a wooden block about 52 pixels wide on a yellow base plate, with its price tag tied to it.
- **The tin** stands on the table's near rim at the left, from 150 to 385 across and from 470 to 565 down, drawn as section 4 of the direction says. Its tray has two parts. The large part holds the coins for the pieces, in rows of five, each coin at least 22 pixels across. The small part at the front, marked with a tiny stone wall, holds the spare coins for sloping ground: one in round 1 and two in round 2. The label shows the figure for all the coins left.
- "Walk a morning" is the story button at the right end of Florence's band. "Ask Florence" stands to its left once the first walk has been seen.

## The pieces

Seven homes and three services. Four homes carry a small flag in their owner's colour and shape: Wilf's (a bird), the Novaks' (a ball), Halima's (a moon) and Tovi's (a wheel). Three homes are plain and stand for other families. The shop is the bakery, with Amir's flat above it. The school has a yard and a digital clock. The doctor's has a green cross. A piece can be dropped on any of the sixteen free plots, one piece to a plot. A piece dropped on soft ground, on the Old Bus or off the table slides back to where it was, and Greta has one kind sentence for each case (W20 to W22).

## The budget

This is the record's "small budget", and its "cost" that changes at once.

| Piece | Price |
|---|---|
| A home | One coin |
| The shop | Two coins |
| The doctor's | Two coins |
| The school | Three coins |
| Any piece on sloping ground (C1, D1 or E1) | One coin more, for the wall behind it |

- **Round 1** has six coins: five for Wilf's home, the doctor's and the shop, and one spare.
- **Round 2** is tighter and has awkward ground. Greta tips ten more coins into the tin: nine for the school and the six other homes, and one more spare. So in the whole plan at most two pieces can stand on sloping ground, and there are three sloping plots.
- When a piece is put on a plot, its coins hop from the large part of the tin and lie in a short row on the plot's front edge. On sloping ground one spare coin hops to the dent as well, and a low stone wall rises behind the piece. When the piece is lifted, the coins hop back.
- A sloping plot lifts under a held piece only while a spare coin is left. If the child drops a piece on a sloping plot with no spare coin, it slides back, the small part of the tin shows its empty dents for one second, and Greta says W253.
- The tin can therefore always pay for every piece on flat ground, and the child can never be left with a piece that cannot be placed.
- Florence's plans always fit the tin, and she says how many spare coins her plan uses.

## What the child sees at once

Whenever a flagged home and the things its owner needs are both on the table, a trail of white dots is drawn along the paths from that home, one large dot for each plot walked, in the owner's shape. The owner's figure behind the table changes how it stands (glad, all right, not happy) within half a second. Nothing is written. Moving any piece redraws the trails, and the tin's coins and its label change at the same moment.

## The rules: `yard/place-model.js`

Distance is the number of plots walked along the paths, east–west plus north–south.

| Neighbour | Glad | All right | Not happy |
|---|---|---|---|
| Wilf | The doctor's and the shop are both within 2 plots of his home | Both within 4 | Otherwise |
| The Novaks | The school is within 2 plots of their home | Within 4 | Otherwise, or whenever the school is in row 4, beside the Port Road |
| Amir | All 7 homes are within 2 plots of the shop | At least 4 homes are | Fewer |
| Halima | Her home is not in row 4, is at least 3 plots from the school and more than 2 plots from the shop | Her home is not in row 4 and is at least 2 plots from the school | Otherwise |
| Tovi | The school, the shop and the Old Bus are all within 3 plots of his home | All within 5 | Otherwise |

**Results that must come out.** The director ran these rules, with at most two pieces on sloping ground, over every arrangement of the three services and the four flagged homes, with the three plain homes placed as well as they can be for Amir (`../../model-runs/first-street.mjs`). 9,435,768 arrangements leave nobody not happy. None makes all five glad, because Amir is glad only when Halima lives near his bakery and Halima is glad only when she does not. Four can be glad in two ways: everyone but Halima (42,232 arrangements) and everyone but Amir (198,562). One of each, as column and row, each using both spare coins: shop D2, school C1, doctor's A3, Wilf B2, Novaks D1, Halima E2, Tovi C3; and shop C1, school E2, doctor's A3, Wilf B2, Novaks D1, Halima B3, Tovi D2. Each of the five neighbours can be made glad in some plan the tin can pay for. `model-check.mjs` proves these counts again.

## What Florence does

Florence never places a piece unasked. "Ask Florence" opens six small yellow buttons in the tray: the five neighbours' faces and one for everyone.

- **For one neighbour,** `forOne(plan, who)` finds the arrangement that makes that neighbour glad by moving the fewest pieces of the child's own plan, and among those the one that makes the fewest others worse. It appears on the table as pale ghost pieces with a dashed edge, each joined to the child's piece by a thin arrow. Florence says whom she was asked about and how many pieces she moved, and asks the child to look at the other faces (W30, in two forms: nobody else changed; somebody else is worse off). Among plans that are equal in those ways she takes the one that uses the fewest spare coins, and a ghost on sloping ground shows a ghost coin in the dent.
- **For everyone,** `forAll(plan)` finds the arrangement with nobody not happy that moves the fewest of the child's pieces, and among those the one with the most neighbours glad. Florence says that nobody is not happy in this plan, that Amir and Halima cannot both be glad on this street and why, and that who is glad is for the child to decide (W31).

The cork board then holds two photographs, the child's plan above and Florence's below, each with a row of five small figures standing as they would in that plan and, under them, the spare coins that plan leaves in the tin, drawn as coins. This is the record's "watch access, cost and satisfaction". A click on a photograph shows that plan solid on the table. The tray offers "Use Florence's plan" and "Keep my plan". A click on a single ghost takes that one move and leaves the rest. Whatever the child does, the pieces can still be dragged afterwards.

## Step by step

1. **Three pages** (W15 to W17). The first says that this table is First Street and each square is one plot. The second is a page to try with "Show me": Wilf's home, the doctor's and the shop are the only pieces in the tray, and the child drags Wilf's home onto a plot. The third names the trail of dots and says that Wilf stands differently when his walk is short.
2. **Round 1.** The child places the doctor's and the shop. Each takes its coins from the tin as it lands, and Florence says once what the tin is for (W254). Wilf and Amir are the only two who react; the others chat among themselves as toys. Florence says only what the dots show (W18). When all three are down, the rest of the pieces slide into the tray, Greta tips ten coins into the tin, and she says W19 and W255, each held until "Next": the ground by the river is soft, the Old Bus stays, and lorries use the Port Road; and the three plots under the bank slope, so a piece there needs a wall that takes one coin more, and the tin has two coins to spare for walls.
3. **The need cards.** A click on a neighbour's yellow tab pins their card on the right wall: the neighbour's face, one sentence of what they need (W23 to W27) and a small drawing of it. One card is open at a time.
4. **Round 2.** The child places the other eight pieces and may move any piece. The story button is not drawn until every piece is on a plot.
5. **"Walk a morning."** A film of ten seconds, with "Pause". Peg people leave every home. Wilf's peg walks to the doctor's and the shop. The twins' pegs walk to school. A peg from every home within reach walks to the bakery, and a loaf leaves Amir's counter for each. Tovi's peg rolls to the school, the shop and the Old Bus. Halima's shutter stays closed, or opens if the school bell, the bakery or a lorry is too near. Then the five neighbours behind the table settle into how they stand.
6. **The result list** is pinned on the right wall: five rows, each a small figure, one whole sentence about what happened to that neighbour (W32 to W36, three forms each) and then a tick, a dash or a cross. A sixth row is for the tin: the coins left, drawn as coins, and one whole sentence (W256, three forms: two spare coins left, one, none). It has no mark. Florence says one sentence that names nobody as wrong (W37).
7. **Change and walk again,** as often as the child likes. Earlier walks stay as small photographs along the bottom of the cork board, up to four, and a click shows one again. A repeated walk plays at twice the speed. From the second walk Florence asks what changed (W38).
8. **"Keep this plan"** stands in the tray after any walk. If somebody is not happy, Florence says who, plainly and kindly, and that the plan can be changed later from the map (W39). Nothing is blocked.
9. **The hand-over.** Through the window, in a film of ten seconds, the crew paints the child's plan on the real ground in white lines and stands a signboard on each plot. Florence says W40. Twelve families with suitcases walk up to the gate, and Greta says W41: more people want to come.

## The discoveries

- `place.needs` (5): at the moment the first piece of round 1 or round 2 is dropped on a plot, at least two different neighbours' cards have been opened in this visit. W42.
- `place.compare` (5): the first click on a photograph on the cork board that shows a plan other than the one on the table. W43.
- `place.improve` (15): the first walk, after an earlier walk in this visit, in which at least one neighbour's state is better and nobody's is worse. W44.

## Where the words wait, and which press is the next one

The pages, W19 and W41 wait for "Next". The next press is: Wilf's home in the tray on the page to try; then nothing while pieces remain, because which piece comes next is the child's own; "Walk a morning" when all are placed; nothing after a walk while somebody is not happy; "Keep this plan" when nobody is.

## What each choice changes

The painted plan on the ground, every later picture of First Street, the stone walls behind the sloping plots that were paid for, where each neighbour's door is in level 4, and the photograph at the closing.

## How the child tries again

Pieces can be moved and the morning walked without limit. "Clear the table" is a small still button at the left of the tray and asks once before it acts. Coming back from the map opens the table as the child left it.

## The record

Field `place`: `{ walks, asked: [...], used, plan: { shop, school, doctor, wilf, novak, halima, tovi, plain: [..3] }, spare, first: { W, N, A, H, T }, kept: { W, N, A, H, T } }`, where `spare` is the number of spare coins left, from none to two. Ready-made value: the second example above with plain homes at C3, D3 and C4, `spare: 0`, `walks: 3`, `asked: ['halima', 'all']`, `used: 'mixed'`; in it Amir is all right and the other four are glad.

## Sounds

The stove ticking; wooden blocks on a wooden table; the clink of a coin leaving the tin and the lower clink of one coming back; a soft patter for the pegs' feet; the bakery's bell for each loaf; a small school bell; the lorry's low rumble; pencils.

## The counts expected

Presses that only move on: at most 6. Decisions: at least 11. Longest wait: 10 seconds. First action within 30 seconds.

## The sample paths for `play.mjs`

Careful: open Wilf's and Halima's cards; place everything with Halima beside the school; walk; ask Florence for Halima; take one ghost; walk; ask for everyone; look at both photographs; use Florence's plan; walk; keep. `--careless`: place everything in row 4 first, drop three pieces on soft ground and off the table, drop a third piece on sloping ground when both spare coins are spent, walk, keep with two neighbours not happy. `--own`: reach the first example above by hand without asking Florence.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `round-1`, `greta`, `greta-coins`, `slope-paid`, `slope-refused`, `card-wilf`, `card-halima`, `all-placed`, `walk`, `result`, `ask`, `ghost-one`, `ghost-all`, `board`, `second-walk`, `keep-unhappy`, `painting`, `gate`.

## Finished when

- `model-check.mjs` gives the counts above and proves that `forOne` and `forAll` always return a plan that the tin can pay for, from any arrangement of the pieces.
- The figure on the tin's label always equals the coins drawn in the tin, and the coins on the table and in the tin together always number sixteen in round 2.
- The price of every piece can be read from its tag in the tray at both sizes, and a coin is never mistaken for a button: it is copper-brown, flat on the table and has no ring.
- A piece on sloping ground shows its wall and its extra coin, and the same wall stands in the painted plan outside.
- Every figure behind the table can be read as glad, all right or not happy with the colours taken away.
- A trail's dots can be counted at both sizes, and two trails that share a path lie side by side, not on top of each other.
- No opened card, result list or photograph covers a plot, a piece or a face.
- A piece held by the mouse stays exactly under the pointer, and every drag also works as two clicks.
- Florence's sentence about a ghost plan names the same moves the table shows.

## The four things most likely to go wrong

1. The table reads as a board game seen from above. Keep the camera low enough that the far row is clearly further away and the neighbours' faces are the largest things in the picture.
2. Ghost pieces and real pieces are confused. Ghosts are pale, dashed and half as tall, and never have a yellow base.
3. The far row's plots are too small to drop on. A drop anywhere within a plot's square counts, and the plot under a held piece lifts slightly.
4. The coins clutter the table. Coins on a plot lie in one short row on its front edge, overlapping by a third, and are never stacked where they hide a trail's dots.
