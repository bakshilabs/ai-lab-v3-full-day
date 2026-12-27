# Level 7: Mars Base Studio (creative exploration)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W193 to W204 are in `../../WORDS-NEEDED.md`. About 9 minutes, and the child may leave at any moment. Port 9447.

## What this level is for

Part 2's approved direction: "Build freely with connected habitat modules, visual customisation, sensor indicators and utilities; simulate water, lights and temperature without mandatory failures or repairs. Optional: create a habitat with a backup for one system." After an hour of careful looking, the child plays. Nothing here is asked, marked, counted or recorded for the mission. There are no discoveries, no badge and no way to do it wrongly. The discovery glass is hidden.

The game's own lesson is still quietly in it: a room has light, water and warmth only when something joins it to a source, and the child can see that by switching things on.

## Place, camera, time and light

A clear, bright morning on the open plain west of the base. The base and the cliff stand small in the background at the right, with the child's stripe and flag, so that the child knows where they are. The camera stands on a low rise and looks north-east across the building ground from about thirty degrees above the horizon, which is lower than the usual high view of a building game, so that modules are seen from the side as well as from above and people in them can be seen through their windows. The camera does not move. A lever turns day to night, with the two moons and stars.

## Who is there

Idris and Scoot are on the building ground from the start. As the habitat grows, Emeka, Mei with Gerald, and Commander Noor walk over from the base and move in: they walk through the joined modules, sit in a dome, look out of the lookout and wave. They are toys in this level. Each is about 70 pixels tall.

## The ground and the pieces

The building ground is a grid of 8 pads across and 5 deep, marked by pale stones at their corners. A piece dragged from the catalogue shows a yellow ring on each pad where it can stand. Two pieces on pads side by side join themselves with a short tube. The child can place at most 30 pieces.

**Rooms** (eight kinds): a dome room, a bunk room, a garden dome, a water room, a workshop, a lookout tower two rooms high, a corridor tube and an airlock.

**Sources** (four kinds): solar panels, which give power by day; a battery, which stores power for the night when it is joined to solar panels; an ice melter, which gives water; and a heater, which gives warmth.

**A sensor lamp**, which can be put on any room. It carries three small shapes, a star, a drop and a triangle, and each is lit when that room has power, water or warmth.

**Paint:** six stripe colours and four flags, the same as in the opening with one more colour, sand. A click on a colour and then on a room paints that room.

**How things flow (`hab/studio-model.js`).** A source feeds every room that is joined to it through any run of joined pieces. Nothing else is needed: the child lays no pipes by hand. When a system is switched on, a line of its colour and shape runs along the floors of the rooms it reaches.

## The switches

Four levers stand on a control post: lights, water, heat, and day or night. With lights on, every room joined to solar panels by day, or to a battery by night, lights its windows. With water on, every room joined to an ice melter shows the blue line, a tap runs in the water room and the plants in a garden dome stand up. With heat on, every room joined to a heater glows warm, and at night its windows are clear while an unjoined room's windows frost over. A room that is not reached simply stays dark, dry or frosted. No alarm sounds, nothing is called a fault, and nobody is uncomfortable: people stroll to a lit room.

A click on a source switches that one source off or on, with a soft clunk. This is how the child can see what a backup does.

## The idea card

One paper card is pinned to the control post. It carries Commander Noor's idea in one sentence (W196): a habitat with a backup for one system. It is an invitation only. If the child builds two sources of one kind that both reach the same rooms, switches one off, and the rooms stay served, Idris throws both arms up and Noor's bubble says one glad sentence (W197). Nothing is recorded and no mark is given. The card can be taken down with a click and put back from the catalogue's last page.

## The arrangement of the screen at 1280 by 720

- **The catalogue** is a paper book standing in the scene at the left, from 20 to 230 across and 90 to 540 down. Three round yellow picture tabs at its top choose its page: rooms, sources with the sensor lamp, and paint. The page's pieces are yellow-ringed pictures of 84 pixels in two columns. This is more than three pressable things on one screen, which the clutter rule allows here because choosing among them is the whole activity; none of them has the turning outline.
- **The building ground** fills the picture from 250 to 1020 across.
- **The idea card** is from 1040 to 1250 across and 100 to 300 down.
- **The control post** with its four levers is from 1040 to 1250 across and 330 to 540 down. Each lever is 44 pixels wide with a picture above it and a yellow ring.
- **Florence's band** has, at the left of its tray, the still yellow buttons "Undo" and "Clear my habitat", and at the right end "I have finished". Florence's face is there and she says little.
- The top left 220 by 80 pixels holds only the round map button.

## Step by step

