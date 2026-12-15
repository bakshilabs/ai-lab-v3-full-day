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

What to look for in those pictures, because none of it could be checked by eye: whether the visitors' faces are clear of the route cards (the cards sit just under each chin); whether Marlo's bubble, top right, covers his face; whether Tip and its jars are inside the picture at the left end; whether the block in the right-hand corner (the lines of a walk, "Walks so far" and "Back to Tip’s route") lies over the model's right edge or over Wren's row; whether the walk view's camera ends inside a tent; and whether the walk, which must cover up to about 70 units of path in 8 seconds, looks like a run.
