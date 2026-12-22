# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. About 3 minutes. Port 9179.

## What this level is for

It shows the child what they did, asks Florence's three questions about the child's own evidence, and hands over to the shared reveal of the postcard and the badge. It teaches nothing new, makes no discovery, and never blocks the way: every part of it can be passed with one press.

It is built from the shared modules as they stand on the day it is built: `board()` and `question()` from `docs/redesign/concepts/debrief/`, and the shared rewards module that Part 2's stage 2 will add. This game builds no board, question sheet, postcard, stamp or badge of its own.

## Place, camera, time and light

- **The yard of the Signal House at 07:00**, in clear morning light, as in the opening, with everything the child changed in place: the flag in the child's colour, the three shapes on the door, the rule plate beside them, the child's field dishes on the masts beyond, Pebble and Tumble parked with their pennants, and a steady lamp on every machine.
- **The camera** stands in the yard at a child's eye height, looking at the Signal House door, with the plain beyond at the right. It does not move.
- **Noor, Rafi and Mei** sit on the bench and the crate at the left with breakfast, which is the salad from the Greenhouse that came on the buggy in the opening. Dr Ilse waves from a small screen propped on the crate. Mop sweeps round their feet. Each of them can be clicked as a toy.
- **Noor's clipboard** is the Mission Debrief's board, laid over the middle of the picture by the shared module.

## Step by step

1. **Arriving.** Noor holds up her clipboard. Noor's bubble (W8.1): it must thank the child by their work, not by praise in general, and say that she has written the night down. "Next".
2. **The Mission Debrief** (`board()`), with three headings from the shared module and these cards, each a small picture made from the record with one sentence from the writer:
   - **"What happened"**, two cards. The first is the map table with the trail to the sky bowl and Old Echo's sign above it (W8.2: a forgotten satellite woke and sent old orders again with a copied crest). The second is the plain at dawn with a lamp on every machine (W8.3: the machines now check each order for themselves).
   - **"The important trade-off"**, one card with two pictures side by side from Colony Blackout: the settlement with every lever at "stopped" and the settlement with every lever at "acts by itself", as the model gives them for the first night, whether or not the child tried them (W8.4: stopping everything keeps false orders out and leaves real faults unanswered; letting everything act answers real faults and obeys false orders).
   - **"What you did"**, two cards chosen from the child's record. The first is the child's rule plate with its two checks (W8.5a when the rule on the door let every real order through and stopped every one of Old Echo's; W8.5b when it stopped a real order; W8.5c when it let one of Old Echo's through; each says truthfully what the rule does). The second is chosen by the first of these that is true of the record: the child changed a decision after testing, in any level (W8.6a, which names the level and what was changed); the child asked a person about order 6 (W8.6b); the child tested Canyon Mast before switching it on (W8.6c); otherwise the child's own colour and call sign on the network (W8.6d).
   A card whose level was not played is left out, and the board closes up. "Next".
3. **Florence's three questions** (`question()`), on the shared one-sheet layout, each with "Give me a hint" and with the shared button that passes the questions. Each question's evidence is on its own screen. The answers of each question are of the same form and length, and each wrong answer is something a child could sensibly think. A question whose level was not played is left out.
   - **Question 1, from False Orders.** Evidence: the child's cards for order 1 and order 2 side by side, each with its route history lit, the plain one beginning at the Ice Well with the pump gauge beside it, the smart one beginning at the sky bowl with the empty row of the sent log beside it. The question (W8.7) asks what showed that the plain order could be trusted. Three answers as sentences (W8.7a to W8.7c): that its route began at a place we know and the pump gauge agreed with it (the one meant); that it was short and asked for only one thing; that it arrived before the other. The hint (W8.7h) points at the first link of each route. Florence's sentence after the answer (W8.7f) says what the route and the gauge showed.
   - **Question 2, from Rover Rescue.** Evidence: Pebble's board with its two orders, the crest on both, and under each the first link of its route. The question (W8.8) asks what the crest on the false order tells us. Three answers (W8.8a to W8.8c): that the order was laid out to look like the Signal House's orders, and nothing about who sent it (the one meant); that the Signal House sent it and then changed its mind; that the order is more important than one without a crest. The hint (W8.8h) points at the two crests and then the two first links. Florence's sentence after (W8.8f) says that Old Echo copied the crest from the newest message it heard.
   - **Question 3, from Relay Repair.** Evidence: the child's own network as they left it, drawn from the record as in Relay Repair, with one mast ringed. `ridge/route-model.js` chooses the mast and three places for this child's network so that exactly one of the three would still be reached if that mast stopped; it tries North Mast first. If no such choice exists for this network, or the level was not played, the evidence is the ready-made network of the record's sample and the question says so (W8.9x: here is a network like yours). The question (W8.9) asks which of the three places would still get its messages if the ringed mast stopped. Three answers as pictures of the places with their names. The hint (W8.9h) says to follow the beams from each place to the Signal House without passing the ringed mast. When the child answers, the ringed mast goes dark in the picture and a bead tries to reach each of the three places in turn, so that the evidence plays out; Florence's sentence after (W8.9f) says which beams carried it.
   When the child's first answer is not the one meant, Florence gives the hint's sentence; after a second, she shows the one she meant and the evidence's movement plays. Nothing is counted. The child's first answers are kept in the record, as the owner allowed.
