# Notes on the signature interaction

Only the slice and the print exist. There are no instructions, no words in the band, no discoveries and no result screen. The words used are W-P13 ("Print") and W-P14 ("Faster").

`signature.js` holds the scene and the mechanics and touches no page. `level.js` holds the page, the buttons and the mouse. `shoot.mjs` takes the pictures and the strips, and `mouse.mjs` plays with the real mouse. Both use port 7163, so they are run one after the other.

## Sounds

Only that the function is called can be checked. Nobody has listened to any of these.

- The part tips onto a new face: "Part tips over", and more quietly when a short drag falls back.
- Each layer that the handle passes: "Layer tick", higher as the layer rises.
- The print: "Printer laying a layer", which follows the head, and turns sour over nothing.
- The tangle: "Print collapses". The good print: "Part pops free".
- The tray sets the part down: "Press and placement note".
- The clip test: "Clip test" three times, then "Good result". The Peg: "Snap" on its own picture.
- Gobble: "Gobble eats". Things that are only alive: "Toys" and "People".

## Checked with Node only

A short drag falls back, a long drag tips the part, the arrows go both ways, the cut stops at layers 0 and 40, and the part's lowest point stays on the desk all the way through a tip. The failed print takes 21.6 seconds from "Print" to a ready desk, and the good print 26.7 seconds, both at the first speed. These checks counted one second for the camera's glide of two seconds.
