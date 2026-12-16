# Commands the Mac's safety check refused

The builder of the shared house wrote each command here exactly as it was refused, and did not run it in any other way.

1. A read-only look at which small repeating pictures the level kit can draw, and at the builder's own materials file. It was refused as an "auto-mode bypass". The builder made its own materials file safe without the answer (a brick wall picture now comes from the kit's `wallMat('brick')`), so nothing waits on it.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts && sed -n 34,47p level-kit/blocks.js | grep -o "kind === '[a-z]*'" | sort -u; sed -n 14,21p operation-surprise/house/mats.js
```

2. A read-only look at the rules of Guest Pass Dash in its brief, wanted for `house/nook.js` and `house/nook-check.mjs`. It was refused as an "auto-mode bypass". Because of it, `nook.js` models Guest Pass Dash, Nook's Clue Chain and Secret Spill only as far as the builder had read their briefs before the refusal (the card names and the most each level can add), and `nook-check.mjs` proves for those three levels only the bounds and the results the builder had already read. The main session (or the level builders) should check the three rule functions against the briefs.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels && sed -n 17,65p 2-guest-pass-dash/BRIEF.md | grep -v "^$" | cut -c1-900
```

3. The syntax check of `house/devices.js` after its last small edit (the yellow rings made as bright as the button yellow). The same check had passed earlier the same day; this time it was refused as an "auto-mode bypass". The builder then ran the picture script, which loads the file in the browser and would have shown an error.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/house/devices.js && echo devices ok
```

## Cake Smuggler

1. Two small text replacements in the level's own `core.js` and `play.mjs` (a debugging helper and an `--eval` option for the play script), made with a Python script in one command, followed by the syntax checks. It was refused as an "auto-mode bypass". The builder did not run it in any other way; it made its later changes to its own files with the editing tool, one change at a time, and dropped the `--eval` option.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/1-cake-smuggler && python3 - <<'EOF'
p='core.js'; s=open(p).read()
s=s.replace("export function go() { setScene(s); start(); }","export function go() { setScene(s); start(); }\n// for the play script: where world points are on the picture\nwindow.csDebug = { scr, W: (e, sv, y) => W(e, sv, y), folk, house, cam };")
open(p,'w').write(s)
p='play.mjs'; s=open(p).read()
s=s.replace("try {\n  if (TEST)","try {\n  if (opt('--eval', '')) { const ctx = await b.newContext(); const p = await open(ctx, `&at=${opt('--page', 'choose')}&record=none`); await sec(p, 2); console.log(JSON.stringify(await p.evaluate(opt('--eval', '')))); await ctx.close(); }\n  else if (TEST)")
open(p,'w').write(s)
EOF
node --input-type=module --check < play.mjs && node --input-type=module --check < core.js && echo ok
```

2. The second round of test pictures, after the first round's repairs (the signposts moved onto the open lawn, the garden camera further back, thinner tubes and a larger pod, the result's clue cards made smaller). The same script had run once without trouble the same day (`pictures/run-20261215-005132-at/`); this time it was refused as an "auto-mode bypass". The builder did not run it again or in any other way. Nothing after the first round of pictures has been seen in a picture, and the sample path (`node play.mjs`, `node play.mjs --route tubes`) and the 1366 by 768 key screens (`node play.mjs --at all`) have not been run at all. These are the commands to run, one after another:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/1-cake-smuggler/play.mjs --at told-1,garden-lawn,tubes,result --size 1280x720 2>&1 | tail -20
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/1-cake-smuggler/play.mjs
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/1-cake-smuggler/play.mjs --route tubes
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/1-cake-smuggler/play.mjs --at all
```

**Handover pass, 15 December 2026.** Item 1 was not run (the builder had already dropped it). Of item 2, the sample path was run four times (it still stops in the garden), `--route tubes` once (it passes) and `--at all` once; the first command, the 1280 by 720 test pictures, was not run separately because the plays cover the same screens. One new command was refused: a `sed` that would have raised the result clue cards' words from 12 and 13 pixels to 14 pixels in `level.css`. The level's `NOTES.md` says what was played and what is still wrong.

## Guest Pass Dash

1. One small edit by shell command was refused as an "auto-mode bypass" on 15 December 2026, after many similar edits had passed. It would have removed the copy of the bands from the record's `first` and `kept` summaries, so that the record matches the brief exactly. The builder did not run it again or in any other way. The command, run from any folder:

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/2-guest-pass-dash && sed -i '' -e 's/const summary = (day, bands) => ({ served: day.served, wandered: day.wandered, always: day.always, clues: \[...day.clues\], bands: JSON.parse(JSON.stringify(bands)) });/const summary = (day) => ({ served: day.served, wandered: day.wandered, always: day.always, clues: [...day.clues] });/' level.js && grep -n "const summary" level.js
```

Every play, picture and contact-sheet command of this level ran without a refusal.

