# The reef, built with Blender

This folder is one test of a high-quality look for Ocean Robotics Lab. It is not a level and nothing in it can be played. The page `pictures/sheet.jpg` shows the earlier picture made by code at the top left, the Blender picture at 1280 and at 2560 wide, and the browser version at the bottom right.

## What was built

The scene shows a coral-red underwater robot on an orange tether above a reef, from the same camera as the sample `lamps.jpg`. The layout follows that sample loosely: the robot is at the same side, and the table coral, the branching coral and the brain corals stand where a child would look first. Two things differ on purpose. The scene is in bright daylight and not in dark water, because the brief asked for sunlight on the sand. There is no band for Florence, so the picture fills the whole screen.

Almost everything in it was downloaded, as the owner asked. The corals are museum scans from the Smithsonian and models from Sketchfab. The rocks, stones and sand are from Poly Haven. The robot and the fish are from Sketchfab. The scripts made only what no library had: the lamps with their glass, the tether, the water, the moving net of sunlight, the rays far off, the colours of living coral (museum corals are white), and the worn paint.

## Is it far better than the picture made by code?

Yes, clearly. At full size the polyps on the coral, the scales on the fish, the chips in the paint and the grains of the sand can all be seen, and every near thing is sharp. There is no focus blur, no glow and no haze over the foreground. The sunlight makes real patterns on the sand and the coral, and each stone has a shadow where it touches the ground.

Four things are still weaker than they could be.

- The robot's lamps are lit, but in bright daylight their light on the reef can hardly be seen. A darker, deeper scene would show it.
- The robot is a real research vehicle and not the small friendly robot in the direction. It has a working arm and a busier front. A designer would have to change it or have one made.
- The surface of the water has a fine, slightly papery pattern when it is looked at closely.
- The net of sunlight is a picture that is projected through the water. It is not light that was traced through real waves.

## The browser version

`web/index.html` shows `out/reef.glb` with the local copy of three.js. Cycles worked out the soft light and the shadows once, and they are stored in the file. The page then adds the moving net of sunlight, the shine and the tint of distance. It uses no blur and no glow.

It keeps most of the look. These faults can be seen: small and middle-sized corals have lost fine detail, the olive brain coral in the middle distance looks melted, the boulder beside the middle of the picture is speckled, the lamps are flat white discs without their glass, and the colours are a little paler than in the Blender picture.

| What | Size |
|---|---|
| `out/reef.glb` | 42.9 MB, or about 30 MB when it is sent compressed |
| Shapes inside it | 30.8 MB, 712,000 triangles |
| Pictures inside it | 12.0 MB, 78 pictures, most of them 512 wide |
| Draw calls | 49 |
| Triangles drawn, with the sea floor | 848,000 |

The page drew between 47 and 60 pictures a second on this Mac at 1280 by 720, and 60 is the most the screen allows. One measurement, taken while other Blender programs were using the graphics card, gave 16 with a lighter version of the file. The page had no errors. It has not been tried on a classroom Windows computer or on an iPad.

## How long each step took

The Mac was shared with up to five other Blender programs, so these times are longer than they would be on a free machine.

| Step | Time |
|---|---|
| Building the whole scene by script | 9 seconds on a free machine, up to 51 seconds on a busy one |
| A 1280 picture on the graphics card with nothing else running (earlier, simpler version) | 53 seconds |
| The final 2560 picture, 128 samples, on the processor | about 29 minutes |
| The final 1280 picture | made by shrinking the 2560 picture, so each dot has four times the samples |
| Thinning, baking the light and writing the .glb, on the processor | 25 minutes |
| Opening the browser page | 1 to 2 seconds from this Mac's own disk |

## What worked when Blender was driven by a script

- Everything can be done without opening a window: loading models, placing hundreds of things, materials, lights, rendering, thinning and baking. The same script gives the same scene each time.
- Scanned corals and rocks bring a level of detail that code-built shapes did not reach.
- Trying the colours on a stored picture with its full range of light takes seconds, so the scene does not have to be rendered again for that.

