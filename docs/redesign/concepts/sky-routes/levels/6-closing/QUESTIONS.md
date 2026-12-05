# Questions from building the closing (Your Rule Book)

Each point is a gap in the brief or in what the brief relies on. For each one, this file says what was done so that the level could be built. None of them changes a word a child reads.

1. **The sample record has no line of a first flight.** The ready-made record in DIRECTION.md section 7 has an empty `licence.path`, so with it the line of the first flight and its ring would never be seen. The record used by `?record=sample` is therefore the ready-made record with one change: its `licence.path` is 48 points along the sample flight of the Pilot Licence brief, from the launch point at the Depot, up over Tower Square and the north of the town, to the Hill Top green pad. Everything else in it is the ready-made record.

2. **The poor record is only partly given.** The brief gives pads 2, 5 and 8, nothing painted, gap 1, one height, no path, and no rule on all four surprise cards. It does not give the colour, the licence or the two days. These were chosen so that every one of them differs from the sample: the colour is purple; the licence has 4 close calls and an empty path (so there is no line and no ring for it, which also checks that case); and both days are the counts that the Thirty in the Sky table gives for these rules (15 close calls, 30 journeys finished, 4 late flights and 5 noisy moments). The copies in `fleet` match the earlier fields.

3. **`fleet.rules` has no list of painted squares.** Thirty in the Sky keeps only `zones`, `extra`, `gap` and `heights` in its copy. When the copy is there, the closing paints the whole squares of each area that is on, and takes the number `extra` of squares outside the areas from the child's own painting in `rules.painted`, in the order they were painted. The count in the sign "You closed {n} squares of the sky to drones." is the number of squares drawn in this way.

4. **"The meadow" inside a sentence.** The name of site 4 in the layout is "The meadow". Inside a sentence it is written "the meadow" ("You put a landing pad here, at the meadow." and "Drones land at the meadow, ..."). No other site name changes.

5. **Which pad, which square and which place on the line carry a ring, and how a ring is drawn.** The brief says that "a pad", "a no-fly zone" and "the line of the first flight" each carry a ring, but not which one or where. The ring goes on the child's pad that is farthest from the hospital, Depot and Sky Tower rings and from the middle of the line; then on the painted square farthest from all of those; then on the place along the line (between a fifth and four fifths of its length) farthest from all of those. Without this, rings sat on top of each other in the first test picture. A ring is drawn on the page over the thing it marks (a yellow ring 50 pixels across with a dark edge and a soft glow, that beats gently), so that it stays round and easy to click as the camera turns. The ring of a square sits at the top of its red glass. Only one sign is open at a time; a sign opens above its ring, and below it when there is no room above. The sign "Your first flight" is drawn above every ring, so that its words are never covered.

6. **The heights of taxis 27 and 28.** The heights rule speaks of flights that leave or go to the launch point. Taxis 27 and 28 fly between two taxi stops, so they fly out at 18 and back at 26 when there are two heights (and at 22 with one height, like everything else).

