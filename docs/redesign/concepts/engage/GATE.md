# The gate for the shared pieces of the engagement round

This is the judgment that section 3 of `docs/redesign/engagement/BUILD-PLAN.md` asks for before any game is started. It was written on 31 December 2026 by a design agent who did not design or build the pieces. It is information for the main session and for the builders. It approves no release.

## What I looked at, and what I could not judge

I read section 0, section 1 and section 3 of the plan, the `README.md` and the four notes of the builders, and the code of `burst.js`, `lamp.js`, `toy.js`, and the parts of `wave.js`, `sound.js`, `hand.js`, `reveal.js` and `explorer.css` that hold the numbers. I looked at the four contact sheets, and opened these pictures at full size: the wave, the pulse, the small and the large bursts, the lamp, the hand, two toys, the arrival of the Eco Town postcard at 0.6 seconds, and the stamp's ink on the Eco Town and the Mars Farm postcards, enlarged three times. I took no new pictures, because the builders' pictures were enough for every point below.

Nobody can judge these things in the cloud machine, and I have not judged them:

- any sound, bed, note, chord or tune, and whether they sit well together;
- the music's moods, layers and stages, and whether the layers are on the beat to an ear;
- the feel of the lag in carrying, of the heavier pull, of the tremble and of the lamp following the pointer;
- whether any movement is smooth, and how the slowed time, the jolt and the lean feel.

So every "pass" below means that the piece matches the plan's numbers, keeps the owner's rules in the pictures, and looks in still pictures like something a child would enjoy. A person with a loudspeaker and a graphics card must still play the demonstration page once. The plan allows the games to go on without that, and I agree, on one condition that is written under E7.

## The verdict in short

Seven pieces pass as they are: `base.js`, `pieces.js`, carrying (E2), the hand (E3), the breath and camera moves (E6), the music's code (E7) and the lamp (E10, with a rule of use). Four pieces need a small change before any game uses them: the sound set (E1), the bursts (E4), the pulse of the wave file (E5) and the reward moment (E8). One piece does not pass as built: the toy responses (E9), whose answers are too slight to see.

No piece breaks a rule. The points I checked for the rules are in their own section below.

## Each piece

### base.js and pieces.js

They pass. The rule that turns any colour near the pressable yellow into cream takes in the games' other yellows and leaves the cream and the lamp's colour alone, which is what the plan wants. One addition to `base.js` is required, and it is described under E4: a small function that works out `unit` from the camera, so that twenty builders do not each guess it.

### E1. The sound set

It passes on paper, with one change. The builder measured every made sound and none is stronger than 0.12, and the notes of a row stay within what the recorded note can play. Whether a child would want to hear these sounds again cannot be said here.

The change that is required: `chord({ size: 'l' })` must no longer play `jingle.mp3`. My decision and its reasons are under "The open points", point 5.

### E2. Carrying with weight

It passes, and I think it would make a child want to pick the thing up again. The pictures show the tilt against travel, the shadow that shrinks, the lean towards a place and the squash on landing, for light, normal and heavy things, and the same for a card on the page. Every place pulls equally, so the pull gives no answer away. The measured lag is half a picture shorter than the plan's numbers, and that is close enough. The page kind has no shadow, as the plan's interface has none, and I accept that.

### E3. The hand

It passes. The pictures show a hold that waits where the child let go, a pull, a lever with notches, a turn with stops and a rub that uncovers a picture cell by cell. Nothing is lost by letting go, nothing is timed, a plain click does the same, and the do-nothing path exists for all four. The rub is the one I would expect a child to do again for its own sake. Its feel is the part of this whole round that most needs a person's hand, because a pull that grows heavier can feel either satisfying or sticky and a still picture cannot tell which.

### E4. The small burst set

It reaches the plan, and the blocks are solid and crisp with no soft cloud. Up close it is a pleasure: the large picture of all ten kinds looks like a handful of toy bricks thrown in the air. But it does not yet work at the distance from which most levels are seen, and sparks are dark in dark scenes. Two changes are required.

