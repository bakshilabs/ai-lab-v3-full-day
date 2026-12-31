# Ocean Robotics Lab, the sample scene and the signature interaction: an independent judgment

Written on 31 December 2026 by a design reviewer who did not design or build this game and was given nobody's opinion of it.

## What I looked at

- The plan: `docs/redesign/CAREERS-DIRECTORS-BRIEF.md` (the two sections on the higher level), `careers-chapter/AGREEMENT.md` sections 7 and 8, `ocean-robotics-lab/DIRECTION.md` sections 4, 5 and 13, `BUILDER-RULES.md` step 1, `QUESTIONS.md`, and the lines of `levels/1-rov-pilot-school/BRIEF.md` about the feed, the lamps and Mele's face.
- The sample scene in `reef/pictures/samples/`: `sheet.jpg` and `sheet-strip.jpg`, and at full size `lamps.jpg`, `silt.jpg` and `lamps-1366.jpg`.
- The signature interaction in `levels/1-rov-pilot-school/pictures/`: `samples/sheet.jpg`, `samples/sheet-strip.jpg` and `mouse/sheet.jpg`, and at full size `samples/clear.jpg`, `half.jpg`, `blind.jpg`, `bump.jpg`, `two-1366.jpg` and `mouse/2-ridge-5.jpg`.
- For comparison with the Mars games: `mars-base/game/pictures/proud-full/sheet.jpg` and `mars-base/game/pictures/whole-1366x768-20261224T195355/12-air-inside-action.jpg` at full size.
- For the family of this chapter: `healthtech-lab/lab/sample/JUDGMENT.md` and `healthtech-lab/lab/sample/pictures/latest-scene-1280.jpg`, and the Future Factory pictures that I judged at the same sitting.

## What I could not judge

- **Sound.** I heard nothing. Nothing in these pictures tells me whether the thrusters, the tether or the room make any sound.
- **Smooth movement and feel.** Whether the stick leans, drifts and is tugged by the tether cannot be seen in stills. The plan itself says that a person must fly it with a real mouse on a computer with a graphics card before any other level is started. That has still to happen, and my judgment does not replace it.
- **Whether the travelling band is on one thing only.** It cannot be seen in a still.

## 1. Is the sample clearly above the Mars games?

| | Answer | Why |
|---|---|---|
| Look | **Yes for the reef, no for the control room** | The reef has what no Mars picture has: near coral, the robot, and terraces fading into blue, with drifting specks and a tether that sways. The control room is spoiled by a white screen and a green face (faults 9 and 13), and as pictured it is not above the Mars rooms. |
| Interaction | **No** | The whole interaction is flying by the robot's own camera, and the camera's picture cannot be read. At "100 clear" the feed is a white and yellow glare over four fifths of the screen (`clear.jpg`, `two-1366.jpg`). The child cannot see the gully, the ridge or a hoop until a hoop is already at the lens (`2-ridge-5.jpg`). A child would fly by the small side view and the arrowhead, which is not the job. |
| Special effects | **No** | The two effects that carry the lesson cannot be told apart. The feed at 100 (`clear.jpg`), at 57 (`half.jpg`) and at 13 (`blind.jpg`) is the same bright blob, a little more beige each time. The silt veil is meant to take a clear picture away, and there is no clear picture to take. On the reef the lamp reveal washes the coral out to peach-white where it should bring out its colours (fault 1). |
| Experience | **No, not yet** | The moment a child would tell a friend about is "flying blind in your own silt cloud". It cannot happen while the child is blind from the first second. Mele's face, which should make the room human, frightens more than it welcomes (fault 13). |

**The answer to the question I was asked to look at hardest.** The picture through the robot's camera cannot be read at all at "100 clear". This is the largest fault in either game I judged, and nothing else in Pilot School can be judged until it is repaired.

**My recommendation to the main session.** The reef scene passes after small repairs. The signature interaction does not pass. The builder makes the changes below, the same sheets are taken again, and the feed is judged again from pictures before a person is asked to fly it. Nothing else is built on the pilot's desk until then.

## 2. Faults, each with the exact change

Positions are in pixels in the 1280 by 720 pictures.

### The reef scene

**1. The lamp beam bleaches the coral.** In `lamps.jpg` the coral inside the beam is peach-white, and its pinks, oranges and lilacs show only at the beam's edges. The plan's signature look is "full colour inside the beams".
Change: lower the strength of the beam's drawn volume to at most one quarter of its present opacity, and lower the lamps and the glow until no part of the coral inside the cone is brighter than nine tenths of white. Inside the cone a child must be able to name at least four colours (pink, orange, lilac, cream). The beam itself is shown by the specks shining in it, at least thirty of them, and by a faint cone.

**2. Grebe and its tether are the wrong colours.** The plan says Grebe is coral red and its tether orange. Grebe's body is white with a dull salmon frame, and the tether is dark grey-brown.
Change: the float on top stays white with its teal band, the frame and the body below it are a clear coral red, and the tether is orange along its whole length. Neither is the yellow of a button.

