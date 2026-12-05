# Step 0, the opening: Welcome to Sky Routes

Read `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` first. Build in this folder. Your port is 8821. You make no design decisions.

## The goal

The child arrives in Sky Routes from City Streets, chooses the colour of the fleet, and sees with one race why the town wants drones. The game starts with play, so this step is short: about 2 minutes, with the child's own hand at work inside the first minute.

It writes `colour` to the record and reads nothing. It has no tour of places and no list to click through.

## The journey (12 seconds after one press)

Reuse the journey engine of City Streets: `docs/redesign/concepts/city-streets/journey/journey.js` and `world.js`. Read `eco-to-streets.js` and `NOTES.md` in that folder, and write a route file of your own here, `journey/streets-to-sky.js`, in the same shape, with `journey/index.html`.

- The whole journey after the press takes 12 seconds: 3 seconds down from the map, 0.6 seconds to settle on the bus, 8 seconds of ride and 0.4 seconds at the end. The engine's times are for a longer ride. If they cannot be set from the route file, copy `journey.js` into this folder as `journey/engine.js` and change only those four numbers; say so in your notes.
- The finished towns are Eco Town and City Streets (`done: ['eco', 'roads']`). On the map the family's piece stands on City Streets. Sky Routes (`'sky'`) has the yellow sign.
- Sky Routes is this game's shared town. In the journey's world its origin is at (−132, −84), so a place at (x, z) in the town is at (x − 132, z − 84) in the journey's world.
- The bus is the City Streets bus with the family on its open top deck. The camera comes down from the map to the bus when it is already on the road north, at (−115.5, −10.5) in the journey's world, facing north. Its path is straight north to (−115.5, −96), which is the bus stop beside Tower Square, (16.5, −12) in the town.
- Beside the road there are open fields on both sides with a line of trees, the last homes of Eco Town behind the bus (use `ecoHome` and `ecoTree` from `world.js`), and the pale ground of Festival Frenzy to the east. Three delivery drones and one sky taxi of the orange fleet cross the sky ahead from left to right at heights 18 to 26, one every two seconds.
- The look is the Sky Routes day look at 9:00 for the whole ride.
- The camera is on the family's faces for the first 3 seconds of the ride and then swings behind and above the bus. The last view is eye (19, 6.5, 6), looking at (12, 20, −18), field of view 56, in the town's own positions, with the Sky Tower whole in the picture and its clock showing 9:00.
- The last picture of the journey is the first picture of the step `arrive`. The hand-over shows no blank page. `?journey=off` leaves the journey out.

The journey's words (placeholders):

- Label: "This is a trial of the journey into Sky Routes. Its words are placeholders."
- On finished towns: "Finished". On the family's piece: "Your family". On Sky Routes: "Next".
- Step title: "The world map". Florence: "You have finished City Streets. Well done! Your family is going to the next town, Sky Routes." Button: "Set off for Sky Routes" (yellow).
- Step title: "On the way to Sky Routes". Florence, for the whole ride: "Look up! The sky here is busy."

## The steps

The town is built with `hour: 9, minute: 0`, no pads, and people on.

### `arrive` and `colour` (one screen; the child can act at once)

**Camera.** It starts as the journey ended and glides in 2.5 seconds to the Depot roof: eye (39, 10.5, 2), looking at (39, 5, −7.5), field of view 42. On the way it passes over the family getting off the bus on Tower Square and looking up at a drone.

**On screen.** The family stands on the Depot roof at (39, 5, −3.5), seen from behind and to the side, with the crew member at (39, 5, −11.5) waving to them. Four delivery drones stand on the four corner launch circles, at (35.5, 5, −9), (42.5, 5, −9), (35.5, 5, −5.5) and (42.5, 5, −5.5), in orange, teal, pink and purple in that order, each with a yellow ring round its circle and a name sign under it: "Orange", "Teal", "Pink", "Purple". The rings can be clicked as soon as the camera has arrived.