1. **Size on the screen.** The demonstration's camera is very close: one unit of the scene is about 200 pixels wide there, so a block is 8 to 18 pixels across. In the wave scene of the same demonstration a person is about 70 pixels tall, which is how most levels look, and there a block would be 2 to 4 pixels, which a child cannot see. My decision and the sizes are under "The open points", point 1. The change to the code is one function in `base.js`, `unitFor(camera, at, view)`, that gives `unit` for a point in the scene by that rule, and one more option on `burst()` and `ring()`, `unit`, that wins over the scene's own for that one burst.
2. **Sparks that shine.** Sparks must be drawn without the scene's light. The decision is under point 2.

With those two changes I expect a child to want to cause the burst again, which is the purpose of the piece.

### E5. The wave, the pulse and the row of notes

The wave passes. In the pictures the light spreads across the grass from the place where the child acted, the windows of the homes light one after another, and the wash lies on the ground under the figures' feet and never over them. It has no edge that could be taken for a ring. The going-out and the reduced-motion form are both right.

The pulse needs one change. Its bead is 0.15 units across, which is about 9 pixels in the wave scene. The lamps on the posts that it lights carry the moment, and the bead itself is almost lost. The bead must be 16 pixels across on the screen at a picture 1280 wide, and its tail 28 pixels long, whatever the camera. `unitFor()` gives this as well; the sizes are under point 1.

### E6. The held breath and the camera moves

It passes. The picture of the breath is evenly a little darker, by the level lowering its own light and not by a sheet over the picture, and the picture afterwards is as before. The lean brings the camera down among the people, which is the view a child likes best. Slowed time and the jolt cannot be judged in still pictures. The limits in the code (a jolt at most once in two seconds, a breath of at most one second) are the plan's.

### E7. Music that listens

The code passes, and I cannot say more than that. The builder proved that a game which calls none of the new functions makes the same 153 calls to the browser's sound as before, and that Eco Town and City Streets give the same loudness at seven moments. I accept the third filter, the sixth mood `alone`, `much`, and the way a mood or a layer is given back to the stage, because section 2.19 cannot be built without them.

One condition follows from what cannot be heard. Rule MU-a puts the opening of every game into the mood `far`, so it changes the first sound a child hears in all twenty games. Nothing of this round should be released until a person has listened to one opening, one dip, the five moods and each layer on a loudspeaker. Building may go on meanwhile.

My decision on the two layers that sound with only one piece is under point 9.

### E8. The reward moment

It reaches the plan and I think it is the best piece of the round: at 0.6 seconds the Eco Town postcard is half developed with the badge already dropping in, and at 1.7 seconds the words have arrived. The picture is never blurred and it is fully sharp at the end. A press finishes it at once. Reduced motion shows everything at once. The turning outline waits three seconds, as rule 14 asks.

Two changes are required.

1. **The ink can hardly be seen.** The eight specks are 2 to 4 pixels across. Enlarged three times I can find them on the pale Mars Farm postcard and can barely find them on the dark Eco Town sky. The change is under point 3.
2. **Two chimes and two tunes.** This is not a fault in the piece, but the piece must not be released before five Mars games have been changed. The decision is under point 6.

The demonstration's script `rewards-demo/shots.mjs` must also wait 1.5 seconds longer before its pictures 01 and 02, as the builder says, or its own check will picture the middle of the arrival.

### E9. Toy responses

It does not pass as built. The piece keeps the plan's numbers exactly, and the plan's numbers are too small. In the builders' own pictures, taken three times during each answer, I can see the person hop and turn the head, the machine's lamp blink, the snow fall from the tree and the weightless box turn over. I cannot see any difference at all between the three pictures of the metal bin, of the glass, of the cloth or of the plant, and a child who clicks one of those and sees nothing will think the game is broken, which is the fault this piece exists to cure. The owner's words were that everything a child sees should respond, "otherwise it feels broken".

