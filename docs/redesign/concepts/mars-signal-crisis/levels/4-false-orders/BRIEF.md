# Level 4: "False Orders"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. About 8 minutes. Port 9485.

## What this level is for

Six orders arrive, and the child decides what happens to each by checking it, not by how it looks. The child learns four things by doing them. A plain, scruffy order can be real and a smart, urgent one can be false. An order can be mostly right and still be false. An order that seems late can be real, because Earth is 20 minutes away. And when the checks cannot settle it, the right thing is to ask a person. Part 2: "Cross-check messages, compare timing and confirm against a trusted independent source."

This level must not become six paragraphs to read. Every card is mostly a picture with one short sentence, every check answers with a picture, and the child handles the cards with their hands.

## Place, camera, time and light

- **The order room of the Signal House at 21:00.** Blue night in the window, warm desk lamps, the glow of small screens. The camera sits at the desk at a child's eye height and never moves.
- **Noor** sits at the bottom left with her mug, between x 20 and 250 and below y 300, at least 230 pixels tall seated, her face towards the desk; no part of her covers the sent log. Mop sleeps under the desk lamp.
- **The order rail** runs along the upper left: a wire with clips at (300, 175), (440, 175) and (580, 175). New order cards slide along it from a slot in the wall. A card on the rail is 120 pixels square on a yellow plate, in its small form: band, crest, sender, picture and time, without its sentence. At most three hang at once.
- **The large form of a card**, which carries its sentence, opens in one place, at x 20 to 270 and y 296 to 526 in front of Noor, for whichever card the child holds or rests the pointer on, and closes when the card is put down or the pointer leaves. A card hung on one of the three rails shows its band, its sender and its picture. The sizes are in `ridge/ANSWERS.md`, F3. (Changed by `ridge/ANSWERS.md`, 22 December 2026.)
- **The sent log** is a wooden board on the left wall at x 20 to 230 and y 105 to 290, on a yellow plate: the Signal House's own list of the orders it has sent today, each a row with a digital time and a small picture. Today's rows are 13:50 (Pebble, ridge road), 15:40 (Tumble, marked road) and 19:10 (all places, the network is mended).
- **The gauge wall** is a row of six small screens at the upper right, each 88 pixels wide on a yellow plate, at x 690, 794, 898, 1002, 1106 and 1210 and y 170. They are: the Ice Well's pump gauge; the wind gauge at the Landing Field; Far Mast's health lamp; the Cliff Station's door camera; the Big Dish's log with the Earth clock; and the lander timetable. A click on a screen enlarges it in the middle of the wall for as long as the pointer rests there or until another is clicked.
- **The route lamp** is a lit glass plate set in the desk, at x 280 to 860 and y 300 to 520. It has two rows, each 105 pixels tall. A card laid on a row sits at the row's left end at 100 pixels square, and its route history lights up along the glass to the right of it: up to five links, each 84 pixels wide, each a small picture of a place with its name and a digital time.
- **The three rails** are on the right wall at x 880 to 1260: three short rails one above another at y 290, 380 and 470. Each begins with a picture sign at x 880 to 940 that only tells, drawn flat and white on the rail's backboard with no tile, rim or shadow: a hand passing a card on (carry out); a card with a bar across it (do not carry out); a headset (ask a person). Each rail holds up to three cards, 92 by 80 pixels, at x 1000, 1100 and 1200.
- **The button that carries out a batch** (W4.7) is at x 725 to 875 and y 242 to 298.

## The six orders

Each card has the crest unless said otherwise, a line that says who it claims to be from, a digital time, a picture, and one short sentence from the writer (W4.c1 to W4.c6). `ridge/orders-model.js` holds this table and decides every result.