**3. The fish look like dark bricks.** The twelve fish are flat dark slabs, and they stay dark when they cross the beam.
Change: each fish is a wedge with a tail fin and a pale belly, at least 26 pixels long, and takes its colour (silver with one coloured stripe) while it is inside the beam. The school keeps behind Grebe, as the plan says, and does not cross in front of the lamps.

**4. The surface reads as a glowing scribble.** The bright shape at the top right has wavy white lines drawn over it and looks like a cloud or a jellyfish.
Change: one soft round disc of light with no drawn lines, about two thirds of its present width, with slow faint ripples inside it. The light shafts start from it.

**5. The shafts and the net of light can hardly be seen.** One faint shaft shows in `silt.jpg` and none in `lamps.jpg`. The rippling net of light on the top terraces is not visible anywhere.
Change: three shafts are plainly visible as pale slanted bands, about one sixth brighter than the water behind them, and the net of light is plainly visible on the nearest flat rock outside the lamp cone.

**6. When Grebe drops to the bed it turns to face the viewer, and the silt is small and orange.** In `silt.jpg` and in `rolling-3` to `rolling-8` the lamps point at the viewer, nothing is lit, and the cloud is a low orange stain.
Change: Grebe keeps its heading as it drops. The cloud is brown-grey, not orange, rolls out to at least three of Grebe's lengths on each side within two seconds, and rises to Grebe's top. Where the beams pass through the cloud they show as bright milky cones, so that the picture shows what silt does to light.

**7. An orange glow sits on the bed with no cause** at about (480, 525) in `silt.jpg`.
Change: remove it.

### The control room and the feed

**8. The feed is white at "100 clear".** Described above.
Change: the feed camera sits between Grebe's own lamps and cannot see their cones from the side, so the beam volumes and the lamps' glow are not drawn in the feed at all. In the feed the lamps appear only as a pool of true colour on whatever they strike, 4 metres ahead on low. The glow pass on the feed is limited so that, at clarity 100 with the lamps low, no more than one twentieth of the feed is brighter than nine tenths of white. The test of this repair is a picture: at clarity 100 at the start of each way, a child can point to the gully's two walls, the bed, the first rock bridge or the ridge's top, and the next hoop if it is ahead.

**9. Clear, half and blind look alike.** 
Change: the veil is a brown-white cloud that rolls in from the edges, as the level's brief says. At 100 there is none. At about 57 everything beyond 3 metres is gone and near things are pale but readable. At about 13 only a shape within 1 metre can be made out, and the picture is brown-grey and dim, not bright. Glare (a white veil) appears only with the lamps on full below clarity 60; the lamp lever is not built, so no glare shows in this part at all.

**10. A pale red shape lies across the lower right of the feed** in every picture. It is probably Grebe's arm, washed out.
Change: in leg 1 the arm is folded out of the feed. If the brief wants it in view, it is coral red, sharp, and fills no more than one eighth of the feed in the lower right corner.

**11. A bump turns the feed black with white streaks** (`bump.jpg`). It looks as if the camera has been switched off.
Change: at a bump the feed keeps its picture, jolts by about 20 pixels and settles within half a second, a small burst of grit crosses the lens, and the rock that was struck fills the side of the feed where it was struck.

**12. The glare is a filled yellow shape.** In `two-1366.jpg` the middle of the feed is a yellow disc. The agreement (8.2) says no patch of light may read as a filled yellow shape. Repairing fault 8 removes it; the builder checks one picture for it afterwards.

**13. Mele's face changes colour, and her eyes and teeth glow.** With a bright feed her skin is green and her eyes and teeth are glowing cyan (`clear.jpg`, `two-1366.jpg`). With silt her skin is orange-red (`blind.jpg`). A child will read a sick or frightening face, and will not know her skin is brown.
Change: her face is lit by a soft neutral fill so that her own brown skin makes up at least seven tenths of what is seen at every moment. The screen's light is a tint on the screen side of her face only (cheek, jaw, the rim of the headset), never more than three tenths. The whites of her eyes and her teeth are ordinary white surfaces, do not give off light, and are left out of the glow pass. The same holds for Callum and Ama.

**14. Mele's hair reads as goggles.** Two thick black rolls sit straight on her brows.
Change: raise the front rolls of hair so that 14 pixels of forehead show between hair and brows, and draw the brows as two thin dark strokes.

**15. The stick changes colour.** It is yellow-green under a bright feed and orange under silt. A pressable thing must look the same wherever it is.
Change: the stick's knob and the two lever handles keep the button yellow of the shared pressable files in every light. The room's light may shade them but not change their hue.

**16. Four large covered panels look like the biggest buttons on the desk.** They are raised, bright-edged and boxed, and nothing happens when they are clicked.
Change: each cover is a flat plate, flush with the desk, in the desk's own dark colour with two small screws, with no raised edge and no highlight. They answer the pointer only as toys do.

