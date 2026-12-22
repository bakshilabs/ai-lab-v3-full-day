# Level 3: Docking Duel

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-K1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. Port 9404.

## What this level is for

The child brings a craft in to dock three times. The first time is by hand, on the trainer, and it wanders. The second time Florence gives exact corrections and the child makes them, and it goes straight in. The third time is the real supply craft, flown by its own docking computer, which aims with perfect care at the wrong thing; the child sees it, takes over, and brings the craft in. The child finds out that exact work suits a machine, and that somebody still has to be watching.

Part 2: "Compare manual docking with Florence-assisted guidance", "Precision benefits from supervision". Florence's guidance is always right. The machine that goes astray is Autodock, as section 3 of the direction says.

## Place, camera, time and light

- **The docking desk in the Hub, on the night side of the Earth.** The room is dim and blue. The light comes from the docking screen and from small lamps on the desk, so faces are lit from in front. Through the round aft window beside the desk, city lights pass slowly below.
- **Zara** sits at the left of the desk, head and shoulders, turned three quarters towards the screen, at least 300 pixels from the bottom of the picture to the top of her head. She leans with the craft, winces at a bump and lets out a breath at a latch.
- **The docking screen** is a large square screen with rounded corners in the middle of the picture. A fixed crosshair is at its centre. It shows what the craft's nose camera sees: the station's docking port as a ring with a cross in it, small and far at first and growing until it fills the screen.
- **The camera never moves** in this level.

## The arrangement in the picture of 1280 by 524

- Zara takes the left from 20 to 270 across and 130 to 524 down.
- The docking screen is from 340 to 840 across and 100 to 500 down. On the screen's lower frame three figures are printed with their words (W-K26 and W-K27): the distance in metres, a stopwatch in seconds, and the puffs of gas left in the tank, which starts at 40 and is also drawn as a short bar that empties.
- The evidence column on the right, from 950 across and 100 to 500 down, holds the contact prints, the two paths and the close look at Autodock's aim. Nothing pressable stands in it except a contact print's own small yellow ring.
- The tray in Florence's band holds, in fixed places from the left: "Pause", [guide me], [take over] in the real approach only, and the story button at the right end.

## How the child flies

A click anywhere on the docking screen fires one short puff of gas, which pushes the craft towards the place that was clicked. So a click on the target makes the target slide towards the crosshair. Nothing stops by itself in space, so the target keeps sliding after one puff and has to be stopped with a puff the other way. That is the whole control, and it is the real difficulty of docking. The craft closes on the port by itself at a steady speed. Each puff shows as a small white burst at the edge of the screen on the side it came from, and adds one to the count of puffs.

## The numbers, in `station/dock-model.js`

- **An approach** starts 30 metres out and closes at 0.6 metres a second, which takes 50 seconds. The real approach closes at 1 metre a second and takes 30.
- **The target** starts 60 centimetres right and 30 centimetres up of the crosshair and drifts at 3 centimetres a second to the right and 1 up.
- **A puff** changes the target's drift by 2 centimetres a second towards the crosshair along the line of the click.
- **Contact.** If the cross is within 10 centimetres of the crosshair and drifting at no more than 4 centimetres a second, the latches close. Otherwise the probe meets the port's soft bumper, the craft backs out to 12 metres with a small drift, and comes in again, which takes 20 seconds. Nothing is damaged.
- **A run can end not docked.** Each run has a tank of 40 puffs. A run ends not docked at the third bump, or when the tank is empty before the latches close. That is the run's result. The craft is then held at 12 metres, and the child may fly the run again with a full tank or go on.
- **Florence's guidance.** She works out the fewest puffs that will stop the drift and bring the cross to the middle, and shows one teal diamond at a time on the screen at the place to click, at the moment the puff is due. If the child clicks elsewhere, that is a puff by hand, and she works the rest out again. Following every diamond takes at most 8 puffs and ends within 2 centimetres of the middle.
- **Autodock** locks its bracket on the brightest sharp shape near the port. On the real approach a corner of a silver blanket has come loose 40 centimetres to the left of the cross and shines in Swift's lamp, and Autodock locks on it. Autodock then flies a perfect approach to its bracket, so the cross is 40 centimetres off at contact and the probe meets the bumper. Autodock comes in again in exactly the same way. After a second bump it holds at 12 metres.
- **The laser** on the station measures where the port's middle really is. Florence reads it.

