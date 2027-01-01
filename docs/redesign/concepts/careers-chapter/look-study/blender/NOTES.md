# The Lantern Room made with Blender

This folder is a test. It shows the Lantern Room of Climate Resilience City built in Blender by script, so that it can be set beside the room that is built in code. The owner has since said "i prefer block people", so the block people are now the main version and the lifelike people are kept for comparison.

## The pictures

All of them are in `pictures/`. `lantern-d-sheet.jpg` shows them together, with the code-built picture first.

| File | What it shows |
| --- | --- |
| `lantern-d-block-1280.jpg` and `lantern-d-block-2560.jpg` | The room by day with block people. This is the main version, and `lantern-d-1280.jpg` is a copy of it. |
| `lantern-d-block-dusk-1280.jpg` | The same room at dusk with block people. |
| `lantern-d-web-1280.jpg` and `lantern-d-web-2560.jpg` | The same room running in a browser. |
| `lantern-d-day-1280.jpg`, `lantern-d-day-2560.jpg`, `lantern-d-dusk-1280.jpg`, `lantern-d-dusk-2560.jpg` | The room with lifelike people from Sketchfab. |
| `lantern-d-makehuman-day-1280.jpg` | The room with people made in MakeHuman, who have a skeleton and were posed at the joints. |

The folder `pictures/tries/` holds earlier attempts.

## What was built

The shell of the room, the town table, the houses outside, the rack of tinted glass, the map printer and the head of the spiral stair were made by script, because no free library had them. The bench, the lamps, the kettle, the cups, the thermos, the books, the notepads, the plants, the field glasses, the stool and the trees outside were downloaded from Poly Haven. The brick, roof tiles, plaster, wood and grass are photographs from Poly Haven. Everything that was downloaded is listed in `assets/LICENCES.md` with its page and its licence.

The daylight comes from a photographed sky and one sharp sun. The sun stands low, so the glazing bars throw shadows across the floor, the board and the table. There is no focus blur, no glow and no fog. A very slight tint of air is laid over the far land so that it meets the sky.

## The people

**Block people (the main version).** They follow the proportions in `town/folk.js`: boxes for the head, body, arms, legs and hands, square eyes, a small mouth and hair made of boxes. Each surface has one flat colour. In the first try they looked a little like toys placed in a photograph. These changes were made after that:

- They were made a little smaller, so that the rail and the table reach them at the height where they reach a real person.
- The edges of the boxes are slightly rounded, so that they catch the light.
- The colours are a little calmer, because the pure colours were stronger than anything else in the room.
- The surfaces have the faint uneven shine of painted wood, without any pattern or texture.
- The engineer's forearms cut through his vest, so his arms were moved forward and now fold in front of him.
- The boots stand exactly on the floor, and the sun that lights the floor also lights the people and makes their shadows.

They now sit in the room as painted wooden figures would. They match the white blocks of the town table especially well. A difference in style between them and the photographed surfaces can still be seen, and that is part of the choice. Their feet are mostly hidden behind the table from this camera, so contact shadows under the feet can hardly be judged here.

**Lifelike people from Sketchfab.** They look the most real. Each of them is one frozen shape without a skeleton, so they cannot move unless somebody adds one. They have between 200,000 and 320,000 faces each. They look like scans or likenesses of real people and their origin is not stated, so this should be checked before they are used in a product for children. Their licence asks for a credit. Printed letters on the helmet were covered and the colours of two garments were changed. Because they have no skeleton, they do not meet the request for bodies posed at the joints; the MakeHuman people do.

**MakeHuman people.** They have a skeleton, they can be posed, and they are free. Their arms were corrected to hang naturally. Their faces and clothes look plainer and more like an older computer game.

## Is it far better than the code-built picture?

For the room itself, yes. The two pictures were compared at full size. In the Blender picture the wood, cork, plaster, brass and leaves have real detail, the edges are sharp, and the sun and shadows make the room feel solid. The code-built picture is hazy and a white glow hides the middle of its table.

Some parts are still weaker than the rest. The sheets of tinted glass are too dark to be noticed. The trees outside are all copies of one tree. The far hills on the left look rough and pale. The houses are simple when seen close to. The town table is deliberately plain.

## How long the steps took

