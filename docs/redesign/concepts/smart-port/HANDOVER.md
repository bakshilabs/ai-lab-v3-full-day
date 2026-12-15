# Smart Port: commands that were refused

Each heading names the level whose builder was refused. The command is written exactly as it was sent, so that the main session can run it as it stands.

## Agent Jobs (levels/1-agent-jobs)

On 15 December 2026 the safety check refused this command, which plays the whole level after the last round of repairs (the new cab view and the plates that open the hand-off cards without one of them standing on the name of another). It was the builder's sixth whole play; the five before it ran without a refusal. The builder did not run it again in any other form.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/1-agent-jobs/play.mjs --out=play6 2>&1 | grep -v "KB  outline on [01]$" | grep -v "^   posts"
```

The two `grep` filters only shorten what is printed; the play writes its pictures and `report.json` to `levels/1-agent-jobs/pictures/play6/`. After it, the key screens at the other laptop size were still to be taken with:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/1-agent-jobs/play.mjs --out=keys-1366 --size=1366x768 --at=told1,told3,row,card,result,compare,end
```

## Container Sort (levels/2-container-sort)

On 15 December 2026 the safety check refused this command. It would have changed every place in `level.js` that sets an overlay's place with `el.style.transform = \`translate(...)\`` into a call `setXY(el, \`translate(...)\`)`, so that the overlays are placed with `left` and `top`. The reason: the shared hover effect (`scale: 1.06` in `pressable/pressable.css`) also scales the `transform` translation, so a yellow button placed with `transform` jumps about 60 pixels to the right while the pointer is on it ("Ask the ship" was cut by the right edge). A helper `setXY` that reads the two numbers from the string and sets `left` and `top` would also have to be added near the top of `level.js`. The builder did not make this change in any other form; it used a smaller repair in `level.css` instead (no `scale` on hover for the overlays placed with `transform`), which keeps the lift of 4 pixels but not the growth.

```
perl -pi -e 's/([\w.]+)\.style\.transform = (`translate\([^`]*`)/setXY($1, $2)/g' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/2-container-sort/level.js && grep -c "setXY(" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/2-container-sort/level.js && grep -n "style.transform" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/2-container-sort/level.js
```
