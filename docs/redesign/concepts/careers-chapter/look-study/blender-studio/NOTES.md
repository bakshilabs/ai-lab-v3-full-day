# The studio of Immersive Worlds Studio, made in Blender

This is a test of the Blender look for game 23. It shows one moment in the old tram shed: Tunde reaches for a glowing handle, and a life-size whale made of light swims among the iron beams.

## The pictures

| Picture | What it is | How long it took |
|---|---|---|
| `pictures/studio-d-block-1280.jpg` | The main picture, drawn by Cycles | 58 seconds of drawing |
| `pictures/studio-d-block-2560.jpg` | The same picture at twice the size | 131 seconds of drawing |
| `pictures/studio-d-web-1280.jpg` | The same scene running in a browser | 60 pictures a second; each one takes about 2 milliseconds to draw |
| `pictures/contact-sheet.jpg` | The three pictures together | |

The drawing times depend on who else is using the graphics card. The same large picture took 420 seconds an hour earlier, when other builders were drawing.

Another builder found that Cycles can leave the sunlight out of square parts of a picture when the card runs out of memory. Both final pictures were looked at for this, and the small one and the large one were also compared block by block. No unlit square was found. The stored light for the floor was looked at too, and it has none. The stored light for the walls and the other things was seen only in the browser picture.

## What was built

- **The shed is our own.** A script builds the brick piers, the iron windows, the saw-tooth roof with its glass, the lattice girders with rivets, the columns and their curved brackets, the floor with tram rails set into it, and the lines of light that mark the stage. The brick, concrete, iron and wood surfaces are Poly Haven photographs.
- **The whale is a downloaded model of a humpback.** Its surfaces were replaced by light: it is see-through in the middle and bright at the edges, and its own skin pattern, throat grooves and eye are drawn in the light. Small lights run along its sides. It throws blue light on the floor, the lamps and the window sills.
- **Our own things:** the worktable, two light visors, the mug, the notice board, Tack on his stand, the handle and its thread of light.
- **Downloaded things:** the desk lamp, the plants, the crates, the boxes, the stool, the ladder, the shelves, the tool chest, the hanging lamps, the closed headset on the table, and the trees outside.
- **Tunde is a block person,** as the owner asked. He is built from plain boxes in flat colours, with the proportions from `future-factory/works/folk.js`.

Everything downloaded is listed with its author, page and licence in `assets/LICENCES.md`.

## How a block person sits in the realistic studio

- He belongs in the room because he takes the same light. The sun from the roof glass throws his shadow on the floor, his shoes touch the floor, and his boxes have slightly rounded edges that catch the light.
- He is easy to find. He is the only thing in the room with large plain areas of colour, so the eye goes to him and to the whale.
- He still looks like a toy in a real building. That reads as a choice, and not as a mistake, because nothing about him tries to be real.
- His hand is simple. It can point, hold up a palm or rest against something, but it cannot close round a small object in a believable way.
- He needs no downloaded body, no hair and no cloth, so a new person is a change of colours and of pose.

## The browser version

- `web_export.py` works out the light once and stores it. It then writes `out/studio.glb` (52.6 MB), three light pictures (16.7 MB together), a picture of the outside and a small picture of the room for reflections (0.5 MB together). That is about 70 MB, which is too much for a level. Smaller pictures on the distant things and compressed shapes should reduce it a great deal; this was not tried.
- Storing the light took 11 minutes.
- There are 637,000 triangles in 213 pieces. The trees outside are in the background picture only.
- The stored light does not change. When something moves, its stored shadow stays behind, so Tunde and the whale would need light of their own before they could move.
- To see it, run `web/shoot.mjs`, which also takes the picture. In the page, hold the mouse button and move the mouse to look about.

## What fell short

- In the browser the window bars are nearly black, the rails are too pale, and the table and brick are redder than in the Cycles picture.
- In the browser some sunlight on the floor is speckled, where light came in through two sheets of glass.
- In the browser the whale is less see-through than in the Cycles picture, and the blue lines of the stage are faint.
- The sunlit top of the worktable is pale in the Cycles picture, and the grain of the wood is hard to see there.
- The box under the table has the usual small printed signs for "this way up" and "keep dry". They are pictures and not words.
- Nothing moves. The whale has not been made to swim.

## What a level would cost

These are estimates from this one test.

- The first picture of a new place like this one took several hours. Most of that time went on finding the camera and the light, and on waiting for the graphics card.
- A second view of the same shed would be much quicker, because the shed, the light and the surfaces are finished and are changed by numbers in one script.
- For each fixed arrangement of a room, allow about 10 to 15 minutes of computer time to store the light.
- Making the whale swim and making the people move would be separate work, and neither has been tried.

## Credits that must be shown if this is used

- "High-Poly Humbpack Whale" by K9239 on Sketchfab, CC BY 4.0, changed.
- "VR Headset Free Model" by Vitamin (btrseller) on Sketchfab, CC BY 4.0, scaled.

## Files

- `fetch.py` and `sketchfab.py` download, `licences.py` writes the list of licences, `build.py` builds and draws the scene, and `web_export.py` makes the browser files.
- `person.py`, `slices.py`, `look.py`, `out/tunde.blend`, `out/tunde-colour.png` and the downloads `tunde`, `visor`, `round_spectacles`, `rollershutter_door` and `modular_electric_cables` are left from the realistic Tunde and from other ideas that were dropped. Nothing uses them.
- `tries/` holds test pictures and a large scene file. It should not go into the repository.
