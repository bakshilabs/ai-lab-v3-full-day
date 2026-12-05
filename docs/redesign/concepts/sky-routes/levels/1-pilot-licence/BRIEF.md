# Step 1: Pilot Licence

Read `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` first. Build in this folder. Your port is 8822. You make no design decisions.

## The goal

The child flies one drone by hand across the town and back, and finds that one pilot can fly one drone, but nobody could watch thirty.

It takes about 6 minutes. It reads `colour` and writes `licence`. The town is built with `hour: 10` and people on. If the record already holds `pads` (the child may play Landing Pads first), those pads stand in the town; otherwise there are none. This level plays the same either way.

## How the drone is flown

This is the only level in which the child steers. The control is the mouse pointer over the picture, and nothing else.

- The drone always flies forwards at 7 units a second. While the left mouse button is held down it flies at 2.5 units a second.
- The pointer's place across the picture turns the drone. Take the pointer's distance from the middle of the picture as a number from −1 (left edge) to 1 (right edge). Within 0.1 of the middle the drone flies straight. Beyond that it turns at up to 70 degrees a second, in proportion.
- The pointer's place up and down the picture sets the climb. Within 0.12 of the middle the drone keeps its height. Above that it climbs at up to 5 units a second, and below it comes down at up to 5 units a second, in proportion.
- When the pointer is outside the picture the drone flies straight and level.
- The drone cannot go lower than 3 units above the ground, or lower than 2 units above the roof of a building under it; it rises by itself to stay above them. It cannot go higher than 34 units.
- The Sky Tower and the three Glass Towers cannot be flown through. When the drone is within 3 units of one of their walls and lower than 2 units above its top, it is pushed gently sideways round it and does not stop. This is a close call (see below). It is never a crash.
- If the drone goes more than 12 units outside the plot, it turns gently back by itself towards the Sky Tower until it is inside again, and Florence says "Let us stay over the town."
- The drone wears the fleet's colour. Its hum follows it.

**The camera** is behind the drone: 7 units behind and 3 units above it, looking at a point 10 units ahead of it, field of view 60. It follows the drone's turns with a soft delay of about a third of a second, and it never rolls.

**Help on the picture.** For the first 6 seconds of each flight four pale arrows show near the edges of the picture with the words "Turn left", "Turn right", "Climb" and "Come lower". The place to land carries a tall beam of yellow light from the ground to a height of 40 and a yellow ring round the pad. When the beam is out of the picture, a yellow arrow at the edge of the picture points towards it. A small sign at the top right shows the drone's height as a picture: a little drone beside a bar with a tree, a house and the tower on it.

## What Florence warns about and counts

Florence counts three things in each flight. They are a report of what happened, not a score.

1. **Close calls.** A close call is counted when the child's drone comes within 5 units of another thing that flies, or is pushed round a tower. Each other thing or tower counts once in a flight. The drone wobbles (`wobble()`), `whoosh()` plays, and a small ring is left in the air at that place for the report.
2. **Low over people.** This is counted when the drone is lower than 8 units above the ground for one second without a break over Tower Square, over the school and playground, or over the steps of Lookout Hill other than the Hill Top green. Each place counts once in a flight. The people there look up and cover their ears.
3. **The landing**, gentle or bumpy (see below).

Whenever another thing that flies is within 14 units and coming nearer, Florence warns: `alert()` plays, a sign with an arrow shows at the edge of the picture on the side it is coming from, and the band says one of "Watch out! A drone is coming from your left.", "Watch out! A drone is coming from your right.", "Watch out! A drone is ahead of you." or "Watch out! A drone is behind you." There is at most one warning every 3 seconds.

## The landing

When the drone is within 6 units of the pad, measured across the ground, it stops flying forwards and moves over the middle of the pad in 1 second. If it is lower than 6 units above the pad it rises to 6. The camera swings in 1 second to the side: eye 16 units south of the pad and 4 above it, looking at a point 4 above the pad, field of view 45.

