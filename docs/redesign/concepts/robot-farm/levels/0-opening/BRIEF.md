# Level 0, the opening: "A robot that has never seen a tomato"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 4 minutes. Port 8841.

## What this level is for

It brings the child from Sky Routes to the farm, lets them meet Pip, and gives them the whole idea of the hour as a joke they cause with their own hand in the first minute: a robot shown one tomato decides that the dog's red ball is a tomato too.

## Place, camera, time and light

- **The journey.** The world map of twelve games with Eco Town, City Streets and Sky Routes finished, then the 12-second flight described in section 6 of the direction. Use the journey engine with a route file in this folder. If two names on the world map would overlap, move one; no names may overlap.
- **The farmyard at 6:30 on a summer morning.** The air taxi sets down on the cobbles. The sky is pink and pale gold, mist lies in Long Field behind, and the low sun comes from the east over the orchard, so the barn's red boards glow and everything throws a long blue shadow.
- **The camera** stands at a child's eye height in the middle of the yard, three steps from Pip, looking west at the open barn doors. It does not move during play. Pip stands just left of the centre, at least 300 pixels tall, on a wooden crate marked "This way up". Nell stands to the right of Pip, at least 380 pixels tall, with a basket on her arm. Biscuit sits at the bottom right with a red rubber ball between his paws. Two hens walk through the foreground. Grandad Joe leans on the barn door in the background with a mug. The barn clock shows 6:30.
- **The robot's eye** window sits at the top left of the picture, under the pill. Nothing the child clicks is in that corner.

## Step by step

1. **The world map.** Florence: "Your drones are flying safely over Sky Routes. Now a farm to the south-west needs your help. Press the button to fly there." One yellow button in the band: "Fly to Robot Farm". This press counts as moving on.
2. **The flight, 12 seconds.** Florence's box changes twice during the flight and is never empty: "There is Eco Town below us." and then "The farm is just ahead. Look, the sun is coming up."
3. **Landing.** The taxi's door opens towards the camera, the cockerel crows, and the scene is live at once. Nell waves. Florence: "This is Nell, the farmer, and this is Pip, her new robot. Pip can pick and carry, but Pip has never seen a tomato. Click the tomato in Nell's basket to hold it up to Pip's eye." The basket holds one red tomato on a yellow plate. The first action is possible within 5 seconds of landing.
4. **The child clicks the tomato.** It rises to Pip's eye. Pip's lens turns, and the robot's eye window shows the tomato as an 8 by 8 mosaic of red squares with a few green ones at the top. Pip's lamp blinks pale blue and a question mark shows on its face. Florence: "This is what Pip sees: squares of colour. Pip does not know what it is yet. Tell Pip what it is." Two yellow buttons appear in the band, in the action place: "This is a tomato" and "This is not a tomato". Either may be pressed; the brief follows "This is a tomato". (If the child presses "This is not a tomato", Pip learns that, Nell laughs, and Florence says: "Now Pip thinks red, round things are not tomatoes. You can teach Pip again. Click the tomato." The step repeats.) This is a decision.
5. **Pip has one example.** Pip's lamp turns green, Pip chirps, and a single page with the tomato's picture flutters down and hangs on Pip's side. Florence: "Pip now has one example. Let us see what Pip has learned. Click anything in the yard to show it to Pip." Four things in the yard gain yellow plates: a second tomato in the basket, a red apple on the trough, Biscuit's red ball, and a green tomato on the crate.
6. **The child shows things to Pip, in any order.** Each click is a decision. Each thing rises to Pip's eye, the mosaic shows, and Pip answers aloud with its notes and on its face, with words in a speech bubble that points to Pip.
   - The second tomato: "Tomato!" Florence: "Pip is right. It looks just like the example."
   - The red apple: "Tomato!" Florence: "That is an apple. But to Pip it is red and round, like the example."
   - The ball: "Tomato!" Pip proudly puts the ball in Nell's basket. Biscuit barks and jumps up for it, Nell laughs, the hens scatter. Florence: "That is Biscuit's ball! Pip only knows one example, so everything red and round is a tomato." Biscuit takes the ball back.
   - The green tomato: Pip's lamp blinks pale blue. "I am not sure." Florence: "This one really is a tomato, a green one. But it does not look like Pip's example, so Pip is not sure."
   - After any thing has been shown, the child can click it again to open the match card: "What Pip saw" beside "Its closest example".
   - When three of the four have been shown, the button "Pip needs more examples" appears at the right end of the band (moving on). The child may still show the fourth.
7. **The emblem.** Nell holds up four round enamel badges: an apple, a bee, a raindrop and a leaf. Florence: "Pip needs more examples, and so do three more robots in the shed. They are your team now. Choose a badge for your team." Each badge is on a yellow plate. The chosen badge snaps onto Pip's side, a flag with it runs up the barn's flagpole, and the three other robots lean out of the shed behind, each with the badge. This is a decision. The child may click another badge to change it.
8. **The end.** Grandad Joe calls from the barn door, in a speech bubble: "Bring Pip in here. I have a crate of tomatoes." Florence: "Grandad Joe knows every plant on the farm. Let us go and teach Pip properly." Button at the right end: "Go to the farm map" (moving on; inside the joined game the button carries the words given by `?next`).

## What each choice changes

- The label given in step 4 decides every answer in step 6, through the real brain: with "not a tomato" Pip calls the red things "Not a tomato" and is still unsure of the green one.
- The badge is on every robot, on the barn flag, and on the cover of every picture book for the rest of the game, and on the farm map.

## The record

Field `emblem`: one of `'apple'`, `'bee'`, `'raindrop'`, `'leaf'`. Ready-made value `'apple'`.

## Sounds

The taxi's soft hum fading, the cockerel, the dawn chorus, Pip's notes, the "hm?" for not sure, Biscuit's bark, the hens, the kit's note for each thing shown, the ding when the badge snaps on.

## The four counts expected

Presses that only move on: 3. Decisions: at least 5 (the label, three or four things shown, the badge). Longest wait: 12 seconds, which is the flight; the builder should aim for 11. First action: within 30 seconds of the world map opening, which is the first button, and within 5 seconds of landing.

## Names for `?at=`

`map`, `landing`, `show`, `emblem`, `end`.

## Finished when

- The whole flight after the press takes no more than 12 seconds and Florence's box is never empty.
- Pip is at least 300 pixels tall and its face, lamp and eye can be read.
- Every answer Pip gives comes from `farm/brain.js`, and the match card opens for each thing shown.
- The ball joke plays in full, with Biscuit and Nell reacting, in no more than 5 seconds.
- The picture keeps its size when Florence's words change.
- A click on the middle of each badge and each thing chooses that one and no other.

## The three things most likely to go wrong

1. The journey is slow or shows an empty box, or the taxi is too small to see over the map. Draw the taxi large with its coloured light and a shadow on the ground.
2. A thing held up to Pip's eye hides Pip's face or the speech bubble covers the next thing to click. Hold the thing to the side of the lens, and put the bubble above Pip's head, where nothing is clicked.
3. The child clicks a second thing while the first is still being shown. Either queue the click or make the plates plainly dim until Pip has answered, and have Florence's words say "Wait for Pip to answer."