4. **The postcard and the badge.** The shared rewards module shows, exactly as Part 2 gives them: the completion postcard on the topic "The World's Slowest Conversation" with the picture described in `DIRECTION.md` section 9; the Discovery Stamp on it when the module says it is earned, and nothing in its place when it is not; the badge "Communications Engineer"; and the career sentence "Network engineers design and maintain the connections that allow computers to communicate." This level adds no word, picture or movement to that reveal. Until the module exists, the level ends with the shared discovery module's present card, and the builder says so in `QUESTIONS.md`.
5. **The hand-over to Mars Mayor.** Part 2: "The crisis prepares the child for the final challenge: governing an entire AI-enabled city." Back in the yard, a real bead, ringed, arrives from the Base and a card stands up in Noor's hand: it carries a crest, a known route and a second source, which the picture shows as three small signs on its corner. Noor's bubble (W8.10): it must say that the settlement has grown into a city that needs someone to decide for all of it, and that the message asks for the child. Florence (W8.11): one sentence that looks forward to that, without naming a task. The button at the right end of the band (W8.12) leads to the Mars map, `../../world/index.html?from=signal`.

## Where the words wait, and which press is the next one

- Nothing moves on by itself.
- **The next press** is always the one button that moves on. No answer to a question ever has the turning outline.
- The discovery glass is hidden on every question screen, as the shared module requires.

## The record

Field `debrief`: `{ seen: true, answers: [first answer to each question, or null where it was left out or passed] }`.

## Sounds

The morning wind and the flag; the clipboard's flap; the shared modules' own sounds; one arriving bead's pings and its ring's small chime. Summer Sunday plays softly.

## The counts expected

Presses that only move on: 4. Decisions: up to 3 (the answers). Longest wait: 4 seconds (the evidence's movement in question 3). First action within 5 seconds.

## The sample path for `play.mjs`

With the ready-made record: "Next"; read the board; "Next"; answer question 1 with the one meant; ask for a hint on question 2 and answer with another answer, then the one meant; answer question 3 with another answer twice, so that Florence shows hers; the reveal; the hand-over; the Mars map. The `--again` path uses a record in which only the opening and Signal Chase were played, and checks that the board closes up and that no question is asked about a level that was not played; a third run uses a network with no field dishes for question 3.

## Names for `?at=`

`arrive`, `board`, `board-short`, `q1`, `q1-hint`, `q2`, `q3`, `q3-plays`, `q3-sample`, `reveal`, `hand-over`.

## What a builder must picture to prove it

At both sizes: the yard with every mark the child made; the board with five cards and with fewer; each question's sheet with its evidence and three answers whole on one screen; question 3 for three different networks; the hint; the evidence's movement; the hand-over card with its three signs.

## Finished when

- Every card and every piece of evidence is made from the record, and nothing is shown about a level that was not played.
- Each question can be answered from what is on its own screen, and its three answers are the same form and about the same length.
- Question 3 has exactly one answer meant for every network a child can leave, which `model-check.mjs` proves by trying every allowed set of dishes.
- No count, total or word of marking appears anywhere.
- The whole closing can be passed in five presses.

## The three things most likely to go wrong

1. Question 3's small network cannot be read on the sheet. Draw it at the size of the sheet's whole evidence area, with only the ringed mast, the three places and the beams in strong line, and everything else pale.
2. The board becomes a wall of sentences. One short sentence to a card, and the picture does the telling.
3. The hand-over reads as a new task. It is one card, two sentences and one button.