**The child** clicks a drone. It rises 2 units, turns once and stays up with its rotors spinning, and four more drones of that colour rise behind the Depot and fly a circle round the Sky Tower. A drone chosen before comes down and the circling drones change colour. The band shows the button "This is our colour" (yellow) as soon as one is up. The child may change as often as they like before pressing.

**Florence.** Step title: "Welcome to Sky Routes". Words: "This is Sky Routes. The town has bought drones to carry parcels and sky taxis to carry people, and it needs someone to plan the sky. That is you." and "I am Florence. I will help you test your ideas. First, choose a colour for your fleet." When one is up: "Your whole fleet will be {colour}." with the colour's name in small letters.

Pressing "This is our colour" writes `colour`.

### `race` (about 30 seconds)

**Camera.** A 2 second glide to eye (−20, 90, 70), looking at (−20, 0, −15), field of view 40.

**On screen.** A delivery van (a white block van 5 long with a parcel painted on its side, built here from kit blocks) stands in the Depot yard at (30, 0, −3). A drone of the child's colour stands on the launch point. The grandmother stands at site 1 on the Hill Top green, drawn at 3 times her size so that she can be seen, with a speech sign: "The road up our hill is long." Two counters stand as signs above the van and the drone: "Van: 0 minutes" and "Drone: 0 minutes". The van and the drone each carry a yellow ring.

**The child** clicks the van and clicks the drone, in either order and at any moment, to send each one. The drone flies at height 22 along `findWay` from the launch point to site 1 in 5 seconds and lands, and its counter runs evenly to "Drone: 2 minutes". The van drives west along Long Street to Hill Road at x = −36, north up Hill Road to z = −42, then west to (−50, −42), in 11 seconds, and its counter runs evenly to "Van: 14 minutes". When each arrives the grandmother waves.

**Florence.** Step title: "By road or by sky?". Before anything is sent: "Two parcels are going to the Hill Homes. Click the van and the drone to send them, and see which gets there first." When both have arrived: "The drone took 2 minutes. The van took 14 minutes, because the road goes the long way round." and "One drone is easy. Soon there will be thirty in the sky at once, and that needs a plan."

**Button** when both have arrived: "Play again" when the level is opened by itself, or the button of `?next=` (yellow) in the joined game. There is no further step.

## The address

`?at=colour` and `?at=race` open that step directly. `?journey=off` starts at `arrive`.

## The record

Writes `colour`. Reads nothing.

## Counting for the lessons

Presses that only move the story on: "Set off for Sky Routes", "This is our colour" and the last button. That is 3. Real decisions: each click on a coloured drone, and each of the two sendings; the sample path makes 4. This step is an opening and not one of the five mini-games, so it is not asked for five. The longest wait is the 12 seconds of the journey. The first action is possible at once (the button on the map).

## The sample path for `play.mjs`

Press "Set off for Sky Routes"; hold the journey at 0, 2, 6 and 11 seconds for pictures; picture when the camera reaches the Depot roof; click the teal drone, picture; click the orange drone, picture; press "This is our colour"; picture of the race before sending; click the drone, picture at 3 seconds; click the van, picture at 6 seconds; picture when both have arrived. The record at the end holds `colour: 'orange'`.

## How you will know it is finished

- The journey takes 12 seconds or less after the press, and its last picture and the first picture of `arrive` are the same view.
- The Sky Tower's clock reads 9:00 in figures and is whole in the arrival picture.
- The child can click a coloured drone within 20 seconds of pressing "Set off for Sky Routes".
- The colour chosen is the colour of the circling drones and of the drone in the race, and is in the record.
- The van and the drone can be sent in either order, and the counters end at 14 and 2.
- `play.mjs` prints `moveOn` 3 or fewer, `longestWait` 12 seconds or less, and `firstAction` under 5 seconds.
- Every sentence is word for word as written here, nothing is cut at 1280 by 720, 1280 by 680 and 1024 by 768, and no text is smaller than 14 pixels.
- The messages to the joined game are sent, and "Play again" does not show inside a frame.
- `play.mjs` runs through with no page error.
