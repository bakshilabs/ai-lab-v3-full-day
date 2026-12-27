# The opening: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/0-opening/index.html`. `?at=<name>` opens one step alone (the names are in `BRIEF.md`), `?again=1` is the arrival seen again from the map, and `?speed=<n>` plays faster for checking.

- `node shot.mjs [names] [--size 1366x768] [--name words]` takes single pictures.
- `node play.mjs [--careless] [--size 1366x768] [--short] [--name words]` plays the opening with the mouse.

Both need `NODE_PATH=$(npm root -g)` and use port 9400. Every run writes a new folder in `pictures/`, with a contact sheet `sheet.jpg`.

## The files

`level.js` is the order of the opening. `frame.js` holds what the opening and the closing share: the layer of the brief's pixels, the films with "Pause", and the grey yard. `words.js` holds the writer's words. `hand.mjs` is the hand of the check scripts, and the closing uses it too.

## The rule for the turning outline

It is "Start" on the title. On the world map it is the sign of this game. During the ride nothing has it. In the yard it is "Next". While the neighbours wait it is Amir's ring, because he stands nearest the middle, until the first click. Then nothing has it until two neighbours have been met, and then it is "Come inside". On the briefing it is "Begin".

## Choices made where the brief left room

- The road behind Greta at the first moment of the ride runs on between twelve more homes, so that it does not end in the picture.
- The yellow rings have a radius of 35 pixels, so that each ring is whole above the band. The whole figure of a neighbour can be clicked.
- The film of Greta at the door lasts under four seconds and has no "Pause".
- The bubble of a neighbour stands above that neighbour's head and covers nobody's face.
- W4 stays in the band until the first neighbour is clicked.

## Weak points

- In the check browser the pictures are drawn without a graphics card, about one a second, so the crossing of the bridge and the film at the door were judged from single pictures (`shots-t2-1280/bridge.jpg`) and not as movement. Sound has not been heard.
- In the careless play eight of eleven toys in the yard moved when they were clicked. The three that did not are the flag and two boxes that stand behind other boxes.

## The plays

| Play | 1280 by 720 | 1366 by 768 |
|---|---|---|
| Careful | `pictures/play-careful-1280-a2/`, 12 pictures, no fault | `pictures/play-careful-1366-a3/`, 12 pictures, no fault |
| Careless | `pictures/play-careless-1280-a2/`, 6 pictures, no fault | `pictures/play-careless-1366-a4/`, 6 pictures |

In the careful play the child makes eight decisions and is moved on by a button three times.

## The four questions of the proud test, answered by the builder

1. **Is it long enough?** Yes. It is meant to be short: the ride, five people to meet and the briefing.
2. **Does it need more activities or scenes?** No. It teaches nothing and tests nothing, as the brief asks.
3. **Am I proud of it?** Mostly. The ride and the group of neighbours are good. The ride has not been judged as movement.
4. **Am I impressed by the experience?** Not known until somebody has played it on a computer with a graphics card and with sound.
