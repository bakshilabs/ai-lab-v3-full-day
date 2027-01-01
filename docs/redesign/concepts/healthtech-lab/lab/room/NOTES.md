# The Old Reading Room: notes on stage one (1 January 2027)

This folder holds the first place of HealthTech Lab, built with the shared kit in `careers-chapter/place`, and the first playable piece of its free play.

**State: written, and never seen.** The whole room has never been built in Blender, nothing is baked, and no picture of the room or of the free play exists. The Mac's safety check refused the download, the first test picture, the prepare step and the play in the browser (section 3). Expect faults in the first build and in the first picture.

## 1. What is here

| File | What it does |
|---|---|
| `layout.js`, `blender/layout.json` | Every position and all twenty cameras. The second is written from the first by `layout-export.mjs` |
| `blender/build.py` | The table for the kit, the sky, the lights of the four states (morning, midday, afternoon, evening) |
| `blender/rr_surfaces.py` | Materials, downloaded models and how far each is thinned, and a few shapes that the kit lacks |
| `blender/rr_building.py` | Floor, walls, arched windows, sliding door, panelling, roof, glass lantern, hanging lamps |
| `blender/rr_stations.py` | The six stations, the Design Wall and the furniture along the walls |
| `blender/rr_street.py` | The street behind the windows |
| `blender/draft.py` | Small test pictures on the processor only, and `measure=` for the size of a model |
| `blender/manifest.json`, `blender/LICENCES.md` | The downloads and their licences: eight models and six surfaces, all CC0 from Poly Haven |
| `looks.js`, `people.js` | Nia, Paloma, Edie, Dayo and Rowan as block people, Edie's powered chair, and an arrangement of people for each camera |
| `hand.js`, `finish.js` | The Helper Hand, and its surface: plain plastic, painted metal, pearl, cork and woven cloth, which spread from the place that was touched |
| `studio.js` | The free play piece itself. Level 7 can take it into its own page |
| `play.html`, `play.css`, `play.js` | The page that opens it |
| `play-pictures.mjs` | Plays it with the mouse, by dragging and by clicking, takes a picture at each step and checks what happened |

## 2. What has been run, and the result

- `layout-export.mjs` ran and wrote `layout.json`.
- `draft.py` with `measure=` ran once and measured ten downloaded models. The larger plant has 176,000 triangles and the smaller one 70,000, so `rr_surfaces.py` thins them. How the thinned leaves look has not been seen.
- All Python files and all browser scripts were read by their languages without a fault. This proves only that they are written correctly, not that they work.
- The sums for the hand were worked out separately. The fingers close round the cup at 50 to 60 parts in 100. The arm was too short and the palm went two centimetres into the table; both were corrected, and the corrected sums have not been run again.
- At 1280 by 720 the pots stand about 74 to 92 pixels apart on the page. The last pot and the woven roll are about 72 pixels apart, which leaves only about 6 pixels between their plates.

## 3. Commands that the Mac's safety check refused

Each was refused once with the reason "[Auto-Mode Bypass]". None was reworded, repeated or done another way. They are in the order in which they were refused.

1. `find /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place -type f -size +0 -not -name "*.jpg" -not -name "*.png" -not -path "*/assets/*" -exec ls -la {} +`
2. `python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/fetch.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab/lab/room/blender/manifest.json`
3. `python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab/lab/room/blender/draft.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab/lab/room/blender/build.py draws=no state=evening cameras=play,room wide=640 samples=48 people=yes`
4. `python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/prepare.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab/lab/room/blender/build.py draws=no`
5. `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab/lab/room/play-pictures.mjs out=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab/lab/room/pictures/bare-1 port=7121 "query=web=../../../careers-chapter/place/proof/lantern/web/&bare=1&state=night"`

The fifth used the plain software browser and not the shim, because the shim draws with the graphics card and the order then was to keep to the processor.

Until the second runs, `build.py` reads the same files from `careers-chapter/look-study/blender-bench/assets/` and changes nothing there.

