# Review D: the engagement round in Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor

This review was written on 1 January 2027 by an independent reviewer who built none of this work. It rests on the pictures in each game's `game/pictures/engage/` folder, the notes and questions of the builders, the plan and the gate. No game was played and no code was changed. Nobody can judge sound, music or smooth movement from pictures, so the gate's condition still stands for all five games: a person must listen and play before anything is released.

Some faults below were probably there before this round. They are marked as older where I believe so, and they are listed because they spoil one of the moments in this round's own pictures.

No picture shows the words "trial" or "placeholder", a streak, a ranking, a chance reward or a new punishing timer. In every game Florence stays right and the mistakes belong to another machine.

## Mars Landing

### My judgment on ML-6, Zara's first step seen from the ground

**Keep the idea, but do not release it as it is.** I compared `ML-6-before-2-boot.jpg` with the ground pictures. In the old view Zara is a small figure at the far left, half hidden behind a leg of the lander, and two other people stand larger in the middle. A child could miss the first step on Mars altogether. In `ML-6-ground-1-rung.jpg` and `ML-6-ground-2-boot.jpg` the boots come down large over a low, empty horizon, and the moment is clearly about the step. That is better than the old view.

Three things spoil it.

- The dust stands in front of the right boot at the height of its top, as a tight clump of blocks (`ML-6-ground-2-boot.jpg`, `ML-6-ground-3-dust.jpg`). It looks like something thrown at the leg and not like dust pressed out from under a sole.
- On the way back (`ML-6-ground-4-back.jpg`) the camera passes close to the lander's foot. The leg cuts across Zara's body, Noor's face at the top right is cut off by the edge of the picture, and for a moment nothing is the subject. This is the passage the builder was unsure of, and it should go.
- Both boots land together, side by side, so it reads as a jump of two posts and not as a first step.

