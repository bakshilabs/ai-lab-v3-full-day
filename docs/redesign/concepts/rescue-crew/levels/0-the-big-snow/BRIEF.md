# Level 0, the opening: The Big Snow

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 4 minutes with the journey. Port 8911.

## What this level is for

It brings the child into the valley, lets them put their own mark on the crew, introduces Captain Ife, Tally and the three lamps, and gives the whole idea of the hour in one small, friendly experience: Tally is very sure about something, the child looks with their own eyes, and it is not so, because Tally's news was old.

No Discovery Points are earned in the opening. The Discoveries line hangs in plain canvas from step 3 onward so that the child has seen it.

## Place, camera, time and light

- **The world map and the ride** are as section 6 of the direction says.
- **The watch tower at 6:30.** The room is round, with boarded walls painted cream, a ring of seven tall windows, a brass telescope on a stand in the middle, a small stove, and a row of hooks with coats. Outside, the whole valley lies under deep fresh snow in blue dawn light that turns pink during the level. No window in the valley is lit yet except the bakery's.
- **The camera** stands at a child's height just inside the room, looking out through the three middle windows to the east and south-east, so that the bridge is at the right, Mill Pond in the middle and the edge of Eco Town with the bakery at the left. Captain Ife stands at the left of the picture, at least 380 pixels tall, with her mug. Tally stands at the right on its wheels, at least 220 pixels tall. Maple lies by the stove. The telescope is in the middle of the lower half of the picture, at least 260 pixels long.
- **The telescope's view** is a round window 300 pixels across that appears in the upper middle of the picture while the child is turning the telescope, showing what the telescope sees, large and sharp, with a soft dark rim.

## Step by step

1. **The world map.** Games 1 to 10 are shown as finished and Rescue Crew's small coral plot glows softly. Florence: "Snow is on its way to the valley by the river. Beacon Station has asked for you." One yellow button: "Go to Rescue Crew". The first action is possible within 4 seconds.
2. **The ride and the night**, 12 seconds and then 4 seconds, as the direction says. Florence, during the ride: "Bo is taking us over the bridge in the snowplough. Look, the first flakes are falling." During the night: "It snowed all night. The clock on the tower says half past six."
3. **Captain Ife and the colour.** The tower room. Captain Ife, in a bubble by her head: "Good morning, Commander. Today you are in charge. Every crew flies its own colour. Which is ours?" Five flags hang on the coat hooks, each on a yellow plate and each at least 90 pixels wide: teal, purple, blue, green and pink. None is yellow, coral or orange. A click on a flag is a decision. The flag runs up the pole outside the window, Captain Ife's scarf and Maple's scarf take the colour, and Tally's stripe takes it. The child may change it as often as they like before going on.
4. **The emblem.** Three round wooden badges appear on the window sill, each on a yellow plate: a snowflake, a lantern and a paw print. A click is a decision. The badge appears on the flag. Florence: "That is your crew. You can change the colour or the badge now, and it will be on everything today." Button at the right end: "Meet Tally" (moving on).
5. **Tally prints three slips.** Tally rolls forward, ticks, and prints three pale blue slips with dotted edges, which hang on a rail under the windows, each at least 230 pixels wide with words of at least 16 pixels:
   - "Bridge Road is clear." Three lamps lit. "Very sure."
   - "Mill Pond is frozen over." Two lamps lit. "Fairly sure."
   - "The bakery is open." One lamp lit. "Not sure."

   Florence: "This is Tally. Tally reads every report and prints what it thinks is so. The little lamps show how sure Tally is. You can click a slip to see where it came from." Each slip is on a yellow plate. A click opens the source card:
   - Bridge Road: "From the evening patrol. Yesterday, 18:00." with the faded "old news" stamp.
   - Mill Pond: "From Snow Post 2. Today, 6:00."
   - The bakery: "No report today. On most days the bakery opens at 6:00."

   Opening a source card counts as a decision the first time for each slip.
