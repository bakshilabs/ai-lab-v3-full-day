# Level 2: For You Festival

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to the standard of `docs/redesign/GAMES-7-12-UPDATE.md`. Words in quotation marks below are the working words for the child's screen. They are used exactly as written until the Sonnet writer's words replace them, and no screen says "trial" or "placeholder". Where this brief says "the writer's sentence" with a number such as W3, the sentence is described in `../../WORDS-NEEDED.md` and is not written here; a button named with "working name" keeps that name until the writer's word arrives. About 8 minutes. Port 8903.

## What this level is for

The child sees that one festival can be three different festivals for three different people, and that no single route is best for everyone. The child also finds the limits of what Tip knows. Tip does not know that Ines walks slowly. Tip's jars for Wren are full of her little brother's games. Tip cannot learn that someone likes a thing it has never shown them, until a person puts that thing in front of them.

## Place, time and light

Inside the crew tent at 16:30. Warm light comes through the cream canvas, and the ground is bright beyond the tent's open north side.

## The two cameras

- **The table view, for planning and for results.** The camera stands at the south side of Marlo's table, at a child's eye height, looking down at the table at about 55 degrees and north across it. The model of the ground lies on the table and fills a space 960 pixels wide and 430 pixels high in the lower part of the picture, with north at the top. Each of the twenty attractions is a small painted block with its kind's flag, standing on a round plate 56 pixels across; the centres of any two plates are at least 64 pixels apart on the screen. Ines, Tariq and Wren stand along the far side of the table, seen from the waist up, each at least 230 pixels from table edge to head, with faces at least 80 pixels high. Bo sits on a crate beside Wren, swinging his legs and looking out at the game tents. Marlo stands at the right end of the table. Tip stands at the left end with its jars towards the camera. Through the open side behind the visitors, the real Long Walk and the real Main Stage can be seen. If both sizes cannot be met at 1280 by 720 with Florence's band in place, the model is made less high first, down to 380 pixels, keeping its plates 56 pixels across and their centres 64 pixels apart; the visitors' faces stay at least 80 pixels high.
- **The walk view, for the test.** The camera drops out of the tent to the real ground and travels beside the walking visitor, at their shoulder height and two steps away, so that the visitor is at least 330 pixels tall with their face in view and the attraction they have reached is behind them. The child holds nothing while this camera moves.

## The furniture of the table

- **The route cards.** In front of each visitor, on the table's far edge, lies a paper card with their name in dark words and four round slots, 60 pixels across, numbered 1 to 4. Each filled slot shows a small picture of an attraction and its kind's picture sign.
- **The ribbons.** Each visitor's route is a ribbon on the model, from the gate to their four stops in order: Ines's is violet with white dots, Tariq's is green with a white zigzag, and Wren's is deep blue with white stripes. Ribbons that share a path lie side by side.
- **The wristbands.** Each visitor's wristband lies on the table by their card on a yellow plate. A click on it shows that visitor's jars on Tip.
- **The feet.** Beside each card is a small flat picture of a pair of shoes and a row of footprints: one footprint for every 4 cells the visitor can walk before needing to sit. It is not yellow and has no box.

## The visitors and the numbers

A visitor gives each stop a number of smiles equal to their true liking for its kind, from 0 to 3. A route has four stops and is walked in order from the gate at (10, 15). Its length is counted in cells, across and down added together. If the next stop would take the total past the visitor's limit, the visitor sits on the nearest bench and misses that stop and any after it.

- **Ines.** True liking: food 3, music 3, making 2, games 0, sport 0. Limit 24 cells. Tip's jars: food 5, music 4. She says at the start: "I love good food and a good tune. I am not as quick as I was."
- **Tariq.** True liking: sport 3, games 2, food 2, music 1, making 0. Limit 44 cells. Tip's jars: sport 6, games 2. He says: "Is there football? I will run there."
- **Wren.** True liking: making 3, music 3, food 2, games 1, sport 1. Limit 34 cells. Tip's jars: games 6, food 1. She says: "This morning I went where Bo wanted to go. Now it is my turn. I like making things."

**The Top Four route** is Marlo's: the Pizza Wheel, the Pixel Tent, the Goal Wall and the Main Stage, in that order. Its length is 32 cells.

