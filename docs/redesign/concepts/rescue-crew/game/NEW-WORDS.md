# Rescue Crew: words the builders found missing

This file lists sentences a child would read that the plan needs but that are not yet in `../WORDS-NEEDED.md`. The writer writes them; builders never do.

## From the shared place (the valley), 14 Dec 2026

No new sentences are needed. The valley draws no words of its own except figures on clocks and snow posts.

The discovery ledger in `../valley/discoveries.js` waits for sentences that the director already listed in `../WORDS-NEEDED.md`: W50 to W64 (why each discovery counts), W65 to W79 (the clue for each one) and W80 and W81 (the fact card's title and text). Until `WORDS-WRITTEN.md` exists, those sentences are empty in the ledger.

The cards sample (`../valley/cards-demo.html`) shows only words quoted from the level briefs.

## Triage Desk (levels/1-triage-desk)

The discovery ledger's sentences are now filled: `../valley/discoveries.js` copies W50 to W81 word for word from `../WORDS-WRITTEN.md` (done by the Triage Desk builder, which finished this open item of the shared valley).

Sentences the level needs that neither the brief nor WORDS-WRITTEN gives. Each place uses the nearest written sentence until the writer supplies one.

1. The question-marks warning when only one card has question marks. The brief gives only the form with "Two". The level uses: "One of your cards still has question marks. You can send the crew anyway, or ring someone back first, if Sam has a call left." (made by changing "Two of ... have" to "One of ... has").
2. The facts card for Mr Ade in each of his three outcomes. The brief gives only the neighbour's form ("Mr Ade: a neighbour got there first, at 9:05. That was too close."). The level also uses "Mr Ade: reached at 8:20. A fresh battery is fitted with time to spare." and "Mr Ade: reached at 9:00, just in time, with ten minutes left."
3. The small words under the Brook House facts card for each state ("warm enough", "chilly: everyone is in coats", "cold: everyone is wrapped in blankets with hot water bottles"). These are made from the brief's description of the states.
4. Florence's result sentence for every order. The level makes it from the brief's single example: "The crew reached <place> first, at <time>. Mr Ade and Brook House could not wait, and they were reached <nth> and <nth>."
5. The "look closer" sentence for Brook House, the school bus, the tree and the barn roof. The brief gives sentences only for 3 Pine Row and Mr Finch's car; for the other four, Florence's words stay as they were.
6. What Sam says when a token is dropped on a card with no question marks other than the tree. The level uses W7 ("Nothing happens there, but you can click a token or a card.").
7. The school bus facts line when the bus is reached fifth or sixth: "The school bus: The children have sung every song they know." The second half is from the brief; the joining is the builder's.

## Search Drone (levels/2-search-drone)

Sentences the level needs that neither the brief nor WORDS-WRITTEN gives. Each place uses the nearest written sentence, or one made from the brief's own pattern or description, until the writer supplies one. In `level.js` each is marked `NEW-WORDS`.

1. What a trip found and what it cost, for marks 4 and 5. The brief gives marks 1 and 2. The level uses "The team found Jas and Ravi with their sledge. That trip took 20 minutes." and "The team found warm water steaming out of a pipe, with a heron standing beside it. That trip took 20 minutes."
2. The line of words under a photograph. The brief gives only mark 1 in the camera picture. The level makes the camera captions of marks 2 to 5 and the heat captions of all five marks from the brief's descriptions of the marks (for example "Mark 2: three deer under the firs." and "Mark 3: a soft glow at the chimney and a faint glow behind one window.").
3. The wasted-trips fact when no trip or more than one trip was wasted. The brief gives only the form with 1. The level uses "The sled team made 0 trips that were not needed." and "The sled team made 2 trips that were not needed." (the number changes). The 0 form in particular should be written properly.
4. Florence's result sentence when no trip was wasted ("The team went straight to the hut. The family were reached at 10:35.") and when two or more were ("The team went to the scarecrows, then to the deer first, and then to the hut. ..."). The brief gives only the form with one wasted trip.
5. The "look closer" sentences for marks 2 and 5. The brief gives sentences for marks 1, 3 and 4 only; for marks 2 and 5 nothing is shown when the child opens the stop.
6. Juno's battery swap. The brief says the swap costs 20 minutes but gives no sentence, so the level plays only a sound (a radio click and a clunk) and the battery fills again; the clock on Juno's tablet moves on by 20 minutes.
