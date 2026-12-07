# Night Cameras: notes from the builder

Every word a child reads in this level is a placeholder. The level says so in its corner.

## How to run it

Serve `docs/redesign/` and open `concepts/wildlife-detective/levels/1-night-cameras/index.html`. The scripts below start their own server on port 8822 (the brief names 8872; the main session asked for 8822) and stop it when they finish. Run them from this folder with the browser tool's modules on the path:

- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --again` plays the brief's sample path and then the try-again path, with the real mouse, and saves pictures to `pictures/play/`.
- `node play.mjs --careless --size 1024x768` plays as a careless child in a small window and saves pictures to `pictures/mouse/`.
- `node play.mjs --short` agrees with every photograph, visits only the Reedbeds and pins the one new answer, to test that Florence's count still matches the wall.
- `node shot.mjs name::query::ms` takes single pictures of one step (`?at=photo`, `shutter`, `window`, `visit-jetty` and the other places, `wall`, `result`), and `node sheet.mjs <folder>` makes a contact sheet of a folder of pictures.

Every play moves the pointer in small steps to the middle of the thing it clicks and presses there, and it first checks that the thing under the pointer really is that button. It prints every page error, the record, the four counts and Florence's closing words.

The contact sheet is `pictures/sheet.jpg` (the sample path, the try-again path and the short path). The careless play at 1024 by 768 is `pictures/mouse/sheet.jpg`.

## What the level is

The child sits in the Hide at night with the ranger. Spotter, the camera machine, has picked out eight photographs from last night and written a name and how sure it is on each. The child opens each print on the big screen, may check it (the field guide with the measuring stick, the next picture from the same camera, or a comparison with another camera), and answers: agree with Spotter, something else, or nobody can tell. Each answer flies to the cork wall. At dawn the child opens the shutter, chooses places to visit through the window, and sees the truth close up. Each visit pins a small dawn photograph on the prints from that place, and the child may change an answer. Finally the wall sorts itself into "Spotter was very sure" and "Spotter was not sure", with Spotter's label, what was found and a tick, cross or dash, and Florence reads the wall. Florence is never wrong: every mistake is Spotter's, and Florence only says what each check showed and what the wall shows.

## The checks, and what each found

- **Sample path, 1280 by 720.** It runs to the end with no page error and no covered button. The record matches the brief: photographs 2, 3 and 7 end as the mink, a branch and the water vole, and photograph 6 as nobody can tell. Florence's words are the brief's words exactly: "Spotter was very sure five times. It was right three times, wrong once, and once nobody can tell. Spotter was not sure three times. It was right once and wrong twice. Being very sure did not make it right."
- **Try-again path.** "Look at the photographs again" goes back to the wall, the Reedbeds and Kingfisher Bank can be visited, nothing else changes, and Florence's count stays right.
- **Careless play, 1024 by 768.** Ten clicks on empty parts of the Hide at the start and ten on the grass at the window, most buttons clicked twice quickly, a click on the picture during the shutter's glide and during the glide to the jetty, and the "something else" choice left half done with "Back" and then taken up again. The level stayed whole, with no page error and nothing stuck, and ended with the same record.
- **Short path.** With only the Reedbeds visited, Florence says what the wall shows: "Spotter was very sure five times. It was right once and once nobody can tell. We did not check three of them at dawn. Spotter was not sure three times. It was wrong once. We did not check two of them at dawn." Because no very sure label was found wrong, she does not say "Being very sure did not make it right" but a placeholder of mine (see `QUESTIONS.md`).
- **The four counts (sample path and try-again path).** Presses that only move on: 3 (opening the shutter, "Back to the Hide", and the button to the map). Decisions: 25 in the sample and try-again path (eight answers, five checks, five visits, the choice to look at more places, and the changed answer). Longest wait: 2.6 seconds (the first glide to a place). First action: 3.1 seconds after the level is ready.
- **Real-mouse actions.** About 70 in the sample and try-again path and about 130 in the careless play (counting the empty clicks and double clicks); none failed once the faults below were mended.

### Faults the plays found and I mended

- The place rings grew in from a lower position, so a quick click could land where a ring had just been. They now only grow in place.
- The shutter's handle had its own display rule and stayed on screen after the shutter opened, over the Reedbeds ring. It now hides.
- Kingfisher Bank's name sat on top of the jetty's ring. Its name now sits above its ring.
- On the result wall the "Spotter was not sure" heading was covered by the first row. The cards now give way to it.
- On the result cards the cross sat next to the child's answer, so a child who had answered "A branch" correctly saw a red cross beside their own words. The mark is Spotter's, so the card now reads: Spotter's label, then what was found with the mark, then the child's answer under a dashed line.
- At 1024 by 768 the pinned prints were too narrow and "Nobody can tell" broke inside the word "Nobody". In a small window the prints now spread a little past the cork.
- Florence wrote "3 of them" in figures; she now writes the number in words.
- The visit to the Upper Riffle looked at the wrong spot and the kingfisher was small and far away. It now looks at the kingfisher on its perch, and the dive and the fish are seen close.
- The ranger's head was cut off by the title at the top of the Hide. She now sits a little lower and her face is whole.

## What I did not check

- Sound and smooth movement. The pictures are taken by a script; nobody has listened to the level or watched it move at full speed.
- Sizes other than 1280 by 720 and 1024 by 768.
- How long a real child takes. The script plays the sample path in about two minutes with short pauses. I estimate that a careful child who reads every sentence and looks at every check takes about seven minutes, which matches the brief, but this is not measured.
- Inside the joined game. The level sends its record and its "level finished" signal in the Sky Routes way and has a framed mode, but I have not run it inside a game page, because that page does not exist yet.

## What is still weak

- **Photograph 3, the "pike".** It is now one long pale green body lying across the whole picture in murky water, lit by the camera's lamp, with twigs standing up from it like fins. It is a fair reason for Spotter to say "pike", but a child who looks closely may still see a square-edged log rather than a fish.
- **The angler's jetty visit.** The branch now lies in open water beyond the jetty, green with weed, and no longer looks like part of the jetty. It is still a dark shape, and the jetty post and lantern take up the left of the picture.
- **The Footbridge visit.** The mink is large and lit beside the stick's bright band, but it is a dark brown block with little detail.
- The visits and photographs were judged only from still pictures in this container, not from playing at full speed.

## The proud test, round 1

Looking at the first full contact sheet as a child would:

1. **Is it long enough?** Yes. Eight photographs, three kinds of check, five places at dawn and the sorting of the wall fill about seven minutes.
2. **Does it need more activities or scenes?** No. It has the screen, the wall, the window and five visits.
3. **Am I proud of it?** No. The Upper Riffle visit showed water and a small far bird, the result cards put a red cross beside the child's right answer, the shutter's handle stayed over the window, the ranger's head was cut off, and the rings could miss a click.
4. **Am I impressed by the experience?** Not yet, for the same reasons.

What stood in the way was mended (see "Faults the plays found").

## The proud test, round 2

Looking at `pictures/sheet.jpg` and `pictures/mouse/sheet.jpg` after the repairs:

1. **Is it long enough?** Yes, for the same reason as before (`pictures/sheet.jpg`, pictures 01 to 26).
2. **Does it need more activities or scenes?** No.
3. **Am I proud of it?** Mostly, but not a plain yes. I am proud of the window at dawn with its five places (14-window), the Upper Riffle visit with the kingfisher and its fish (18-visit-riffle), the field guide with the stick and the marked parts (04-guide-2, 05-guide-2-pointer-on-a-part), the wall with its dawn photographs (19-wall-after-riffle) and the sorted result (21-result). I am not proud of the Footbridge visit, the jetty visit or photograph 3, for the reasons under "What is still weak".
4. **Am I impressed by the experience?** Mostly. The moment the shutter opens on the sunrise and the moment the wall sorts itself are strong; the visits are uneven.

I stopped after round 2 because of the time and the shared Mac queue. The three weak pictures are framing and lighting work that does not change the story, the steps or the words, so a further round could mend them.

## Round 3: the pictures (7 December 2026)

The coordinator asked for a third round on the pictures only. What changed:

- **The eight photographs.** Each animal or thing is now at least a quarter of the picture wide, and the part the field guide marks can be seen. The otter, mink, trout, kingfisher, vole and nest hole are framed close. Photograph 3 is a long pale green shape in murky water. Photograph 6 is dark blue-green water with a faint lighter surface, not black.
- **The dawn visits.** The Footbridge, the Reedbeds and Kingfisher Bank are framed close, with a warm low light on the thing found. The jetty branch was moved out into open water, tinted green with weed, and the camera looks at it past the jetty end.
- **The Hide.** Its walls have a paper map of the reserve with the camera places marked, a shelf of jars and books, and a lamp that throws warm light. The ranger stands further back and turned towards the board, so she no longer fills the left of the picture.
- **At 1024 by 768.** The shutter's ring is kept above the cork wall, and the Upper Riffle and Footbridge rings are pushed apart when they are close.
- **The script helpers** (`debug`, `around`, `faceAt`) were removed from `window.wild`, and the option of `shot.mjs` that used them was removed too.

Checked: the sample play and the try-again play both ran with no page errors and no covered buttons; `pictures/sheet.jpg` was renewed from them and looked at, and the photographs, the Hide, the jetty and the bank were looked at at full size.

## The proud test, round 3

1. **Is it long enough?** Yes.
2. **Does it need more activities or scenes?** No.
3. **Am I proud of it?** Yes, with the reservations under "What is still weak". The photographs now show their animals clearly, the Hide feels lived in, and the visits show the thing found.
4. **Am I impressed by the experience?** Yes. The owner still has to play it to judge movement and sound.