**Results that must come out:**
- The Top Four: Ines gets 3 smiles of 12 and sits down before the Main Stage, which is the stop she would have loved; Tariq gets 8 of 12; Wren gets 7 of 12.
- Tip's route for Ines is the Pizza Wheel, the Main Stage, the Noodle Cart and the Drum Circle. It is 33 cells long. She gets 9 smiles and sits down before the Drum Circle.
- Tip's route for Tariq is the Goal Wall, the Climbing Wall, the Skipping Square and Hoop Lane. It is 27 cells long. He gets 12 smiles, from 1 kind.
- Tip's route for Wren is the Pixel Tent, the Maze of Mirrors, Giant Chess and the Robot Race. It is 26 cells long. She gets 4 smiles.
- A route for Ines of the Pizza Wheel, the Noodle Cart, the Ukulele Tree and the Ice Lolly Lab is 19 cells long and gives 12 smiles.
- A route for Wren of the Pottery Wheel, the Badge Bench, the Ukulele Tree and the Noodle Cart is 21 cells long and gives 11 smiles from 3 kinds.
- If Tip learns from Wren's walk of its own games route, her games jar falls from 6 to 2 and no other jar rises, and Tip's next route for her is games and food in turn. It still holds no making.
- If Tip learns from Wren's walk of the making route above, her jars become games 6, food 2, making 4 and music 2, and Tip's next route is games and making in turn.

## How the steps are shown

- **The instruction run** (`seen: 'festival.routes.told'`, one page, `?at=page-1`): "This is the festival Tip would give you. Now here are three visitors, and each is different." The child's own ribbon lies on the model, with a teal ring round it, for as long as the page shows, and lifts away when "Next" is pressed.
- **Meeting the visitors** (`?at=meet`). Florence says the writer's sentence W5, which asks the child to click each visitor to hear what they hope for. Each visitor stands behind a yellow plate on the table's far edge. A click opens that visitor's speech; it stays open until another is opened. The visitor who has not yet spoken and stands furthest left has the turning outline. When all three have spoken, "Next" appears at the right end of the band. No speech opens or closes on a timer.
- **The dragging page** (`seen: 'festival.routes.drag'`, one `tryIt` page, `?at=drag-try`), shown after the first result of step 8: "You can change any stop. Drag a place from the model onto a numbered slot. Or click the place, then click the slot." The practice things are the twenty blocks and the four slots of the card that has just been walked. "Show me" plays a drawn pointer that carries the Noodle Cart's block to slot 4 of that card and back again, changing nothing. "Next" appears when the child has put a place into a slot, or has watched.
- **Held sentences**, each with "Next": the Top Four result (step 4) and Florence's sentence after "Let Tip learn from this walk" (step 11).
- **Sentences that stay until the child acts:** Marlo's idea (step 2), the sentence after Tip's routes (step 5), every why card's sentence, each result of a walk, and the sentence for a missed drop. "Watch their faces at each stop." and the one true sentence during a walk go with a scene that is playing and stay for its length.
- **The next press:** "Next"; each visitor in turn at the meeting; "Send all three round the Top Four"; "Ask Tip for a route for each of them"; then "Walk with Ines", "Walk with Tariq" and "Walk with Wren" in turn, each until that visitor has walked once; then "Finish". "Let Tip learn from this walk", "Show Tip's new route", the wristbands and the slots are still.
- **Words that only tell** are plain white words with a thin dark edge: the three lines under a card ("Smiles", "Walked", "Kinds of thing") and "Walks so far". The route cards are paper cards on the table and keep their dark words.
- **Looking again and changing a choice.** Any stop can be changed at any time, and any walk walked again. When a visitor's route differs from the route Tip gave, a small still yellow button with the working name "Back to Tip's route" stands beside that card and puts Tip's route back. Earlier walks stay listed under "Walks so far" and can be shown again. "Use Tip's new route" and "Keep my route" can each be undone by changing the stops.
- **Clock:** none. A walk is a scene of 8 seconds that the child starts and may start again.
- **The top strip.** The strip from the map button to 520 pixels from the left and 80 pixels down is kept free for the discovery slip. No visitor's face, speech or plate stands in it.

## Step by step