## 4. What to run next, in this order

Write `KIT` and `ROOM` out in full: `KIT` is `/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place` and `ROOM` is `/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/healthtech-lab/lab/room`.

1. Test pictures on the processor, which will show faults of the build before the long work: the third command of section 3. Then the same with `state=morning cameras=table,signal,build,pattern,fitting,home-counter,wall`.
2. `python3 -I KIT/blender/run.py KIT/blender/prepare.py place=ROOM/blender/build.py draws=no` (the fourth command). With twenty cameras it may take long, so start it in the background. Read its count of triangles: the limit is 250,000, and the estimate is about 200,000.
3. `python3 -I KIT/blender/run.py KIT/blender/bake.py place=ROOM/blender/build.py state=morning game=healthtech-lab`, and then the same with `state=midday`, `state=afternoon` and `state=evening`. Each waits by itself for its turn on the graphics card.
4. `python3 -I KIT/blender/run.py KIT/blender/export.py place=ROOM/blender/build.py game=healthtech-lab`
5. `python3 -I KIT/blender/run.py KIT/blender/shot.py place=ROOM/blender/build.py state=evening out=still` and `… shot.py place=ROOM/blender/build.py state=evening camera=play wide=2560 live=no out=ROOM/pictures/still-play.png`
6. `python3 -I KIT/blender/run.py KIT/blender/check.py place=ROOM/blender/build.py draws=no stills=ROOM/pictures/still-play.png`
7. `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node KIT/shoot.mjs place=ROOM state=evening camera=play people=none scene=ROOM/people.js out=ROOM/pictures/page-play.png sharp=2 port=7120`, then `… compare.mjs still=ROOM/pictures/still-play.png page=ROOM/pictures/page-play.png out=ROOM/pictures/compare-play.jpg` and `… speed.mjs place=ROOM port=7122`
8. `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node ROOM/play-pictures.mjs out=ROOM/pictures/play-1 port=7121 sharp=2`. It writes `ROOM/pictures/play-1/sheet.jpg`.

The fifth command of section 3 can be run before the bake. It uses the kit's proof room as a stand-in, so it shows only whether the hand, the surfaces and the mouse work, never the picture.

## 5. Placements and choices that a design agent should confirm

The direction gives these in words or not at all, so the figures are the builder's.

- The size of the three arched windows (2.3 metres wide, arch top at 4.2) and the kinds of houses and trees in the street.
- The three windows and the front door are in the same long wall. From `table` (level 0) the child looks at the back wall and sees no window. In level 2 the window light comes from behind on the left.
- The sofa in the Fitting Corner has its back to the room.
- A pot gives a brush when it is taken, and the pot stays on its plate. The brief names pots and a brush stroke but does not say which of the two is carried.
- The joints of the hand are always metal in a deeper tone of the chosen colour; the finger tips stay dark rubber.
- The first hand is plain cream plastic with a light gloss. A colour alone keeps the plastic; only a roll changes the surface.
- Left alone for five seconds, the hand waves by itself.
- The two round yellow buttons at the top right change the light of the room and bring the view nearer. Their labels, `[light]` and `[nearer]`, and the page's title are working names for the writer.
- Nia and Paloma stand behind the table and watch. Rivet the tortoise is not made yet.

## 6. Known to be missing or open

- No music is played yet; only the air of the room, the shared sounds and four sounds of this game's own.
- The yellow plates are live things in the picture. The kit says that such a yellow may not come out as the exact yellow of a button, so it has to be checked in the first picture.
- The screen of the Signal Wall, the band, the test stand, the door and the switch of the Everyday Corner and the notes on the Design Wall belong to later levels and are not made.
- Outside the windows a few shop windows change their material in the evening. If the kit compares materials between the light states, this may need one line in `rr_street.py`.
- The hand is made of about ninety separate pieces. If `speed.mjs` is over the limit, they can be joined for each moving part.
