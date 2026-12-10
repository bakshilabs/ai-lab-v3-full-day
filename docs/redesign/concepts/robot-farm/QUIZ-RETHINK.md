# Robot Farm: Florence's three questions, thought through again

This is a design plan, written on 10 December 2026 after the owner approved Eco Town's new questions and said: "yes, think through, revise, and update the questions in the other games". It follows `docs/redesign/QUIZ-RETHINK-BRIEF.md` and uses `docs/redesign/concepts/game/QUIZ-RETHINK.md` as its model.

It is not code and it is not final wording. Every sentence a child reads must be written by the Sonnet 5.5 writer. Words marked "draft" only show the meaning.

Three facts for the programmer before anything else.

- The record is `robotfarm.v1`. The fields used here are `table.first` and `table.last` (`right`, `wrong`, `asked`), `weeds.first` and `weeds.last` (`cropsPulled`), `weeds.tags` (`row`, `col`, `label`), `harvest.photos` (`apple`, `label`) and `harvest.last.right`. Whether a level was played comes from `played` in `debrief-record.js`, as now.
- The record holds the result of a child's first test as counts only. It does not hold which tomatoes or which plants went wrong the first time, and it does not hold the first book or the first tags. So questions 1 and 2 show a fixed scene from the level (the same one that the level's own brief uses as its example) and use the child's counts in Florence's reply. Neither question says "your tomato" or "your lettuce".
- The first harvest run is the same for every child (Pip uses Nell's August book, and gets 6 of 12 right), so question 3 shows exactly what every child who played New Season Harvest saw.

## 1. Judgment of the three questions as they are now

**Question 1 ("In winter, snow lies on the cabbages. Which photograph should go in Digby's book?") does not work.** The child never saw winter, snow or a cabbage in this game, so it is a made-up case and not something that happened. The snowman is a silly answer, and its own hint admits as much. The evidence beside it, Pip's page of tomatoes, has nothing to do with Digby or cabbages and does not help with the answer. Its idea is the heart of the game (a robot needs examples of what is new) and is kept, in the new question 3, where the child saw it happen.

**Question 2 ("Click the picture where Digby said 'weed' and was wrong") is a word puzzle, not a question about the field.** The three captions ("A crop that Digby pulled" and so on) settle it by themselves, so the child never needs the picture of their field, and nothing in it asks why Digby went wrong. The answers are not silly, and the ground (Weed Hunt, and a crop pulled by mistake) is right. Both are kept in the new question 2, and so is the name "false positive" in Florence's reply, because the owner's document asks for it.

**Question 3 ("Pip meets an apple that looks like nothing in its book. What should Pip do?") does not work as it stands.** The violet apple never appeared in the game, the question asks what a robot should do in general, and the picture of Pip with its lamp blinking and a question mark on its face gives the answer away. "Guess and carry on" is not an answer any child would choose. Its idea (when a robot is not sure, a person looks) is one of the four things the child should be able to say at the end, and it is kept in the new question 1, with evidence from the belt.

All three are replaced. The three subjects in the owner's document (when the robot should ask for help, a false positive, why varied examples matter) are all still there, each now asked about something that happened on the farm.

## 2. Three redesigned questions

Each question asks for a different kind of thinking: reading what happened to two tomatoes (question 1), seeing as the robot sees (question 2), and working out why something happened (question 3). They follow the order of the day: the barn in the morning, Long Field, and the orchard in autumn. Grandad Joe deals photographs for question 2 only; questions 1 and 3 have word buttons.

Florence's part (she shows what a robot saw; the child chooses the examples) is carried by her replies and is not asked.

### Question 1: Which tomato went wrong? (Training Table, three word buttons)

**What it is about and why it is worth asking.** On the belt Pip did two different things with tomatoes that its book did not cover. When Pip was sure, it put the tomato in a crate, and sometimes that crate was the wrong one. When Pip was not sure, it put the tomato on the plank "Ask Grandad Joe", and Grandad Joe put it right. The question shows one tomato of each kind and asks which one went wrong. It is worth asking because the tempting answer is the tomato Pip asked about: to a child, not knowing feels like failing. The evidence shows the opposite. Being sure is not the same as being right, and asking is never a mistake.

**Evidence at the left.** Two tomatoes from the first belt, side by side, each drawn large with `paintThing` (at least 100 pixels across), and under each a short column that reads from top to bottom.

- Left column: the red tomato with white mould (`b6` in `DATA.table.belt`). Under it, what Grandad Joe calls it (draft: "Grandad Joe says: rotten."). Then Pip's small portrait with a steady green lamp and the plain words (draft: "Pip was sure."). Then a crate with its wooden sign "Ripe" and the tomato in it.
- Right column: the half-ripe tomato (`b5`). Under it (draft: "Grandad Joe says: not ripe yet."). Then Pip's portrait with the pale blue lamp and the question mark, and the plain words (draft: "Pip was not sure, and asked."). Then the plank "Ask Grandad Joe" with an arrow from it to a crate with the sign "Not ripe yet" and the tomato in it, and the plain words (draft: "Grandad Joe put it here.").

The lamps are told apart by the question mark and by the words as well as by colour. **No ring, cross or tick is shown** until the answer Florence is looking for has been clicked. The words under the tomatoes are plain words with no outline, pill or box. The crate signs and the plank's sign are painted wood, as in the level, and are never yellow.

Where it comes from in the record: the scene is fixed (see the second fact at the top). The record gives only Florence's reply its numbers, from `table.first.wrong`, `table.first.asked` and `table.last.wrong`.

**When Training Table was not played.** The present sentence "You did not play Training Table this time." stands above the same two columns as plain words, and Florence's reply leaves out the part about the child.

**Answers.** Three word buttons, in this order, so that the answer Florence is looking for is not first.
1. The tomato that Pip asked about. (Tempting. The arrow and the "Not ripe yet" crate show that it ended in the right crate. Stored as `asked`.)
2. The tomato that Pip was sure about. (The one Florence is looking for: Grandad Joe calls it rotten, and it is in the Ripe crate. Stored as `sure`.)
3. Both of the tomatoes. (Ruled out by the same arrow. Stored as `both`.)

**The answer Florence is looking for** is answer 2. It follows from the fixed scene, so it may be written in.

**Florence asks** which tomato ended up in the wrong crate (draft: "Pip was sure about one tomato and asked Grandad Joe about the other. Which one ended up in the wrong crate?").

**Florence's reply** must say that Pip was sure and was still wrong, because a rotten tomato went in the Ripe crate; that when Pip was not sure it stopped and asked, and Grandad Joe put that tomato right; and that asking is never a mistake. Then one sentence from the record, in one of these forms.
- `first.wrong` above 0 and `first.asked` above 0 (draft: "The first time, Pip put {wrong} tomatoes in the wrong crate and asked Grandad Joe about {asked}.").
- `first.wrong` above 0 and `first.asked` is 0 (draft: "The first time, Pip put {wrong} tomatoes in the wrong crate and asked about none.").
- `first.wrong` is 0 and `first.asked` above 0 (draft: "The first time, Pip asked Grandad Joe about {asked} tomatoes and put none in the wrong crate.").
- Both are 0 (draft: "The first time, Pip sorted every tomato into the right crate.").
- When `last.wrong` is smaller than `first.wrong`, one more sentence (draft: "With the examples you chose after that, it was {last.wrong} at the end."). Each count needs its form for one ("1 tomato").
- Not played: no sentence from the record.

**The hint for the button (`clue`)** tells the child to look at what Grandad Joe calls each tomato, and then at the crate it is in. **After "the tomato that Pip asked about"**, the hint says that Grandad Joe looked at that tomato and put it in the right crate, and sends the child to the other tomato. **After "both"**, it says that one of the two is in the right crate, and asks the child to read each crate's sign.

**Movement after the right answer.** A thin red ring with its small cross appears round the mouldy tomato in the Ripe crate, and then a small tick appears beside the half-ripe tomato. Pip's lamp turns green and the family clap, as the reward does now.

### Question 2: Which tagged plant did Digby match it to? (Weed Hunt, three picture cards)

**What it is about and why it is worth asking.** This is the idea of the whole hour in one picture: a robot does not see a lettuce as a person does. To the child the muddy plant is plainly a lettuce. To Digby it is a brown shape, and Digby answers with the tagged plant that looks most like it. The child has to stop looking with their own eyes and look with Digby's. The tempting answer is the clean lettuce, because it is the same plant, and the round window on the screen rules it out. It is the match card of Weed Hunt turned into a question, and the mistake it shows (Digby says "weed" and it is a crop) is the false positive that the present question 2 was about.

**Evidence at the left.** Two pictures side by side.
- The muddy lettuce as a person sees it: `weedPlant('lettuce', 'mud')` painted with mud, with the plain words under it (draft: "A lettuce, covered in mud.").
- Digby's eye: the round window with the dark rim that every level uses, holding the 8 by 8 mosaic of that same plant in mud (`paintMosaic`, or `example(item, size, true)` with `cond: { mud: true }`), at least 180 pixels across, with the plain words under it (draft: "What Digby saw.").

Above them, when Weed Hunt was not played, the present sentence "You did not play Weed Hunt this time." as plain words.

Where it comes from in the record: the scene is fixed. The record gives Florence's reply its numbers, from `weeds.first.cropsPulled`, `weeds.last.cropsPulled`, and the number of tags in `weeds.tags` that stand in the mud and are labelled "Keep" (`weedOf(tag).zone === 'mud'`).

**Answers.** Three picture cards, dealt by Grandad Joe as now. Each is one tagged plant from the sunny end of the field, painted as a person sees it, with its tag planted beside it (the round green "Keep" tag or the square purple "Pull" tag). The cards do not show mosaics. In this order:
1. The lettuce in the sun, tagged "Keep". (Tempting: it is the same plant. It is green, and Digby saw brown. Stored as `lettuce`.)
2. The thistle, tagged "Pull". (A weed, so a child who reasons "Digby pulled it, so it matched a weed" will consider it. It is green and spiky. Stored as `thistle`.)
3. The dock, tagged "Pull". (The one Florence is looking for: the dock is brown, like the shape Digby saw. Stored as `dock`.)

The words on each card's bar name the plant and its tag in the same form (draft: "The lettuce, tagged Keep", "The thistle, tagged Pull", "The dock, tagged Pull").

**The answer Florence is looking for** is worked out from the game's own brain and not written in: the programmer gives `digby()` in `farm/brain.js` the muddy lettuce and these three tags, and the card of the example it chooses is the one. With the weights in the brief this is the dock (the dock differs by 3, the clean lettuce by 4, the thistle by 8).

**Florence asks** which tagged plant the muddy lettuce looked most like to Digby (draft: "With only these three tagged plants, Digby pulled up this muddy lettuce. Which tagged plant did it look most like to Digby?").

**Florence's reply** must say that to the child it is a lettuce, but to Digby it was a brown shape, and the closest tagged plant was the brown dock, which is a weed; that Digby said "weed" and it was a crop; and that this is called a false positive. It carries Florence's part once (draft: "I showed you what Digby saw, and you chose the tags."). Then one sentence from the record, in one of these forms.
- `first.cropsPulled` above 0 and `last.cropsPulled` smaller, with at least one muddy "Keep" tag (draft: "The first time, Digby pulled up {n} crops by mistake. You gave Digby tags from the mud, and at the end it pulled up {m}.").
- The same, with no muddy "Keep" tag: the same sentence without "You gave Digby tags from the mud" (draft: "The first time, Digby pulled up {n} crops by mistake, and at the end it pulled up {m}.").
- `first.cropsPulled` above 0 and `last.cropsPulled` the same or larger (draft: "The first time, Digby pulled up {n} crops by mistake, and {m} at the end."). Nothing more is said, and nothing tells the child off.
- `first.cropsPulled` is 0 (the present sentence, kept: "Your tags kept Digby from doing that.").
- Not played: no sentence from the record.

**The hint for the button (`clue`)** reminds the child that Digby does not see a lettuce, and sends them to the round window to see what colour Digby saw. **After the lettuce card**, the hint says that to a person both are lettuces, but that card's lettuce is green and Digby saw brown. **After the thistle card**, it says that the thistle is a weed, but it is green and spiky, and asks which tagged plant is brown.

**Movement after the right answer.** A second round window appears beside Digby's eye, showing the dock as Digby sees it, and a line joins the two windows, with the plain words of the match card under them ("What Digby saw" and "Its closest example"). Digby's lamp turns green and the family clap.

**One thing the programmer must check in pictures.** The question rests on the dock looking plainly brown beside the brown mosaic, and on the clean lettuce and the thistle looking plainly green. If the dock's painting reads as green or olive at card size, the programmer stops and reports it, and does not choose another plant.

### Question 3: Why did Pip throw away the red apples in the shadow? (New Season Harvest, three word buttons)

**What it is about and why it is worth asking.** This is the teacher's question for the hour, asked about one thing the child watched: Pip picked the red apples in the sun and threw the red apples in the shadow on the compost heap, where Clover ate them. The same robot, the same book and the same kind of apple had two different ends, and only the light was different. The child has to work out why. Both other answers are things a child really thinks (the book lacked something; the robot got worse), and both are ruled out by what is on the screen. It replaces the winter cabbages with the season the child truly saw change.

**Evidence at the left.** Three parts, from the first harvest run.
- At the top, Pip's apple book from August: its six pages (`DATA.harvest.august`) painted small in one row under their three labels, "Ripe" (two red apples), "Not ripe yet" (two green apples) and "Rotten" (two brown apples). The two red pages must be easy to see, because one answer rests on them.
- Under it, a row with the plain words (draft: "In the sun"): one red apple as a person sees it, a small round window with what Pip saw (red), and Pip's crate with the red apples in it.
- Under that, a row with the plain words (draft: "In the shadow"): one red apple in the blue evening shadow as a person sees it (still plainly red), a small round window with what Pip saw (dark), and the compost heap with the apple on it.

No marks are needed and none is shown. Where it comes from in the record: the scene is the first run that every child who played the level saw. The record gives Florence's reply its part, from `harvest.photos` and `harvest.last.right`.

**When New Season Harvest was not played.** "You did not play New Season Harvest this time." stands above the same evidence as plain words, and Florence's reply leaves out the part about the child.

**Answers.** Three word buttons, in this order.
1. In the shadow, the apples looked dark to Pip. (The one Florence is looking for, from the two round windows. Stored as `dark`.)
2. Pip's book had no red apples in it. (Tempting, because it is true of the russets and the greenings. The book on the screen has two red apples. Stored as `no-red`.)
3. Pip had forgotten its examples. (Tempting, because Pip sorted so well in summer. Pip picked the red apples in the sun, so it had forgotten nothing. Stored as `forgot`.)

**The answer Florence is looking for** is answer 1. The programmer confirms it with the brain (a red apple seen as dark, against the August book, is matched to the brown wrinkled rotten apple) and reports if that ever fails.

**Florence asks** why Pip threw away the red apples in the shadow (draft: "Pip picked the red apples in the sun, and threw away the red apples in the shadow. Why?").

**Florence's reply** must say that Pip picked the red apples in the sun, so Pip had not forgotten anything; that in the long evening shadow a red apple looks dark to Pip, and the closest example in its book was a brown, rotten apple; and that Pip's examples all came from August, when there were no long shadows, so Pip needed examples of how the farm looks now. Then one part from the record, in one of these forms.
- `harvest.photos` holds a red apple in shadow labelled "Ripe" (an entry whose apple in `DATA.harvest.photos` has `kind: 'red'` and `shadow: true`) (draft: "I showed you what Pip saw, and you took a photograph of a red apple in the shadow. At the end, Pip got {last.right} of 12 apples right.").
- It holds photographs, but none of those (draft: "You took {k} photographs. None was of a red apple in the shadow, so Pip's book still has no example of one. At the end, Pip got {last.right} of 12 apples right."). This uses the level's own way of saying it, and does not tell the child off.
- It holds no photographs (draft: "At the end, Pip got {last.right} of 12 apples right.").
- Not played: no part from the record.

**The hint for the button (`clue`)** sends the child to the two round windows, which show what Pip saw in the sun and in the shadow. **After "no red apples in the book"**, the hint says to look at Pip's book, where two pages are red apples, and that Pip picked the red apples in the sun. **After "forgotten its examples"**, it says that Pip picked every red apple in the sun, and asks what was different about the ones it threw away.

**Movement after the right answer.** A line runs from the dark round window up to the brown rotten apple in the book, and that page hops once, with the plain words "Its closest example" beside it. Pip's lamp turns green and the family clap.

### How the three sit together

Question 1 is the gentlest and comes first, because the band also holds Florence's opening words. Question 2 is the picture question, with Grandad Joe dealing the cards, and sits in the middle as the liveliest moment. Question 3 is the hardest and is the one the teacher will ask the class afterwards. The answers Florence is looking for are second, third and first. A child whose robots still made mistakes at the end is told the counts in the level's own plain way, and nothing is said about being right or wrong in the game.

## 3. Florence's opening words and the rest of the question screens

**Opening words.** `QW.lead` in `quiz.js` still says "If you are not sure, I will give you a hint." It should become Eco Town's sentence, as it stands: I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.

**The hint button.** It is already built into the shared code. In this game two of the three present hints are functions of the answer clicked, so the button shows only the general sentence. Each new question gives a `clue` of its own, so the button always shows a hint about that question. `ask()` in `quiz.js` does not yet hand `clue` to the shared code, and must.

**Other changes on these screens.**
- The round thought-picture (the snowy field, and Pip before the violet apple) is no longer used by any question. Its code stays in `thought.js`, unused, like the three puzzles before it.
- Questions 1 and 3 have more evidence than the present ones, and both have word buttons, so their evidence stands at the left and the buttons at the right, as question 3 does now. The evidence may take up to about 560 pixels of width and 400 of height; the programmer checks in pictures at 1280 by 720 and 1366 by 768 that it covers neither the corner button nor Florence's band, and that every word in it can be read.
- Florence's replies are longer than now. They are given to the shared code as a list of short paragraphs, not as one long sentence, and the programmer checks in pictures that the band holds them.
- "Thank you. Those were my three questions." stays as it is.

## 4. What needs writing and what needs building

### For the writer (Sonnet 5.5, with `tools/text/prompt.md` and the owner's word rules)

Florence is never wrong; the mistakes belong to Pip and Digby. No sentence tells the child off. Say "click" and "press". Every count needs its form for one and for none.

Opening:
1. Nothing to write. Florence's opening words are Eco Town's sentence, as given in section 3.

Question 1 (Training Table):
2. The question: Pip was sure about one tomato and asked Grandad Joe about the other; which one ended up in the wrong crate.
3. Three answers of the same form: the tomato that Pip asked about; the tomato that Pip was sure about; both of the tomatoes.
4. The five short labels of the evidence: what Grandad Joe calls the mouldy tomato (rotten); what he calls the half-ripe tomato (not ripe yet); "Pip was sure."; "Pip was not sure, and asked."; "Grandad Joe put it here."
5. The reply: Pip was sure and still wrong, a rotten tomato went in the Ripe crate; when Pip was not sure it stopped and asked, and Grandad Joe put that tomato right; asking is never a mistake.
6. The sentence from the record that follows the reply, in four forms: {wrong} in the wrong crate and asked about {asked}; {wrong} in the wrong crate and asked about none; asked about {asked} and none in the wrong crate; every tomato in the right crate.
7. The extra sentence when the last result was better: with the examples the child chose after that, {last.wrong} at the end.
8. The hint for the button: look at what Grandad Joe calls each tomato, and then at the crate it is in.
9. Two hints after another answer: after "asked about", Grandad Joe looked at that one and put it in the right crate, so look at the other; after "both", one of them is in the right crate, so read each crate's sign.

Question 2 (Weed Hunt):
10. The question: with only these three tagged plants, Digby pulled up this muddy lettuce; which tagged plant did it look most like to Digby.
11. The words on the three cards, in one form: the lettuce, tagged Keep; the thistle, tagged Pull; the dock, tagged Pull.
12. The labels of the evidence: "A lettuce, covered in mud."; "What Digby saw."; "Its closest example."
13. The reply: to you it is a lettuce, to Digby it was a brown shape, and the closest tagged plant was the brown dock, a weed; Digby said "weed" and it was a crop; that is called a false positive; "I showed you what Digby saw, and you chose the tags."
14. The sentence from the record, in four forms: {n} crops by mistake the first time, tags from the mud, {m} at the end; the same without the tags from the mud; {n} the first time and {m} at the end, when it did not get better; "Your tags kept Digby from doing that." (kept as it is).
15. The hint for the button: Digby does not see a lettuce; look at the round window to see what colour Digby saw.
16. Two hints after another card: after the lettuce, to you both are lettuces, but this one is green and Digby saw brown; after the thistle, it is a weed, but it is green and spiky, so which tagged plant is brown.

Question 3 (New Season Harvest):
17. The question: Pip picked the red apples in the sun and threw away the red apples in the shadow; why.
18. Three answers of the same form and length: in the shadow, the apples looked dark to Pip; Pip's book had no red apples in it; Pip had forgotten its examples.
19. The two labels of the evidence: "In the sun" and "In the shadow".
20. The reply: Pip picked the red apples in the sun, so it had forgotten nothing; in the long evening shadow a red apple looks dark to Pip, and the closest example in its book was a brown, rotten apple; Pip's examples all came from August, when there were no long shadows, so Pip needed examples of how the farm looks now.
21. The part from the record, in three forms: "I showed you what Pip saw, and you took a photograph of a red apple in the shadow", then {last.right} of 12 at the end; {k} photographs, none of a red apple in the shadow, so Pip's book still has no example of one, then {last.right} of 12; only {last.right} of 12 at the end.
22. The hint for the button: look at the two round windows, which show what Pip saw in the sun and in the shadow.
23. Two hints after another answer: after "no red apples", look at Pip's book, two pages are red apples, and Pip picked the red apples in the sun; after "forgotten", Pip picked every red apple in the sun, so what was different about the ones it threw away.

The sentences "You did not play {level} this time." and "Thank you. Those were my three questions." stay as they are.

### For the programmer

The shared `docs/redesign/concepts/debrief/debrief.js` and `debrief.css` are not changed. All paths below are under `docs/redesign/concepts/robot-farm/`.

In `levels/6-harvest-supper/quiz.js`:
1. `QW.lead` becomes Eco Town's sentence from section 3, word for word.
2. `questions(rec, played)` is rewritten to give the three questions above, with the writer's words. Each question gives `robot` (`pip`, `digby`, `pip`), `kind` (`words`, `pictures`, `words`), `ids` (`['asked', 'sure', 'both']`, `['lettuce', 'thistle', 'dock']`, `['dark', 'no-red', 'forgot']`), `ask`, `answers`, `right`, `yes`, `hint` (a function of the answer clicked), `clue` (a string), `evidence` and its movement. No question gives `T` or `scene`.
3. `ask()` hands `clue: q.clue` to the shared `question()`, and hands `yes` as a list of paragraphs. The movement of the evidence is each question's own (item 7), in place of the hop of the thought-picture.
4. Three new builders of evidence replace `pipPage` and `field`: the two tomatoes with their columns (question 1), the muddy lettuce beside Digby's eye (question 2), and the August book over the two rows "In the sun" and "In the shadow" (question 3). They use `paintThing`, `paintMosaic` and `example` from `paint.js` and `farm/produce.js`, `portrait` from `thought.js`, and the data in `farm/brain.js` (`DATA.table.belt` items `b6` and `b5`, `weedPlant('lettuce', 'mud')`, `DATA.harvest.august`, a red apple of `DATA.harvest.row` with and without `shadow`). A level not played puts `notPlayed(...)` above the same evidence as plain words (not the dashed card in place of it).
5. Question 2's three answer cards are painted from the plants themselves (the sunny lettuce, the sunny thistle and the sunny dock, as the book's pages paint them) with the tag beside each, in place of `photo(id, …)`. Grandad Joe still deals them. Its `right` is worked out by giving `digby()` the muddy lettuce and the three tags; question 3's answer is confirmed with `decide()` against the August book. If either gives a different result from this plan, stop and report.
6. Florence's replies choose their variant from the record exactly as section 2 lists them, and say nothing from the record for a level not played. Counts use forms for one and for none.
7. The movements: question 1, the ring with its cross round the mouldy tomato and then the tick beside the half-ripe one (both in the page from the start and hidden until then); question 2, the second round window with the dock as Digby sees it, the joining line and the two labels; question 3, the line from the dark window to the brown rotten page, which hops, and the label "Its closest example". The reward (the robot's lamp, the clap) stays.
8. The file's opening comment is brought up to date: the sentences are the writer's, not placeholders from the plan.

In `levels/6-harvest-supper/supper.css`:
9. The layout of the three kinds of evidence, with questions 1 and 3 at the left like the present question 3 (`place()` in `quiz.js` already treats `rf-q3` this way and must treat `rf-q1` the same). The labels, the hidden and revealed marks, the joining lines and the round windows have no yellow fill, and the labels have no outline, pill or box, because none can be pressed. The round windows keep the dark rim of the robot's eye.

In `levels/6-harvest-supper/level.js`:
10. Nothing in how the answers are stored changes. Check only that nothing there reads the old ids of the answers; the three old puzzles and their ids stay as they are, unused.

In the play and picture scripts (`levels/6-harvest-supper/debrief.mjs` and `game/play.mjs`; `play.mjs` and `mouse.mjs` in the level's folder drive the old puzzles and are left alone):
11. The answers pressed and the records expected use the new ids (for example `sure`, `dock`, `dark` for the answers Florence is looking for).

Pictures to make and look at, at 1280 by 720 and 1366 by 768, for `?record=sample`, `?record=poor` and `?record=none`:
12. Each question as asked, with the hint showing, after each other answer, and after the answer Florence is looking for, including the movement at its end. In them, check that the dock looks brown (question 2), that the shadowed apple looks red to a person and dark in Pip's window (question 3), that the mould can be seen on the tomato (question 1), that no mark shows early in question 1, and that the band holds each reply and the hint button.

Afterwards `docs/redesign/DEBRIEF-AND-QUIZ.md` needs its table of Robot Farm's questions brought into line with this plan. That is for the main session; this plan changes no other file.
