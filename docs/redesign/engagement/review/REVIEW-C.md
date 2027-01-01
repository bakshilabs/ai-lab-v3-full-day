# Review C of the engagement round: Operation Surprise, Smart Port, Rescue Crew, Rocket Base and Space Station

This review was written on 1 January 2027 by a reviewer who built none of this work and changed no code. It judges pictures and notes only. It approves no release.

I read the plan, the gate, and each game's `ENGAGE-NOTES.md` and `QUESTIONS.md`. I looked at all five contact sheets, and at about ninety of the full-size pictures, some of them enlarged. Unless another folder is named, every picture below is in the game's own `game/pictures/engage/`. I also read some of the code, to find out why a picture looks as it does. I could not judge sound, music, smoothness or the feel of the mouse, and a person must still do that before a release, as the gate says.

Two points hold for more than one game.

- **The glow was off in many of the plays.** A page turns its glow off by itself on a slow machine, and the cloud machine is slow. Smart Port's notes say that its plays were made without it, and Rocket Base's whole-play pictures have none either, while the proof pictures ask for it (`?fx=on`). A classroom computer shows the glow, and one fault below (Rocket Base, number 1) can be seen only with it. Each bright moment should be pictured once with the glow on.
- **The level's title lies over buttons and cards in some proof pictures** (`RC-2-new-a`, `RC-5-right-c`, `RC-6-three-b`). I do not count this as a fault. The title shows for only about three seconds when a level opens, and the proof script jumps straight to the later moment. The whole-play pictures of the same moments do not have it.

I found no score, streak, punishing timer, ranking or chance reward, and I saw neither "trial" nor "placeholder", nor "tap" in place of "click". A search of the five games' code found none of these in a sentence that a child reads. No new effect is yellow.

---

## Operation Surprise

### 1. Must be repaired before release

1. **The lost flower flies across Juno's face.** In `OS-3-lost-click-b` the blue flower covers his nose, mouth and part of one eye, and in `OS-3-lost-hold-b` it covers his chin. The change is in `loseFlower()` and its new movement in `levels/1-cake-smuggler/`. The flower should leave from the outer upper corner of the box, the corner away from Juno's head, and the top of its arc should stay below his chin. It can still land where it lands now. Take `OS-3-lost-click-a` to `-c` and `OS-3-lost-hold-a` to `-c` again.
2. **Florence promises a lamp, and no lamp is seen to come on.** She says "until the lamp comes on". In `OS-1-full-3-lamp` the table and Dad's round picture are only slightly lighter than in `OS-1-full-2-wobble`, and there is no lamp in the picture. A child who is holding the button cannot tell when to let go. The change is in `levels/5-surprise-countdown/level.js`, at `LAMP_K`. One small hanging lamp should be visible above the middle of the table, below the bunting and clear of the place where "SURPRISE!" and the faces will be. It is dark at first and turns warm cream at `LAMP_K`. The light of `sunLamp` should rise to its full strength there and not to 0.8 of it. Nothing else in the settled ending should move.

### 2. Weak, but may go out

- The explosion of joy (`OS-2-lamp-b` to `-d`) is modest. The confetti can be seen and covers no face, but it is dark teal on a dark blue evening. A third of the pieces in cream would make it read as a celebration.
- The wave of lanterns in OS-2 can hardly be seen, because almost no lantern is inside the picture.
- The paper hat (`OS-1-full-1-hat`) is small, and its wobble cannot be seen in still pictures. The squeak must carry it.
- The bend of the pink thread cannot be seen (`OS-6-bent` against `OS-6-rest`). The plan allows only 6 pixels, so the notes carry this item. The bead of light can be seen, but it is a pale round on a pale pink thread.
- The lost flower in the tubes is almost hidden by the grass (`OS-3-tubes-b` and `-d`).
- The near miss in the kitchen (`OS-3-kitchen-passed-b`) is small but can be found.
- The white words about Nook lie on a cream wall in the garden (`OS-3-passed-hold-a`) and are hard to read. This was so before the round.

The marbles that meet (OS-4) and Sensor Vision (OS-5) can be seen clearly and read as the plan meant.

### 3. Questions for a design decision or the owner

- The small hat that rises over the table is a good answer to a gap in the plan, and I would keep it.
- The joined marble at 136 per cent should stay, because both pictures on it can be read.
- Should the pod stop lower in the tubes, so that the lost flower is seen? This needs a design decision, because it moves a place where the child reads and chooses.
- Should Surprise Countdown have a piece of music, so that the silence in the dark can be heard? This is for the owner or a design agent.

