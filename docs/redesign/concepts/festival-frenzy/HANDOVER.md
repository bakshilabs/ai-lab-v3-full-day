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
