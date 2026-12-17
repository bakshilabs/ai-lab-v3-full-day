# Festival Frenzy: words the shared ground still needs

The builder of the shared ground wrote no sentence that a child reads. These are the words the ground uses or waits for.

## Words the ground waits for

- **W40**, the fact card's title (three to six words), for `card.title` in `ground/discoveries.js`. The card's text is the finale brief's own text, word for word, and is already in the file.
- **W55 to W69**, the sentence on the slip of each of the fifteen discoveries, for `why` in `ground/discoveries.js`.
- **W70 to W84**, the clue in the book for each of the fifteen discoveries, for `clue` in `ground/discoveries.js`.

`../WORDS-NEEDED.md` says what each of these must tell. Until they arrive the fields are empty.

## Words the ground draws, all taken from the plan

- The gate arch says "Festival Frenzy".
- Each attraction's sign carries its name from the plan without the leading "the": Main Stage, Drum Circle, Little Stage, Ukulele Tree, Pixel Tent, Maze of Mirrors, Giant Chess, Robot Race, Pizza Wheel, Noodle Cart, Ice Lolly Lab, Fruit Kebab Bar, Goal Wall, Climbing Wall, Skipping Square, Hoop Lane, Pottery Wheel, Badge Bench, Kite Workshop and Paint Wall. Whether the signs keep "the" is a question in `../QUESTIONS.md`.
- The why card's two headings are "What Tip counted" and "What Tip picked", and its picked side shows the attraction's name from the plan.
- The digital clocks on the Lookout and on the City Streets clock tower show the time in figures, and the stopwatch on the fact card's picture reads "00:02".

## Pick the Line-up: sentences the level makes from the jars, in the brief's pattern

The brief gives these only as examples. The level fills them in from the jars, and these are the forms it can show that the brief does not give word for word. Each is in `levels/1-swipe-the-line-up/level.js` (S5, S8, S10, S10no and S12). The writer may want to confirm or replace them.

- Step 8 with three or more kinds "for you": "{Kind} has {n} marbles, {kind} has {n} and {kind} has {n}. All of them are full enough, so Tip picks {kind}, {kind} and {kind} in turn."
- Step 8 with every jar empty: the level shows step 5's sentence "You sent every act away, so Tip still knows nothing about you."
- Step 10, a token that was "Watch again" or "stayed" of another kind: "One marble went into the {kind} jar. It did not fill the {kind} jar. Try another."
- Step 10, a "More like this" token of another kind: "Two marbles went into the {kind} jar. It did not fill the {kind} jar. Try another."
- Step 10, a "Not for me" token on a jar that was already empty: "That jar was already empty, so nothing changed. It did not fill the {kind} jar. Try another."
- Step 12 with every jar empty: "You sent every act away, so Tip still knows nothing about you. Three visitors are waiting, and each of them is different."
- Step 12 with more than one kind "for you": "Tip has learned what you do, and it picked {kind} and {kind} for you. Three visitors are waiting, and each of them is different."
- The word over Marlo's shelf in step 10 is his name, "Marlo", because the brief names no label for it.

## For You Festival: sentences the level makes in the brief's pattern

The brief gives these only as examples. The level fills them in from the results (`levels/2-for-you-festival/words.js`), and `words-check.mjs` shows that the brief's own examples come out word for word. These are the forms it can show that the brief does not give word for word. The writer may want to confirm or replace them.

