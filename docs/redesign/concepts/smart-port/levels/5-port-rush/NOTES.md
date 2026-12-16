# Port Rush: notes from its builder (15 December 2026)

## What is here

- `index.html`, `level.js`, `level.css`: the level, built from `BRIEF.md` on the shared port (`../../port/`) and the level kit.
- `scene.js`: the glass room, the people, the ships, the cranes, the carriers, the lorries, the hospital boat and the light, all moved as a function of the shift's clock and of what has been decided, so that the same evening always looks the same however long the child takes.
- `words.js`: every sentence the level shows, taken from the brief and `../../WORDS-WRITTEN.md`. The places where no sentence is written yet are listed in `../../game/NEW-WORDS.md` under "Port Rush".
- `words-check.mjs`: checks Florence's sentences and the four result lines against the result object for all 2,700 possible evenings. Its last run said "2700 evenings checked; 0 problems." It also checks that the brief's results come out (25, nothing asked, the dinners and the wind, 20:10; 24, 4 asked, nothing wrong, 19:05; 20, 8 asked, nothing wrong, 19:05; 19:50 when Kittiwake waits).
- `play.mjs`: the play script (how to run it is at its top). It plays the brief's sample path with the mouse, takes numbered pictures into a new folder under `pictures/`, makes `sheet.jpg` and `report.json`, and checks the outline, the overlaps, the still pages, the clock while paused and while a card is open, the two results, the record and the second play.
- The record field is `rush` (`{ switches, answers, first, last, tries }`). The discoveries are `rush.inspect`, `rush.compare` and `rush.coordinate`. Their clue and `why` sentences (items 27 to 30 of `WORDS-WRITTEN.md`) were empty in `port/discoveries.js` and were filled in there; that is finishing what the port's builder left for this level.
- `?at=` names: told1, told2, told3, board, set, ready, hour1, paused, question, note, between, kittiwake, medicine, wind, result, compare, end. `?speed=` and `?next=` work as in the other levels. `?cam=ex,ey,ez,ax,ay,az,fov` tries another camera, for checking only.

## What the pictures showed

The whole play has not been run. The safety check refused it on 15 December 2026; the commands are in `../../HANDOVER.md` under "Port Rush". Before that, single screens were pictured with `--at`: `pictures/keys1/sheet.jpg` (eleven key screens) and `pictures/keys2/sheet.jpg` (five of them again after repairs). In those pictures:

- Marla was about 400 pixels tall and Finn about 300; no two of the board, the rack, a card, the strip and the spyglass overlapped, except the first shift's small strip on the new one in `keys2`, which was then repaired in code.
- The first result came out as the brief asks (25 of 30, nothing asked, two things wrong, 20:10), and the second (24 of 30, 4 asked, nothing wrong, 19:05) with "What changed?" and the first shift in small.
- Only one thing had the turning outline at each step, and nothing had it while the switches were being set.

Repairs made after the last picture, which no picture has shown yet: the overlap of the two shifts' strips; the spyglass view of the River Steps and the boat (it showed only water); the point of the play script's "click elsewhere", which lay on the strip at the result.

## What is still wrong or unseen

1. Crane A's boom crosses the middle of the window, because the tower stands at the west end of the crane rail (`../../QUESTIONS.md` item 79). The port is seen through and past it.
2. The light at 17:30 is pale and hazy from inside the tower even with the haze made lighter; the far quay reads, but the first hour has less contrast than the second and third.
3. The spyglass views of the eight events were seen only for Rumble's two lorries, Kittiwake and the wind; the River Steps view was changed without a picture.
4. The whole play, the 30-second still pages, Pause, the hand-off card during a shift, the hours' timing (18 seconds, 9 on a repeat) and the 1366 by 768 screens have not been run.
5. The marks' cross looks a little like a close button (item 85).
6. Nine places use the nearest written sentence (`../../game/NEW-WORDS.md`, Port Rush).

## The four questions

1. **Is the level long enough?** Yes, as built. Three instruction pages, six switches, a shift of three hours of 18 seconds each with up to eight questions, the result, and a second shift at double speed come to about seven to nine minutes for a child who runs the shift twice, which is the brief's length. I cannot confirm the timing, because the whole play was refused.
2. **Does it need more activities or scenes?** No new activity: the brief's board, shift, questions, cards and two-shift comparison are all there. It needs the spyglass views checked, and the first hour's picture needs a clearer view of the quay.
3. **Am I proud of it?** Not yet. The logic, the words and the comparison of two shifts are complete and checked across every possible evening, but I have not seen the level played whole, and the window's view of the port is crowded by crane A and washed by the sunset haze.
4. **Am I impressed by the experience?** Not yet. The board, the rack of canisters and the result strip look right in the key pictures, but the live port, which is what makes the shift feel like a real evening, has not been seen moving, and the view from the tower does not yet show the whole port the way the brief describes.
