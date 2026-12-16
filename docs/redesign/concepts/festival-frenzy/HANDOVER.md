# Festival Frenzy: commands the Mac's safety check refused

These are the exact commands the Mac's safety check refused for the builder of the shared ground. They were not reworded or retried.

## 1. Printing the camera sections of the briefs (14 December 2026)

It only prints the camera section of each level brief, so nothing waits on it; the builder read the briefs with the file reader instead.

```
for f in 0-opening 1-swipe-the-line-up 2-for-you-festival 3-the-bubble 4-go-viral 5-fake-out 6-finale; do echo "== $f"; awk '/^## The camera/{p=1;next} /^## /{p=0} p' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/$f/BRIEF.md | head -c 2600; echo; done
```

## 2. The third round of postcard corrections and the new postcards (14 December 2026)

The command made small code changes with a Python script and then took the postcards into `ground/pictures/postcards-5/`. It was refused as a whole. The builder then made the same code changes with the file editor (the Lookout's platform made 4.8 units wide, its lamps moved to the north edge, the Go Viral! camera moved to the platform's north-east corner and raised, Marlo and Tip placed at the platform's south-west rail, and no small crowd figure drawn within 9 units of a camera at eye height), checked each changed file with `node --input-type=module --check`, and took no picture. **What waits on the main session** is only the picture run below, which writes to a new folder and changes no file:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/shoot.mjs postcards-5
```

It prints one line for each of the eight postcards and ends with "sheet 8 pictures". The contact sheet is then `ground/pictures/postcards-5/sheet.jpg`. The postcards that were taken before the refusal are in `ground/pictures/postcards-3/` (the folder `postcards-4/` holds the same pictures again, because the Python changes in that run did not apply).

The refused command, exactly as it was sent:

```
python3 - <<'EOF'
base='/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/'
def edit(fn, pairs):
    p=base+fn; s=open(p).read()
    for a,b in pairs:
        assert a in s, (fn, a[:70]); s=s.replace(a,b)
    open(p,'w').write(s)
edit('crowd.js',[ ... the clear option ... ])
edit('ground.js',[ ... the wider platform and the lamps ... ])
edit('layout.js',[ ... the Go Viral! camera ... ])
edit('demo.js',[ ... Marlo and Tip on the platform, and the clear option ... ])
print('applied')
EOF
node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/ground.js && NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/shoot.mjs postcards-5
```

(The four lists of replacements inside the script are shortened here; each replacement is now in the files, made with the file editor.)

## Pick the Line-up (level 1)

### 3. The pictures after the layout repair (15 December 2026)

The builder of Pick the Line-up changed the layout of the level (the camera's lens, Tip's place on its crate, the far door between the act's back canvas and Tip on a raised step, the line in the wings, the walking paths at the deck's edge, the climber's frame and the closing positions) and then sent the command below, which checks the module and takes four single steps as pictures. The Mac's safety check refused it. It was not reworded or retried, and no picture of the level has been taken since these changes. The module check by itself passes. **What waits on the main session** is this command, exactly as it was sent:

```
node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/1-swipe-the-line-up/level.js && NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/1-swipe-the-line-up/play.mjs at-3 --at page-1,queue,fardoor,end
```

It writes to the new folder `levels/1-swipe-the-line-up/pictures/at-3/` and ends with "sheet 4 pictures". After that, the level still needs its whole play, which no one has run yet, and its key steps at 1366 by 768. Each writes to its own new folder:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/1-swipe-the-line-up/play.mjs play-1 --back
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/1-swipe-the-line-up/play.mjs at-1366 --size 1366x768 --at page-1,page-2,round1,jars,queue,why,fardoor,question,again,end
```

The whole play prints the four counts, the record, the first try and the discoveries made, and its contact sheet is `pictures/play-1/sheet.jpg`. The last pictures that were taken, before the layout repair, are in `pictures/at-1/`.

**Run in the handover pass (15 December 2026).** The whole play was run (first as `play-1` by the main session, then as `play-2` to `play-7` after repairs to `play.mjs` and the level) and passes as `pictures/play-7/`. The 1366 by 768 command was run exactly as written and wrote `pictures/at-1366/`. The `at-3` picture command was not run, because the whole play pictures the same steps. Details are in the level's `NOTES.md`.

## For You Festival (level 2)

### 4. The third test picture of the table view (15 December 2026)

The builder of For You Festival took two test pictures of the table view with its own picture script (`levels/2-for-you-festival/look.mjs`, which takes single pictures of single page loads into a new folder), moved the camera, the model and the people, and then sent the command below for a third test picture. The Mac's safety check refused it. It was not reworded or retried, and the builder carried on with code only. **What waits on the main session** is this command, exactly as it was sent:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/2-for-you-festival/look.mjs t3 "x=1"
```

### 5. The whole level is now built, and no picture of it has been taken (15 December 2026)

After the refusal above, the builder of For You Festival wrote the whole level with code only: `level.js`, `level.css`, `words.js` (the sentences), `scene.js` (the place) and `play.mjs` (the whole play with the mouse, as the brief's sample path says). Every module passes `node --input-type=module --check`, and `words-check.mjs` (node only, no browser) shows that the sentences and the eight results come out as the brief says. Nothing of the level has been seen in a picture since the two test pictures in `pictures/t1/` and `pictures/t2/`, which showed an earlier camera. The command of section 4 would now open the finished level's first page.

**What waits on the main session**, in this order, each writing to its own new folder:

1. The whole play at 1280 by 720, with a second opening that uses "Skip the instructions". It prints the four counts, each visitor's route, first and last result and jars, the lines under each card and what each visitor says, and the discoveries made. Its contact sheet is `levels/2-for-you-festival/pictures/play-1/sheet.jpg`.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/2-for-you-festival/play.mjs play-1 --back
```

2. The key steps at 1366 by 768, one page load each. Its contact sheet is `levels/2-for-you-festival/pictures/at-1366/sheet.jpg`.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/2-for-you-festival/play.mjs at-1366 --size 1366x768 --at page-1,meet,topfour,topfour-result,tip,why,jars,result,drag-try,change,learn,newroute,end
```

3. The walk view at all twenty attractions (the brief's second risk: a camera inside a tent or behind a crowd), with Ines and with Tariq, the smallest walker. Its contact sheet is `levels/2-for-you-festival/pictures/look-1/sheet.jpg`.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/2-for-you-festival/look.mjs look-1 "look=mainStage" "look=drumCircle" "look=littleStage" "look=ukuleleTree" "look=pixelTent" "look=mazeOfMirrors" "look=giantChess" "look=robotRace" "look=pizzaWheel" "look=noodleCart" "look=iceLollyLab" "look=fruitKebabBar" "look=goalWall" "look=climbingWall" "look=skippingSquare" "look=hoopLane" "look=potteryWheel" "look=badgeBench" "look=kiteWorkshop" "look=paintWall" "look=goalWall&who=tariq" "look=potteryWheel&who=wren"
```

**Run in the handover pass (15 December 2026).** All three commands of this section were run exactly as written: the whole play wrote `pictures/play-1/` and passed, the key steps wrote `pictures/at-1366/` and the walk views wrote `pictures/look-1/`. After repairs the whole play was run again as `play-2` and `play-3`, which passes. The test picture of section 4 was not run, because the whole play pictures the finished level. Details are in the level's `NOTES.md`.

What to look for in those pictures, because none of it could be checked by eye: whether the visitors' faces are clear of the route cards (the cards sit just under each chin); whether Marlo's bubble, top right, covers his face; whether Tip and its jars are inside the picture at the left end; whether the block in the right-hand corner (the lines of a walk, "Walks so far" and "Back to Tip’s route") lies over the model's right edge or over Wren's row; whether the walk view's camera ends inside a tent; and whether the walk, which must cover up to about 70 units of path in 8 seconds, looks like a run.

## Go Viral! (level 4)

### 6. Moving Marlo and Tip on the Lookout's platform (15 December 2026)

The safety check refused this edit of the level builder's own file `levels/4-go-viral/scene.js`. It moves Marlo to the right of Tip and Tip to the far left of the picture, so that Tip's three signpost arms no longer stand in front of Marlo's face. It was not made, and Marlo and Tip stand where they stood in the test picture `levels/4-go-viral/pictures/t15/01-desk-1280x720.jpg`, where the signpost arms on Tip's head cover part of Marlo's face. Run from the game folder, `levels/4-go-viral`:

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/4-go-viral && sed -i '' -e 's/people.marlo.at(11.8, LH, -14.3);/people.marlo.at(11.3, LH, -14.6);/' -e 's/tip.at(11.9, LH, -14.95); tip.face(-0.6);/tip.at(12.2, LH, -14.75); tip.face(2.5);/' scene.js && echo ok
```

After it, a test picture shows whether Marlo's face is clear: `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/4-go-viral/play.mjs t16 --at desk --probe`

### 7. Looking up where the hover class "over" comes from (15 December 2026)

The safety check refused this search, which only reads files. It was meant to find which shared file gives the words over the picture the class `over` when the pointer is on them, because the level kit's own `.over` rule (in `level-kit/kit.css`, meant for the row of result cards) then turns a counter beside a rope into a box about 640 by 270 pixels that catches the clicks meant for the megaphone lever. Go Viral! now cancels that rule for its own words in `levels/4-go-viral/level.css`, so the search is no longer needed for this level; it may matter for other levels that use the same hover class.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy && grep -n "aliveLabel" levels/4-go-viral/level.js | head -2 | cut -c1-200; grep -rn "'over'" ground/*.js | head -3 | cut -c1-200
```

### 8. What section 6 became (15 December 2026, the second builder of Go Viral!)

The second builder of Go Viral! made the move of section 6 in its own file `levels/4-go-viral/scene.js` with the file editor (Marlo at 11.3, -14.6; Tip at 11.75, -14.25, facing 2.5, so that Tip stands at Marlo's back at the left edge and its signpost arms are clear of Marlo's face). The refused `sed` command itself was not run. The test pictures are `levels/4-go-viral/pictures/t29/` and `t30/`, and the whole play after it is `pictures/play-3/`.

### 9. Looking up where the level lays out its furniture (15 December 2026)

The safety check refused this read-only search and module check, sent after the list of held plans was moved beneath the round pictures and clear of Marlo's face in `level.js`. It was not reworded or retried. The whole play that followed shows whether the module loads.

```
grep -n "layout()" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/4-go-viral/level.js | cut -c1-160; node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/4-go-viral/level.js && echo ok
```

## Fake Out! (level 5)

The Mac's safety check refused no command for the builder of Fake Out! (15 December 2026), so there is nothing to run here for this level.

## The opening (level 0)

The Mac's safety check refused this read-only search for the builder of the opening on 16 December 2026. It was not reworded or tried again. The builder read `ground/mats.js` with the file reader instead, and did not look up the Sky Routes fleet colour, so the balloon's stripes are coral and teal (QUESTIONS.md, the opening's items).

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts && grep -rn "fleet" --include=*.js sky-routes/game sky-routes/levels/0-opening 2>/dev/null | grep -i "colou\?r\|localStorage\|skyroutes\." | head -8; grep -rn "localStorage.getItem\|KEY = " sky-routes/levels/*/record*.js sky-routes/*.js 2>/dev/null | head; grep -n "export" festival-frenzy/ground/mats.js | cut -c1-200
```

The Mac's safety check also refused this command for the builder of the opening on 16 December 2026. It was not reworded or tried again. It would have changed the wording of one line that the play script prints (not a word a child reads) and then checked the play script and level.js for mistakes in their writing. The play script was then run as it stood, which also shows whether it is well written.

```
sed -i '' -e "s/(the title and the map hide the band)/(the title screen hides the band)/" /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/0-opening/play.mjs && node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/0-opening/play.mjs && node --input-type=module --check < /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/0-opening/level.js && echo ok
```

The Mac's safety check refused this last whole play of the opening on 16 December 2026 (see also "The joined game" at the end of this file), after the gate places and the instruction ring were repaired. It was not reworded or tried again. The repairs were checked with shorter runs (`pictures/round-2/`, `pictures/at-1366/`, `pictures/round-3b-1366/`), but the whole play after them has not been run. Please run it:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/0-opening/play.mjs play-3 --quick --back
```

## The joined game

The Mac's safety check refused three commands for the builder of the joined game (`game/`) on 16 December 2026. None of them was reworded or tried again. None of them changes anything: the first only looked for lines in the levels' play scripts (the files were then read another way), and the other two only read what a background play had printed so far (it was then read another way). Nothing needs to be run again for them.

```
cd /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels && grep -n "open(\|p.close\|^} catch\|^}\|^await b.close\|process.exit\|else {$\|^  else\|^  if (BACK\|BACK)" 0-opening/play.mjs 1-swipe-the-line-up/play.mjs 2-for-you-festival/play.mjs 3-the-bubble/play.mjs 4-go-viral/play.mjs 5-fake-out/play.mjs | grep -v "async function open" | cut -c1-220
```

```
sleep 90; cat /private/tmp/claude-501/-Users-arpan-bakshi-Documents-AI-Lab/d9c2b77b-180c-5c81-ace6-2d6161922b77/tasks/bce8ghexe.output | cut -c1-300
```

```
tail -c 400 /private/tmp/claude-501/-Users-arpan-bakshi-Documents-AI-Lab/d9c2b77b-180c-5c81-ace6-2d6161922b77/tasks/bce8ghexe.output
```

The second builder of the joined game, who continued the work later on 16 December 2026, was refused this command as well. It was not reworded or tried again; it only reads the time and what the play started by the first builder had printed. That play's printed lines are therefore not known; its pictures in `game/pictures/whole-1/` are kept, and the second builder's own plays write their printed lines into their own pictures folder.

```
date; ls -la /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/pictures/whole-1/L2 | tail -5; ls -t /private/tmp/claude-501/-Users-arpan-bakshi-Documents-AI-Lab/d9c2b77b-180c-5c81-ace6-2d6161922b77/tasks/ | head
```

It was also refused this one, which only waits and then lists the run's pictures and asks whether the first builder's play is still running. It was not reworded or tried again.

```
sleep 150; ls /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/pictures/whole-1/ | grep -v "^L"; ps -p 40419 -o pid=
```

The first builder's play `whole-1` finished on its own and wrote its contact sheet. The second builder then wanted its own whole play, with its printed lines kept in a file so that its list of problems and its count of page errors can be read, and the Mac's safety check refused it. It was not reworded or tried again, and no further play was run. **Please run it** (it takes about twenty minutes), then read the last lines of the log, which say "page errors: N" and either "no problems" or the list of problems:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/play.mjs --run whole-2 --from 0 --to 6 > /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/pictures/whole-2.log 2>&1
```

The same play at the other laptop size, and the other flags, have not been run by the joined game's builders either:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/play.mjs --run whole-1366 --from 0 --to 6 --size 1366x768 --back --careless
```

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/play.mjs --run questions-1 --questions
```

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/play.mjs --run closings-1 --closings
```
