# Questions from the builder of the shared house

Where the plan was silent or could not be met as written, the builder chose the smallest thing and wrote it down here. None of these is a design decision that the builder means to keep; the director can change any of them.

1. **East is on the right when the house is seen from the front.** The plot in the direction and the briefs' descriptions of the pictures put east on opposite sides. The builder followed the pictures (the van and the side gate at the right of the opening, the bay door at the far right of the kitchen), so the world is drawn mirrored from the plot as printed. One brief still disagrees: Nook's Clue Chain puts the stairs on the right and the kitchen doorway on the left, but in this house, seen from just inside the front door, the stairs are on the left and the kitchen doorway is on the right. The chain postcard shows it that way.
2. **The house was served on port 8909, not 8930.** The task that started this builder gave 8909; the direction gives 8930 for the house. `shoot.mjs` uses 8909.
3. **The morning sun stands at 98 degrees** (a little south of east) at 10:00 rather than where a real October sun would be, so that the porch has side light and the drive has the long shadows the opening asks for.
4. **A sixth way of opening the house, `tubes`,** cuts away the earth under the floor so that Cake Smuggler's route C can look like an ant farm. The direction names five ways; this one is only for that route.
5. **Some people cannot be as large as the briefs ask from the cameras the briefs give.** Measured at 1280 by 720 with Florence's band at its full height: in Cake Smuggler's view from above the drive Juno is about 39 pixels and Teddy 30 (the brief asks for 260 and 190); in the kitchen Juno at the far door is about 138 (the brief asks for 240); in Guest Pass Dash, from a view that shows the porch and the Sun Room together, the visitors on the porch are about 45 and the people inside about 40, even with heads half as large again (the brief asks for 170 and 90); in Surprise Countdown the cousins are about 70 with large heads (the brief asks for 80). The other postcards meet their sizes: the opening (Granny Wren 328, Juno 305, Teddy 224), the hall (Juno 272, Granny Wren 313), Secret Spill (Juno 208) and the party (Dad 336, Juno 404). The director should say whether those three views move closer, use the close-up window, or draw the near people larger.
6. **The names of the cards of Nook's Clue Chain, Secret Spill and Surprise Countdown** in `house/nook.js` are partly the builder's (for example `chain-song` and `joined-birthday`), and their sentences are empty. The builder read those briefs before the Mac's safety check refused a second reading (see `HANDOVER.md`), so the level builders should put each brief's own names and words in their place. For the same reason `passesClues()` in `nook.js` is a simple model (a broad band, or one that lasts always, on Trolley gives `trolley-map`; a broad band on Pop gives `drone-photos`), and the level's own `passes.js` decides.
7. **The ready-made records of Nook's Clue Chain, Secret Spill and Surprise Countdown** in `house/record.js` were chosen so that the shelf holds 4 cards when Surprise Countdown begins and 8 after it, as the countdown's brief describes for the ready-made run. The briefs' own ready-made values win where they differ.
8. **The words beside the Sensor Vision button when it is off.** The direction gives "Sensor Vision is on" for when it is on and nothing for when it is off; the builder shows the button's own name, "Sensor Vision". It could instead show nothing.
9. **The device card's headings** are the direction's ("It senses", "It records", "It needs this for", "It sends it to"). The welcome box's card in the brief uses "It uses", which the card also shows when a device has it.
10. **The discoveries have no sentences yet.** D1 to D15, D1c to D15c and the fact card's title W9 are not written, so the shared module prints a warning in the console for each event. The `slips` postcard shows the description of D1 from `WORDS-NEEDED.md` in the discovery slip only to prove where the slip stands; it is not a sentence for the game.
11. **The discovery slip of the shared module stands a little above the top of the picture** when its sentence runs to three lines (it is centred 38 pixels from the top). This is the module's own placement; the `slips` postcard shows that it still covers neither the said slip nor the hat.
12. **The yellow rings of Sensor Vision look more golden than the button yellow** on the picture, even after the builder made them brighter, probably because of the darker ring drawn behind each one. A level builder may want to look at this.
13. **The bakery van is hidden after 11:00** in the postcards, because it leaves in the morning; the opening's brief puts it at the right edge of the porch picture, and in the opening postcard it stands just outside the picture's right edge.
14. **The hat is drawn as a picture on the page** (an SVG over the top right of the picture), not as a model in the house, so that it stays the same size in every view. The clue shelf round Nook's hub is a model in the house and shows one small pink card for each clue.

