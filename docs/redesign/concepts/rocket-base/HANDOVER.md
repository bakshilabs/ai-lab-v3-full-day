# Rocket Base: commands that were refused

The builder of the shared base wrote this file. Each command below was refused by the safety check while the base was being built, on 14 December 2026. The builder did not reword, repeat or work round it, and carried on with code only. The main session may run each command as it stands.

## 1. Reading the record fields and the rules for the base's shared files

The command was run on the MacBook. It reads the section "The record" of every level brief, and the lines of BUILDER-RULES.md and DIRECTION.md that name the base's record, evidence, discoveries, click, alive and sound files.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base && grep -h -A1 "^## The record" levels/*/BRIEF.md | grep -v "^## The record\|^--" | cut -c1-700; grep -n -i "rocketbase.v1\|record.js\|evidence.js\|alive.js\|click.js\|base-sound\|discoveries.js" BUILDER-RULES.md DIRECTION.md | cut -c1-400 | head -30
```

What it was needed for, and what was done without it:

- `base/record.js` keeps the record of the game. The shape and the ready-made value of the field `nav` were already known from the brief of Navigation Malfunction and are exact. The shapes of the fields `patch`, `engine`, `shake`, `abort`, `count` and `debrief` were written from what the builder had read of the briefs earlier, and are marked in the file as "to be checked against the brief". Each level's builder must compare its own field with the section "The record" of its brief before using it.
- `base/discoveries.js` holds the fifteen discoveries of DIRECTION.md section 9. Their reasons and their order could not be read again, so the ledger in the file has the structure, the levels and the points that the shared discovery code needs, and each event's `why` is empty and marked. The discoveries check (`base/discoveries-check.mjs`) therefore reports the ledger as not finished.
- `base/evidence.js` makes the four cards of the Evidence Wall from the record. It chooses each card's case from the record; the sentences for the cases are the writer's (W119 to W139), which have not arrived, so the cards carry no sentences yet.

## 2. Checking the sample pictures' files and sizes

The command was run on the MacBook at the end of the work. It lists the final sample pictures and reads the width and height of two of them.

```
ls -l /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/base/pictures/samples/; sips -g pixelWidth -g pixelHeight /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/base/pictures/samples/opening.jpg /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/base/pictures/samples/signs.jpg
```

What was done without it: the picture script `base/shoot.mjs` had already reported each of the nine pictures as saved at 1280 by 720 with no page errors, with its size in kilobytes, and made `sheet.jpg`. The builder did not look at the files again in another way.

## Engine Fire (level 1): reading the shared files' exports

The builder of Engine Fire ran this command on the MacBook on 15 December 2026, while writing the level's steps, and the safety check refused it. The builder did not reword, repeat or work round it, and carried on with code only, using what it had already read of these files earlier the same day.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts && sed -n 110,210p discovery/discovery.js | grep -n "export\|o\.\w*" | head -30; grep -n "^export" rocket-base/base/record.js rocket-base/base/discoveries.js rocket-base/base/base-sound.js rocket-base/base/evidence.js; grep -n "const S = {\|^  [a-z]*:" rocket-base/base/base-sound.js | head -40
```

What it was needed for: the exact names that the discovery glass, the record and the base's sounds export. The level uses the names the builder had read earlier (`glass`, `found`, `DISCOVERIES`, `save`, `sfx`), and every sound is played through a guard so that a missing sound name cannot stop the level.

## Shake Test (level 2)

The builder of Shake Test ran these three commands on the MacBook on 15 December 2026, and the safety check refused each of them. The builder did not reword, repeat or work round any of them, and carried on with code only.

1. Making the level's first files by copying Engine Fire's single-picture script and writing two small files from the shell. The same files were then written with the ordinary file-writing tool, as code.

```
cp /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/1-engine-fire/look.mjs /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/2-shake-test/look.mjs && sed -i '' 's/^\/\/ Engine Fire: single/\/\/ Shake Test: single/' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/2-shake-test/look.mjs && printf "import { go } from './scene.js';\ngo();\n" > /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/2-shake-test/level.js && printf "#label, .top, .first, .fps { display: none !important; }\n.st-layer { position: absolute; inset: 0; z-index: 4; pointer-events: none; }\n" > /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/2-shake-test/level.css && head -3 /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/2-shake-test/look.mjs
```

2. One test picture of the camera while the camera was being placed. It was not run again; the camera was then placed by calculation in `scene.js`, and later checked in the play script's pictures, which the safety check allowed.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/2-shake-test/look.mjs "cam=-34.6,1.3,-10.6,-25.4,1.3,0.6,87,0.44" probe2 1280x720 2
```

3. A small Python script that would have made eleven exact replacements in `levels/2-shake-test/level.js`. The same replacements were then made one by one with the ordinary editing tool, as code.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/2-shake-test && python3 - <<'EOF2' ... (eleven old and new strings for level.js) ... EOF2
```

## Navigation Malfunction (level 3)

