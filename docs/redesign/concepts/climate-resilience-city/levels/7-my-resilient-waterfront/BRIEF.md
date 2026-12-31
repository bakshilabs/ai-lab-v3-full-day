# Level 7: My Resilient Waterfront

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. About 9 minutes, free. Port 9648.

## What this level is for

The Old Timber Wharf is an empty stretch of river bank. The town has asked its newest designer what it should become. The child paints, plants and builds it as they like, changes the weather, and may watch a short flow of water over it. Nothing is counted, nothing can fail and nothing is asked.

The record: "Freely design a riverfront with parks, wetlands, paths, rain gardens, public spaces and buildings. Change weather and watch an optional short water-flow simulation. Include undo/reset and no points, failure score or compulsory flood target."

It has no discoveries, no result lines, no ticks and no crosses. The discovery glass is hidden. It never touches the recorded town, the Twin or the rewards.

## Place, camera, time and light

The real Old Timber Wharf at full size: a strip of bank 16 squares long and 5 deep, with the River Wend along its near edge, Town Bridge at its left end, Marsh Side's houses behind it and the harbour opening at its right. The camera is on the river, 2 metres above the water, looking at the bank, so the child sees the waterfront as someone in a rowing boat would. It can be slid left and right along the river with two round yellow arrow buttons at the left and right edges of the picture, in five stops. Small block people walk, sit, fish and push prams on whatever the child builds, and a heron visits wetlands.

The light is the weather the child sets.

## The arrangement in the picture of 1280 by 524

- **The bank** takes the whole picture from 110 down to 500, with the river in the lowest 90 pixels.
- **The palette** is a rack of twelve things on a floating pontoon along the bottom of the picture, 150 to 1130 across and 440 to 512 down, each on a yellow plate 76 by 60: grass, flower meadow, wetland, rain garden, path, permeable square, trees, pond, a bench and lamp, a playground, a cafe with a terrace, a boat house. When something is held, the pontoon sinks out of the way.
- **The weather** is four round yellow buttons at the top right, 1000 to 1240 across and 20 to 76 down, with pictures: sun, shower, storm, high tide.
- **The frame's buttons**, from `creativeFrame()` of the shared Explorer code, are in Florence's band: undo, start again (asked once before it acts), and leave. The band also holds [let the water flow], small and still.
- There is no side column.

## How it plays

1. **The invitation.** `invite()` shows the empty wharf with one sentence (W-C1) and its two buttons. A child who comes back finds their waterfront as they left it.
2. **Painting ground.** Grass, flower meadow, wetland, path and permeable square are painted: the child presses on the bank and drags, and the ground changes under the pointer, square by square, with soft edges where two kinds meet. Wetland sinks a little and fills with reeds and a shine of water.
3. **Planting and building.** Trees are brushed on. The rain garden, pond, bench, playground, cafe and boat house are set down; held, each shows a soft white outline where it will stand, and it settles with a small bounce. Buildings may stand anywhere, including low by the water.
4. **Lifting.** A click on anything placed lifts it back to the pointer. Dragged to the pontoon, it is put away.
5. **Weather.** A weather button changes the sky, the light and the river in two seconds. In a shower the ground darkens and rings spread on ponds. In a storm the river rises, rain drives, lamps come on. At high tide the river climbs the bank with no rain.
6. **[let the water flow].** For 12 seconds the same water model that runs the Twin runs on this strip with the weather that is set. Water gathers on paving, soaks into gardens and meadow, fills the wetland and pond, and lies where the ground is low. People step round puddles or put up umbrellas; a cafe by the water takes its chairs in, and its floor is wet if the water reaches it. Then it drains. Florence says nothing about whether this is good. Once, the first time, she states one fact about what the water did (W-C2, chosen from four: it soaked in, it was stored, it ran off the paving, it reached a building).
7. **Florence** is quiet. She has one sentence when the level opens (W-C3) and one when the child leaves (W-C4).
8. **Leaving.** The frame's leave button saves and returns to the map, or to the closing if the child came from the final challenge.

## Raising the level here

- **Visual.** The waterfront is seen from the water, at eye height, with reflections of everything the child builds lying in the river in front of it and moving with the ripples. Each weather is a whole look: gold sun with dragonflies; a silver shower; a dark storm with lamps; a still, bright, high tide with the bank's reflection climbing the wall.
- **The feel of the main action.** Painting ground is like dragging a wet brush: the new ground spreads a little behind the pointer and its edge softens. Trees pop up under a brush stroke. Set-down things have weight and bounce.
- **Effects.** Reflections. Reeds leaning with the wind of the chosen weather. Rings on water in rain. In a flow, water visibly sinking into a rain garden and standing on a paved square beside it. People answering what is built within a few seconds: a bench is sat on, a playground is played in, a path is walked.
- **The moment.** Turning the weather to storm and watching the child's own wetland fill while their own cafe stays dry, or not.
- **Sound and music.** The quiet creative piece, which gains an instrument in sun and loses one in rain. The river's lap against the bank, always. Each ground has its brush sound, and each thing its set-down sound, as in level 3. Weather changes the background: birds and voices; rain on water; wind and far thunder; the slow slap of a high tide. Children's laughter, small and far, from a playground.

## What each choice changes

Only the child's own wharf, kept under `climatecity.creative.v1` through the shared frame, which saves after every change. On the map the Old Timber Wharf's plate shows a small picture of it.

## How the child tries again

Undo steps back one change at a time, to at least 30 changes. Start again empties the wharf after one question. Nothing is lost by leaving.

## The record

`climatecity.creative.v1: { ground: [...80 squares], things: [{ kind, x, y }], weather }`, through `creativeFrame()`.

## The counts expected

`decisions` is whatever the child makes. `firstAction` within 20 seconds of the invitation's button. Nothing waits.

## The sample path for `play.mjs`

The invitation; a stroke of wetland by the water; a stroke of path; trees; a rain garden; a cafe on the low ground; a bench; shower; [let the water flow]; undo twice; storm; [let the water flow]; the right arrow twice; leave; come back, and find it as it was.

## Names for `?at=`

`invite`, `empty`, `paint`, `held`, `built` (a ready-made full waterfront), `shower`, `storm`, `tide`, `flow`, `flow-cafe-wet`, `stop-5`, `start-again-ask`.

## Finished when (each with a picture at both sizes)

1. The ready-made waterfront in each of the four weathers is a picture a child would want to have made, with reflections in the river.
2. A stroke of paint is seen half way, with the ground changing under the pointer.
3. People are using at least three kinds of thing the child placed.
4. A flow shows water sinking into a rain garden and standing on paving in the same picture.
5. No figure, tick, cross, count or judgement is anywhere on the screen.
6. Undo, start again and leave work, and a saved waterfront returns after the page is loaded again.
7. With the pontoon up, no plate lies over the arrow buttons or the band.
8. `mouse.mjs` paints, plants, sets, lifts and puts away with the real mouse.

## The three things most likely to go wrong

1. Eighty squares seen from the water may hide the back rows. The bank rises one step at its third row, like a low terrace, so every row is seen.
2. The flow could look like a test. It has no result, and Florence states one fact once and then nothing.
3. Speed with many things placed. The builder tries sixty things and all four weathers and writes the result in `NOTES.md`.