The first two must be repaired. The third should be repaired if the figure allows it. If the repair does not work in new pictures, set `BOOT = false` in `levels/6-touchdown/scene.js`, and the old view stands. (The builder's note says that the switch is in `level.js`, but it is in `scene.js`.)

### Faults that must be repaired before release

1. **The first boot, `ML-6-ground-2-boot.jpg`, `ML-6-ground-3-dust.jpg` and `ML-6-ground-4-back.jpg`.** In `descend()` in `levels/6-touchdown/scene.js`, set `st.boot` to 0 at once after the 0.9 seconds, as it already does when less movement is asked for, so that the picture cuts to the front view and the camera never travels past the foot. In `bootDust()`, replace the one burst with two small ones on the ground, one at the outer side of each sole, and keep their blocks below the top of the boot. No block may lie in front of a boot. Narrow the view from 52 to about 44, so that the grey wedge of another foot at the lower right leaves the picture.
2. **The flag's handle and the flag cover Tomas's face, `ML-5-1-low.jpg` and `ML-5-2-half.jpg`.** At the start the yellow handle and its turning outline lie over his helmet and forehead. Half-way up, the flag itself lies over his face. Move the place where Tomas stands beside the pole (`behind(k)`) further to the right, until the handle, its outline and the rising flag all clear his helmet from the bottom to the top. Check all three places where the flag can stand.
3. **Nothing tells the child about the cord, `ML-5-1-low.jpg`.** Florence still says "Choose where your flag will stand by clicking one of the rings", but the rings are gone and the only thing to press is the handle. The sentence is now untrue at that moment. The writer supplies one sentence about pulling the cord, and it replaces Florence's sentence as soon as the handle appears. Florence's old sentence returns when the rings return.
4. **Two instructions at once, `ML-1-hand-0-waits.jpg` to `ML-1-hand-2-hovers.jpg`.** Zara says to hold the mouse button, while Florence still says "Click the ring", which the child has just done. At the press on the ring, take Florence's sentence away, and leave only Zara's bubble until Petrel has landed.

### Weak, but it may go out

- The ring of dust at the touch (`ML-2-b.jpg` to `ML-2-d.jpg`) can be seen, but it stays under the craft as a row of pale blocks. It does not read as dust that rolls away over the plain, because the camera is almost level with the ground. The four seconds of quiet still make the moment.
- The dust of the Bouncer (`ML-4-ok-1b.jpg`) is two or three very small blocks. The squash is clear and carries the effect.
- The small landing in Terrain Trainer (ML-3) is good. Good ground, a slope and rocks can be told apart at a glance, and the marks come after the lander is still.

### Questions that need a design decision or the owner

- After "Set down now" on clear ground there is no ring, so the child does not lower Petrel by hand. I recommend that this stays.
- The departures in ML-2, ML-3 and ML-5 that the builder lists are sensible and need no further decision.

### Sentences for the writer

- One new sentence for the cord of the flag, as in fault 3. It should say that the child pulls the yellow handle down to raise the flag, and that a click also works.

## Mars Base

### Faults that must be repaired before release

1. **Mei walks through a room that the child has just placed, `MB-7-d.jpg`.** Her hair comes out of the roof and her plant out of the window. In `levels/7-mars-base-studio/scene.js`, `step()` moves the people in a straight line to their place and never looks at the rooms. This is older code, but the new landing brings the child's eye to exactly this spot. Make a person whose next step would enter an occupied pad go round it, by way of the free strip in front of the habitat. If there is no free way, the person waits where they are.
2. **Emeka's bubble covers the way of the travelling signal, `MB-2-chase-a.jpg` to `MB-2-chase-d.jpg`.** The bubble lies over the lower half of the data, brain and decision tiles and hides their names, and the bead runs along its upper edge. This is the one moment when the child should look at the chain. Move the bubble up into the large dark panel above the tiles, which is empty at that moment. The five tiles and the line between them must be clear.

### Weak, but it may go out

- In the storm the signal is a small green bead on a thin green line (`MB-2-storm-b.jpg`, `MB-2-storm-c.jpg`), and it goes behind the heater. It can hardly be found. A bead half as large again with a near-white middle would help.
- The ring of dust round a placed room (`MB-7-c.jpg`) shows only as three blocks at the door, because the room hides the rest. I could not see the windows light in any of the four pictures.
- The wave of light through the rooms after the storm (`MB-5-b.jpg` to `MB-5-e.jpg`) is gentle but can be followed, and it is the best new moment in this game. The darker start that the builder chose is right.
- The stamp (MB-3) and the dust on the glass (MB-4) read well. The dust lies near the figure 4 for a moment and does not hide it.
- The tremble of one or two pixels cannot be judged from still pictures.

### Questions that need a design decision or the owner

- **Should music play inside the six levels?** The direction says that it does not, so none of the new moods can be heard there. I recommend that the rule stays for the release, because the quiet after the storm works best after the storm's own sound. The owner should decide after listening.
- The added tremble in rooms that are not mended (point 9) is a fair way to carry out the plan. I recommend that it stays.

### Sentences for the writer

- None. No sentence disagrees with the game because of this round.

## Mars Farm

### Faults that must be repaired before release

1. **Florence gives an old instruction while the wall of dust arrives, `MF-6-tremble-a.jpg` to `MF-6-wall-e.jpg`.** The child has pressed "Start the storm" and the cards can no longer be moved, but Florence still says "You can move a card to another hook, or put it back on the table" for about four seconds. The new second of trembling makes this longer. In `run()` in `levels/6-storm-season/level.js`, move the existing line that says "Dibber is running the garden by what your cards count" from after the wall to the start of the function. No new words are needed.

### Weak, but it may go out

- The dust that strikes the window (`MF-6-wall-b.jpg` to `MF-6-wall-e.jpg`) is a small brown clump in front of a brown wall, and a child will not notice it. Paler sand, such as the colours of the dust in Mars Landing, and a medium burst would make it visible.
- The sway of the lamps cannot be seen at all. I recommend that it is taken out, because hanging the lamps lower would put them in front of the window or the people.
- The drops from the giant tomato (`MF-3-open-b.jpg`) are clear, but they are bright blue blocks that rise in front of the cut faces and do not spill over the edge of the trolley. They still suit Pilar's "It is mostly water".
- At a second click the plant on the right sways over the small pictures on the notice board for a moment (`MF-4-second-click-c.jpg`). It comes back at once.
- The soil in the Studio (`MF-7-pumpkin-d.jpg`) comes after the plant has grown, and it looks like a brown collar. It would read better at the moment when the pot lands.
- The change between two steps of a dial (the `MF-1` pictures) is small for the lamp and the water, and clearest for the warm air.

### Questions that need a design decision or the owner

- **How many notes should the growing play?** Forty notes, and ten in a second on a repeat, is likely to be a rattle. I recommend one note for each sol, ten in all, played only if all four plants are healthy at that sol. A healthy rack then still climbs to its chord and a sick one still stops short. A person should listen to both.
- **Should Pilar hold a knife?** I recommend not. The breath works without it.
- The plates and packets that tremble in place of the cups are a good choice.
- The owner has still to choose music for the storm and for Shortcut Spotter.

### Sentences for the writer

- None, once the existing line is moved.

## Mars Signal Crisis

### Faults that must be repaired before release

1. **The first line of the result after the night is cut off, `MS-5-after-the-night.jpg`.** The sentence "The greenhouse lamps did what a false order told them, and the Greenhouse went dark" has three lines in a row that is two lines tall, and its first line runs over the top edge of the sheet. This is older, but it is the sentence that explains why the night failed. Make each row as tall as its words and let the sheet grow downwards.

### Weak, but it may go out

- The light that spreads after a tick is clear only in Signal Chase (`MS-3-chase-a.jpg` to `MS-3-chase-c.jpg`), where it is very good. In False Orders the two lamps in the window show it. In `MS-3-relay.jpg`, `MS-3-rover.jpg` and `MS-3-rule.jpg` I can see no spreading light. The pictures may have been taken too late. One picture of each in the middle of the light should be taken, and if nothing shows there the light should be made stronger.
- The dust at the meeting (`MS-2-b.jpg`) is two small blocks beside the left wheel. The standstill, the lowered light and the chord have to carry the moment.
- The tails of the messages are lost where they are white on white (`MS-1-a.jpg`) and show a little in the evening (`MS-1-evening-a.jpg`). The beads can all still be counted.
- The red round cross at the corner of the result sheet (`MS-5-after-the-night.jpg`) looks very much like a button that closes the sheet. It is older. In a later round it should stand inside the sheet without its round badge.
- The levers, the cards, the flag, the dishes and the stamp carry well and land clearly.

### Questions that need a design decision or the owner

- **The very quiet music in Rover Rescue, Colony Blackout and The Rule at Dawn.** The builder added pieces where there had been none, because the plan asks for moods there. The owner should hear it before release. I recommend keeping it if the night still feels lonely with it, and removing it with the one setting the builder names if not.
- **The two beeps at the tick in Signal Chase.** I recommend that they go. The chord half a second earlier has already said it, and the plan wanted the beeps replaced.
- The dust beside the wheels, the unstretched signs in Network Builder and the lamps of the buildings at dawn are right departures from the plan.

### Sentences for the writer

- None.

## Mars Mayor

### Faults that must be repaired before release

1. **The running light crosses the words on the plates, `tube-abacus-goes-too-far-b.jpg`.** The light passes over "Never give the plants less water than they need", and before that over the bell. Put the light behind the plates and the bell, so that it shows only on the open desk between them. It should still start at the lever and end at the beads of Abacus.
2. **The drops cover a person's face, `mm6-water-hand-school-a.jpg` and `mm6-water-click-school-a.jpg`.** When the tap by the school comes back, blue blocks lie over the eyes of the person in green. Start the burst at the mouth of the tap, on the side away from the people, and keep its blocks below their chins.
3. **The refused piece is given the wrong sentence, `mm2-refused-still-in-hand.jpg`.** The piece is still in the child's hand, but Florence says "Pick up a piece from the tray and put it on a lit square". Until the writer's sentence is there, leave Florence's last sentence as it was and say nothing new.

### Weak, but it may go out

- The light that runs through the tube is very small, about eight pixels of cream on teal (`mm3-tube-mayor-for-a-day-b.jpg`, `tube-city-crisis-b.jpg`), and in Build Abacus 2.0 the page hides most of its way. A child who does not expect it will miss it. It should be about twice as large.
- The windows that go out at Far Ridge can be seen very clearly (`mm1-power-2-wave.jpg` to `mm1-power-5-settled.jpg`). The windows that light are not proved, because the pictures put the block on a far place. One picture of a near neighbourhood lighting up is still needed.
- A building that grows can be seen (`mm2-arrive-a.jpg`), but I cannot find the ring of dust round it in any picture.
- The raised arms of the five runners (`mm7-five-runners-wave-a.jpg`) are thin grey sticks, and two pictures do not show the wave.
- The card, the trays, the lever and the waking of Abacus are good. The opening eye in `mm7-wake-33.jpg` to `mm7-wake-45.jpg` is the best new moment in this game.
- The slip in City Crisis now clears every plate at both sizes, so MM-8 is done.

### Questions that need a design decision or the owner

- **The picture and the figure disagree in City Crisis.** In `mm1-power-5-settled.jpg` all the homes of Far Ridge are dark, while the card beside them still says "50 of 50 Homes with their lights on". The figure belongs to the evening that has just passed, but a child will read it as a mistake. I recommend that the card and the four rows of figures turn grey as soon as a block is moved after a result, until time runs again. A design agent should decide this before release, although the plan itself asked for the lights to change at once.
- The quiet piece that now plays during the storm in City Crisis should be heard by the owner.

### Sentences for the writer

- One new sentence for a piece that cannot stand where it was let go and is still in the child's hand. It replaces W176 in this case. It should say that the piece cannot stand there and that the child still holds it and can choose a lit square.

## Summary

| Game | Ready or not ready | Faults that must be repaired |
|---|---|---|
| Mars Landing | Not ready | 4 |
| Mars Base | Not ready | 2 |
| Mars Farm | Not ready | 1 |
| Mars Signal Crisis | Not ready | 1 |
| Mars Mayor | Not ready | 3, and one design decision on the figures in City Crisis |

All eleven repairs are small. The writer owes two sentences, one for the flag's cord in Mars Landing and one for the refused piece in Mars Mayor.
