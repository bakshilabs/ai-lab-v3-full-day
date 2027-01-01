# The Signal Bench, built with Blender

## Second version: a block person in a lifelike room (31 December 2026)

The owner looked at both kinds of people and prefers block people. The main picture of this folder is therefore now Edie as a block person, in a room that is lit and textured like a photograph. The sections further down describe the first version and are kept as a record.

| Picture | What it is |
|---|---|
| `pictures/bench-d-block-1280.jpg` | The main picture, 1280 by 720, drawn by Cycles with up to 1000 samples |
| `pictures/bench-d-block-2560.jpg` | The main picture, 2560 by 1440, up to 1500 samples |
| `pictures/bench-d-realistic-draft-1280.jpg` | A record only: the lifelike Edie on her skeleton, a quick draft, not finished |
| `pictures/bench-d-1280-first.jpg`, `bench-d-2560-first.jpg` | The first version, with the wrong arms. `bench-d-1280.jpg` and `bench-d-2560.jpg` are still the same pictures |

### How the block Edie sits in the room

- `block.py` builds her from plain boxes in flat colours with no texture. The sizes of her head, face, hair and glasses come from the block Edie of `../m1.js`. Every box has a very small rounded edge, so that the sun draws a thin line of light along it.
- She is built on the bones of the lifelike figure, so she has a real person's size and pose beside the chair, the bench and the cup. Her upper arm comes down from the shoulder, turns at a box elbow, and her forearm lies along the cushion inside the band.
- The band, its places, the three pads, the cables and every other object keep their real cloth, metal and glass. She has the same sun, the same lamps and the same shadows as the room. Her hands are let down by the script until they touch the cushion and the bench.
- The lifelike cloth band is round and her forearm is a box, so the box is made just small enough to fit inside it.

### Why the arms of the first version were wrong

There was no arm of a real body in that picture. The forearm was a cone 0.93 metres long made by script, the sleeves were separate knitted tubes, the body was an oval cylinder, and only the head and the right hand came from the MakeHuman body. The sizes were stretched to match the layout of the code-built picture. For the second version the MakeHuman body was given its standard skeleton of 163 bones, with MPFB's own weights (`pose.py`), and the camera, the chair and the bench were moved to suit a forearm of the right length.

### Does she move?

The skeleton was set in three positions: at rest, with two fingers lifted, and with a wider smile and closed eyes. In each case every bone reached its place. The shapes for the last two were saved but were never drawn, because work on the lifelike Edie stopped. A block person has no skin to bend, so she can be moved by turning whole boxes. That has not been tried here.

### What changed in the light and the materials

- Low sun comes through a tall arched window that is out of the picture on the left. It throws the shape of the window and long shadows over the bench. The sky, the hanging lamps and a warm lamp behind her are the other lights.
- The bench top uses 4k pictures of oak with their own height and shine. The cushion, the linen and the band use 2k pictures with height. The bookshelves, plants, chair and cup use sharper versions of the same models.
- The town outside the windows is now a sharp photograph from the same Poly Haven place as the sky.
- The colours use Blender's AgX view with medium high contrast. There is no focus blur, haze or bloom.

### What still falls short

- The window glass outside is bright, so the town in it is pale.
- The upper part of the back wall is plain.
- The arm rests of the wheelchair were cut away, because they stood between her arm and the child, so only part of the chair can be read.
- The browser page still shows the first version, with the old Edie. It was left as it was on purpose. Do not run `build.py --web` without looking at the result, because the scene has changed.
- About 370 MB is now in `assets`, close to the limit of 400 MB.

### Times

Five other Blenders were running on the Mac at the same time, and its memory was almost full. Putting the scene together took a little over 3 minutes, the 1280 picture took a little over 3 minutes to draw, and the 2560 picture took about 13 minutes.
To draw the pictures again: `build.py -- --block --cached --finals`. The room is kept in `out/room.blend`, which `--cached` uses again.

This folder holds one test of a high-quality look for HealthTech Lab (game 20). It shows the same moment, from the same place, as the picture that was drawn by code. Nothing in this folder is part of a game, and nothing has been released.

## The pictures

