# HealthTech Lab, the sample scene and the signature interaction: an independent judgment

Written on 31 December 2026 by a design reviewer who did not design or build this game and was given nobody's opinion of it.

## What I looked at

- The plan: `docs/redesign/CAREERS-DIRECTORS-BRIEF.md` (the two sections on the higher level), `careers-chapter/AGREEMENT.md` sections 7 and 8, `healthtech-lab/DIRECTION.md` section 10, `healthtech-lab/BUILDER-RULES.md` step 1, and `lab/sample/NOTES.md`.
- The sample's contact sheets in `lab/sample/pictures/`: `latest-scene-1280.jpg`, `latest-scene-1366.jpg`, `latest-nine-1280.jpg`, `latest-nine-1366.jpg`, `latest-strip-1280.jpg`, `latest-strap-1280.jpg` and `latest-mouse-1280.jpg`.
- These pictures at full size: `scene-1280x720-20261231-182741/03-scene-4s.jpg`, `scene-1366x768-20261231-182820/02-scene-2s.jpg`, `nine-1280x720-20261231-182826/02-place-8-turned.jpg` and `08-place-7-turned.jpg`, and `mouse-1280x720-20261231-182903/01-start.jpg`, `04-drag-4.jpg`, `08-strap-1.jpg` and `11-snug.jpg`. I also read the logs of the scene run and the mouse run.
- For comparison with the Mars games: `mars-base/game/pictures/proud-full/sheet.jpg`, `mars-base/game/pictures/whole-1366x768-20261224T195355/12-air-inside-action.jpg` at full size, and `space-station/game/pictures/crew-board-fourth-orbit-1280x720-20261223-224701/sheet.jpg`.

## What I could not judge

- **Sound.** I heard nothing. The mouse log lists eleven sounds as played and a recording exists (`sound.webm`), but a list of names is not a judgment of how they sound. The question "is there a sound for each action" is answered yes on paper only. A person must listen.
- **Smooth movement and feel.** Friction, the pull into a place, the snap, the ratchet, the trembling of the hand of light and whether anything turns or pulses round a pressable thing cannot be seen in stills. The log says the page drew 60 pictures a second and that every check of the drag passed. A person must move the pad with a mouse.
- **The other five games of this chapter.** None has sample pictures in this folder yet, so I could not compare the figures of this game with theirs.

## 1. Does the sample reach a level clearly above the Mars games?

| | Answer | Why |
|---|---|---|
| Look | **Yes** | The Mars pictures have one sharp layer, flat-coloured walls, a block person and white cards laid over the picture. This picture has three true layers (soft mug and jar near, Edie and her arm sharp, the room soft behind), knitted wool whose stitches can be seen, woven fabric on the band, wood with grain and a soft reflection, glass in the spectacles, steam, and a face a child can read. It is not close. |
| Interaction | **Yes, from the pictures and the log** | In Mars Base the main action is a click on a ringed thing and the evidence arrives on cards. Here the child holds the pad itself, and the green ribbon's bumps grow from almost nothing at place 8 to tall at place 7, with the half-way picture in between. The answer is in the scene while the hand moves. The strap is the weaker half (fault 9). The feel itself is not judged. |
| Special effects | **Yes** | Each effect here shows a cause: fuzz on the red ribbon while its strap is loose, flecks falling off the hand of light while the fuzz is high, pulses on the green cable whose size follows the signal, a faint outline of the turn that was missed, and a ring when the turn is copied. The Mars games had a teal ring and a mark. |
| Experience | **Yes for this one moment, with two reservations** | A child would want to sit at this bench, and Edie looks at the child and smiles. The reservations are that the room behind her is not yet a place (faults 1, 2 and 6), and that an hour's experience (arrival, camera moves, rising stakes, the high point) cannot be shown by one bench and is still to be proved. |

**The builder's own five questions for the scene** (`BUILDER-RULES.md`, 1.1), each of which must be yes:

