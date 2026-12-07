# Power City, the shared city: how a level uses it

This folder builds Power City once, for every level of game 6. It builds the place, the sky and the light of any hour, the great jars, the beads of light, the Old Engine, the Forecaster's cart, the trams, the people and the sounds, and it makes everything a child sees answer the pointer. It makes no camera of its own, no activity and no interface: those belong to each level. The choices the city builder had to make, and the questions for the director, are in `QUESTIONS.md`.

## The files

- `city.js` is the only file a level imports. `buildCity(s, options)` builds everything into the kit's scene and returns the city.
- `layout.js` is plain data with no three.js in it: the squares, every landmark with its rectangle and height, the districts, the light lines, the cameras of the levels and the neighbouring towns. A level reads its camera and its places from here.
- `mats.js` holds the shared materials and the shader that draws the sandstone windows, the hover glow, the click blink, the cloud shadows, the wet ground and the panel glint.
- `sky.js` holds the sky dome, the sun, the moon, the stars, the rain and the lightning, and `cityLook(hour, { storm })`, which gives every colour and light of an hour.
- `mirror.js` is the reflection shared by the canal and the wet ground.
- `ground.js` holds the paving, the canal, the fields around the city and the five neighbouring towns.
- `places.js` builds every building and landmark. A level does not call it.
- `things.js` holds the jar, the Forecaster, the tram, the Big Wheel, the turbines, the Old Engine, the beads and the clouds.
- `people.js` holds the block people with faces, arms and legs, Volt the dog and the pigeons.
- `city-sound.js` makes every sound by synthesis. It is silent until the child's first press.
- `demo.html` and `demo.js` show one picture from each level's camera, and `shoot.mjs` saves them.

## Building the city in a level

```js
import { newScene, setScene, start } from '../../../level-kit/stage.js';
import { buildCity, CAMERAS, COLOURS } from '../../city/city.js';
const s = newScene(100);
const city = buildCity(s, { hour: 18.5, colour: COLOURS.mint, jars: 6, lit: 0 });
Object.assign(s, { ...CAMERAS.opening, still: true, minAspect: 1.7 });
s.tick = (t, dt) => { city.tick(t, dt); /* the level's own movement */ };
setScene(s); start();
```

The city must be ticked every picture. Give the kit's scene the level's camera with `eye`, `at` and `fov`; the cameras in `CAMERAS` are the ones the samples use.

### The options of `buildCity`

- `hour`, from 0 to 24: the time of day. The sun rises in the east at 6, is in the south at 12 and sets in the west at 18, and is never higher than 32 degrees.
- `storm`, from 0 to 1: the storm sky, rain, wet ground and rain on the Watch Room glass.
- `colour`: the child's colour, one of `COLOURS.mint`, `COLOURS.sky` and `COLOURS.violet`, or any colour.
- `lit`, from 0 to 1: how lit every district starts.
- `jars`, from 0 to 10: how many great jars are full at the start.
- `jarHeight`: the height of the great jars. The director settled it at 5.6 for every level, and that is the default; do not change it.
- `people`: true for all twelve named people, false for none, or a list of names.
- `walkers`: true for the people who walk the streets.
- `trams`: `'run'`, `'still'` or `'none'`.
- `hide`: a list of group names to leave out. Lantern Street needs `['lanternSouth', 'lanternQuarter']`, because the brief's eye stands inside the front row of the Lantern Quarter. Windy Ridge is better with `['lanternQuarter']`.
- `centre` and `shadowHalf`: where the sun's soft shadows are sharpest and how far they reach. Put the centre half-way between the eye and the point looked at.
- `land` and `clouds`: true by default.
- `alive`: true by default; everything answers the pointer.

### The calls

