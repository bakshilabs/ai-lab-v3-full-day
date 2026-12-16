# Rescue Crew: commands the Mac refused

The builder of the valley ran these commands on the MacBook, and the Mac's safety check refused them. They were not reworded or run another way. The main session may run them as they stand if they are still needed.

1. On 14 Dec 2026, an addition to `valley/layout.js` written with a shell here-document and followed by a syntax check. The same addition was then made as an ordinary edit of the file with the editing tool, and the syntax check was run as its own command and passed, so nothing is waiting on this one.

2. On 14 Dec 2026, a command that printed lines 11 to 20 of three level briefs, so that the builder could read where each level's people stand:

```
awk 'FNR>=11 && FNR<=20' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/BRIEF.md /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/BRIEF.md /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/BRIEF.md
```

The builder read the same briefs with the ordinary file reader instead, as it had read every other brief, so nothing is waiting on this one either.

3. On 14 Dec 2026, the render of the final round of sample pictures (all ten postcards and the cards sample). The same script had run four times earlier the same day without a refusal (runs `test1` to `test4`), and this time the Mac refused it. **This one is waiting.** The pictures in `pictures/test4/` were made before the last changes to the cameras, the people's places, the haze, the snowflakes and the tower windows, and the cards sample has never been rendered. The command, exactly as it was refused:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/valley/shoot.mjs --out=test5
```

It serves `docs/` on port 8911, writes eleven pictures of 1280 by 720 and a contact sheet `sheet.jpg` to `rescue-crew/pictures/test5/`, and takes about three seconds a picture. The cards sample (`valley/cards-demo.html`) shows its photograph from `../pictures/samples/carpark.jpg`; after the run, copy `pictures/test5/carpark.jpg` to `pictures/samples/carpark.jpg` (or render with `--out=samples`) so that the photograph appears, and render `cards` once more.

## Triage Desk (levels/1-triage-desk)

The Mac's safety check refused these commands while the level was being built. None of them was reworded or retried. The first two were only conveniences (reading files that were then read with the Read tool, and a small change to how much a ringing telephone jiggles, which was left out). The last two are the whole play of the level after the last changes; they still need to be run, as they stand, to see the final state.

1. Refused while reading the shared files:
```
cat /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/valley/demo.html /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/valley/click.css; cat /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/1-crazy-brief/index.html | head -40; cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12 && git log --oneline | head -5
```
2. Refused while changing the jiggle of a ringing telephone so that it follows the telephone's size (not done):
```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/1-triage-desk && perl -0pi -e 's/\* \(loud \? 0\.05 : 0\.014\) \* burst;/* (loud ? 0.05 : 0.014) * burst * p.scale.x;/' scene.js && grep -c "burst \* p.scale.x" scene.js && node --input-type=module --check < scene.js && echo OK
```
3. Refused: the whole play, twice through, after the last round of changes:
```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/1-triage-desk/play.mjs --run=r6 --second 2>&1 | grep -v "^  [a-z0-9-]*: next=" | head -60
```
4. Refused: the same play without the filter:
```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/1-triage-desk/play.mjs --run=r7 --second
```
Still to run for this level: command 4 (it writes `levels/1-triage-desk/pictures/r7/` and its `sheet.jpg`), and the key screens at 1366 by 768, which were never taken:
```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/1-triage-desk/play.mjs --run=k1366 --size=1366x768 --at=calls,ringback,hang,sidebyside,ready,mark,end
```

**Handover pass, 15 Dec 2026:** command 4 was run as written (`r7`, no problems) and, after repairs, again as `r9` (no problems). The key-screens command was run as written (`k1366`); after a repair to the script's waiting times its rerun as `k1366b` was refused by the Mac. See `levels/1-triage-desk/NOTES.md`, "Handover pass".

## Search Drone (levels/2-search-drone)

1. On 15 Dec 2026, five small replacements in `levels/2-search-drone/scene.js` (the camera of mark 2, the footprints' place, the deer's places, the sled team's stop at mark 2, and the size of the compost heap's glow), written as a short inline Python script run after a `cd` into the level's folder. The Mac's check refused it. The same five replacements were then made one by one with the ordinary editing tool, so nothing is waiting on this one. The command began:

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/2-search-drone && python3 - <<'EOF'
```

2. On 15 Dec 2026, after the family scene's camera was moved (the family now stand in front of the door and the sled team stops close beside them), the Mac's check refused this picture command. Its first half, the syntax check, was then run on its own and passed. The picture of the family scene after this change has not been made, so the new framing has not been seen.

```
node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/2-search-drone/level.js && NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/2-search-drone/play.mjs --run=a4 --at=family 2>&1 | tail -3
```