### 4. Sentences for the writer

None, if number 2 above is repaired. If no lamp is added, W-OS-1 must be rewritten, because it names a lamp that the child cannot see.

---

## Smart Port

### 1. Must be repaired before release

1. **The hospital does not read as a hospital, and its sign flickers at twice the old size.** In `SP-3-in-time-a`, `-b` and `-d` the round picture is a nearly black wall. The cross on it is dark blue on black, and the edge of the third upper window is torn where it meets the sign. The builder reported this flicker in question 12. It mattered little before, but the round picture now shows it as the main thing to look at. In `levels/5-port-rush/scene.js`, for this level only, move the sign up and to the left until it touches no window, bring it 0.1 units forward from the wall, and light it from the moment the round picture opens, so that the cross is as clear as it is in `SP-3-late-b`. Give the wall enough light to be seen as a wall. Then take the pictures of the medicine on time and late again.

### 2. Weak, but may go out

- **The windows do not light from left to right.** In `SP-3-in-time-b` the two right-hand windows of the ground floor are lit before the two on the left, and one upper window is lit before its floor's turn comes. Sort the windows of each floor by their place in the picture, and start with all of them dark. This is easily done together with the repair above.
- **The lighthouse's beam looks like a solid grey pipe with a lid** (`SP-3-in-time-d`, `SP-5-sea-hand-e`, and above all `SP-5-sea-hand-h`, where it crosses the last picture of the game and touches the hospital's roof). It was there before this round and depends on where the lamp is turning. The end disc should go, the beam should fade to nothing along its length, and in the last picture it should point out to sea. I recommend this strongly.
- The storm's drops (`SP-4-d`, `SP-3-late-b`) are clear of the clock, the wind figure and the buttons, but three clusters of blue blocks look more like ice than driven rain. Longer, thinner pieces spread across the window would read better.
- Atlas's beam can hardly be seen against the bright sunrise (`SP-5-toy-hand-free-1` to `-3`). The child will notice the place it lights only by moving the mouse a good deal.
- The ships' own lamps at the goodnight are small, and the second is at the very edge of the picture (`SP-5-sea-hand-d`).
- In `SP-1-hand-1` the purple line of the row is drawn across the knob of the lever that is going down. The knob should be in front of the line.

The thrown lever, the sparks and the turning box (SP-1 and SP-2) can be seen clearly, and nothing important is covered.

### 3. Questions for a design decision or the owner

- The builder's departures in questions 1 to 11 all follow the plan's meaning, and I would keep them. The hospital keeping its 4.5 seconds while an agent decides something is right.
- Question 13 is not about this round, but it matters. The round picture in Agent Jobs may make the trial hour stutter on a real computer. Someone should run it on the MacBook before release.

### 4. Sentences for the writer

- While the medicine arrives, Florence's band still shows an old instruction, "Then set each switch." (`SP-3-in-time-a`). It was so before, but this is now one of the game's great moments. An empty band would do. If a sentence is wanted, the writer must supply it.
- "Click the lever" is still true, because a click works. Nothing tells the child that a lever can be pulled. That is acceptable.

---

## Rescue Crew

### The judgment on RC-2, the meeting at Heron Hut

**Yes, keep the view from a child's height, on condition that the repair under number 1 below is made. If it is not made, put the old view back.**

The old view (`RC-2-above-b` to `-d`) shows hats, backs and a roof. A child can work out that a meeting is taking place but cannot see a face. In the new view the child first sees Grandma Bea and the two children smiling in the warm window while Maple waits in the snow (`RC-2-new-a`), and then Lila and Tobi standing face to face with the child (`RC-2-new-d`). The simple faces hold up well at this distance. The feeling of the scene is much stronger.

The leap itself is not good enough yet. In `RC-2-new-c`, the most important picture, Maple's head is behind the "Heat picture" button, her legs cover Tobi, and a large dark tree fills the right third of the picture. The camera's rise at the end (`RC-2-new-e` to `-g-end`) is a good idea and should stay, because Grandma Bea cannot be seen from the low place.

### 1. Must be repaired before release

1. **The meeting is covered by buttons, by a tree and by the dog** (`RC-2-new-b`, `-c` and `-d`). In `familyPlay()` in `levels/2-search-drone/level.js`:
   - hide the two picture buttons, the caption of the mark and the battery from the time the camera comes down until Florence says "There they are";
   - hide the one tree at the right of the picture while the low camera is used;
   - lower the height of the leap from 0.55 to about 0.3, so that Maple's head stays in the picture;
   - move the place where she lands about half a unit to the right, so that she stands beside Tobi and not in front of him.

   Then take `RC-2-new-a` to `-e` again and look at them before release.
