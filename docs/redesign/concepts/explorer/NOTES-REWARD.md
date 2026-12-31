# The reward moment (engagement plan, E8)

Built on 31 December 2026 in `reveal.js` and `explorer.css`, as section E8 of `docs/redesign/engagement/BUILD-PLAN.md` says. The timings are written beside the styles under "the arrival". Every game that calls `reveal()` has it without any change of its own. `myDiscoveries()` shows the finished state at once, as before.

## Choices made where the plan was silent or did not fit

1. The arrival waits until the postcard's picture has loaded and the page has drawn the sheet, for 1.5 seconds at most. Without this a slow page skipped most of the movement.
2. A press on the yellow button during the arrival finishes it and also does the button's own work. A press anywhere else only finishes it.
3. The tune plays at the last stage that this child will see. That is after the stamp's card has turned over, or at the end of the arrival when there is no stamp, or on the Future Earth Explorer badge when that is shown.
4. The eight specks of ink lie only on the side of the stamp that is on the card, and on both sides of the card, so that they do not hang in the air beside it. The finished state in "My Discoveries" has them too. The Passport's small stamp does not.
5. Rule 14 of the plan is kept: the turning outline of the next press is hidden during the arrival and for three seconds after it, and again for three seconds from the tune. The button is there and works. Only the style changes (`data-ms-calm` on the body), so `data-press` is as it was.
6. With reduced motion the sounds keep their usual moments, everything is there at once, and the outline does not wait.
7. The badge now stands in a holder, `.ms-coin`, of the same 200 pixels, because the band of light needs a place of its own. `fit()` gives the same sizes.
8. E8 names only sounds of the level kit, so `reveal.js` does not import anything from `engage/`.
9. `build.mjs` copies the `.js` and `.css` files of `engage/`, and passes over the folder if it is not there.

## For the builders of the games

- Mars Landing, Mars Farm, Mars Signal Crisis and Mars Mayor play `chime()` just before they call `reveal()`, so two chimes are now heard about 0.8 seconds apart. The game's own chime could go.
- Space Station plays its own tune 0.3 seconds after the reveal begins, and the new tune follows at the last stage. Either that line goes, or the call passes `tune: false`.
- `rewards-demo/shots.mjs` takes pictures 01 and 02 about a second after the page is ready, which is now in the middle of the arrival. It needs about 1.5 seconds more before those two.

## What was proved

Pictures are in `pictures/reward-moment/`, with `sheet.jpg`: Eco Town, Mars Farm and the demonstration page. The five pictures of the arrival and the two of the landing are held at an exact moment of the real movement, because a picture in the cloud takes longer than the movement does. Every button was pressed with the mouse at the usual speed, at once, and with reduced motion.

A person must still judge the movement and the sounds on a computer with a graphics card and a loudspeaker.
