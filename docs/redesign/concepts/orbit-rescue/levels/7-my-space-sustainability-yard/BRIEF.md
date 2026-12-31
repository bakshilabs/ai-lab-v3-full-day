# Level 7: My Space Sustainability Yard (creative exploration)

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 9 minutes for a child who wants it; the child leaves when ready. Port 9648.

## What this level is for

After a night of careful decisions, the child gets a sky of their own. There is nothing to get right. The child builds a yard in orbit round a small bright Earth: satellites in the child's colours, docks where robot helpers rest, stations that take old things apart and send new ones out, posts that watch. Things the child sets going keep going, and the child can ride along with any helper to see the yard from inside it.

The record: "Arrange fictional satellites, inspection docks, robot helpers and reuse stations around a stylised Earth. Watch simple orbit paths and add non-scored monitoring or clean-up activities. No realistic spacecraft operating instructions or precise orbital manoeuvre parameters are shown."

It gives no Discovery Points, no marks, no clock and no result, and it changes nothing in the recorded mission. It is built inside `creativeFrame()` of `../../../explorer/creative.js`, which saves after every change under `orbitrescue.creative.v1`, gives "Undo" and "Start again", and leaves at any moment. The invitation is `invite()` with the picture and sentence below and no challenge, because the record gives this game none.

## Place, camera, time and light

- **The child's own sky.** The level begins at the Orbit Table in morning light, with the door open and the room bright for the first time, and makes the dive into a sky that is the child's.
- **The Earth** is in the middle, 260 pixels across at 1280 by 720, stylised and friendly: bright seas, green and sand land, soft white cloud, a thin rim of air, and on its night side small peach lights. It turns once every 60 seconds.
- **Three lanes** go round it as three thin rings of light, tilted so that all three can be seen whole: low, middle and high. Each has eight places, marked by small pale beads.
- **The camera** is fixed while the child holds anything. Two still yellow arrow plates at the picture's lower corners turn the view round the Earth by an eighth of a turn each press, in a glide.
- **The light** is the child's: a small white Sun stands on the edge of the picture on a ring of its own, with a yellow handle, and can be dragged round to make day or night on the yard.

## The arrangement in the picture of 1280 by 530

- The Earth and its lanes: within 300 to 980 across and 40 to 440 down.
- **The kit tray** is a curved shelf of dark timber and glass along the bottom of the picture, from 150 to 1130 across and 450 to 525 down, like the table's rim carried into the sky. It has four drawers, each opened by its yellow tab of 64 pixels: satellites, stations, helpers and old things. An open drawer shows its pieces on yellow plates of 64 pixels.
- The turn arrows: at 60 and 1220 across, 480 down. The Sun's handle moves on a ring that keeps clear of the tray and of the top strip.
- The frame's "Undo" and "Start again" stand as small still yellow buttons at the left of Florence's band's tray; the shared leave button is at its right end.

## What can be placed