1. More depth than a Mars sheet: **yes**.
2. Is its light a thing in the room: **not yet**. No sunbeam can be seen, and the wall's blue light cannot be seen on Edie's face or sleeve (faults 1 and 4).
3. Can each material be named: **yes** (wool, woven band, wood, white plastic, glass, a glazed mug, a padded cushion).
4. Alive before a click: **partly**. Steam, the crawling ribbons and Edie's eyes are there. Rivet, the printer's glow and the dust are not visible, and in the scene's six pictures Edie's hand looks the same in all six (faults 5, 6 and 7).
5. Would a child want to go in: **yes**.

**The four questions for the interaction** (1.2): answers while the mouse moves, **yes**; a feel of its own, **not judged from stills**; each effect shows a cause, **yes**; a sound for each action, **yes on paper, not heard**.

**My recommendation to the main session.** The level is reached, and reached plainly. Questions 2 and 4 are not yet a full yes, and the rules say every answer must be. The repairs are small and none changes the design. I recommend that the builder makes the changes below, takes the same sheets again, and that the scene is passed from the new contact sheets without a second full review, unless faults 1, 3 or 4 still show.

## 2. Faults, each with the exact change

Positions are in pixels in the 1280 by 720 pictures.

**1. No sunbeam can be seen.** `lab.js` builds three beams and their dust, but nothing of them shows in any picture.
Change: raise the beams' strength until one beam is plainly seen as a pale slanted volume in the strip of room above the wall (between x 250 and 900, y 0 to 90) and falling behind the wall's left end. It should be about one fifth brighter than the room behind it. Keep the colour pale peach. Raise the brightness of the dust in the beam until at least twenty specks can be counted in it in a full-size picture. Check that the beam does not read as a filled yellow shape.

**2. The three arched windows read as orange lamps, not windows.** They are flat coral-orange arches with no bars, no sky and no street.
Change: the glass shows a pale morning sky (pale blue-white at the top going to pale cream at the foot) with the black steel bars of the plan across it, and the coral stays on the brick around the arch. Reduce the blur of the far layer by about one third, so that a child can tell an arched window, a shelf and a plant apart. The near layer keeps its blur.

**3. Two bright blue-white glows sit on the wall and never move.** They are at about (700, 125) and (492, 207) in every picture of every sheet. They are the brightest things on the wall, one sits on the blue ribbon and the other between the red and green ribbons, and they look like signal events although nothing causes them. They are probably the room's lamps mirrored in the dark glass.
Change: find their source and remove them from the wall, or lower them until they are fainter than the ribbons' own glow. Nothing on the wall may be brighter than a ribbon unless a signal caused it.

**4. The wall's light does not reach Edie.** The plan says the wall is the main light and lies sky blue on her face, her sleeve and the bench. Her face is evenly warm.
Change: add the wall's sky-blue light on the wall side of her face, on the rims of her spectacles, on the upper side of her sleeve and on the bench in front of the wall. Its strength follows the ribbons, so that it lifts a little at each bump. In a still, the cheek nearer the wall must be plainly cooler than the other.

**5. In the scene page the pulses are in the wrong place and too small.** In `scene-1366x768-…/02-scene-2s.jpg` a row of small red dots runs in a straight line along the foot of the wall, where no cable is. On the cables themselves nothing can be seen. In the interaction page the green pulses are on the green cable and read well.
Change: in the scene page the pulses run only along the three visible cables, from each pad to the wall, as they do in the interaction page. A pulse at full strength is at least 6 pixels across.

**6. The six scene pictures all catch the same instant of a movement.** The log shows each was taken one tenth of the way into a movement, so Edie's hand lies the same in all six and the sheet cannot show that she moves.
Change: in `shoot.mjs` take the six scene pictures 2.5 seconds apart, not 2, so that they fall at different points of her movements.

**7. Rivet and the printer cannot be seen.** From this camera almost no floor is in view, so Rivet's walk is hidden. A blurred red blob at the right edge (about 1240, 165) may be the printer or a lamp; it does not read as either.
Change: the printer's moving glow is teal-white, not red, and its movement must be visible in the strip of room to the right of the wall or above it. For Rivet, do not move the camera. I recommend that the main session accepts that Rivet is not seen from camera place A, and that the level's other camera places show him; the builder says in `NOTES.md` which camera places show floor.