6. **The telescope.** When the first source card is closed, or after 8 seconds, Captain Ife says: "Tally cannot look out of the window. You can. Turn the telescope and see for yourself." The telescope stands on a yellow plate. The child drags it left and right; it turns smoothly through the three windows and the round view shows what it points at. Three small pennants flutter in the valley, at the bridge, the pond and the bakery, each in the crew's colour with a thin yellow ring, so the child knows where to aim. The click-then-click way: a click on a pennant swings the telescope to it in one second, and Florence says so: "You can drag the telescope, or click a little flag in the valley."
7. **Looking.** When the telescope points at a pennant, the round view shows the place and a yellow button "Take a photograph" appears under the round view. The camera of the room does not move. Each photograph is a decision. The photograph, with a white border, flies down and hangs beside the matching slip.
   - **The bridge:** the bridge hill is under a deep, smooth drift up to the top of the fence posts, and Mrs Pell is at her hut door with a shovel, waving. Florence: "Bridge Road is under deep snow. Tally was very sure, and it is not so. Tally's report was from last night, before the snow."
   - **Mill Pond:** the pond is white and hard, and six ducks stand on it looking puzzled. Florence: "The pond is frozen. Tally was fairly sure, and it is so."
   - **The bakery:** the bakery's window is lit amber, steam rises from its chimney, and the baker is sweeping the step. Florence: "The bakery is open. Tally was not sure, because nobody had told it. It is so all the same."
8. **The result, evidence first.** When all three photographs hang beside their slips, each pair is joined by a short line, and under each pair a small card says "You saw: not so", "You saw: it is so" and "You saw: it is so". The bridge pair gets a small cross and the other two a tick, after the cards. Florence: "Tally was most sure about the one thing that was wrong. Being very sure is not the same as being right. It depends where the news came from." Captain Ife: "That is why the station has a commander. Tally is quick. You can look."
9. **The telephones.** A soft two-note chime begins downstairs, then a second. Maple lifts her head. Captain Ife: "The telephones. Here we go, Commander." The tower clock shows 7:30. Button at the right end: "Go down to the Call Room", or the words given by `?next`.

## What each choice changes

- The colour and the emblem are on the flag, the vehicles, the scarves, Maple, Scout's stripe, the pennants of the Discoveries line and the "Checked" flags in every later level and on the valley map.
- The order in which the child looks at the three places changes nothing else. The child must photograph all three to go on, and Florence's words in step 8 are the same for every child.

## The record

Field `crew`: `{ colour: 'teal' | 'purple' | 'blue' | 'green' | 'pink', emblem: 'snowflake' | 'lantern' | 'paw', looked: [ the order of the three places ] }`. Ready-made value: `{ colour: 'teal', emblem: 'lantern', looked: ['bridge', 'pond', 'bakery'] }`.

## Sounds

Wind in the window frames, the stove ticking, a far church clock; the kit's note for the flag and the badge; the flag running up with a flap; Tally's tick and paper whirr; a soft brass creak as the telescope turns; a camera click; the ding at step 8; the telephones' chime; the tune.

## The four counts expected

Presses that only move on: 3 ("Go to Rescue Crew", "Meet Tally" and the last button). Decisions: at least 5 on the sample path (colour, emblem and three photographs). Longest wait: 12 seconds (the ride). First action: within 4 seconds.

## The sample path for `play.mjs`

Press the map button; choose purple, then change to teal; choose the lantern; open the source card of the Bridge Road slip; drag the telescope to the bridge and photograph it; click the pennant at the pond and photograph it; click the pennant at the bakery and photograph it; go on.

## Names for `?at=`

`map`, `ride`, `colour`, `slips`, `telescope`, `result`, `end`.

## Finished when

- The valley through the windows is a picture to be proud of: blue and pink snow, depth, the bridge, the pond and the bakery all plainly findable.
- Captain Ife's face can be read and she looks at whatever the child is doing.
- The telescope follows the pointer smoothly, the round view never covers a slip or a person's face, and the room's camera never moves.
- The three slips, their lamps and their words are whole and readable, and no slip is yellow.
- The crew's colour shows on the flag, both scarves and Tally within one second of the click.
- No button appears where the child has just pressed another.

## The three things most likely to go wrong

1. The telescope is fiddly. It must turn only left and right, slowly enough to stop on a pennant, and settle onto a pennant when it comes within a small angle of it.
2. The three places cannot be found in the snow. Give each a plain landmark (the bridge's arch, the pond's ring of reeds, the bakery's lit window) and the fluttering pennant.
3. The lesson reads as "Tally is silly". Florence's and Captain Ife's words must stay as written: Tally is quick and useful, and its news was old.