## Cake Smuggler

The builder of Cake Smuggler chose the smallest thing that kept the level moving wherever the brief and the direction were silent. Each choice is listed here so that the director can confirm or change it.

1. **The port is 8909**, as the task gave it, not 8932 as the brief gives it.
2. **People are smaller than the brief asks.** In part one Juno and Teddy are about 40 pixels tall (the brief asks for 260 and 190); the house's own question 5 explains why. In the kitchen Juno is about 120 pixels at the far door (the brief asks for 240). On the tubes the camera shows the whole network at once, so Juno and Teddy are about 80 pixels (the brief asks for 200); the pod is about 95 pixels long. In the garden the camera stands back far enough to show each scene's dangers, and Juno is roughly 200 to 230 pixels; this has not been measured since the camera was moved.
3. **The signposts stand on the open lawn in the near foreground**, below the van, at fixed places on the picture, because at the van itself they covered each other and Juno. Each way's line starts at the foot of its post.
4. **Beep was moved to the far right of the kitchen view** (the bay door, as the brief describes the picture). The house puts Beep by the hall door, which is behind the kitchen camera.
5. **Ladle does not take the box by itself.** It stirs for four seconds and is free for four, and it unpacks the box only if the child presses "Let Ladle unpack it" or clicks tile 6 while Ladle is free. Waiting on tile 5 does nothing. The brief says Ladle "reaches for the box only when it is free" without saying whether waiting is enough.
6. **While Beep's or Frosty's chips are open, the next tile is hidden**, so that the machine is answered before Juno moves on. At Ladle, tile 6 stays, because slipping past is one of the choices.
7. **The garden is three short stretches of the real garden, put closer together than the plan.** The lawn walk runs through the side gate along the house wall; the stepping stones and the greenhouse doors are the level's own, five stones in the pond and two sliding doors in the greenhouse's east and west walls; the patio arm cuts to a view of the patio itself, past Squint, and then to the greenhouse. The sprinklers are the level's own, beside the path; the house's own sprinklers and stones are hidden during the garden.
8. **The parcel tubes are the level's own network, flattened into one upright plane** just behind the front wall, with a cut face of earth behind it. The pod travels from the right (the tube mouth, east) to the left (the library hatch, west), so the way on at each junction is to the left, not to the right as the brief says for junction 1.
9. **On the tubes, an unanswered scan gate means "no scan"**, and every lever starts on the way on. A lever is locked one second before the pod reaches its junction, and a gate when the pod reaches it.
10. **The turning outline in the tubes** goes to the next lever ahead of the pod while no gate is waiting for an answer. The brief asks for the outline on a plate behind the next pair of gate chips; the chips sit in the band, where there is no plate, so neither chip has the outline.
11. **The cake box is the level's own model** (a white box with a window, a pink cake and ten sugar flowers). In the result, the cake that "fills a third of the picture" is a large drawing of the box in the evidence row, not Juno holding the model up to the camera.
12. **The back of a clue card** shows the device and the words of the choice that made it (for example “Read the label”), because only Frosty's sentence is written (see `game/NEW-WORDS.md`).
13. **"Nook collected 1 clue on this way."** The brief's sentence is written for a number above one; for exactly one the builder used "clue".
14. **Choosing which run to keep** shows the newest run of each way tried as a row of small cards in the middle of the picture, with Florence's written sentence "The ways you have tried keep their cards. You can compare them." in place of a sentence about choosing (see `game/NEW-WORDS.md`).

## Guest Pass Dash

The builder of Guest Pass Dash chose the smallest thing that kept the level moving wherever the brief and the direction were silent. Each choice is listed here so that the director can confirm or change it.