- `city.setHour(h, { storm })` changes the time, and with it the sky, the sun, the haze, the windows, the lamps and the clocks. Calling it every picture during a passing day is fine.
- `city.light(name, k, now)` lights a district from 0 to 1. The districts are homes, school, bakery, shops, square, wheel, glasshouses, trams, water, stadium, hospital, gridHall, jarHall, workshops, ridge and terraces. Its windows, lamps and signs follow over about a second and a half, or at once with `now` true. `city.lightAll(k)` lights every district, and `city.lit(name)` reads one.
- `city.flow(line, amount, kind)` sends beads along a light line. `amount` is from 0 to 10; `kind` is `'bright'` (in the child's colour, for the sun, the wind and the jars) or `'engine'` (dull grey-brown). The lines in are ridge, terraces, jars and engine; the lines out are homes, school, shops, square, wheel, glasshouses, trams, water, stadium and hospital.
- `city.setJars(n, now)` fills the great jars, and `city.jarCount` reads them. Each jar in `city.jars` also has `set(fill)`.
- `city.setColour(hex)` sets the child's colour everywhere at once: beads, beacon, jars, panel glow and turbine bands.
- `city.setWind(k)`, `city.setRain(k)`, `city.setWet(k)` and `city.flash([x, z])` change the weather. A flash lights the whole picture for an instant, with the bolt where it is asked.
- `city.setEngine(k)` makes the Old Engine run, from cold to full; its grey-brown puffs drift away over the canal.
- `city.setShafts(k)` shows the shafts of sun inside the Jar Hall.
- `city.setPanelGlow(k)` and `city.setTurbineGlow(k)` make the solar panels and the turbine bands glow in the child's colour.
- `city.setCloudShade(i, x, z, r, k)` lays a soft cloud shadow on the ground, for the child's own cloud in level 2.
- `city.paleCopy(obj)` gives a paper-white, slightly see-through copy of anything, for the Forecaster's guess. It is not added to the scene; the level places it. `city.notSure(obj, band)` makes a guess sway gently with a soft wide band round it.
- `city.setAlive(false)` stops the city answering the pointer, for example during a cut scene. A level's own targets in `s.picks` always win over the city's small answers.
- `city.groundAt(x, z)` gives the height of the ground, for standing people on the ridge and the terraces.

### The things a level moves

- `city.people` holds the named people: amara, kit, jonas, rivera, tilly, bao, nell, dara, olderChild, parentA, parentB and youngerChild. `city.family` is the family as a list. Each person has `at(x, y, z)`, `face(turn)`, `look([x, y, z])`, `pose('stand' | 'hold' | 'point' | 'sit' | 'arms')`, `wave(seconds)`, `cheer()`, `smile()`, `walk(points, speed, loop)`, `stop()` and `poke()`. A grown-up is about 2 units tall.
- `city.forecaster` has `eyeOn(k)`, `lookAt([x, y, z])`, `sheet(on)` (the dust sheet of the opening), `print(length, seconds)`, `tear()` and `poke()`.
- `city.volt`, `city.pigeons`, `city.trams`, `city.wheel`, `city.turbines`, `city.engine`, `city.beacon`, `city.clock` (`set(h, m)`), `city.stopClock` and `city.jarHall` are there to move or to read positions from.
- `city.places` (the same as `PLACES` in `layout.js`) gives every landmark's rectangle and height, for placing the level's own things.
- `city.snd` gives every sound: hum, wind, rain, tinkle, jarTone, bell, whoosh, engine, cough, thunder, lightOn, lightsOut, click, plink, chime, bark, coo, tick, whirr, sparkle, puff, rustle and hello.

## The cameras

The cameras are in `CAMERAS` in `layout.js`. Each is `{ eye, at, fov, hour }`. The director has settled all of them (see `QUESTIONS.md` for why some differ from the briefs). The samples use them, with the people placed where each brief asks (see `demo.js`).

- `opening`: the south side of Canal Square at a child's eye height, looking north at the Grid Hall, at 18:30. The Grid Hall clock hangs low, over the great door, so that it is in the picture. Amara stands at the left with the dust-sheeted cart behind her, and the family stand side-on at the right edge, so that the middle of the square, the clock and the jars stay open.
- `lanternStreet`: the brief's eye with a field of view of 38, looking at a point 3.4 units up, at 06:00. A level must hide `lanternSouth` and `lanternQuarter`. Amara stands whole at about 150 pixels on the near pavement at the left edge (about x −26.8, z 20.8).
- `ridge`: Kit's platform at the foot of the ridge, at 10:00. The level should hide `lanternQuarter`.
- `jarHall`: the floor of the Jar Hall near the north wall, looking at a point 4.2 units up, at 15:00, with the jars 5.6 high.
- `balcony`: the Grid Hall balcony at the rail, from 17:00 to 23:00. The canal is not seen from here, and that is accepted.
- `watchWest` and `watchEast`: the Watch Room, 2 units in from each window, in a storm at 23:00. They are marked `shift: true` and must be used with the shifted lens, so that the window bars stand upright while the view looks down: `Object.assign(s, CAMERAS.watchWest, { camera: shiftLens(CAMERAS.watchWest) })`. Before turning to a camera without the shift, call `cam.clearViewOffset()`. Amara stands at the left edge of the west view beside the glass (about x 4.95, z −7.0), partly in the frame, and the Forecaster's cart at the right edge of the east view (about x 13.2, z −6.7).
- `roofWest` and `roofEast`: one point on the Grid Hall roof beside the beacon, at 19:00. The east view looks east and only a little south, so that the beacon's beam stays out of the picture.
- `map`: the whole city from the south-east, near enough for the city to fill most of the width.

The jars can now be read from above: the skylight over them glows in the child's colour above each full jar.

The guess: `city.paleCopy(obj)` with `city.notSure(obj, band)` is the settled look, a paper-white copy at 42 percent. The sample `pale.jpg` (the balcony at 22:00, with a pale tram and a pale Big Wheel) is meant to show that it reads against the lit city at night.

## The sample pictures and the frame rates

The pictures are in `pictures/samples/`, at 1280 by 720 with an empty paper band labelled as a placeholder, and the contact sheet is `pictures/samples/sheet.jpg`. To make them again, run this from this folder (it serves the folder itself on port 8830 and stops at the end):

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shoot.mjs --stats
```

The frames each second were measured over three seconds in the headless browser on the MacBook, with full effects, after the repairs of 7 December 2026 (the pictures in `pictures/samples/` are from the same run and have been looked at). Every camera ran at 60 frames each second (the browser's limit), with the slowest frame under 18 milliseconds, except two. The map ran at 59.7 frames each second, with its slowest frame at about 33 milliseconds. The east Watch Room view ran at about 48 frames each second, because the picture script fires the lightning and takes the screenshot inside the measured three seconds; its slowest frame (about 700 milliseconds) is the screenshot. Each frame draws from about 1,700 to 3,200 objects and about 200,000 to 265,000 triangles; the map draws about 4,950 objects and 275,000 triangles. The numbers are kept in `pictures/samples/stats.json`.

In the Watch Room pictures, Amara stands at the left edge of the west window, seen as a shoulder and her lantern against the glass, and the Forecaster's cart stands at the right edge of the east window. From the east window the full jars glow through the Jar Hall skylight as short coloured blocks. In `pale.jpg` both guesses can be seen at night: the pale tram in the middle of the street and the pale Big Wheel on the right.

## What is still weak

- The people are plain block figures. Since the repairs they stand at ease, with the arms a little away from the body, the weight on one side and the head tilted, and Amara's lantern is half as large again; this has not yet been seen in a picture.
- The canal shows only as a thin strip from the opening, and not at all from the balcony; its reflections show best from the Watch Room and the map.
- The samples only show jars that are full or empty. A jar that is part full (`jar.set(0.5)`) has not been looked at in a picture.
- The number of objects drawn each frame is high, because every person and tram is made of many small parts. It runs at 60 frames each second here, but a slower computer might not.
- The rain on the glass is drawn as large dots and streaks; close up it is busy.
- The sounds were written but not listened to here, and the pointer answers were not tried by hand.