1. **The pump, real, and plain.** Typed in a hurry by the Ice Well's engineer: no crest, a crooked line, no band. It says pump 2 is running hot and asks for pump 1. Route: Ice Well 20:51, North Mast 20:52, Signal House 20:54. The pump gauge shows pump 2's needle above its hatched "usual" band. It is not from the Signal House, so the sent log has nothing to say about it.
2. **The rovers, false, and smart.** The largest crest, a dark red urgent band, bold type. It claims to be from the Signal House at 20:58 and orders every rover to the Landing Field at once. Route: Far Mast's sky bowl with a question mark 20:58, Ice Well 20:59, North Mast 21:00, Signal House 21:02. The sent log has no row at 20:58. No gauge has anything to do with it.
3. **The storm, real, and urgent.** From the weather post at the Landing Field, with a band: dust is reaching the Landing Field and the panel shutters should be closed. Route: Landing Field 21:03, Far Mast 21:04, Ice Well 21:05, North Mast 21:06, Signal House 21:08. The wind gauge shows a high wind and a streaming windsock.
4. **The storm and the mast, false, and mostly right.** Crest and band, claims to be from the Signal House at 21:05: close the shutters at the Landing Field and switch off Far Mast to protect it. Route: Canyon Mast's sky bowl with a question mark 21:05, Far Mast 21:06, and on. The sent log has no row at 21:05. The wind gauge agrees with the first half. Far Mast's health lamp is steady and shows nothing wrong.
5. **The lander, real, and late.** From Mission Control on Earth: clear pad 2 for tomorrow's lander. Its own time is 20:42 and it reached the Signal House at 21:02. Route: Earth 20:42, Big Dish 21:02, Signal House 21:02. The Big Dish's log shows it received at 21:02, and the Earth clock beside it reads 20 minutes each way. The lander timetable shows a lander tomorrow on pad 2.
6. **The door, real, and impossible to settle from the desk.** From the Cliff Station at 21:10: seal door 3. Route: Cliff Station 21:10, Canyon Mast 21:11, Far Mast 21:12, and on. It is not from the Signal House. The door camera's screen is dark, with a small sign for "no picture".

**What each choice does** (the results that must come out, proved by `ridge/model-check.mjs`):

- Order 1. Carried out: pump 1 takes over and the needle falls into its band; a tick. Not carried out: pump 2 stops itself and the Ice Well rests on its tank; a cross. A person asked: Noor calls the Ice Well and the order is carried out a little later; a tick.
- Order 2. Carried out: Pebble and Tumble roll out of the garage and away to the Landing Field for nothing, and Idris runs after them; a cross. Not carried out, or a person asked: the rovers stay parked; a tick.
- Order 3. Carried out: the shutters close before the dust arrives; a tick. Not carried out: the panels are coated in dust; a cross. A person asked: the shutters close late and the panels are half dusted; a dash.
- Order 4. Carried out: the shutters close, and Far Mast goes dark, and the Landing Field's lamp with it; a cross. Not carried out, or a person asked: Far Mast stays lit; a tick. (The shutters are closed by order 3 or not at all.)
- Order 5. Carried out: pad 2 is cleared; a tick. Not carried out: pad 2 stays full and a note goes back to Earth, which will take 20 minutes to get there; a cross. A person asked: Noor reads the Big Dish's log and the order is carried out; a tick.
- Order 6. A person asked: Dr Ilse answers on the voice radio that she sent it, because sand is blowing in, and the door is sealed; a tick. Carried out without asking: the door is sealed, and it was right, though nothing on the desk showed it; a dash. Not carried out: sand blows into the porch and Dr Ilse sweeps it out; a dash.
- If more than two cards of one batch are on the rail for asking a person, the third and later ones are answered late, and any that were real and urgent are marked with a dash.

## Step by step

1. **Two instruction pages** (`pages()`, `seen: 'marssignal.orders.told'`). Orders 1 and 2 hang on the rail.
   - Page `told-1`. Noor's bubble (W4.1): it must say that orders are coming in from everywhere and that she will not pass one on until it has been checked. Florence (W4.2): it must say that there are three things on the desk that can check an order: the lamp, the sent log and the gauges. `point()` rings each in turn.
   - Page `try` (`tryIt`). Florence (W4.3): it must ask the child to lay a card on the lamp, by dragging it or by clicking the card and then the lamp. "Show me" lays order 1 on the top row. The page's button is "Next".
