# Mars Signal Crisis: the proud test of the whole game, and the builder's plan

Written on 23 December 2026 by a design agent that did not build the game. It was judged from the pictures of the whole play at 1280 by 720 (all 194, laid out six to a sheet at half size, with seventeen opened at full size), from four pictures of the whole play at 1366 by 768, from the full sample path of Network Builder, and from two pictures of the later play of Colony Blackout. Signal Chase was not judged again; it has already been accepted. Nothing was played, so movement, sound, music and timing are not judged here, and no model figure was run.

Every pixel figure is for the picture 1280 wide and 530 tall, as in the briefs. The builder carries out parts 2, 4 and 5 exactly, in the order given, makes no other change, and writes no sentence that a child reads. Where a step says "stop and report", the builder stops.

## 1. The proud test

1. **Is the game long enough?** Yes. The opening, five mini-games, the final challenge, the creative activity and the closing come to about an hour by the builders' counts, and each mini-game lets the child try again. Nothing is to be added for length.
2. **Does it need more activities or scenes?** No. The nine parts are nine different things to do in nine different views: paint a signal, trace a tape, stamp an order ahead of a moving rover, lay beams across a plain, sort cards on a desk, set levers for a night, write a rule, build freely, and look back. One more would thin it. Three parts need more to *see* in the scenes they already have, and those are in part 2.
3. **Am I proud of it?** Not yet, and it is close. What stands in the way, in order: the home screen is a stand-in and not the place; the final challenge ends without a dawn, with the child's rule plate too small to read, and the Big Dish does not visibly turn to where the child points it; eight sentences still show as numbers in square brackets; the desk tray in False Orders stands large and empty during every result; and the result strip of Rover Rescue has a picture that looks like a button.
4. **Am I impressed by the experience?** Yes by four parts. Relay Repair is the best picture in the game: the whole plain answers every dish the child lays. Signal Chase's test, the console of Colony Blackout and the search of the sky in The Rule at Dawn are each a real piece of evidence that the child causes and reads. Not yet by the ending: the hour is one crisis that grows until dawn, and the picture at the end is still night, the rule is a grey rectangle, and the map the child comes home to after every part is two rows of labels.

**What is good and must not be lost:** the faces, large and near, in the yard, at the map table and at dawn; the blue sunset of Relay Repair with its yellow rings and patterns that arrive changed; the route histories under the lamp in False Orders, which read at a glance; the console with five minders and three notches, and the morning sheet with a picture for each service; the listening screen in the hut; the wide view of Mars and Earth in Network Builder; the postcard with its fact on the back.

## 2. Faults, each with its exact change, in order of importance

### P1. The home screen is a stand-in (`game/game.js`, `home()` and `lay()`)

Build the ridge map of part 5. It is the first job, because the child sees it nine times.

### P2. The final challenge has no dawn, the plate cannot be read, and the dish does not visibly turn (`levels/6-final-challenge/`, pictures 166, 167, 181, 182)

1. **The dish.** Build part 4.
2. **The sky at the end.** In picture 182 the sky is as dark as in picture 162. Add one look, `sunrise`, to `LOOKS` in `ridge/sky.js` (a permitted change): a copy of `dawn` with `sky: ['#3a5a9c', '#7fb0d8', '#d6ecf5']`, `hemi` power 1.8 in place of 1.3, `stars: 0.1`, `moons: 0.2`, and `glow: ['#a8e0fa', 1.0]`. During the 4 seconds of `Z.sun` in `scene.js` the scene goes from `dawn` to `sunrise` in a straight blend of every figure and colour. **First make one test picture only, `?at=end` at 1280 by 720, and stop for the main session to compare it with picture 182.** The faces must still be lit warm from the work lamps and the white lamps on the far machines must still be the brightest points on the plain; if either fails, lower the `hemi` power in steps of 0.1 to no less than 1.5.
3. **The plate on the wall.** In pictures 181 and 182 the hung plate is about 150 pixels wide and its words are about 6 pixels tall. In `Z.hang` the sheet grows from 1.62 by 0.92 to 2.6 by 1.48 units, with its middle at height 1.75. The hung plate carries pictures only: the two checks' pictures side by side, each 40 per cent of the plate's height, and under them the child's three shapes in the child's colour, each 18 per cent of the plate's height. No sentence stands on the hung plate, because none fits at 16 pixels. The plate on the easel keeps its sentence and its tokens as built.
4. **The feed lamp in part two.** See part 4, point 7.

### P3. Eight sentences show as numbers (`game/NEW-WORDS.md`)

They are listed again in part 6 with what was added by this plan. When the writer's words arrive the builder copies them in and runs `words-check.mjs` in every level. Until then the numbers stay.