**17. The side view uses dashed lines for heights.** In this chapter a dashed line means a machine's guess (agreement, 8.1), and Plotter's dashed guesses arrive in the next level.
Change: the height lines and the line of the surface are thin solid lines at one third strength. Grebe is drawn at least 28 pixels long there.

**18. The strips do not say what "Full" and "Low" mean.** See question 1 in section 4.

**19. Not built.** The help after three bumps is not built, and the gauge cards, the tether's hum and flash and the lamp reveal on the hoops' stripes are not pictured. These are not faults of the sample, but the level cannot be passed without them.

## 3. Is an owner rule broken?

- **Yellow fill only on pressable things: broken twice.** The glare in the feed is a filled yellow disc (fault 12), and the stick turns from yellow to orange (fault 15). The lever handles and the stick are rightly yellow.
- **Nothing that only tells has an outline, pill or box: one break.** The four covers (fault 16). The gauges, the side view and the strips are drawn on a screen that stands in the room, which I accept as part of the place.
- **White words with a thin dark edge on the picture: holds.**
- **Nothing says trial or placeholder: holds.**
- **A machine's guess dashed, a measurement solid: one break,** the dashed height lines (fault 17). The teal arrowhead is solid, which is right, because it is exact.
- **Clocks digital: holds.** The times on the strips are figures.
- **Mouse only, nothing held down: holds on paper.** Florence's sentence says the child clicks to take hold and clicks again to let go.
- **Florence is never wrong: holds** in what is shown.

## 4. Answers to the builders' questions

**Numbers.** Items 1, 2, 4, 5, 6 and 7 stand. Item 3 (full lamps take 7 points, not 20) stands for now and is set again when the lamp lever exists and the feed can be read. Item 8 is noted above.

**Places on the screen.** All six changes stand. The words came before the space, which is the owner's rule.

**To decide 1: do the strips need the names of the levers?** Yes. "Full" and "Low" alone do not say what was full or low. Each strip names both levers with their settings. The words are for the writer (see the end).

**To decide 2: should the word beside a notch be pressable?** A click on a notch's word, or anywhere on the lever's track at that notch's height, moves the handle to that notch. The word is not given the look of a button: no fill, no box, no outline. It is part of the lever, and the lever is the pressable thing. The notch where the handle stands is white, and the others are at two thirds strength, as now.

**To decide 3: Mele's tapping fingers.** They stay. They stop while the child holds the stick, and she looks at the feed then.

## 5. For every later level

1. **The picture from a robot's camera is judged first, alone, at clarity 100.** A child must be able to name what is ahead. No level is built on a feed that has not passed this.
2. **Each step of an effect that carries a lesson must be plainly different in stills.** Clear, half and blind, or loose and tight, are pictured side by side and a stranger must be able to put them in order.
3. **Light may tint a face but never repaint it.** A person's own skin colour is always at least seven tenths of what is seen. Eyes and teeth never glow.
4. **Nothing pressable changes hue with the room's light,** and nothing else in the picture is the button yellow, a patch of light included.
5. **A lamp's light shows colours; it does not bleach them.** Inside any lamp cone the true colours can be named.
6. **Dashed and see-through are kept for Plotter's and Conch's guesses.** Grid lines, height lines and targets are solid.
7. **A thing on the desk that cannot be used is flat and dark.** Only what can be pressed is raised.
8. **Every animal reads as that animal at its size in the picture,** and takes the lamps' colour when it is in a beam.
9. **Every glow has a cause that a child can point to.**
10. **Evidence stays in the scene or on a screen that stands in the room.** No card is laid over the picture.
11. **Before a level is called finished, a person listens to it and moves its main action with a mouse.**

## 6. Do the three games seen so far hold together as one family?

Not yet. Florence's band, the type, the yellow buttons and the white words are the same in all three, and that is the thread. The people are not. HealthTech Lab's Edie is a smooth, rounded, carefully modelled toy with real materials. Mele here is also smooth and rounded, but cruder, like a clay head. Future Factory's people are block figures with square faces and pixel eyes, very like the Mars games' people. Side by side they look like three different products.

What should be decided above the builders:

1. **One manner for people across the six games.** My recommendation is Edie's manner, because it is the one that is plainly above the Mars games and the only one whose face a child can read at a glance. It would be given once as a shared part of `careers-chapter/shell/`, and Mele and the Future Factory people would be made again in it, keeping their clothes, colours and names. This costs work, and it is for the owner or the chapter's design agent to decide, not a builder.
2. **One limit on glow for all six.** Both games I judged today let glow wipe out the thing that matters (the feed here, the newest layer and a lamp's lens in Future Factory).
3. **One rule for light on faces,** as in rule 3 above. It is broken here and in Future Factory.
4. **One meaning for dashed lines,** including the dashed teal ring that the shared instruction pointer draws, which is not a guess.

## Words for the writer

- For each leg strip: two short labels that name the lever and its setting, one for the thrusters (gentle, steady, full) and one for the height above the seabed (low, middle, high). They stand under a graph and may take two lines.
- No other new sentence is needed for these repairs.