**Handover pass, 15 December 2026.** Item 1 was not run, because it is an edit to code, not a play or picture command. The sample path was played twice (it passes) and `--at all` was run once. See the level's `NOTES.md`.

## Nook's Clue Chain

1. One small edit by shell command was refused as an "auto-mode bypass" on 15 December 2026. It would have moved the hall table and the parts box 20 pixels to the left and widened the "funnels left" words, after the funnel plates had been moved left. The builder did not run it again or in any other way: it put the funnel plates back where the box stands instead, so nothing waits on this command. It is recorded here as the rules ask. The command:

```
sed -i '' -e 's/^\.cc-table { left: 270px;/.cc-table { left: 250px;/' -e 's/^\.cc-box { left: 300px;/.cc-box { left: 282px;/' -e 's/^\.cc-left { width: 90px;/.cc-left { width: 110px;/' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/level.css && sed -i '' -e 's/left: `${BOX.x\[0\] - 132}px`, top: .440px., textAlign/left: `${BOX.x[0] - 150}px`, top: '"'"'440px'"'"', textAlign/' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/level.js && grep -n "cc-table {\|cc-box {\|cc-left {" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/level.css && grep -n "BOX.x\[0\] - " /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/level.js
```

2. The second round of test pictures was refused as an "auto-mode bypass" on 15 December 2026, straight after item 1. The first test picture (`pictures/run-20261215-044006-test/`) had run without trouble. The builder did not run it again or in any other way, and carried on with code only, so nothing after that first picture has been seen: the new places of the chambers, the lights loop, the rail, the jar, the mark and the porthole plates (the hanging paper crosses) are unchecked. These are the commands to run, one after another (the first is the refused one):

```
node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/level.js && node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/machine.js && NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/play.mjs --at guess,trace-joined,parts-3,fit,result,result-corks --size 1280x720
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/play.mjs
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/play.mjs --corks
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/3-nooks-clue-chain/play.mjs --at all
```

The sample path (the second command) prints whether the counts on the pan, in Florence's sentence and on the rail agree on both tries, the four counts against the brief, the record, the discoveries, and whether "Skip the instructions" shows and works on both runs of pages. Each run ends with the path of its contact sheet.

**Handover pass, 15 December 2026.** Item 1 was not run (nothing waited on it). Of item 2, the first command was not run separately because the plays cover the same screens; the sample path was played three times (every step passes, the count check prints false on presses that only move on), `--corks` twice (it passes) and `--at all` once. See the level's `NOTES.md`.

## Secret Spill!

1. The first test picture of this level was refused as an "auto-mode bypass" on 15 December 2026. It was the first browser command of the level, so no picture of Secret Spill! has been taken and nothing in it has been seen. The builder did not run it again or in any other way, and carried on with code only (the scripts pass `node --check`). These are the commands to run, one after another (the first is the refused one):

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/4-secret-spill/play.mjs --test 2>&1 | tail -30
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/4-secret-spill/play.mjs
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/4-secret-spill/play.mjs --clicks
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/4-secret-spill/play.mjs --at all
```

The sample path (the second command) follows the brief's sample path, prints whether Florence's counts agree with the three notes in the result on both tries, the four counts against the brief, the record and the discoveries, and whether "Skip the instructions" shows and works on both runs of pages. `--clicks` hangs a tag by click-then-click, drops one on the wall, and plays the result of each dial position. Each run ends with the path of its contact sheet. Because nothing has been seen, the first run is likely to stop on a fault: the line `FAILED` and the last picture's name say where.

**Handover pass, 15 December 2026.** All four commands were run: `--test` once (no page errors), the sample path three times (it plays to the end; the count check prints false on the longest wait and the first action), `--clicks` once (it stops when the tag pages do not appear) and `--at all` once (no page errors). One new command was refused: a probe with `play.mjs --eval fork1 --js ...` that would have pressed the lamp, the ear and the ear's choice button in the page and printed the step. See the level's `NOTES.md`.

## Surprise Countdown

1. The first test picture of this level was refused as an "auto-mode bypass" on 15 December 2026. It was run with a small probe in place of the level, before the level was written, so no picture of Surprise Countdown has been taken and nothing in it has been seen. The builder did not run it again or in any other way, and carried on with code only: the level and its scripts pass `node --check`, and `house/nook-check.mjs` proves the level's rules ("all proved"). This is the refused command as it was given; `play.mjs` has since been replaced by the full play script, whose `--test` takes one picture of `?at=ready`:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs --test 2>&1 | tail -15
```

