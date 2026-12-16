# Container Sort: notes from the builder

## What is here

- `index.html` opens the level. `level.js` runs it, `scene.js` builds the turntable view and the gate view on the shared port (the boxes, the tracks with their coloured edges and lane signs, Tally, Finn and his desk, the small tube station, and the scenes at the gate), `pics.js` holds the small drawn pictures (the rows' pictures, the slip's line pictures, the stamps' faces and the small row of boxes), and `level.css` holds the level's own looks.
- `?at=` opens one step: `told1`, `told2`, `told3`, `box11`, `box16`, `asked`, `box17`, `box18`, `full`, `lorries`, `gate`, `result`, `again`, `end`. `?speed=2` plays the animations twice as fast, for checking only. `?next=<words>` names the last button inside the joined game, which is then told `{ smartPort: 'end' }` and `{ smartPort: 'next' }`. `?cam=` and `?gcam=` try other cameras (seven numbers: eye, look-at point, field of view), for checking only.
- The record field is `sort`: `boxes` (each box's care, time and row), `coldFull`, `stamped`, `first`, `last` and `tries`, written with the port's `record.js` (the first result once, at the end of the first test; the whole field at "Keep these rows").

## How to play it through

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/2-container-sort/play.mjs --out=<new folder name>
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/2-container-sort/play.mjs --out=<new folder name> --size=1366x768 --at=told1,told2,box11,box16,asked,box17,full,lorries,result,again,end
```

The first follows the brief's sample path with the mouse. It leaves each of the three pages for 30 seconds and checks that nothing changes, presses Back and Next, "Show me" and then turns the box with an arrow as the child's own try. It sends boxes 11 to 15 with Tally's lit lever (opening and closing the stamps once on box 13), turns box 16 by dragging it, asks the ship and sends it to the Cold Row without a stamp, pulls the Cold Row lever for box 18 to see it spring back, stamps box 19 "Keep apart", answers the full Cold Row with "Send box 03 to the Fast Lane", sends the lorries, opens the hand-off cards of boxes 16 and 17, sorts some again (box 16 stamped "Keep cold" and back to the Cold Row; box 17 asked, stamped 10:30 and sent to the Fast Lane), sends the lorries again, shows the first try again, keeps the rows, and plays a second time with the skip. On every picture it counts the things with the turning outline and checks that the slip, the ship's list, Tally's bubble, the stamps, the button "Ask the ship", the frame of levers, the arrows, the three cards and the box do not overlap or leave the picture. Pictures, `sheet.jpg` and `report.json` go to `pictures/<folder>/`.

## What the last whole play showed (pictures/round3, 1280 by 720)

- No page errors. Florence's count and the white words agreed on both tries: 9 of 11 on the first (the fish fingers went soft and the medicine was late) and all 11 on the second, with "You put three slips right, and every agent after Tally could trust them."
- With Tally's own rows and no stamps the result is 8 of 11 (seen in `pictures/test5` and `keys-1366`), with the sentence "Tally sorted every one of them exactly as its slip said."
- The Cold Row lever sprang back for box 18 with Florence's sentence about the fridge.
- The three discoveries came once each (looking at the box on box 16, the ship's list on box 16, and the stamped slip of box 19 on the first result), and none came again on the second play, which offered "Skip the instructions".
- Never more than one thing had the turning outline. Each page stayed the same for 30 seconds. "Next" appears after "Show me" has finished, as the shared module does.
- The test took 4.7 seconds at double speed the first time (about 9.5 seconds at normal speed, with the camera's move) and 2.5 seconds when run again.
- Counts: 16 decisions, 8 presses on the pages, first action 0.6 seconds after the pages, longest wait 4.7 seconds at double speed.
- Words on the three pages: 7, 18 and 14.
- Sizes in the turntable view at 1280 by 720: the box 508 to 522 pixels wide side on (282 to 291 end on), Tally 256, Finn 187. At 1366 by 768: the box 554, Tally 279, Finn 204.
- The overlaps still reported are the frame of levers over the bottom of the box when the box stands end on (its near end comes towards the camera), the ship's list over the left end of the box, and the three cards over the box while the Cold Row is full. All three are meant or harmless; see below.

After round3, one repair was seen only in single pictures (`keys-1366`): the three cards of the full Cold Row now stand under Tally's bubble instead of over its second line.

## The four questions

1. **Is the level long enough?** Yes. A child reads three short pages, sorts eleven boxes (five easy ones and four with a problem to find by turning the box, reading the slip and asking the ship), answers the full Cold Row, watches a test of about twelve seconds, opens the hand-off cards and usually sorts some again once or twice. That is about ten minutes.
2. **Does it need more activities or scenes?** No new activity. It has the turntable, the stamps, the ship's list, the full Cold Row, the gate and the hand-off cards. What it needs is polish (see below).
3. **Am I proud of it?** Partly. I am proud of the turntable view: turning the box to find the fridge, the frost or the diamond and then stamping the slip in violet ink reads clearly, and the levers with their coloured tracks show what each one does. I am not proud of the gate view, where the boxes of the result stand small at the right and the people are in the middle, nor of the message tube that still crosses the bottom of the turntable view.
4. **Am I impressed by the experience?** Mostly. Finding out that the box itself tells the truth when both papers are wrong is a real "aha", and sorting again to see all eleven go on in good order is satisfying. The test is short and its scenes for each bad box are small at the gate, so a child sees the result more clearly from the plates and the sentence than from the scene.

## What is still wrong

- Finn is 187 pixels tall at 1280 by 720, not 230 (QUESTIONS.md, point 33).
- The message tube runs along the bottom of the turntable view and crosses Tally's base and Finn's legs, with a bright shine where it bends at the right (QUESTIONS.md, point 32).
- While the ship's list is shown, it covers Tally, so Tally's bubble points to nobody for those seconds.
- When the box stands end on, the frame of levers covers about the bottom fifth of it.
- In the gate view, the boxes of the result stand at the right beside a white pillar, smaller than the people; their markings cannot be read there, only their colours and numbers.
- The yellow buttons over the picture only lift on hover and do not grow; the proper repair was refused and is in `../../HANDOVER.md` (Container Sort).
- Several sentences are stand-ins (`../../game/NEW-WORDS.md`, "Container Sort").
- The level writes a small timing list (`window.port.tlog`) during each test, for the play script only.
