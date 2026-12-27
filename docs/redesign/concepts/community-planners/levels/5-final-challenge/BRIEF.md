# Level 5: the final challenge

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words are W169 to W196 in `../../WORDS-NEEDED.md`. About 7 minutes. Port 9405.

## What this level is for

Part 2: "Resolve linked resident needs without treating Florence's first proposal as the final answer." All five neighbours meet at the Old Bus about the Square. Each has a wish for it. There are five wishes and four places, two of the wishes want one of the two places beside a path, and two pairs of wishes cannot stand side by side. The child gives Florence the wishes one at a time and sees her proposal change each time, then decides whose wish has to wait. It uses once more, together, what the four mini-games taught: placing, a goal slip that grows, a test the child starts, and the faces of the people touched. It earns no discoveries, as in Part 2's ledger, and the record gives it no budget, so there are no coins here.

## Place, camera, time and light

The Square on an early summer Saturday at 10:00, with bunting on the Old Bus. The camera stands in the street south of the Square at a child's eye height and looks north; it does not move while the child can act.

## The arrangement of the screen at 1280 by 720

- **The Old Bus** stands across the back of the picture, from 330 to 950 across and 130 to 300 down, clean now, with flower boxes.
- **The four places** lie in a shallow arc in front of it, numbered 1 to 4 from west to east, centred at 250, 500, 750 and 1000 across and 400 down, each about 200 wide and 150 deep, drawn as pale paving with a low kerb. Places 1 and 4 are beside the paths where people pass.
- **The neighbours** stand between the bus and the places, each about 200 pixels tall with a face about 55 pixels high: Wilf at 200 across, Marta with the twins at 420, Amir at 640, Halima at 860 and Tovi at 1190, their heads between 190 and 250 down. Tovi alone stands level with the front kerb of place 4, a little nearer the camera, so that no piece in place 4 can cover him. Each holds a wish card with a yellow tab.
- **Florence's goal slip** is at the top, from 420 to 960 across and 20 to 110 down, where it was in level 2.
- **The cart of pieces** stands at the bottom, from 300 to 980 across and 505 to 565 down, with five small models on yellow base plates.
- **The result list** is pinned to a post at the right, from 960 to 1265 across and 95 to 285 down, so that it ends above Tovi's cap; Tovi stands below it and does not move.
- The story button is "Let Saturday happen". "Ask Florence" stands to its left whenever the slip has changed.

## The wishes and the rules: `yard/square-model.js`

| Neighbour | Wish | Piece |
|---|---|---|
| Wilf | A seat in the shade | A bench under a tree |
| The twins | Somewhere to play | A play corner with hopscotch and a see-saw |
| Amir | A place for his Saturday stall | A market stall |
| Halima | A quiet garden to sit in on her way home | A small garden with a hedge round it |
| Tovi | A place to park his hand-bike and his friends' bikes | Bike stands |

A neighbour is glad when their piece is in the Square and nothing spoils it, all right when their piece is not there yet or is not at its best, and not happy when something spoils it:

- The play corner next to the quiet garden spoils the garden: Halima is not happy.
- The play corner next to the bike stands spoils the game: Marta is not happy.
- The market stall in place 2 or 3, away from the paths, is not at its best: Amir is all right.
- The bike stands in place 2 or 3, away from the paths, are not at their best: Tovi is all right.

**Results that must come out.** The director ran every arrangement. With four pieces at most four neighbours are glad. Whoever's piece waits is all right and never not happy. Each of the five can be the one who waits in an arrangement where nobody is not happy. When the twins, Amir, Halima or Tovi waits, the other four can all be glad, for example, from place 1 to place 4: stall, bench, garden, bikes; play, bench, garden, bikes; stall, play, bench, bikes; play, bench, garden, stall. When Wilf's bench waits, only three can be glad, because the stall and the bikes both want an end and the play corner cannot stand beside the garden or the bikes. `model-check.mjs` proves these again.

## What Florence does

`forWishes(cards, square)` gives the arrangement in which the most of the wishes on the slip are glad and nobody is not happy, moving the fewest pieces already in the Square. Her proposal appears as pale ghosts in the places. With one card she proposes one piece and says that she has been given one wish and that three places are still empty. A lone piece goes to place 1, beside the path. Each new card can move a piece she placed before: when the play corner or the bench is in place 1 and the stall and the bikes have both arrived, it moves to the middle to give them the two ends. With the wishes given in the order twins, Tovi, Amir, her proposals are: play in place 1; play in 1 and bikes in 4; stall in 1, play in 2 and bikes in 4. With all five cards she says that there are five wishes and four places, that one wish has to wait, and that who waits is for the child to decide; "Show me another" turns through one proposal for each neighbour waiting.

## Step by step