The band shows one big yellow button, "Come down", which the child presses and holds. While it is held the drone's speed downwards grows by 2.5 units a second each second, up to 6. When it is let go the speed falls by 6 units a second each second, to nothing. A sign beside the drone shows the speed as a bar that is short and green with a tick shape at its end when the speed is 2 or less, and long and orange above that.

The drone touches the pad at whatever speed it has. At 2 units a second or less the landing is gentle: `thud(true)` plays. Above 2 it is bumpy: the drone hops twice (`bounce()`), the parcel hops, and `thud(false)` plays. Nothing breaks.

## The steps

### `brief` (the child can press at once)

**Camera.** Eye (39, 7.2, 1.5), looking at (39, 6, −9), field of view 50. The child's drone stands on the launch point. A crew member at (41, 5, −8) clips a small parcel under it and gives a thumbs up.

**Florence.** Step title: "Pilot Licence". Words: "Drones in the sky today: 1. You are flying it." and "The grandmother at the Hill Homes is waiting for her new glasses. Please fly them to the Hill Top green." The way to steer is not explained in the band; it is shown by the four arrows on the picture once the drone is in the air.

**Button.** "Take off" (yellow). It is on the screen from the first moment, and pressing it makes the drone take off.

### `fly1` (about 40 seconds)

The drone rises by itself to height 12 in 2 seconds, facing west, and then the child flies it. The place to land is site 1, the Hill Top green, where the grandmother waits at (−54, 9, −31).

Two things happen whatever way the child flies.

- **The other pilot.** The first time the drone's x is less than 28, a second drone with a grey stripe (`#8a94a6`) appears 34 units ahead of the child's drone and 20 units to its right, at the child's height. It flies at 6 units a second in a straight line through the point that was 16 units ahead of the child at that moment, and on for 60 units, then goes.
- **The emergency drone.** The first time the drone's x is less than −24, the emergency drone rises from the hospital's roof pad in 1.5 seconds to the child's height (but no lower than 16 and no higher than 24) and flies at 10 units a second in a straight line through the point that was 20 units ahead of the child at that moment, and on to the Depot. Florence says: "An emergency drone is taking off from the hospital. Keep out of its way." and `urgent()` plays.

Step title: "Fly to the Hill Top green". Florence, when the child takes over: "You have the drone. The yellow light shows where to land." When the drone is within 30 units of the pad: "Nearly there. Fly over the yellow ring."

During the landing the step title is "Land gently" and Florence says: "Hold the button to come down. Let go to slow down. Touch the pad slowly."

After touching down, the grandmother takes the parcel, a small pair of glasses appears on her face, and she waves. 2 seconds.

### `report1` (about 25 seconds)

**Camera.** A 2 second glide to eye (−10, 110, 80), looking at (−10, 0, −20), field of view 40. The way the child flew is drawn as a line in the fleet's colour, 0.5 wide, at the heights flown, with a thin line down to the ground every 10 units. A white ring stands at each close call and a small ear sign at each place flown low over.

**The report** is a paper card in the band with the title "Your flight report" and three rows, each with its picture first:

| Row | Picture | Sentence |
|---|---|---|
| Close calls | one small ring for each | None: "You kept well away from everything else in the sky." One: "You came close to something else in the sky once." More: "You came close to something else in the sky {n} times." |
| Low over people | one small ear for each place | None: "You stayed high above the people below." One or more: "You flew low over people at {the places}, and it was loud for them." The places are "Tower Square", "the school" and "the Hill Homes", joined with commas and "and". |
| The landing | a small drone on a pad, level or tilted | Gentle: "You landed gently." Bumpy: "You landed with a bump. The glasses are fine." |

There are no ticks, dashes or crosses on this card.

**Florence.** Step title: "Your first flight". Words: "That is what happened on your flight. Flying one drone takes all of your attention." and "Now please fly back to the Depot. This time five other pilots are flying too."