These are the commands that wait to be run, one after another (each writes a new folder under `levels/5-surprise-countdown/pictures/` and ends with the path of its contact sheet):

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs --test 2>&1 | tail -15
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs --at all 2>&1 | tail -40
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs --idle 2>&1 | tail -30
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs --off 2>&1 | tail -30
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs --twelve 2>&1 | tail -20
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/5-surprise-countdown/play.mjs 2>&1 | tail -60
```

`--at all` pictures the brief's 29 names at 1366 by 768. `--idle` checks that a play that touches nothing ends in the quiet surprise with Nook holding 8; `--off` checks that with the main switch pulled no card is added and Dad comes home at 17:52; `--twelve` starts from 13 clues and pictures the two held sentences. The sample path follows the brief's sample path through two runs of the half hour, checks that nothing changes while paused, prints whether the count beside the hat, the count in Florence's sentence and the ending agree on both tries, the four counts, the record, the discoveries and the people's heights in pixels, and checks "Skip the instructions" on a second visit. Because nothing has been seen, the first runs are likely to stop on a fault: the line `FAILED` and the last picture's name say where.

## The opening

1. A command that only read City Streets' journey files, to learn how the shared ride is put together, was refused as an "auto-mode bypass" on 15 December 2026. The builder did not run it again or in any other way, and read the same files one by one with the file reader instead. This is the refused command as it was given:

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/city-streets/journey && wc -l *.js *.md && head -c 6000 NOTES.md && grep -n "export" journey.js world.js eco-to-streets.js | cut -c1-300
```

2. A check of the ride's camera under Node, which printed how fast the camera turns at each moment of the ride, was refused as an "auto-mode bypass" on 15 December 2026 (an earlier check of the same kind had run). The builder did not run it again; `play.mjs` measures the same thing in the page instead (`turn` in its output). The refused command:

```
node --input-type=module -e "import('/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/0-opening/route.js').then(m=>{let last=m.camHeading(0),out=[];for(let i=1;i<=900;i++){const u=i/900,h=m.camHeading(u);let d=h-last;d=d-2*Math.PI*Math.round(d/(2*Math.PI));const r=Math.abs(d)*180/Math.PI/(9/900);if(i%20==0||r>40)out.push(u.toFixed(3)+':'+r.toFixed(0));last=h;}console.log(out.join(' '))})"
```

3. The first test picture of the opening was refused as an "auto-mode bypass" on 15 December 2026. The builder did not run it again or in any other way, so no picture of the opening has been seen yet. All four files (`level.js`, `props.js`, `route.js`, `play.mjs`) pass `node --input-type=module --check`. These are the commands that wait to be run, one after another; each writes a new folder under `levels/0-opening/pictures/` and ends with a contact sheet `sheet.jpg` in it:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/0-opening/play.mjs --test --run=t1 2>&1 | tail -40
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/0-opening/play.mjs --run=r1 2>&1 | tail -60
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/levels/0-opening/play.mjs --at=all --size=1366x768 --run=k1 2>&1 | tail -40
```

The first runs are likely to stop on a fault, because nothing has been seen: the line `FAILED` and the last picture's name say where. Things to look at first in the pictures: whether the van stands clear of the house at its stop (4.4, 15.6); whether the camera turns no faster than 40 degrees a second on the ride (`turn` in the output; the end blend was widened and not measured again); the four rolls and their names beside Granny; the rings for the gate sensor and the "Garden gate" plate, which are held at the right edge of the picture because the sensor stands outside the porch view; and the people's heights against 300, 280 and 220 pixels.

## The joined game

1. On 16 December 2026 the Mac's safety check refused the second whole play of the opening inside the joined game, as an "auto-mode bypass". The builder did not run it again or in any other way. This is the exact command that was refused:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --from 0 --to 0
```

Before the refusal, the same command had run once (folder `game/pictures/run-20261216-030703-straight-0-0/`) and stopped at once on a fault in the opening (`HLOOK` was used before it was declared). That fault is repaired in `levels/0-opening/level.js`, and the opening's own script then showed its title and the devices step without a page error (`levels/0-opening/pictures/joined-probe-1/`). The test picture of the house map (`game/play.mjs --test`) ran three times; the last one is `game/pictures/run-20261216-030635-test/001-test-map.jpg`.

2. These are the commands of the whole play that wait to be run, one after another, after the refused one above. Each writes a new folder under `game/pictures/` with a contact sheet `sheet.jpg`, and the straight runs carry the device's memory from one to the next in `game/pictures/state.json`:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --from 1 --to 1
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --from 2 --to 2
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --from 3 --to 3
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --from 4 --to 4
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --from 5 --to 5
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --from 6 --to 6
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --back
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --careless
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --questions
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --closings
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/game/play.mjs --test --size 1366x768
```

Each level inside the game is played by its own sample path, copied into `game/play.mjs`, so a level whose own sample path still stops will stop here too: Cake Smuggler is played by its tubes route, because its garden route still stops at the pond. Surprise Countdown has never been run in a browser, so its run is the most likely to stop first. The questions of the half hour depend on what the earlier levels left in the record; the script answers whichever the house asks, as the level's own sample path answers it.
