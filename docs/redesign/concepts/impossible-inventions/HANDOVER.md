# Commands the Mac's safety check refused, for the main session to run

## Crazy Brief (levels/1-crazy-brief/)

On 15 December 2026 the Mac's safety check refused this command from the builder of Crazy Brief, although the same command with other `--run` names had run several times just before. The builder did not reword or retry it and made no more pictures after it.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/1-crazy-brief/play.mjs --run=t4 --probe=tune.json 2>&1 | grep -v "^ "
```

It takes two single pictures (`?at=look` and `?at=three`) with the new camera and places, and prints the boxes in pixels of Popper, the board, the people, the shelf, the stair foot and the first landing. `tune.json` in the level's folder lists the pictures.

The layout of the level was changed after the last pictures that could be taken (run `b2` and the probes `t1` to `t3`), so the following still need to be run and looked at, in this order. Each writes into a new folder under `levels/1-crazy-brief/pictures/` and makes `sheet.jpg` there.

1. The whole sample path at 1280 by 720:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/1-crazy-brief/play.mjs --run=b3`
2. The key screens at 1366 by 768:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/1-crazy-brief/play.mjs --run=k1 --size=1366x768 --at=open.1,look,rules,clash,three,card,end`
3. The path with the pocket and sparkle rules:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/1-crazy-brief/play.mjs --run=a1 --again`
4. The second play, which must offer "Skip the instructions" and award no discovery twice:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/1-crazy-brief/play.mjs --run=r2 --return`

What to look for in the pictures of run 1 and 2: Popper whole at the far left and at least 300 pixels tall; the two samples on the shelf with their tickets and tags readable and above Florence's band; the board's reels and clips inside its chalk face; the six tickets beside the board and not over Nan Dot or Pickle; Mr Bao's door in full view in the upper right; Juno and Ms Fizz not cut by the right edge; no two rings touching; Florence's words inside her band. The numbers to change are `PLACE`, `BOARD_TALL`, `SAMPLE_K` and `SHELF_H` at the top of `levels/1-crazy-brief/scene.js`; `?tune=` and `tune.json` let a builder try others without editing the file.

## Idea Storm (levels/2-idea-storm/)

The Mac's safety check refused this command from the builder of Idea Storm on 15 December 2026 (the reason it gave was "Auto-Mode Bypass"). It was not reworded, retried or worked round, and the builder carried on with code only. Its first part changes the waiting time of the play script's single-step pictures from 3 to 4.2 seconds, so that the level's title has gone before the picture is taken; that change was therefore not made, and `play.mjs` still waits 3 seconds.

`sed -i '' -e "s/at === 'out' || at === 'end' ? 5000 : 3000)/at === 'out' || at === 'end' ? 5000 : 4200)/" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/play.mjs && node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/level.js && NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/play.mjs --run=p7 --at=judge,pick,rail --probe`

Because of the refusal, the level has not been played whole. The last pictures are from run `p6` (single steps only), taken before the last round of code changes (the yellow plates drawn in the picture under each model, the clear round button over each model, the rail board placed at full height, the counter moved beside the "Thrown out" label, and the larger invention in the front place). These are the commands still to run, one at a time, in this order:

1. Single steps at laptop size, to see the last changes:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/play.mjs --run=p7 --at=open,post,storm.2,judge,flap,pick,rule,stamp,out,rail,end --probe`
2. The whole play on the sample path at 1280 by 720, which also checks Florence's counts against the record:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/play.mjs --run=r1`
3. The key screens at 1366 by 768:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/play.mjs --run=r1w --size=1366x768 --at=open,post,storm.2,judge,flap,pick,rule,stamp,out,rail,end`
4. The careless play (a pod with no way up, and a ninth part refused):
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/play.mjs --run=a1 --again`
5. The second play, which must offer "Skip the instructions" and award no discovery twice:
   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/levels/2-idea-storm/play.mjs --run=r2 --return`

Each run writes `pictures/<run>/sheet.jpg` and prints any problem it finds. What to look for: the turntable about 520 pixels across in the middle; the invention in the front place large enough that its part rings (at least 56 pixels) do not touch; the five other models each on a yellow plate and not covered by any ring or label; the brick stairs of the six models not crowding the middle of the table; the rail at the right edge as one wooden board from top to bottom with its eight hooks; the ticket of the front model clear of the counter and of the "Thrown out" string; Popper's globe at least 260 pixels in view; Juno and Mango in the lower left and not cut. The numbers to change are `CAM`, `PLACE` and `SIZE` at the top of `levels/2-idea-storm/scene.js` (`SIZE.invFront` is how much larger the invention grows in the front place, `SIZE.turnM` turns each model so that its stairs stand beside it rather than behind it); `?tune={"cam":{...},"size":{...}}` tries others without editing the file.