| Picture | What it is | Size of the file |
|---|---|---|
| `pictures/bench-d-1280.jpg` | Drawn by Blender's Cycles, 1280 by 720, 768 samples | 0.34 MB |
| `pictures/bench-d-2560.jpg` | Drawn by Cycles, 2560 by 1440, 640 samples | 1.16 MB |
| `pictures/bench-d-web-1280.jpg` | The same scene drawn live in the browser, 1280 by 720 | 0.36 MB |
| `pictures/contact-sheet.jpg` | The code-built picture and these three, side by side | 1 MB or less |

There is no blur, haze or glow over any of the pictures. The only soft thing in them is the photograph of buildings outside the windows. The Signal Wall has a soft light round each ribbon, which is painted into the picture on the screen.

## What was built

The bench, the reading room, Edie, the band with its three pads, the cables, the Signal Wall and the robot hand are built by `build.py`. Most objects come from free libraries: the bookshelves, books, wheelchair, plants, chairs, tables, lamp, teacup, teapot, notebook, pencil and screwdriver are from Poly Haven, and the robot hand, the glass jars and the open sketchbook are from Sketchfab. The things that no library had were made by script: the bench boards, the cushion, the band, the pads, the cables, the Signal Wall, the hand's stand, the tray, the walls and the windows.

## Edie, honestly

Edie's head, neck and hand come from the MakeHuman body shapes, through the MPFB add-on. Her hair, brows, lashes, blouse and cardigan, and the colouring of her skin, were made by script. Her spectacles are from Poly Haven.

She reads as a kind older woman, and she did not look unsettling to the helper who built her. She is not as good as a character made by an artist. Her skin is a little smooth, her eyelids are a little heavy, and she looks more like a figure in a good animated film than a real person. Her sleeve and forearm are very large, because they were kept at the size of the first picture so that the band and its numbers stay easy to see. In the browser her hair is one solid shape and not single hairs, so it looks more like a cap, and her brows look coarse. These are the weakest parts of the browser picture.

Edie has only been made for this one pose. She has no skeleton that a game could move, so blinking, smiling, turning her head and moving her fingers are all unproved.

## How long each step took

These are times on the MacBook Pro. Other agents were using the graphics card at the same time during the later steps.

| Step | Time |
|---|---|
| Making the cloth, wood and brick pictures | 4 seconds |
| Making Edie | 3 seconds |
| Making the bench and its things | 12 seconds |
| Making the room | 37 seconds |
| Drawing the 1280 picture | 107 seconds (162 seconds with the building) |
| Drawing the 2560 picture | between 5 and 7 minutes with the building |
| Making the browser file, at 48 samples | about 3 to 4 minutes |
| Making the browser file, at 256 samples, as delivered | 17 minutes, with another Blender running |

## The browser file

- `out/bench.glb` is 88.8 MB. It has 1,693,524 triangles in 101 joined shapes.
- 25.4 MB of it is 98 pictures: colours, roughness, surface detail, two pictures of baked light (2048 and 1024 pixels wide) and one picture of the room for reflections. The other 63 MB is shapes.
- The browser drew 60 pictures a second, which is the most this screen allows. One picture took about 5 milliseconds, and between 3 and 10 milliseconds on other runs. The page was ready after 1 to 3 seconds from the disk. There were no page errors.
- The light is worked out once by Cycles and stored in the file, so soft shadows and light that bounces from wall to wall cost the browser nothing.

A file of 88.8 MB is too big for a game on the internet. The file was not made smaller, because the time went on the look. The plain ways to do it are to store the shapes with whole numbers in place of long decimals, to use a model with fewer corners for the bolts in the jars (about 200,000 triangles are bolts), and to leave out what the child cannot see. A size of 15 to 25 MB seems likely, but that is an estimate and nobody has tried it.

## How close the browser comes to Cycles

The browser picture has the same place, the same light and the same materials, and it is as crisp. These things are worse in it:

- The wood of the bench shines less, and it has lost the soft reflection of the window at the lower right.
- The inner edge of the tray is black. The light was not stored correctly on those thin pieces of wood.
- The bolts and the brass are duller.
- The pages of the sketchbook are slightly blotchy, and the edges of the pages have small dark marks.
- Edie's hair and brows are simpler, as described above.

In all three pictures the pencil looks as if it floats a little above the sketchbook.

## What worked when Blender was driven by script

- Blender 5.3.1 ran without a window for the whole job, and it used the Mac's graphics card.
- Models from Poly Haven and Sketchfab came in without trouble and kept their materials.
- The MPFB add-on worked when it was loaded for one run from this folder. Nothing was installed in the owner's Blender and no setting was changed.
- Joining 3,000 objects by material, baking the light and writing the browser file could all be done by script (`web_export.py`).

