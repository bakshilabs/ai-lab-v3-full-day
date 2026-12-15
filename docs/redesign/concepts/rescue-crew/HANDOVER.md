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