**Results that must come out** (`model-check.mjs`): following every diamond latches at the first approach from the trainer's start and from any state the real approach can be in at a take-over; Autodock never latches while the blanket is loose; a child who never clicks ends the trainer run not docked after three bumps; following every diamond uses at most 8 of the 40 puffs; 40 puffs fired at one place empty the tank before contact.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`: Swift is twenty minutes away, and there is time to practise on the trainer (W-K1), with Zara's bubble. `told-2`: the cross must be in the middle when the craft arrives (W-K2), with the teal ring on the crosshair. `told-3` is the page to try: click the screen for a puff of gas, and the craft is pushed towards the click (W-K3), with "Show me", which fires two puffs and shows the target sliding and being stopped. `told-4`: nothing stops by itself, so a second puff the other way stops the slide (W-K4). The last page's button is [fly it by hand] (W-K5).
2. **`hand`.** The trainer draws the port in plain teal lines on a dark screen, with the word for "trainer" on its frame (W-K6). The child flies one approach by hand. A bump brings Zara's wince and one line from her (W-K7), and the craft comes in again. The run ends at a latch, or not docked at a third bump or an empty tank, when Zara says so kindly (W-K8) and a still yellow button [fly it again] stands in the tray beside the way on. At the end a contact print is made: a small disc in the evidence column with a dot where the probe touched and its distance from the middle in centimetres. The print carries a small yellow ring; a click opens it large.
3. **`asked`, held.** Florence gives the count of puffs and approaches (W-K9, chosen from the record). Zara says that she trained for months to do this by hand, and that Florence can call the corrections (W-K10). "Next". The story button is [fly it with Florence] (W-K11).
4. **`guided`.** The same approach from the same start. [guide me] is on. Florence's diamonds show one at a time, and the child clicks them. The child may also turn [guide me] off and fly by hand. At the latch a second contact print is made beside the first.
5. **`compare`.** A still yellow button [compare the paths] shows in the tray (W-K12), with the outline, because it is the next thing to do and not a decision. On the press, two discs are drawn large in the evidence column: on each, the line that the cross followed across the screen, with a small mark at each puff and the count of puffs under it. This makes `dock.compare`. Florence states what the two show (W-K13). The story button is [bring Swift in] (W-K14).
6. **`real`.** The screen changes to the real camera: the station's aft port at night, lit by Swift's lamp, in full picture. Autodock's square bracket appears and locks, with its two notes, on the bright corner of the blanket, left of the cross. Florence's sentence says that Autodock is flying, that this is its job, and that the child is watching for it (W-K15). [take over] is in the tray from the first moment, yellow and still, with no outline, because whether to press it is the decision.
7. **`aim` (at any time in the real approach).** A click on the bracket or on the cross opens a close look in the evidence column: the bracket round the blanket's corner, the cross to its right, and a measured line between them with "40 cm". Florence's sentence beside it states the fact (W-K16). When the craft is 20 metres out, Florence says the same fact in her band whether or not the child has looked (W-K17).
8. **`bump`.** If nobody takes over, Swift's probe meets the bumper, Zara winces, and Autodock backs out and comes in again in exactly the same way, with a pale copy of the first approach's line drawn under the second. After the second bump Autodock holds at 12 metres with its stop sign, and Florence says what happened (W-K18), held with "Next". Then the tray shows [take over], with no outline. The craft holds until the child presses it.
9. **`took`.** On [take over], the bracket disappears and Autodock gives one falling note. The child flies. [guide me] can be turned on or off. Florence's diamonds use the laser, and they are right. At the latch the music and the hum fall away for two seconds, the latches close with their soft double click, and Zara breathes out. If the bracket was on the blanket when the child pressed, `dock.takeover` is made at the latch. If the child's own flying ends not docked, at a third bump in all or an empty tank, Swift backs out to 30 metres with a full tank, Florence states what happened (W-K28), and the child flies the approach again; [guide me] is there throughout.
10. **`docked`.** Through the aft window Swift's two small wings open. In the evidence column three result lines show, each a short name of a check with its counts and its mark (W-K19 to W-K21): by hand, with Florence's guidance, and Autodock on the real approach. Florence's sentence is chosen from the record (W-K22, three cases). Tomas, in a bubble from the hatch, says that there is a box of samples in Swift for Noor (W-K23). The tray shows [practise again], still, and [go on] with the outline.

