# Level 7: Assistive Design Studio

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 9 minutes, free. Port 9628.

## What this level is for

The child has the Lab to themselves in the evening and designs a Helper Hand, a control panel and a band that look the way the child likes, fits attachments to the hand, and plays with them on a table of things that each answer in their own way. Nothing is measured, nothing is right or wrong, and nothing here changes the recorded mission or the rewards.

The record: "Assistive Design Studio. Customise the appearance of the hand, control panel and wearable; choose colours, materials and simple interchangeable attachments; test them on a range of neutral objects. No health profile, personal data entry, real diagnosis or competitive performance score."

## Place, camera, time and light

- **The Lab in an evening that does not end.** The lamps are on, warm white. The arched windows are deep blue with the street's lights beyond and now and then a lit tram. The Design Wall, full of the day's notes, is soft in the background.
- **Camera place A, the turntable:** at a round wooden turntable on the Build Bench, a little above, with the hand, the panel and the band standing on it. The shelves of colours, materials and attachments are round it.
- **Camera place B, the play table:** a two-second glide to the right, to a low table with the play things, and the hand on a short arm that the child steers.
- The child changes place with two small still yellow buttons at the picture's lower left, [design] and [play] (W-X2). The camera never moves while something is held.

## The arrangement in the picture of 1280 by 524

**Place A.** The turntable is in the middle, from 420 to 860 across and 150 to 470 down, and turns when its rim (a yellow ring) is dragged. On it stand the hand (left), the panel (front) and the band (right), each large enough to see its pattern. Round it:

- **Colours**, at the left, from 60 to 380 across and 110 to 260 down: twelve small pots of colour on a rack, each on a yellow plate: teal, sky blue, navy, leaf green, mint, coral, berry, plum, lilac, white, charcoal and copper-brown. No pot is yellow or gold.
- **Materials**, at the left, from 60 to 380 across and 290 to 470 down: six rolls on a rack: matt, glossy, wood, woven cloth, clear, and speckled like a pebble; and under them five stamps for patterns: plain, stripes, spots, stars and leaves.
- **Attachments**, at the right, from 900 to 1230 across and 110 to 470 down: nine things on pegs, each on a yellow plate: the wrap grip, the pinch grip, the flat grip, a holder for a paintbrush, a holder for a spoon, a hook, a holder for a drumstick, a small torch, and a soft duster.
- **Panel parts**, in a tray in front of the turntable, from 480 to 800 across and 475 to 520 down: four button caps in the shapes of a circle, a square, a star and a heart.
- **The shelf of saved designs** is the bookcase behind the turntable, from 440 to 840 across and 95 to 140 down: three places, each a small yellow plate.

**Place B.** The play table is from 200 to 1080 across and 250 to 500 down. The hand, on a jointed arm, follows the pointer over the table. On the table: a rubber ball, a tower of four wooden blocks, a small brass bell on a stand (brown brass, not yellow), a pot of paint in the hand's own colour beside a sheet of paper, a xylophone of five bars, a bag with a loop, a dark box with a hole in its side, and a feather.

The tray in Florence's band holds the creative frame's own buttons: [undo], [start again] and the way out.

## What the child can do

**In place A.**