**Button.** "Fly back to the Depot" (yellow).

### `fly2` (about 45 seconds)

The drone takes off from site 1 as before, facing east. The place to land is the launch point on the Depot roof. Five other drones with grey stripes fly at the same time. Each flies to and fro along its line at its own height until the child has landed:

| Drone | From | To | Height | Speed | Starts |
|---|---|---|---|---|---|
| 1 | (39, −9) | (−57, −9) | 20 | 6 | at take-off |
| 2 | (36, −45) | (−60, 27) | 22 | 7 | 2 seconds after |
| 3 | (−30, −60) | (−30, 30) | 18 | 6 | 4 seconds after |
| 4 | (36, 27) | (−40, −40) | 24 | 7 | at take-off |
| 5 | (39, −9) | (−12, −48) | 20 | 6 | 6 seconds after |

These five pass through the towers' cells as straight lines only if their line misses the towers; where a line would pass within 4 units of a tower, bend it round with one extra point 8 units clear of the tower.

Step title: "Fly back to the Depot". Florence, when the child takes over: "Six drones are in the sky now, and each has its own pilot. Keep looking around you." The warnings and the counting are as before. The landing is as before, on the launch point, with the camera 16 units south of it.

### `report2` and `thirty` (about 50 seconds)

**Camera.** The same high view as `report1`. The ways of all six drones are drawn: the child's in the fleet's colour, the others in grey.

The card "Your flight report" shows the three rows for the second flight.

**Florence.** Step title: "Six pilots, six drones". Words: "Six drones, and every pilot had to watch five others. Sky Routes wants thirty in the sky." and "Press the button to see thirty drones flown by thirty pilots, each going straight to where they want to go."

**Button.** "Show me thirty" (yellow).

**What happens.** The lines are cleared. Thirty small drones (size 2.5, grey stripes) fly for 10 seconds at height 22, each to and fro along a straight line between two of these fourteen points, at 9 units a second: (39, −9), (36, −45), (39, −33), (−12, −48), (−57, −33), (6, −36), (−36, −48), (60, −18), (66, −3), (−60, 27), (−54, 36), (−30, 36), (−6, 42), (10, 48). Choose the thirty pairs and the starting places along each line with a fixed list of numbers, so that it is the same every time. Wherever two come within 5 units, both wobble, a white ring opens, and `whoosh()` plays quietly. A sign at the top of the picture counts: "Close calls: {n}". Whatever number comes out is shown. Record the number in your notes; it should be between 10 and 40, and if it is not, change only the list of numbers.

**Florence**, after the 10 seconds: "Thirty pilots cannot all watch each other. That is why Sky Routes will use an autopilot: a computer that flies every drone at once." and "But an autopilot only knows the rules it is given. Someone has to decide the rules. That will be you."

**Button.** "Next" (yellow).

### `end`

**Camera.** Eye (39, 7.2, 1.5), looking at (39, 6, −9), field of view 50, as in `brief`. The child's drone stands on the launch point and the crew member claps.

In the band, a paper card: the title "Pilot Licence", a small picture of a drone in the fleet's colour, and the line "This pilot has flown {n} flights over Sky Routes.", where n is the number of flights flown.

**Florence.** Step title: "You have your Pilot Licence". Words: "Well flown. You know what flying one drone feels like."

**Buttons.** "Fly again, with wind and birds" (a quiet button, always shown), and "Play again" or the button of `?next=` (yellow).

The step `thirty` is the only stretch in which the child only looks, and it lasts 10 seconds. While it plays, the child can click any of the thirty drones to see a sign over it, "Flown by a pilot", so the picture is never dead to the mouse.

## Trying again

