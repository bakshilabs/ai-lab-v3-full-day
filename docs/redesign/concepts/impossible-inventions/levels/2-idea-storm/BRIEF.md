# Level 2: Idea Storm

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words in quotation marks below are the words for the child's screen and are used exactly as written, unless `../../WORDS-WRITTEN.md` gives newer ones. A place marked "words needed" has no sentence yet: it is listed in `../../WORDS-NEEDED.md`, and you leave it empty until the writer's sentence is in `WORDS-WRITTEN.md`. Nothing on the screen says "trial" or "placeholder". About 8 and a half minutes. Port 8883.

This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`: the instructions are pages, the Discovery Points are discoveries, only the next press has the turning outline, and the level has review and recovery.

## What this level is for

Making ideas is not the same as judging them. Popper makes six ideas in six seconds, and the most polished one is the worst for Pickle. The child judges each idea against the brief by pointing at the exact part that breaks a rule, reads the guesses that Popper made, keeps the useful parts from several ideas, and throws the rest away. No single idea is the answer.

The activity is pointing and plucking on a turntable. There is no dragging and no testing here: the child judges by looking and by reading, as a designer does before anything is built.

## Place, time and light

Inside Popper's tent at 11:00. Daylight comes through the canvas in soft bands of teal and cream. Popper's globe glows white in the middle of the tent and lights the faces from in front. Paper lanterns hang from the pole. Through the tied-back flap behind Popper, a slice of the bright yard and the tower can be seen, with the clock at 11:00.

## The camera

One camera, which does not move. It looks down at about 40 degrees onto a round wooden turntable, as if the child were leaning over a table.

- **The turntable** fills the middle of the picture, about 520 pixels across. Six small stands are spaced round its rim. The stand nearest the camera is the front place. The model in the front place is about 300 pixels across; the five others are at least 110 pixels across.
- **Popper** stands behind the turntable at the top centre, with at least 260 pixels of its globe and stand in view, its slot and its lever facing the camera.
- **The ticket** of the front model stands on a copper clip behind it, about 240 by 150 pixels, tilted to face the camera, with its name, its claim and a flap marked "Small print".
- **Juno** leans on the rim of the table at the left, her face at least 200 pixels tall, watching whatever the child does.
- **The brief card** hangs on the tent pole at the top left, below the round map button and clear of it.
- **The parts rail** is a board down the right edge of the picture with eight hooks, one above another, each hook's place about 70 pixels tall.
- **The trapdoor lever** is on the rim of the table at the bottom right, with a yellow handle, beside the front place. Above it, at the top right, a string with six pegs is marked "Thrown out" in plain white words with a dark edge.
- Mango the cat sits on a crate at the bottom left corner and bats at any model that turns past her.
- **The corner, the band and the labels.** The round map button is at the top left. The level's title, "Idea Storm", shows for three seconds with `showTitle()`. Florence's discovery glass stands in her band (`glass(DISCOVERIES)`, with the slip in its usual place at the lower left, where only Mango and Juno are, and neither can be pressed). Names of parts and the counter are plain white words with a dark edge; tickets, flaps and stamps are paper.

## The six ideas

They come out in this order, and they stand round the turntable in this order, with the first in the front place. Each model is made of real toy-sized parts by `yard/parts.js`, stands beside a tiny copy of the tower stairs, carries a toy Pickle, and acts out Popper's claim again and again: this is Popper's picture of how the idea would work, not a test.

1. **Rocket Kennel 3000.** Parts: the rocket boosters, the kennel pod and the glitter trail. Ticket: "Upstairs in one second. Guaranteed to amaze." Small print: "Popper guessed that dogs enjoy loud bangs." This is the most polished model. Its ticket is larger than the others, is printed in three colours and carries a coral rosette that says "Popper's favourite".
2. **The Sky Sausage.** Parts: the balloon bunch, the wicker basket and the bell. Ticket: "Floats any pet to any height. Rings when it arrives." Small print: "Popper guessed that a dog weighs about as much as a kitten."
3. **The Boing-o-matic.** Parts: the giant spring, the hammock and the safety strap. Ticket: "One boing and you are home." Small print: "Popper guessed that a dog always lands on its feet."
4. **The Stair Muncher.** Parts: the stair crawler, the tin tub and the horn. Ticket: "Climbs any stairs. Carries anything." Small print: "Popper guessed that a tin tub is a comfortable bed."
5. **The Magic Carpet.** Parts: the moving carpet and the cushion. It has no seat. Ticket: "The stairs do the walking. Smooth as silk." Small print: "Popper guessed that the stairs belong to Pickle alone."
6. **The Bucket Hoist.** Parts: the rope hoist and the bucket. Ticket: "A bucket goes up on a rope." Small print: "Popper guessed that a dog is the shape of a ball." This is the plainest model. Its ticket is small and printed in grey.

## What the child can do

- **Bring an idea to the front.** Each of the five models that are not in front stands on a yellow plate. A click turns the table for one second and brings that model to the front. This is free and is not a decision.
- **Lift the flap.** The flap "Small print" has a yellow tab. A click folds it up and shows Popper's guess in large words, and Florence reads it: "Popper's small print says: Popper guessed that a dog weighs about as much as a kitten. Is that true of Pickle?" The flap stays up.
- **Pick a part.** Each part of the front model carries a yellow ring, and so does the model's stand, which means the whole idea. A click on a part lifts it a little and shows its name in plain white words with a dark edge, for example "The rocket boosters". Two yellow buttons then show in the band, in the action place: "Take this part" and "This part breaks a rule". The child is choosing between them, so neither has the turning outline. A click on the stand shows the name of the idea and one button, "This idea misses a rule".
- **Take this part.** The part flies to the next free hook on the rail and leaves a pale outline on the model. This is a decision. A click on a part on the rail sends it back to its model. If all eight hooks are full, the rail rattles and Florence says: "The rail holds eight parts. Send one back to make room."
- **This part breaks a rule.** The rule tickets on the brief card gain yellow plates, and Florence says: "Which rule on your brief does it break? Click the rule." The child clicks one. This is a decision.
  - If it is true, the model shows it in at most 3 seconds, with the toy Pickle, and then a stamp in navy ink lands on the ticket, with a small cross beside the words, for example "Breaks your rule: quiet". For a loud part, rings of sound spread from it and the toy Pickle's ears go flat. For a part that is not gentle, the toy Pickle is bounced off his seat and lands on the table. For a part on the stairs, a toy figure with a basket is stuck behind it on the toy stairs. Florence says what was seen, for example: "The rocket boosters are loud. Your brief says quiet."
  - If it is not true, the part gives a small shake and Florence says, for example: "The basket makes no noise. Which part of this idea would be loud?" or "Nothing about the kennel pod is hard. It is padded."
- **This idea misses a rule** works in the same way for the rules "sparkle" and "fast as a rocket", which an idea keeps or misses as a whole. If the idea has no glitter trail, the stamp is "Misses your rule: sparkle". If its way up is not fast, the stamp is "Misses your rule: fast". If the child clicks any other rule here, Florence says: "Point to the part that breaks that rule."
- **Throw this idea out.** A click on the trapdoor lever opens a trapdoor under the front place. The model drops through with a slide whistle, without the parts that were taken, and its ticket flies up to a peg on the "Thrown out" string. The table turns to the next idea. This is a decision. A click on a ticket on the string brings that idea back.

The results that must come out of `yard/judge.js`: the parts that break "quiet" are the rocket boosters, the stair crawler, the bell and the horn; the parts that break "gentle" are the rocket boosters, the giant spring, the stair crawler, the tin tub and the bucket; the parts that break "stairs free" are the stair crawler and the moving carpet; every idea but Rocket Kennel 3000 misses "sparkle"; and the Sky Sausage, the Stair Muncher, the Magic Carpet and the Bucket Hoist miss "fast".

## Step by step

Each step says what kind each sentence is (section 12 of the direction) and names the one next press. The name in brackets is the step's `?at=` address. Every sentence of Florence's that answers something the child did is a standing sentence: it stays until the child's next press.

1. **The level opens (`open`).** The turntable is empty. The title shows for three seconds. The brief card lies on the rim of the table on a yellow plate and is the next press. Standing sentence: "Popper is ready. Click your brief to post it into Popper's slot." The first press is possible within 3 seconds.
2. **The child clicks the card (`post`).** It flies into the slot and a copy hangs itself on the tent pole. Popper's lever gains its yellow handle and is the next press. Standing sentence: "Popper has read your brief. Pull the lever."
3. **The storm, 6 seconds (`storm`).** Six capsules pop out, one each second, bounce onto the six stands and open. Juno counts on her fingers. Florence, while it happens: "Six ideas in six seconds." Nothing can be pressed during the storm. When it ends, one run of instruction pages, `pages()` with `seen: 'inventions.storm.told'`. "Next" is the next press on each page.
   - `storm.1`: "Six ideas in six seconds. Popper has made six ideas and has not tested one of them." with `point()` round the turntable.
   - `storm.2`: "Popper's favourite is in front. Look at each idea, keep the parts that could help Pickle, and throw out the ideas that break your brief." with `point()` round the front model, the parts rail and the trapdoor lever.
   - `storm.3`, a `tryIt` page: one sentence (words needed, item 4 of `WORDS-NEEDED.md`) that says to click a part of the idea in front to pick it, and that the band then offers what to do with it. The practice things are the parts of the front model; on this page a click only lifts the part and shows its name. `ready()` is true once the child has picked a part. "Show me" plays `ghost()`: the drawn pointer clicks the kennel pod, which lifts, shows its name and settles back.
4. **The child judges (`judge`)**, in any order, with the actions above. Florence's standing sentence, when nothing else is being said, is made from the state. When the idea in front has been looked at: "You have looked at 2 of the 6 ideas. Click another to bring it to the front." When the idea in front has not been looked at yet, a second form is used (words needed, item 5: it gives the same count and says to lift the flap or pick a part of the idea in front). An idea counts as looked at when it has been in front and the child has lifted its flap, picked one of its parts or thrown it out. A plain counter beside the "Thrown out" string says the same: "Ideas looked at: 2 of 6".
   - **The next press** is chosen in this order. If the idea in front has not been looked at and its flap is down, it is the flap's yellow tab. If a part is picked or a rule is being asked for, nothing has the turning outline, because the child is choosing. If the ticket of the idea in front carries a true stamp, it is the trapdoor lever. Otherwise it is the plate of the next idea round the table that has not been looked at. When all six have been looked at and the rail holds a way up and a seat, it is "Take my parts to the workshop".
5. **Juno has opinions**, as remarks. When the child throws out Rocket Kennel 3000, Juno clutches her goggles: "But that is the best one! It has rockets!" When the child takes the rope hoist: "That old thing? It is just a rope." When the child takes parts from two different ideas: "Wait. You can do that? Mix them up?" Each is said once, in a speech bubble that stays until the child's next press and covers nothing that can be pressed.
6. **The button "Take my parts to the workshop" (`rail`)** appears at the right end of the band when the rail holds at least one way up and at least one seat. It is still until all six ideas have been looked at, and then it is the next press. Before it appears, the standing sentence names what is missing: "You have no way up yet. Without one, nothing gets Pickle up the tower." or "You have no seat yet. Pickle needs something to ride in."
7. **The child presses the button (`end`).** The rail lifts off its board and Juno carries it out. The ideas still on the table drop back into Popper's globe, which swallows them with a rattle. The drawings of the ideas the child threw out fly out through the flap towards the Wall of Glorious Flops. Florence's standing sentence is made from the record, for example: "You kept 7 parts from 4 different ideas and threw out 3 ideas. Popper made the ideas. You did the judging." Button at the right end, the next press: "Go to the yard map", or the words given by `?next`.

## Review and recovery

- **Earlier judgements stay on show.** Every stamp the child earned stays on its ticket, every lifted flap stays up, and the tickets of the ideas thrown out hang on the "Thrown out" string, so the child can read back over what they found.
- **Every choice can be changed.** A click on a ticket on the string brings that idea back; a click on a part on the rail sends it back to its model; any idea can be brought to the front again. Nothing is final until the child presses "Take my parts to the workshop".
- **A pointing that is not true costs nothing.** The part gives a small shake, Florence says what is true of it, and the child points again.
- **Afterwards** the child can come back from the workshop with "Fetch more parts from the tent", and can play Idea Storm again from the yard map, where the first page offers "Skip the instructions". Every later level reads the newest rail.

## What each choice changes

- The parts on the rail are the only parts on the pegboard in Frankenstein Builder.
- The ideas thrown out hang as framed drawings on the Wall of Glorious Flops on the yard map, each with its stamps, and the parts kept stand in the window of the child's shed.

## Discoveries

The level calls `found(DISCOVERIES, id, { at })` from the shared discovery module at these three moments. The child sees a slip of paper with the reason; the child never sees points or a number. The numbers in brackets are the weights in the ledger and stay in code.

- **`storm.assume` (noticing, 5).** Awarded once, when the child has lifted the "Small print" flap on three different ideas. `at` is the third flap. The `why` sentence must say that the child read Popper's small print and found the guesses behind its ideas. The `clue` sentence must say that every ticket has a flap, and send the child to lift more of them.
- **`storm.combine` (testing, 5).** Awarded once, when the rail holds parts from at least two different ideas at the same moment. `at` is the rail. The `why` sentence must say that the child kept parts from more than one of Popper's ideas. The `clue` sentence must send the child to look at the parts of more than one idea before the rail is full.
- **`storm.reject` (improving, 10).** Awarded once, when the child throws out an idea whose ticket already carries a true stamp, "Breaks your rule" or "Misses your rule", that the child put there. `at` is the ticket as it flies to the string. The `why` sentence must say that the child found the rule an idea breaks and then threw the idea out. The `clue` sentence must say to point to the part that breaks a rule on the brief before throwing an idea out.

In the "My discoveries" book this level's heading is "Idea Storm", with these three lines in this order.

## The record

Field `storm`: `{ flaps: [ ideas ], stamps: { idea: [ rules ] }, rail: [ up to eight parts ], out: [ ideas ], first: { rail, out } }`. `first` is written once, the first time the child presses "Take my parts to the workshop". The ideas are named `'rocketKennel'`, `'skySausage'`, `'boing'`, `'muncher'`, `'magicCarpet'` and `'bucketHoist'`. Ready-made value: `rail: ['hoist', 'crawler', 'balloons', 'pod', 'basket', 'tub', 'cushion', 'strap']`, `out: ['rocketKennel', 'boing']`.

## Sounds

The muffled fair outside and Popper's hum; six quick "pock" sounds and six small bounces for the storm; the creak of the turntable; a paper flick for the flap; a soft "tink" as a part goes onto a hook; each part's own small sound when it is picked; the thump of the stamp; the slide whistle and a far soft "flump" for an idea thrown out; Mango's "mrrp". The sounds of a discovery are the shared module's own.

## The four counts expected

Presses that only move on: 2. Presses on instruction pages: 3 in a straight play. Decisions: at least 8 (parts taken, rules pointed at and ideas thrown out), usually 12 to 15. Longest wait: 6 seconds, the storm. First press: within 3 seconds.

## The sample path for `play.mjs`

Post the brief and pull the lever. Read the three pages, pressing "Back" once and picking a part on the third. On Rocket Kennel 3000: lift the flap, say the kennel pod breaks "gentle" (not true), say the rocket boosters break "quiet" (true), take the kennel pod, throw the idea out. On the Sky Sausage: lift the flap, take the balloon bunch and the wicker basket. On the Boing-o-matic: say the giant spring breaks "gentle", take the safety strap, throw it out. On the Stair Muncher: lift the flap, say the stair crawler breaks "stairs free", take the stair crawler and the tin tub. On the Magic Carpet: take the cushion. On the Bucket Hoist: lift the flap and take the rope hoist. Bring Rocket Kennel 3000 back from the string and throw it out again. Go on. With `--again`: fill all eight hooks and try a ninth; try to go on with no way up. With `--return`: play the level a second time, use "Skip the instructions", and check that no discovery is awarded twice.

The play script is written with the level and kept up with it, as section 6 of the rules says.

## Names for `?at=`

`open`, `post`, `storm`, `storm.1`, `storm.2`, `storm.3`, `judge`, `front1`, `flap`, `pick`, `rule`, `stamp`, `out`, `rail`, `end`. Every step and every instruction page can be opened alone.

## Finished when

- The six models can be told apart at a glance at 110 pixels, and each part of the front model can be clicked on its own middle without choosing its neighbour.
- Every true and untrue pointing gives the stamp or the sentence written, for every rule a brief can hold, and the five results come out of `yard/judge.js`.
- The ticket, the flap, the stamps, the brief card, the rail, the string and Juno's speech bubble never lie over one another or over the front model, with six stamps on one ticket and eight parts on the rail.
- The storm takes 6 seconds and no more, and Florence's box is never empty during it.
- Florence's counts in steps 4 and 7 equal the counter and the record.
- The three discoveries are awarded once each on the sample path, and each slip, pictured at the moment it appears, covers nothing that can be pressed. Juno's speech bubbles cover nothing that can be pressed either.
- No instruction page changes by itself in 30 seconds, and the `point()` rings ring their targets and stay on the screen at both sizes.
- At every step exactly one thing has the turning outline, chosen as step 4 says, or none while the child is choosing. Nothing glows, and nothing that only tells has a pill, a box or an outline.

## The three things most likely to go wrong

1. The parts of a small model are too close together to click apart, above all the extras. Give each part of the front model a ring at least 56 pixels across, spread the parts a little when the model comes to the front, and check a click on the dead middle of each.
2. The child cannot tell "take" from "breaks a rule" and stamps by accident. The two buttons must have clearly different words and stand a hand's width apart, and no stamp may land until the child has also clicked a rule.
3. The front model's acting looks like a test that has been passed. Its loop must look like a toy acting out a claim: light, bouncy and repeated, with the toy Pickle always arriving safely, and Florence must never call it a test.