- Pick up a pot of colour and touch it to any part of the hand (the shell, each finger's joints, the wrist ring), the panel (its box, each cap) or the band (its strap, each pad). Colour spreads over that part from where it was touched.
- Pick up a roll of material and wrap it round the hand's shell, the panel's box or the band's strap.
- Press a stamp on to any coloured part, to give it a pattern in white or, with a second press, in charcoal.
- Take an attachment off its peg and snap it into either of the hand's two sockets. An attachment pulled out goes back to its peg by itself.
- Drop a cap on to any of the panel's buttons.
- Turn the turntable to see it all from every side.
- Drag the whole turntable's set to one of the three shelf places to save it there, and drag a saved set back to work on it again. A fourth design replaces whichever place the child drops it on, after one question.

**In place B.** The hand uses whichever two attachments are fitted; a click on the hand swaps which is forward. The child moves the hand over a thing and clicks, and the thing answers that attachment in its own way. The table of answers is in `lab/play-model.js` and has an answer for every pair of attachment and thing, of which these are the ones that must be most worth finding:

- the wrap grip lifts the ball and lets it bounce; the pinch grip picks up the feather and it drifts down; the flat grip pushes the tower over, block by block;
- the paintbrush, dipped in the pot, paints on the paper wherever the hand is dragged, in the hand's own colour and with the hand's own pattern as its stroke;
- the drumstick plays the xylophone's five bars and rings the bell;
- the spoon stirs the pot of paint and comes out dripping;
- the hook lifts the bag by its loop and swings it;
- the torch, pointed into the dark box, shows a small knitted rabbit asleep inside; pointed at Rivet, it makes him blink;
- the duster makes the feather dance and tickles Rivet, who pulls his head in.

Every other pair has a small, kind answer of its own (the hook taps the bell once; the spoon balances the ball for a moment and drops it). Nothing is counted and nothing is praised or marked. The blocks, the ball and the paper put themselves back when [tidy the table] (W-X3), a small still button on the table's edge, is pressed.

## How it begins and ends

- It is the `creative` step of `closing()`. It opens with `invite()` of the shared Explorer code: the invitation's picture is the turntable with a hand in spots and stripes holding a paintbrush, Florence's sentence is W-X1, and there is no challenge sentence.
- The world is kept with `creativeFrame({ key: 'healthtech.creative.v1', read, write, onLeave })`. `read()` gives the three saved designs, the design on the turntable (every part's colour, material and pattern, the two attachments and the caps) and the painting on the paper as a list of strokes. `changed()` is called when a pot, roll, stamp, attachment or cap is put down, when a set is saved, and when a brush stroke ends.
- The untouched world, to which [start again] returns, is the hand as the child built it in level 2, in white with grey joints, with the first try's parts if level 2 was not played.
- The way out leads on to the Mission Debrief. The round map button leads to the Lab map. Leaving at once is allowed.
- While it is open the discovery glass is hidden and no discovery can be made.
- Nothing asks for a name, an age or anything about the child, and no design can be given a typed title. A saved design is known by its place on the shelf.

## Which press is the next one

After the invitation's own button, nothing in this level ever has the turning outline, because everything here is the child's choice.

## Raising the level in this level

- **Visual.** The evening Lab is the cosiest picture of the game: lamps, deep blue windows, the lit tram, reflections in the dark glass. Materials are the point of this level and each must look like itself on the turning hand: glossy shows the lamps as moving highlights, wood shows grain, woven cloth shows weave, clear shows the joints inside, speckled shows flecks. Alive before any click: the turntable creeps round slowly by itself until touched, the pots' colours catch the lamp, the attachments sway a little on their pegs, the feather stirs, Rivet is asleep under the play table with one foot twitching.
- **Interactive.** Colour is put on by touching, and spreads from the touch. A roll of material unwinds behind the pointer and wraps as it is drawn round. A stamp is pressed down and lifts with the pattern left behind. Attachments snap in with the part snap from the Build Bench. The turntable has weight and keeps turning a little after it is let go. In place B the hand follows the pointer on its jointed arm with a slight lag and sway, and painting is continuous: the stroke follows the hand for as long as the child drags.
- **Effects.** Colour's spread; the wrap; the stamp's print; wet paint that shines for two seconds and then dries matt; drips from the spoon; the torch's cone of light with dust in it, and the sleeping rabbit it finds; the feather's drift; the tower's fall with each block bouncing once; the bag's swing.
- **Experience.** This is the hour's exhale after its high point: quiet, slow and the child's own. The thing a child would show a friend is their own painting, made by a hand they designed, in that hand's colours.
- **Sound and music.** The brush's wet stroke; colour's soft bloom; the roll's unwinding; the stamp's thump; the part snap; the turntable's low rumble; the ball's bounces; the blocks' wooden clatter; the bell; the xylophone's five notes, which are the first five notes of the hour's tune, so a child who plays them in order hears it; the feather's nothing; Rivet's "hm". The "creative play" music: slow felt piano and a soft pad, looping without a seam, quiet enough for the xylophone to be heard over it.

## Discoveries

None, and `found()` does nothing here.

## The record

`healthtech.creative.v1`, through the creative frame only. This level writes nothing to `healthtech.v1`.

## The counts expected

`moveOn` 1 (the way out), `decisions` are not counted, `nexts` 0.

## The sample path for `play.mjs`

The invitation's button; coral on the shell; stripes; the wood roll round the panel; a star cap; the paintbrush and the drumstick into the sockets; save to the first shelf place; [play]; paint one stroke; swap to the drumstick and play three bars; [undo] three times; [start again], yes; [undo] (everything is back); the way out. A second path leaves at once.

## Names for `?at=`

`invite`, `design`, `design-coloured`, `design-wrapped`, `saved`, `play`, `play-paint`, `play-torch`, `play-tower`, `reset-ask`.

## Finished when (each with a picture at both sizes)

1. Six pictures of the same hand in the six materials can each be named by a child.
2. No pot, roll, peg, cap or plate is yellow except its yellow plate or ring, and none overlaps another or the turntable's rim.
3. Colour is half-way across a part in one picture.
4. A painted stroke on the paper is in the hand's own colour and pattern.
5. The torch's light shows the rabbit in the box.
6. Leaving and coming back shows the same designs and the same painting; [undo] takes back the last change; [start again] can itself be undone.
7. The recorded mission, the rewards and the ledger are the same before and after a visit (`play.mjs` compares the keys).
8. `mouse.mjs` colours a part, wraps a material, snaps an attachment and paints a stroke with the real mouse.

## The three things most likely to go wrong

1. Too many shelves round the turntable may crowd the picture at 1280 by 720. If any plate would be under 56 pixels or nearer than 64 pixels to the next, the patterns' stamps move into a drawer that opens from the materials rack, and the builder says so.
2. Nine attachments and eight things are 72 answers. Each needs only a second of movement and a sound, but each must exist: a click that does nothing would feel broken, which is the owner's own word for it.
3. A design studio can drift into a form with swatches. Everything is done by bringing a real thing to the hand, never by clicking a list.
