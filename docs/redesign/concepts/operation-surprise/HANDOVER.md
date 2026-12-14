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