1. **The port is 8909**, as the task gave it, not 8933 as the brief gives it. If another level's script already serves the same folder on 8909, `play.mjs` uses that server.
2. **People are smaller than the brief asks** (about 45 to 55 pixels on the porch, not 170). The camera is the house postcard's, a little lower and further back (`CAM` in `core.js`), so that the porch and the Sun Room are both in the picture. Every visitor is drawn 1.7 times larger than in the house's other levels, with a head 1.5 times larger, and the close-up window shows faces. The porch spots were spread out along the front of the house so that the visitors do not stand on each other.
3. **The close-up window looks at a visitor along the line from the main camera**, so that whatever the main camera can see of a face, the window sees too. A visitor who has gone home is shown by the picture taken of them on the porch.
4. **The inner doors are the level's own low door leaves**, because the house's doorways have none. The porch canopy and the Sun Room's glass roof are hidden, because the brief lifts the roofs away.
5. **Only Trolley carries a ring while Sensor Vision is on**, because only Trolley's card has words in this level.
6. **What counts as a room they did not need.** Mr Okoro's sandwich counts as one room (the kitchen). The cousins' trip upstairs counts as one room. Pop with the broad band counts nine.
7. **A party band on Dot, Mr Okoro or Pop is not a fault** in the rules: they have gone home, so it does nothing in the afternoon and does not last until next week.
8. **A machine with "Until the party"** waits in the last room it reached; its portrait sentence is "Got to the kitchen." (no "and went home").
9. **The hall clock runs 13:30 to 14:00 in the first 8 seconds and 14:00 to 18:00 in the last 4**, so that the 13:50 moment can be seen.
10. **The band plates cannot be pressed while a visitor's length chips are open.** They are greyed until a length is chosen.
11. **"Start again" keeps Trolley's band** when Trolley was given it during the instruction pages, before any visitor arrived; it puts back every band given on the porch in that try. (Read literally, the brief would put Juno's broad band back on Trolley.)
12. **If the child skips the instructions without giving Trolley a band,** Trolley keeps Juno's band and Dot and Pop arrive at once; the chips open for Trolley as soon as a band is given to it.
13. **The tries** are buttons in the band, each with a small plan of that try's trails. **Before and After** are two small plans side by side at the top right of the picture, under the hat, not inside the round close-up window, which is too small for two plans.
14. **The length chips open above the visitor's head, over the middle of the house**, and are kept to the right of the close-up window; at the porch there is no room beside a visitor that does not cover another visitor.
15. **Sensor Vision's button is put away** once the front door has been opened; it comes back when the child changes the bands.
16. **Juno's list at the end** is drawn small at the right of the picture, so that it does not cover the Sun Room. It has no words (see `game/NEW-WORDS.md`).
17. **The trail colours** are dark blue for Dot, purple for Aunt Mabel, pink for the cousins, brown for Mr Okoro, orange-brown wheel lines for Trolley and green loops for Pop. None is yellow.

## Nook's Clue Chain

The builder of Nook's Clue Chain made these smallest choices where the direction and the brief are silent or disagree with the house. Each can be changed without changing the rest of the level.