1. **The invitation.** The child arrives from the base view by the builder's table beside the rover. One dome room in the child's stripe, with the child's flag, already stands in the middle of the ground, with Idris beside it. One page (W193) says that this ground is the child's own, that there is nothing to mend here, and that "I have finished" is there whenever they want it. A second page to try (W194) asks the child to drag one room beside the dome, with "Show me".
2. **The child builds,** in any way and for as long as they like. Florence's one quiet sentence (W195) stays in the band. A piece is placed by a drag, or by a click on it and a click on a pad. A placed piece is moved by a drag and taken away by dragging it back to the catalogue, or by a click on it and a click on the small "Take away" button that then stands beside it.
3. **Florence speaks only when asked.** A click on a room makes her say one sentence about what reaches it (forms W198 to W201: it has everything that is switched on; it is not joined to a source of one kind; no source of that kind has been built yet; the lever is off). She never suggests what to build.
4. **Leaving.** "I have finished" asks nothing and leads to the closing. The round map button leaves at any moment. Either way the habitat is saved.

## Saving, undoing and clearing

Every change is saved at once on the device under `marsbase.studio.v1`, apart from the mission's record and from the discoveries. "Undo" takes back the last change, and up to twenty changes in turn. "Clear my habitat" asks once, on a small paper slip with two yellow buttons (W202 to W204), and then leaves the first dome only. It clears nothing else in the game. When the child comes back, the habitat is as they left it, at the hour and with the levers as they left them.

Part 2 asks that a finished mission offers "Continue Creating", "Replay Mission" and "My Discoveries", and that replaying the mission keeps the earlier creative world unless the child chooses to replace it. This level keeps its world under its own key so that this can be done. Until a shared part exists, the joined game shows the three choices itself, as section 6 of the direction and section 3 of `BUILDER-RULES.md` say: "Continue Creating" opens this level with the saved habitat, and "Replay Mission" never clears it. "Start a new game" on the base view does not clear the studio.

## The record

The mission's record gains only `studio: { opened: true }`. The saved habitat is `{ v: 1, pieces: [ { kind, col, row, colour } ... ], lamps: [ ... ], flag, levers: { lights, water, heat, night }, off: [ sources switched off ], card: true or false }`. A ready-made habitat for pictures, `?studio=sample`, has fourteen pieces in an L shape with two solar arrays, one battery, one ice melter, one heater, a garden dome and a lookout tower.

## Sounds

A bright, open air. Each piece lands with a soft thump and a seat; a join gives a small click. Each lever has its own clunk, and its system's note joins a chord, as in the base, so that a fully served habitat hums the same warm chord. People's footsteps ring differently in a tube and in a dome. The calm music of the base view plays quietly.

## The counts expected

No press is needed here at all except the page's "Next" and "I have finished". First action within 20 seconds.

## The sample path for `play.mjs`

Turn the page; drag a bunk room beside the dome; place solar panels, a battery, an ice melter and a heater, each joined; paint one room; put a sensor lamp on the bunk room; pull the four levers one at a time, with a picture after each; place a second solar array, switch the first off, and picture the idea card's answer; undo three times; clear and confirm; leave and come back with `?studio=sample`; press "I have finished". A second path, `--careless`, drops pieces off the ground, onto the catalogue, onto the control post and onto a pad that is taken, and clicks every lever twenty times.

## Names for `?at=`

`invite`, `first-piece`, `empty`, `sample`, `sample-lights`, `sample-water`, `sample-heat`, `sample-night`, `unjoined`, `backup`, `clear-ask`, `paint`, `full` (30 pieces).

## Finished when

- `model-check.mjs` proves, for the sample habitat and for ten other arrangements, which rooms each system reaches by day and by night, with each source on and off.
- With every lever on, a joined room and an unjoined room can be told apart at a glance by day and by night, and the sensor lamp's three shapes agree with what the room shows.
- A piece dropped anywhere that is not a free pad returns to the catalogue with a soft sound, and nothing is ever lost or stuck.
- Thirty pieces draw without the picture slowing, and the people still find their way through them.
- Leaving by either way and coming back shows the same habitat, hour and levers.
- No picture shows a mark, a tick, a count, the discovery glass or the turning outline on anything but the page's button.
- Nothing calls an unjoined room a fault, and no alarm lamp exists in this level.
- The catalogue, the idea card and the control post cover no pad at either size.

## The three things most likely to go wrong

1. The habitat looks like counters on a board. Keep the camera low enough that walls, windows and people inside can be seen, and let every room have its lit inside when lights are on.
2. The flows cannot be read. Draw each system's line along the floors only while its lever is on, and let it grow outwards from the source over one second, so that the child sees where it comes from.
3. The child is afraid of spoiling something. "Undo" must answer every change, and the first page must say that nothing here can go wrong.
