# The Big Snow: builder's notes

## What the level does

The level opens on the Rescue Crew title and its Start button. After Start, the world map shows games 1 to 10 as finished, and the Rescue Crew sign is the next press while Florence says that snow is on its way. The camera dives over the valley and fades in at dusk. Bo drives the snowplough over the bridge for twelve seconds while the first flakes fall, and then the night passes in four seconds: the snow deepens in the yard and the tower clock reaches 6:30. On a second visit, "Skip the ride" is offered.

In the tower room, Ife asks for the crew's colour. The child picks one of five flags, the flag runs up the pole, and the scarves take that colour. The child then picks one of three wooden badges, and "Meet Tally" appears. Tally prints three slips over three pages of instructions. The slips sit on yellow plates; clicking a slip opens a card that says where the report came from.

Ife then hands over the telescope. The second instruction page is a try-it page with "Show me". The child drags the telescope or clicks a little flag in the valley; the round view shows the place, and "Take a photograph" puts the photograph beside its slip. A click on nothing says what can be clicked instead. When all three places are photographed, lines join each slip to its photograph, "You saw:" cards appear, and the cross and ticks follow. Florence's sentence and then Ife's are held for the child to read. The chimes ring, the clock shows 7:30, and "Go down to the Call Room" ends the level. The record keeps the crew's colour, its badge and the places looked at.

## The last checks

The last full play (`play.mjs --run=r3 --second`, 1280x720) found no problems: at most one next press on every screen, no forbidden words, the start shown after 0.3 seconds, the three thirty-second waits unchanged, and no discoveries. The counts were 3 moves on (4 when the last button is pressed), 7 decisions, 11 page presses, a longest wait of 12.1 seconds, and a first action after 2.1 seconds. The key screens at 1366x768 (`--run=k4-1366`) also passed.

Contact sheets: `pictures/r3/sheet.jpg` and `pictures/k4-1366/sheet.jpg`.

## The four questions

1. **Is it long enough?** Yes for an opening level. A first play lasts about three minutes of the child's own actions, plus the reading time on the held sentences, which is right for a level whose job is to set up the crew and show once that being very sure is not the same as being right.
2. **Does it need more activities or scenes?** No new activities are needed. The level would gain most from making the ride brighter, so that it reads as dusk and not as night.
3. **Am I proud of it?** Mostly yes. The tower room, the telescope and the moment when the very sure slip turns out to be wrong work well. I am not yet proud of the ride's darkness or of the round view covering one of the little flags.
4. **Am I impressed by the experience?** Yes by the telescope and the result, which feel like a real discovery. Less so by the ride, which is long to sit through and hard to see.

## What is still wrong

- The ride is dark: it looks more like night than dusk.
- The tower clock is hard to read in the night picture.
- The telescope's round view covers the bridge flag's ring, which sits underneath it.
- The level counts 11 page presses, not the brief's 7, because "Take a photograph" waits until "Next" has been pressed on the try-it page.
- The flags are a column at the left of the screen, not flags on hooks in the room.
- The world map's chapter sign reads "Rescue CrewNext" with no space between the words. The sign is drawn by the shared world folder, which this builder did not change.
- A fault found and repaired in round 3: in a level opened at a later step, the shared kit's rule for canvases stretched the three badges into one wide oval. The level's own stylesheet now keeps each badge's picture in its own circle.
