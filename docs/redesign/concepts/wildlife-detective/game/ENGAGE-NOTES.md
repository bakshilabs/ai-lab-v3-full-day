# The engagement round of Wildlife Detective

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.5 and 2.19. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence that a child reads or hears was written or changed.

`game/engage.mjs` proves each item with a real mouse, and it uses `game/engage-kit.mjs`. The kit holds the page's clock and moves it on by hand. Nothing is painted between the pictures, because software 3D is slow; `--full` paints every frame. Use `--only shutter,weed,rafts,bow,weeks,ring,music` for some parts, `--calm` for less movement, and `--old <folder>` for the same choices in an unchanged copy. The pictures are in `game/pictures/engage/`, and the contact sheet there is `sheet.jpg`. The pictures are taken without the glow (`?plain`), because this machine draws black patches on water when the glow is on.

The levels reach the shared pieces through one new file, `reserve/engage.js`.

## WD-1. The shutter is pulled up

- The child drags the shutter's ring upwards. The share of the pull sets how far the shutter is open and how far the change of light has gone, with a ratchet at each tick. Below half it falls shut; beyond half it opens. A plain click plays the three seconds as before.
- The ring stays on the bar of the shutter. The bar swings outwards as it rises, so the ring goes to the right while the hand goes up.
- A person must still judge: whether the hand and the bar feel joined, and the sound of the ratchet.

## WD-2. The weed is torn off Buoy 3

- After Buoy 3 has been lifted, its ball of weed is the next press. It stretches with the pull, squeaks, and comes away with a slap and drops, and the canoe rocks by 2 degrees. After a plain click, or after 6 seconds without a press, the ranger pulls it away as before.
- The sentence and the spoken name for this moment were missing at first. The writer has given both since. See "Review repairs".
- A person must still judge: the squeak and the slap.

## WD-3. The rafts are hauled in

- A press on a raft's ring begins a pull towards the bank. The raft, the rope and the volunteer follow the hand with creaks, and the raft tips over the bank with drops. A plain click plays the old two and a half seconds. By the hand a raft takes about one and a half seconds.
- Found and repaired: a browser also reports a click when a thing is pulled and let go somewhere else, and then Florence said that there was nothing to press there. `reserve/click.js` now leaves out a click whose pointer has gone more than 8 pixels.

## WD-4. A lantern at the bow finds the signs

- A lamp follows the pointer over the water and the banks. It is off at the Otter Holt. From the Fork to the Footbridge it has strength 3 in a whiter light, and at the Upper Riffle strength 6 in a warmer light. This is the rule of `engage/GATE.md`, from the measured ground.
- The dusk now goes only four fifths as far as it did (`DUSK_MOST`). At the darkest stop the darkest part of the ground is then 41 per cent of its daytime brightness, and half of it is above 46 per cent; the plan asks for 35. The hour on the Tracker is unchanged.
- At the Footbridge the four wet prints glint when the lamp crosses them, and so do four plain things: two stones of the ledge and two tufts of reeds.
- The plan does not fit here: **the level has no fish scales**, so only the prints are given to the lamp.
- Added beyond the plan: two values in the water's shader in `reserve/water.js`, because a light does not reach that material by itself. Every other level leaves them at nothing, and the water there is as it was.
- The lamp is faint on the far water at the Fork.
- A person must still judge: how the lamp moves, and the whole level with the glow on.

## WD-5. The three weeks answer the hand

- While the child holds the button on the picture, the days go by at double speed. When it is let go, the day stands still, and after 3 seconds without a press it goes on by itself. The weed grows and goes with the days; `setSize` in `reserve/water.js` can now be given the level's own clock.
- Twelve seconds pass without a press, as before.

## WD-6. The animals come home after a breath

- The clear pool is empty for 1 second. Then the fish, the kingfisher, the heron and Ripple arrive over 2.4 seconds, each with its note, and a large chord follows.
- The rings of the fish, which used to come in the second week, and the kingfisher now wait for this moment. Otherwise the pool would not be empty during the breath.
- This happens only when the plan for the weed works. When the weed comes back, no animal arrives, as before.
- The heron has no wings that move, so it comes down with its body still. It is small in the picture, at the far side of the pool.

## WD-7. The ring gathers its threads

- Each thread that the ring takes plays the next note of one scale, and gives its note back when it is let go. When the ring is let go with all four, there is a breath of 0.4 seconds, a large chord, and the light rises by 10 per cent for 1 second.
- The rise of the light can hardly be seen in a still picture.
- A child who took no sample that explains the water can hold three threads at most, as before, and does not hear this chord.

## The music

- The map and the opening play `summer-sunday` at the fullness of the number of finished levels, and the reveal of the ending begins with a breath.
- Levels 1 to 6 have no music until the animals come home. There the piece begins from silence and opens over 6 seconds.
- The held breath before a test and the bright 6 seconds after the best result are built in every level, but they cannot be heard where there is no music.
- A person must still judge: every sound, and all of the music.

## What was checked

- Every item at 1280 by 720, with the usual movement and with less movement (`--calm`): no faults and no page errors. The hand, a plain click and (for the weed and the weeks) doing nothing save the same record, and it is the record that the unchanged game saves.
- One whole play of the joined game at 1280 by 720, from the opening to the three choices: 94 pictures, no problems (`game/pictures/engage-play/`). It presses the shutter, the rafts and the weed with plain clicks or by waiting.
- The levels' own play scripts, run in a separate copy. The Rescue Plan passes whole, after its script was repaired: it looked for a heap that can be pressed, and there has been none since an earlier release. Night Cameras and Rain on the River play through to their results, and then look for the button "Go to the reserve map", which now says "Next". Follow Ripple (up to its question) and The Whole Picture (up to the ring with four threads) stop where the level now asks for one more press than the script gives. The Case Board stops at the stamp; the small helper that skips the instruction pages for these scripts may have pressed something there, and the cause was not followed further. The River at Dawn plays through the three questions and then waits for a later step that did not come under the script; The Quiet River's own script was not run to its end. The change in those two is one line for the music. No script reported a page error. The joined play covers those later steps.
- The scripts of the levels now take `PORT` from the environment.

Not proved: movement at full speed, sound, and the glow, because this machine has no graphics card. Nobody has pulled these things with a real hand.

## Review repairs

These repairs answer `docs/redesign/engagement/review/REVIEW-B.md`, section 2, and use the sentences in `docs/redesign/engagement/review/WORDS-WRITTEN.md` exactly as they are written there.

- The writer's sentence now asks for the weed on Buoy 3 (WD-2), and its ring has the writer's spoken name. The band is empty from the moment the buoy is let go until that sentence comes, and again when the weed is off.
- Ripple (WD-6) swims nearer, side on and with her head up, and is about 115 pixels long on day 21. The small copy of the picture is not seen in the corner.
- The lantern at the bow (WD-4) lights the water and the ripples more strongly. Three trout swim near the surface at the upper riffle.
- The sentence for the rafts and the raised line of help in `reserve/click.js` speak of the yellow ring.
- The word "over" on a plate is white with a thin dark edge.
- Left as they are, because the review gives no exact change or says later: moving wings for the heron, the size of the heron and the kingfisher, and the rise of the threads in WD-7.
