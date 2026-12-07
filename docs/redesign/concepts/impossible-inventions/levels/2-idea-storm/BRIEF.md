# Level 2: Idea Storm

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 8 minutes. Port 8883.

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
- **The brief card** hangs on the tent pole at the top left, under the pill.
- **The parts rail** is a board down the right edge of the picture with eight hooks, one above another, each hook's place about 70 pixels tall.
- **The trapdoor lever** is on the rim of the table at the bottom right, with a yellow handle, beside the front place. Above it, at the top right under the Spark Tube, a string with six pegs is marked "Thrown out".
- Mango the cat sits on a crate at the bottom left corner and bats at any model that turns past her.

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
- **Pick a part.** Each part of the front model carries a yellow ring, and so does the model's stand, which means the whole idea. A click on a part lifts it a little and shows its name on a plain plate, for example "The rocket boosters". Two yellow buttons then show in the band, in the action place: "Take this part" and "This part breaks a rule". A click on the stand shows the name of the idea and one button, "This idea misses a rule".
- **Take this part.** The part flies to the next free hook on the rail and leaves a pale outline on the model. This is a decision. A click on a part on the rail sends it back to its model. If all eight hooks are full, the rail rattles and Florence says: "The rail holds eight parts. Send one back to make room."
- **This part breaks a rule.** The rule tickets on the brief card gain yellow plates, and Florence says: "Which rule on your brief does it break? Click the rule." The child clicks one. This is a decision.
  - If it is true, the model shows it in at most 3 seconds, with the toy Pickle, and then a stamp in navy ink lands on the ticket, with a small cross beside the words, for example "Breaks your rule: quiet". For a loud part, rings of sound spread from it and the toy Pickle's ears go flat. For a part that is not gentle, the toy Pickle is bounced off his seat and lands on the table. For a part on the stairs, a toy figure with a basket is stuck behind it on the toy stairs. Florence says what was seen, for example: "The rocket boosters are loud. Your brief says quiet."
  - If it is not true, the part gives a small shake and Florence says, for example: "The basket makes no noise. Which part of this idea would be loud?" or "Nothing about the kennel pod is hard. It is padded."
- **This idea misses a rule** works in the same way for the rules "sparkle" and "fast as a rocket", which an idea keeps or misses as a whole. If the idea has no glitter trail, the stamp is "Misses your rule: sparkle". If its way up is not fast, the stamp is "Misses your rule: fast". If the child clicks any other rule here, Florence says: "Point to the part that breaks that rule."
- **Throw this idea out.** A click on the trapdoor lever opens a trapdoor under the front place. The model drops through with a slide whistle, without the parts that were taken, and its ticket flies up to a peg on the "Thrown out" string. The table turns to the next idea. This is a decision. A click on a ticket on the string brings that idea back.

The results that must come out of `yard/judge.js`: the parts that break "quiet" are the rocket boosters, the stair crawler, the bell and the horn; the parts that break "gentle" are the rocket boosters, the giant spring, the stair crawler, the tin tub and the bucket; the parts that break "stairs free" are the stair crawler and the moving carpet; every idea but Rocket Kennel 3000 misses "sparkle"; and the Sky Sausage, the Stair Muncher, the Magic Carpet and the Bucket Hoist miss "fast".

## Step by step

1. **The level opens live.** The turntable is empty. The brief card lies on the rim of the table on a yellow plate. Florence: "Popper is ready. Click your brief to post it into Popper's slot." The first action is possible within 3 seconds.
2. **The child clicks the card.** It flies into the slot and a copy hangs itself on the tent pole. Popper's lever gains its yellow handle. Florence: "Popper has read your brief. Pull the lever."
3. **The storm, 6 seconds.** Six capsules pop out, one each second, bounce onto the six stands and open. Juno counts on her fingers. Florence, while it happens: "Six ideas in six seconds." Then: "Popper has made six ideas and has not tested one of them. Popper's favourite is in front. Look at each idea, keep the parts that could help Pickle, and throw out the ideas that break your brief."
4. **The child judges**, in any order, with the actions above. Florence's standing sentence, when nothing else is being said, is made from the state: "You have looked at 2 of the 6 ideas. Click another to bring it to the front." An idea counts as looked at when it has been in front and the child has lifted its flap, picked one of its parts or thrown it out. A plain counter beside the "Thrown out" string says the same: "Ideas looked at: 2 of 6".
5. **Juno has opinions.** When the child throws out Rocket Kennel 3000, Juno clutches her goggles: "But that is the best one! It has rockets!" When the child takes the rope hoist: "That old thing? It is just a rope." When the child takes parts from two different ideas: "Wait. You can do that? Mix them up?" Each is said once.
6. **The button "Take my parts to the workshop"** appears at the right end of the band when the rail holds at least one way up and at least one seat. Before that, the standing sentence names what is missing: "You have no way up yet. Without one, nothing gets Pickle up the tower." or "You have no seat yet. Pickle needs something to ride in."
7. **The child presses the button.** The rail lifts off its board and Juno carries it out. The ideas still on the table drop back into Popper's globe, which swallows them with a rattle. The drawings of the ideas the child threw out fly out through the flap towards the Wall of Glorious Flops. Florence's sentence is made from the record, for example: "You kept 7 parts from 4 different ideas and threw out 3 ideas. Popper made the ideas. You did the judging." Button at the right end: "Go to the yard map", or the words given by `?next`.