- Step 4 for other results (the level shows only the Top Four, so the brief's sentence is the one shown).
- Step 6, a why card when one kind is "for you" and it is not Wren's games jar from the morning: "{Name}'s {kind} jar has {n} marbles. So Tip picked only {kind}. Tip does not count how far it is to walk." Tariq's is "Tariq's sport jar has 6 marbles. So Tip picked only sport. Tip does not count how far it is to walk."
- Step 6 with three kinds "for you": "{Name}'s {kind} jar has {n} marbles and her {kind} jar has {n} and her {kind} jar has {n}. So Tip picked {kind}, {kind} and {kind} in turn. Tip does not count how far it is to walk."
- Step 6 with every jar empty: "{Name}'s jars are empty."
- Step 7 during a walk: "This is a long way for {Name}." when the visitor will sit down; "{Name} is looking at {attraction} as {she/he} goes by." when the route passes the place they wish for; otherwise the brief's "Watch their faces at each stop."
- Step 9: "I never got to {attraction}. My feet gave up." and "I wish I had seen {attraction}." with any attraction.
- Step 11 when a kind's jar rose but no new kind became "for you": "Tip learned that {Name} likes {kind}, because {she/he} smiled at {attraction}." followed, when it fits, by "But Tip still knows nothing about {kind}, because {she/he} has not been there."
- Step 11 when nothing changed: "{Name}'s jars did not change."
- Step 13 when two or three visitors still sit down: "Each of them has a route now. Ines and Wren still have to sit down before the end. You can come back and change it."
- Step 13 when nobody sits down but someone has fewer than 10 smiles: "Each of them has a route now. You can come back and change it."
- Supplied (proud plan, round 1): Wren's words about Bo going to the Pixel Tent in step 13 are P4-2 in `../WORDS-WRITTEN.md`, shown in a bubble beside Wren in the last picture. (It was missing before.)

## The Bubble: sentences the level makes in the brief's pattern

The brief gives these only as examples. The level fills them in from the hour (`levels/3-the-bubble/words.js`), and `words-check.mjs` shows that the brief's own examples come out word for word. These are the forms it can show that the brief does not give word for word, and two sentences it needs that the brief does not give at all. The writer may want to confirm or replace them.

- Step 2, a place's card for each of the four places: "{The place}. Bo's {kind} jar is empty, so Tip has never shown him this." and, for food, "{The place}. Bo's food jar has 1 marble, far fewer than his games jar, so Tip does not show him this." (the brief gives the Climbing Wall and the Pizza Wheel).
- Step 7 when a new favourite is found: "Bo got {n} smiles of 24. He still had {number word} game tent(s), and he found {the place}, which he loves."
- Supplied (proud plan, round 1): the step 7 sentence for an hour in which something new was tried and nothing new was loved is P4-3a in `../WORDS-WRITTEN.md`. (It was missing before.)
- Step 8, a why card for a game tent: "This was the {first to eighth} game tent. Tip picked it because the games jar is full." followed, from the third game tent on, by "Bo has had enough of games for now, and Tip does not count that."
- Step 9, when Tip's jar for a kind gains its first marbles: "Tip has put marbles in Bo's {kind} jar. It could only learn that because you let {kind} in."
- Supplied (proud plan, round 1): the step 11 closing sentence for a bubble with a window in which nothing new was loved is P4-3b in `../WORDS-WRITTEN.md`. (It was missing before.)
- After "Change the bubble and try again", Florence's standing sentence is the window sentence ("Now turn the wheel...") when a window is open, and the step 1 standing sentence ("Click the pale places outside...") when none is.

## For You Festival: found in the handover pass (15 December 2026)

- Missing, step 5: a sentence for Florence's band while "Ask Tip for a route for each of them" waits, after the Top Four result's "Next". The band was empty there. The level now keeps the Top Four result sentence on show until the writer gives one.

## Fake Out!: sentences the level makes in the brief's pattern, and sentences still missing

The level fills these in from the result (`levels/5-fake-out/words.js`), and `words-check.mjs` shows that the brief's own three examples come out word for word. The writer may want to confirm or replace them.

- Step 12, a notice with proof from two or more sources after a boosted start: "{n} people set off, because Tip went on boosting the clip while you checked. All but {m} turned back."
- Step 12, a notice with proof from one source: "{n} people set off. Your notice had proof from one source. {m} still believed the clip." (with the boosted first sentence when more than 40 set off).
- Step 12, a notice without proof that is not "Watched 9,400 times" alone: "{n} people set off. Your notice had no proof from a source, which gave them no reason to change their minds. {m} still believed the clip."
- Step 12, a notice that says the clip is true: "{n} people set off. Your notice said the clip was true. {m} still believed it and walked to the Boathouse Stage."
- Step 14, row 2: "You made this rule for the Big Board. To change it, play Go Viral! again." (made in the pattern of the row 1 sentence) and the row's words "Tip speaks at {Loud, Normal or Quiet}" (the brief gives "Tip speaks at Normal").
- Missing, step 4: words for the "Stop here" button while the clip is held, to play it on. The button keeps "Stop here" and shows that it is held by its pressed look.
- Missing, step 15: a sentence for Florence's band while the three moments of the last hour play. The band keeps the step 14 sentence.
- Missing, step 10: a sentence for the second and later times the notice is brought forward. The level repeats the notice page's sentence ("Put up to three cards on the notice...").

## The joined game (game/game.js): sentences and button names it needs that no plan of this game gives (16 December 2026)

The builder of the joined game wrote no sentence. Each place below works now with the nearest written words, borrowed from another joined game or from this game's own briefs, and the writer may want to give this game its own.

- **Florence on the home view, when a level is next:** "Next is {level}. Click its banner." Borrowed from Impossible Inventions' joined game, where the levels also have banners. `{level}` is the level's own name, for example "Pick the Line-up".
- **Florence on the home view, after a click on a banner that is not open yet:** "{level} comes first, so this banner is not open yet." Borrowed from Impossible Inventions in the same way. It stays for 3.5 seconds and then the sentence above comes back.
- **Florence on the home view when the finale has been played:** the finale brief's own sentence, "Festival Frenzy is finished. You can play any part again, and what you change will change the festival." (not borrowed).
- **The last button of levels 0 to 5 inside the game** (the words given by `?next=`): "Go on", the finale's own button name, until the writer gives a name that says the child goes back to the festival ground (Power City uses "Back to the city map", Operation Surprise "Back to the map of the house").
- **The finale's last button inside the game:** W42, "To the world map" (not borrowed).
- **The small buttons of the home view and the question before a new game:** "Start a new game", "Start again from the beginning?", "Yes, start a new game", "No, keep my game", "Music on", "Music off", and "World map" beside the round globe button. These are the words every other joined game uses.
- **Nothing is written beside the round map button inside a level** (other games write the name of their map there, for example "Yard map"), because this game has no name for its home view. The writer may give one.

## The finale: sentences the level makes in the brief's pattern

The level fills these in from the record (`levels/6-finale/words.js`), and `words-check.mjs` shows that the brief's own examples come out word for word. The writer may want to confirm or replace them.

- "What you did" and the second page, singular forms the brief does not give: "You posted a notice with proof from 1 source, and all but {n} people turned back." and "You changed the Big Board 1 time, and in the end ...".
- The trade-off card when the wheel was left at "none new": "For Bo, you chose none new." (made from the wheel's own words in The Bubble).
- Question 2's evidence: "Ines’s smiles: {n} of 24", made in the pattern of "Bo’s smiles: 18 of 24".
- Florence's plans on the second page are shown as a table whose row names are the count words of Go Viral! without their numbers ("Outside the ropes", "Fans who missed Luna Loop", "Places with nobody watching").

## The discovery book (seen in the cloud copy, 16 December 2026)

- **The title of the discovery book and the name of its one button that closes it** are missing from this game. The shared module shows "[placeholder: the title of the discovery book]" and "[placeholder: close the book]" to the child when "My discoveries" is opened. The other games give them in the `words` of their ledger of discoveries (for this game, `ground/discoveries.js`). The writer's words are needed; no builder wrote any.


## Proud plan, round 1 (16 December 2026)

- Fake Out!, the last result: Florence's band now holds the writer's one sentence (P4-1 in `../WORDS-WRITTEN.md`) after the rule "Boost it straight away". After "Pause it and ask the crew to check" that sentence would not be true, so the band keeps the three lines; a summing-up sentence for that hour is still missing (`../QUESTIONS.md`, item 121).