The exact changes are under point 8. With them the piece should be pictured again, three pictures for each material, and each answer must be plain in at least one of the three at 1280 by 720 without enlarging.

### E10. A light in the hand

It passes. In the dark scene of the demonstration the pool is a warm, soft light that picks out two or three blocks and leaves the rest readable, and it adds light and darkens nothing. It needs no change of code. It needs a rule of use, because on brighter ground the same lamp gives a glaring lime-coloured disc; the rule is under point 4.

## The rules

I looked for three things in every piece.

**Yellow on a thing that cannot be pressed.** I found none. The yellow in the pictures is on the demonstration's own handles, crates and card, which are all things the child drags or presses. Sparks and washes are cream. The stamp's ink is a dark old gold (`#a9781c`), which is far from the pressable yellow and was the stamp's colour before this round. One thing comes close and is dealt with under point 4: the lamp's pool on bright green ground turns a bright yellow-green, and a glowing round patch of that colour on the ground is too near to the yellow rings that mark pressable places.

**Blur or a veil over what the child looks at.** I found none. The bursts are solid. The breath lowers the scene's own light. The wash of a wave is a patch of light lying on the ground, and it must stay off any ground that carries something to read (see the builders' rules). The developing postcard is the nearest thing to a pale sheet: for 1.2 seconds the picture is pale over paper. I accept it, because it lasts a little over a second, happens once, is never soft, ends fully sharp and can be skipped by any press, and because the child has not yet begun to read the picture.

**Anything that can be failed or that presses the child.** I found none. A hold keeps what it has, a pull springs back and may be pulled again, a missed drop glides home with a soft sound, an incomplete row of notes simply stops, and no result is marked by music as poor.

## The open points, decided

### 1. Bursts and beads that are too small when the camera is far

A burst is sized for the screen and not for the scene. At a picture 1280 pixels wide, a block of a burst is between 7 and 15 pixels across, and 11 pixels on average. A leaf, a streamer or a piece of confetti is 14 pixels in its longest direction on average. The bead of a pulse is 16 pixels across and its tail 28 pixels long.

In numbers: let P be the number of pixels that one unit of the scene covers at the place of the burst, at a picture 1280 wide. Then `unit` for a burst is 170 divided by P, and `unit` for a pulse is 107 divided by P. Two limits apply. `unit` for a burst is never less than 0.7. And a block is never larger than a fifth of the height of a person standing in the same scene, so where a person is 1.5 units tall, `unit` is at most 3.3; where the rule would ask for more than that, the builder uses the next size up (medium for small, large for medium) and keeps `unit` at the limit, so that the burst is seen by its number of blocks.

On the screen this gives a small burst about 60 pixels across at its widest, a medium burst about 130 pixels and a large burst about 260 pixels, which is a fifth of the picture and is right for the largest moments. A burst on the page (`burstDom`) already has these sizes and does not change.

The required change is the function `unitFor(camera, at, view)` in `base.js` and the option `unit` on `burst()`, `ring()` and `pulse()`. A builder then writes `bursts.burst('dust', p, { unit: unitFor(camera, p, view) })` and never works P out by hand.

### 2. Sparks that are dark in dark scenes

Sparks shine. They are drawn in a second instanced mesh with a material that takes no light (`MeshBasicMaterial`, not tone-mapped), in cream `#fff3d6` and white, as now. No other kind changes: dust, soil, snow, drops and the rest go on taking the scene's light, because a snowflake that glows in the dark would look wrong. Sparks have no glow or halo round them; they are small bright solid blocks.

### 3. Ink specks that are faint on dark postcards