## Which press is the next one

Named in each step. During every approach nothing has the outline. [take over] never has it.

## Discoveries (each once only)

- `dock.align`: the first time a contact print is opened large, or the close look of step 7 is opened. `at` is the print or the bracket.
- `dock.compare`: step 5. `at` is the two discs.
- `dock.takeover`: step 9. `at` is the docking screen.

## What each choice changes

Swift stays docked at the aft port for the rest of the game and shows on the station map. The Crew Board gains one card under Florence (her corrections, with the two counts of puffs) and one under the astronaut or the child (the take-over), from `station/board.js` (W-B5 and W-B6).

## How the child tries again

[practise again] opens the trainer with a choice of approaches (W-K24): the same one, one with a stronger drift, and one that comes in at an angle, as Part 2's replay asks; each can be flown by hand or with guidance, and each makes a contact print that is added to the row. The real approach is not repeated inside the level. From the station map the whole level can be played again.

## The record

`dock: { first, shown }`, each `{ hand: { puffs, approaches, offset, zara }, guided: { puffs, offset }, real: { bumps, tookOverAt, guided, by } }`. Ready-made: by hand 19 puffs, two approaches, 7 centimetres; guided 6 puffs, 1 centimetre; no bumps, taken over at 18 metres with guidance, by the child.

## Sounds

The eight-bit piece of music, quietly, during the two trainer runs; no music in the real approach. A short soft hiss for each puff; a low soft thump for the bumper; Autodock's two square notes when it locks and one falling note when it lets go; the two-second quiet and the double click of the latches.

## The counts expected

`moveOn` 5, `decisions` at least 5 (how to fly each run, whether to look, when to take over, what to do after), `nexts` 7, `firstAction` within 30 seconds of the last page, `longestWait` at most 12 seconds: in the real approach Florence's sentence at 20 metres comes 10 seconds in.

## The sample path for `play.mjs`

The pages with "Show me"; a hand-flown run with one bump; its contact print opened; the guided run following every diamond; [compare the paths]; the real approach, a click on the bracket at 24 metres, [take over] at 18 metres with [guide me] on; the latch; [go on]. A second path, `--careless`, never clicks on the trainer and ends not docked, goes on, lets Autodock bump twice, takes over, empties the tank by clicking one place, and then docks on the second approach with [guide me].

## Names for `?at=`

`told-1` to `told-4`, `hand`, `hand-bump`, `hand-latch`, `asked`, `guided`, `compare`, `real`, `aim`, `bump`, `held`, `took`, `docked`, `hand-not-docked`, `tank-empty`, `real-again`.

## Finished when (each with a picture at both sizes)

1. Zara is at her size and her face is lit by the screen.
2. The trainer and the real camera cannot be mistaken for one another.
3. A puff moves the target as the numbers say, shown in three pictures half a second apart.
4. A diamond stands exactly where a click brings the cross home, proved by the model and by a picture.
5. Autodock's bracket is plainly on the blanket and not on the cross, at 30, 20 and 10 metres.
6. The close look and the contact prints never lie over the docking screen.
7. [take over] never has the turning outline.
8. `mouse.mjs` docks by hand with the real mouse, and docks by following the diamonds.

## The three things most likely to go wrong

1. The feel of the puffs decides the level. A puff that is too strong makes it a fight, and one that is too weak makes it dull. The builder flies it with the real mouse at normal speed and tunes the 2 centimetres a second, and says so.
2. The model must run on its own clock, because the cloud machine draws one or two pictures a second.
3. The real approach is mostly watching. Autodock's bracket must be large and plainly wrong, and Florence's fact must be in the band by 20 metres, or the child will not know there is anything to do.

## The measures and the tank (Part 2's record)

The record says that "docking accuracy, time and fuel use are compared". These are in the level as follows, and they win over anything above that disagrees.