### P4. False Orders: the lamp tray is large and empty during every result (`levels/4-false-orders/`, pictures 108 to 110, 118, 121, 126)

This breaks the rule of Signal Chase's answers: a tray never stands large and empty during a result.

- While a result's picture stands at the top right, the lamp tray holds the card that the result is about, in its small form at the tray's left, with its route history on the line beside it, exactly as it lay when it was under the lamp (as in picture 117 for the order from Mission Control). When the pointer rests on another hung card, the tray shows that card and its route.
- Any evidence chip that the child opened for that card (the sent log's line, the enlarged gauge) is not shown again here; the tray is enough.
- When "Sort these cards again" is pressed the tray empties, as built.

### P5. False Orders: the hung card with the red band (`ridge/things.js`, the `hung` form; pictures 107 and 118)

Decided: on the hung form only, the red band is 8 pixels tall on the screen (18 on the card's own canvas) and carries no word. The sender's two lines then start 8 pixels higher and the picture keeps its size, so the second word no longer touches it. The word in the band stays on the small and the large forms. A card on a rail still shows no time: leave it; the time comes back under the lamp and in the tray of P4.

Check in the picture `all-hung` at both sizes that at least 4 pixels of paper stand between the sender's second line and the picture. If not, stop and report.

### P6. False Orders: the three rails have no names while a card is held (picture 104)

The writer's three names exist (`W.rails`). While a card is in the hand, and while the pointer rests on a rail, that rail's name stands in white words with a thin dark edge, 16 pixels, on one line, with its left end 8 pixels to the right of the rail's picture and its baseline 10 pixels above the rail's lower edge. All three stand at once while a card is held. If a name would cover a hung card, the name stands above the card's top edge instead. No box or pill.

### P7. Rover Rescue: the result strip (`levels/2-rover-rescue/`, pictures 44 and 60)

- The picture from the rover's own camera, at the strip's right end, has a dark outline 5 pixels thick and rounded corners, and reads as a button. It becomes a photograph: no dark outline, a border of 3 pixels of `#fdf8ec`, square corners, turned 3 degrees to the left, and 128 pixels wide in place of about 100. The tick or cross stays at its top right corner.
- The strip keeps its place and its other pictures.

### P8. Rover Rescue: small figures on the road strip (pictures 35 to 60)

The figures and letters on the dark road strip ("1" to "10", "R1" to "R4", "C1" to "C4", "D1" to "D8", "M1" to "M4") measure about 13 pixels. They become 16 pixels bold. The strip keeps its right end at the picture's right edge and grows to the left and in height as far as the figures need; it may grow to x 470 and to 48 pixels tall. If "D1" to "D8" still touch one another at 16 pixels, every second one is left out ("D1", "D3", "D5", "D7") and its post keeps its dot. "Kite is not overhead yet" and "Kite is overhead" are already 16 pixels: leave them.

### P9. Rover Rescue: one of two sentences is left out (`QUESTIONS.md`, point 6)

Decided: both sentences are shown. Clear words come before the space they sit in. When the message arrives too late and the rover is in the sand, and when the rover is stranded at the fork, Florence's band shows the first sentence and then the second, as the brief gives them, on up to four lines of 21 pixels. If they need more than four lines, the width of her sentence grows from 660 to 780 pixels and the list of earlier tries moves right by the same amount. If they still do not fit, stop and report.

### P10. Colony Blackout: what happens at a place is small (`levels/5-colony-blackout/`, pictures 144 to 147)

Decided: no close-up window, because any place it could stand would cover another place. Two changes instead.

- **Each event's picture is one and a half times its present size** for as long as the event lasts: the tank with its arrow at the Ice Well, the people in blankets at the Base, the warning triangle, the dark lamps over the Greenhouse, the rovers driving off. It grows about the point of the place it belongs to. It must not cover the clock bar (x 420 to 755, y 95 to 145), Noor's face, or another place's point; if it would, it moves the least distance that clears them, away from the middle of the window.
- **A ping at the moment an event begins:** one white ring at the place, 3 pixels thick, growing from 30 to 110 pixels across in 0.6 seconds while it fades to nothing. It has no yellow and cannot be pressed.
- The ring that a service's picture lays round its place, as built, stays.

### P11. Network Builder: seven living things answer, and the rule asks for ten (`levels/7-network-builder/`)

Decided: add three, all toys, none yellow, none with an outline.

1. **Earth**, the blue point in the sky of the surface view. Under the pointer it grows to 1.4 times its size for 0.4 seconds and gives the sound `glass`.
2. **One dust devil**, the chapter's own toy (`../mars-chapter/AGREEMENT.md`, section on things that move as toys): about 30 pixels tall, pale `#d9b79a` at 60 per cent, wandering slowly on the far plain between x 300 and 1000 at y 150 to 200. Under the pointer it tips over, lies for one second and stands up again, with the sound `wind`. It never crosses a piece the child has placed: it turns back 20 pixels before one.
3. **Mop**, awake, sitting on the left end of the bench's shelf with its middle at (150, 482), 80 pixels wide, lamp towards the child. Under the pointer it blinks and sweeps once, as it does in the yard.

The pointer check of `play.mjs` then asks for at least ten.

### P12. The closing: the empty place for a stamp (`levels/8-closing/QUESTIONS.md`, point 2)

Decided: when the Discovery Stamp was not earned, the postcard shows no empty place for it: no frame, no dashed line, no pale circle. The postcard is whole without it.

### P13. Signal Chase at 1366 by 768: a tape line under a picture for a moment (`game/NOTES.md`)

When "Move the flag and play it again" is pressed, every tag of the test and the result board are taken away in the same frame, without a fade, before the tray's lines can be pressed again. Then run the sample path of the joined game at 1366 by 768 once more; the script must report no fault at that step.

### P14. The opening's two sentences on the map of Mars

`[W0.1a]` and `[W0.1b]` wait for the writer (part 6). `[MM1]` and `[MM3]` belong to the map of Mars in `../../world/mars/` and not to this game; the builder reports them to the main session and changes nothing there.

### Leave it

- **Pebble behind its board in Rover Rescue.** Leave it. The board on Pebble's back with its two eyes above is the rover the child is chasing, and both rovers are seen whole at the end.
- **Idris looking ahead while he drives.** Leave it. He turns to the child on the pages and at the end.
- **The hung card's size and the three places on each rail.** Leave them. A child may hang all three cards of a batch on one rail.
- **The reset button for the levers in Florence's band** (Colony Blackout, point 2). Leave it. It is yellow and it can be pressed.
- **The clipboard sheet covering Noor while it is open.** Leave it.
- **The result board of The Rule at Dawn** with its eight cards. Leave it; it reads well at full size.
- **Overlapping places to press in Network Builder with twelve pieces.** Leave it: the nearer one answers.
- **The second small turn of the camera to the wall in The Rule at Dawn.** Leave it.
- **"Go on" on the button that ends a part.** Leave it; it is the shared label.
- **The passport's name for this game's idea.** Leave what is built and ask the owner (part 7).

## 3. The open points of the builders' `QUESTIONS.md` files

- **The joined game.** Point 1 is part 5. Point 2 is part 4. Points 3 and 4 go to the owner. Points 5 and 6 are answered above.
- **The opening.** Keep all three points as built. An opening that is opened again begins in the yard.
- **Rover Rescue.** Keep points 2, 3, 4, 5, 7 and 8 as built. Point 6 is P9.
- **Relay Repair.** Keep all four points as built.
- **False Orders.** Keep points 2 to 5 and 7 as built. Point 6 is answered in P5.
- **Colony Blackout.** Keep points 2 to 7 as built. Point 1 waits for the writer.
- **The Rule at Dawn.** Keep points 1, 2, 3, 5 and 6 as built. Point 4 is part 4.
- **Network Builder.** Keep all seven points as built.
- **The closing.** Keep points 1, 3 and 4 as built. Point 2 is P12.

**The later levels against the rules of Signal Chase's answers.** Checked in the pictures: no button that leaves a result says "Next" (the five that wait show their numbers); evidence stands at its place in Relay Repair, Colony Blackout and The Rule at Dawn; the pointer brings evidence back after a result in levels 3 to 6. Broken: the empty tray of False Orders (P4), figures under 16 pixels in Rover Rescue (P8), and names that are missing while they are needed on the rails of False Orders (P6). Not checked: whether a pointer over the result strip of Rover Rescue brings its evidence back; the builder checks it and, if it does not, the two order cards on Pebble's board open their route strips again under the pointer after a result.

## 4. The Big Dish at dawn (`levels/6-final-challenge/scene.js`, with one option added to `ridge/`)

**The decision.** The dish keeps the size, the place and the resting pose that the shared place gives it: a rim about 417 pixels wide, seen from below, lit by the two work lamps, filling the right half of the picture under the line of marks. It is a good picture and it is the largest thing in the game. What is wrong is that it does not visibly do what the child tells it. Today a ring that is clicked turns the dish by at most a quarter of a radian and tips it by a tenth, and pictures 165, 166 and 167 cannot be told apart. The dish must lean plainly towards the place it looks at, and the place must show that it is being looked at.

1. **The resting pose** is `aim(3.4, 1.42)`, as built. It is used on the pages, during part two and at the end.
2. **One pose for each ring**, as yaw and pitch, in place of the formula `aimAt`:

   | Ring | Pixel | Yaw | Pitch |
   |---|---|---|---|
   | `line` | (1010, 150) | 3.20 | 1.20 |
   | `kite` | (700, 130) | 3.50 | 1.25 |
   | `empty` | (560, 160) | 3.65 | 1.20 |
   | `earth` | (380, 250) | 3.90 | 1.05 |
   | `first` | (520, 330) | 3.75 | 1.05 |

3. **A check for each pose, by a procedure.** With the dish in the pose and all five rings drawn: no part of the dish may come within 6 pixels of a ring's outer edge, or within 12 pixels of a mark's cross or of its time. If it does, raise that pose's pitch in steps of 0.03 until it passes, to no more than 1.36; if it still fails, stop and report. Report the five poses reached. (In the designer's test pictures the `kite` and `earth` poses pass against the marks; the rim touches the `line` ring in the `line` pose at pitch 1.20 and touches the 02:00 mark in the `first` pose at pitch 0.95, which is why the table gives 1.05 for `first` and why the procedure exists.)
4. **The turn** takes 3 seconds with the easing that is built, and the small sideways ease of the camera stays. When the child clicks another ring the dish goes straight from one pose to the next. It holds its pose for as long as that ring's finding stands.
5. **The ring that is being looked at** is drawn white (`#ffffff`, 4 pixels) and not yellow, because it cannot be pressed while the dish looks at it. Inside it two pale arcs (`#a8e0fa`, 3 pixels thick, radii 12 and 20 pixels, each a third of a circle, open towards the dish) beat once a second. The other four rings come back yellow as built. When another ring is looked at, this one turns yellow again and loses its arcs.
6. **No line is drawn from the dish to the ring.** It was tried in a test picture: a line from the dish's feed to the `kite` ring reads well by itself, but it runs straight through the 02:00 mark and its time, and a line to any ring on the left does the same, because the marks lead up to the dish. The lean of the dish and the white ring say the same thing without it.
7. **The feed lamp.** One small light at the tip of the feed (the white can on its struts): a ball 0.2 units across at the dish's scale, `#a9dcff` with the glow of the far machines' lamps. It is dark at rest, lit for as long as the dish holds a pose, and in part two it blinks once, for 0.4 seconds, for each order of the dawn whose route begins at Earth. If `rule-model.js` does not say where an order's route begins, leave the blink out and report it.
8. **Part two.** When the easel rises the dish goes back to the resting pose in 2 seconds, so that the row of far machines at x 408 to 884 is clear of it.
9. **The other views.** In the yard (the opening and the closing) the dish stays as the shared place gives it; it is cut by the top of the picture there and that is right for a thing so large. On the ridge map it follows part 5.

`BRIEF.md` of the level says the dish's size is set by the procedure of `ridge/ANSWERS.md`, F1; that procedure was carried out and reached 417 pixels, and this plan accepts it.

## 5. The ridge map (`game/game.js`, `home()` and `lay()`, with one option added to `plot` in `ridge/sets.js`)

**The decision.** The home screen is the place itself, seen from high in the south, with every one of the eleven places in sight and the Signal House, the yard and the Big Dish on the ridge across the middle. Each part has one sign with a thin white line to the spot where that part happens. This follows `DIRECTION.md`, section 7, and `ridge/ANSWERS.md`, section 6, with four changes that the test pictures showed to be needed, and this section wins over both:

- The camera looks from the south and from higher up, not from the south-west and lower. From the south-west the Big Dish stands exactly in front of Crater Mast, and from lower down the plain closes up into a strip.
- No sky is in the picture. The far rust-red basin fills the top edge.
- The signs are the flat yellow buttons that the stand-in already has, each joined to its spot by a line, as on the map of Mars. They are not boards on posts: six of the nine belong within four squares of the Signal House, and boards there hide the house.
- Relay Repair's sign belongs to Canyon Mast, where its mark is, and not to the ridge's edge.

### 5.1 The camera and the model

- `sets.plot(s, { colour, shapes, eye: [10, 54, 92], look3: [6, 0, 4], fov: 31 })`.
- The Big Dish on this model: `P.dish.aim(-0.5, 1.3)`, and its scale 0.40 in place of 0.5. `plot` takes one new option for that scale (a permitted change in `ridge/sets.js`; the default stays 0.5, so that nothing else changes).
- With these figures the places stand at about these pixels: the yard (382, 344), the Signal House (522, 348), the Big Dish (663, 352), the Rover Garage (604, 323), Crater Mast (725, 292), the Base (859, 367), North Mast (461, 229), the Greenhouse (324, 201), the Ice Well (534, 163), Far Mast (718, 166), the Landing Field (851, 150), Canyon Mast (934, 240), the Cliff Station (1012, 193) and the fork of the ridge road (835, 261).
- **A check by a procedure:** at least three quarters of the Rover Garage's arch and the whole foot of Crater Mast must be seen beside the dish. If not, lower the dish's scale in steps of 0.02 to no less than 0.36; if it still fails, stop and report.
- Haze, light and bloom stay as the stand-in has them (`bloom` 0.45, `ao` 0.6).

### 5.2 The nine signs

Each sign is the stand-in's own element: a yellow button of 46 pixels' height with 18 pixel words when its part is open, and plain white words with a thin dark edge, no pill and no box, when it is not. The tick of a finished part stands after the name, as built. Only the first open part that has not been played has the turning outline.

| Part | The sign's middle | The spot its line ends at |
|---|---|---|
| Your Own Signal | (150, 352) | (400, 352), the yard beside the crate |
| Signal Chase | (440, 482) | (517, 356), the Signal House door |
| Rover Rescue | (1050, 290) | (835, 261), the fork of the ridge road |
| Relay Repair | (1130, 150) | (934, 212), Canyon Mast |
| False Orders | (650, 482) | (566, 332), the side window |
| Colony Blackout | (240, 285) | (486, 296), the edge of the roof |
| The Rule at Dawn | (930, 470) | (668, 345), the foot of the Big Dish |
| Network Builder | (175, 425) | (335, 372), the crate in the yard |
| Morning in the Yard | (600, 92) | (563, 270), the flag |

- **The line:** white, 2.5 pixels, over a dark line `#1a2238` of 5 pixels, with a white dot 12 pixels across with a dark edge of 2.5 pixels at the spot. The line of a part that is not open is drawn at 60 per cent strength. Lines and dots cannot be pressed.
- **Under the pointer,** an open sign's line thickens to 4 pixels, its dot grows to 18 pixels, and the place it ends at nods as a toy.
- A sign that is not open rocks when clicked and Florence says the writer's sentence for it, as built.
- The corner button and the row at the top right stay as built. No sign stands under them: the nearest, Relay Repair, ends at y 173, and the row ends at y 52.
- At 1366 by 768 every figure is multiplied by the picture's width divided by 1280, about the middle of the picture, as the stand-in already does.

### 5.3 What each finished part leaves on the map

Built from the record every time the map is shown. Each is a thing in the place, none is yellow, and none can be pressed. Sizes are on the screen at 1280 wide.

1. **Your Own Signal.** The flag on the Signal House in the child's colour, as built. The child's three shapes painted on the teal roof in white, in a row, each about 18 pixels tall. (The shapes on the door, as built, cannot be seen at this distance and may stay.)
2. **Signal Chase.** A flag in the child's colour, about 28 by 18 pixels on a pole about 60 pixels tall, 2.5 units east of the place the child flagged in their last test, whether or not it was the right place. When the entry point was found, a white card of about 26 by 32 pixels with a dark question mark hangs 14 units above that place on a thin thread. When it was not found there is no card.
3. **Rover Rescue.** Pebble and Tumble stand outside the Rover Garage, each about 26 pixels long, one 3.5 units west and 2.5 south of it and the other 1 unit west and 3.5 south, each with a pennant in the child's colour. The tow rope and the pinned orders of `DIRECTION.md`, section 5, are too small to be seen here and are left out.
4. **Relay Repair.** The child's field dishes, each about 22 pixels tall, at the middle of the pair of places each one joined, with that beam drawn in the child's colour at 2.2 pixels. Canyon Mast wears three stripes, the child's colour and white, at four tenths of its height.
5. **False Orders.** Six paper cards (`#f7f1e1`, each at least 8 pixels wide on the screen) on one wire along the south wall of the Signal House under the eaves, in three groups with a gap of one card's width between groups, in the order of the three rails, as the child last sorted them.
6. **Colony Blackout.** Five lamps along the south edge of the roof, each about 7 pixels across, in the order of the console: `#fff3c4` and glowing for "acts by itself", `#5fd3cf` and glowing for "checked orders only", `#39404e` and dark for "stopped", as the child's last night ended. The Base's windows are lit when its heating was running at dawn and dim when it was not; the Greenhouse's lamps the same.
7. **The Rule at Dawn.** A steel plate of about 32 by 19 pixels on the south wall beside the door. A small steady white lamp, about 5 pixels across with the glow of the far machines, on each of the eleven places and on both rovers. The question card of Signal Chase is replaced by the small model of Old Echo, about 34 pixels wide, at the same point; if there was no card, Old Echo hangs 16 units above the point half-way between Canyon Mast and Far Mast. **While the pointer rests on the Signal House,** the child's plate is shown large, 220 by 125 pixels, drawn by the level's own `plateDraw` with pictures only (as in P2, point 3), with its lower edge 20 pixels above the roof. It is a steel plate with no outline, it cannot be pressed, and it goes when the pointer leaves.
8. **Network Builder and Morning in the Yard** leave nothing more than their ticks.

### 5.4 Coming back from a part

Decided: the camera does not glide. The signs stand at fixed pixels, and a glide would pull the place out from under them.

When the child comes back from a part that has just been finished for the first time: the nine signs and their lines are hidden for 2 seconds; that part's mark appears with a pop (from nothing to 1.15 times its size and back to its size in 0.6 seconds) and one white ping ring at its place (3 pixels thick, 30 to 110 pixels across in 0.6 seconds, fading); then the signs come back, with the turning outline on the next part. Florence's sentence for the new state stands from the first moment, so her band is never empty. Nothing can be pressed during the 2 seconds.

### 5.5 Toys on the map

Every place nods under the pointer, as `alive.js` gives it. The Big Dish sweeps slowly, 0.25 radians to each side of its pose in 16 seconds. One bead runs along one beam every 3 seconds, white before Relay Repair is finished and in the child's colour after. Pebble and Tumble blink once they stand at the garage. None of these has a yellow fill or an outline.

### 5.6 What is pressed on the map

The open signs, the round corner button to the map of Mars, and the three small buttons of the row. Nothing else.

### 5.7 The proof the builder owes

One picture of the map with four parts finished, at 1280 by 720, before any of 5.3 is built, and it must match `game/review-fable/pictures/ridge-map-test-1280.png` in the camera and in where the signs and lines stand. Then one picture with all nine parts finished and every mark of 5.3 in it, at both sizes.

## 6. Words needed

The builder writes none of these. Each number stands in square brackets on the screen until the writer gives its words.

**Still missing from `game/NEW-WORDS.md` (unchanged by this plan):**

- **W0.1a.** The opening, in Florence's band while the map of Mars arrives. It must say one true thing about where the child has come from, the garden at Mars Farm, and that the journey now goes to the ridge where the settlement's messages are looked after. About 20 words.
- **W0.1b.** The opening, in Florence's band when this game's sign stands on the map of Mars. It must ask the child to click the sign to go there. About 10 words.
- **W5.22.** Colony Blackout, page `told-1`, in Florence's band beside Noor's bubble. It must say one short thing that goes with the five ringed pictures on the console, for example that these five are the services. About 12 words.
- **W2.28.** Rover Rescue, the button at the right end of the band that leaves Pebble's result. It must say that it goes to Tumble on the north road. Two to six words, and not "Next".
- **W2.29.** Rover Rescue, the button that leaves Tumble's result. It must say that it goes on to the way home. Two to six words, and not "Next".
- **W3.25.** Relay Repair, the button that leaves an evening's result. It must say that it goes on to the rest of the evening. Two to six words, and not "Next".
- **W4.18.** False Orders, the button that leaves a batch's results. It must say that it goes on to the next orders; after the last batch it must fit going on to the end of the evening as well, or a second form is given for that. Two to six words, and not "Next".
- **W5.21.** Colony Blackout, the button that leaves a night's result. It must say that it goes on to the morning. Two to six words, and not "Next".

**Added by this plan:**

- **PW1.** The ridge map, the middle button of the row at the top right, which starts the mission again. The stand-in shows "Start a new game", which no writer gave. It must be the shared shell's own label for this ("Replay Mission") or the writer's words for it; the writer says which.
- **PW2.** Check only, no new sentence: W9.16 tells the child to "go to the flagpole to finish", and the sign "Morning in the Yard" now ends at the flag (5.2). The writer confirms that the sentence still fits.

**Not this game's:** `[MM1]` and `[MM3]` on the map of Mars belong to `../../world/mars/`.

## 7. For the owner

1. **Music.** No pieces have been chosen for the chapter on Mars; the game reuses the pieces chosen for Eco Town.
2. **The passport's name for this game's idea.** The writer's words in the game are "Checking where messages come from". Part 2's suggested label is "Verifying information", and the shared shell's list holds its own. One of them has to be chosen for the passport.

## 8. What the test pictures prove, and what they do not

The scratch pages and pictures are in `game/review-fable/`. They are not the game's code.

- `pictures/ridge-map-test-1280.png` (four parts finished) and `pictures/ridge-map-test-1366-all-done.png` (all nine): **proved:** from this camera all eleven places are in sight, the nine signs fit at both sizes without covering a place, one another, the corner button or the row, and no two lines cross. **Not proved:** any mark of 5.3, the pop of 5.4, the toys, or the dish at scale 0.40 with the garage three quarters in sight (the garage's arch shows beside the dish in the pictures, but it was not measured). In the test pictures the tick stands at the left of a sign; that is a fault of the scratch page, and in the game it stands after the name as built.
- `pictures/dish-kite.png` (the pose for `kite`, with a line to the ring) and `pictures/dish-three.jpg` (the poses first tried for `earth`, `first` and `line`): **proved:** at these figures the dish leans plainly and differently for each ring while keeping its underside to the child; a line to the ring runs through the 02:00 mark. **Not proved:** the pose for `empty`, the pose for `first` at pitch 1.05, the white ring with its arcs, the feed lamp, the turn itself, and every figure of the sunrise and of the larger plate, none of which was rendered.
- Not judged anywhere: movement, sound, music, glow in motion, the minutes a child takes, and most of the pictures at 1366 by 768.

---

# Round 2

Written on 23 December 2026 by the same design agent, after the builder carried out the plan above ("Proud plan carried out" in `NOTES.md`). I judged it from the builder's pictures and did not run the game. This is the second and last round unless the owner says otherwise, so the list below is short and holds only what still matters.

## R1. What I looked at

I opened these at full size: in `pictures/proud-new-things/` the map with every part finished, the map at 1366 by 768, the sunrise, the dish at Old Echo, at Kite and at the first mark, the feed lamp, the rule plate, the lamp tray in a result and the Colony Blackout events; in the levels' `pictures/proud-1280x720/` folders, False Orders 104 and 107, Colony Blackout 147, The Rule at Dawn 163, 175, 176, 181 and 182, Rover Rescue 44 and Network Builder 184. I looked at four half-size sheets of the whole play at 1280 by 720 (Rover Rescue, Relay Repair, the dawn, the closing). I did not open the whole play at 1366 by 768, the other pictures of the levels, or the dish at Earth and at the empty sky. I cannot judge movement, sound, music or the turning outline in motion from pictures.

## R2. The proud test of the whole game

1. **Is it long enough?** Yes. Nothing was cut, and the nine parts still fill the hour.
2. **Does it need more activities or scenes?** No. It needs no new part. The ridge map and the leaning Big Dish gave the game the two pictures it lacked.
3. **Am I proud of it?** Yes, once the five repairs in R4 are made. The ridge map is now a place and not a list, each sign ends on the thing it opens, and the dawn level shows the dish looking where the child clicked. What still holds me back is small but sits where the child reads most closely: the hung cards in False Orders, and the rings that cover the three times in the dawn level.
4. **Am I impressed by the experience?** Yes for what pictures can show: the dawn level from the first ring to the plate on the door at sunrise is the best stretch of the game. I cannot say yes or no for how it moves and sounds; the owner or a player has to judge that.

## R3. The nine open points

1. **Hung cards in False Orders (P5): change.** The hung form grows 6 px taller, to the full 82 px of a rail, and everything from the picture downwards moves down by those 6 px. The picture then moves down a further 3 px, so that 2 px of paper stay under it. The picture keeps its size. This gives at least 9 px between the sender's second line and the picture for Signal House and for the Weather post. If the tip of Mission Control's rocket is still nearer than 4 px to "Control", that one picture is drawn at 0.85 of its size, held at its bottom edge. If the check still fails after that, the builder stops and reports; the names are never made smaller than 16 px.
2. **Rail names covered (P6): change.** While a card is held, each rail's name stands in the first free place of its own rail, counted from the left: its left edge 8 px inside that place, its middle at the middle of the rail's height, white 16 px with the dark edge. It may wrap to two lines within the free places (84 px wide when one place is free, 184 px when two are). A rail with no free place shows no name; this cannot happen while a card is held, because a batch has three cards. The names no longer stand at the bottom of the rail.
3. **The rim 7 px from the 02:00 cross: accept as it is.** In the picture of the dish at Old Echo the cross and its time read clearly and the dish leans plainly. A flatter bowl would lose more than 5 px of clear sky would gain. The limit of pitch 1.36 stays.
4. **The feed lamp: accept as it is, and the blink is dropped.** At 3 px it does no harm and tells nothing; the white ring with its two arcs at the place the dish looks at already says that the dish is listening. No further work.
5. **Two cases with one sentence in Rover Rescue (P9): change, by the writer.** Both cases are about a message that came late, which is the lesson of the level, so each deserves its own first sentence. They are W2.30 and W2.31 in R6. Until the writer has supplied them the single sentences stay as built.
6. **The ridge map: accept all five as they are.** Crater Mast reads as a mast with 4 per cent of its foot hidden. The rover behind the Signal House, the small pale cards and Old Echo over Canyon Mast's bowl are not what a child looks for on this screen, and none hides a sign, a line or a spot. The fork needs nothing that nods. At both sizes all nine signs fit, no lines cross, and unopened parts stand as plain white words, which is right.
7. **Colony Blackout's storm and Greenhouse: accept both as they are.** In picture 147 the storm is a cloud about 150 px wide in a night scene where nothing else is that colour; it reads. The Greenhouse reads as the Greenhouse with its end behind the frame.
8. **The short board for Mop in Network Builder: accept as it is.** It reads as part of the workbench and gives Mop a place to stand.
9. **Pale time labels at sunrise: change.** The three time labels and their crosses are drawn with a dark edge in `#1a2238`, 3 px wide at the size shown, under the white fill, at all times and not only at sunrise. This is the shared rule for words on the picture. Nothing else about the sunrise changes.

## R4. Other faults that still stand in the way of yes

In order of importance. Each is a small, exact change.

- **R4.1 Marks cover the sender's name on a hung card (False Orders, picture `lamp-tray-in-a-result.jpg`).** The grey dash covers the last letter of "Weather" and the green tick covers the last letter of "Mission". Each round mark moves so that its centre stands 4 px to the right of the card's right edge and 2 px above its top edge. Check on all three results of a batch that no letter of a name lies under a mark.
- **R4.2 The dashed rings cover the three times (The Rule at Dawn, pictures 162 and 163).** While Noor says that the marks show where, each ring runs through its own time, so "02:00" reads as "02:0". Each ring becomes an ellipse 112 px wide and 86 px tall whose middle stands 16 px above the cross, so that the time and the cross both lie inside it with at least 6 px to the line. Check all three.
- **R4.3 The plate is cut by the edge of the picture when it is hung (The Rule at Dawn, picture 181).** For the 1.6 seconds between the hanging and the sunrise the child's own rule is half out of the picture, at the moment it is meant to be admired. The pan (`Z.PAN`) ends at the same view that the sunrise uses in picture 182, where the whole plate stands between x 170 and x 425. No second camera move follows at sunrise.
- **R4.4 A time shows through under the result sheet (The Rule at Dawn, picture 176).** "20:58" and its cross stand half under the sheet and behind the button. While the result sheet is up, the three times and crosses are hidden; they return when the sheet goes.
- **R4.5 Two cards overlap for a moment in the lamp tray (False Orders, reported by both whole plays).** I did not see it in a picture. The card that leaves the tray is removed in the same frame in which the next one is put down, as P13 did for the tape tags.

Not asked for in this round, and left as they are: the dark slab that fills the lower third of the ridge map; the result picture for the Mission Control order (a pale oval with a "2"), which is hard to read as a landing pad; the density of the evidence strip in Rover Rescue.

## R5. Checks for the builder after this round

One picture each at 1280 by 720 is enough: False Orders with three hung cards on one rail and one card held (points 1 and 2); a batch result (R4.1); The Rule at Dawn at `told-1` (R4.2), at the hanging (R4.3), at a failed result (R4.4) and at sunrise (point 9). Then one whole play at 1280 by 720.

## R6. Words needed in this round

I wrote no sentence for children. The writer writes these.

- **W2.30.** Rover Rescue, Pebble's result, the first of two sentences in Florence's band, before W2.25. It stands when the child sent a message and neither order was cancelled in time. It must say that the message was sent but reached Pebble too late, after Pebble had already taken the old canyon track. About 15 words.
- **W2.31.** Rover Rescue, Tumble's result, the first of two sentences in Florence's band, before W2.26. It stands when Tumble is left standing at the fork (not in the dune cut). It must say plainly what happened at the fork that left Tumble there; the builder gives the writer the exact case from `levels/2-rover-rescue/level.js`, line 98. About 15 words.

Still open from section 6 above, if the writer has not answered them: PW1 (the label "Start a new game" on the ridge map is still a stand-in that no writer gave) and PW2.

## R7. What I did and did not check

I changed no game code and committed nothing. I rendered nothing in this round; every judgment is from the builder's pictures named in R1. The figures in R3 and R4 were read from those pictures at 1280 by 720 and were not tried in the game, so each has its own check.
