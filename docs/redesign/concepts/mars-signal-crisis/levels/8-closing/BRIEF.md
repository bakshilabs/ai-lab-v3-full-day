# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; this brief names each by its number in `../../WORDS-NEEDED.md` and says what it must say. About 2 minutes. Port 9489.

## What this level is for

It shows the child what they did, asks Part 2's three recap prompts beside the child's own evidence, and hands over to the shared reveal of the postcard and the badge. It teaches nothing new, makes no discovery, and never blocks the way: every part of it can be passed with one press.

It is built from the shared modules as they stand on the day it is built: `board()` and `question()` from `docs/redesign/concepts/debrief/`, and the shared rewards module that Part 2's stage 2 will add. This game builds no board, question sheet, postcard, stamp or badge of its own.

## Place, camera, time and light

- **The yard of the Signal House at 07:00**, in clear morning light, as in the opening, with everything the child changed in place: the flag in the child's colour, the three shapes on the door, the rule plate beside them, the child's field dishes on the masts beyond, Pebble and Tumble parked with their pennants, and a steady lamp on every machine.
- **The camera** stands in the yard at a child's eye height, looking at the Signal House door, with the plain beyond at the right. It does not move.
- **Noor, Rafi and Idris** sit on the bench at the left in their helmets with lidded mugs. The crate of salad from the Greenhouse, which came on the buggy in the opening, stands closed beside them for breakfast indoors, and nobody eats or drinks through a visor. (Changed by `ridge/ANSWERS.md`, 22 December 2026.) Dr Ilse waves from a small screen propped on the crate. Mop sweeps round their feet. Each of them can be clicked as a toy.
- **Noor's clipboard** is the Mission Debrief's board, laid over the middle of the picture by the shared module.

## Step by step

Revised on 22 December 2026 to Part 2's record: the closing takes about 2 minutes, the three recap prompts are the record's own words, and the reveal is the record's postcard, Discovery Stamp, badge and career sentence.

1. **The Mission Debrief** (`board()`) opens at once on Noor's clipboard, with the three headings of the shared module and one card under each, each a small picture made from the record with one sentence from the writer:
   - **"What happened"**: the map table with the trail to the sky bowl and Old Echo's sign above it (W8.2: a forgotten satellite woke and sent old orders again with a copied crest).
   - **"The important trade-off"**: two pictures side by side from Colony Blackout, the settlement with every lever at "stopped" and the settlement with every lever at "acts by itself", as the model gives them for the first night (W8.4: stopping everything keeps false orders out and makes real services fail; letting everything act answers real faults and obeys false orders).
   - **"What you did"**: the child's rule plate with its two checks (W8.5a when the rule on the door let every real order through and stopped every one of Old Echo's; W8.5b when it stopped a real order; W8.5c when it let one of Old Echo's through; each says truthfully what the rule does).
   The record's "compare Florence's suggestion only where meaningful" does not apply, because Florence suggests nothing in this game. A card whose level was not played uses the ready-made record's picture. "Next".
2. **The three recap prompts** (`question()`), on the shared one-sheet layout, each with "Give me a hint" and the shared button that passes them. The prompt on each sheet is Part 2's sentence exactly. Each has the child's own evidence beside it and three answers from the writer, of the same form and length, each of which a child could sensibly think.
   - **"What makes a signal trustworthy?"** Evidence: the child's cards for order 1 and order 2 of False Orders side by side, each with its route history lit and the gauge or the sent log's row beside it. Answers (W8.7a to W8.7c): we know where it came from and something else agrees with it (the one meant); it looks neat and carries the crest; it is marked urgent. Hint (W8.7h): look at where each route begins. Florence after (W8.7f): what the route and the gauge showed.
   - **"Why can official-looking messages be unsafe?"** Evidence: Pebble's board with its two orders, the crest on both, and the first link of each route under them. Answers (W8.8a to W8.8c): because a look can be copied, so it does not show who sent the message (the one meant); because official messages are always sent in a hurry; because official messages are only for people and not for machines. Hint (W8.8h): look at the two crests, then at where each order came in. Florence after (W8.8f): Old Echo copied the crest from the newest message it heard.
   - **"How did you preserve resilience?"** The writer adds no explanation of the word to the prompt itself; the hint may explain it. Evidence: the child's mended network from Relay Repair beside the child's last lever board from Colony Blackout. Answers (W8.9a to W8.9c): by keeping more than one way for messages to travel and letting trusted services keep working (the one meant); by switching every service off until morning; by sending every message through the one strongest mast. Hint (W8.9h): it says what the word means, a network that keeps working when one part fails, and points at the child's extra beams. Florence after (W8.9f): which of the child's beams and levers kept things going.
   When the child's first answer is not the one meant, Florence gives the hint's sentence; after a second, she shows the one she meant. Nothing is counted and nothing blocks the way. The child's first answers are kept in the record.