**8. A red ball sits behind the mug's handle** (about 1250, 405). A child cannot tell what it is.
Change: remove it from this view, or move it so that the whole thing can be seen and named.

**9. The strap's three steps can hardly be seen on the thing itself.** Between `08-strap-1.jpg` and `11-snug.jpg` the tab moves a few pixels. The ribbon and the hand of light answer well, but the strap does not look tighter.
Change: at each click the strap's free tail grows by at least 10 pixels, the band's fabric is pinched in under the strap by 2, then 4, then 6 pixels, and the pad sits lower and flatter. At step 0 the loose pad shows a thin dark gap under one edge. The strap's pressable tab is at least 44 pixels across with a place to click of at least 56 pixels; it is about 36 now.

**10. The empty places on the band are dashed circles.** In this chapter a dashed line means a machine's guess (`AGREEMENT.md`, 8.1). An empty place is not a guess.
Change: draw each empty place as a solid thin ring woven into the band in a lighter thread, with a shallow dimple inside it. No dashes.

**11. The free places do not answer while the pad is held.** In `04-drag-4.jpg` the pad is in the hand and the empty places look as they did before.
Change: while a pad is held, every free place brightens to full white and breathes slowly, and the place the pad would drop into fills softly with that pad's colour. A place that already has a pad does not change.

**12. The outline of the missed turn is dashed.** In `02-place-8-turned.jpg` the faint outline above the hand of light shows what Edie really did. That is a fact and not a guess.
Change: draw it as a solid thin line in a warm cream, at a little under half strength, and not in the hologram's blue, so that it reads as Edie's own hand.

**13. The ring's mirror image on the bench is as bright as the ring.** In `08-place-7-turned.jpg` a second white ring appears to lie on the bench at about (220, 420).
Change: the reflection is at most one third as bright as the ring and is blurred, so that it reads as a reflection in wood.

**14. Two pressable things carry the same yellow ring at once** (the green pad and the strap tab). The owner's rule is that only the most likely next press has the thin band travelling round its edge and every other pressable thing stays still.
Change: use the shared treatment in `docs/redesign/concepts/pressable/` and no ring of this page's own. The pad has the travelling band until it has been moved once; after that the strap tab has it; the other is raised and still. I could not see from stills whether this is already so.

**15. The Helper Hand on its stand is small and soft.** It is about 90 pixels high at the far left edge and half out of focus, yet it is the thing the whole game is about.
Change: bring it inside the sharp layer and make it at least 130 pixels high, without moving anything else. When the hand of light copies a turn, the Helper Hand copies it too. If the brief for level 1 fixes its place, keep the place and change only its sharpness, and say so.

**16. Small things.**
- The figure "1" on the band is partly lost round the curve of the wrist. Move it up so that the whole figure is on the band.
- In `04-drag-4.jpg` Edie's bun touches the top edge of the picture. Keep 12 pixels clear above her head at every point of her movement.
- At rest Edie's fingers hang over the edge of the cushion like a claw. At rest they lie flat and relaxed on the cushion.
- The small round marks at the right end of each ribbon are right (they tie a ribbon to its pad), but they are drawn like small raised pads. Draw them flat, with no shadow, and give them no answer to the pointer beyond a toy's.

## 3. Does the look break an owner rule?

