# Step 0: the opening, "Welcome to Power City"

Read `DIRECTION.md` and `BUILDER-RULES.md` first. Build in this folder. Your port is 8861. You make no design decisions. Every sentence in quotation marks is a placeholder, to be used exactly as written.

## The goal

The child arrives, chooses the colour of their light, and switches the city on by hand with no plan. The jars run low and the Old Engine starts. The child feels, before any explaining, that a city cannot simply switch things on and hope.

It takes about 4 minutes with the journey. It writes `colour`.

## The journey

The level begins with the journey of `DIRECTION.md` section 6, built with the module in `../../../city-streets/journey/`. The world map shows Wildlife Detective as finished and Power City's plot glowing softly. A small glowing tram waits at the reserve's North Gate, inside a yellow ring. Florence says: "The river is well again. Now Power City has asked for you. Click the tram to ride there." When the child clicks, the tram runs north through Eco Town, west over the river bridge and into Power City's plot in about 25 seconds, and the map's light moves from morning to dusk. Florence says, in turn and never leaving her box empty: "This tram runs on power from Power City." then "It is getting dark, and every town is switching on its lights." then "All of that light has to come from somewhere." A "Skip the ride" button is shown from the second time the level is opened.

## The place and the camera

The city is built at 18:30, at dusk, with every district unlit except a few street lamps, and the jars in the Jar Hall at 6 of 10.

- **Arrival.** The first picture is from inside the tram, over the shoulders of the family, as it rolls along Eco Road towards Canal Square. It lasts 4 seconds. Through the front window the child sees a tall dark city against an orange band of sky, and the Jar Hall glowing faintly.
- **The square.** The tram stops and the camera settles for the rest of the level. It stands on the south side of Canal Square at a child's eye height (eye at about x 12, y 2.2, z 16), looking north across the square and the canal, field of view 55. The Grid Hall rises in the middle with its digital clock showing 18:30. The Jar Hall's glass wall and its ten jars fill the right of the picture. The Big Wheel stands unlit at the right edge. The hospital and the water tower show at the left. The canal lies across the middle and reflects whatever is lit. The camera does not move again until the end.
- **People.** Amara stands at the left of the foreground with her lantern, 200 pixels tall, turned towards the child. The family stand at the right of the foreground, about 170 pixels tall, looking up at the dark towers. The Forecaster's cart stands behind Amara with its eye dark and a dust sheet over it.

Six districts can be switched on. Each has a large switch sign on a post that leans into the picture from its own direction, with a picture of the district and its name beside it: "Homes", "Trams", "Shops", "Glasshouses", "Stadium", "Big Wheel". Because several districts lie behind the camera, the picture shows each one by its nearest lit part: the homes on the far bank to the left, the tram and its line across the square, the shop signs reflected at the right edge of the canal, the pink of the glasshouses beyond the Big Wheel, the stadium's floodlight masts over the roofs to the right, and the wheel itself.

## Step by step

1. **Amara's welcome.** Amara lifts her lantern. Florence says: "This is Amara, the head keeper of Power City. She keeps the city's lights on. She would like you to choose the colour of your light." Four lanterns hang from Amara's pole, each in a yellow ring: mint green (`#5fe3b0`), rose (`#ff7fb0`), sky blue (`#6cc8ff`) and violet (`#b79bff`). The names stand beside them and can be clicked too. Each lantern answers a click on its own middle.
2. **The colour.** The child clicks one. The lantern flies up to the roof of the Grid Hall and becomes the beacon, the jars in the Jar Hall take the colour, and a ring of that colour spreads across the canal. The kit's `note` plays. Florence says: "That is your light. Everything you power tonight will shine with it." The child may click another lantern to change it until the first district is switched on.
3. **Switch on the city.** The six switch signs turn yellow. Florence says: "It is evening and the city is dark. Switch on the city. Click any sign." The child clicks the signs in any order. For each click the district lights over 1.5 seconds, beads in the child's colour stream from the Jar Hall along the light line to it, the hum of the city grows, people there look up and cheer, and jars empty. The jars a district empties are: Homes 2, Trams 1, Shops 1, Glasshouses 1, Stadium 2, Big Wheel 1. The counter beside the Jar Hall, in the band, reads "Jars of light left: 6" and counts down. It is not yellow.
4. **The jars run low.** When the jars would fall below 1, they stop at 1 and the Old Engine starts instead: a cough and a chug from behind the camera, grey-brown beads on the lines, and a flat grey-brown cloud that drifts across the orange band of sky from the right. The districts switched on after that light dimly and flicker. The district whose click would take the jars below 1 is the first to be lit by the Old Engine. Whatever order the child chooses, this is the fourth or the fifth click. Florence says, at that click: "The jars are nearly empty. The Old Engine has started, and it makes pollution." The signs that are left stay yellow and still work.
5. **The last sign.** When all six are on, the city stands half bright and half dim under the grey-brown cloud. The family's younger child points at the cloud. Florence says: "Everything is on, but the jars are empty and the Old Engine is working hard. This happens here every evening."
6. **Amara's job for the child.** Amara pulls the dust sheet off the Forecaster. Its eye lights and it ticks. Florence says: "Amara says the city switches things on and hopes. She wants to know ahead of time what tomorrow will need. This machine is the Forecaster. It makes careful guesses about tomorrow. For one day and one night, you are the grid keeper." One yellow button appears in the band: "Go to the city map". It appears away from where the last sign was clicked.

## What each choice changes

The colour changes the beacon, the jars, the beads and every later level and the map. The order of switching changes which districts are bright and which are dim at the end, and the last picture shows exactly that.

## Try again

The child can change the colour until the first sign is clicked. When the level is opened again from the map, it starts from the colour choice, the ride can be skipped, and a new colour is recorded and shown on the map at once.

## What is recorded

`colour` (one of `mint`, `rose`, `sky`, `violet`) and `done` gains 0. The map after the opening shows the city half lit, the jars at 1, the Old Engine's cloud and the beacon.

## Sounds

The tram's roll and bell on the ride and on arrival; the evening hum, which grows with each district; a click and a warm hum for each district; the bead tinkle; the jar tone falling as the jars empty; the Old Engine's cough and chug; `note` for the colour. "8 bit music on medium" plays quietly from the first press.

## Aliveness

Everything in `DIRECTION.md` section 10 that is in the picture: windows, the people, the canal, the jars, the tram, the pigeons on the square, the Forecaster under its sheet (the sheet twitches).

## The four counts expected

Presses that only move the story on: 2 (the tram and "Go to the city map"). Real decisions: 1 colour and 6 switches, with the order free. Longest wait: 6 seconds, on arrival. First action: within 5 seconds, on the world map.

## The three things most likely to go wrong

1. The districts behind the camera cannot be seen, so a switch seems to do nothing. Every one of the six must change something large in this fixed picture, and the play-through must prove it with a picture after each click.
2. The pollution looks pretty against the sunset. It must be flat, grey-brown and dull, and it must dim the orange band it crosses.
3. Florence's box is empty during the ride or the arrival. A sentence must be showing from the first picture to the last.
