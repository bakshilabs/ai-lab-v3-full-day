# HealthTech Lab, the first step: the sample scene and the signature interaction

This folder holds step 1 of `BUILDER-RULES.md` and nothing else. `index.html` is the scene to be watched. `touch.html` is the pad and the strap. No other level, menu or ending exists yet.

## State

- The first pictures were taken on 31 December 2026 (`pictures/latest-*.jpg`). An independent design agent judged them in `JUDGMENT.md`, and its sixteen changes were then made in the code. The pictures of this second round go to new folders, and their sheets are `pictures/round2-*.jpg`.
- When these notes were written, the second round had not been seen in a browser. It was checked with plain Node: every file parses, `../model-check.mjs` gives every result, the scene's clock and the marks were run with a stand-in for the page, `layout-check.mjs` drew the shapes plainly (`pictures/check-r2-*.png`), and `light-check.mjs` worked out the strength of the sunbeam, the dust, the sky, the colour of Edie's cheeks and the room above her head. Nobody has heard the sounds.

## Where things are

- `../layout.js` holds every position as numbers. `../signal-model.js` holds what the pads feel.
- `../mats.js` holds materials and shapes, `../hand.js` the hand in skin, plastic and light, `../folk.js` Edie, `../things.js` the small things, `../lab.js` the room and the bench, `../fx.js` the ribbons, beads, ring, flecks and steam, `../bench-drag.js` the two feels, and `../lab-sound.js` the sounds.
- `scene.js` joins them. `touch.js` adds the child's hand. `window.lab` is for scripts only.

## What comes from the shared shell

- `look.js` gives the soft shadows, the beams, the dust, the reflections, the depth of field and the glow. `feel.js` gives the grip (press and drag, or click and click). `../../../pressable/` marks what can be pressed; this page has no ring of its own. `sound.js` gives the sound engine and the shared sounds. All three arrived while this was being built, so no shell function was made again here.
- `lookOn()` hides the note about a trial level, so this page no longer hides it itself. This game's own tones follow a value and not a speed, because they are given their value directly. `shoot.mjs --part=strip` still takes the strip of frames.

## Where the build differs from the paper

- The Signal Wall is about 2.9 units wide and not 6. With a wall of 6 units the picture positions in the brief for level 1 cannot be met, so the positions were kept.
- The cables run along the front of the arm rest and not behind the arm, because behind the arm they could not be seen.
- The camera looks at the street side with its three arched windows, so that a window can stand behind the bench as the sample asks.
- Rivet cannot be counted on from camera place A: almost no floor is in view. The camera was not moved for him, as the judgment recommends. On paper, the places that show floor are camera place B of level 1 (pulled back), the arrival in the opening, and the Lab map, which is the whole room with its street wall removed. None of them is built yet, so this is not proved.
- The picture is 1280 by about 530 and not 524, because Florence's band is 190 pixels high.
- The strap that can be tightened belongs to the middle pad and the pad that can be moved is the third one, as in the level's starting state. In the interaction Edie makes only the turn.
- A missed movement gives its soft sound only the first time after a copied one, so that it does not repeat every two seconds.

## What the judgment changed (its numbers)

1. Three beams four times as strong, paler, with larger and brighter dust. The left one falls behind the left end of the Signal Wall.
2. A plain pale sky stands behind the windows in place of the street; the steel bars are thicker so that they can be seen through the blur; coral brick runs round each arch; the far blur is a third less and the near blur is the same.
3. The two bright spots were two lamps of the scene mirrored in the dark glass. The glass no longer mirrors them.
4. One more lamp lies from the wall along Edie's cheek, spectacles and sleeve, and one lies on the bench. Both follow the ribbons.
5. Beads of light run only along the cables.
6. The scene pictures are 2.5 seconds apart.
7. The printer's light is teal-white, larger, and travels further. For Rivet see above.
8. The chair's lever is hidden in this view. The chair still has it.
9. Each click of the strap adds about 11 pixels of tail, sinks the strap 2, 4 and 6 pixels into the cloth, and flattens the pad. The loose pad tips and shows a dark gap. The tab is 47 pixels across and the place to click is 60.
10. Each place is a solid thin ring with a shallow dimple.
11. While a pad is held, every free place turns white and breathes, and the place it would drop into fills with the pad's colour.
12. The missed turn is a solid thin cream line.
13. The ring's reflection in the bench is less than a third as bright, and blurred.
14. The pad has the shared travelling band until it has been moved once, and then the strap's tab has it. The pad that can be moved has a yellow skirt and the tab that can be pulled is yellow; both are part of the thing.
15. The Helper Hand is a third larger and stands nearer, inside the sharp layer. The brief fixes its place only for camera place B, so it was made larger here. It copies whatever the hand of light copies.
16. The figures sit closer under their rings and bend with the cloth; Edie's bun is lower (about 19 pixels clear at the least); her resting hand lies on the cushion; the ribbons' end marks are flat drawings on the glass.

## Sounds

All are made in the browser and stand in for recordings. The scene plays the quiet air of the room, one soft tone for each pad (D4, F sharp 4 and A4) that swells with its signal, and a shimmer while the hand of light moves. The interaction adds a cloth slide whose pitch rises with speed, a tick at each place, a snap, a ratchet click that rises with each step, a rasp in the tone of a loose pad, a crackle from a shaky hand of light, two glassy notes for a copied movement and one low note for a missed one. Sound begins at the first press on the page.
