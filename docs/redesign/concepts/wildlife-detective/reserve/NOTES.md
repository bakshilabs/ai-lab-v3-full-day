# Riverbend Reserve: notes for level builders

These notes say how a level builder uses the shared reserve, which cameras the sample pictures use, how fast the pictures are drawn, and what is still weak. Do not edit anything in this folder from a level: if the reserve has a fault that blocks you, work round it in your own folder and write it in your `QUESTIONS.md`.

## Building the reserve into a level

Make a kit scene with `newScene(60)` (or 140 for a high camera), build the reserve with `buildReserve(s, options)`, then light it with `applyLook(s, reserveLook(name), { centre, half, haze })`. `centre` is the point the camera looks at, as `[x, z]`, and `half` is the half-width of the sun's shadows round it (60 for a low camera, 140 for the map or the drone). For a high camera pass `haze: 0.4` or so, which thins the haze of distance. Call `applyLook` again whenever the light changes; for the canoe ride at dusk, call it with `reserveLook('dusk', { k })` as `k` goes from 0 to 1.

Set `s.tick = (t, dt) => R.tick(t, dt)` (and add your own work after it). `R.tick` moves the water, the mist, the rain, the plants, the animals, the people and the machines.

Set `cam.near = 0.15` in every level. The kit's camera starts with a near plane of 1, which cuts through the canoe's bow, the Hide's window ledge and anything closer than a metre. The sample views also use `s.minAspect = 1.7`.

The options of `buildReserve` are these.