1. **The sides of the hall.** The brief puts the stairs on the right and the kitchen doorway on the left; the house (house item 1 above, and the `chain` postcard) has them the other way round. The level follows the house: Juno and Teddy sit on the stairs at the left, and Granny Wren stands at the kitchen doorway at the right.
2. **Nook's hub is moved lower and to the right** (to about three quarters of the way across the picture), because in the house the hub hangs at the top middle, where the row of five portholes must go. The pan hangs under the hub on three drawn chains, and the bell stands beside the pan.
3. **Sensor Vision is not in this level.** The brief does not mention it, and its rings over the portholes could not be pressed here, which would break the rule that yellow is only for pressable things.
4. **The level's port is 8909**, as for the earlier levels of this game, and not the 8934 the brief names.
5. **The record's names for the fittings** are the brief's (`peep`, `calendar`, `list`, `speaker`, `lights`), not the house's older `hallSpeaker`. `READY.chain` in `house/record.js` was filled in with the brief's ready-made value.
6. **Working backwards.** A click on a joined marble splits it into its two marbles with the small "Nook joined two clues" card between them, and counts as one look. A click on a single marble, or on one half of a split one, lights its tube back to its porthole, replays the scene larger in the card at the upper left, and counts as one look. The second run of instruction pages begins after three looks, or at once when the child presses a part on the hall table.
7. **"The song marble" in the sample path** is taken to mean the joined birthday marble, because on the first run the song marble is always joined with the calendar's.
8. **"The bell rang."** is used as the plain opposite of the brief's "The bell did not ring." in the count sentence. It is listed in `game/NEW-WORDS.md`.
9. **The mark** is a tick when the bell is silent and all five jobs got done, a cross only when all five tubes are left open, and a dash for every other try.
10. **"Start again"** puts back the fittings the try began with (on the first try, nothing fitted; after "Change the parts", that try's fittings). It shows only once something has been fitted or changed.
11. **The porthole that can be pressed after a test** is the small hanging paper cross under a porthole whose job did not get done, not the whole porthole, so that the strip along the top of the picture, where the discovery slip rises, holds nothing pressable.
12. **The timing of a run.** The five scenes start one second apart, and each marble drops when its scene is well under way, so that a whole run takes about nine seconds while no marble takes less than three seconds from top to pan.
13. **Teddy and Granny Wren at the end** walk from the stairs and the kitchen doorway towards the library door with the balloons and a stack of paper plates, and go out of sight there. The places on their way are the builder's guess from the house plan and have not been seen in a picture.
14. **The funnels left** are shown as words beside the parts box ("2 of 3 funnels left"), and the used funnel plates leave the box.

## Secret Spill!

The builder of Secret Spill! made these smallest choices where the direction and the brief are silent or disagree with the house. Each can be changed without changing the rest of the level.

1. **Sensor Vision's own rings and threads are hidden in this level.** Only this level's pink thread is drawn, and yellow rings are laid over the picture only on the devices that can be pressed at that moment, so that yellow stays only for pressable things.
2. **The hall clock is moved to the back wall of the hall**, because the house's clock faces away from this level's camera. It shows the time only at the telephone (16:55 to 17:00).
3. **The level's own props:** the round hall screen where Dad's face appears, the toaster on a small side table in the kitchen doorway, Granny Wren's biscuit tin and tea towel, and the two brass junction boxes where the thread divides.
4. **The said slip is the level's own copy** (with the house's look), because the house's slip needs at least two lines and a greeting of one line must keep its slip with its tag.
5. **In the result, the three greetings are paper notes** over Ravi, Teddy and Dad's screen, not three open bubbles, because only one bubble may be open at a time.
6. **The first knot of Teddy's thread is part of the way up the stairs,** because the landing floor hides the top of the stairs from the hall view.
7. **The port is 8909**, as for the earlier levels of this game, not the one the brief names.
8. **"Answer the telephone" appears** once the clock reaches 17:00 after the box is opened, and after the welcome box's held sentences.
9. **`READY.spill` in `house/record.js` was left as it was** (`kept` with the clue `dad-coats`). The brief's ready value has `kept` with no clues, which would make the ready shelf one card short and break the proof "4 cards when Countdown begins" in `house/nook-check.mjs`. Which one is right is for the director.
10. **"Choose another tag" replays the greeting at normal speed;** only a change made from the result plays at twice the speed, as the brief says.
11. **"Change a tag or the dial" offers no way back** to the result without making a change; the three portraits are the only buttons.
12. **The house was finished in two places** (`house/nook.js` and `house/nook-check.mjs`): the text of the clue `dad-coats` and the function `spillRun` with its proofs. `nook-check.mjs` prints "all proved".

## Surprise Countdown

The builder took the smallest choice in each of these and did not decide them. Nothing here has been seen in a picture yet (HANDOVER.md).

