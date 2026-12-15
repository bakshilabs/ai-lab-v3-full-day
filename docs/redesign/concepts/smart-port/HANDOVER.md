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
