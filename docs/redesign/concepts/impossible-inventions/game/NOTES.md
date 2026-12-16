# Impossible Inventions, the joined game (game/)

These notes were written on 16 December 2026 by the Opus builder who joined the seven levels into one game. Nothing in the levels, the yard or the shared folders was changed; everything new is in this folder.

## What exists

`index.html`, `game.js` and `game.css` are the joined game. Opening `game/index.html` shows the opening level's title screen with its one "Start" button. The opening level then shows the shared world map and the ride into the fair itself, and the game shows nothing of its own over those three parts.

After each level the game glides down into the yard map. The yard map is the fair's yard, rebuilt from the levels' own record each time it shows, with one banner on a pole beside each level's place: the gate for the opening, the Brief Board, the tent, the child's shed, the Crash Dome, the tower and the stage. The banner of the next level is open and is the only thing with the turning outline. A played level's banner shows a tick and opens the level again. A level that is not open yet shows a plain shield; pressing it makes the banner flap and Florence says why it is not open. Florence says in her band what is next. The marks of the child's work stand in the yard: the brief card on the board, the drawings on the wall, the prototype on its trolley, the puddles by the dome, the invention on the tower and the rosette. The map's light follows the hour of the newest level played, from morning to night.

The one round map button sits in a level's corner and opens the yard map. On the yard map the round button with the globe goes to the shared world map (`../../world/index.html?from=inv`). The yard map's top right holds "My discoveries" (the shared discovery glass with this game's fact card), "Start a new game" (it asks first, then clears this game's record, its finished steps, its discoveries, its instruction runs, the ride and the kept stand, and opens the opening level), and the music switch. Each level and the map have their own background music, reused from the four pieces chosen for Eco Town, because the owner has not chosen music for Impossible Inventions.

The record on the device is `inventions.v1` (written by the levels), `inventions.game.v1` (the finished steps, kept as `{done:[...]}`) and `inventions.discovery.v1`. The Prize-Giving closes the game with its Mission Debrief and three questions, the fact card or Florence's sentence about the card lying face down, the photograph and "Go to the world map", which marks the game as finished on the world map.

`play.mjs` plays the joined game with the mouse through each level's own play script. Its flags are `--from N --to M`, `--back`, `--careless`, `--questions`, `--closings`, `--size 1366x768` and `--run <name>`. `shot.mjs` takes single pictures of the yard map at a given number of played levels (`--q=map=3`) and checks that no banner lies over another or over the buttons.

## What was played

The whole game was played straight through at 1280x720 three times, from a new game to the closing. Run `w3` played every level with no page errors and stopped in the closing's questions, because the play script took "Go on" for the end of the questions; it also found the open banners of Frankenstein Builder and The Prize-Giving lying over the ticks of their neighbours. Run `w4` played every level with no page errors; The Prize-Giving's banner was clear, Frankenstein Builder's banner still touched Crazy Brief's tick, and the run stopped at question 3, where Florence had shown the answer she meant and the third answer had gone. Both faults were repaired after `w4` (Frankenstein Builder's banner was moved to the front of the child's shed, and the play script stops answering when the answers have gone), but the third round, `w5`, was refused by the Mac's safety check and has not been run. So no whole play has yet passed from start to finish, and the closing's fact card, photograph and arrival on the world map have not been reached in a whole play. The command is in `../HANDOVER.md` under "The joined game".

The pictures of `w4` are in `pictures/w4/`, with the contact sheet `pictures/w4/sheet.jpg`. In them every level opens from its banner, each level's own steps play as its own play script expects, the record and the discoveries grow level by level (all fifteen discoveries of levels 1 to 5 were awarded), and every level returns to the yard map with a glide and is counted as played.

## What is still wrong or not checked

1. The third whole play, `w5`, has not been run, so the two repairs after `w4` are not yet seen working.
2. The yard map has not been checked again after the last banner move (`shot.mjs --run=m5` was refused).
3. `--back`, `--careless`, `--questions`, `--closings` and the size 1366x768 have not been played.
4. The levels' own checks found things that are not faults of the joined game and were not repaired here: the opening's tickets lie over one another (10 findings), Idea Storm's rings and name labels touch one another (12), Crash Test's weigh-in once took longer than seven seconds (1), and Inventor Showdown's first ride took longer than six seconds and its evidence cards lie over a ribbon (3 or 4).
5. The questions the joined game raised for the owner are items 102 to 111 in `../QUESTIONS.md`, and the sentences the joined game needs that no plan gives are at the end of `NEW-WORDS.md`.