2. **The plough is shown leaving while Florence says that it has not left** (`RC-6-one-a` to `-d`, and the whole play's `engage-w1/L5/14-b-spike`). Florence says "The plough will go out when the quarter passes", and the small window above shows it going. She is then contradicted by the picture. The smallest exact change is in `stamp()` in `levels/5-crisis-command/level.js`: do not call `sendOut()` for a slip that is answered with the sentence `W.plough`. A better change is under the questions below.
3. **After the great switch the camera falls through the tower.** `RC-1-click-1-thrown` looks straight down through roof beams at a floor, a black slab and the Captain's cut-off coat. This is the first thing the child sees after the press that starts the finest moment of the game. In `toTower()`, do not fly from the tower's place. Let the light dip for 0.2 seconds, cut to a place outside the tower's windows that looks out over the valley, and glide from there to `resultCam()` in the rest of the second.
4. **Florence says something that is not true when a place stays dark** (`RC-1-click-2-d`). She says that "a window comes on for each of the twelve decisions", but the builder's notes say that one of the twelve stayed dark, as the plan intends. The writer must supply a sentence that is true in every evening, and the builder then puts it in.

### 2. Weak, but may go out

- The wave of lights (`RC-1-click-2-b` to `-d`) can be seen and reads correctly, but it is gentle. The squares of light on the snow do nearly all the work, and the windows are still tiny. The notes will have to carry it.
- The brass telescope in the tower is a large orange-yellow thing beside the yellow switch, and it cannot be pressed there (`RC-1-click-0-switch`). It was there before. A darker, browner brass would leave the switch as the only yellow thing.
- The snow that Scout blows away can hardly be seen, because it is white on white (`RC-3-hold-b` and `-c`). Pale blue blocks with a little shadow would help. The last picture is clear, as the plan asks.
- The ring that fills follows the pointer and covers part of "Go lower" while the button is held (`RC-3-hold-b`). It was so before. It should sit round the yellow ring beside the button.
- The snow from the plough is seen only behind the truck (`RC-4-hold-b` and `-c`).
- The breaking link reads well through its card (`RC-5-right-c`). The chain itself is hidden.
- The bird cannot be found in `RC-7-bird-1`. The green trees are clear.
- The photograph now comes up out of its paper and is complete in the end (`RC-8-photo-a`, `-d`). The repair works.

### 3. Questions for a design decision or the owner

- **When should the vehicles leave?** The plan sends each one out when its slip is stamped. The game says that they leave when the quarter passes, and the vehicle stays in its bay until then. My recommendation is to open the small window when the quarter passes and to let the vehicles of that quarter drive out one after another, 0.5 seconds apart. Then the window, the bay and Florence agree, and no sentence has to change. This departs from the plan, so a design agent should confirm it.
- The small window itself, which the builder had to invent, is a good answer and looks like a window.

### 4. Sentences for the writer

- "Now you can see the valley from the tower, and a window comes on for each of the twelve decisions." This is must-repair number 4. The view is also from the air outside the tower, and the new sentence should allow for that.
- "The plough will go out when the quarter passes." This needs the writer only if the window goes on showing the plough at once.

---

## Rocket Base

### 1. Must be repaired before release

1. **The flame's glow hides most of the rocket at lift-off.** In `RB-3-light-a` to `RB-3-roar-c` the lower two thirds of Kestrel are a white blaze, and the side of the tall building is burnt out as well. The plan asks for the rocket to be sharp in every picture, and the owner does not want glow over what the child looks at. The whole-play pictures do not show this, because they have no glow (`engage-w3/L5/41-liftoff-lawn` is crisp, and the whole rocket can be seen). It probably looked like this before the round too, but this item makes the light the whole event. In `levels/5-t-minus-60/`, in the lawn view, lower the scene's `bloom` from 0.32 to about 0.06, and lower the flame's own light and `launchLight` if they still burn out the white paint, until the red bands, the windows and the fins can be read. Put the values back when the view changes. Then let the light rise on the crowd's faces and coats, which is where it should be noticed. Take the RB-3 pictures again with the glow on, and check the view from the beach and the view from the room in the same way.
2. **Florence says "Ten seconds to lift-off." while the clock shows 5 and then 2** (`RB-2-hold-key`, `RB-2-nothing-two`). The sentence was there before, but it now stands on the same screen as Wen's "the last five seconds". In `launch()` in `levels/5-t-minus-60/level.js`, empty Florence's band at the moment the key appears.

### 2. Weak, but may go out

- During the silent second Florence says "Kestrel is climbing straight and steady." while the rocket hangs still (`RB-3-light-b`). Show the sentence when the roar begins and the rocket moves. This is one line to move.
- The three pictures of the growing light look almost the same. They should be looked at again after repair number 1.
- The growing strength of the shake is mostly in the jolts, which a picture cannot show. In `RB-4-step1` to `-step3` the change can be seen in the falling dust and the loose panel. No ring shows during the shake, as the plan asks.
- The six yellow magnet buttons stay bright yellow while the table shakes (`RB-4-step3-b`). If they cannot be pressed then, they should turn grey for those five seconds.
- The washer is small and stands at the edge of the lit floor, behind the words about weight (`RB-4-washer-a`). A child who looks at the rocket will miss it. Its clink must carry it.
- The sparks of the rings are small, but they are well placed beside the faces and the compass stays clear (`RB-6-ring-b`).
- The turning outline round the plunger is cut off by Florence's band (`RB-1-hold-0`), and so is the bottom of the plunger. The camera should look slightly lower.
- The shelf of mugs and the coats (`RB-5-hand-fire-b`, `RB-3-roar-c`) fit the places well, and I would keep both.

### 3. Questions for a design decision or the owner

- **Whose hand is on the key?** In `RB-2-nothing-two` Wen is almost hidden behind the wind board, a man in blue stands large in front, and a flat, very pale hand with a green sleeve comes down below him. It covers the label "Weather", and the speech bubble has no tail that points to Wen. Many children will not understand who is helping. My recommendation is to bring Wen out from behind the board for the last ten seconds, so that her face, her bubble and her sleeve are seen together. A design agent should decide this. The hand hurts nothing if it goes out as it is.
- "Flowerbed Fields" after the countdown is for a person's ear.

### 4. Sentences for the writer

None is needed if the band is emptied at five. If a sentence is wanted there, the writer must supply it. "Press the plunger to launch the model." is still true.

---

## Space Station

### 1. Must be repaired before release

I found none.

### 2. Weak, but may go out

- **The perfect catch can hardly be told from a loose one.** In `SS-2-near-b` the travelling light is one small cream dot on a pale crate, and `SS-2-loose-b` looks almost the same. The crate's tilt in `SS-2-loose-d` is clearer. The bead should be about twice as large, or the claw's two teal bands should light with it.
- **The row of waking windows is partly covered.** In `SS-3-e` the discovery note hides about four of the twelve lights, and the result card hides the right-hand ones. Hold the discovery note back until the wave has ended, which takes about three seconds.
- The turn of the panels (`SS-3-0` to `SS-3-c`) is slow and even, and a child may not notice it. That is acceptable, because the lights follow.
- Two of the twelve latches stand behind a bright white shape at the left of the cross (`SS-4-c`). That shape is the glaring corner of the loose blanket, and it was there before. Less light on it would help both the latches and the cross.
- The sample in the magnet test is pale green on a pale green box (`SS-5-pulls-drag-takes`), so its lean is hard to see. The red magnet is very clear.
- The three windows of the Garden are only about 25 pixels wide from outside (`SS-6-b`). The wave can be seen if the child is looking there.
- A drifting crew member turns in front of the person beside him for a moment (`SS-7-thing1-b` and `-c`). No button and no lane of the plan is covered, and it is the most amusing effect of the five games.

The turning of the bolt (`SS-1-hand-1`, `-2`) works. The ring is on the stub, the red handles of the pliers show the turn, and Florence's sentence is exact.

### 3. Questions for a design decision or the owner

- Zara turning the bolt and not Bobbin is right, because the level is about what Bobbin cannot do.
- A perfect catch within 12.5 centimetres is a sensible limit, because it is where the steadied claw snaps on. Nothing on the screen grades the child.
- Three levels have no music, so their silences cannot be heard. Whether they should have a piece is for the owner.

### 4. Sentences for the writer

None.

---

## Summary

| Game | Ready or not ready | Must-repair faults |
|---|---|---|
| Operation Surprise | Not ready | 2 |
| Smart Port | Not ready | 1 |
| Rescue Crew | Not ready | 4 (one of them needs the writer) |
| Rocket Base | Not ready | 2 |
| Space Station | Ready | 0 |

"Ready" means ready as far as pictures can show. The gate's own condition still stands for all five: a person must listen to the music and the sounds on a loudspeaker before anything of this round is released.