3. **The reveal.** `reveal()` of the shared shell of the Mars chapter (`../../../mars-chapter/shell/rewards.js`) shows, exactly as Part 2 gives them: the completion postcard "The World's Slowest Conversation" with the picture described in `DIRECTION.md` section 9; the badge "Communications Engineer"; the career sentence "Network engineers design and maintain the connections that allow computers to communicate."; and, when the attempt that completed the mission made 75 or more Discovery Points, the golden Discovery Stamp landing on the same postcard and revealing the selected fact, word for word: "Even though radio signals travel at the speed of light, a message between Earth and Mars can take several minutes to arrive. Depending on how far apart the planets are, a question and its reply could take around forty minutes!" When fewer were made, the postcard and badge are shown without the stamp and the fact, and nothing is said about it. **If the shared rewards module does not exist when this level is built, the builder builds the stand-in that `BUILDER-RULES.md` section 10 specifies, in `game/reveal.js`.**
4. **The hand-over to Mars Mayor.** Back in the yard, a ringed bead arrives from the Base and a card stands up in Noor's hand with three small signs on its corner for crest, known route and second source. Noor's bubble (W8.10): the settlers have decided to build a city on the plain, it will need someone to decide for all of it, and the message asks for the child. It does not say that the city already stands. The button at the right end of the band (W8.12) leads to the Mars map, `../../world/index.html?from=signal`.

## Where the words wait, and which press is the next one

- Nothing moves on by itself.
- **The next press** is always the one button that moves on. No answer to a question ever has the turning outline.
- The discovery glass is hidden on every question screen, as the shared module requires.

## The record

Field `debrief`: `{ seen: true, answers: [first answer to each question, or null where it was left out or passed] }`.

## Sounds

The morning wind and the flag; the clipboard's flap; the shared modules' own sounds; one arriving bead's pings and its ring's small chime. Summer Sunday plays softly.

## The counts expected

Presses that only move on: 3. Decisions: up to 3 (the answers). Longest wait: 3 seconds (the stamp landing). First action within 5 seconds.

## The sample path for `play.mjs`

With the ready-made record and 80 Discovery Points: read the board; "Next"; answer the first prompt with the one meant; ask for a hint on the second and answer with another answer, then the one meant; answer the third with another answer twice, so that Florence shows hers; the reveal with the stamp and the fact; the hand-over; the Mars map. The `--again` path uses a record with 40 Discovery Points and checks that the postcard and badge show with no stamp, no fact and no word about them; a third run passes all three prompts with the shared button.

## Names for `?at=`

`board`, `q1`, `q1-hint`, `q2`, `q3`, `reveal`, `reveal-stamp`, `reveal-plain`, `hand-over`.

## What a builder must picture to prove it

At both sizes: the yard with every mark the child made; the board with its three cards; each prompt's sheet with its evidence and three answers whole on one screen and the prompt word for word; the hint; the reveal with and without the stamp, with every approved word whole; the hand-over card with its three signs.

## Finished when

- Every card and every piece of evidence is made from the record.
- The three prompts, the badge, the career sentence and the postcard fact are Part 2's words exactly.
- The stamp and the fact show only when the completing attempt made 75 or more, and nothing is said when they do not.
- No count or total appears anywhere.
- The whole closing can be passed in five presses and takes about 2 minutes when read.

## The three things most likely to go wrong

1. The third prompt's two pieces of evidence crowd the sheet. Draw the network and the lever board side by side at half the evidence area each, in strong line, with nothing else.
2. The board becomes a wall of sentences. One short sentence to a card, and the picture does the telling.
3. The hand-over reads as a new task. It is one card, two sentences and one button.
