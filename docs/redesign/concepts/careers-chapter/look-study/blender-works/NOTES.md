# The Works of Future Factory, made in Blender

## What was built

This folder holds one scene from game 22. It shows the old brick hall of the Works on a winter morning. A large 3D printer is laying a glowing bead on a green lamp shaped like a beetle. Marit, the older engineer, holds a finished lamp, and Teo, the apprentice, holds a spool. Behind them are a wall of spools, three more printers, a robot arm over a belt of lamps, a workbench and shelves with coloured bins.

The main pictures are `pictures/works-d-block-2560.jpg` and `pictures/works-d-block-1280.jpg`. The smaller one is the larger one made smaller. The contact sheet is `pictures/contact-sheet.jpg`.

The scene is made by script. `build.py` runs `hall.py`, `machines.py`, `block.py` and `light.py`, and then draws the picture. The hall, the printers, the spools, the lamps, the robot arm, the belt and the people are our own shapes. The brick, concrete and wood surfaces, the sky, the hanging lamps, the shelves, the trolley, the chest, the stool and the other small things come from Poly Haven. The old workbench comes from Sketchfab.

## How the block people sit in the hall

The people are plain boxes in flat colours, with square eyes, box hair and box joints, as in games 1 to 18. They are lit by the same sun as the hall, so the shadows of the window bars fall across their clothes as well as across the floor. Their shoes have real contact shadows. The edges of the boxes are very slightly rounded, so they catch a thin line of light. The printer, the spools and the robot arm are also simple shapes in few colours, and they join the plain people to the detailed brick and concrete. The detail is greatest in the walls and the floor, and least in the faces.

## Times and sizes

- Building the scene takes about one minute. It has about 4,200 objects and 1.6 million faces.
- The final picture took 459 seconds with 200 samples for each point, on the graphics card, while other builders were using it.
- Working out the light for the web page took 774 seconds. Blender ran that on the processor.
- The web file `out/works.glb` is 44 MB. It is larger than it should be for a game, because most of the small objects in the distance were kept. The baked pictures add several more megabytes.
- The `assets` folder is 574 MB, which is more than the 400 MB that was asked for.

## The check for missing sunlight

Other builders found that the graphics card can leave the sun out of square parts of a picture when it is short of memory. The final picture was looked at whole, and no dark squares were seen. It was also compared square by square with an earlier render of the same view, using `compare.py`, and the largest difference was about one part in a hundred. A small render made on the processor shows the same light and shadows. The final picture therefore did not need to be rendered again.

## What a level would cost

These are estimates from this one scene, and they have not been tested. A new camera position in this hall costs one render of about eight minutes, and needs no building. A level that is played in this hall in a browser would need the web file to be made much smaller, and the people, the robot arm and the printer head would have to be separate moving parts that are lit live, because baked light does not move with them. The hall could be shared by every level of the game.

## What fell short

- The web page `web/index.html` and its picture script `web/shoot.mjs` are written, but they have never been run. The Mac's safety check refused the command, so there is no `pictures/works-d-web-1280.jpg`, and nobody knows yet whether the page draws correctly or how fast it is.
- The part on the printer is the finished outer shape with its bead at the top. The pattern inside it can hardly be seen from this camera.
- The window panes are plain and bright, so the snow outside is hardly noticed and the winter morning is told mostly by the low sun.
- The stacked bins and the workbench stand in the shade, so the right side of the hall is darker than the left.

## Left over in this folder

- `people.py`, `marit.py`, `teo.py`, `out/people.blend` and three test pictures belong to the realistic people, which were dropped when the owner chose block people.
- Several downloads are not used in the picture: the girl, boy and man characters, the three robot arms and the conveyor from Sketchfab, a small printer model, and a fir tree from Poly Haven. The small printer model also contains toy gun shapes, which were never shown. Nothing was deleted, because deleting was not part of the work.

## Licences

Every downloaded file is listed in `assets/LICENCES.md` with its page and licence. The Poly Haven files are CC0 and need no credit. The workbench is "Old Work Bench" by Oliver Triplett, under CC BY 4.0, so anything that shows it must name him.
