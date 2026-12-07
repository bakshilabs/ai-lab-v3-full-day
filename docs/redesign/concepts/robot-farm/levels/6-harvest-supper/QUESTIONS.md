# Harvest Supper: choices made where the brief was silent

Each item below is a place where the brief did not say what to do. In each case I took the smallest step I could find and wrote it down here, so that the director can keep it or change it. None of these is a new activity or a change to the brief's words.

## The place and the camera

1. **The camera.** The shared supper camera made the people small and put the bright brazier in the near corner. I used two cameras of my own (`CAMS` in `scene.js`). The close camera sits low at the end of the table, so the faces are between 280 and 410 pixels tall at 1280x720 and the book lies on the table in front of them. The wide camera is used only for the teacher's question and the good night, so that the long table, the barn and the night sky can be seen.
2. **The brazier.** I moved the brazier from the near corner to the far side of the yard, at (-3, 0, -9), and softened its flames, so that it no longer glares. It is still lit and still answers the pointer.
3. **The moon.** I moved the moon and made it smaller, so that it shows above the barn in the close view and does not sit behind the book.
4. **A low stone wall.** I built a short yard wall in my own folder (`scene.js`) behind the table. Mog the cat, Pepper and Clover the goat are behind it. This keeps the background quiet behind the faces. The wall could be moved into the shared place later.
5. **The frame shape.** The scene uses the shared `farmScene` with `minAspect: 2.3`, so that the picture keeps its width on narrower screens.
6. **The lanterns.** I made the lantern glass a deeper orange (`#ff7a34`), because the brief's rule says only clickable things are yellow, and the shared lanterns looked close to the button yellow at night.

## The people, the robots and the animals

7. **Who sits where.** Mina and Joe sit on the left side and Kit and Nell on the right. Mina and Kit kneel on the benches so that their faces are at the height of the grown-ups' faces.
8. **Rosa.** Rosa stands at the far end of the table holding a mug, because she leaves to drive the truck. In the good night she waves, turns and walks off towards the truck. The brief says the truck leaves but does not say who drives it.
9. **Biscuit.** Biscuit lies at the near end of the table. In the good night he sits up, raises one ear, turns his head towards the woods and the river, and barks once.
10. **The truck.** The truck starts at x -64 on Farm Road, where it can be seen in the gap to the right of the barn, and drives 70 metres east over nine seconds. I gave it glow sprites (cream at the front, red at the back), so that its lights can be seen moving in the dark.

## The book and the first day and the last

