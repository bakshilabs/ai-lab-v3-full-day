# Rescue Crew, the joined game: notes

These notes were written on 16 December 2026 by the builder who repaired the joined game in the cloud copy, after the MacBook's whole play stopped with "the level 1-triage-desk did not open in the game". Nothing in the design, the words or the look was changed.

## How to play it

Serve `docs/redesign` and open `concepts/rescue-crew/game/index.html`, or let the play script serve it:

```
NODE_PATH=$(npm root -g) node docs/redesign/concepts/rescue-crew/game/play.mjs --run <new name>
```

The header of `play.mjs` lists its flags (`--from`, `--to`, `--size`, `--back`, `--careless`, `--questions`, `--closings`). Every run writes to a new folder under `pictures/`, with `sheet.jpg` holding small copies of every picture in order. In the cloud a whole play from level 0 to the world map takes about 97 minutes; on the MacBook it is many times quicker.

## Why level 1 did not open

The valley map ignores clicks for 600 milliseconds after it settles (`guardUntil` in `game.js`), on purpose, so that a click meant for the level that has just closed does not open another one. The play script waited only until the valley map had settled and then pressed the signboard. On the MacBook the picture and the check before the press take less than 600 milliseconds, so the press fell inside that moment, was ignored, and the script then waited three minutes for a level that had never been asked for. Rocket Base's script waits three seconds before it presses, which is why it passed.

The repair: `game.js` now tells the play script whether the guard is still on (`window.game.guarded`), and the script's `homeReady()` waits until it is off. The game itself behaves exactly as before.

## Other repairs to the play scripts (waiting properly, no check removed)

On this slow machine several fixed waits ended before the picture had finished moving. Each was changed to wait for the thing itself, with the same check afterwards.

1. `levels/0-the-big-snow/play.mjs`: the waits for the night and for the tower room after the ride were 15 seconds each and are now up to 150 seconds.
2. `levels/2-search-drone/play.mjs`: the hold that brings Scout low was a fixed 1.9 seconds; it is now held until Scout is low (at most a minute). After "Show me" the script now waits until the demonstration has ended before it checks that Scout went back up.
3. `levels/4-override-room/play.mjs`: after "Show me" the script now waits until the demonstration has ended before it checks that the handle is back in the middle.
4. `game/play.mjs`, the closing: after another answer the questions offer a quiet "Go on" as well (the questions never block), and the script took that for the settled way on and left question 1 unanswered. It now goes on only once the answer Florence meant shows. It also waits until the fact card has finished turning face up before it presses "Keep the card", because while the card is still edge-on the middle of the button is not under the mouse.

## What was played in the cloud copy (1280 by 720)

- Run `c7`, the whole game from a new game to the world map and back to the valley map at night: all seven levels opened from their signboards, each came back to the valley map and was counted as played, the closing's last press went to the world map with `?from=resc`, the world map showed Rescue Crew as finished, and coming back showed the valley map at 20.5 hours. There were no page errors and no errors inside the frames. The run found one problem: Override Room's own checks found four things (see below). Its contact sheet is `pictures/c7/sheet.jpg`.
- Route `--back` (`pictures/r-back/`): Triage Desk opened again from the valley map, offered "Skip the instructions", and the round map button led back to the valley map. No problems.
- Route `--careless` (`pictures/r-careless/`): no problems, but it proved little, because after a finished game no signboard is locked and the first played signboard is the opening, so the round map button was not pressed in the middle of a level. It should be run on a game part-way through.
- Route `--questions` (`pictures/r-questions/`): "Skip the questions" at the first question worked. No problems. There was no fact card on that visit, because the card had already been kept in the whole play.
- Route `--closings` (`pictures/r-closings/`): the closing with no discoveries, "My discoveries" on the valley map, and "Start a new game", which showed the title screen again with the record and the finished steps cleared. No problems.
- A second play of Override Room alone (run `c8-level4`) showed that the repaired wait after "Show me" passes; the overlap lines below were still to come when these notes were written.

## What is still wrong or unproved

1. Override Room: the overlap check finds the source card over the top edge of the "Look first" plate of the lever (pictures `L4/16-slip-link` and `L4/17-bridge-source` in run `c7`), and the "Look first" plate over the words "Your answer fitted the evidence" (`L4/44-brook-mark`), by a few pixels each time. The MacBook's play of the level did not find them, so they may come from the fonts on this machine. They were not changed, because moving them is a matter of the level's layout; the main session should look at the same pictures from the MacBook.
2. Search Drone: while Scout is low over a mark, Florence's band is empty (for example `L2/13-low-4`), although the rules ask for the band or a bubble always to hold the sentence of the moment. The script only logs this. A sentence would have to come from the writer.
3. The valley map's check of "the next press" sometimes reads no turning outline just after the map settles (for example after Resource Board and after Crisis Command in `c7`); before each signboard press it always read exactly one. This is most likely the moment before the pressable module's next update (every 260 milliseconds) on a slow machine.
4. Nothing was checked at 1366 by 768, and the whole play has not been run again on the MacBook since these repairs.