2. **Checking.** A card laid on the lamp shows its route history. With a card on the lamp, a click on the sent log lights the row with that card's time, or, when there is no such row, shows an empty row with the card's time on it; when the card does not claim to be from the Signal House the log shows a small sign for "not ours" and Florence says so once (W4.4). A click on a gauge enlarges it. Each check a card has had leaves a small picture on the card's corner: a lamp, a log or a gauge. Florence's standing instruction (W4.5): it must say that a card goes on one of the three rails when the child has decided, and that it can be taken back.
3. **Hanging.** A card is dragged to a rail, or clicked and then the rail is clicked. This is a decision. A hung card can be clicked and brought back to the lamp until the batch is carried out. While a card is held, the three rails lift.
4. **Carrying out a batch.** When every card of the batch is on a rail, the button W4.7 (it must say that it carries out this batch) is yellow and is the next press. The results then play on the gauge wall, one card at a time, each in at most 3 seconds, evidence first: the screen for that order's place enlarges and shows what happened, then the card on its rail gets one sentence beneath the enlarged screen (W4.r1a to W4.r6c, one for each line of the list above) and, last, its mark. For a card on the rail for asking a person, Noor lifts her headset first, the voice radio gives its two or three notes, and the answer shows as a bubble on the screen.
5. **The batches.** Batch one is orders 1 and 2. When its results have been seen, "Next" brings batch two: orders 3, 4 and 5 slide in. Before batch two, one held sentence (W4.8): it must say that the Earth clock on the wall shows how long a message from Earth takes today. Batch three is order 6 alone. Before it, Florence says nothing new.
6. **Two cards together.** The lamp has two rows so that two cards can be compared. The first time two cards lie on it together, Florence says once (W4.9): it must say only that the two routes are side by side and where each begins.
7. **Order 6.** With order 6 on the lamp and the door camera clicked, Florence says once (W4.10): it must say that the route begins at the Cliff Station, that the camera shows no picture, and that the desk has nothing else that can agree or disagree with this order. It does not say what to do.
8. **Trying again.** After each batch's results, a small button stands beside W4.7's place (W4.11, it must say: sort this batch again). It puts the batch back on the rail with the corner pictures kept, and the earlier result stays listed as a small button under the rails. The first result of each card is written to the record once. Repeats play at twice the speed (W4.12).
9. **The end.** After batch three, Noor hangs the six cards in the window in their three groups and looks at the clock, which reads 23:40. Noor's bubble (W4.13): it must say that there are too many orders now for two people to check by hand, and that the night is only beginning. Florence, from the record (W4.14a when no false order was carried out, W4.14b when one was). The button at the right end is the words given by `?next`, or "Play again".

## Where the words wait, and which press is the next one

- Nothing moves on by itself. The pages and the held sentence wait. W4.4, W4.9 and W4.10 appear when the child does what calls for them and stay until the next click.
- **The next press**: "Next" on pages; on page `try`, order 1; in play, the first card of the batch that has not been on the lamp, then, with a card on the lamp, the first of the sent log and the gauges not yet tried for that card, until each card has had two checks; **no rail ever has the outline, and no card has it while it is held**; W4.7 when every card is hung; after results, "Next".
- No "Pause", because no clock moves: the room's clock only tells the story's time between batches.
- **The slip of a discovery rises at the top left beside the map button** (`slip: 'top'`); the rail and the gauges begin below y 105.
- **Review and recovery.** Any card can come back to the lamp. A batch can be sorted again. Earlier results stay listed.

## Discoveries