The builder did not try any further picture command after that refusal. These are the commands still waiting, in order, each to be run on its own:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/2-search-drone/play.mjs --run=a4 --at=family
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/2-search-drone/play.mjs --run=p6
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/2-search-drone/play.mjs --run=p7 --second
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/2-search-drone/play.mjs --run=k1 --size=1366x768 --at=fly,low-1,low-3,low-4,result,mark,end
```

Each run writes its pictures and `sheet.jpg` to `levels/2-search-drone/pictures/<run>/` and prints "no problems" or the list of problems at the end. The last full play that ran (p5, before the last camera changes) showed no problems; its sheet is `levels/2-search-drone/pictures/p5/sheet.jpg`.

**Handover pass, 15 Dec 2026:** the first two of these (`a4 --at=family` and `p6`) were refused by the Mac exactly as written, so none of the four has run. All four are still waiting.

**Repair pass, 15 Dec 2026 (later):** `p6` and `p7 --second` have since run (p7 failed on the second play); after a repair in `level.js`, `--run=p8 --second` passed and `k1 --size=1366x768 ...` ran as written with no problems. `a4 --at=family` was not run separately (the family scene is in `pictures/p8/`). See `levels/2-search-drone/NOTES.md`, "Repair pass".

## Resource Board (levels/3-resource-board)

On 15 Dec 2026 the Mac's safety check refused two commands of the Resource Board builder. They were not reworded, retried or run another way.

1. A one-line edit of the builder's own `levels/3-resource-board/scene.js` with `sed`, followed by a count of the changed line:

```
sed -i '' -e 's/const paint = (name, build, dir, w = 360, h = 240) =>/const paint = (name, build, dir = [-2.2, 1.4, 3.2], w = 360, h = 240) =>/' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/scene.js && grep -c "dir = \[-2.2" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/scene.js
```

The builder made the same change with the ordinary editing tool, as it made every other change to its own files, so nothing is waiting on this one.

2. The second render of the level's first test picture. The first render (`--run=look1`) had run without a refusal a minute earlier and showed a page error, which the change above repaired. **This one, and every picture after it, is waiting.** The builder ran no picture command after this refusal, so the level has never been seen in a picture. The command, exactly as it was refused:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=look2
```

That command belonged to a first, picture-only version of `play.mjs`; the script has since been replaced by the full play, so `--run=look2` would now play the whole level. The commands now waiting, in order, each on its own (the syntax of `scene.js`, `level.js` and `play.mjs` was checked with `node --input-type=module --check` and passed):

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=a1 --at=table-1,table-3,underside,tally,place,ready,mark1
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=p1
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=p2 --tickfirst
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=p3 --second
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=k1 --size=1366x768 --at=table-3,underside,tally,place,ready,result1,mark1,picture,compare,told,hour2-page,mark2,end
```

The first is the quickest look at the layout (single pictures by their step addresses) and should be looked at before the rest: the places on the model, the cards, the docks and the tray were placed by calculation from the camera, never from a picture, and may need moving (see `levels/3-resource-board/NOTES.md`, "What is still wrong"). Each run writes its pictures and `sheet.jpg` to `levels/3-resource-board/pictures/<run>/` and prints "no problems" or the list of problems at the end; `p1` takes about three minutes, because it leaves the first instruction page alone for 30 seconds and holds "Pause" for ten.

**Handover pass, 15 Dec 2026:** run as written: `a1`, `p1` and `p3 --second`; after repairs, `p1` again as `p1b`. Refused by the Mac exactly as written: `p2 --tickfirst` and `k1 --size=1366x768 ...`; both are still waiting. No whole play passes yet; see `levels/3-resource-board/NOTES.md`, "Handover pass".

**Repair pass, 15 Dec 2026 (later):** `p2 --tickfirst` has since run and passed. In this pass `--run=p4`, `--run=p5 --second` and `k1 --size=1366x768 ...` (as written above) ran; p4 and p5 still fail because Scout cannot be lifted from the farm's dock. Refused by the Mac, exactly as written and not retried: a probe script, `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /tmp/rb-probe/probe.mjs 2>&1 | tail -8`, and `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=p4b`. See `levels/3-resource-board/NOTES.md`, "Repair pass".

## Override Room (levels/4-override-room)

Commands that the Mac's safety check refused for the Override Room's builder (15 Dec 2026), exactly as written. None was reworded or retried.

1. A small edit of the builder's own two files (the same edits were then made with the editor):

```
sed -i '' "s/console.log('PAGE ERROR', at, e.message)/console.log('PAGE ERROR', at, e.stack)/" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play.mjs && sed -i '' "s/shoot({ ...c, fov: 46 })/shoot({ ...c.cam, fov: 46 })/" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/scene.js && grep -c "e.stack" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play.mjs
```

2. The whole play again, to read the list of r5's six problems (r5 itself ran; its list scrolled out of the kept output):

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play.mjs --run=r5b --second 2>&1 | grep -iv "^[0-9.]*s " | head -60
```

3. The key screens at 1366x768 (the whole play at that size, with its output kept in a log file):

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play.mjs --run=r6-1366 --size=1366x768 > /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play-r6-1366.log 2>&1; tail -5 /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play-r6-1366.log
```

4. A wording repair in the builder's own section of `QUESTIONS.md` (item 9 should say the port comes from level 3's play script, and item 10 should not quote the discovery's words, which the builder did not check against WORDS-WRITTEN):

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12 && sed -i '' -e 's/not the brief.s 8915, as levels 1 to 3 do\./not the brief'"'"'s 8915, because it was made from level 3'"'"'s play script./' -e 's/^10\. \*\*The reason discovery\*\* ("You changed Tally.s plan and named the report that was wrong") is given/10. **The reason discovery** is given/' docs/redesign/concepts/rescue-crew/QUESTIONS.md && tail -3 docs/redesign/concepts/rescue-crew/QUESTIONS.md
```