- **Three measures are kept for every run:** accuracy, the distance of the probe from the middle at contact, in centimetres; time, the stopwatch from 30 metres to the latch, in seconds, with every extra approach counted in; and fuel, the puffs of gas used out of 40.
- **A contact print carries all three figures** under its disc, with their words.
- **At `compare`** the two discs each have their three figures under them, in the same order, so that by hand and with Florence's corrections can be read across. With the ready-made record they read: by hand, 7 centimetres, 74 seconds and 19 puffs; with Florence, 1 centimetre, 50 seconds and 6 puffs.
- **At `docked`** a third row stands with them for the real approach, and Autodock's own two approaches are shown as "40 centimetres" with no latch.
- **A run that ended not docked** shows a cross, its time and its puffs, and no accuracy.
- **[practise again]** keeps every earlier print in the row, so that the child can beat their own figures.

**Also finished when:** the three figures on the screen's frame can be read at both sizes during an approach; the tank's bar and figure agree; a run that ends not docked shows its print with a cross and offers [fly it again].

## Words this level needs

- **W-K1.** Page `told-1`, with Zara's bubble. It must say that the supply craft Swift is twenty minutes away, that it has to dock with the station, and that there is time to practise on the trainer.
- **W-K2.** Page `told-2`. It must say that the cross has to be in the middle of the screen when the craft arrives.
- **W-K3.** Page `told-3`, the page to try. It must ask the child to click on the screen, and say that each click is one puff of gas that pushes the craft towards the click.
- **W-K4.** Page `told-4`. It must say that nothing stops by itself in space, so a slide has to be stopped with a puff the other way.
- **W-K5.** The button [fly it by hand].
- **W-K6.** One word or two on the trainer's frame that says it is the trainer.
- **W-K7.** Zara's line at a bump on the trainer. It must be kind and say that the bumper is soft and the craft will come round again.
- **W-K8.** Zara's line when a run ends not docked, two cases: after a third bump, and with the tank empty. Each must say plainly what happened and that it happens to every pilot in training, with no blame.
- **W-K9.** Florence at `asked`, chosen from the record. It must give the number of puffs, the number of approaches and how far from the middle the probe touched.
- **W-K10.** Zara's bubble. It must say that she trained for months to do that by hand, and that Florence can work out each correction exactly.
- **W-K11.** The button [fly it with Florence].
- **W-K12.** The button [compare the paths].
- **W-K13.** Florence at `compare`. It must state what the two paths show, with both counts of puffs.
- **W-K14.** The button [bring Swift in].
- **W-K15.** Florence at `real`. It must say that Swift's own docking computer, Autodock, flies the real approach, that the child is the one watching it, and that [take over] is there if it is needed.
- **W-K16.** Beside the close look. It must state that Autodock's camera is aiming at a shiny corner of blanket, 40 centimetres from the cross.
- **W-K17.** Florence at 20 metres. It must state that the station's laser puts the middle of the port 40 centimetres to the right of where Autodock is aiming. It must not tell the child to take over.
- **W-K18.** Florence after the second bump, held. It must say that Autodock made the same approach twice, touched 40 centimetres from the middle both times, and is now holding.
- **W-K19 to W-K21.** Three result lines, each a short name of a check with places for its counts: by hand, with Florence's corrections, and Autodock.
- **W-K22.** Florence at `docked`, three cases: the child took over before a bump; the child took over after a bump; the child took over, ended not docked and flew it again. Each must say what Autodock did, what the watcher saw and what happened.
- **W-K23.** Tomas's bubble. It must say that Swift has brought a box of samples for Noor.
- **W-K24.** [practise again] and its three choices of approach: the same, a stronger drift, an approach at an angle.
- **W-K25.** The buttons [guide me], [take over], [fly it again] and [go on]. [guide me] must show whether it is on or off in words as well as by its look.
- **W-K26.** The words for "metres" and "puffs" on the screen's frame.
- **W-B5 and W-B6.** Two cards for the Crew Board, in the cases of the record: Florence's corrections, and the take-over.
- **W-K27.** The words for the three measures and their units: accuracy in centimetres, time in seconds, and gas in puffs, with the word for the tank and for "not docked".
- **W-K28.** Florence when the child's own flying of the real approach ends not docked, two cases: a third bump, and an empty tank. Each must state what happened and that Swift is backing out with a full tank to come in again.