## What each choice changes

- The parts on the rail are the only parts on the pegboard in Frankenstein Builder.
- The ideas thrown out hang as framed drawings on the Wall of Glorious Flops on the yard map, each with its stamps, and the parts kept stand in the window of the child's shed.

## Discovery Points

- **Inspect the guesses, 5 points (`storm.assume`).** Earned once, when the child has lifted the "Small print" flap on three different ideas.
- **Combine ideas, 5 points (`storm.combine`).** Earned once, when the rail holds parts from at least two different ideas at the same moment.
- **Throw out an idea that breaks the brief, 10 points (`storm.reject`).** Earned once, when the child throws out an idea whose ticket already carries a true stamp, "Breaks your rule" or "Misses your rule", that the child put there.

## The record

Field `storm`: `{ flaps: [ ideas ], stamps: { idea: [ rules ] }, rail: [ up to eight parts ], out: [ ideas ], first: { rail, out } }`. `first` is written once, the first time the child presses "Take my parts to the workshop". The ideas are named `'rocketKennel'`, `'skySausage'`, `'boing'`, `'muncher'`, `'magicCarpet'` and `'bucketHoist'`. Ready-made value: `rail: ['hoist', 'crawler', 'balloons', 'pod', 'basket', 'tub', 'cushion', 'strap']`, `out: ['rocketKennel', 'boing']`.

## Sounds

The muffled fair outside and Popper's hum; six quick "pock" sounds and six small bounces for the storm; the creak of the turntable; a paper flick for the flap; a soft "tink" as a part goes onto a hook; each part's own small sound when it is picked; the thump of the stamp; the slide whistle and a far soft "flump" for an idea thrown out; Mango's "mrrp"; the chime of the Spark Tube.

## The four counts expected

Presses that only move on: 2. Decisions: at least 8 (parts taken, rules pointed at and ideas thrown out), usually 12 to 15. Longest wait: 6 seconds, the storm. First action: within 3 seconds.

## The sample path for `play.mjs`

Post the brief and pull the lever. On Rocket Kennel 3000: lift the flap, say the kennel pod breaks "gentle" (not true), say the rocket boosters break "quiet" (true), take the kennel pod, throw the idea out. On the Sky Sausage: lift the flap, take the balloon bunch and the wicker basket. On the Boing-o-matic: say the giant spring breaks "gentle", take the safety strap, throw it out. On the Stair Muncher: lift the flap, say the stair crawler breaks "stairs free", take the stair crawler and the tin tub. On the Magic Carpet: take the cushion. On the Bucket Hoist: lift the flap and take the rope hoist. Bring Rocket Kennel 3000 back from the string and throw it out again. Go on. With `--again`: fill all eight hooks and try a ninth; try to go on with no way up.

## Names for `?at=`

`open`, `storm`, `front1`, `stamp`, `rail`, `end`.

## Finished when

- The six models can be told apart at a glance at 110 pixels, and each part of the front model can be clicked on its own middle without choosing its neighbour.
- Every true and untrue pointing gives the stamp or the sentence written, for every rule a brief can hold, and the five results come out of `yard/judge.js`.
- The ticket, the flap, the stamps, the brief card, the rail, the string and Juno's speech bubble never lie over one another or over the front model, with six stamps on one ticket and eight parts on the rail.
- The storm takes 6 seconds and no more, and Florence's box is never empty during it.
- Florence's counts in steps 4 and 7 equal the counter and the record.

## The three things most likely to go wrong

1. The parts of a small model are too close together to click apart, above all the extras. Give each part of the front model a ring at least 56 pixels across, spread the parts a little when the model comes to the front, and check a click on the dead middle of each.
2. The child cannot tell "take" from "breaks a rule" and stamps by accident. The two buttons must have clearly different words and stand a hand's width apart, and no stamp may land until the child has also clicked a rule.
3. The front model's acting looks like a test that has been passed. Its loop must look like a toy acting out a claim: light, bouncy and repeated, with the toy Pickle always arriving safely, and Florence must never call it a test.