The specks become larger and get a pale edge. Their sizes in `INK` in `reveal.js` are multiplied by 1.7, so that their radii run from 1.9 to 3.7 where they now run from 1.1 to 2.2, which makes each speck 4 to 7 pixels across. Each speck gets an edge of 0.8 in cream (`stroke="#fff3d6" stroke-width="0.8"`). On a dark picture the edge makes the speck stand out; on the pale card and its white border the edge cannot be seen and the speck looks as it does now, only larger. The colour, the number (eight), the distance of 10 pixels and the 0.25 seconds stay. The pictures `eco-ink-close`, `mfarm-ink-close` and `demo-ink-close` are taken again, and all eight specks must be countable in the Eco Town one at three times enlargement.

### 4. The lamp's pool on bright ground

The lamp is for scenes that are dark, and its strength follows the ground. The builder takes one picture of the level as dimmed, without the lamp, and reads the brightness of the ground where the child will sweep, as a share of white.

- Where the ground is darker than 25 per cent, the lamp is used at its usual strength of 6.
- Where the ground is between 25 and 45 per cent, the strength is 3 and the lamp's colour is `#fff0dc`, which is less orange, so that green ground does not turn lime.
- Where the ground is brighter than 45 per cent, the lamp is not used. The picture `lamp-day` shows that it does nothing there in any case.

In every case the builder takes one picture with the lamp on, and the middle of the pool must be no brighter than 80 per cent of white, with no colour channel at its limit. If it is, the strength is halved until it passes. No change of code is needed.

### 5. The large chord that ends in a tune which a closing also plays

The tune belongs to the reward. `jingle.mp3` is played by `reveal()` and by nothing in `engage/`. `chord({ size: 'l' })` loses its tune and becomes a larger chord made in the browser instead: the same three notes, with a fourth note one octave above the lowest (523.2 hertz) that enters 0.15 seconds after the others, the whole lasting 1.6 seconds, at the same strength for each note as now.

For the games this means that a child hears the tune once in a game's ending, at the postcard, and that it stays special. Where the plan asks a game to play the recorded tune at its own great moment (the flag in Mars Landing is one), the builder plays the large chord there. If a builder finds an existing tune in a game's own closing that sounds within ten seconds of the reveal's, the game's own goes.

### 6. Two chimes or two tunes in the Mars games' reward

The shared reveal wins and the game's own sound goes. In Mars Landing, Mars Farm, Mars Signal Crisis and Mars Mayor, the game's own `chime()` just before `reveal()` is removed, so that the badge's chime is the only one. In Space Station, the game's own tune 0.3 seconds after the reveal begins is removed, and the call does not pass `tune: false`, so that the tune comes at the last stage as in every other game.

These five lines are in the games' own folders and belong to their builders in batches 3 and 4. Until they are made, the changed `reveal.js` must not be released, because the live Mars games would play two chimes 0.8 seconds apart. If the reveal has to be released earlier, those five lines are made first, as a repair by one builder.

### 7. How long a spark lives

Each spark lives 0.3 seconds, as the plan says, and the builder's choice stands: a small burst of sparks is over in 0.5 seconds, and a medium or a large one goes on throwing new sparks for its 0.8 or 1.4 seconds. That is how sparks from a grinder or a weld behave, and it is why the large burst of sparks in the picture reads as a spray and not as one puff. With `unitFor()` the sparks also fly a fixed distance on the screen, about 90 pixels for a small burst, so they are seen in their short life.

### 8. Toy answers that can hardly be seen

Every answer becomes larger, and there is a floor. These numbers replace the plan's in section E9.

- **Cloth** sways 12 degrees (it was 8) and settles in 0.6 seconds.
- **Metal** rattles by 4 pixels for 0.35 seconds (it was 2 pixels for 0.3 seconds), and also tips 3 degrees and back.
- **Glass** now moves: it tips 5 degrees about its foot and comes back in 0.3 seconds, with its `plink`. It had a sound only.
- **A plant** parts by 14 degrees (it was 10) and springs back in 0.45 seconds.
- **A person** hops 10 per cent of their height (it was 6) and turns the head as now.
- **A machine** shivers by 4 pixels for 0.35 seconds, and its lamp stays lit for 0.25 seconds of that.
- **Snow** shakes by 8 degrees (it was 5), with its burst.
- **Water** and **a weightless thing** stay as they are, apart from the size of the water's burst and ring, which follow point 1.
- **The floor.** When the camera is given, the largest movement of any answer is at least 5 pixels on the screen at a picture 1280 wide. If the numbers above give less, because the thing is small or far away, the piece enlarges the answer until it reaches 5 pixels, up to twice the numbers above and no further. A builder always gives the camera.
- **The strong answer** stays 1.6 times the plain one.
- **Reduced motion** stays as it is: the sound and at most 2 pixels.

