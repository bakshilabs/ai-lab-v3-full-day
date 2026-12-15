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
