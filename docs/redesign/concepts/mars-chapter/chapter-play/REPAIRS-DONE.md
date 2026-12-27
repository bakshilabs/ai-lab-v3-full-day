# The Mars chapter: repairs carried out

This says what was done for each point of `REPAIR-PLAN.md`, on 24 and 25 December 2026. Nothing was committed or released. The contact sheet is `pictures/repairs/sheet.jpg`.

## What is done

**Point 1, the title covers.** The five games on Mars open with a low picture of their own landmark in place of the slabs of haze. The new file is `world/mars/title3.js`, and `arrive3.js`, `mars.js` and `mars.css` were changed for it. A sheet of dust covers the change to the map. The strip that Mars Signal Crisis and Mars Mayor keep for Florence's band was blank under the cover, so one rule in `mars.css` lets the cover fill it. The ten covers are in `world/mars/pictures/title-covers.jpg`. `demo-shots.mjs` had no page errors, and its last pictures are the same maps as before.

**Point 2, "Replay Mission".** A completed game stays finished on both maps while it is replayed, and only its own instruction marks are cleared. The two amendments are in `../AGREEMENT.md`. `replay-check.mjs`, `state3-check.mjs` and the shell's own play pass. The first level of each of the six games offered the skip on the second visit and did not offer it after a new attempt. For that check the mark was set by the script and not by reading the instructions to the end. One change was needed that the plan does not name: `put()` in `shell/rewards.js` would have removed `once`, so it now keeps it.

**Point 3, the landing place.** Mars Landing writes `pan` or `shelf` at the first landing of an attempt. A practice landing writes nothing, as with the rest of that level's record. Both places were checked with the level's own address `?aim=`, because no play route lands on Pale Pan.

**Points 4 and 5, the openings.** The writer's sentences are in place word for word, the missing style sheets are added, and the sentence that asks for the click comes when the sign pops. The pictures are `pictures/repairs/openings-with-signs.jpg` and the pictures named `half-way`. The own play of all six openings passes at 1366 by 768. The script of Mars Base first reported that the words changed while it waited, because it did not wait for the sign. The script now waits for the sign.

**Point 7, the ringed room.** The fault did not happen in 24 timed clicks at the two sizes, so its cause is not known. Both repairs were still made, all 24 clicks passed afterwards, and the level's straight play passed. The timed runs begin from the level's kept states, in which the storm's clock stands still. The whole play of Mars Base that the plan also asks for was left out, as the task said.

**Point 8, the map.** Every finished tick stands at least 25 pixels from its own landmark and keeps the other distances at both sizes. The line and the tick of Space Station are outside Lantern's path, and the sixteen pictures of `lantern-check.mjs` pass. The six cases of the turning outline agree with the table, so `sky3.js` was not changed.

**Point 9, the door in Mars Farm.** The white sheet stood at full strength for longer than 0.4 seconds, so the plan's softer sheet is in. This machine draws one picture in several seconds, so pictures every 0.2 seconds could not be taken. In the pictures it did take, the green of the plants can be seen through the sheet.

**Point 10, the map buttons.** Only Mars Farm shows two buttons that both say "map". Its small button now says "Open the dome map". In the closing that button used to open the map of Mars, so it was also changed to open the dome's map. The words of MX-M1 were not needed.

**Points 11 and 12** needed nothing more.

**Short plays.** Each of the six joined games was opened with a finished record at 1366 by 768, its map button led to the map of Mars, and the next sign there opened the next game. There were no page errors.

## What is not done, or stopped at a rule's limit

- **Point 6, Noor's skin, is not repaired.** No figure for `SKIN_LIGHT` passes by day and in the evening together. At 1 her cheek is `#cb6e39` (51 per cent) by day and `#864526` (34 per cent) in the evening. At 0.85 it is `#ac5d32` (44 per cent) and `#6f3a21` (28 per cent). In Mars Signal Crisis it is `#ae6d4b` (49 per cent). The plan says to stop there, so the figure is in the code at 1, the look has not changed, and the people sheet was not taken again. Pictures at 1 and at 0.85 are in `pictures/repairs/`.
- **Two covers miss the distance of 24 pixels.** At 1280 by 720 the flagpole of Mars Signal Crisis is about 20 pixels from "Start", and the flag of Mars Mayor is about 13 to 20 pixels below it. Both cameras are at the plan's limits.

## For the design agent to look at

- On the covers of Mars Base and Mars Farm, part of Mars Landing's teal flag is cut by the left edge. On the cover of Mars Farm, part of the lander is cut there too.
- On the cover of Mars Mayor, Dome Gardens hide about a quarter of the Great Dome.
- On the map of Mars, the child's flag on Pale Pan is partly hidden by the board of Mars Base while that game is next (`pictures/repairs/map-flag-on-pale-pan.jpg`).

Nobody has judged movement or sound. The veil of dust, the arrival and the door in Mars Farm still need a person at a laptop.
