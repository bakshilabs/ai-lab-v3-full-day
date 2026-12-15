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
- Missing: Wren's words about Bo going to the Pixel Tent "for the fifth time" in step 13. The level shows Bo running and nobody speaks.
