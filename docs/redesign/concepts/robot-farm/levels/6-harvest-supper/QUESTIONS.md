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
