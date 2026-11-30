# Traffic Detective: notes

## What the part is

Traffic Detective is the second part of City Streets and fills minutes 7 to 16. It happens before the child has changed anything, so the shared district is car town throughout. Florence's board shows 14 cars at the crossroads, because cars are what she was asked to count. The child follows five people through the same quarter of an hour: the driver, the walk to school, the nurse, the bus rider and the van driver. Each journey opens on the person's face and waits for the child, and then needs two or three clicks on a yellow place. After each journey the child sees three real snapshots of it and puts one pin on the place where it went wrong. At the end the child changes one word (cars, vehicles or people). The board fills group by group, the three totals stay side by side (14, 16 and 45), and a small sign beside each pin shows what Florence counts at the place the child pinned. Florence counts exactly what she is asked and is never wrong.

The part reads nothing from the record `citystreets.v1` and writes nothing. The play-through prints the record at the end to show this.

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/traffic-detective/index.html`. Adding `?go=driver` (or `walker`, `nurse`, `bus`, `van`, `count`) starts at that step, and `?speed=3` plays faster; both are for checking only. To record it, run `node play.mjs` in this folder. It uses port 8812 and saves its pictures in `pictures/play/`. `SPEED=3 GO=bus node play.mjs` records one journey quickly.

The files are `index.html`, `part.js` (the play), `things.js` (vehicles, people, pins and the plan on the board) and `play.mjs`. `PLAN.md` and `CRITIQUE.md` say what was intended and what the first build got wrong.

## What changed in the one round of improvements

- The pin is now one choice, and it has a consequence. Each journey has its own pin shape, the child chooses only the photograph, and at the end Florence shows her count at every pinned place. A pin on a place where nobody was waiting shows nought, without being marked wrong.
- Every journey opens on the person's face with a button, the driver's second step is seen from the front, the nurse is closer and passes signposts, and the van journey starts with its driver.
- The bus is taller and its back row stands on a high step, so all twenty heads and shirts can be seen.
- The photographs, their captions and the signs over the five people are larger.
- The board's title stands clear of the yellow heading.

## Decisions for the owner

- There is a fifth pin, "No place to stop", for the van. The agreed screens had four pins, and none of them fits a loading place that is full. I think the fifth is right.
- The pin's shape now belongs to the journey and is no longer chosen. The agreed screen let the child choose the shape.
- The district's small noticeboard is hidden and a larger one stands in its place, facing east, because the plan must be readable.
- The crossing by the clock tower has an island and a button post that this part adds.
- The bus rider is called "the bus rider", where the wireframe said "the bus".

## What is still weak

- Passing cars still hide the two walkers for a moment while they wait.
- The van's two trips up and down Park Road are the same trip twice.
- The nurse's journey is honest but plain: three clicks and a walk.
- The figures on the last board are small, although they are in rows of ten.
- The people do not move their arms and legs when they walk; they bob.

## What I did not check

- Sound has not been heard by anyone. The kit's notes and chime are called at each click, each tick of the cable, each minute and each count.
- The whole part has not been played by a child, and the nine minutes are an estimate from the animation times.
- After the improvements I checked each step by jumping to it at three times the speed. The final full play-through is the helper's.
- Sizes other than 1280 by 720 have not been looked at.

## The owner's four questions

**Is it long enough?** Yes. Five journeys of about a minute each, five pins and the last step come to about nine minutes, which is what the brief gives.

**Does it need more activities or scenes?** It does not need more scenes. The nurse's and the van driver's journeys would be better with one more thing for the child to do, such as choosing which way the nurse turns at a corner.

**Am I proud of it?** I am proud of the bus, the last board and the way the pin now leads to Florence's count. I am not yet proud of the nurse's journey or of the walking.

**Am I impressed by the experience?** In part. The moment when the word changes to "people" and the board fills is the best thing in it, and a child should feel it. The five journeys are clear, but two of them are still more watched than played.

## The repair pass (after the final play-through)

One short pass repaired four breakages and changed nothing else. The counts at the pins moved from small signs on the plan to a strip under the board, so nothing on the last board covers anything else; the pins themselves still stand on the plan where the child put them. The bus journey now opens on the white-haired rider herself, with the glass beside her taken away for that moment. The bus stop sign, the two signposts and the "Loading place" sign are whole in every view. `play.mjs` holds the filling of the board part-way while it takes the "filling" pictures. One test picture of each repair is in `pictures/check/`.