"Fly again, with wind and birds" starts a further flight from the Depot to the Hill Top green, as `fly1`, with two additions. A steady wind pushes the drone north at 1.5 units a second the whole way; pale streaks cross the picture, `wind(true)` plays, and Florence says "There is a wind from the south today. It will push you sideways." And the first time the drone's x is less than 0, six herons cross the child's way from north to south at the child's height, 25 units ahead, at 5 units a second; coming within 5 units of them is a close call, and they scatter and fly on unharmed. The other pilot and the emergency drone appear as before.

After the landing the level shows `report1` for that flight, with the button "Back to my licence" in place of "Fly back to the Depot", and then `end`. On the licence card, under the line of words, earlier flights are listed as buttons: "First flight", "Second flight" and so on (a flight there and a flight back each count as one). Pressing one shows its report card and its line over the town. The flight on show when the child goes on is the one kept in the record. The child may fly again as often as they like.

## Counting for the lessons

Presses that only move the story on: "Next" after the thirty drones and the last button. That is 2. "Take off", "Fly back to the Depot", "Show me thirty" and "Fly again, with wind and birds" each cause something in the town and are not counted. Real decisions: steering is one long run of decisions, so count one for each of these in a flight: passing the Sky Tower on one side or the other, going over or round the Glass Towers, each time the child turns, climbs or slows within 3 seconds of a warning, the height chosen over a place with people, and the speed of the landing. The sample path makes at least 8 over its two flights. The longest wait is the 10 seconds of the thirty drones. The first action is the "Take off" button, at once.

## The record

Reads `colour`. Writes `licence`: `flights` is the number flown; `closeCalls`, `lowOverPeople` and `landing` are those of the flight on show; `path` is that flight's line as up to 60 points, evenly spaced, in whole numbers.

## The address and `window.sky`

`?at=fly1`, `?at=report1`, `?at=fly2`, `?at=thirty` and `?at=end` open that step, with a ready-made flight where one is needed. `window.sky` also has `fly(points)`, which makes the drone fly itself through a list of points `[x, y, z]` as if the child had steered it, and `land(speed)`, which lands it at that speed; both are only for the play script.

## The sample path for `play.mjs`

Press "Take off". Fly the drone with `sky.fly` through (20, 20, −9), (16, 30, −30), (−9, 32, −32), (−40, 20, −33) and on to the pad, taking pictures at 3, 8, 14 and 20 seconds. Land at speed 1.5. Picture of the report. Press "Fly back to the Depot". Fly through (−40, 20, −33), (−9, 32, −30), (20, 24, −14) to the Depot, with pictures at 5 and 15 seconds. Land at speed 3 (a bump). Picture of the report. Press "Show me thirty"; pictures at 4 and 10 seconds. Press "Next". Picture of the end. With `--again`: press "Fly again, with wind and birds", fly the first way again with a picture at 12 seconds, land at 1.5, picture of the report, press "Back to my licence", press "First flight", picture.

## How you will know it is finished

- A person using only the mouse can take off, cross the town, go round or over the towers and land, in under a minute, at the first try, without reading more than the three sentences of the brief.
- The drone is always in the picture, is never hidden by a sign, and its shadow can be seen on the ground.
- The yellow beam or its arrow is always in the picture.
- The other pilot and the emergency drone appear on every flight, and Florence's warning shows on the side they come from.
- Flying into a tower pushes the drone round it; nothing ever crashes, stops dead or passes through a wall.
- A slow landing and a fast landing give the two different sentences.
- The report shows pictures before sentences and has no marks.
- The thirty drones show close calls and the count is the same on every run.
- Flying again works any number of times, and earlier flights can be shown again.
- Every sentence is word for word as written here; nothing is cut at 1280 by 720, 1280 by 680 and 1024 by 768.
- `play.mjs` prints `moveOn` 6 or fewer, `decisions` 5 or more, `longestWait` 12 seconds or less and `firstAction` under 30 seconds.
- The report of a flight differs when the flight differs: the play script flies a careless way (low over Tower Square and straight at the Glass Towers) with `--at` and gets a different report from the sample path.
- `play.mjs` and `play.mjs --again` run through with no page error.