11. **The sentences on each page.** The brief gives what each page shows but not the sentence at its top. I wrote one plain sentence for each robot that counts what the child gave it, for example "You gave Pip 10 examples of tomatoes and 3 photographs of apples." The sentences for the first day and the last follow the pattern "Pip sorted 8 of 12 tomatoes the first time, and 12 of 12 at the end." with two plainer forms when nothing changed. These are placeholders, like every word in the level.
12. **The two headings on the zoom card.** When the child clicks an example, the card shows the example as the child gave it and as the robot sees it, under the headings "Your example" and "Pip's eye" (or the other robot's name).
13. **The size of the pictures in the book.** The pictures start at 56 pixels on the page the brief calls large and 38 pixels elsewhere, and shrink step by step until every example fits on its page. A child who gave many examples sees smaller pictures, not a cut-off page.
14. **The book for the first day and the last.** This book is narrower and stands higher on the table, so it covers part of Joe's and Nell's faces while it is open. I chose this because the eight small pictures and four sentences need the height.
15. **Which mistakes are drawn.** In the small pictures of the first day and the last, the mistakes are ringed in a soft rose colour (tomatoes in the wrong crate, plants pulled by mistake, sick plants, apples in the wrong crate).

## The three puzzles

16. **The thought pictures.** The round thought above each robot is drawn live from the farm's own robot models, with a few props I made in my own folder (a cap of snow, a cabbage, a snowman, eggs, a nest, a lantern and a branch).
17. **The Skip button.** The brief gives the words "Skip this one" but not where the button sits. It sits in Florence's band, just before her words, so it never covers the photographs.
18. **Florence's words in step 2.** I took the brief's line for the book step as it stands, even though it reads as a short line rather than a full sentence of instruction.

## The good night

19. **The three job cards.** The cards hang in a row above the table, in the order the three people sit (Grandad Joe, Nell, Kit). They are cream with a wood border and are not yellow, because they are not buttons. When the pointer is on a card, the person it belongs to nods. I first stood the cards on the table in front of each person, but at the wide camera they covered each other and the faces.
20. **The sounds.** The page-turn, dealing, clapping, truck toot and bark sounds are made in my own folder (`night-sound.js`) from the shared sound set. I cannot hear them; the owner should listen.

## The Mission Debrief and Florence's three questions (7 December 2026)

21. **The three puzzles are replaced by the three questions.** The plan recommends this and the owner has not objected, so "New hens" and "Night" are no longer played. Their code stays in `level.js` behind `OLD_PUZZLES`, so they can be put back.
22. **Where Florence's debrief sentence is said.** The plan gives the sentence and the button "Florence's three questions" but the book is two steps. I put both in step 3 (the first day and the last), before the brief's own sentence, and left step 2's words as they were. When no level has a first day and a last to show, the brief's sentence about "the first time you tried" is left out, because it would not be true.
23. **The layout of step 3.** The rows of the first day and the last and two trade-off cards side by side did not fit under the corner chip at 1280x720 and 1024x768 with pictures of at least 180 pixels. I made the step-3 book one spread: "What happened" on the left page and "The important trade-off" on the right page, with "Mission Debrief" across the top. The book stands on the table and grows upwards; its small pictures shrink until it stays below the chip, but never so far that the sentence between them becomes narrower than 170 pixels.
24. **Words for the trade-off when a number is 0 or 1, or nothing changed.** The plan's pattern is "{first.wasted} were wasted" and "it spread to {first.spread} plants". I wrote "none were wasted", "1 was wasted", "it spread to no plants" and "it spread to 1 plant". When the first result and the last are the same, the second card ends "At the end it was the same." instead of "At the end: {last.spread} and {last.wasted}.", because the plan asks for the cards to say so plainly but gives no words.
25. **A level that was not played.** The plan's rule (a dashed card, and no personal part in Florence's sentence) replaces the brief's rule that a missing level uses ready-made values. It applies to each robot's page, to each row of the first day and the last, and to the trade-off. Opened by itself with nothing in the record, the level now shows every level as not played; `?record=sample` shows the ready-made record.
26. **Question 1's personal sentence.** "You did the same for Pip: Pip sorted {first} of 12 the first time, and {last} of 12 with more kinds of examples." is said only when Pip did better at the end, so that it never claims that more examples helped when the record does not show it.
27. **Words on the picture answers.** The plan's question 1 uses the brief's photographs, which had no words, but the shared picture answer needs words in its yellow bar. I took them from the brief's descriptions: "A snowman", "A cabbage with snow on it", "A cabbage in summer sun". The order of question 1's answers is the brief's; questions 2 and 3 use the plan's order.
28. **New pictures.** Question 2's three photographs (a lettuce pulled out beside its hole, a thistle pulled out, a thistle standing) and question 3's thought (Pip in the orchard before a violet apple, lamp blinking and a question mark on its face, which is how the farm robots show that they need help) are new, made in `thought.js` from the farm's own plants and robots. Question 2's evidence is the child's first field from Weed Hunt, drawn as in step 3, beside a portrait of Digby.
29. **"Question 1 of 3" on a night picture.** The plan asks for plain ink words, but ink cannot be read on the dark yard, so these words are cream with a soft dark shadow, under the corner chip. They are not yellow and have no button look.
30. **The evidence over the barn doors moves** to stay between the corner chip and the placeholder label, and moves down below them when there is not room between them.
31. **For the joined game (`robot-farm/game/`).** The closing's steps are now `open`, `book`, `firstlast`, `q1`, `q2`, `q3`, `question`, `night`; the button after the first day and the last is "Florence's three questions" (still `data-t="go"`), and the answers are `data-t="answer"` with `data-id` (for question 1 `snow-cabbage`, question 2 `crop-pulled`, question 3 `ask`), with "Next question" and "Go on" as `qsun`, the quiet "Go on" as `qquiet` and "Skip the questions" as `qskip` in `window.farm.targets`. The game's `play.mjs` (step 6) still waits for `puzzle1` and must be brought up to date by the game's builder. `book.js`'s `pages(rec)` still works as before for `game.js` (every level counts as played when no second argument is given). Nothing else in the game needs to change: the closing still writes `supper` and still sends `{ robotFarm: 'end' }` and `{ robotFarm: 'next' }`.