The builder of Navigation Malfunction ran this command on the MacBook on 15 December 2026, and the safety check refused it. It was the second test picture of the cockpit's camera, with the camera, Zara, Tomas and Compass moved by the address words (the first test picture, the same command with `"x=1" first`, had been allowed a minute before). The builder did not reword, repeat or work round it, and carried on with code only: the camera and the people were then placed by calculation in `levels/3-navigation-malfunction/scene.js` and checked in the play script's pictures.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/3-navigation-malfunction/look.mjs "cam=0.05,1.45,0.8,0.05,1.62,-6,56,0&zara=-0.95,0,-0.15,-0.75,1&tomas=2.05,0,-0.75,-1.1,1&compass=0.05,1.1,-1.25,0.9" second 1280x720 2
```

The builder of Navigation Malfunction also ran the whole play script once with short waits (`play.mjs --short`, allowed, 53 pictures, no page errors; contact sheet `levels/3-navigation-malfunction/pictures/play-sample-1280x720-20261215-053706/sheet.jpg`) and two single pictures with `look.mjs` (allowed). After it then moved Tomas into the cockpit and hid the rings that have reached the window, the safety check refused this third single picture. The builder did not reword, repeat or work round it, and ran no more pictures. The changes made after the last allowed picture (Tomas standing inside the cockpit at the right edge, the rings and the storm cloud faded before they reach the window, Fly hidden in the ready-made freezes) have not been seen in a picture. These are the commands still to run, in this order: the refused one, then the three runs of the play script, each of which writes its own new folder and contact sheet.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/3-navigation-malfunction/look.mjs "at=double&record=none" probe3 1280x720 4
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/3-navigation-malfunction/play.mjs
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/3-navigation-malfunction/play.mjs --again
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/3-navigation-malfunction/play.mjs --ats --size 1366x768
```

## Handover pass, 15 December 2026 (evening): what has now been run

A later builder ran the handed-over commands after the owner's approval.

- Navigation Malfunction: the single picture `probe3` has been run (allowed). The sample path `play.mjs` has been run (allowed, no page errors). After two small repairs, `play.mjs --again` has been run (allowed, no page errors). `play.mjs --ats --size 1366x768` was refused by the safety check again and has NOT been run. A second run of `play.mjs` after the repairs was also refused and has NOT been run. Details are in the level's `NOTES.md`.
- Engine Fire and Shake Test: their commands above were reading commands, one test picture and file-making commands whose purpose has passed (the level files exist and both levels were played whole by their builders), so they were not run. Neither level had a handed-over whole-play command.
- Sections 1 and 2 (the shared base) were not run: the base is outside this pass.

## Abort Drill (level 4)

The builder of Abort Drill ran this command on the MacBook on 15 December 2026, while placing the camera, and the safety check refused it. It made two edits to `levels/4-abort-drill/scene.js` (the camera turned further to the right, and Tomas turned towards the camera with his hands forward) and then took the seventh single test picture. The builder did not reword, repeat or work round it: the two edits were then made with the ordinary editing tool, as code, and no more single test pictures were taken with `look.mjs`.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/4-abort-drill && sed -i '' -e 's/PX + 6, TY + 1.2, PZ + 3.0, 84, 0.12\]/PX + 6, TY + 1.2, PZ + 7.5, 84, 0.12]/' -e '100s/tomas.look(hw.toArray()); }/tomas.root.rotation.y += TUNE("tomasTurn", [0.9])[0]; tomas.pose("stick"); tomas.look(null); }/' scene.js && sed -n 100p scene.js && node --input-type=module --check < scene.js && NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/4-abort-drill/look.mjs "x=1" seventh 1280x720 2
```

## T-Minus 60 (level 5)

The builder of T-Minus 60 ran this command on the MacBook on 16 December 2026, and the safety check refused it. It was the second single test picture of the room's camera (the first, the same command after a check of `scene.js`, had been allowed a minute before and had shown a fault in `scene.js`, which the builder then repaired as code). The builder did not reword, repeat or work round it, and carried on with code only.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/5-t-minus-60/look.mjs "x=1" first 1280x720 3
```