## What did not work well

- When the graphics card was short of memory, Cycles left a shape black without stopping. In one run Edie's eyes came out dark, probably for this reason. The script now looks for black shapes and bakes them again.
- Blender draws both sides of every surface and a browser draws only the front, so shapes that were inside out vanished or went black. The script now turns them round.
- Clothes and hair are the hard part. A library cardigan hangs with its arms down, and fitting it to a seated woman with one arm on a bench needs a person or a cloth simulation.
- The MakeHuman file site refused the download of its clothes and hair, so they were not used. See the end of this page.

## Libraries that were searched for Edie

**Sketchfab.** The search was limited to models that can be downloaded under CC0 or CC Attribution. No well-made older woman was found. The nearest, "Cartoon Old Woman", has a rough shape, is posed for a walking frame and came apart when it was opened, so it was not used.

**BlenderKit.** Its free catalogue was searched through its public search address. It has no older woman. It has two free cardigans ("Knit Cardigan" by Ken Xie and "Unisex Cardigan Design" by Wearable3D), and both hang empty with their arms down. Nothing was downloaded from BlenderKit and the add-on was not run, so it is not known whether the add-on works by script without a window. Most of its free items have the "royalty free" licence and not CC0. Before any of them is used, someone should read whether that licence allows the model's file to sit in a public repository or on a public website, because a browser game hands its files to everyone who opens it.

## Credits that must be shown if this scene is ever published

Three models have the Creative Commons Attribution licence, which asks for the maker's name to be shown: "Robotic Hand" by SeanNicolas, "Glass jar" by pranavchavan0937 and "Open Sketchbook" by Horrd. Every file, with its page and its licence, is in `assets/LICENCES.md`.

## What this would cost for a level and for six games

These are estimates from one still scene, so they are uncertain.

- **For one level:** a new place like this one takes an agent roughly half a day to a day, once the scripts here are reused. Every test picture takes one to three minutes, and every new bake takes four to seventeen minutes. Each person who moves needs a skeleton, clothes that bend and a face that can change, and that work has not been tried. It could take as long as the place itself.
- **Moving things:** stored light belongs to things that stay still. Anything that the child moves, such as a pad, a cable or Edie's arm, needs live light and a live shadow as well, and must still match the rest of the picture. This has not been tried.
- **For six games:** each game has five mini-games, a final challenge and creative play. If each game used three or four places, that would be about twenty places and perhaps ten to fifteen people. At 15 to 25 MB for each place, one game would be about 50 to 100 MB. That is heavy for a classroom where forty children open it at the same time.
- **Only one or two agents can use the Mac's graphics card at once.** With two or three Blenders running, the work became about three times slower.

## What is not proved

- Whether Edie or any other person can move well.
- Whether things that move can match the stored light.
- How the page runs on a school's Windows computer. It was measured only on this Mac.
- How small the file can be made without harming the look.

## Clothes and hair that the owner could download

The MakeHuman project offers free packs that would give Edie real clothes and hair. Its site refused a download by script, so nothing more was asked of it. The owner could open these pages in a browser and save the packs into `blender-bench/assets/makehuman/`.

| Pack | Page | Size | Licence | What is useful in it |
|---|---|---|---|---|
| `shirts02` | https://static.makehumancommunity.org/assets/assetpacks/shirts02.html | 167 MB | CC Attribution | A knitted sweater, a long cardigan and an older woman's sweater |
| `hair01` | https://static.makehumancommunity.org/assets/assetpacks/hair01.html | 217 MB | CC0 | A hair bun and a braided bun |
| `glasses01` | https://static.makehumancommunity.org/assets/assetpacks/glasses01.html | not checked | CC0 | Spectacles |
| `makehuman_system_assets` | https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html | 267 MB | CC0 | Skins of older people, eyes, brows and lashes |

## How to run it again

`people.py` makes Edie's body shape, `build.py -- --render=1280` and `build.py -- --render=2560` draw the pictures, `build.py -- --web --samples=256` makes the browser file, and `web/shoot.mjs` opens the page on port 7272, takes the picture and measures the speed. This folder uses about 330 MB of the disk, of which 191 MB is downloaded files, and none of it has been committed. The `scratch` folder holds working files that nothing depends on.