No answer gains an outline, a ring, a glow or a hand pointer, and a person's hop stays a cheerful one.

### 9. Two layers that sound with only one piece

This was not on the list given to me, but the games cannot be built without an answer. The rule of the plan stands until a person has listened: `drone` and `bells` sound only while `summer-park` plays. Where an item asks for four layers one after another and another piece is playing (the walking bus in Eco Town's School, the dawn in Power City), the builder uses these four steps in place of the four layers: `pulse`, then `shaker`, then the mood `full`, then the mood `bright`. Where an item asks for "the layer drone alone" with another piece (Mars Landing's Dust Storm, Mars Signal Crisis), the builder uses the mood `alone` with `much: 0.85`, which leaves the piece very quiet, and no layer. No builder changes which piece a level plays in order to get the layers.

## Changes required before any game uses the pieces

One builder makes these, between batch 0 and batch 1, and takes the named pictures again. They touch only `engage/` and `explorer/`.

1. `base.js`: add `unitFor(camera, at, view)` by the rule of point 1.
2. `burst.js`: add `unit` to `burst()` and `ring()`; draw sparks without the scene's light (point 2).
3. `wave.js`: add `unit` to each call of `pulse()` if it is not already taken per call, so that `unitFor()` can be used (point 1).
4. `sound.js`: take the tune out of the large chord and add the fourth note (point 5).
5. `toy.js`: the numbers and the floor of point 8, with three pictures of each material.
6. `explorer/reveal.js`: the larger specks with the cream edge (point 3), with the three close pictures; and `rewards-demo/shots.mjs` waits 1.5 seconds longer before pictures 01 and 02.
7. `README.md`: the section "For every game builder" below is added to it, or the page points here.

I should see the new pictures of the toys, of one far burst and one far pulse made with `unitFor()`, of sparks in the dark scene, and of the ink, before batch 1 starts. That is one small contact sheet.

## For every game builder

These rules follow from the judgment above. They stand beside the rules in section 0 of the plan and the `README.md` of this folder.

1. **Size every burst and every pulse for the screen.** Pass `unit: unitFor(camera, at, view)` each time. Never rely on the default of 1 unless your camera is as close as the demonstration's.
2. **Look at one picture of every burst at 1280 by 720 without enlarging it.** If you cannot see the blocks at once, the burst is too small, and you use the next size up. A burst nobody sees is worse than none.
3. **Keep the largest burst for the largest moments.** Size large, streamers and confetti appear only where part 2 of the plan names them.
4. **Keep bursts and washes off faces, off figures the child must read, off pressable things and off anything written.** The wash of a wave never lies on ground that carries a sign, a marking, a number or a ring that the child needs at that moment.
5. **No effect is yellow, and no effect looks like a ring on the ground.** If a light on the ground comes out yellow or lime in your picture, lower it or change its colour to cream.
6. **Use the lamp only in a dark scene, at the strength that point 4 gives for your ground,** and take the one picture that proves the pool is not glaring. Everything that can be pressed must be findable with the lamp off.
7. **Always give the camera to a toy answer,** and picture each toy three times during its answer. The answer must be plain in one of the three.
8. **A toy is never needed, never outlined and never changes the pointer.** Nothing that can be pressed is given a toy answer.
9. **The recorded tune is played by the reward and by nothing else.** Use `chord({ size: 'l' })` for your own great moment. If your game's closing already plays a chime or a tune within ten seconds of the reveal's own, remove the game's own.
10. **After a wave, a large burst or the reward, the rings and the turning outline wait three seconds** (`after(3, showRings)`), and then only the most likely next press shows.
11. **Never start a breath, slowed time, a jolt or a lean while the child is in the middle of an action,** and never let one hide a button the child needs.
12. **The hand never passes strength, length or speed to the level's result.** The level reads only "done", or the chosen notch or stop. Every handle has its plain click and its do-nothing path, and you prove all three ways.
13. **Draw the tremble and the hint yourself, on the handle, from the values the piece gives you.** The handle carries the turning outline as the next press. Add no arrow and no word.
14. **In a dragging scene, give every place to `places`, right and wrong alike,** so that the lean towards a place never tells the answer.
15. **Call `stage(n)` when a level opens and again when it closes,** send a long quiet passage as a mood and not as a dip, and do not expect `drone` or `bells` with any piece but `summer-park`; point 9 says what to use in their place.
16. **Do not write a test for reduced motion round a piece,** and do not divide by your level's speed as well. Both are done inside the pieces.
17. **Say in your notes what a person must still judge.** You cannot hear or feel anything in the cloud machine, and neither could I. List each sound, each movement and each piece of music that your items add, so that the person who plays knows where to listen.

