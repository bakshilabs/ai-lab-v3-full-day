# City Streets, the opening and the closing: notes

## What this part is

This folder holds two playable pieces of City Streets. Every word on them is a placeholder, and the page says so.

`index.html` is the opening, "The district opens", for minutes 0 to 7. The family rides the first bus into the district, which is car town. The child looks at six places from a direction board. Florence then offers to run the traffic lights at the crossroads, and nothing changes while her Goal frame is empty. The child gives her a goal and she runs the lights from 8:00 to 8:05. The child tries two or three goals and sees that each one helps one group and leaves the others waiting. The child then chooses the goal Florence starts with, and it is written to the record as `goal`.

`closing.html` is the closing, "The district's own goals", for minutes 54 to 60. It reads the whole record and builds the district as improved as the record says, with Cross Street laid out in the six spaces the child chose. The family rides home, the child puts up to three of six pictures on the Goal board, the goals go up on the bridge, and the district opens. The goals are written to the record as `districtGoals`. One line gives the leader the debrief question. There is no quiz and no score.

If the record or any field is missing, a ready-made value is used and the piece still plays by itself.

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/opening-and-recap/index.html` or `closing.html`. To record a play-through, run `node play.mjs` in this folder. It uses port 8811 and saves numbered pictures in `pictures/play/`. `node play.mjs 1 closing` plays only the closing.

When a piece is held inside another page, it sends `{ cityStreets: 'end', part }` when it ends and `{ cityStreets: 'next', part }` when the child presses the button to go on.

## The one round of improvements

The critique is in `CRITIQUE.md`. In answer to it, the tests are now seen from one fixed place above the corner of the crossroads and last 25 seconds each. The result stays on the street, and the three results stand side by side as large cards. Eleven people come to the crossing in every test, so the counts add up. The shops, the work district and the far homes each show a problem. The closing's board is wide, its tiles are larger, and each goal keeps its own place. The cut between views can no longer leave a blank picture, the development readout is gone, and the street is called School Street.

## The short repair pass

After the final play-through, two breakages were repaired and nothing else was changed. The "Green light" sign now stands to the right of the clock tower, so the sign that counts the people who crossed no longer covers its words. The camera on the bus seat was raised a little, so the head of a grown-up no longer stands in front of the card in the Goal frame. The two test pictures are `pictures/check/repair-1.jpg` and `pictures/check/repair-2.jpg`. The full play-through was not run again after this pass.

## What is still weak

- The family is seen from behind for much of the opening, and during the tests they are small on the bus.
- The view of the tests is higher than the other cameras. It was chosen so that the cars, the bus and the people on foot can all be seen at once.
- The six places are still six clicks through a list, with no decision in them.
- The work district is the plainest of the six views.
- If the child's street has no bus lane and no lane for cars, the family's bus in the closing still drives along one of the spaces.
- The closing shows the bus route only in Florence's words, because this part does not know the names of the stops that the network part writes.
- The sounds are only the kit's three. There is no engine or crowd sound.

## What I did not check

- I did not play either piece with a real mouse in a real browser. Everything was checked through the recording script and single pictures.
- I did not check any window size other than 1280 by 720.
- I did not check the pieces inside the joined game, or with records written by the other five parts.
- Dragging a card is not built. The child clicks.

## The owner's four questions

**Is it long enough?** The opening takes about six to seven minutes with all three tests, which matches the brief. The closing takes about three minutes on the screen, and the rest of its six minutes is the leader's question to the group.

**Does it need more activities or scenes?** The opening does not. The closing would be better if the ride home showed the child's own bus stops and the shuttle at work, which needs the other parts' records.

**Am I proud of it?** I am proud of the Goal frame, the three tests and the closing's street and bridge. I am not yet proud of the six place views as a group, or of how little the family's faces are seen in the opening.

**Am I impressed by the experience?** The moment when the same lights make three different streets is clear and worth having. The rest of the opening is pleasant but ordinary. The closing is a real reward when the record is full, and honest when it is not.
