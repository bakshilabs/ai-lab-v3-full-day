# Rescue Crew: words the builders found missing

This file lists sentences a child would read that the plan needs but that are not yet in `../WORDS-NEEDED.md`. The writer writes them; builders never do.

## From the shared place (the valley), 14 Dec 2026

No new sentences are needed. The valley draws no words of its own except figures on clocks and snow posts.

The discovery ledger in `../valley/discoveries.js` waits for sentences that the director already listed in `../WORDS-NEEDED.md`: W50 to W64 (why each discovery counts), W65 to W79 (the clue for each one) and W80 and W81 (the fact card's title and text). Until `WORDS-WRITTEN.md` exists, those sentences are empty in the ledger.

The cards sample (`../valley/cards-demo.html`) shows only words quoted from the level briefs.

## The Big Snow (levels/0-the-big-snow)

No new sentences are needed. Every sentence the level shows comes from its `BRIEF.md` or from `../WORDS-WRITTEN.md`, and the names of the five colours and the three badges are heard only (as labels for screen readers), as the brief names them.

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

## Resource Board (levels/3-resource-board)

Sentences the level needs that neither the brief nor WORDS-WRITTEN gives. Each place uses the nearest written sentence, or one made from the brief's own pattern, until the writer supplies one. In `level.js` the patterns are in `W` and marked `NEW-WORDS`.

1. What a person says when their piece cannot help at a place the brief does not name. The brief gives five sentences (Bo at Brook House, the truck at 3 Pine Row and the pavilion, Nurse Lin at the farm, Kofi at the bridge hill, Juno at the farm). Everywhere else the person says their piece's own underside line, for example Bo at the farm: "Clears roads." Needed: the plough at the farm and the school hall; the medic van at the bridge hill and the pavilion; Trundle at the farm; Scout at the school hall. A sentence for each would be truer than the underside line.
2. Juno's sentence when Scout is put on Brook House or the bridge hill, where Scout can only watch. The brief gives only the farm ("Scout can watch the roof, but it cannot shovel."); the level uses Scout's underside line, "Flies anywhere. Carries one small thing.", with the two buttons "Let Scout watch" and "Take Scout back".
3. The line under the model when nobody would wait. The brief gives the form "As it stands, the bridge hill and the farm will wait."; the level uses "As it stands, nobody will wait." The other forms are made from the brief's pattern with the place names joined by "and".
4. The facts when one place was helped or when nobody waits. The level uses "Helped this hour: 1 place." and "Still waiting: nobody." The other forms follow the brief's "Helped this hour: 3 places." and "Still waiting: the pavilion, with 3 children, and the farm.", with "Brook House, with 12 people", "the bridge hill, with 5 people", "3 Pine Row, with 1 person" and "the school hall".
5. Florence's result sentence for other results. The brief gives "Three places were helped. The three children at the pavilion and the farm are still waiting." The level makes the others from it, with "the twelve people at Brook House", "the five people on the bridge hill", "Mr Ade at 3 Pine Row" and "the school hall", and "Nobody is still waiting." when nobody is.
6. "Try the hour again" in the second hour. The brief's sentence begins "Let us go back to noon."; in the second hour the level leaves that part out and says "Your pieces are where you put them. This time the hour goes twice as fast."
7. The end, for results the brief's two examples do not cover: a tick in the second hour after a first hour that left people waiting (the level says only "Nobody waited twice."), and a second hour in which only the school hall is still waiting (the level says "Everyone has been reached now, and everyone is well. You can come back and try the hours again at any time.").
8. The first hour's Captain Ife bubble at "told" is said once for every waiting place together, not once for each place.

## Override Room (levels/4-override-room)

Sentences the level needs that neither the brief nor WORDS-WRITTEN gives. Each place uses the nearest written sentence, or one made from the brief's own pattern, until the writer supplies one. In `level.js` they are in `W` and `D` and marked `NEW-WORDS`.

1. What Florence says when the child names a link that is sound. The brief gives the clinic's link only ("That link is sound: the clinic's nurse rang ten minutes ago. ..."); every other sound link uses "That link is sound. Look for the report that is old, or that does not fit the others."
2. What Florence says when the child decides the second or third decision again. The brief gives only the bridge's "Let us go back to half past two. ..."; the others use "The slip and the notes are as they were. You may ask one question again."
3. The facts after each result. The level makes them from the brief's examples: "The medicine box arrived at 15:00, 10 minutes late.", "The heater fuel reached Brook House at 15:05, in time." (and "..., 5 minutes late." when late) and "The residents were in the warm school hall at 15:50."
4. Florence's "why" after the bridge when the plan was changed. The brief gives the sentence after "Go ahead"; after "Change it" the level uses only its second half, "Snow Post 4 was stuck at 2 centimetres, and Tally believed it." The lane and Brook House use the same sentence after either answer.
5. A caption for Brook House's round picture (Scout over Brook House). W48 and W49 give the bridge and Mill Lane; Brook House has none, so its picture opens without words.
6. Florence's first sentence for the second and third decisions. The brief gives "Tally has a recommendation, and it is very sure." for the first; the others use only "A recommendation stands on the reports under it. Click a link to see where it came from."

## Crisis Command (levels/5-crisis-command)

Sentences the level needs that neither the brief nor WORDS-WRITTEN gives. Each place uses the nearest written sentence, or one made from the brief's own pattern, until the writer supplies one. In `level.js` they are in `W` and marked `NEW-WORDS`.

1. What Florence says on entering a room. The level uses page 2's "Remember, Commander: go ahead, look first, or change it."
2. What Florence says after each kind of answer. The brief gives "The plough will go out when the quarter passes." (used for the two plough slips); every other answer uses page 4's "When you are ready, the button under the clock lets a quarter of an hour pass.", and at 17:00 "When you are ready, the button under the clock takes you up to the tower."
3. How many rooms have a slip, when it is not two: "One room has a slip from Tally. Click the room to go in." and "Three rooms have a slip from Tally. Click a room to go in." (made from page 3).
4. The warning before a quarter passes, for rooms other than the bays: "The slip in the Call Room has not been answered. ..." and "The slips in the Call Room and the Map Room have not been answered. You can let the time pass anyway, and they will wait." (made from the brief's sentence for the bays).
5. Captions for what a look brings back at the sound slips. The level shows the photograph without words.
6. Florence's result sentence for results the brief does not give. The level says "<Number> of the twelve went as they should." and adds the brief's Pop Harris sentence only when he waited until 16:30 because of the snowman. "Twelve of the twelve went as they should." needs better words.
7. Florence's sentence when a place is inspected, for the slips the brief gives no example for. The level repeats the result sentence. The bays' sentence "Everything in the bays agreed with Tally, and you let it go ahead. That was all it needed." is used for every sound slip, with the room's name in place of "the bays".
8. The names the door plates give to a screen reader: "the Call Room", "the vehicle bays", "the Map Room", "the drone deck".

## Lanterns on the Hill (levels/6-lanterns-on-the-hill)

Sentences the level needs that neither the brief nor WORDS-WRITTEN gives. Each place uses a sentence made from the brief's own pattern until the writer supplies one. In `level.js` they are in `W` or `F` and marked `NEW-WORDS`.

1. Florence's lead-in to the questions when only two or one of them are asked (a level was not played). The level changes "three" to "two" or "one" in the brief's sentence.
2. The day lines on the notes page in every form the record can give: the morning line with the place of the neighbour in the order or with the neighbour first, and the first-time lines for each level; the search, board, override and evening lines in their other forms.
3. The evening sentence with no looks at all, and with one look.
4. The ring-back sentence when the crew rang nobody back, or rang one person back.
5. The "what you did" numbers when one of them is zero (the level writes "none").
6. The sentence that links two answers when the child changed nothing, and when no link was named.
7. The second trade-off sentence (W15) when nobody waited.

## The joined game (game)

WORDS-WRITTEN.md gives the joined game "Valley map" (W1) and "Go to the world map" (W2). Every other sentence below was borrowed, word for word, from the joined game of Festival Frenzy or Power City, and waits for the writer. Each one is in `game/game.js` in the object `W`.

1. Florence's sentence on the valley map that names the next level: "Next is (level). Click its signboard."
2. Florence's sentence when the child clicks a signboard that is not open yet: "(level) comes first, so this signboard is not open yet."
3. Florence's sentence when every level is played: "Rescue Crew is finished. You can play any part again, and what you change will change the valley."
4. The ask before a new game and its two answers: "Start again from the beginning?", "Yes, start a new game", "No, keep my game"; and the corner button "Start a new game".
5. The corner buttons "World map", "Music on" and "Music off".
6. The last button of levels 0 to 5 inside the game: "Go on".
