# Second look at the repairs of reviews C and D

This second look was written on 2 January 2027 by an independent reviewer who built none of this work, changed no code and ran no play. I read the section "Review repairs" in each game's `ENGAGE-NOTES.md`, looked at all ten new contact sheets, and opened the pictures of every repair at a larger size. I read the code only where a picture needed explaining. Every picture named here is in the game's own `game/pictures/engage/`.

Seven games are ready. Three games each have one small fault left. All three can be repaired with a few lines and need no new words. "Ready" means ready as far as pictures can show. A person must still listen to the music and the sounds, and judge the movement, before anything is released.

## Operation Surprise: ready

- The sugar flower is clear of Juno's face in every picture (`OS-3-lost-click-a` to `-c`, `OS-3-lost-hold-b`, `OS-3-kitchen-lost-a` and `-b`).
- The new hanging lamp works. It is plainly a dark bulb in `OS-1-full-2-wobble` and a lit one in `OS-1-full-3-lamp`, so a child can tell when to let go. It touches neither "SURPRISE!" nor a face. It stands close to the pale balloon, but the two can be told apart.
- One small thing may stay as it is. In `OS-2-lamp-d` a few pieces of the left confetti fall across the glasses of the grandfather at the left. If somebody is working there anyway, the left burst should start about half a unit further to the left.

## Smart Port: ready

- The hospital now reads at once as a hospital (`SP-3-in-time-a` to `-d`). The cross is clear, the sign touches no window and the wall can be seen. The windows light from left to right, the ground floor first.
- The lighthouse's beam no longer looks like a pipe, and it no longer crosses the last picture (`SP-5-sea-hand-h`).
- The rain reads as driven rain, and the knob of the lever stands in front of its line.
- One weak point is left. Beacon's own beam, which is a different one, still looks like a grey pipe with a round lid (`SP-5-sea-hand-a`, and less strongly `-b` and `-c`). The cone is `coneG` in `levels/6-closing/scene.js`. It should have the same fading texture that the lighthouse's beam received in `port/port.js`. The two small blue cones in `SP-5-sea-hand-h` have the same rounded end and can take the same change. This may go out as it is.

## Rescue Crew: one fault left

**RC-2, the meeting at Heron Hut.** Keep the view from a child's height. The family is now clear of the buttons and of the tree. In `RC-2-new-d` Lila and Tobi stand in front of the warm window with their whole faces and bodies to be seen, and Maple stands beside Tobi and not in front of him. In `RC-2-new-c` Maple still hides half of Tobi while she is in the air, which is right for a dog that leaps to meet him. Grandma Bea is mostly behind Maple in the low picture and is then seen clearly in `RC-2-new-e`, when the camera rises. The level's title over the picture comes only from the proof script.

**The fault that must be repaired.** During the whole meeting Florence still says "You can look at both pictures, the heat picture and the camera picture. Then decide what the sled team should do." (`RC-2-new-a` to `RC-2-new-e`). The child has just decided, and the two picture buttons are now hidden. The sentence was there before (`engage-w1/L2/20-family-going`), but hiding the buttons has made it untrue.
- The exact change is to empty Florence's band at the start of `familyPlay()` in `levels/2-search-drone/level.js`, with `say([])`. Her sentence "There they are" then follows as it does now. No new words are needed.

The other three repairs hold.
- The plough leaves only after the quarter passes (`RC-6-one-0-stamped`, then `RC-6-one-a` to `-d`).
- The camera stands outside the tower after the great switch and glides over the valley (`RC-1-click-1-a-cut`, `-b`, `-c`).
- Florence's new sentence about the windows is true in every evening.

The telescope is now a brown orange and no longer looks like something to press.

## Rocket Base: one fault left

**The lift-off.** From the lawn and from the beach this repair is a clear success with the glow on. The red bands, the chequered fins and the flame can all be read, and the tall building has its own colour again (`RB-3-light-a` to `RB-3-roar-d`, `RB-3-beach`). The flame has lost nothing that matters.

**The fault that must be repaired.** The view from the room was not repaired in the same way, although the first review asked for that. In `RB-2-hold-key`, `RB-2-hold-down` and `RB-2-half-two` the rocket in the window is a white blaze during the last five seconds, before its engines are even lit. A child cannot see a rocket there at all. The glow is already lowered to 0.1 at that moment, so the cause is the four floodlights of the pad, which are at full strength in the room view.
- The exact change is to lower `floodK` in `levels/5-t-minus-60/scene.js` to about 0.04 when the last ten seconds begin, at the line in `level.js` that calls `wenOut(true)` and `glow(0.1)`. It should stay low until `setView('room')` puts it back after the flight. Then take `RB-2-hold-key` and `RB-2-half-two` again and raise the value a little if the rocket is too dark.

**Wen and the key.** Wen now stands where she can be seen, her bubble points up at her, and the green sleeve comes from her side to the key. The moment can be understood, so it may go out. Her face is grey and dull beside the man in blue, and the hand on the key is much paler than her face. I recommend two small changes for a design agent to confirm: a soft warm lamp on her face for those ten seconds, and a hand in the colour of her own skin.

**Hiding the word "Weather".** This was the right choice. Her bubble already carries her name, and half a word behind a sleeve was worse, as the older picture `RB-2-nothing-two` shows. The pictures `RB-2-hold-key`, `RB-2-hold-down` and `RB-2-nothing-two` were taken before that change and should be taken again with the repair above.

The band is empty at five, the magnets are grey during the shake, and the whole plunger and its outline can be seen.

## Space Station: ready