1. **The level opens live in the table view.** A ribbon in the child's emblem colour lies on the model: the child's own route, made by `tip.js` from the jars of Pick the Line-up. The instruction page shows. When it is left the ribbon lifts away and the child meets the three visitors, as described above. Each visitor's speech can be shown again at any time by clicking the visitor.
2. **Marlo's idea.** Marlo taps four blocks on the model. Marlo, in a bubble: "I usually send everybody round my Top Four. They are the four busiest places." Florence: "Let us test Marlo's idea first. Press the button to send all three round the Top Four." Yellow button in the action place at the left of the band: "Send all three round the Top Four".
3. **The Top Four walk.** The walk view shows the three in turn, 3 seconds each, 9 seconds in all: each one's best and worst moment. Florence, during it: "Watch their faces at each stop."
4. **The Top Four result.** Back in the table view, each route card turns over to show four faces in a row, one for each stop, each face 44 pixels high with the number of smiles under it as small round marks, and a bench in place of a face for a stop that was missed. Florence's sentence is made from the result: "Ines got 3 smiles of 12 and had to sit down. Tariq got 8 of 12. Wren got 7 of 12. The same route was not the best for any of them."
5. **Tip's routes.** Yellow button in the action place: "Ask Tip for a route for each of them". Tip's arms swing three times, and three ribbons run out across the model, one for each visitor, while marbles show in Tip's jars for each in turn. The route cards fill. Florence: "Tip made three routes from three sets of jars. Click a stop on a card to see why Tip chose it. Click a visitor's button to walk their route."
6. **Looking closer.** A click on a filled slot of a route card opens the why card, for example: "Ines's food jar has 5 marbles and her music jar has 4. So Tip picked food and music in turn. Tip does not count how far it is to walk." or "Wren's games jar has 6 marbles. They are from this morning, when she followed Bo." A click on a wristband shows that visitor's jars on Tip; a click on a second wristband while the first is showing puts both sets of jars side by side on a card, with Florence's sentence: "Same festival, different jars, different routes."
7. **Walking a route.** Under each route card is a yellow button with the visitor's name: "Walk with Ines", "Walk with Tariq", "Walk with Wren". A press drops to the walk view and that visitor walks their route in 8 seconds: they reach each stop, the attraction performs, and their face shows the smiles. A visitor at their limit slows, rubs a foot and sits down on a bench. Florence says one true sentence during each walk, made from the route, for example: "This is a long way for Ines." or "Wren is looking at the Pottery Wheel as she goes by."
8. **The result, evidence first.** Back in the table view, that visitor's card turns over to the four faces. Then three lines of plain white words appear under the card, for example for Ines: "Smiles: 9 of 12", "Walked: 23 cells, then had to sit down", "Kinds of thing: 2 of 5". Then the visitor says one sentence in a bubble, made from the rule below. Only then do the marks appear: one beside "Smiles" (a tick for 10 or more, a dash for 7 to 9, a cross for 6 or fewer) and one beside "Walked" (a tick if every stop was reached, a cross if not). "Kinds of thing" has no mark, because how much variety is right is for the child and the visitor to judge. The first walk of Tip's routes is written to the record as the first result for that visitor.
9. **What the visitor says after a walk.** If a stop was missed: "I never got to the Drum Circle. My feet gave up." (with the missed stop). Otherwise, if the smiles were 9 or fewer: "I wish I had seen the Pottery Wheel." (with the first attraction, in the fixed order, of their most-liked kind that was not on the route). Otherwise: "That was just right for me."
10. **Changing a route.** After the first result the dragging page shows. A dragged block lifts off the model, stays exactly under the pointer, and the camera does not move. Dropping it on a slot puts it there, the old stop goes back, and the ribbon redraws itself in half a second. A block dropped anywhere else goes back, and Florence says: "That did not land on a slot. Drop it on one of the four numbered slots, or click the place and then the slot." A route cannot hold the same place twice; a second copy swaps the two slots. Each change is a decision.
11. **Letting Tip learn.** After any walk, a yellow button appears beside that visitor's wristband: "Let Tip learn from this walk". On the press, marbles fly from the four faces on the card into that visitor's jars on Tip (two from a face with three smiles, one from a face with two) and one marble hops out for each face with one smile or none. Florence's sentence is made from what changed, for example: "Tip learned that Wren likes making, because she smiled at the Pottery Wheel. It could not learn that before, because it had never sent her there." or "Wren did not enjoy the games, so Tip took marbles out. But Tip still knows nothing about making, because she has not been there." A second yellow button then appears: "Show Tip's new route". It lays Tip's new route beside the child's as a pale ribbon, and the child chooses "Use Tip's new route" or "Keep my route". Each is a decision.
12. **Trying again.** Every walk can be walked again at any time, at twice the speed after the first, and Florence says so: "This walk will go twice as fast." Under each card, small pictures of that visitor's earlier results are listed under the plain white words "Walks so far", and each can be clicked to be shown again. "Finish" sits at the right end of the band from the moment all three visitors have walked a route once.
13. **The end.** In the walk view, at the crossing of the Long Walk and Ribbon Row, the three visitors pass each other on their own routes and wave. Bo runs between them towards the Pixel Tent for what Wren says is the fifth time. Florence, made from the last results, for example: "Three people had three different festivals, and each got at least 10 smiles." or "Each of them has a route now. Ines still has to sit down before the end. You can come back and change it." Then: "But look at Bo. Tip keeps sending him to the same place." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- Every stop on every route decides what that visitor's face shows and how far they walk.
- Letting Tip learn changes that visitor's jars, and so Tip's next route, through `tip.js`.
- On the home view the three ribbons lie on the real ground along the last routes, and Ines, Tariq and Wren walk them. A visitor whose last walk ended on a bench is sitting on it.
- In the finale, the three stand in the plaza with the faces of their last walks.

