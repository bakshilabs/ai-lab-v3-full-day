# Level 0, the opening: The Big Snow

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. The words in quotation marks below are the plan's working words for the child's screen and are used exactly as written until the Sonnet 5.5 writer's words replace them; a place marked with a number such as (W6) takes its sentence from `../../WORDS-NEEDED.md` once it is written. Nothing on the screen says "trial" or "placeholder". About 4 minutes with the journey. Port 8911.

## What this level is for

It brings the child into the valley, lets them put their own mark on the crew, introduces Captain Ife, Tally and the three lamps, and gives the whole idea of the hour in one small, friendly experience: Tally is very sure about something, the child looks with their own eyes, and it is not so, because Tally's news was old.

No discovery is awarded in the opening. The level calls `glass(DISCOVERIES, { slip: 'top' })` when the tower room appears, so Florence's discovery glass stands in her band from step 3 onward and the child has seen it. The glass is not shown on the title screen, on the world map or during the ride.

## Place, camera, time and light

- **The title screen, the world map and the ride** are as section 6 of the direction says, built with the shared world module. The tower room is not built or started behind them.
- **The watch tower at 6:30.** The room is round, with boarded walls painted cream, a ring of seven tall windows, a brass telescope on a stand in the middle, a small stove, and a row of hooks with coats. Outside, the whole valley lies under deep fresh snow in blue dawn light that turns pink during the level. No window in the valley is lit yet except the bakery's.
- **The camera** stands at a child's height just inside the room, looking out through the three middle windows to the east and south-east, so that the bridge is at the right, Mill Pond in the middle and the edge of Eco Town with the bakery at the left. Captain Ife stands at the left of the picture, at least 380 pixels tall, with her mug. Tally stands at the right on its wheels, at least 220 pixels tall. Maple lies by the stove. The telescope is in the middle of the lower half of the picture, at least 260 pixels long.
- **The telescope's view** is a round window 300 pixels across that appears in the upper middle of the picture while the child is turning the telescope, showing what the telescope sees, large and sharp, with a soft dark rim.

## Step by step

1. **The title screen.** The world lies under slow block clouds. Over it stand the name "Rescue Crew" in large white words with a dark edge and one large yellow button, "Start", which is the next press. There is no band, no map button and no glass. The first action is possible within 4 seconds.
1a. **The world map.** The press starts the music and the wind, and the clouds part. Games 1 to 10 appear as finished with their ticks (`worldState('resc').done`), the ribbon of light runs along the roads to Rescue Crew's small coral plot, and Rescue Crew's sign pops last with the shared word for "next". The sign is the next press and the only thing that can be pressed. Florence, in the band, when the sign pops: "Snow is on its way to the valley by the river. Beacon Station has asked for you." A press on the sign before the arrival has finished shows its end at once and starts the journey.
2. **The dive, the ride and the night**: 3 seconds, 12 seconds and then 4 seconds, as the direction says. Florence, during the ride: "Bo is taking us over the bridge in the snowplough. Look, the first flakes are falling." During the night: "It snowed all night. The clock on the tower says half past six." These sentences only accompany what is seen, and the second is still in the band when the tower room appears. A child who has seen the ride before has a small still yellow button, "Skip the ride", at the left end of the band.
3. **Captain Ife and the colour.** The tower room is built and started now, and the glass appears in the band. Captain Ife, in a bubble by her head: "Good morning, Commander. Today you are in charge. Every crew flies its own colour. Which is ours?" The bubble stays until the child clicks a flag. Five flags hang on the coat hooks, each on a yellow plate and each at least 90 pixels wide: teal, purple, blue, green and pink. None is yellow, coral or orange. The five are equal choices, so none has the turning outline. A click on a flag is a decision. The flag runs up the pole outside the window, Captain Ife's scarf and Maple's scarf take the colour, and Tally's stripe takes it. The child may change it as often as they like before going on.
4. **The emblem.** Three round wooden badges appear on the window sill, each on a yellow plate: a snowflake, a lantern and a paw print. A click is a decision. The badge appears on the flag. Florence: "That is your crew. You can change the colour or the badge now, and it will be on everything today." The flags and the badges stay pressable. Button at the right end: "Meet Tally" (moving on), which is the next press once a colour and a badge are chosen.
5. **Tally prints three slips.** Tally rolls forward, ticks, and prints three pale blue slips with dotted edges, which hang on a rail under the windows, each at least 230 pixels wide with words of at least 16 pixels:
   - "Bridge Road is clear." Three lamps lit. "Very sure."
   - "Mill Pond is frozen over." Two lamps lit. "Fairly sure."
   - "The bakery is open." One lamp lit. "Not sure."

   Florence's words are an instruction run of three pages (see "Instruction pages and held sentences" below): "This is Tally. Tally reads every report and prints what it thinks is so."; "The little lamps show how sure Tally is."; "You can click a slip to see where it came from." After the last page each slip is on a yellow plate, and the Bridge Road slip is the next press. A click opens the source card:
   - Bridge Road: "From the evening patrol. Yesterday, 18:00." with the faded "old news" stamp.
   - Mill Pond: "From Snow Post 2. Today, 6:00."
   - The bakery: "No report today. On most days the bakery opens at 6:00."

   Opening a source card counts as a decision the first time for each slip.
