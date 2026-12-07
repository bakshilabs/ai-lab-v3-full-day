# Step 3: Battery Boss

Read `DIRECTION.md` and `BUILDER-RULES.md` first. Build in this folder. Your port is 8864. You make no design decisions. Every sentence in quotation marks is a placeholder, to be used exactly as written.

## The goal

The child decides when the city's three biggest jobs happen, so that the jars fill when the sun and wind give plenty and are not emptied when the city needs them most. The child sees that a plan which only just works on the guessed day falls short on the real day, and that the answer is to have the jars full before the part of the day that the Forecaster is not sure about.

It takes about 8 minutes. It reads `colour` (if missing, `mint`) and `demand.fit` (if missing, `close`), and writes `battery`. It is the calm level: no clock runs while the child thinks.

## The place and the camera

The place is the inside of the Jar Hall at 15:00. The camera stands low on the hall's floor near the north wall, 1.6 units up, and looks south and a little upwards at the glass wall (field of view 55). It never moves.

The ten great jars stand in a row across the whole picture in front of the glass wall, each about 110 pixels wide and 300 tall at 1280 by 720, on copper feet. The afternoon sun is low in the south-west, so it shines through the glass wall and through the jars towards the camera: the light in the jars glows, long shafts of light cross the dusty air, and bright shapes lie on the stone floor. Through the glass, between and above the jars, the city can be seen: the canal and the Big Wheel near, the glasshouses and the water tower to the left, the tram depot straight ahead, and the chimney of the Old Engine far off at the left.

Amara stands at the right of the foreground, about 230 pixels tall, with her lantern. Two hall keepers in copper aprons walk slowly between the jars, about 150 pixels tall. The Forecaster's cart stands at the left of the foreground.

**The eight windows of the day.** Above the glass wall, across the top of the picture, runs a row of eight lit glass panels, one for each three hours of tomorrow. Each shows a small picture of the sky at that time (stars and wind, a pink dawn, morning sun, high sun, afternoon sun, sunset, dark evening, night) and its hours in figures beneath: "0:00 to 3:00", "3:00 to 6:00" and so on to "21:00 to 24:00". Under each panel hang three things: a pale card with two small stacks of jars named "Sun and wind fill" and "The city empties"; a yellow hook; and a slim glass **tide tube** with ten marks, which shows how full the jars will be at the end of that part.

**The three big jobs.** Three large round plates hang on hooks, each with a picture and its name beside it: "Charge the trams" (it empties 4 jars), "Light the glasshouses" (4 jars) and "Pump the water tower" (2 jars). The number of jars is drawn on each plate as small jars. A hook holds one plate at most.

## The numbers

The Forecaster's guess for tomorrow, in jars, for the eight parts in order, is as follows. Sun and wind fill 4, 4, 3, 7, 8, 5, 2 and 3. The city, without the three big jobs, empties 1, 1, 6, 2, 2, 4, 8 and 2. The evening part, 18:00 to 21:00, is the one that the Forecaster is not sure about: its card sways and shows a soft band from 8 to 10 on "The city empties", with the words "not sure". When `demand.fit` is `loose`, the band is drawn from 7 to 10 instead, but the numbers used do not change.

The jars hold 10 and start the day with 2. In each part, the jars change by what sun and wind fill, less what the city empties, less the job hung under that part. If they would rise above 10, they stay at 10 and the rest is **wasted**. If they would fall below 0, they stay at 0 and **the Old Engine** makes what is missing.

The tide tubes show this sum for the guessed day, in pale light, and they change at once whenever a plate is moved. A part that wastes light shows pale sparks above its tube, with the number wasted. A part that needs the Old Engine shows a pale grey-brown puff under its tube, with the number of jars.

At the start the plates hang where the city has always done these jobs: the water tower under 6:00 to 9:00, the trams under 18:00 to 21:00 and the glasshouses under 21:00 to 24:00. The pale tubes then read 5, 8, 3, 8, 10, 10, 0 and 0, with 4 wasted and then 1 wasted in the two sunny parts, and 3 jars from the Old Engine in the last part.

**The real day** differs from the guess in one way only: the evening is colder than the best guess, and the city empties 10 in that part, not 8. That is inside the band.

Three plans that the builder must check by play, with the tubes they give on the guessed day and what happens on the real day:

- The plates left where they started: on the real day 5 jars are wasted and the Old Engine makes 5.
- Trams under 9:00 to 12:00, glasshouses under 12:00 to 15:00, water tower under 15:00 to 18:00: the pale tubes read 5, 8, 5, 6, 8, 7, 1 and 2, with nothing wasted and no Old Engine. On the real day the jars are 1 short in the evening, so the Old Engine makes 1.
- Trams under 9:00 to 12:00, glasshouses under 12:00 to 15:00, water tower under 21:00 to 24:00: the pale tubes read 5, 8, 5, 6, 8, 9, 3 and 2. On the real day the jars end the evening at 1 and the night at 0, with nothing wasted and no Old Engine. This is a plan that is good on both checks, and there are others.

## Step by step

