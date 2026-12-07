# The Quiet River (Wildlife Detective, level 0): builder's notes

## What it is

The opening of Wildlife Detective, built from `BRIEF.md` on the shared reserve (`../../reserve/`) and the level kit, without changing either. The child presses "Travel to Riverbend Reserve" on the world map, dives through the dawn mist into the family's boat, and rides Alder Brook to Brook Landing (12 seconds, nothing to click). The ranger, with her amber lantern, thanks them. Florence asks the child to choose a colour; the notebook lifts out of the picture and a pennant of that colour runs up the boat's mast. The camera walks with the ranger over the plank bridge and out on to the angler's jetty. The angler speaks, the ranger holds up a framed photograph of the pool last spring, and the photograph slides into the band beside Florence. The child clicks each thing in the photograph that is not here this morning; each one leaves a dotted outline in the child's colour at its real place in the pool, and the mist curls back there. The dragonfly is still here, and clicking it sends a real one darting past the jetty. When the four missing things are found, Florence says what is missing, the ranger introduces the three machines, and the child can press "Go to the reserve map" or "Look again". All the words are the brief's, except the map sentence and the four colour names, which are placeholders of mine (see `QUESTIONS.md`). The corner label says the level is a trial with placeholder words.

## Files

- `index.html`, `level.js`, `level.css`: the level. `worldmap.js`: the world map scene. `sounds.js`: three small sounds of my own (the boat's hum, the hollow note, a far bird).
- `play.mjs`: the sample path, pressing buttons by their words. `mouse.mjs`: careless play with a real mouse at two sizes.
- `shot.mjs`: single pictures for composing (`node shot.mjs [--photo] [--size WxH] name::query::ms`), saved in `pictures/check/`. `probe.mjs`: prints where the weed, the brook and the jetty are, from the reserve's data. Both are tools for building and are not needed to play.

## How to run

From this folder, with the tools' Playwright:

    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs            # pictures/play/ and pictures/sheet.jpg
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --again    # also "Look again", and a second load of the page
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --size 1024x768
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs          # pictures/mouse/

Each script serves `docs/redesign` on port 8821 with its own small server and stops it at the end. In a browser, open `docs/redesign/concepts/wildlife-detective/levels/0-the-quiet-river/index.html` from any server that serves `docs/redesign`. Query words: `?speed=2`, `?at=ride|landing|jetty|result`, `?next=<words>` (the words of the last button), `?fx=on`, `?plain`. `?ready` is accepted but changes nothing, because no level comes before this one; the ready-made record this level leaves for later levels is `{ colour: 'turquoise' }`.

## For the joined game

- `window.wild` gives `step`, `ready`, `record()`, `counts`, `colour`, `found`, `photo`, `where(name)` and `at(x, y, z)`.
- In a frame, the level sends `{ wildlife: 'end', part: '0-the-quiet-river' }` when the result shows and `{ wildlife: 'next', part: '0-the-quiet-river' }` when the child presses the last button.
- It writes only its own parts of `wildlife.v1` in local storage: `colour` (one of `coral`, `turquoise`, `sky`, `rose`) and `quiet` (the things clicked in the photograph, in order, including the dragonfly if clicked). A later level reads `colour` to mark the child's own findings.

## The four counts (sample path)

- Presses that move the level on: 2 ("Travel to Riverbend Reserve" and "Go to the reserve map"). The brief expects 2.
- Decisions: 6 (one colour and five clicks in the photograph). The brief expects 6.
- Longest wait with nothing to do: 12 seconds (the dive and the ride). The brief expects 12.
- First action: at once on the map (0.3 seconds after the page is ready).

The sample path wrote `{"colour":"turquoise","quiet":["kingfisher","fish","dragonfly","otter","heron"]}`.

## What I checked

- `play.mjs` at 1280x720 and at 1024x768: the sample path from the map to the last button, with no page errors, the four counts above, the record, the two messages to a frame, and `?next=`. With `--again`: "Look again" clears the outlines and the targets turn yellow again, a second try in another order gives a new result, and the record and colour survive a second load of the page.
- `mouse.mjs` at 1280x720 and 1024x768, with real pointer moves and clicks only: ten empty clicks (five on the map, five during the ride) change nothing; a double click on "Travel" and on "Go to the reserve map" counts once; a press on a colour name dragged off and released on the water chooses nothing; clicking the sky blue notebook itself in the scene chooses it; a press on a photograph target dragged off counts nothing; a double click on the otter counts once; a second click on a found target does nothing; the dragonfly twice darts and then flies off; clicks on the ranger, the angler and the water answer without moving the level on; "Look again" in the middle works. Every check passed and there were no page errors.
- Pictures looked at full size: the map, the ride (early and near the landing), the landing at 1280x720, 1280x680 and 1024x768, the jetty, the dragonfly, the result at all three sizes, the result after "Look again", and the photograph itself.
- The three likely faults of the brief. The mist does not whiten the pool: the angler, the jetty, the perching post and the near pool read clearly, and the weed reads as still greenish water. The outlines are dotted, in the child's colour, at least 66 pixels, and plain (the dots stay the same size however large the outline is). The photograph's five targets are 60 pixels across and at least 60 pixels apart from centre to centre at every size, and the band with the photograph fits at 1280x680.
- Words: every sentence is whole and wraps; nothing is cut at the three sizes after the last changes (the ranger's long sign is let down below the title chip when it would reach it). The smallest words are 14 pixels.
- Yellow: only the travel button, the notebooks' plates, the photograph's targets before they are clicked, the Wildlife Detective sign on the map and "Go to the reserve map". Nothing else on the page or in the scene is yellow.

## What I did not check

- Sound: I cannot hear in this container. The level calls the reserve's ambience for the brook and the jetty, the kit's note for the colour, my own hollow note for each outline, the boat's hum, one far bird at the jetty and the reserve's buzz for the dragonfly. Whether they sound right and are quiet enough needs a person.
- Smooth movement: the pictures are stills taken by a script; the glide along the bank and the dive have not been watched by a person.
- A real child's speed. A careful play by the script takes about 37 seconds with no reading; with reading and looking at the photograph I expect about two and a half to three minutes.

## What is still weak

- The mast and its lamp stand a little left of the middle of the ride's picture. They belong to the boat, but they cut the view of the brook.
- The family's faces are the reserve's figures; the mother's face, seen from the side at the landing, looks flat.
- At 1280x680 the ranger's sign at the landing sits just above her eyes and covers her hat.
- The real dragonfly, once it has darted, wanders round its home over the lilies and sometimes passes in front of the angler.
- The walk along the bank passes close to big flat blocks of the bank in the foreground.

## The proud test, round 1

1. Is it long enough? Yes. It is an opening of about three minutes, as the brief asks, and the photograph step holds the child for most of it.
2. Does it need more activities or scenes? No. The brief sets its steps, and the opening should lead quickly into the cameras.
3. Am I proud of it? Yes, now. Before this round the photograph's targets overlapped, the people at the jetty were cut off at the top of the picture, the ranger's sign ran off the left edge at 1024x768, the map's signs overlapped, the notebooks' names covered each other, the fish's outline ran under the band, and the photograph's fish could not be seen. All of these are mended and checked in pictures; what remains is listed above.
4. Am I impressed by the experience? Yes. The moment when the spring photograph slides in beside the misty pool, and each click leaves a dotted outline where the animal used to be, does what the opening is for: the child finds out for themselves that the river has gone quiet.

All four answers are yes, so I stopped after one round.
