# Build the Bus Network: notes

## What the part is

This is the second mini-game of City Streets (minutes 16 to 27). It happens indoors, in the planning room of the bus depot, on a wooden model of the district. The model is laid out from `../district/layout.js`. Twelve peg people must be somewhere before the bell rings at 09:00. The child asks Florence for a route, runs the morning, moves the stop pins, runs it again, and chooses which morning to keep. The last picture shows the real bus on Cross Street in the shared district.

The result is worked out in `model.js` from the pins that are really on the model. The bus drives one square a minute and waits four minutes at every stop. A stop on a side road is a trip there and back. I tried all 256 sets of pins, and no route gets more than ten of the twelve people there on time. Florence's fast route leaves the two far homes at home. A route to the far homes makes six people thirteen minutes late, unless the child gives up the hospital stop, and then the nurse and the porter stay at home.

The part writes `route` (`stops` and `servesFarHomes`) to `citystreets.v1` when the child makes a route their bus line.

## How to run it

Open `index.html` through a web server. `node play.mjs` plays the sample path on port 8813, saves 25 pictures in `pictures/play/` and prints the record. For a single picture, `?street` opens the last picture, and `?try=run` and `?try=compare` jump to the child's second morning.

The files are `part.js` (the steps and the words), `room.js` (the room and the model), `model.js` (the rules) and `street.js` (the last picture). `scenes.js` and `pictures.mjs` are the old posed storyboard.

## What changed in the round of improvements

Each stop keeps a sign with the time the bus reached it. People who get off after the bell show how many minutes late they are, and people left at home speak without being clicked, after every morning. The comparison is two large cards, the morning the child is keeping and the new one. The pegs, names and stop places are larger, the family is smaller, the band keeps one height, and the street picture was recomposed.

## The repair pass (breakages only)

The time signs now sit where each pin's flag is, and a late sign says how late in one line and grows to the right of its pin, so the signs no longer cover the wall clock, one another or the people. The separate "minutes late" bubble was removed. The two comparison cards are wider, with figures 21 pixels wide. I measured the band in all 25 of the helper's pictures: it starts at the same row (488 of 720) in every one, so its height was already constant. The rail view shows the table's front edge low in the picture, which can look like a taller band. I checked the repairs with three test pictures and did not run the full play-through.

## What is still weak

- A lamp post still stands at the right edge of the street picture, because the district places a lamp every six units.
- The far side of the model is crowded, and the time signs can overlap there.
- The park stop helps none of today's twelve people, so it is only ever a cost.
- The camera does not move closer for the first step, although the plan said it would.
- Only two mornings are compared at once. Earlier mornings are not shown again.

## What I did not check

- I did not run the whole play-through after the improvements. I looked at four test pictures: the street, the comparison, and the late morning.
- Nobody has heard the sound.
- I did not try a narrow window, or the page inside the joined game.
- I did not check the far tags when Florence's route past every home is used.

## The owner's four questions

**Is it long enough?** Yes. Three mornings with reading take about nine to eleven minutes.

**Does it need more activities or scenes?** Not more scenes. It would gain from a second bus or a second line later, but that would be a new decision for the owner.

**Am I proud of it?** I am proud of the rules and of the table. The trade-off is real and a child can now see the minutes. I am less proud of the street picture, which is better but still plain.

**Am I impressed by the experience?** Partly. Planting a pin, running the morning and seeing six people stand in "Late" is a good moment. I have only seen it at one picture a second, so I cannot say how the movement feels.
