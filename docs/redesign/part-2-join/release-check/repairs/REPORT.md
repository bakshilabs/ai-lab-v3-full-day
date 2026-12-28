# Repairs after the release check (28 December 2026)

Six of the seven faults are repaired in the source. Item 4 is not a logic fault, so nothing was changed there. The built site was not rebuilt, so `games/ecotown/dist` still has the old files. No sentence was changed.

The before and after pictures are in this folder, and `sheet.jpg` shows them side by side. Items 1, 2, 3, 5 and 7 are also there at 1366 by 768. The "before" pictures at 1366 were made by leaving these repairs out while the files were served. All paths below start at `docs/redesign/concepts/`.

| Item | File and lines | Change |
|---|---|---|
| 1. Smart Port, walking signs | `smart-port/levels/4-hand-off-debugger/level.css`, 17 and 18 | The words are the dark ink of the other yellow buttons, without the shadow. The signs stay yellow. |
| 2. Rocket Base, "Run the long launch shake" | `rocket-base/levels/2-shake-test/level.css`, 124 and 125 | The column of buttons is 140 pixels wide instead of 128, so the words stand on two whole lines. |
| 3. Rescue Crew, Tally's slip | `rescue-crew/levels/4-override-room/level.js`, 149; `level.css`, 24 and 25 | The slip begins 45 pixels further left and its right edge has not moved. An empty space as wide as the lamps ends the last line, so the words cannot run under them with another typeface either. |
| 5. Mars Signal Crisis, cream strip | `mars-signal-crisis/levels/8-closing/level.css`, 7 and 8 | While a question is open the picture ends 110 pixels from the bottom, which is the band's height (Mars Mayor has the same rule). |
| 6. Eco Town, Mission Debrief | `game/notice-board.css`, 25 and 26 | The sentence stands 14 pixels lower. A general rule in `ui/tokens.css` (`.ui p`) had taken its margin away. The shared debrief code was not touched, because a change there could move other games' boards. |
| 7. Space Station, place names | `space-station/game/game.css`, 6 and 7 | The names and lines of the map are hidden while a shared sheet is open: the three choices, "My discoveries" and the replay question. |

## Not repaired: item 4, Rescue Crew, the sentence beside the red cross

The mark and the sentence are both chosen as they were designed, but they answer different questions.

- The mark comes from `rescue-crew/valley/day.js`, line 129: a tick when the child's answer is the one that fits the evidence, and a cross when it is not. On Mill Lane the answer that fits is "Go ahead".
- The sentence comes from `level.js`, line 87, and tells only the time of arrival. "Change it" arrives at 15:25, which is before 15:30, so it says "in time".
- Beside the big result the mark has its label, "Using the evidence" (`showMark`, line 393). The list of earlier answers (`drawEarlier`, line 403) and the summary of the three slips (line 437) show the same mark without that label, so there the cross seems to belong to "in time".
- The opposite also happens. The bridge can show "The medicine box arrived at 15:00, 10 minutes late." beside a tick.

A designer has to choose what to do, for example to show the label in those two places as well. Nothing was changed.

## Checks run on the source after the repairs

| Check | Result |
|---|---|
| Smart Port, `play.mjs`, whole play | It reached the end with no page errors, but the script ends with 4 problems. They are the same 4 overlaps that the release check already recorded: the switch panel over Tally's spanner (twice), the tag over Lofty's hook while it is dragged, and the tag over Tally's bubble. |
| Rescue Crew, `play.mjs`, whole play | No problems, and nothing on the table overlaps. |
| Rocket Base, `play.mjs --short`, sample path | 0 errors. `--short` waits 3 seconds instead of 30 on the instruction pages. |
| Mars Signal Crisis closing, `play.mjs`, sample path | No faults. |
| Eco Town, `debrief-check.mjs sizes`, four screen sizes | No words cut, covered or too small, and no page errors. |
| Space Station, `shot.mjs choices 9` | No page errors. The map itself still shows its names. |

These plays ran at 1280 by 720, except Eco Town's. Three of the scripts wrote a new run folder inside their own game's `pictures` folder:

- `rocket-base/levels/2-shake-test/pictures/play-sample-1280x720-20261228-152558`
- `mars-signal-crisis/levels/8-closing/pictures/play-sample-1280x720-20261228-153630`
- `space-station/game/pictures/map-1280x720-20261228-154222`