The Mac was shared with other Blender work, so the same picture took very different times. The shorter times are what the Mac does when it is free.

| Step | Time |
| --- | --- |
| Building the whole scene by script | About 4 to 10 seconds |
| One picture at 1280 by 720 | 43 seconds to 3 minutes, and once 12 minutes when the Mac was very busy |
| One picture at 2560 by 1440 | 3 to 6 minutes |
| Baking all the light for the browser | About 15 to 20 minutes |

These times do not include writing the scripts and trying things out, which was much the largest part of the work.

## The browser version

Baking means that Blender works out the light once and stores it in pictures, so that the browser only has to show them. `bake.py` does this and writes `out/lantern.glb`. `web/index.html` shows it with the three.js file that is already in the repository. That copy has no reader for this kind of file, so the page has a small reader of its own.

- `out/lantern.glb` is about 38 MB. About 17 MB of it is shape.
- The baked pictures inside it are: floor 2.5 MB, walls 2.0 MB, objects 2.6 MB, town table 4.0 MB, leaves 6.2 MB, water 0.9 MB, people 0.4 MB, and the view outside about 1.6 MB.
- The room has about 323,000 triangles, drawn in 24 pieces.
- On the owner's Mac it ran at 60 pictures a second at 1280 by 720 and at 2560 by 1440, with no page errors.

The browser version comes close to the Blender picture. These differences remain:

- The floor, the wood and the window glass do not reflect the room.
- The brass is a little flatter.
- The glass of the small lamps is dull, and the tinted glass nearly disappears.
- Thin dark lines show where some pieces of the ceiling meet.
- The light is fixed. If something moves, its shadow does not move with it. Anything that moves in the game needs live light or a small shadow of its own.
- The town outside is one curved picture. It looks right from near the camera position only, so the camera cannot walk to the window.

Only day was baked. Dusk would need a second set of pictures of about the same size.

## What Blender did well by script, without a window

- It built the same room every time from the same numbers, so changes were quick to try.
- It gave true light, soft shade and sharp surfaces that code in a browser cannot easily reach.
- It could load downloaded models and change their colours.

## What went badly

- When other Blender work was running, the graphics card ran out of memory. Several times the script stopped, and once Blender reported success although the picture was spoiled. `again.py` now starts again when that happens, and `build.py` checks each picture.
- Baking first gave a black table and black metal parts. The causes were found and repaired in `bake.py`.
- Posing people by script is slow, because every pose must be looked at in a picture.
- BlenderKit was opened late in the work. The add-on answered a search command without a window, but nothing was fetched from it, so it is not proved that it can be used by script.

## What this would cost for a level and for six games

These are estimates from one room, not measurements.

- One room like this needs roughly one day of work by a builder for the first version, most of it choosing objects, placing them and looking at pictures. A second room in the same game would take less, because the kit, the materials and the scripts exist.
- Baking adds about 20 minutes of the Mac's time for each room and each kind of light. Only one large job should run at a time.
- A level with one room, one light and block people would be about 25 to 40 MB as it stands. Shapes and pictures can be packed smaller, but this was not tried.
- Six games with about seven places each would be about 42 places. At this size that is between 1 and 1.7 GB in total, or about 175 to 280 MB for each game. That is too much for a classroom to load without packing the files smaller and sharing objects between places.
- Block people suit this way of working. They are light, they are already animated in the other games, and they need no licence.

## What could not be done or was not proved

- Nothing was tried on a Windows computer or an iPad.
- Nothing in the room has been made to respond to the child. Only the table water moves, and the view shifts a little with the mouse. The block people do not move yet.
- No picture has been taken of the people moving in baked light.
- The files were not packed smaller.
- The downloads came to a little more than the 400 MB that was allowed: the folder `assets/` holds about 490 MB on the disk, part of which is unpacked copies. Some downloaded files are not used in the pictures.

## How to make the pictures again

`python3 -I again.py build.py light=day size=1280 samples=600 to=pictures/lantern-d-block-1280.jpg` makes the main picture. Add `people=sketchfab` or `people=makehuman` for the other people, and use `light=dusk` for the evening. `python3 -I again.py bake.py light=day size=4096 samples=48` bakes the light. Run `licences.py` after `fetch.py`, because `fetch.py` writes the list of licences from the beginning.