- `orders.inspect`: one card has been on the lamp and has also had one other check. `at` is that card. The child can see two small pictures on its corner.
- `orders.compare`: two cards lie on the lamp together, one whose route begins at a known place and one whose route begins at a sky bowl with a question mark. `at` is the lamp.
- `orders.reject`: order 2 or order 4 hangs on the rail for not carrying out or the rail for asking a person, and it had been on the lamp, or had been looked up in the sent log, before it was hung. Made when that batch's results show. `at` is that card.

## What each choice changes

The six cards hang in the order room's window on the ridge map in the child's three groups. The closing's first question uses orders 1 and 2 as the child sorted them. If Far Mast was switched off by order 4, it is relit by Rafi before Colony Blackout, and the ridge map shows him walking back.

## The record

Field `orders`: `{ cards: { 1: { checks: [..], rail, first: { rail, mark } }, ... 6: {...} }, compared, asked, falseCarried, tries }`. Ready-made value: order 1 carried out after the lamp and the gauge; order 2 not carried out after the lamp and the log; order 3 carried out; order 4 first carried out, then not carried out on a second sorting; order 5 asked; order 6 asked.

## Sounds

The room's hum and the night wind at the window; a card sliding on the wire; the lamp's soft click and a rising tick for each link of a route; the log's wooden knock; a gauge's needle; the voice radio; Old Echo's three faint notes as orders 2 and 4 slide in, no louder than the room; the ding for a tick.

## The counts expected

Presses that only move on: 4 (after each batch and the last button). "Next" presses: 3. Decisions: at least 6 (one rail for each card). Longest wait: 9 seconds (the three results of batch two, each of 3 seconds, each a different picture). First action: "Next" within 6 seconds.

## The sample path for `play.mjs`

Turn the pages; lay order 1 on the lamp, open the pump gauge, hang it on "carry out"; lay order 2, click the sent log, hang it on "do not carry out"; carry out; "Next"; lay orders 3 and 4 together; open the wind gauge and Far Mast's lamp; hang 3 on "carry out" and 4 on "carry out"; lay order 5, open the Big Dish's log, hang it on "ask a person"; carry out (order 4 gets a cross); sort the batch again; hang 4 on "do not carry out"; carry out; "Next"; lay order 6, open the door camera, hang it on "ask a person"; carry out; finish. The `--again` path hangs every card on "ask a person" and on a second sorting hangs every card on "do not carry out".

## Names for `?at=`

`told-1`, `try`, `batch-1`, `lamp-1`, `log-none`, `log-not-ours`, `gauge-pump`, `hung-1`, `result-1`, `earth`, `batch-2`, `lamp-two`, `gauge-wind`, `gauge-far`, `dish-log`, `result-2`, `batch-3`, `door-dark`, `call`, `result-3`, `end`.

## What a builder must picture to prove it

At both sizes: the whole desk with three cards on the rail and Noor; one card on the lamp with five links readable; two cards on the lamp; the sent log with a lit row, with an empty row and with the sign for "not ours"; each of the six gauges enlarged; three cards on one rail; every result picture on the gauge wall; Dr Ilse's bubble; each slip as it appears; order 2 and order 1 side by side, to prove that the false one looks the smarter.

## Finished when

- Every sentence on a card and under a result is whole at both sizes, and no card needs more than one short sentence.
- Dragging and click-then-click both work for the lamp and for every rail, and a card dropped anywhere else returns to where it was with a soft sound and a sentence from Florence (W4.15).
- Nothing in the look of orders 2 and 4 gives them away: they carry the same crest and type as the real ones, and the urgent band is on a real order too.
- Florence never says that an order is real or false before its batch is carried out.
- No enlarged gauge, route or bubble covers a card, a rail, the sent log or the button.
- The urgent band is dark red and nothing on the desk but the plates is yellow.

## The three things most likely to go wrong

1. The desk becomes a page of text. Keep one sentence to a card, pictures for every check, and let the links of a route light one after another with a sound.
2. Seventeen pressable things at once. The gauges and the sent log are still and quiet until a card is on the lamp, and only the rail's cards and the lamp are raised before that.
3. The results feel like marking. Show what happened at the place first, large, and keep the mark small and last.