6. **The telescope.** The child must open one source card to go on. When the first source card is closed, the telescope run begins: two pages, the second a `tryIt` page. Captain Ife, in her bubble: "Tally cannot look out of the window. You can. Turn the telescope and see for yourself." Then Florence: "You can drag the telescope, or click a little flag in the valley.", with "Show me". Nothing here happens after a number of seconds. The telescope stands on a yellow plate. The child drags it left and right; it turns smoothly through the three windows and the round view shows what it points at, while it is turned and not afterwards. Three small flags flutter in the valley, at the bridge, the pond and the bakery, each in the crew's colour with a thin yellow ring, so the child knows where to aim. The clicking twin: a click on a little flag swings the telescope to it in one second. The source cards of the three slips stay open to the child for the rest of the level.
7. **Looking.** When the telescope points at a little flag, the round view shows the place and a yellow button "Take a photograph" appears under the round view and is the next press. A click on the room or the sky that does nothing gets the soft note and Florence's sentence (W6), which says to turn the telescope to a little flag. After each photograph, Florence's sentence about it stays in the band until the child next turns the telescope. A place can be photographed again, and the new photograph takes the old one's place. The camera of the room does not move. Each photograph is a decision. The photograph, with a white border, flies down and hangs beside the matching slip.
   - **The bridge:** the bridge hill is under a deep, smooth drift up to the top of the fence posts, and Mrs Pell is at her hut door with a shovel, waving. Florence: "Bridge Road is under deep snow. Tally was very sure, and it is not so. Tally's report was from last night, before the snow."
   - **Mill Pond:** the pond is white and hard, and six ducks stand on it looking puzzled. Florence: "The pond is frozen. Tally was fairly sure, and it is so."
   - **The bakery:** the bakery's window is lit amber, steam rises from its chimney, and the baker is sweeping the step. Florence: "The bakery is open. Tally was not sure, because nobody had told it. It is so all the same."
8. **The result, evidence first.** When all three photographs hang beside their slips, each pair is joined by a short line, and under each pair a small card says "You saw: not so", "You saw: it is so" and "You saw: it is so". The bridge pair gets a small cross and the other two a tick, after the cards. Florence: "Tally was most sure about the one thing that was wrong. Being very sure is not the same as being right. It depends where the news came from." This is held until the child presses "Next". Then Captain Ife, in her bubble, also held: "That is why the station has a commander. Tally is quick. You can look."
9. **The telephones.** A soft two-note chime begins downstairs, then a second. Maple lifts her head. Captain Ife: "The telephones. Here we go, Commander." The tower clock shows 7:30. Button at the right end, and the next press: "Go down to the Call Room", or the words given by `?next`.

## What each choice changes

- The colour and the emblem are on the flag, the vehicles, the scarves, Maple, Scout's stripe and the "Checked" flags in every later level and on the valley map.
- The order in which the child looks at the three places changes nothing else. The child must photograph all three to go on, and Florence's words in step 8 are the same for every child.

## The record

Field `crew`: `{ colour: 'teal' | 'purple' | 'blue' | 'green' | 'pink', emblem: 'snowflake' | 'lantern' | 'paw', looked: [ the order of the three places ] }`. Ready-made value: `{ colour: 'teal', emblem: 'lantern', looked: ['bridge', 'pond', 'bakery'] }`.

## Sounds

Wind in the window frames, the stove ticking, a far church clock; the kit's note for the flag and the badge; the flag running up with a flap; Tally's tick and paper whirr; a soft brass creak as the telescope turns; a camera click; the ding at step 8; the telephones' chime; the tune.

## The four counts expected