1. **The hall.** Florence says: "This is the Jar Hall. These ten jars are the city's battery. They fill when the sun and wind give more than the city uses, and they empty when the city needs more." The jars stand at 2. One sentence more follows after 3 seconds, without a press: "Three big jobs can be done at any time of day. You decide when. Drag a plate to another hook, or click the plate and then the hook."
2. **Hang the jobs.** The child moves the plates. With every move the pale tubes, sparks and puffs change at once with a soft run of notes, and a hall keeper looks up at the tube that changed most. When the pointer rests on a tube, Florence reads it in a full sentence, for example: "At the end of the afternoon the jars would hold 7." When the pointer rests on pale sparks: "Here the jars would be full, and 4 jars of sunlight would be wasted." When it rests on a pale puff: "Here the jars would be empty, and the Old Engine would have to make 3 jars." When it rests on the swaying evening card: "The Forecaster is not sure about the evening. It may be colder, and the city may empty up to 10 jars." A yellow button "Run the day" is in the band from the start.
3. **Run the day.** The child presses "Run the day". The hooks lose their yellow. Over 11.2 seconds, 1.4 seconds for each part, the real day passes: the lit panel of the part glows, the sky and the city beyond the glass take that time's light, the great jars really fill and empty in the child's colour with the jar tone rising and falling, and each job can be seen happening in the city through the glass at its time (the trams in the depot glow, the glasshouses turn rose-pink, a stream of beads climbs the water tower). When light is wasted, bright sparks pour from the tops of the full jars and fade. When the Old Engine is needed, grey-brown beads run in along the line, the chimney beyond the glass sends up a flat grey-brown cloud, and the engine coughs. In each tide tube the real level rises in bright light beside the pale guess.
4. **The result.** The eight tubes are the evidence: pale guess and bright real side by side, with bright sparks and grey-brown puffs where they happened. Then two sentences arrive in the band, each with a tick, a dash or a cross. The first is "No light was wasted." with a tick, or "2 jars of light were wasted." with a dash for 1 or 2 and a cross for more. The second is "The Old Engine was not needed." with a tick, or "The Old Engine made 1 jar, and pollution with it." with a dash for 1 and a cross for more. If the evening fell short, Florence says: "The evening was colder than the Forecaster's best guess. It was still inside its 'not sure' band. Your plan worked on the guessed day and was 1 jar short on the real day." If it did not, she says: "The evening was colder than the best guess, and your jars were full enough to cover it."
5. **Keep or change.** Two yellow buttons: "Change the plan" and "Keep this plan". "Change the plan" keeps a small picture of the eight tubes of that try at the edge of the band, makes the hooks yellow again with the plates where the child left them, and the next run plays at double speed. The first time the child presses it after a short evening, Florence says: "The Forecaster is not sure about the evening. How could the jars be fuller before it comes?" "Keep this plan" plays `jingle`. Florence says: "The trams will charge at 9:00, the glasshouses will be lit at 12:00 and the water tower will fill at 21:00." using the child's own times, and a yellow button "Back to the city map" appears.

## What each choice changes

Each plate's hook changes every tide tube after it, what is wasted, whether the Old Engine runs, and what the city beyond the glass does at each hour. On the map the Jar Hall stands at the level the kept plan ended with, the three places carry digital signs with the child's times, and the Old Engine's cloud is as large as the jars it made.

## What is recorded

`battery`: the part of each of the three jobs in the kept plan, the jars wasted and the jars from the Old Engine on the real day, the level at the end, and every try. `done` gains 3.

## Sounds

The hall's deep quiet hum with a long echo; the jar tone following the jars; a glassy chime for each tube when a plate is moved; the fizz of sparks when light is wasted; the cough and chug of the Old Engine, far off; `note` when a plate is hung; `ding` for the result; `jingle` on keeping. Summer Park plays very quietly.

## Aliveness

Every jar chimes at its own pitch, the keepers and Amara turn and wave, the shafts of light show drifting dust that swirls round the pointer, each lit panel brightens, each tube rings, the Forecaster's eye follows the pointer, and the things seen through the glass (the Big Wheel, a tram, the water tower) answer as in `DIRECTION.md` section 10.

## The four counts expected

Presses that only move the story on: 2 ("Run the day" and "Back to the city map"). Real decisions: at least 5 (three plates, and at least one change after the first run, and keep or change). Longest wait: 11.2 seconds, while the day runs. First action: within 15 seconds, on a plate.

## The three things most likely to go wrong

1. The eight panels, cards, hooks and tubes are too small or too crowded at 1024 by 768. Each hook must be at least 56 pixels across, each tube at least 18 wide and 110 tall, and no card, name or plate may cover a tube or a hook. If they do not fit, make the row of panels taller and the view of the jars a little shorter; never shrink the words.
2. The jars are backlit into black shapes and the people into nothing. The light in the jars must be the brightest thing, the faces must be lit from the front by a soft warm light from the hall, and Amara's face must be readable.
3. The sums are wrong at the edges. Check by a script, for every one of the 336 ways to hang three plates on eight hooks, that the tubes, the wasted jars and the Old Engine's jars equal the rule in this brief, and that the three plans above give the results written here.