1. **The Sun Room cannot be seen from the level's camera.** The countdown camera (`CAMERAS.countdown`) looks into the front of the house, and the upper floor stands in front of the Sun Room. The camera is kept as it is, because the brief says it never moves. Everything that happens in the Sun Room (the old record player, the party lights coming on, the blinds) is shown in the close-up window from the party camera, and pointing at the blinds' ring shows the Sun Room there too. The blinds' yellow ring stands where the blinds would be on the picture, which may be over the kitchen or the pantry. Should the camera, or the house's opening, change so that the Sun Room shows?
2. **Peep and the hall speaker** start with what the child kept in Nook's Clue Chain (through `COUNT_PEEP` in `house/nook.js`) and never ask during the half hour, because they already have a setting. Only the child's own choices in this level count as "set" for the paper flags and for the next press in part one.
3. **The hall speaker's choices** use the words of Nook's Clue Chain ("Collect everything", "Collect only what the job needs", "Switched off"), because the brief names the fittings but gives no chip words. **The blinds' cord** is pressed to open or close the blinds, with no chips, because the brief gives a cord and no words.
4. **The lights ask** shows the meter's chips (when the meter is not set) and gives the turning outline to the blinds' ring when the blinds are not set; with neither touched, after 8 seconds the house leaves the blinds open and measures every room, as the brief says a machine does when nobody answers.
5. **After the instruction pages,** Florence's band in part one shows the second page's sentence again ("Turn on Sensor Vision and click the things with rings..."), because the brief gives no sentence for that place.
6. **Juno's list and the timetable** are placed to leave the Sensor Vision button free: the list is a narrow strip under the close-up window, and the timetable starts to the right of the Sensor Vision button. The five timetable entries stand at equal distances, and the marker moves between them by the clock.
7. **With the main switch off at 17:43,** the timetable's last entry still changes to "17:54 Dad comes home", but Nook says nothing, because Nook is off.
8. **The four result pictures and what is said under them when opened.** The brief names four moments; the lights and Teddy are not among them. The builder put the lights' lines under the picture of Dad's question and the hall speaker's line under the picture of the front door at the end, with Florence's sentence of the result. The picture of the front door at 17:38 and 17:41 carries both Peep's line and Mr Okoro's band.
9. **Where a bubble for the close-up window stands.** The brief says the window shows whoever speaks; the bubble of that person stands just to the right of the window (at 360 by 200 pixels in the picture). This may need moving once it is seen.
10. **The port** is 8909, like the other levels of this game, not 8936 as the brief says, so that the levels' scripts can share one server.
11. **The round map button** is not drawn by this level, as in the four levels before it; the close-up window leaves room for it at the top left.
12. **`?start=` and the sample path's record.** `?start=13` starts Nook's hat at 13 for `--twelve` and the `?at=` pictures, in place of making a record of 13 clues. The sample path puts a record on the device in which the welcome dial says anything Nook knows (the rest ready-made), so that Nook asks about Dad as the brief's sample path expects; with the ready-made record the dial says hello and Nook does not ask.
13. **The shared house** was finished for this level: `house/nook.js` now holds the words of this level's clue cards, `countdownRun()` and `COUNT_PEEP`; `house/record.js` holds the brief's ready-made value for `countdown`; and `house/nook-check.mjs` proves the brief's seven results. The card `guest-seen` is made by Blink, the shelf camera, as the brief says (the house had Peep).

## The opening

The builder took the smallest choice in each of these and did not decide them. Nothing of the opening has been seen in a picture yet, because the first test picture was refused on the Mac (HANDOVER.md, "The opening", item 3).

1. **One scene for the map and the porch.** The world map is turned half a circle and placed so that Florence's house in the map stands where the modelled house stands. The ride then dives from the map into the same scene, and no second scene is loaded.
2. **The level's own van.** The house's van is hidden and the level uses a copy of it with the cupboard door closed. Its stop was moved from (3.7, 14.3) to (4.4, 15.6), because at the first stop the van's front-left corner stood inside the house.
3. **The ride's camera** follows behind the van along the road. Near the end it turns to look at the porch; that turn was spread over the last quarter of the ride (it was over the last eighth), because a check under Node measured the camera turning at 67 degrees a second against the 40 allowed. The new turn has not been measured again; `play.mjs` measures it in the page.
4. **The porch camera is kept as the brief gives it,** so the gate sensor stands outside the picture. Its yellow ring and the "Garden gate" plate of the test are held at the right edge of the picture, beside where the sensor is.
5. **The bakery on the map** is a small shop with an awning, a sign of honeycomb shapes without words, cakes in the window and a baker who waves when the van passes. The brief names the bakery but not how it looks.
6. **The basket of bunting rolls** stands on a stool at Granny Wren's right hand, with the four rolls side by side, so that all four can be seen and pressed from the porch camera.
7. **Dad and Mum wheel their bicycles away** towards the gate behind the camera after Dad's lines, with a ring of each bell and Mum's wink.
8. **Florence's band during Dad's scene** keeps the sentence about arriving (W.ride2), because the band must never be empty and the brief gives no sentence there.
9. **The labels of the two test plates,** "Front door" and "Garden gate", are the builder's; they are listed in `game/NEW-WORDS.md`.
10. **The count of Next presses.** The "Next" after the test makes nine presses of Next in the sample path against the brief's eight.
11. **The record's names** for the devices looked at are `peep`, `lamp`, `doormat`, `gate` and `letterbox`.
12. **The round map button and the last button** go to `../../game/index.html`, which does not exist yet; the joined game must supply it.
13. **The world's id for Florence's house** is `surp`, as in the shared world files, not `surprise`.
14. **The first action** is timed from the arrival on the porch, and only real presses count.
15. **Playing the level again without `?at=`,** when the record already has a colour or an opening, starts at the map, so that the title does not show again part-way through the game.
16. **The port** is 8909, like the other levels of this game, not 8931 as the brief says.

## The closing