## Second look

I looked at `pictures/gate-sheet.jpg` and read `NOTES-GATE.md` after the builder had made the required changes. I judged from the sheet alone, which shows the toys at their true size and the ink three times enlarged. As before, I could not hear the new chord or see anything move.

**Each changed piece.**

- **`base.js`, `unitFor()`: it passes.** The far burst of dust made with it is plain to see beside the one made without it, which is a speck.
- **Bursts (E4): they pass.** Sparks are bright in the dark scene while the dust beside them stays as dark as the scene, which is what was asked. The large far confetti is the right size for a great moment. In the sheet it falls across the middle person, which is the demonstration's placing and not a fault of the piece; rule 4 for builders already forbids it in a game.
- **The pulse (E5): it passes.** The bead and its tail can now be followed along the wire at the far camera.
- **The sound set (E1): it passes on paper.** The tune is out of the large chord. A person must still hear the four notes.
- **Toys (E9): they now pass.** Cloth, glass, plant, person, water, snow and the weightless box each answer plainly in at least one of their three pictures, without enlarging. The machine's shiver cannot be seen, but its lamp lights clearly, and that carries the answer. Metal is the weakest: its tip can only just be seen.
- **The reward (E8): it passes.** All eight specks can be counted on the dark Eco Town sky, and they still look like ink on the pale Mars Farm picture.

**The points the builder raised.**

- **A pulse needs `{ pulse: true }`.** I accept this. Rule 1 for builders is therefore read as: pass `unitFor(camera, at, view)` for a burst and a ring, and `unitFor(camera, at, view, { pulse: true })` for a pulse.
- **The cap assumes people 1.5 units tall.** I accept this. A builder whose people have another height passes `{ person: <height> }`, and a builder of a scene with no people passes the height of the thing the child mostly looks at.
- **Metal and the machine move least.** The machine stays as it is. Metal gets the one last change below.
- **The snow burst overlaps a plant.** That is fine. Snow that falls past a neighbouring tree is what snow does. The rule is about faces, figures the child must read, pressable things and anything written.
- **A cream speck lies near a pale cloud.** That is fine. A speck that is lost against a pale patch still leaves seven, and the edge was added for dark pictures.

**One last exact change.** In `toy.js`, metal tips 5 degrees and back (it is 3 now), with its rattle unchanged. This does not need another look from me, and the game builders need not wait for it.

**Whether the game builders may start.** Yes. The pieces match the plan and this gate, and batch 1 may begin. The two conditions on release still stand: the changed reward is not released before the five lines in the Mars games are made (point 6), and nothing of this round is released until a person has listened to the music and the sounds on a loudspeaker.