Presses that only move on: 4 ("Start", Rescue Crew's sign, "Meet Tally" and the last button). Presses on instruction pages and held sentences are counted apart: 7 on the sample path. Decisions: at least 5 on the sample path (colour, emblem and three photographs). Longest wait: 12 seconds (the ride). First action: within 4 seconds.

## The sample path for `play.mjs`

Press "Start"; wait for the arrival and press Rescue Crew's sign; watch the ride; choose purple, then change to teal; choose the lantern; press "Meet Tally"; read the three pages about Tally, pressing "Back" once and "Next" again; open the source card of the Bridge Road slip and close it; read Captain Ife's page; on the `tryIt` page press "Show me" and then drag the telescope to the bridge and photograph it; click the little flag at the pond and photograph it; click the little flag at the bakery and photograph it; press "Next" twice at the result; go on. With `--second`: start a game part-way through and confirm that the valley map shows and the title screen does not; then open the level again, press "Skip the ride" and "Skip the instructions".

## Instruction pages and held sentences

- **Run `rescuecrew.tower.tally`** (step 5), in Florence's band. Page 1: "This is Tally. Tally reads every report and prints what it thinks is so." `point()` rings Tally. Page 2: "The little lamps show how sure Tally is." `point()` rings the lamps of the three slips. Page 3: "You can click a slip to see where it came from." `point()` rings the three slips. The last button says "Next".
- **Run `rescuecrew.tower.telescope`** (step 6). Page 1, Captain Ife's bubble: "Tally cannot look out of the window. You can. Turn the telescope and see for yourself." `point()` rings the telescope. Page 2, Florence, a `tryIt` page: "You can drag the telescope, or click a little flag in the valley." The practice thing is the telescope and the three little flags. `ready()` is true when the child has pointed the telescope at any little flag. "Show me" plays a drawn pointer that drags the telescope to the pond's flag and back to the middle; it takes no photograph and writes nothing.
- **Held with "Next":** Florence's result sentence and Captain Ife's sentence in step 8.
- **Stays until the child's next action:** Captain Ife's question about the colour (until a flag is clicked), Florence's sentence in step 4, Florence's sentence after each photograph, and Captain Ife's last sentence in step 9.
- On a second play, the first page of each run offers "Skip the instructions".

## The next press and the address of each step

Each address is given as `?at=<name>` and shows that step alone.

| Address | What it shows | The one next press |
|---|---|---|
| `title` | the title screen | "Start" |
| `map` | the world map at the end of the arrival | Rescue Crew's sign |
| `ride` | the plough on the bridge | none ("Skip the ride" is still) |
| `night` | the night passing | none |
| `colour` | Captain Ife and the five flags | none; the flags are equal choices |
| `emblem` | the three badges | "Meet Tally", once both are chosen |
| `tally-1`, `tally-2`, `tally-3` | the three pages about Tally | "Next" |
| `slips` | the three slips after the pages | the Bridge Road slip |
| `source` | the Bridge Road source card open | none; a click anywhere closes it |
| `telescope-1` | Captain Ife's page | "Next" |
| `telescope-2` | the `tryIt` page | the telescope ("Show me" is still) |
| `look` | the telescope on the bridge's flag | "Take a photograph" |
| `result-1`, `result-2` | the result with Florence's and then Captain Ife's held sentence | "Next" |
| `end` | the telephones | "Go down to the Call Room" |

## Review and recovery

- The colour and the badge can be changed at any time until the child leaves the tower: the flags stay on the hooks and the badges on the sill.
- Any source card can be opened again at any time, and any place can be photographed again.
- In the result, each pair of slip and photograph can be clicked to show it large, with the slip's source card beside it.
- Nothing in the opening is tested or marked as weaker, so it has no "try again". Playing the opening again from the valley map keeps the record's later fields.

## The play script

`play.mjs` is written with this level and changed in the same piece of work whenever a step, a page or a button changes, together with the joined game's `game/play.mjs`. It checks that the tower room does not exist while the title screen shows, that the list of finished games comes from `worldState('resc')`, that `window.game.music()` reports a piece wanted after the press on "Start", that the plough's path passes `checkPath()`, that every page waits 30 seconds unchanged, and that no discovery is awarded.

## Finished when

- The valley through the windows is a picture to be proud of: blue and pink snow, depth, the bridge, the pond and the bakery all plainly findable.
- Captain Ife's face can be read and she looks at whatever the child is doing.
- The telescope follows the pointer smoothly, the round view never covers a slip or a person's face, and the room's camera never moves.
- The three slips, their lamps and their words are whole and readable, and no slip is yellow.
- The crew's colour shows on the flag, both scarves and Tally within one second of the click.
- No button appears where the child has just pressed another.
- The opening plays once: the tower room is not started behind the title screen, and a game part-way through opens on the valley map.
- The world map shows games 1 to 10 as finished from `worldState('resc')`, and only Rescue Crew's sign can be pressed.
- Every `point()` ring is round its target and wholly on the screen at 1280 by 720 and at 1366 by 768.
- At most one thing has the turning outline in every picture, and it is the one the table names.
- Nothing says "trial", "placeholder" or "points".

## The three things most likely to go wrong

1. The telescope is fiddly. It must turn only left and right, slowly enough to stop on a little flag, and settle onto a little flag when it comes within a small angle of it.
2. The three places cannot be found in the snow. Give each a plain landmark (the bridge's arch, the pond's ring of reeds, the bakery's lit window) and the fluttering little flag.
3. The lesson reads as "Tally is silly". Florence's and Captain Ife's words must stay as written: Tally is quick and useful, and its news was old.