- The bead of a perfect catch can now be told from a loose catch at a glance (`SS-2-near-b` against `SS-2-loose-b`).
- The row of windows lights before the discovery note arrives (`SS-3-a` to `SS-3-d`).
- All the latches can be seen, and the loose blanket no longer glares (`SS-4-c`).
- No repair has caused a new fault.

## Mars Landing: ready

**ML-6, Zara's first step.** I agree with the builder: keep the view from the ground, with the cut back to the front. The three faults of the first review are gone.
- The left boot lands first and the right boot follows, so it now reads as a step (`ML-6-ground-2-boot`, `ML-6-ground-3-dust`, `ML-6-ground-3-second-boot`).
- The dust lies low at the outer side of each sole and never in front of a boot.
- The camera no longer travels past the foot of the lander. In `ML-6-ground-4-back` Zara is partly behind the lander's leg, but her face is clear, and she then walks to the front (`ML-6-ground-5-after`).

It is good enough to keep, but it is not yet a great picture. The boots are the same white as the legs, so they still look a little like two posts, and each burst of dust is only a few blocks. Darker soles and about twice as many pieces of dust would make it better. Neither is needed for the release.

The other repairs hold.
- The handle, its outline and the flag are clear of Tomas's face at all three places (the nine `ML-5` pictures).
- Florence's sentence about the handle is right.
- Only Zara speaks while Petrel comes down (`ML-1-hand-0-waits`, `-1-held`).

## Mars Base: ready

- Mei walks beside the rooms and not through them (`MB-7-d`, `MB-7-walk-at-rest`, `MB-7-walk-workshop`).
- Emeka's bubble stands in the dark panel, and the five tiles and the line between them are clear (`MB-2-chase-a` to `-d`).
- The bead in the storm can now be found (`MB-2-storm-b` and `-c`).
- No repair has caused a new fault.

## Mars Farm: one fault left, and the repairs brought it

The fault of the first review is gone. Florence says "Dibber is running the garden by what your cards count." from the first moment of the trembling (`MF-6-tremble-a` to `MF-6-wall-e`). The pale dust at the window can be seen, and the plant in the Studio grows with its soil.

**The fault that must be repaired.** The six lamps of Storm Season shine again, and with the glow on they wash out the four cards on the front of the table (`MF-6-0`, `MF-6-tremble-a`, `MF-6-storm`). "Tallest plant" is pale grey on white, its picture is almost gone, and "Biggest tomato" and "Fastest harvest" are little better. The child must read these cards to choose. In an earlier picture of a whole play, which seems to have no glow, cards can be read with the same lamps (`game/pictures/play-1280x720-20261223-190506/142-machine-storm-10.jpg`). A classroom computer shows the glow, so the released game probably has this fault as well.
- The exact change is in the list of lights in `levels/6-storm-season/level.js`. The first two entries, `[420, 470, 1.1, 3.4, 5]` and `[820, 470, 1.1, 3.4, 5]`, stand right in front of these cards. Lower their strength, the fourth number, from 3.4 to about 1.2. If the cards still glare, lower the glow of this scene as well. Leave the other four lamps as they are, because they light the people well. Then take `MF-6-0` again with the glow on. All four cards must be as easy to read as the cards on the hooks at the left.

## Mars Signal Crisis: ready

- All five rows of the card after the night lie inside the card, also when the first sentence has three lines (`MS-5-after-the-night`, and the three pictures `MS-5-sheet-cross`, `-stopped` and `-tick`).
- The spreading light can be seen in Relay Repair.
- In Rover Rescue (`MS-3-rover-spread-a` and `-b`) I still cannot find it, although the notes say that it can be seen. The tick carries the moment.
- In the Rule at Dawn (`MS-3-rule-light-b` to `-d`) it is a soft glimmer over the plain, partly behind the two buttons. It may stay as it is.
- No repair has caused a new fault.

## Mars Mayor: ready

- The running light shows only on the open desk and no longer crosses a word or the bell (`tube-abacus-goes-too-far-a` to `-c`).
- The drops stay below every chin (`mm6-tap-a` to `-c`, `mm6-water-hand-school-a`, `mm6-water-click-school-a`).
- Florence's new sentence for the refused piece is right (`mm2-refused-still-in-hand`).
- **The grey figures in City Crisis are a good answer** (`mm1-power-3-wave` to `mm1-power-10-near-lit`). The card and the four rows plainly look like something from before, and they can still be read. The dark homes and "50 of 50" no longer contradict each other. The yellow ring on the card stays yellow, which is right if the card can still be turned over while it is grey. I could not check that from pictures.
- The windows that light up at Far Ridge are now proved (`mm1-power-7-near-wave`, `mm1-power-10-near-lit`).

## Summary

| Game | Result | What is left to repair |
|---|---|---|
| Operation Surprise | Ready | Nothing |
| Smart Port | Ready | Nothing. Beacon's own beam should fade when convenient. |
| Rescue Crew | One fault left | Empty Florence's band while the family meets the sled team (`RC-2-new-a` to `-e`). |
| Rocket Base | One fault left | Lower the pad's floodlights in the room view for the last ten seconds (`RB-2-hold-key`, `RB-2-half-two`). |
| Space Station | Ready | Nothing |
| Mars Landing | Ready | Nothing. Keep the view from the ground. |
| Mars Base | Ready | Nothing |
| Mars Farm | One fault left | Lower the two lamps in front of the table cards (`MF-6-0`). |
| Mars Signal Crisis | Ready | Nothing |
| Mars Mayor | Ready | Nothing |