- `weed` is `'today'` (five weeks, the default), a number of weeks (1, 3 or 5), `'grown'` (the whole pool and a tongue to the Reedbeds), `'patch'` (a small new patch at the Reedbeds) or `'none'`. `R.weed` then gives `setSize(size, seconds)` to grow or shrink it, `rafts` (groups of cells about 4.5 units across), `raftAt(x, z)`, `pull(raft, seconds, toX, toZ)` to drag one raft away, and `shown()`.
- `cleared` is `'all'` (every place cleared, so there is no story mist; the default), `'none'` (nothing cleared yet) or a list of cleared places, such as `['brookLanding', 'anglersJetty', 'C3']`. Place names are the keys of `PLACES`, and machine ids (`C1` to `C6`, `B1` to `B4`, `S1` to `S6`) also work. `R.mist.clear(where, seconds)` clears the mist round one more place, over two seconds by default, and gives a promise. The weather mist of a look (for example the dawn mist on the river) is separate and is set by the look.
- `life` is `'quiet'` (the story's present: fish, the heron, the kingfisher and Ripple are on the upper river, Kingfisher Pool has no rings and no birds, and only the coot walks on the carpet) or `'full'` (the closing: Ripple and her two cubs, trout and ducks on the pool, the kingfisher back on its bank).
- `people` stands people at named spots: `{ ranger: 'landing', angler: 'jettyAngler', scientist: 'deckScientist', family: 'landingFamily', volunteers: 'sunsetVolunteers' }`. The spots are in `people.js` (`spots()`): `landing`, `landingFamily`, `jettyAngler`, `jettyRanger`, `hideRanger`, `deckScientist`, `benchScientist`, `platformRanger`, `roomA` to `roomD`, `sunsetRanger`, `sunsetVolunteers`, `sunsetAngler`, `sunsetFamily`, `walkRanger` and `walkFamily`. A spot can also be given as `[x, y, z, turn, sit]`. People can also be made directly with the makers in `people.js`.
- `animals: false` leaves out every animal (a level that places its own); `large: true` draws people and animals two and a half times their size, for the map and the drone; `far: false` leaves out the country beyond.

`R.clearFlora(x, z, r, kinds)` takes every plant within `r` of a point away, to make room for an activity or a close camera. `kinds` limits it, for example to `['alder', 'willow', 'oak', 'hazel']` for the trees only. The reserve already keeps the view from the Lookout Oak's platform to the pool clear of trees.

## Positions

`R.places` (the same as `PLACES` in `layout.js`) gives every named place with `x`, `z`, a point to `stand` at and a point to `look` at. `R.cameras`, `R.buoys` and `R.samples` give the fixed points of the machines. `R.buildings` gives the built places with the points a level needs, for example `hide.seat`, `hide.window`, `hide.floor`, `hide.shutter.set(k)`, `station.room` (the inside of the Ranger Station, with its `longWall` for the case board), `station.inside(true)` (the windows show blue dusk from inside the room, for level 5), `lab.deck`, `lab.bench`, `lab.bottles`, `lab.screenAt`, `jetty.end`, `landing.stage`, `landing.boatAt` and `boardwalk.points`. `R.oak` gives the Lookout Oak's `platform` and the drone's `perch`. `R.groundAt(x, z)` gives the height to stand things on. In `layout.js`, `WATERWAYS` gives the canoe's way from the Otter Holt to the Fork, the pool's edge, the brook, and the way from the Footbridge to the Upper Riffle, as lists of points.

North is towards negative z, east towards positive x, the river runs south towards positive z, and the water lies at y = 0. A square is 6 units, and `U(column)` and `V(row)` give the middle of a square.

## Animals, people and machines

`R.animals` holds the reserve's animals by name: `ripple` (the otter with her tag; `swim(on)`, `dive()`, `catchFish()`, `withCubs()`), `flash` (the kingfisher), `oldGrey` (the heron), `dart` (the mink), `nib` (the vole), `hoot` (the owl), `troutRiffle` (a shoal), `badger`, `deer`, `hares`, `fox`, `seal`, `swans`, `ducks`, `frogs`, `dragonflies`, and in the quiet life the `coot`. Every animal has `look(x, z)`, `act()` (its own action and sound when clicked, which gives a promise) and `goTo(x, z, speed)`. To make another, call its maker from `animals.js`, for example `otter(parent, [x, y, z], { turn, large, swim: true })`, `troutShoal(parent, 12, [x, y, z], { under: true })` for an underwater view, or `pair(parent, 'vole', 'rat')` for the field guide's look-alikes.

`R.people` holds the people that were asked for. Every person has `look(x, z)`, `wave()`, `point(x, y, z)` (and `lower()`), `nod()`, `sit(on)`, `face('smile' | 'thought')`, `walkTo(x, z, speed)` and `act()`. The family is a group with `members`, `kid`, `look`, `wave` and `act`. The family's rucksack is rust red, not the kit's yellow, because yellow is kept for things to click.

`R.machines` holds `cameras` (C2, C3, C5 and C6 on posts, each with `flash()`), `underwater` (C1 and C4), `buoys` (B1 to B4; each has `lift(on)`, and B3 is fouled, so its sensor shows a ball of weed when it is lifted), `drone` (on its perch; `fly(on)`, `goTo(x, y, z, speed)`), `canoe` (moored by the Otter Holt; `rock()`), `boat` (at Brook Landing, with a lamp and a white pennant that a level can colour), `lanterns` and `hideLantern`. The makers in `machines.js` make more: `barrier(parent, points)` with `set(points)`, `rake`, `dipper` (with its `bottle`), `bottle(parent, pos, { tint })` with `fill(tint)`, `lantern`, `trailCamera`, `buoy`, `canoe`, `boat`, `drone` and `sunkenBranch`. `sure(n)` gives the five lamps of "how sure" as an element and `sureHTML(n)` as HTML: one or two lamps say "Not sure", three "Quite sure", four or five "Very sure", in the violet `GUESS` with dotted rims. `MINE` gives the child's four colours.

## The underwater views

`buildUnderwater(s, 'C1' | 'C4', { weed })` from `water.js` builds the view of an underwater camera into the scene instead of the reserve, and gives `{ group, eye, at, fov, clear, fish, branch, weed }`. It now builds everything itself, so a level does not add fish or the branch. C1 is clear and bright: small pebbles, swaying waterweed, a shoal of trout, soft shafts of light and a haze of depth, under a rippling surface. C4 is under the carpet while `weed` is `'today'`: the dark green underside of the weed with a few small bright gaps, thin roots hanging from it, three thin shafts of light, and the pale sunken branch lit by the brightest shaft so that a child can find it. Once `weed` is `'none'`, C4 is clear, with trout. `fish` is the shoal (with `act()`), `branch` is the branch, and `weed` is the waterweed on the bed.

## Sound

`ambience(look, place, { weed })` from `reserve-sound.js` starts the bed of sound for a look and a place, and fades from the last one. `place` is a key of `PLACES` or `'map'`; at Kingfisher Pool, the angler's jetty, the Hide and the Old Boat Dock, the bed is almost silent while `weed` is true, which is the evidence the direction asks for. `voice(name)` plays one small voice (the list is at the top of the file). Nothing plays before the child's first press, and every sound is quieter than the kit's ding. `setLevel(v)` and `mute(on)` change the loudness.

## Aliveness

Call `alive(s, R)` once. Animals turn their heads to the child and give a small start when the pointer rests on them, and do their own action when clicked; people turn and smile, and wave when clicked; machines and tools answer a click; water rings and plinks where it is clicked; reeds and grass bend away and rustle; a tree shivers when clicked; the mist curls aside under the pointer. While the kit's own pointer is over a yellow target or button, the reserve does not answer, so the child's click goes only to the game. The call gives `add(object)` to make a level's own animal, person or tool answer too, `remove(object)` and `stop()`. It never moves the camera and uses no yellow.

## The cameras of the sample pictures

These are the views in `demo.js`, which follow the cameras in the level briefs. Each level sets its own camera; these are a starting point that has been checked in pictures. Each is `eye` and `at`.

- The reserve map: eye (-80, 44, 8), at (6, -10, 0), field of view 44, haze 0.25. It is seen from the west, low over the meadow, so that Kingfisher Pool, the Footbridge, the Boathouse Lab, the jetties, the Hide and the estuary fill the picture.
- Opening: the boat ride, eye (-70, 0.9, 3.4) at (-30, 0.4, 2.8); Brook Landing, eye (-47, 2, 6.5) at (-39, 1.5, 1.4); the angler's jetty, eye (-19.6, 2.4, 8.3) at (6, -0.5, 22).
- Level 1: inside the Hide at night, eye (-28.1, floor + 1.5, 23.4) looking down at (-20, -1.6, 18.4) in `demo.js` terms; out of the Hide at dawn, eye (-24.6, floor + 1.45, 21) at (6, -1, 14); low under the Footbridge, eye (0.8, 0.9, -19.5) at (1.5, 1.4, -27.3).
- Level 2: in the canoe, eye (-4.5, 0.8, -4) at (1.5, 0.6, -30), and later eye (2.2, 0.8, -11) at (4.5, 0.6, -40).
- Level 3: the Boathouse Lab's deck, eye (-8.9, 2.16, -23.3) at (-3, -0.2, 8); the bank at S1, eye (-2.4, 1.25, -48) at (4, 0.1, -28), looking down the Upper Riffle to the Footbridge; the bench, eye (-9.4, 2.55, -18.4) at (-7, 1.3, -22.4).
- Level 4: the Lookout Oak's platform, eye (-45.7, platform + 1.3, 26.6) at (-10, 0, 17); high above, eye (-66, 96, 7) at (8, 0, 7), haze 0.4; low over the pool, eye (16, 2.6, 22) at (-24, 1.8, 14), looking west over the carpet to the Hide and the Lookout Oak.
- Level 5: inside the Ranger Station, eye (-21, 2.95, -55) at (-21, 2.9, -63), field of view 64, with `station.inside(true)`.
- Level 6: the jetty at sunset, eye (-19.6, 2.5, 8.2) at (14, -0.2, 15).
- Closing: the walk at bright dawn, eye (-17.5, 2.7, 3.2) at (-6, 0.4, 18).

## Pictures each second

Every one of the 42 sample views was measured over three seconds at 1280 by 720 with the full effects on, on the owner's MacBook, and every one drew 60 pictures each second, which is the screen's limit. The figures are in `pictures/samples/rates.json` and on the contact sheet. In the round of repairs, every picture that was taken again (the map in five looks, the carpet, both underwater views, the low view over the pool, the bank at S1, the bench and the Hide at night) also drew 60 pictures each second when rendered on their own. The heaviest views are the map and the drone's high view, because the whole reserve and its reflection are drawn twice.

## What I checked

I looked at the contact sheet (`pictures/samples/sheet.jpg`) after each round, and at full size at the jetty at dawn, the Ranger Station's room, the Hide at night, the Lookout Oak's platform, the closing walk, the canoe at the end of dusk and the drone's high view. `node check.mjs` passes. `alive-test.mjs` swept and clicked the mouse at 1280 by 720, 1280 by 680 and 1024 by 768 with no page errors; its pictures in `pictures/alive/` show the ranger turning and waving and rings on the water. The test checks that the view's eye does not change, which is a weak check, because the aliveness code has no access to the camera in any case. I did not hear the sounds, because this machine's browser plays them to nobody, so the sounds are untested by ear.

## The round of repairs (7 December 2026)

The director's answers and repairs were carried out as follows.

- The option for the story's mist is now called `cleared`. The old name `mist` is still read, so nothing breaks.
- The map is seen from lower and closer, from the west (the camera above). The pale lines in the sky were shafts of light seen from above and the far sea's waves; shafts now fade away for any camera higher than about 20 units, and the sea's waves calm down with distance. Night and evening are lighter, with warm lamps at the gate, both ends of the Footbridge, the lab's deck, the Ranger Station's porch, the middle of the boardwalk, the landing and the jetty. The pure white tops of the buoys and cameras bloomed into white blobs on the map, so they are now an off-white.
- The carpet of weed is now low mats of tangled leaves with small floating rosettes over them, gaps of dark water between, a ragged edge where cells beside open water are smaller and pushed about, cells turned at any angle, and a slow rise and fall.
- At night the moon now hangs low in the east, over Kingfisher Pool, so that its light lies on the pool seen from the Hide and from the map. The Hide's camera looks a little lower, to take in the water, and the lantern stands close to the ranger's face.
- Both underwater views were rebuilt, as described above.
- The low view over the pool and the bank at S1 are now composed pictures, each with water and a landmark (the Hide and the Lookout Oak; the Footbridge).
- The glare of the `dawn-mist` look is lower, and rain fades out within a few units of the camera and is thinner on the map.
- The lab bench has a rack of test tubes, three small sample bottles, an open notebook and pencil, a magnifier, a colour chart, a microscope and two dishes.
- The waving arm rises less high and swings forward, so it no longer passes through the hat.

## What is still weak

- All 42 pictures and the contact sheet were made again after the repairs, and `alive-test.mjs` passed at three window sizes with no page errors. Inside the Hide at night, the camera now stands higher (floor + 1.5) and looks down (at floor - 1.6), so that the moonlit pool shows through the window below the lantern.
- On the map at night and at dusk, two small white sparkling spots on the east side of Kingfisher Pool stay too bright. I have not found their source: they are not the buoys' lamps (now a dimmer orange) or the lanterns. They may be the water's sparkle on two small patches.
- Some of the heavier close views (inside the Hide at dawn, the Lookout Oak's platform and the grown carpet) drew between 42 and 49 pictures a second in the full run, while other builders were rendering on the same Mac at the same time. On their own they drew 60.
- In the map at dawn, Kingfisher Pool lies under the story's mist, which reads as a milky white sheet. That is the design, but it is the largest area of the picture.
- In the low view over the pool, the camera looks towards the low sun of the `after-rain` look, which makes a strong glow at the top left.
- On the bank at S1, the grass of the bank still fills the lower right of the picture.
- The close-up pictures of the animals stand them on a plinth in the meadow, where they look small in the frame. The three line-ups are only a check that every animal exists and has a face.
- A sitting person's legs are simply turned forward.
- The sounds are made in code and have not been heard by anyone yet.