- **Satellites, six kinds:** a storm-watcher like Beacon, a ship-guide like Compass, a message-carrier like Postie, a star-gazer with a long tube, a garden-watcher with a wide green wing, and a ring-maker, which is three small ones that fly in a row. Each does one small visible thing as it flies: sends a line of light to the Earth, swings its dish, blinks to its neighbours.
- **Stations, three kinds:** the reuse station (an open frame with an arm and two berths), the inspection dock (a small pad with a lamp where helpers rest and fill up) and the monitoring post (a dish that sweeps a soft beam along its lane and raises a small flag of the child's on whatever it passes).
- **Helpers, three looks:** Pip as in the game; a long helper with a net; a round helper with three arms. All wear the child's flag.
- **Old things, three kinds:** a silent satellite with a bent wing, an old rocket part, and a small cloud of flecks. They tumble where they are put.

There is room for 24 things, one in each place. When the lanes are full, the drawers' pieces rock as toys and Florence says once that every place is taken (W-Y4).

## What the child does, step by step

1. **`invite`.** The shared invitation with its picture (below) and Florence's sentence (W-Y1).
2. **`dive`.** The table in morning light, then the dive. The sky starts with a little in it, so that there is something to do at once: Beacon on the middle lane, one reuse station on the high lane flying the child's flag, one Pip at an inspection dock on the low lane, and one silent satellite with a bent wing on the middle lane.
3. **`place`.** The child opens a drawer and drags a piece to a place on a lane. The empty places lift and their beads grow while a piece is held. The piece snaps in with its own sound and at once goes round with its lane. A click and then a click does the same.
4. **`change`.** A click on a placed thing opens a small fan of yellow plates round it: six colours (the flag's six), a turn of its emblem, and a plate that sends it back to the tray. The fan closes by a click elsewhere.
5. **`pace`.** Each lane has one yellow bead on it. Dragging the bead round the lane sets the lane's pace to one of three: slow, middle or quick. Everything on a lane keeps the same pace and the same direction, so nothing on a lane ever meets anything else.
6. **`job`.** A helper has a small yellow hook on it. Dragging from the hook draws a rope of light; letting go on an old thing sends the helper there. It flies over, matches the old thing's turning, takes hold, and tows it to the nearest reuse station, where the arm takes it in, lifts off a wing, and ten seconds later a new small satellite in the child's colour slides out onto the nearest empty place. If there is no reuse station, the helper brings the old thing down, and it makes a soft rose trail over the Earth's sea. Letting go on a station sends the helper there to rest. Letting go on a working satellite makes the helper fly once round it and take its photograph, which flies to the tray's edge and stays there as a small picture; the tray keeps the newest five.
7. **`ride`.** A helper also has a small yellow eye plate. A click on it puts the camera behind that helper for 12 seconds as it goes about its job, with the Earth below, and brings it back. A still yellow button [come back] ends the ride sooner.
8. **`sun`.** Dragging the Sun's handle turns day into night on the yard: wings go dark, lamps come on, the Earth's lights show.
9. **Leaving.** The shared leave button, or the round map button, at any moment. The world is already saved.

## What each change shows

Every change has a consequence that can be seen at once, as the record's rules for creative play ask. A monitoring post's flags appear on the things it passes. A reuse station with both berths full holds a small queue of helpers waiting at a distance. A cloud of flecks spreads slowly along its lane until a helper with a net is sent to it, and then gathers and is gone. A lane set to quick makes its satellites' lines of light to the Earth shorter and brighter. Nothing is counted and nothing is judged.

## The saved world

`orbitrescue.creative.v1` holds `{ lanes: [{ pace, places: [8 entries of null or { kind, colour, emblem }] } × 3], sun, view, photos }`. `read()` gives that object and `write()` builds the sky from it at once. Jobs in progress are not saved; on return, helpers are at rest. The world does not start from the child's mission, so `fromMission` is false and the question about replacing the world is never asked.

## The invitation's picture

`rewards/invite.jpg`, 800 by 450: the small bright Earth with three lanes, a dozen things on them in several colours, one helper towing an old satellite towards a reuse station, and the Sun low at the right, so that half the yard is in daylight and half shows its lamps.

## Raising the level here

- **Visual.** The friendliest picture in the game: a small, bright, toy-like Earth with real light on it, lanes as fine rings of light that mirror in the satellites' wings, and every placed thing doing its own small thing all the time. The first seconds are the first time the room is seen in daylight.
- **Interactive.** Everything is done on the things themselves: placing, colouring, setting a lane's pace by dragging its bead round it, giving a job by drawing a rope from a helper, dragging the Sun. A carried piece has a little weight and the lanes' places reach up for it.
- **Effects.** The snap of a piece joining its lane with a ripple round the ring; the rope of light; a helper matching an old thing's turning and taking hold; the reuse station's arm at work and the new satellite sliding out; the rose trail of a thing brought down; a monitoring post's beam and its small flags; the day and night line crossing the yard as the Sun is dragged.
- **Experience.** The pace drops on purpose: no clock, no figures, no questions, quiet music. The thing to tell a friend about is the ride: sitting behind a helper as it tows an old satellite across the child's own sky.
- **Sound and music.** The Yard's own quiet piece, slow and playful, with a music box, which never ends. Each kind of piece has its own placing note, and the pieces on a lane together make a soft chord that changes as the child adds to it. The helper's jets, the hold, the station's arm, the new satellite's small fanfare of three notes. Day and night have two slightly different backgrounds.

## The counts expected

None are checked for pace. `decisions` is whatever the child makes.

## The sample path for `play.mjs`

The invitation; the dive; three satellites placed on two lanes; one recoloured; a monitoring post placed; the middle lane set to quick; Pip sent to the silent satellite; the tow; the new satellite; a ride; the Sun dragged to night; "Undo" twice; leave; open again and find the world as it was left; "Start again" and its question. A second path, `--careless`, fills every place, drops pieces outside every lane, and gives ten jobs at once.

## Names for `?at=`

`invite`, `dive`, `start`, `drawer-open`, `held`, `placed`, `fan`, `pace`, `job-rope`, `tow`, `berth`, `new-one`, `down`, `ride`, `night`, `full`, `saved`.

## Finished when (each with a picture at both sizes)

1. All 24 places can be clicked with the real mouse at every one of the eight views, and none lies under the tray, an arrow or the top strip.
2. A full yard of 24 things still shows each thing whole and at least 40 pixels across.
3. Nothing in the yard is the yellow of a button except what can be pressed, and no helper's hook or eye plate is hidden by its own body.
4. Two things on one lane never touch at any pace, and a helper's flight never passes through anything.
5. A job is shown in four pictures: the rope, the hold, the berth, the new satellite.
6. Day and night are shown side by side.
7. The world is the same after leaving and opening again, and "Undo" takes back each of the last ten changes.
8. The discovery glass is hidden, and no figure, mark or clock is anywhere.

## The three things most likely to go wrong

1. Twenty-four moving things, each with its own small act, may be heavy on a machine without a graphics card. The classroom machines are fast; in the cloud the builder checks by states, and reduces nothing in the look.
2. A helper's flight between lanes must not look like a near miss. Helpers fly outside the lanes, above them, and come down only at their target.
3. The tilt of the lanes may hide far places behind the Earth. The eight views exist so that every place can be reached; the builder proves each.

## Words this level needs

W-Y1 to W-Y6, as listed in `../../WORDS-NEEDED.md`.