## What did not work

- The graphics card ran out of memory when other programs used it. Blender did not stop. It finished the picture and left the sunlight out of square parts of it. The final picture was therefore made on the processor, which is slower and always complete. Only one Blender at a time should use the graphics card.
- Blender's own .glb export was not used, because it writes larger numbers than this page needs. `bake.py` writes the file itself, and the page has its own small reader and its own materials. Other programs that open .glb files may not show the baked light.
- Downloaded models do not match each other. Sizes, directions, colours and materials all had to be corrected by script, and this took more work than placing them.
- BlenderKit could not be used. The add-on loads without a window and is signed in, but its search needs a helper program that did not start, and it answered "Cannot search, Client is not accessible". Nothing was downloaded from it.

## What a level and six games would cost this way

This is an estimate from one still scene, and it is not proved.

- The first good scene of a new place would take a builder about one working day, most of it spent finding models, matching them and looking at test pictures.
- A level needs more than a view. Things must move, answer the pointer and change. Light that is baked stays still, so anything that moves far needs its own simpler light. One level could take two to three days.
- Six games with five mini-games and a final challenge each are thirty-six levels. If each game has one main place that its levels share, the places might take two weeks and the levels several months of builder time. Several builders can work at once only if they take turns with the graphics card.
- At 30 to 43 MB a place, downloads would be far larger than in the present games. Sharing each coral between its copies, and compressing the shapes and pictures with the usual tools, should bring a place down to about 10 to 15 MB. That has not been tried.

A cheaper way is to use the finished Blender picture itself as a still background and to add only the moving things in the browser. It would look like the best picture here, but the camera could not move.

## Models behind a sign-in

The robot, all the fish and the soft corals came from Sketchfab, which needs an account to download. The owner's account was used, and only models marked CC0 or CC Attribution were taken. Models that are sold, or that are marked for no commercial use or no changes, were left alone, and no list of them was made. A small friendly robot like the one in the direction was not found among the free ones that were looked at.

## Who made the models

The full lists, with the page and licence of each file, are in `assets/LICENCES.md`, `assets/LICENCES-MODELS.md` and `assets/LICENCES-SKETCHFAB.md`. The downloads are about 255 MB in all.

If this scene were published, these makers would have to be named, because their models are marked CC Attribution. Their colours and scale were changed, and the printed marks were removed from the robot.

- "Doc Ricketts ROV" by MBARI
- "Pocillopora meandrina" by thehydrous
- "Fan Coral Med" by Valery.Li
- "Soft Coral Set" by Kanna-Nakajima
- "blue powder tang" by Major
- "Tropical Fish Acanthurus Xanthopterus" by mRiot
- "Clownfish" by kenchoo
- "coral fish" by polyplant3d

The Smithsonian corals and everything from Poly Haven are CC0 and need no credit. Six museum scans whose licence could not be confirmed are in the folder but are not used in any picture: favia, cylindrica, cactus, linckia, tridacna and xestospongia. An underwater vehicle by Open Robotics was also downloaded and is not used.

## The files

| File | What it does |
|---|---|
| `fetch.py`, `fetch-museum.py`, `fetch-sketchfab.py` | Download the models and write the licence lists. The Sketchfab script reads the sign-in from the owner's own file and does not store it. |
| `prep.py`, `prep2.py` | Clean the models and store them ready for use. |
| `build.py` | Builds the scene and renders it. Add `cpu` to use the processor. |
| `combine.py` | Turns the large render into the two finished pictures. |
| `bake.py` | Makes the light version for the browser, `out/reef.glb`. |
| `web/shoot.mjs` | Takes the browser picture and measures the speed. |
| `edit1.py` to `edit12.py`, `rounds.py`, `try-colours.py`, `try-blenderkit.py`, `probe.py`, `preview.py`, `sizes.py` | Working files that are kept as a record. |

The folders `assets/` (273 MB) and `out/` (850 MB) are large and should not be committed as they are.
