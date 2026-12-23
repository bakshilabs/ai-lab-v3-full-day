# Level 6, My Dream Neighbourhood: the designer's answers

These answers come from a designer who did not build the level. They were judged from the builder's pictures in `pictures/play-careful-1280-c-1159`, `play-again-1366-d-1356`, `play-careless-1366-d-1356` and `mouse-1366-d-1356`. Three test pictures of another camera were rendered and are described under fault 1. Nothing was played with a mouse. The two names that still show as numbers in brackets (W194 and W195) are not counted as faults.

## The proud test

**Is it long enough?** Yes. It lasts as long as the child likes, and the six tools give more than nine minutes of things to try.

**Does it need more activities or scenes?** No. It needs a better second view, which is fault 1.

**Am I proud of it?** Not as it stands; yes with fault 1 repaired. The view from the hut at dusk with the child's own lights is lovely. The view from the street, which should be the reward for decorating, shows three homes, and half of the picture is an empty road running to an empty field. With 150 things placed it shows a flower bed, one line of bunting and one stall (`play-again-1366-d-1356/11-full-from-the-street.jpg`).

**Am I impressed by the experience?** Yes for dusk from the hut, and for people coming to use what was put down. Not yet for the street. Movement, sound and glow could not be judged from pictures.

## Faults, each with its exact change

1. **The view from the street shows too little, and the biggest thing in it is the road.** Change: the street view uses the camera `across` that already exists in `yard/cam.js` (`eye: [-15, 4.6, 21], at: [-1, 1.6, 8], fov: 38`) in place of `path`. In `level.js` this is `VIEWS.street = pic(CAMERAS.across)`, with its window set to the whole picture, `win: [0, 1280, 570]`. Nothing in `yard/` is changed; only the comment "level 3 only" beside that camera is no longer true, and it is left alone. The test: three pictures at 1280 by 720, made by serving a changed `cam.js` to the browser only, with no page errors. With 150 things the picture shows the doctor's, three homes with their gardens, two postboxes, a bird box, bike stands, six or more lines of bunting and lights, the stall on the near pavement, trees, a hedge and nine people using things; at dusk the lights are the brightest things in it; with 26 things the row of choices covers nobody's face. The pictures are in `pictures/designer-camera-test/`. Not tested: the picture at 1366 by 768, where the yellow dots fall, and how many free places the new camera sees. After the change the builder counts the free places again for the three ready plans and writes the counts in `NOTES.md`; fifty or more in each is enough.

2. **The neighbours can hide what the child put down** (the first of the four points). With the new camera the four who stand together are on the corner of the lawn at the left, and Halima stands in front of a hedge on the near pavement. Change, for the street view only: when the view opens, and after every thing that is put down, moved or taken away, test each neighbour's box on the screen against the box of every thing the child placed and of each visitor at it. A neighbour who covers more than a third of such a box walks 1.5 metres along the pavement away from it, and again, up to four times, until they cover less than a third; the walk takes one second for each step. The twins move with Marta. If four steps are not enough, the neighbour stays at the fourth. In the other direction the present rule stays: no place is offered where the thing would hide a neighbour.

3. **The yellow square on the note is blank.** A yellow button must show what it does. Change: on the closed note the square carries a dark blue arrowhead pointing down, 14 pixels wide; on the open note it carries the same arrowhead pointing up. No word is needed.

4. **A click with a colour on a block of the Top Yard does nothing** (the fourth of the four points). Leave the blocks unpaintable: they are far away and small in both views, and the shared drawing of a block should not be changed for this. Change only this: such a click makes the pot at the pointer shake once (8 pixels to each side, 0.3 seconds) with the soft wooden sound, so that the click is answered. No yellow dot is shown on a block, as now.

5. **A click near a yellow dot must be enough.** The dots are about 14 pixels wide. Rule to check, and to build if it is not so already: a click within 40 pixels of a dot puts the thing on the nearest dot, and the thing in the hand leans towards that dot from the same distance.

6. **The row of choices covers the neighbours' legs in the view from the hut** (the second of the four points). Leave it. Their faces are clear, the row is open only while the child is choosing, and no thing can be placed where the row stands.

7. **The Old Bus cannot be painted in plans where the homes hide it** (the third of the four points). Leave it. A child misses nothing that can be seen, and painting something invisible would feel broken. Florence's invitation does not promise the bus.

8. **"Start my dream neighbourhood again" is the widest button in the band.** Leave it. It is still, it asks once before doing anything, and its two answers are the same size.

9. **The hut and the rail take a quarter of the view from the hut.** Leave it. It is the game's shared deck camera, and the new street view now gives the close look.

## W209, the remark about a street with a tree, a seat and a lamp

Two lamp places in the third ready plan are too few; a child who takes up the note's idea would almost never hear Florence answer. Change the test, and nothing else:

- The three things count when they stand within 20 metres along the same street and within 6 metres of its middle line to either side, so that the lawns on both sides count.
- A tree, a bench and a lamp post that were already in the child's plan from levels 1 to 5 count as well, as long as at least one of the three was put down by the child in this level. The sentence says what the street has, so it is true either way.
- A seat is a bench or a picnic table. A lamp is a lamp post; a string of lights is not a lamp.
- The remark is still made once only.

The builder then counts again, for the three ready plans, the lamp places from which the remark can be reached, and writes the counts in `NOTES.md`. Eight or more in each plan is the aim. If the third plan still has fewer, leave it and say so.

## Answers to `QUESTIONS.md`

1. Between 53 and 89 free places, with the lawns counted as a street's edge: accepted. Count again after fault 1.
2. The row of choices over the neighbours' legs: accepted, see fault 6.
3. A walk for every neighbour, Amir's from his shop in teal diamonds: accepted.
4. The blocks of the Top Yard cannot be painted: accepted, with the answer of fault 4.
5. A door colour on the bus or the hut paints all of it: accepted.
6. The jam seller is a visitor with an apron: accepted.
7. People at the newest things, 26 visitors at most: accepted.
8. A line of lights up to 20 metres: accepted.
9. Each remark only where it is true, and none for a lamp's light or a move: accepted. Silence is always true.
10. The Old Bus offered for painting only where a camera sees it: accepted, see fault 7.
11. W209: changed, see the section above.

## New words

None. Faults 3 and 4 are answered with a picture and a movement.

## For every level (added to the list; rules 24 to 27 are in the answers for level 5)

28. Before a camera is fixed for a view that the child will look at for minutes, look at how much of the picture is road or empty ground. If it is more than a third, try the other cameras in `yard/cam.js` first.
29. A yellow tab or button always carries a picture or a word.
30. A click on something that cannot take the tool in the hand is still answered, with a small movement and a sound, and never with silence.

## Round 2 judged

Judged from the sheet of `pictures/play-careful-1366-r2-1658`. Nothing was rendered or played, and single pictures were not opened at full size.

**The proud test.** Long enough: yes. More activities or scenes: no. Proud: yes. Impressed: yes. The view from the street now shows the doctor's, the homes, the child's postbox, bird box and bike stands and the people at them, by day and at dusk.

**The builder's own additions.**
- A neighbour stays where they are when no free place is within four steps, so Halima can stand partly in front of a market stall: stands. It is rare, and a walk out of the picture would be worse.
- Seven lamp places for W209 in the third ready plan, one short of eight: stands.
- The row of neighbours moved from the road to the near pavement in the view from the hut, and the neighbours' places in the street worked out from that view: both stand.

**Remaining changes.** None.