Later the same day the play script was allowed six times (two runs of the sample path with `--short`, which stopped at faults that were then repaired, and four single framing pictures with `--probe`). The seventh run, the sample path again after the repairs of the page for the pin and of the desk's sizes, was refused. The builder did not reword, repeat or work round it, and carried on with code only. These are the plays still to be run, in this order, each one after the other (the first is the refused command); each writes a new folder under `levels/5-t-minus-60/pictures/` with `sheet.jpg` and `log.txt`:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/5-t-minus-60/play.mjs --short
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/5-t-minus-60/play.mjs
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/5-t-minus-60/play.mjs --again
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/5-t-minus-60/play.mjs --nogo
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/5-t-minus-60/play.mjs --ats
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/5-t-minus-60/play.mjs --ats --size 1366x768
```

## The opening (level 0)

The builder of the opening ran these two commands on the MacBook on 16 December 2026, while reading the shared files, and the safety check refused both. The builder did not reword, repeat or work round them; the same files were then read with the ordinary reading tool.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts && grep -n "cornerButton\|press-corner\|W170\|base map" level-kit/shell.js rocket-base/levels/*/*.js | cut -c1-300; sed -n 60,92p pressable/pressable.js
```

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/base && sed -n '31,60p' machines.js | cut -c1-500; grep -n "lift\b\|function lift" base.js | head -3 | cut -c1-400; grep -n "SOUNDS = {\|^  [a-z]*:" base-sound.js | head -60 | cut -c1-160
```

Later the same day the play script was allowed nine times (single test pictures while the camera and the people were placed, and one quick run of the sample path, which stopped at a fault in the three unusual things that was then repaired as code). The tenth run, a single test picture of step 9 to measure the click areas of the three things, was refused. The builder did not reword, repeat or work round it, and carried on with code only:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/0-opening/play.mjs probe-2 --at unusual --js "[...document.querySelectorAll('.zone')].map(z=>[z.getAttribute('aria-label'),z.hidden,Math.round(z.getBoundingClientRect().x),Math.round(z.getBoundingClientRect().width),Math.round(z.getBoundingClientRect().y),Math.round(z.getBoundingClientRect().height)])"
```

These are the plays still to be run, in this order, one after the other. The first word is the new folder under `levels/0-opening/pictures/`, where each run writes its pictures and `sheet.jpg`. The first run plays the sample path whole at 1280 by 720 with the 30-second checks of the page and the held sentences, then the second visit (Start, the sign pressed at once, "Skip the ride") and then the base map's way back in (`?at=paint`). The second run opens every step named in the brief at 1366 by 768. The third is the route check of the convoy.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/0-opening/play.mjs play-1
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/0-opening/play.mjs keys-1366 --size 1366x768 --at title,map,ride,told-1,paint,patch,ordinary,passed,asked,unusual,idea,end
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/0-opening/route-check.mjs
```

What to look at in those pictures: that clicking the fan sets up the gust (in the quick run, a click on the fan set up the heavy load, because the three click areas overlap; the level now gives a click to the thing whose middle is nearest); that the four patches stand above the tins without covering a face; that a used thing's plate is grey; that Booster can be seen on Tick while Tick's bubble shows; and that the play ends with the record `{ colour: 'coral', patch: 'kestrel', tried: ['gust', 'load'] }`.

## The closing (level 6)

The builder of the closing ran its play script nine times on the MacBook on 16 December 2026 without a refusal (test pictures of the terrace, every step opened alone at 1280 by 720 and at 1366 by 768, the sample path whole, and the poor record's path). Then two commands were refused by the safety check. The builder did not reword, repeat or work round either of them, and the two changes they hold were not made in any other way.

The first was a code change with `sed`. It would do two things: clear Florence's band words when the camera starts to rise in step 8 (the band still shows "That is Kestrel, calling again from space." over the rise, the world and space), and thin the haze over the world of twelve games (the world view is very pale because the camera stands far above it).

```
sed -i '' -e "s/  const my = ++S.gen; setStep('up'); setTray(\[\]); openCapsule(false);/  const my = ++S.gen; setStep('up'); setTray([]); says([]); openCapsule(false);/" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/level.js && sed -i '' -e "s/camera.far = 4000; camera.near = 2; camera.clearViewOffset(); };/camera.far = 4000; camera.near = 2; camera.clearViewOffset(); if (sm.scene.fog \&\& sm.scene.fog.density !== undefined) { sm.fog0 = sm.fog0 ?? sm.scene.fog.density; sm.scene.fog.density = sm.fog0 * (0.5 - 0.2 * q); } };/" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/scene.js && grep -c "sm.fog0" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/scene.js && grep -c "says(\[\]); openCapsule" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/level.js && node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/scene.js && node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/level.js && echo ok
```

The second was the syntax check of `level.js` followed by the fail-safe path's play, after the builder had made the call from Kestrel wait until the level's title has gone (in the first pictures the title "Towards the red light" stood over Zara's words):

```
node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/level.js && NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/play.mjs --failsafe --short 2>&1 | grep -v "^picture" | tail -8
```

These are the plays still to be run, one after the other. Each writes a new folder under `levels/6-closing/pictures/` with its pictures, `log.txt` and `sheet.jpg`, and ends with exit code 1 if it found a fault.

```
node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/level.js
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/play.mjs
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/play.mjs --failsafe --short
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/play.mjs --two --short
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/levels/6-closing/play.mjs --again
```

What to look at in those pictures: that the first picture of the radio call no longer has the title over Zara's words; that the fail-safe path's debrief says the Go was stopped and given again later; that the path with two questions (no Shake Test) numbers them "1 of 2" and "2 of 2" and that its way on uses W58; and that the second visit (`--again`) does not write the debrief's record again.