## Discoveries

The level calls `glass(DISCOVERIES, { slip: 'top' })` when its page is built and `found()` at these three moments only.

- **`routes.why`, looking closely.** Made the first time the child opens the why card on a stop of one of Tip's routes. `at` is that slot.
- **`routes.compare`, testing.** Made the first time two visitors' jars stand side by side on the card. `at` is the card.
- **`routes.learn`, making it better.** Made the first time the child lets Tip learn from a walk and, as a result, that visitor has more "for you" kinds than before. This can only happen when the child has put a stop on the route that Tip would not have picked. It is given when the new jars are on the screen, and `at` is that visitor's jars on Tip.

## The record

Field `routes`: `{ ines: { route: [4 places], jars, first: { smiles, walked, sat, kinds }, last: { the same }, tries: [...] }, tariq: { the same }, wren: { the same }, topFour: true }`. Ready-made value: Ines on the 19-cell route above, Tariq on Tip's route, Wren on the 21-cell route above, with `first` as Tip's own routes gave.

## Sounds

Canvas creaking, the murmur outside, far brass; a wooden knock as a block is put on a slot; a ribbon's soft zip as it redraws; footsteps on wood chip in the walk view; each attraction's small sound at each stop; a happy "ooh" of three rising notes for three smiles and a soft sigh for none; tinks for the marbles; the kit's ding and tune.

## The four counts expected

Presses that only move on: 2 ("Finish" and the last button). Presses on instruction pages and held sentences are counted separately. Decisions: at least 8 on the sample path. Longest wait: 9 seconds. First action: the first visitor can be clicked as soon as the page is left.

## The sample path for `play.mjs`

Read the page; click the three visitors and press "Next"; send all three round the Top Four; ask Tip for routes; open the why card on Ines's second stop; put two wristbands side by side; walk with Ines, Tariq and Wren; press "Show me" on the dragging page and then drag one place; change Ines's route to the 19-cell route and walk it; change Wren's route to the 21-cell route, walk it, let Tip learn, show Tip's new route and keep the child's own; change one of Tariq's stops and press "Back to Tip's route"; finish. The path makes all three discoveries. With `--back`: open the level again and use "Skip the instructions".

## Names for `?at=`

`page-1`, `meet`, `topfour`, `topfour-walk`, `topfour-result`, `tip`, `why`, `jars`, `walk`, `result`, `drag-try`, `change`, `learn`, `newroute`, `end`. Each opens that step alone in one page load.

## Finished when

- Every block on the model can be told from its neighbours, and a click on the middle of each of the twenty chooses that one and no other.
- The three ribbons can be told apart by pattern as well as by colour, where they cross and where they share a path.
- The visitors at the table and in the walk view are at the sizes given, and their four feelings can be told apart at 44 pixels.
- The eight results that must come out are shown in pictures.
- Florence's counts equal the lines under the cards on every walk, and what a visitor says after a walk follows the rule in step 9.
- No bubble, card, label or discovery slip lies over a face, a slot, a block or a button; one bubble is open at a time, and none opens or closes on a timer.
- Each instruction page still shows the same words after 30 seconds, and "Show me" changes no route.
- "Back to Tip's route" shows only when a route differs from Tip's, and puts Tip's route back exactly.
- Only one thing on each screen has the turning outline, nothing glows, and no label that only tells has a box.
- Dragging and click-then-click both work for every block and every slot, and a missed drop always gets Florence's sentence.

## The three things most likely to go wrong

1. The table is crowded: three cards, three ribbons, twenty blocks, wristbands and buttons. Keep the route cards along the far edge, the buttons under the cards, and nothing but blocks and ribbons on the model itself.
2. The walk view's camera ends inside a tent or behind a crowd for some route. Check the walk view at all twenty attractions, from the side the path arrives on.
3. A child does not see why Ines sat down. Her footprints beside the card must empty one by one during her walk, in step with her steps, so that the cause is seen before the bench.
