# Orbit Rescue in Blender: the Lookout and the satellite in orbit

## What was built

There are two scenes, each made by a script, so either can be drawn again from any side or changed.

- **The Lookout at night** is made by `room.py`. Rafael and his colleague Farah stand at the round table. A lit globe of the real Earth stands on the table, with two paths of light, one pink band of light and three small craft, two of which have a ring round them. A brass telescope stands at the tall window, and the moon shines on the sea outside.
- **In orbit** is made by `orbit.py`. The satellite Herald hangs over the real edge of night above the eastern Mediterranean, with a small torn piece of an old panel nearby.

The pictures are `pictures/lookout-d-block-1280.jpg`, `pictures/lookout-d-block-2560.jpg`, `pictures/orbit-d-1280.jpg` and `pictures/orbit-d-2560.jpg`.

## What was ready-made and what was scripted

The telescope, the desk lamps, the brass model of the heavens, the chair, the cabinets, the radio, the kettle, the tea set, the binoculars, the notebooks and the plants are downloaded models. The wood, the floor and the rock are downloaded photographs of real surfaces. The Earth, its clouds and its city lights are NASA photographs. The clouds were photographed on one real day, 20 April 2024.

The room itself, the round table and its chart, the rug, the globe's stand, the paths, the hanging lamps, the books, the window, the coast, the two people, the whole of Herald and the piece of debris were scripted. Herald was scripted because the downloaded satellite had less detail than a close picture needs. `assets/LICENCES.md` lists every file, its author, its page and its licence, and says which ones are used. The telescope, the desk lamps and the brass model need their authors named wherever the picture or a game made from it is shown.

## How the block people sit in the realistic room

They are plain boxes in flat colours with no texture, in the proportions of the people in the earlier games, and they bend only where two boxes meet. Each edge is rounded by about one centimetre, which is enough to catch a line of light.

They sit well in the room for three reasons. They are lit by the same lamps, moon and table as everything else. They cast real shadows, and their colours show in the polish of the table. Their flat colours also make them the easiest things to find in a picture that is full of detail, which helps a child. They look like well-made wooden or plastic figures in a real room, and not like unfinished people. Faces this simple stay friendly at night, where a realistic face can easily look strange.

Two things need care. A hand made of boxes is clear only when it is seen from the side, so a pose must be planned for the camera. A person also needs a plain area behind the head, because bookshelves behind a flat face compete with it.

## Times and sizes

- The orbit picture took about 2 minutes at 2560 by 1440 on the graphics card, and about 7 minutes on the processor.
- The room took about 4 and a half minutes on the graphics card, and about 14 minutes on the processor. These times were measured while other builders were also using the computer.
- The pictures are between 250 and 340 KB at 1280 wide, and about 1 MB at 2560 wide. Each 1280 picture is the large one made smaller.
- The downloads are 451 MB, which is above the limit of about 400 MB. About 200 MB of that is not used: two realistic people, one tree, a satellite and a rock. Nothing was deleted, because deleting was not allowed.

## The check for missing light

Other builders found that the graphics card can run out of memory and leave squares of a picture without light. One of the runs here did stop with that error, but it was not one of the final pictures. To be sure, both final pictures were drawn a second time on the processor and compared square by square. The largest difference in any square was less than 1 per cent of full brightness, so no light is missing. The pictures from the graphics card were kept, because the processor draws a few tiny black squares where two pieces of the window bars meet.

## The version for a web page

The light of the room was worked out and stored in pictures, and everything is joined in `out/lookout.glb`, which is 36 MB. The page that draws it is `web/index.html`, and `web/shoot.mjs` takes its picture. **Nobody has seen this page yet.** The computer's safety check refused the command that opens it, so `pictures/lookout-d-web-1280.jpg` does not exist, and it is not known whether the page works or how fast it runs.

## What a level would cost

These are estimates from this one piece of work. A new room of this quality takes roughly half a day of scripting and trial pictures, because the shapes, the materials, the people and the lamps can now be used again. Storing its light takes about 10 minutes when the graphics card is free. Each room would add about 35 MB to the game before any shrinking, and that should come down to about 10 MB if the pictures and shapes are packed. Things that move need their own stored light or live light, so each moving thing adds work. The orbit view would be drawn live in a game, with the same NASA pictures at a smaller size.

## What falls short

- The coast on the right of the window is almost black.
- The rows of dark and light cells on Herald's panels vary a little more than they would on a real satellite.
- In the orbit picture the sun's disc is drawn lower than the direction its light comes from, so that it can stand close to the edge of the Earth. The front of Herald also has an extra light, without which it would be dark.
- The star shape round the sun is added for effect.
- The globe shows both day and night, but the night side with its city lights is mostly turned away from the camera.
- Farah's raised hand is partly behind a path of light.