7. **The block clouds are left out of this level.** The town's eight clouds drift at heights 70 to 90, in lanes 90 to 160 units north and south of the middle. The brief's camera circles at radius 150 and height 95, so it passes through those lanes, and in the first test picture a cloud stood like a grey wall across the top of the picture. The level hides the clouds (it does not change the town's files).

8. **The last screen: the craft and one tree.** DIRECTION.md section 5 says craft are drawn at size 1 in a view from among the people, so in `jobs` the thirty craft are drawn at size 1 and their trails are thinner. The four drones that land on the pad where the family stands (when the child has a pad on the Hill Top green) are taken out of this picture, so that drones do not land on the family. The tree in the north-east corner of the Hill Top green stands between the brief's camera and the family and hid them completely in the first test picture, so it is hidden in this screen.

9. **Who stands where in the family.** The brief gives three places for the family but not who stands at each. The child stands at (−56.4, 9, −34.6), the place nearest the camera, because a grown-up there hid the child completely; the first grown-up stands at (−58, 9, −34) and the second at (−59.4, 9, −34.8). The grandmother stands at (−61.2, 9, −35.6), just beyond them. They all face south-west. The drone stands on the grass at (−59.5, 9, −29.5), in front of them and a little to the left as the camera sees it, so that nobody hides it.

10. **The far barns and the windmill.** The brief asks for "a few small lit barns and a windmill" far off to the south-west but does not draw them. This folder draws three dark red barns with lit doors and windows, a small farmhouse and a windmill with turning sails, about 140 to 190 units south-west of the middle, on the dark land beyond the town.

11. **The pictures of the four counts.** The brief asks for a small picture beside each count. They are: an orange circle with an exclamation mark for close calls, a parcel for journeys finished, a small digital clock without figures for late flights, and an ear for noisy moments. The drone in the head of the rule book stands on a small white badge so that its colour can be seen against the band of the same colour.

12. **When the message "end" is sent.** The brief says the level sends `{ skyRoutes: 'end' }` when its last screen shows. The last screen is the hill, but it is only finished when the drone has gone, so the message is sent (and `done` written) when the drone has gone, or at once if the child presses the last button before that.

13. **The size of the rule book.** The page is 720 pixels wide at 1280. It sits just under the pills at the top. When it is taller than the picture, its lines grow smaller, never below 14 pixels, and then its spacing tightens; if it still does not fit under the pills, it is centred in the picture and covers the pills for as long as it is open. While the book is open, Florence's speech box in the band is widened up to the "Next" button, so that her words take one line and the class question two, and the picture stays as tall as it can be. With this the book fits under the pills at all three sizes (at 1280 by 680 it first covered them), so the centring is never used at those sizes.

16. **The line of the first flight is hidden on the last screen.** The line is drawn for the high view, 0.45 units thick. From the Hill Top green it passed right in front of the brief's camera as a thick yellow bar across a third of the picture. The brief does not mention the line on the last screen, so it is hidden there.

17. **"1 drones' length".** The brief's sentence for the gap is "Drones keep a gap of {1, 5 or 20} drones' length." With a gap of 1 it reads "Drones keep a gap of 1 drones' length." The level uses the brief's words exactly; the director may want "1 drone's length" for that value.

18. **A check inside a frame.** `play.mjs --frame` opens the last screen inside a frame with `?next=`, clicks the drone, and prints the buttons and the messages that reach the page around it.

14. **No try-again path.** DIRECTION.md asks every `play.mjs` for `--again`. The closing has nothing to try again (the cards cannot be moved once placed, as the brief has no way to move them), so `play.mjs` has `--compare` in its place, which takes the same screens with the two check records.

15. **The faint red glass is not faint at night.** The shared `noFly(..., { faint: true })` draws the glass at 0.12, but at night, with the glow of the lighting effects, the five painted squares of the sample read as bright red blocks, brighter than anything else in the town. At first this level used the shared glass as it is, because the builder rules forbid changing `district/`. In the proud test (5 December 2026) I dimmed the glass's colour to 0.4 inside this level only, because the brief asks for faint glass and the unlit glass was the brightest thing in the night town. The rim on the ground is unchanged. The director may still want a night version of the faint glass in the shared district.

## Added with Part B of the look and feel upgrade (5 December 2026)

19. **Where an open sign goes.** An open sign could cover nearby rings or the plate "Your first flight". The sign now tries four places round its ring (above, below, right and left), keeps inside the picture, and takes the place that covers the fewest other rings and the plate; it only moves to another place when that place is clearly better, so it does not jump as the town turns. This is the smallest change I could find, because the brief says what each sign says but not where it stands.

20. **A warm light on the family.** On the last screen the family is seen from behind at night, as the brief asks, and they read as dark shapes with a wave that was hard to see. A soft warm lamp light now falls on their backs and raised arms from the camera's side. Nothing else in the picture changes.

21. **The circling camera is left as the brief gives it.** The brief settles the night camera exactly (a radius of 150, a height of 95, a field of view of 40), so I did not change it, although the town is small in the frame. If the director agrees, a radius of about 120 and a height of about 76, at the same angle, would make the town fill the frame much better while still keeping all of it in view.

22. **Stars and the moon.** Part B asks for the night town under stars with the moon on the lake. The stars and moon are a fixed sky round the camera, the same in every picture. From the high circling camera very little sky is in view, so the stars show chiefly on the last screen, from the hill; the moon's light on the lake shows as soft shimmering strips on the water.

23. **The wave of light in this level.** Part B's "good result" wave of light from the Sky Tower is used once, when the fifth card is placed and Florence's closing sentence about who decides appears, because that is the closest this level comes to a result.

24. **The far fleet lands without sound or pad lights.** Landings in the night town show a ring of dust on the pad, but there is no landing sound, because thirty craft land often and the sounds would pile up, and the pads' own landing lights are the district's and are left as they are.

25. **The seed drone flies a little higher.** Its end point was raised from a height of 30 to 36, so that its light ends among the stars above Robot Farm rather than just above the far land, where it becomes one more star.

26. **Robot Farm answers.** A row of seven lamps along the farm track and the roof of a long glasshouse at Robot Farm are dark at first and come on one after another just after the seed drone becomes a star, with one soft high note. They are new blocks in this level's own far farm.

27. **Part A is not in yet.** At the time of these pictures the shared district had no `traffic` option and no `ambience` sound. The level calls the ambience only if it exists, so it will be heard once the district has it.