The builder took the smallest choice in each of these and did not decide them.

1. **The camera and where people stand.** The house's party camera looks away from the library, so the closing uses its own camera on the garden side of the table, at a child's eye height, looking north at Dad with the open bookcase behind him. Everybody stands behind the table facing the camera. The house's cake is 1.1 metres tall and hides any face straight behind it, so Dad stands just beside it (east 26.75, the cake at 25.7), with Juno on his one side and Teddy on a chair on the other.
2. **Question 1's other shelf** holds the first card of the joining pair (the visitors, or the song) with the lights card, so that the two shelves differ only in their second card.
3. **Question 2's visitor** is the first, in the order Trolley, Pop, Mr Okoro, Aunt Mabel, the cousins, Dot, who had a fault in the first test of Guest Pass Dash. When the record holds no bands for the first test, Juno's band on Trolley is used if the first test found the trolley clue; with no fault at all the visitor is Trolley with the brief's own reply.
4. **Question 2's plan of the ground floor** shows only the name of the room the visitor needs ("kitchen", "hall", "Sun Room" or "garage", the house's room name without "The"), so that the plan can be read. After the answer Florence meant, that room stays lit in the child's colour.
5. **Question 3's last reply** names only the first of the ear and the toothbrush stand that was left switched off, when both were.
6. **The "What you did" sentence about Nook's Clue Chain** uses the forms for corks, a joined pair and two clues that cannot be joined; the form for a single device was not needed by any record.
7. **The debrief's still pictures** are drawn 1.55 times brighter than the scene, because the house is at night.
8. **No Sensor Vision button** in this level, because the brief does not give one.
9. **Nook's hat** is hidden while the debrief and the questions are open, and its words are hidden while the clue shelf is out. After "Forget today's clues" the empty hat flies to where the library's Nook lamp is on the screen, and it fades when the camera turns to the garden door.
10. **Nook's line after Dad's question** is the text of the first card on Nook's shelf.
11. **"Finish" played by itself** starts the level again; in the joined game it posts `next`.
12. **The port** is 8909, like the other levels of this game, not 8937 as the brief says.
13. **The shared house's discovery ledger** (`house/discoveries.js`) was given the discovery module's written words, copied unchanged from the other games' ledgers, because without them the face-down fact card showed the module's placeholder sentence.

## The joined game

The builder of the joined game chose the smallest thing that keeps the game moving in each of these places, where the direction and the briefs are silent. Each can be changed easily.

1. There are six gift tags on the house map, one for each of levels 1 to 6, and none for the opening. The opening plays when a new game starts, and "Start a new game" plays it again; the opening brief says it can be replayed from the house map, so a seventh tag for it may be wanted.
2. The tag with the turning outline is the lowest open tag that has not been played yet. When every open tag has been played, no tag has it.
3. The cake that Cake Smuggler brought in stands on the Sun Room table on the map (with its flowers if they were kept), not inside the cabinet.
4. Secret Spill! leaves no mark of its own on the map yet (for example on the hall speaker), and the cake leaves no traces. The marks shown are: bunting after the opening, balloons and plates after Nook's Clue Chain, lanterns after Surprise Countdown, the guests in the Sun Room after Guest Pass Dash, the candles and Dad and Mum after the party, the clue shelf and Nook's hat, and the digital clock in the hall.
5. "Start a new game" asks no question first, because there are no words for one.
6. The opening keeps its own last button ("Start Operation Surprise"), which goes to the house map. The party keeps "Finish", which goes on to the world map; the house map shows the next time the game is opened.
7. The music on the house map is Summer Sunday, quietly. In the levels it is Summer Park for Cake Smuggler and Guest Pass Dash, Summer Sunday for Nook's Clue Chain, the eight-bit piece for Secret Spill!, nothing for Surprise Countdown (which has its own sounds) and Flowerbed Fields for the party, which plays over the party's own tune.
8. "Start a new game" also forgets which instruction pages of this game have been seen, so that the first pages come again.
9. Juno's list has no words on its lines (NEW-WORDS.md, "The joined game").
10. The world map is told that the child comes from this game with `?from=surp`, the game's id in `world/state.js`.
11. The game serves its scripts on port 8909, as the task asked, not on the port 8938 that the direction names.
12. The tags on the map stand where they do not cover one another, the buttons, Juno's list or Nook's hat. When there is not room for all six near their places, they move sideways and up and are joined to their places by a ribbon.