1. **One page** (W169): everyone has a wish for the Square, and there are four places.
2. **The first wish.** The child clicks any neighbour. Their bubble says the wish in one sentence (W170 to W174) and their card flies to the slip. "Ask Florence" has the turning outline. Her proposal for that one wish appears, with W175. The child may use it and let Saturday happen, or go on.
3. **More wishes.** Each click on another neighbour adds a card. "Ask Florence" draws a new proposal, and when a piece she placed before has moved, Florence says in one sentence which new wish moved it (W176, one form for each of the two clashes and one for the two places beside the paths).
4. **By hand.** At any time the child can drag a piece from the cart to a place, from one place to another, or back to the cart. A piece dropped on a full place swaps with the piece there.
5. **"Let Saturday happen."** A film of twelve seconds, with "Pause": Amir sells buns from the stall, the twins play, Tovi and two friends park their bikes, Halima sits in the garden with her thermos, Wilf watches a bird from the bench. A neighbour whose piece is waiting stands at the edge and watches, hands in pockets. Where two pieces clash, the ball flies into the garden, or bikes swerve through the chalk squares.
6. **The result list:** five rows, each a small figure, one whole sentence (W177 to W181, three forms each) and then a tick, a dash or a cross.
7. **Again,** as often as the child likes. Each Saturday stays as a small photograph under the list, up to four; a click shows it again; a repeat plays at twice the speed.
8. **"Keep this Square."** Florence says, from the record, how her first proposal differed from the Square the child kept, and whose wish is waiting (W182, in whole sentences for each case, with a form for a Square that was kept with an empty place). This is where the core mission is recorded as finished, as the record's flow asks: level 5 is added to the finished steps, and `planners.rewards.v1` is written with `done: true`, a copy of the record for the postcard's photograph, and `stamp: true` if the discoveries of this attempt fill three quarters of the glass or more. Nothing is shown about the reward here; it is revealed in the closing.
9. **The hand-over.** Greta wheels a cart of paint, young trees and lamps to the foot of the deck, with the piece that had to wait on top of it. Florence says W183: the neighbourhood is the child's to go on with. The tray offers "Make it my own" and, as a small still button, "Go to the photograph".

## Where the words wait, and which press is the next one

The page waits for "Next". The next press is: the middle neighbour's tab until the first wish is given; "Ask Florence" whenever the slip has changed; "Let Saturday happen" whenever the Square has changed since the last Saturday; "Keep this Square" when nobody is not happy; "Make it my own" at the hand-over.

## What each choice changes

The Square on the map and in the photograph, and the first thing in the cart of level 6.

## The record

Field `square`: `{ saturdays, order: [the wishes in the order given], first: { piece, place }, places: [4 pieces or null], waits, moods }`. Ready-made value: order `['twins', 'tovi', 'amir', 'wilf', 'halima']`, first `{ piece: 'play', place: 1 }`, places `['play', 'bench', 'garden', 'stall']`, `waits: 'tovi'`, `saturdays: 3`.

## Sounds

A Saturday murmur; the stall's bell; a ball on paving; bicycle bells; a blackbird over the bench; the bunting in the wind.

## The counts expected

Presses that only move on: at most 3. Decisions: at least 6. Longest wait: 12 seconds.

## The sample paths for `play.mjs`

Careful: give the twins' wish; ask; use; Saturday; add Tovi's; ask; add Amir's; ask (the play corner moves to place 2); add the other two; ask; "Show me another" until Tovi waits; use; move the stall by hand to a middle place and back; Saturday; keep; "Make it my own". `--careless`: place the play corner next to the garden by hand, let Saturday happen, keep with Halima not happy and one place empty, choose "Go to the photograph". `--own`: fill the Square by hand without asking Florence.

## Names for `?at=`

`told`, `first-wish`, `first-proposal`, `second-proposal`, `five-cards`, `another`, `clash-garden`, `clash-bikes`, `saturday`, `result`, `keep`, `keep-empty`, `cart`.

## Finished when

- `model-check.mjs` proves the four results above and lists Florence's proposal for every slip.
- When a new wish moves a piece Florence had placed, the moment is impossible to miss: the ghost slides from its old place to its new one in one second, and the old place flashes once.
- All five neighbours' faces can be read at both sizes, and a waiting neighbour looks patient, not sad.
- The slip, the cart, the list and the photographs cover no place, piece or tab at either size.
- The Square with four pieces on a Saturday is the most inviting picture in the game so far.

## The three things most likely to go wrong

1. The Square reads as four boxes. Give each place its own paving, a low kerb and a little grass, and let pieces spill slightly over their edges.
2. A child fills the Square by hand and never sees Florence's proposal change. That is allowed; the sentence at "Keep this Square" has a form for it, and the first neighbour's tab and "Ask Florence" are the first two next presses.
3. The clashes look like naughtiness. The ball simply bounces into the garden and the cyclists simply have nowhere else to ride; nobody is cross with a child.
