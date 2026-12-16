# Level 1: Crazy Brief

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words in quotation marks below are the words for the child's screen and are used exactly as written, unless `../../WORDS-WRITTEN.md` gives newer ones. A place marked "words needed" has no sentence yet: it is listed in `../../WORDS-NEEDED.md`, and you leave it empty until the writer's sentence is in `WORDS-WRITTEN.md`. Nothing on the screen says "trial" or "placeholder". About 8 minutes. Port 8882.

This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`: the instructions are pages, the Discovery Points are discoveries, only the next press has the turning outline, and the level has review and recovery.

## What this level is for

A person decides who an invention is for, what they need and what rules it must keep, and the idea machine can only work from that. The child finds the real need and the real rules by looking at the people in the yard, writes them on the brief, and sees with their own eyes that every rule they add steers what Popper makes. The child also finds out that some rules are only other people's wishes and that one rule cannot be met at all.

There is no dragging in this level. The child looks, turns reels, clips tickets and pulls a lever.

## Place, time and light

Tower Court at 9:30 on the fair morning. The low sun comes from the right and rakes across the south face of the tower, so that every iron step throws a shadow on the brick. Bubbles drift through. The tower clock shows 9:30.

## The camera

One camera, which does not move. It stands at a child's eye height in Tower Court at about (6, 3.4), looking north at the south face of the tower. The picture is laid out in three parts, and nothing in one part ever lies over another.

- **The left third is the machines.** Popper stands at the far left, at least 300 pixels tall, with its lever towards the camera and a shelf across its stand for two sample models. Beside it stands the Brief Board, a tall chalk sandwich board about 260 pixels wide, described below.
- **The middle is the people.** Nan Dot stands just left of the centre beside her shopping trolley, at least 330 pixels tall. Pickle sits at the foot of the stairs in the centre, at least 200 pixels long, looking up. Nan Dot's bench is behind them.
- **The right third is the stairs.** The first flight rises from the centre to the first landing at the top right, where Mr Bao's green door is in full view. Mango the cat sits half-way up. Juno stands in the right foreground, at least 300 pixels tall, turned to face Pickle. In the gap between the tower and the right edge, the Soup Twins' soup machine can be seen across the lane, at least 90 pixels across. Ms Fizz stands behind Juno's shoulder, at least 260 pixels tall, with her hat clear of the stairs.

The brief card of the later levels is not shown here, because the Brief Board is the brief.

**The corner, the band and the labels.** The round map button is at the top left and nothing else is in a corner; the top right is clear sky and tower. The level's title, "Crazy Brief", shows for three seconds with `showTitle()`. Florence's discovery glass stands in her band (`glass(DISCOVERIES, { slip: 'top' })`): the slip rises at the top left beside the round map button, because Popper's lever and the Brief Board fill the lower left. "Before", "Now" and every name are plain white words with a dark edge, and the fact tags and tickets are paper.

## The Brief Board

- A line "For:" with a reel window. The reel holds, in this order: "?", "Pickle the dog", "Nan Dot", "Juno", "everybody". It starts at "?".
- A line "Needs to:" with a reel window. The reel holds: "?", "get up to the loft", "run faster", "have more fun". It starts at "?".
- Each reel has a yellow arrow above and below it. One click turns the reel one card, with a click sound, and each click that changes the card is a decision.
- A line "But:" with three paper clips for rules.
- Six rule tickets hang on hooks down the side of the board, each with a small drawing as well as words. They are plain paper until step 4, when each gains its yellow plate, so that the board does not offer rules before the child has seen why they are needed. The tickets are: "It must be quiet." (an ear), "It must be gentle. No bumps." (a feather), "It must leave the stairs free." (a pair of feet on steps), "It must sparkle." (three sparks), "It must be as fast as a rocket." (a rocket), "It must fit in a pocket." (a pocket). A click on a ticket clips it to the next free clip. A click on a clipped ticket sends it back to its hook. Each is a decision. If all three clips are full and the child clicks a fourth ticket, the clips rattle and Florence says: "The brief holds three rules. Take one off to make room."

## What can be looked at

Seven things in the picture carry a yellow ring. A click plays a short scene of at most 4 seconds, which can be played again. Florence's sentence says only what was seen.

- **Pickle.** He puts his front paws on the first step, paddles with his short back legs, slides back and sighs. Florence: "Pickle cannot climb the first step."
- **Nan Dot.** She bends to pick Pickle up, stops, holds her back and straightens. Nan Dot: "He is too heavy for me now. And I live at the very top."
- **The vet's card**, which hangs on the handle of the shopping trolley. It swings round to face the camera, large: a drawing of a long dog with the words "A long back. No bumps and no jumping." Florence: "The vet says Pickle's long back must not be bumped."
- **The soup machine.** Its lid goes "pop" and lands back with a clang. Pickle shoots under the bench and only his nose shows. Nan Dot: "Any bang, and under he goes." After three seconds Pickle comes out again. Florence: "A loud noise frightens Pickle."
- **Mr Bao's door.** Mr Bao comes out with a laundry basket and walks down the whole flight, saying "Morning!" as he passes. Florence: "Mr Bao uses the stairs. So does Nan Dot."
- **Juno.** Juno: "Make it as fast as a rocket! Everything is better fast." Florence: "That is what Juno would like."
- **Ms Fizz.** Ms Fizz: "Whatever it is, darling, make it sparkle!" Florence: "That is what Ms Fizz would like."

Mango can also be clicked, as a toy: she trots up the whole flight with no trouble.

## Popper's samples

The lever has a yellow handle. A pull takes 3 seconds: Popper reads the board (a line of light runs along it), rattles, and pops one capsule, which opens into a small model about 120 pixels across on Popper's shelf, with its ticket above it. The shelf holds two models, marked "Before" and "Now" on plain labels. A new pull moves "Now" to "Before" and drops the old "Before" into Popper's globe. The lever can be pulled with any brief at all.

The sample comes from this table in `yard/popper.js`. The first row that fits is used.

1. If either reel shows "?", Popper makes the next idea for nobody from the opening's list, starting with "The Cloud Leash". Florence: "The brief does not say who it is for and what they need. Popper made an idea for nobody."
2. If "For" is "everybody", Popper makes "The Everything Machine. A hat, a ladder and a trumpet, for everybody." Florence: "An idea for everybody fits nobody in particular. Who in this yard has the problem?"
3. If "Needs to" is "run faster", Popper makes "Roller Skates for a Sausage" for Pickle and "The Hurry Hat" for anyone else. If it is "have more fun", Popper makes "The Ball Flinger" for Pickle and "The Giggle Glove" for anyone else. Nan Dot: "Nobody asked for that. Look at what Pickle is trying to do."
4. If "Needs to" is "get up to the loft" and "For" is Nan Dot, Popper makes "Jet Boots for Grandmothers". Nan Dot: "Me? I can climb my own stairs, thank you. It is Pickle who cannot." If "For" is Juno, Popper makes "The Pogo Lift", Juno runs up three steps and back, and says: "I can run up. It is Pickle who is stuck."
5. If the brief is "For: Pickle the dog. Needs to: get up to the loft", the sample depends on the rules:
   - With "fit in a pocket" on the board, whatever else is there: "The Pocket Lift", a thimble on a string, with a toy Pickle standing beside it who is plainly many times too big. Florence: "Pickle is much longer than a pocket. Nothing that fits in a pocket can carry him. This rule cannot be met."
   - With both "fast as a rocket" and "gentle": "Rocket Kennel with a Pillow". Florence, as a held sentence with "Next": "Popper's ticket says it is fast and gentle. A rocket start is a hard bump, pillow or no pillow." Then, as a standing sentence: "I have looked at every part Popper has, and not one is both as fast as a rocket and gentle. One of these two rules has to go."
   - With "fast as a rocket" and "quiet": the Boing-o-matic. With "fast as a rocket" and not "quiet": Rocket Kennel 3000.
   - With none of "quiet", "gentle" and "stairs free": Rocket Kennel 3000.
   - With "quiet" only: the Boing-o-matic. With "gentle" only: the Magic Carpet. With "stairs free" only: Rocket Kennel 3000.
   - With "quiet" and "gentle": the Magic Carpet. With "quiet" and "stairs free": the Boing-o-matic. With "gentle" and "stairs free": the Sky Sausage. With all three: the Sky Sausage.
   - With "sparkle" on the board, the model also has the glitter trail and its ticket has the extra line "Now with sparkle!".

Each sample made by row 5 stands on a small copy of the stairs with a toy Pickle and does its one move, and under it hang three plain fact tags, each a small drawing with a word, worked out by `yard/judge.js` from the model's parts: "Loud" or "Quiet"; "Bumpy" or "Gentle"; "On the stairs" or "Off the stairs". The tags are facts about the parts, not Popper's claims. The results that must come out are: Rocket Kennel 3000 is Loud, Bumpy and Off the stairs; the Boing-o-matic is Quiet, Bumpy and Off the stairs; the Magic Carpet is Quiet, Gentle and On the stairs; the Sky Sausage is Loud, Gentle and Off the stairs.

After a pull by row 5, Florence's sentence is made from the tags: "Popper read your brief and made the Magic Carpet." If there is a "Before" from row 5 and a tag has changed, she adds, for example: "Look at the tags. Before it was bumpy, and now it is gentle." If a rule on the board is broken by the sample's own tag, she adds, for example: "Your brief says quiet, and this idea has a bell. Popper does not always keep the rules. We will have to judge its ideas ourselves."

## Step by step

Each step says what kind each sentence is (section 12 of the direction) and names the one next press. The name in brackets is the step's `?at=` address. Every sentence that follows a pull of the lever or a look at something is a standing sentence: it stays until the child's next press.

1. **The level opens (`open`).** Pickle sits at the foot of the stairs looking up. The title shows for three seconds. Then one run of instruction pages, `pages()` with `seen: 'inventions.brief.told'`. "Next" is the next press on each page.
   - `open.1`: Nan Dot, in a speech bubble: "He used to run up these." Florence: "This is Nan Dot, and this is Pickle. Something is the matter." with `point()` round Nan Dot and Pickle.
   - `open.2`: "Click anything with a ring to look, and then tell Popper who needs help." with `point()` round Pickle, the vet's card and the Brief Board.
   - `open.3`, a `tryIt` page: one sentence (words needed, item 3 of `WORDS-NEEDED.md`) that says this is the Brief Board and that a click on an arrow turns a reel. The practice things are the four arrows of the two reels, and a turn made here counts. `ready()` is true once the child has turned a reel. "Show me" plays `ghost()`: the drawn pointer clicks the arrow under "For:", the reel turns one card, and then it turns back.
   - The first press ("Next") is possible within 4 seconds.
2. **The child looks and sets the two reels (`look`)**, in any order. Whenever the lever is pulled, the sample follows the table. Florence's standing sentence, when nothing else is being said, names the first thing still missing: "The brief needs to say who it is for." Then: "The brief needs to say what Pickle needs." Then: "Now pull Popper's lever and see what your brief makes." The next press follows the same order: the ring round Pickle until Pickle has been looked at; then the lower arrow of the "For" reel while it shows "?"; then the lower arrow of the "Needs to" reel while it shows "?"; then the lever's handle.
3. **The first pull with the true pair and no rules (`rocket`)** gives Rocket Kennel 3000. The toy Pickle shoots up the model stairs and over the top. Real Pickle hides at the tiny "fwoosh". Nan Dot, as a remark: "Not in a month of Sundays." Then a run of two pages, `pages()` with `seen: 'inventions.brief.rules.told'`:
   - `rules.1`: "Popper made an idea for Pickle. But Popper knows only two things about him." with `point()` round the two reels.
   - `rules.2`: "Add rules to the brief: click a ticket to clip it on, and pull the lever again to see what changes." with `point()` round the six tickets and the lever.
4. **The child clips rules and pulls the lever (`rules`)** as often as they like. This is the heart of the level. When the run of step 3 ends, the six tickets gain their yellow plates. The child is choosing among equals, so no ticket has the turning outline. When the board has changed since the last pull, the lever's handle is the next press.
5. **The button "Take the brief to Popper's tent" (`ready`)** appears at the right end of the band when all of these are true: the reels show the true pair; at least one rule is clipped; "fit in a pocket" is not clipped; "fast as a rocket" and "gentle" are not both clipped; and the lever has been pulled at least once with the brief as it now stands. It is then the next press. When the child changes the board, the button goes away until the lever has been pulled again. Florence, when the button appears: "This brief can be met. You can take it to the tent, or keep changing it." If no clipped rule is one of "quiet", "gentle" and "stairs free", she says instead: "This brief can be met. Its rules are other people's wishes. Nobody has yet asked what Pickle needs."
6. **The child presses the button (`card`).** The brief is written on a cream card, which slides out of the board. Nan Dot takes it and reads it aloud in one speech bubble that holds the whole card, as a held sentence with "Next", for example: "For Pickle the dog. Needs to get up to the loft. But it must be quiet, it must be gentle, and it must leave the stairs free."
7. **The end (`end`).** Nan Dot, as a remark: "That is my Pickle, all right." If no rule is one of the real three, she says instead: "Well. As long as he gets upstairs." Juno wheels Popper away towards the tent. Florence's standing sentence: "This card is your brief. It goes with you all day, and you can change it whenever you learn something new." Button at the right end, the next press: "Go to the yard map", or the words given by `?next`.

## Review and recovery

- **Earlier tries stay on show.** The shelf always holds the sample before this one ("Before") beside the newest ("Now"), each with its ticket and its fact tags, so the child compares two tries without remembering. Each of the seven things to look at can be looked at again as often as the child likes.
- **Every choice can be changed.** A reel can be turned back, a clipped ticket goes back to its hook with one click, and the lever can be pulled with any brief. Nothing is final until the child presses "Take the brief to Popper's tent", and that button shows only after the child has seen what the brief makes.
- **A brief that cannot be met is never a dead end.** Florence says which rule cannot be kept and the child takes it off.
- **Afterwards** the child can play Crazy Brief again from the yard map (the first page then offers "Skip the instructions"), and can add a rule in the Crash Dome and at the tower. Every later level reads the newest card.

## What each choice changes

- The reels and the tickets decide every sample, through the table.
- The brief decides which rules the child can point to in Idea Storm, what the chalkboard checks in Frankenstein Builder, which results are marked as "on your brief" in the Crash Dome, and what the child can use to defend the invention in the Showdown.
- On the yard map the card hangs on the Brief Board and can be read.

## Discoveries

The level calls `found(DISCOVERIES, id, { at })` from the shared discovery module at these three moments. The child sees a slip of paper with the reason; the child never sees points or a number. The numbers in brackets are the weights in the ledger and stay in code.

- **`brief.need` (noticing, 5).** Awarded once, at the moment when the child has both looked at Pickle and set the reels to the true pair, in either order. `at` is Pickle. The `why` sentence must say that the child looked at Pickle and worked out who needs help and what he needs. The `clue` sentence must send the child to look closely at who is stuck at the foot of the stairs before setting the reels, without naming the pair.
- **`brief.compare` (testing, 5).** Awarded once, when the shelf holds a "Before" and a "Now" that were both made by row 5 from two different sets of rules, at the moment the second sample stands on the shelf. `at` is the shelf. The `why` sentence must say that the child changed the rules, pulled the lever again and saw Popper's idea change. The `clue` sentence must say to pull the lever with one set of rules and again with another, and to look at the two ideas side by side.
- **`brief.solvable` (improving, 10).** Awarded once, when the child presses "Take the brief to Popper's tent" with at least two of the rules "quiet", "gentle" and "stairs free" on the card, having looked at the thing that shows each of those two (the soup machine for quiet, the vet's card for gentle, Mr Bao's door for stairs free). `at` is the card. The `why` sentence must say that the child wrote a brief whose rules come from what they saw Pickle and his neighbours need. The `clue` sentence must say that some rules are other people's wishes, and send the child to look at the things with rings before choosing rules.

In the "My discoveries" book this level's heading is "Crazy Brief", with these three lines in this order.

## The record

Field `brief`: `{ who, need, rules: [ up to three of 'quiet', 'gentle', 'stairs', 'sparkly', 'fast' ], seen: [ the things looked at ], pulls, first: { rules, sample }, last: { rules, sample }, samples: [ { rules, sample } ] }`. `first` is written once, at the first pull by row 5. `samples` holds the newest eight pulls by row 5 in order; Florence's first question in the closing is built from it. Ready-made value: `who: 'pickle'`, `need: 'loft'`, `rules: ['quiet', 'gentle', 'stairs']`.

## Sounds

The morning ambience; the click of a reel; a paper snap for a ticket; Popper's rattle, bell and "pock"; each sample's small comic sound; Pickle's whimper, sigh and scrabble; the soup machine's "pop" and clang, which is funny and not sharp; Mr Bao's steps ringing on the iron stairs. The sounds of a discovery are the shared module's own.

## The four counts expected

Presses that only move on: 2 ("Take the brief to Popper's tent" and the last button). Presses on instruction pages and held sentences: 6 in a straight play (three at the opening, two before the rules and one after Nan Dot reads the card). Decisions: at least 5 (two reels and three rules), usually 8 or more. Longest wait: 4 seconds. First press: within 4 seconds.

## The sample path for `play.mjs`

Read the three opening pages, pressing "Back" once and "Show me" on the third; pull the lever with both reels at "?"; click Pickle and Nan Dot; set "For" to Nan Dot and "Needs to" to "get up to the loft" and pull; set "For" to Pickle and pull; clip "fast as a rocket" and pull; click the vet's card; clip "gentle" and pull, to see the two rules that cannot both be kept; unclip "fast as a rocket"; click the soup machine and Mr Bao's door; clip "quiet" and pull; clip "stairs free" and pull; take the brief to the tent; press "Next" after Nan Dot has read the card. With `--again`: clip "fit in a pocket" and pull, then "sparkle" alone and go on. With `--return`: play the level a second time, use "Skip the instructions", and check that no discovery is awarded twice.

The play script is written with the level and kept up with it, as section 6 of the rules says.

## Names for `?at=`

`open`, `open.1`, `open.2`, `open.3`, `look`, `nobody`, `rocket`, `rules.1`, `rules.2`, `rules`, `clash`, `pocket`, `three`, `ready`, `card`, `end`. Every step and every instruction page can be opened alone.

## Finished when

- Every row of the table gives the sample written, and the four results for the fact tags come out of `yard/judge.js`.
- The button appears and goes away exactly as step 5 says, and Florence's standing sentence always names the first thing missing.
- Pickle, Nan Dot and Juno are at the sizes given, and each of the seven scenes plays in 4 seconds or less without anyone walking through anyone else.
- The "Before" and "Now" models, their tickets and their tags can all be read together, and none lies over the Brief Board, the lever or a ring.
- The three discoveries are awarded once each on the sample path, none is awarded on a path that only clicks at random without looking at Pickle, and each slip, pictured at the moment it appears, covers nothing that can be pressed.
- No instruction page or held sentence changes by itself in 30 seconds, and the `point()` rings ring their targets and stay on the screen at both sizes.
- At every step exactly one thing has the turning outline, or none while the child is choosing among the tickets. Nothing glows, and nothing that only tells has a pill, a box or an outline.

## The three things most likely to go wrong

1. The picture is too full: a board, a machine, two samples, four people, a dog, a cat and a staircase. Keep to the three parts, keep the samples on Popper's shelf, and open one speech bubble at a time.
2. The samples are too small for the change to be seen, so the child reads the tags and not the models. Make each sample's one move plain at 120 pixels: the rocket leaps, the spring flings, the carpet rolls up the steps, the balloons drift up beside them.
3. Florence's words disagree with the tags, or the button stays when the board has changed. Make the sample one object and make the tags, her sentence and the button's state from it.
