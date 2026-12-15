# Agent Jobs: notes from the builder

## What is here

- `index.html` opens the level. `level.js` runs it, `scene.js` builds the roll-call, the trial hour and the boxes' journeys on the shared port, `pics.js` holds the small drawn pictures (the tag pictures, the plan on each agent's card and the small row of owners), and `level.css` holds the level's own looks.
- `?at=` opens one step: `told1`, `told2`, `told3`, `row`, `card`, `trial`, `result`, `compare`, `board`, `end`. `?speed=2` plays the animations twice as fast, for checking only. `?next=<words>` names the last button inside the joined game, which is then told `{ smartPort: 'end' }` and `{ smartPort: 'next' }`. `?cab=` tries another cab view, for checking only.
- The record field is `jobs`: `owners`, `first`, `last` and `tries`, written with the port's `record.js` (the first result once, at the end of the first trial hour; the whole field at "Keep this team").

## How to play it through

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/1-agent-jobs/play.mjs --out=<new folder name>
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/1-agent-jobs/play.mjs --out=<new folder name> --size=1366x768 --at=told1,told3,row,card,result,compare,end
```

The first follows the brief's sample path with the mouse and checks, on the way: Back and Next on the pages, "Show me" and the child's own try, a tag dropped where there is no hook, "Put everything back", Marla's one hook, the four agents' cards, three trial hours, Florence's count against the white words on every try, the earlier try in small, a try button, "Keep this team", the end, and a second play with the skip and no discovery given twice. It counts the things with the turning outline on every picture. Pictures, `sheet.jpg` and `report.json` go to `pictures/<folder>/`.

## What the last whole play showed (pictures/play5, 1280 by 720)

- No problems and no page errors. Florence's count and the white words agreed on all three tries (2, 5 and 6 of 6 boxes). The three discoveries came once each, and none came again on the second play, which offered "Skip the instructions".
- Never more than one thing had the turning outline.
- The trial hour took 6.1 seconds at double speed the first time (about 12 seconds at normal speed) and 3.6 and 4.6 seconds when run again, which is twice as fast.
- The record after the play: owners Beacon 1 and 2, Lofty 3 and 4, Tally 5 and 6, Rumble 7 and 8, Marla 9; first result 2 boxes, last result 6 boxes with box 05 right; 3 tries.
- Counts: 11 decisions, 6 presses on the pages, first action 1.7 seconds after the pages, longest wait 6 seconds.
- Words on the three pages: 14, 12 and 15.

After play5 two repairs were made and seen only in single pictures (`pictures/cab4`): the cab view now looks inland from high over the water, and the plates on agents carry their names and are pushed apart so that none covers another. The whole play after these repairs (`play6`) and the pictures at 1366 by 768 were refused by the safety check and are written in `../../HANDOVER.md`.

## The four questions

1. **Is the level long enough?** Yes for its part of the hour. A child reads three short pages, meets the agents through their cards, moves nine tags, watches an hour of about twelve seconds, reads the evidence and the hand-off cards, and usually tries two or three teams. That is about eight to ten minutes.
2. **Does it need more activities or scenes?** No new activity. It has the roll-call, the cab view, the spyglass, the hand-off cards and the board at the end. What it needs is polish of the scenes it has (see below), not more of them.
3. **Am I proud of it?** Not yet fully. I am proud of the roll-call with the tags, which reads well and is easy to play, and of the cab view after its repair. I am not proud of the spyglass, which sometimes shows a dark or unclear close-up, and the end scene is plain.
4. **Am I impressed by the experience?** Partly. Choosing who does what and then seeing the boxes stop where the wrong agent stood is clear and satisfying. The agents are very small in the cab view, so a child sees the boxes better than the agents' funny refusals, which appear as speech bubbles over small figures.

## What is still wrong

- The whole play after the last two repairs, and every picture at 1366 by 768, have not been taken (refused; see `../../HANDOVER.md`).
- The spyglass sometimes shows a dark or unclear close-up during the trial hour (it looked into a crane leg or the side of a box). Its views are chosen in `level.js` (`spyFrom`) and were moved higher, but the result was not seen again.
- In the cab view the agents are small, so the refusal bubbles sit over small figures.
- The tags are 116 by 84 pixels, not the brief's 150 by 64 (QUESTIONS.md, point 17).
- At the end, Atlas turns towards the Port Board, so the child sees Atlas from behind; the board's words are partly hidden behind the row.
- Florence's words during the trial hour, and several result sentences, are stand-ins (game/NEW-WORDS.md, "Agent Jobs").
- The level writes a small timing list (`window.port.tlog`) during each hour, for the play script only.