- **Yellow fill only on pressable things: holds.** Yellow is on the pad's ring, the strap tab's ring and Florence's speaker button, and nowhere else. The warm wood and the coral arches are not the yellow of a button. Fault 14 is about how many things carry the mark at once.
- **Nothing that only tells has an outline, pill or box: holds**, with the small point about the ribbons' end marks in fault 16.
- **White words with a thin dark edge on the picture: nothing to judge.** There are no words on the picture. The figures 1 to 8 are woven into the band and are part of the thing.
- **Nothing says trial or placeholder: holds.**
- **A machine's guess dashed or see-through, a measurement solid: two breaks,** faults 10 and 12. Neither shows a guess as a fact; both spend the dashed line on something that is not a guess, which will confuse the levels where Jot's guesses arrive.
- **Clocks digital: nothing to judge.** There is no clock.
- **Mouse only: holds.** The log shows the pad moved by press and drag and also by a click and then a click, and nothing needs the keyboard.
- **Nothing a child might copy unsafely:** nothing seen.
- **Words:** the two sentences in Florence's band are in `WORDS-WRITTEN.md`, so they are the writer's. The plan says "trace wall" and the sentence says "Signal Wall"; the plan's files should take the writer's name.

## 4. The smooth, rounded figure

Edie is not a block figure. She is a rounded, toy-like figure with a modelled face, real spectacles and knitted wool. The plan's words are "the block style of the built games, taken further than any of them", so this goes beyond the letter of the plan. I judge that it fits what the plan asks for, and better than a block figure could: the plan makes a person's face the child's first evidence in every level, asks for brows, eyes and a mouth that react all the time, and asks for materials a child can name. A block face cannot wince.

Does the family of games still hold together? **Yes, on four conditions.**

1. Florence stays exactly as she is, a block figure in her paper band, in every screen. She is the thread through all the games, and here she is.
2. The paper band, the type, the yellow buttons and the map button stay the shared ones.
3. All five people of this game are made in the same manner as Edie, with the same size of head to body and the same plain, strong colours. Nobody in this game is a block figure.
4. The figures stay toys and never become lifelike: large heads, simple hands, no pores or veins. Edie's wrinkles are at the limit and should not go further.

The main session should also see the first people of the other five games of this chapter side by side with Edie when they exist. If some are blocks and some are rounded, the chapter will not look like one chapter. That is a decision for the owner or the chapter's design agent, not for a builder.

## 5. For every later level

1. **Every level's first picture is checked against the five questions of the scene**, and "is its light a thing in the room" is answered from the picture, not from the code. A beam, a glow or an animal that is built but cannot be seen from the level's camera counts as absent.
2. **The light of a screen or a lamp must land on the nearest face.** In every level one side of the nearest person's face is plainly tinted by the level's main light.
3. **Nothing glows unless something caused it.** A fixed bright spot that no action explains is removed.
4. **Dashed and see-through are kept for a machine's guess, prediction or suggestion and for nothing else.** Empty places, targets and outlines of real things are solid.
5. **When the child holds something, every place it can go answers,** and the place it would drop into answers more strongly.
6. **Every drag changes the thing itself in a way a still can show,** not only a ribbon or a figure elsewhere. A builder proves this with two stills, before and after.
7. **Only one pressable thing at a time carries the travelling band.** The shared treatment is used, never a ring of the level's own. No pressable thing is less than 44 pixels across.
8. **Every sheet of a scene at rest is taken at different points of the people's movements,** so that the sheet shows that they move.
9. **Each person is at least as large and as readable as Edie is here,** and is made in her manner. Their head keeps 12 pixels clear of the picture's edge through every movement.
10. **Every thing in the picture can be named by a child.** A blurred thing that cannot be named is moved or removed.
11. **The Helper Hand is sharp and large enough to read in every picture in which it does something.**
12. **A reflection is always much fainter and softer than the thing it reflects.**
13. **Evidence stays in the scene.** No level adds a card, a column or a strip over the picture to carry what the scene could show. This sample has none, and that is a large part of why it stands above the Mars games.
14. **Florence's band holds the writer's sentences only,** and names of things in plans and code follow the writer's names.
15. **Before a level is called finished, a person listens to it and moves its main action with a mouse.** Stills and logs cannot pass sound or feel.

## Words for the writer

No new sentence is needed for these repairs. One point for the writer to confirm: the wall is called "Signal Wall" in the written sentences and "trace wall" in the plan, and one name should be used everywhere.