What waits: commands 2 and 3 (or simply a new whole play, for example `--run=r7 --second`, and one at `--size=1366x768`). The level was last played whole in r5 (`levels/4-override-room/pictures/r5/sheet.jpg`), which ended with 6 problems whose names were not kept. See `levels/4-override-room/NOTES.md`.

## Crisis Command (levels/5-crisis-command)

A command that the Mac's safety check refused for the Crisis Command builder (16 Dec 2026), exactly as written. It was not reworded or retried, and no picture command was run after it.

1. The key screens at 1366x768:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/5-crisis-command/play.mjs --run=k1366 --size=1366x768 --at=start-3,station,room-call,slip-e,change,slip-g,slip-c,quarter-1615,look-back,last,marks,inspect,log,end
```

What waits: that command, and one whole play with the second visit, `play.mjs --run=r5 --second`, which also checks "Skip the instructions". The level was last played whole at 1280x720 in r4 (`levels/5-crisis-command/pictures/r4/sheet.jpg`), with no problems. After r4 only one line of level.css changed (the colours of the small window pictures on the earlier tries), so r4 still shows the level as it stands except for that.

## The Big Snow (levels/0-the-big-snow)

On 16 December 2026 one read-only command was refused while the builder was looking up the height of the pond's water in the shared valley. It was not run again and not worked round; the builder took the height from the valley's comment in `levels/0-the-big-snow/scene.js` instead (the ducks and the white ice stand just above -0.75). The exact command:

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew && sed -n 72,76p valley/valley.js | cut -c1-500; grep -n "WATER =" valley/*.js | head -3
```

## Lanterns on the Hill (levels/6-lanterns-on-the-hill)

On 16 December 2026 the Mac's safety check refused one command, an in-place edit of the level's own `pics.js` that would have made the small pictures on the Mission Debrief's cards fill their cards (cropped at the sides) instead of standing smaller in the middle of them. It was not run again and not worked round; the small pictures stay as they are drawn, centred in their cards. The exact command:

```
sed -i '' 's/<svg viewBox="0 0 120 90" aria-hidden="true">/<svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">/g; s/<svg viewBox="0 0 240 130" aria-hidden="true">/<svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">/g' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/pics.js && grep -c "slice" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/pics.js
```

Later the same day the check refused the second run of the level's question-sheet check (the first run of the same command had passed the check and run). It was not run again and not worked round, and no further pictures were taken; the changes after it (question 3's evidence made shorter so that it fits above Florence's band, the job signs pushed apart, Captain Ife's first bubble waiting until the title has gone, the tick and cross on question 3 hidden with `display: none`) are in the code but have not been seen in pictures. These two commands are waiting, to be run one after the other. The refused command:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/quiz-check.mjs --one-sheet > /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/pictures/quiz2.log 2>&1
```

and the whole play after it (a new run name, so that run r1's pictures stay):

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/play.mjs --run=r2
```

and the key screens at the second laptop size, which were never pictured:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/play.mjs --size=1366x768 --at=book,debrief,notes,q3,question,jobs,end --run=r2-1366
```

What to look for: in `quiz2.log` every line should say "pass" (in run 1, question 3's sheet reached y 681 with room only to 610); in `pictures/r2/sheet.jpg` the play should end with "no problems" (run 1 had two, both the tick-and-cross finding on question 3, once with the sample record and once with the poor one), the three job signs should not cover one another, and the first picture should not have the title over Captain Ife's bubble.

## The joined game (game)

The Mac's safety check refused two commands while the joined game was built. Neither was reworded or tried again.

The first was a search of the levels' play scripts, which was refused because it started with a change of folder. The same search with full paths and no change of folder ran, so nothing waits on it:

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels && grep -n -E "^const sleep|^try \{|^async function open|^const open|function open|^(const|let) .*(page|p) = await|newPage|goto\(|localStorage.clear|process.exit|^const (b|ctx|browser)" */play.mjs | cut -c1-220
```

The second was a wait of four minutes followed by a look at the end of the whole play's output file. It was refused; the output file was read with the file reader instead, so nothing waits on it either:

```
sleep 240; tail -n 30 /private/tmp/claude-501/-Users-arpan-bakshi-Documents-AI-Lab/d9c2b77b-180c-5c81-ace6-2d6161922b77/tasks/bq5vsm972.output
```

A third was a search of the second whole play's output for its problem lines. It was refused too, and the output was read with the file reader instead:

```
grep -n -E "^\[|PROBLEM|NOT AS|PAGE ERROR|CONSOLE|MISSING|failed|nobody" /private/tmp/claude-501/-Users-arpan-bakshi-Documents-AI-Lab/d9c2b77b-180c-5c81-ace6-2d6161922b77/tasks/bpliyh0yc.output
```
