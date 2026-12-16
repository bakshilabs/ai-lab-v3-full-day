# Rescue Crew: commands the Mac refused

The builder of the valley ran these commands on the MacBook, and the Mac's safety check refused them. They were not reworded or run another way. The main session may run them as they stand if they are still needed.

1. On 14 Dec 2026, an addition to `valley/layout.js` written with a shell here-document and followed by a syntax check. The same addition was then made as an ordinary edit of the file with the editing tool, and the syntax check was run as its own command and passed, so nothing is waiting on this one.

2. On 14 Dec 2026, a command that printed lines 11 to 20 of three level briefs, so that the builder could read where each level's people stand:

```
awk 'FNR>=11 && FNR<=20' /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/BRIEF.md /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/BRIEF.md /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/6-lanterns-on-the-hill/BRIEF.md
```

The builder read the same briefs with the ordinary file reader instead, as it had read every other brief, so nothing is waiting on this one either.

3. On 14 Dec 2026, the render of the final round of sample pictures (all ten postcards and the cards sample). The same script had run four times earlier the same day without a refusal (runs `test1` to `test4`), and this time the Mac refused it. **This one is waiting.** The pictures in `pictures/test4/` were made before the last changes to the cameras, the people's places, the haze, the snowflakes and the tower windows, and the cards sample has never been rendered. The command, exactly as it was refused:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/valley/shoot.mjs --out=test5
```

It serves `docs/` on port 8911, writes eleven pictures of 1280 by 720 and a contact sheet `sheet.jpg` to `rescue-crew/pictures/test5/`, and takes about three seconds a picture. The cards sample (`valley/cards-demo.html`) shows its photograph from `../pictures/samples/carpark.jpg`; after the run, copy `pictures/test5/carpark.jpg` to `pictures/samples/carpark.jpg` (or render with `--out=samples`) so that the photograph appears, and render `cards` once more.
