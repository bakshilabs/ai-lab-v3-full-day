# Power City, the opening: notes

Every word in this level is a placeholder taken from the brief, and the page says so in its corner.

## What the level is

The child starts on the world map, where the tram waits at the reserve's North Gate inside a yellow ring. One click starts a ride of about 27 seconds across Eco Town and over the river into Power City, from morning light to dusk, and ends inside the tram over the family's shoulders as it rolls along Eco Road. The camera then settles on Canal Square at 18:30, where Amara asks the child to choose the colour of their light from three lanterns. The light flies to the Grid Hall, the jars take the colour and a ring spreads across the canal. Six signs then turn yellow and the child switches the city on in any order. When the jars would fall below one, the Old Engine starts: it coughs, grey-brown beads run on the lines, the districts it lights flicker, and a flat grey-brown cloud drifts across the orange band of the sky and dulls it. When everything is on, the younger child points at the cloud, Amara pulls the dust sheet off the Forecaster, its eye lights and it prints, and one yellow button, "Go to the city map", appears in the band.

## Files

- `index.html`, `level.js` and `level.css`: the level.
- `ride-tram.js`: the tram with glass windows that the family rides.
- `props.js`: the lantern pole, the six switch signs, the ring on the canal and the pollution bank.
- `district-fx.js`: the orange band of the sky and the one large change each district makes in the fixed picture.
- `play.mjs`: plays the level with the mouse from start to finish (see below).
- `dev.mjs`: single pictures while building, saved in `pictures/dev/`.
- `QUESTIONS.md`: the choices the builder made where the brief was silent.

## How to run the checks

From this folder on the Mac:

- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs` plays the sample path and makes `pictures/sheet.jpg`.
- Add `--careless` for the careless child and the second opening with "Skip the ride" (`pictures/play-careless/`).
- Add `--size 1024x768` or `--size 1280x680` for the other sizes (`pictures/play-<size>/`).

Each run serves `docs/redesign` on port 8831 with its own server and stops it at the end. The clicks are real mouse moves and presses at pixel positions; the script reads where things are from `window.pc.where` but never calls the page's functions. It prints every page error, any word that is cut, past the window or under 14 pixels, anything with a yellow fill that cannot be clicked, an empty Florence box, the four counts and the record.

## What the last runs showed (7 Dec 2026)

- Sample path at 1280 by 720: no page errors, no word problems, nothing yellow that cannot be clicked, and Florence speaking in every picture. The whole run takes 70 seconds of machine time; a child who reads every sentence will take about two and a half to three minutes.
- The four counts: presses that only move the story on, 2 (the tram, then "Go to the city map"); real decisions, 7 (one colour and six switches); longest wait, 6 seconds (the arrival); first action, about 3.3 seconds after the map appears.
- The record `powercity.v1` after the sample path is `{"colour":"sky","done":[0]}`.
- Careless path: clicks on empty places, a double-click on the tram, signs clicked before a colour (nothing happens, as it should), Amara, the covered Forecaster and a jar clicked (they answer), violet double-clicked and then mint chosen, the stadium double-clicked and clicked again once lit (it wobbles and clicks, and is not switched twice), a lantern clicked after the first switch (it swings, and the colour stays), the pollution clicked, and the button double-clicked. No page errors; the colour recorded is mint; decisions 8. The level opens again by itself when played alone, the second opening offers "Skip the ride", and the skip lands on the square with the lanterns ready.
- 1024 by 768 and 1280 by 680: no page errors and no word problems.
- After each of the six clicks there is a picture (`pictures/play/12` to `17`), and each shows its district's change: warm light from the left for the homes, the tram's light and glow on the square, pink and teal light on the floor for the shops, a pink glow beyond the wheel for the glasshouses, floodlight beams over the Jar Hall for the stadium, and the wheel's lights.
- The message the level sends to the joined game is `{ powerCity: 'end' | 'next', part: '0-opening', level: 0 }`, and it shows the words given in `?next=` on its last button when it runs in a frame.

## What I could not check

I cannot hear the sounds, so I have not checked that the tram's roll and bell, the hum, the clicks, the bead tinkle, the jar tone, the engine's cough and chug and the `note` for the colour sound right together. I cannot judge how smooth the movement feels; the pictures are taken from a running page, not from a recording. Music is left to the joined game.

## The proud test

Round 1 was the first full build; round 2 moved Amara, the family and the Forecaster's cart so that none is cut or hidden, spread the lanterns so that their names do not touch, lifted the sign names clear of the band, gave the Forecaster's eye a glow and placed Amara beside the cart at the reveal, lowered the strongest district lights, fitted the map to narrower windows, and strengthened the tram's change.

1. **Is the level long enough?** Yes, for an opening: about two and a half to three minutes for a child who reads, with seven real decisions and a ride that sets the scene.
2. **Does it need more activities or scenes?** No. The brief fixes the steps, and adding to them would make the opening slower.
3. **Am I proud of it?** Mostly yes. The ride at dusk, the orange sky and the moment the light flies to the Grid Hall are the best of it. I am less proud of the end picture, which is bright and warm all over, so the difference between the bright districts and the dim flickering ones is clearer on the signs than in the city itself.
4. **Am I impressed by the experience?** Yes for the journey and the colour choice; less so for the trams, whose change is the quietest of the six.

## Weak points that remain

- With everything on, the picture is bright and warm all over; "half bright and half dim" reads mostly from the signs (cream against dull brown) and the flicker, not from the city.
- The trams' change is the quietest of the six: a sweeping headlight and a glow on the square floor, because the trams lie behind the camera.
- Amara is about 150 pixels tall and her lower legs are out of the picture; the brief asks for 200.
- Amara's coat covers the left edge of the "Homes" sign; the sign stays clickable.
- The view inside the tram is plain and its ceiling lamps are bright.
- The pollution shows in the strips of sky above the halls; most of the low sky is hidden by the buildings.
