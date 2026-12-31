# Decisions on the design points left open by the repairs of 30 December 2026

Written on 31 December 2026 by a design agent that did not build any of these games. It settles every point in the first section of `docs/redesign/FUTURE-UPDATES.md` ("After the repairs of 30 December 2026") that says it needs a design decision, and the other points there that a builder can repair once someone has decided.

**How this was worked out.** Only the code, the plans, the builders' notes and the existing pictures were used. No browser was run and no test picture was made, because helpers were playing the games on the same machine. So every pixel figure below is worked out from an existing picture at 1280 by 720 or from the camera's numbers, and each one is a first value. The builder proves it with a picture and may move a value until the stated test passes. That is a measurement, not a design decision. Where a test cannot be met with the values and the fallback given, the builder leaves the point as it is and reports.

**Rules for every builder.** Change only the files named in your game's section. Write no sentence that a child or a leader reads; the one sentence that is needed is listed at the end for the writer. Do not commit. Take every proof picture at 1280 by 720 and at 1366 by 768 unless the item says otherwise, and put the pictures in `game/pictures/open-points-r1/` of your game (the shared parts: `explorer/pictures/open-points-r1/`), with one contact sheet `sheet.jpg`. Record the work in `game/NOTES.md` under the heading "Open points carried out".

One builder for each game carries out that game's section. The shared world map has a section of its own.

---

## The shared world map (`docs/redesign/concepts/world/`)

### W1. The next town's sign covers ticks on the chapter 2 map in the openings

**The fault.** In the openings of games 7 to 12 the yellow sign of the town the child is going to (`chapterSigns` in `world/signs2.js`, class `wnext`) stands centred on its town. For Festival Frenzy it covers most of City Streets' tick (`explorer/pictures/small-faults-r1/5-fest-opening-map-1280x720.jpg`). For Impossible Inventions it covers Sky Routes' tick completely and touches Rocket Base's round mark (`5-inv-opening-map-1280x720.jpg`).

**The decision.** The destination's sign no longer has to stand centred on its town. For these two towns it stands beside or above its landmark, in the nearest place where it touches no tick and no round mark. The sign carries the town's number and name, so it still reads as that town's sign. The ticks and round marks do not move, and the sign does not get smaller.

**The change,** in `world/signs2.js` only.

1. Add one table after `SIGN_AT2`: `export const NEXT_AT = { fest: [wx(-7), 8, wz(-14.3)], inv: [wx(11), 8, wz(-35.3)] };`
2. In `chapterSigns`, the destination's plate uses `NEXT_AT[id] || at[id]` in place of `at[id]`. Nothing else uses `NEXT_AT`: the ribbon, the ticks and the round marks keep their places.

The world values are a first try. The true target is the sign's box on the screen at 1280 by 720:

- Festival Frenzy: left 500, top 160, right 768, bottom 213. The sign then stands to the upper left of the festival ground, with its right end over the ground's top edge.
- Impossible Inventions: left 570, top 24, right 901, bottom 77. The sign then stands over the open sea north of the workshop, straight above its landmark.

The builder moves the two world values until each box is within 8 pixels of its target.

**The test.** In the opening map of each of the six games of chapter 2, at both sizes, with every earlier game finished: the yellow sign is whole inside the picture, and there are at least 8 pixels between its box and the box of every tick, every round mark, the round map button and Florence's band. The same holds with the pointer on the sign, when it is a little larger. Operation Surprise, Smart Port, Rescue Crew and Rocket Base get no entry in `NEXT_AT` unless their picture fails this test; if one fails, the builder reports it and does not invent a place.

**Must not change.** The world map screen itself (`world-map.js`), whose signs are a different set. The size and look of the sign. The places of ticks and round marks. The chapter 1 map.

### W2. Rocket Base's sign passes under the Passport button while the map rises

**The fault.** When the child arrives on the world map from Rocket Base, only Rocket Base's sign shows while the camera rises, and for part of the rise it lies half under the round Passport button (`explorer/pictures/small-faults-r1/6-from-rock-hold-0.7-map-1280x720.jpg`).

**The decision.** The sign stays, because it is the only thing that tells the child where they have come from, but it is never drawn under a button. While the map rises, the sign is held 12 pixels to the left of the Passport button whenever its own place would put it under that button or under "Music on". When the map comes to rest the sign is in its own place, which is clear of both buttons.

**The change,** in `world/world-map.js`, in the frame function beside line 85 (the line that hides the other signs while `riseT < RISE`). While `from` is set and `riseT < RISE`: set the `from` sign's element's `marginLeft` to `0`, read its box and the box of the Passport button, and if the two boxes overlap in height and the sign's right edge is past `passport.left - 12`, set `marginLeft` to minus the difference. When `riseT >= RISE`, set `marginLeft` back to an empty string once. This holds for every town the child can come from, not only Rocket Base.

**The test.** Pictures with `?from=rock&hold=` at 0.3, 0.7, 1.1 and 1.5 at both sizes: the sign is whole in each, with at least 8 pixels between it and the Passport button, and at 1.5 it stands exactly where it stands today. One picture each from `?from=inv&hold=0.7` and `?from=wild&hold=0.7`, to show that nothing changed there.

**Fallback.** If the sign visibly jumps between two holds (more than 60 pixels between 0.7 and 1.1 at the clamped edge is expected and is not a jump), or the clamp cannot be done without changing `explorer/passport.js`, hide the `from` sign during the rise when `from` is `rock` only, and report.

**Must not change.** The Passport button, the speed of the rise, the signs at rest.

### W3. Rocket Base's farewell: pale towns or a fully lit world

**The question.** The shared plan (`explorer/PROUD-PLAN.md`, item 4 and the line near its end) says the world under the farewell stays fully lit on any record. The Rocket Base builder draws towns the child has not finished pale, so that the world far below shows the same finished games as the world map that follows.

**The decision.** The builder's drawing stays. The world map opens a few seconds after this picture, and it shows unfinished towns pale. A fully lit world followed at once by a half-pale map would look like a mistake, and the words "All six games finished" already show only when they are true, for the same reason. A child who plays the games in order sees the whole world lit, which is the picture the plan wanted.

**The change.** No change to what is drawn. Two records are put right so that nobody "repairs" it later: in `rocket-base/levels/6-closing/level.js`, line 441, the comment "every place lit" becomes "each place lit when its game is finished on this device, as on the world map that follows"; and in `explorer/PROUD-PLAN.md` a dated note is added under item 4 that this decision replaces "stays fully lit on any record". No picture is needed: `explorer/pictures/small-faults-r1/4-farewell-one-world-*.jpg` and `4-farewell-all-world-*.jpg` already show both cases.

### W4. Eco Town's pending edit 5

**The decision.** Leave it and close it. `game/creative/PENDING-EDITS.md`, edit 5, only tidies code, nothing is wrong on the screen, and Eco Town is live. A tidy-up there costs a whole play of the game for no gain a child can see.

---

## Eco Town (game 1)

Nothing is to be built. See W4.

---

## City Streets (game 2)

### C1. Florence names herself in the band at the end of Traffic Detective

**The fault.** In `city-streets/traffic-detective/part.js`, line 250, Florence's own band says "Florence counted the …, because that is what you asked her to count." Everywhere else in this part she speaks as "I" ("My map still shows what I was first asked to count"). A child reads the band as Florence speaking, so here she seems to talk about somebody else.

**The decision.** The first sentence of that band speaks in the first person. The second sentence ("Next, you will plan a bus route …") stays. The words on the picture that name her are labels, not her speech, and they stay as they are: "Florence has counted 3 cars" on the plate, "Florence counted the whole bus as one", the noticeboard's heading "Florence counted the cars" and "Florence's car count".

**The change.** One sentence from the writer (see the end of this page) replaces the first string of `say` in line 250. It keeps `${mode}` in the same place in the sentence.

**The test.** One picture of the end of Traffic Detective for each of "cars", "vehicles" and "people": the sentence fits the band and nothing covers it.

**Must not change.** Any other sentence, the plate, the noticeboard.

### C2. The joined half of `journey/play.mjs`

**The decision.** Repair the script, because a script that hangs wastes the next builder's time. In `journey/play.mjs`, mode `game`, pass over the offer of Game 0 in the same way as `game/play.mjs` does. If more than that one step is out of date, do not chase it: make mode `game` print one line that says `game/play.mjs` covers this path, and end. No picture is needed beyond the script's own run.

---

## Sky Routes (game 3)

### S1. "Your first flight" at 1280 by 720

**The decision.** Leave the label where it is and close the point. `game/pictures/small-faults-r1/1-map-night-1-1280.jpg` shows it whole, on one line, with its dark edge, between "Make Way!" and "Sky Rules", touching nothing. It stands in the air over the Depot, and that is a fair place for the name of a flight path.

**The change,** in `game/play.mjs` only: accept the one reason that `window.game.why` gives for this label ("it stands in the air over the Depot and the pads at this size"), exactly as the Drone Playground's play already does, so that the script no longer prints a problem that is not one.

### S2. The Depot's market day sign: its place and its line

**The decision on the place.** `MKT_AT = [68, -0.6, 23]` with 250 pixels is right and stays. `5-market-result-1280.jpg` shows the sign over the plain table east of the model, clear of the aeroplane, the "Safe sky" flag and every home's label, and all five lines can be read.

**The decision on the line.** The thin line must be seen from the pile of parcels at the Depot all the way to the sign. Today its last part runs behind houses and trees, so the sign looks as if it belonged to the houses beside it.

**The change,** in `levels/2-landing-pads/level.js`, in `setMarket` (line 288 to 290): while market day is on, the leader `depotLine` is drawn over the model. Give it a material of its own if it shares one, and set `depthTest = !on` and `renderOrder = on ? 20 : 0` each time `setMarket` runs. Its two ends do not move.

**The test.** At both sizes, on market day: the line is unbroken from the pile to within 14 pixels of the first word of the sign, and it crosses no label and no flag. On an ordinary day the line and the sign are exactly as before (one picture).

**Fallback.** If the line drawn over the model crosses a home's label, end it 3 units short of the sign (`moveLeader` to a point 3 units back along the line) and try again. If it still crosses a label, put the line back as it was and report.

**Must not change.** The sign's words, width and place; the pile; the result cards.

### S3. The ring round a clicked aircraft in Thirty in the Sky

Closed. It stays large by the earlier decision.

---

## Robot Farm (game 4)

### R1. My Robot Farm: the dark strip with two straight sides south of the mud

**The fault.** In `my-farm/patch.js`, line 45, the middle third of the ground is one slab of wet soil from `Z0` to `Z1`. The mud sheet that lies on it ends at `MZ1 = 23.3`, so south of the mud a dark strip of wet soil runs to the edge of the picture between two dead straight lines (`game/pictures/small-faults-r1/places/patch-1280x720.jpg`, from about 500 to 780 across and from 360 down to the band).

**The decision.** There is no slab of wet soil any more. The whole patch is the same dry soil, and the wetness is only the mud sheet, which already has a ragged, soft edge at its two long sides. The sheet's two short ends get the same ragged, tapering edge, so that the mud ends like a real muddy dip and not along a ruler.

**The change,** all in `my-farm/patch.js`.

1. Line 45: `third(XW + 3.6, XW + 7.2, wet)` becomes `third(XW + 3.6, XW + 7.2, sun)`. The `wet` material is then unused here and may be removed.
2. In the `alpha` canvas (lines 47 to 50), the outline's two ends taper. In both loops the row is drawn at `v = 6 + i / 40 * 244` in place of `i / 40 * 256`, and the inset from each side grows towards the two ends by `px(1.6) * Math.pow(1 - Math.sin(Math.PI * i / 40), 3)`. This is added to the inset of the left side and subtracted from the right side's position. The small blobs of line 50 stay.

The same canvas is used for the eastern sheet that appears after rain, which gains the same soft ends.

**The test.** "The patch at the start" and "the ground after the rain" at both sizes: no straight edge of darker soil anywhere on the patch; the mud is plainly darker and glossier than the soil round it; every plant that the game treats as muddy stands on mud, and every puddle lies on mud. The four block figures of 30 December are given again and stay inside that plan's targets (the mud block may change by up to 6).

**Fallback.** If a muddy plant in the first or last row now stands on dry soil, halve the taper (`px(0.8)`). If the mud's ends still look ruled, raise the blur of the canvas from 5 to 9 pixels. If neither passes, keep change 1 alone and report.

**Must not change.** The four changes of 30 December (the hidden painted shade, the light, the wash at 0.3). `farm/farm.js`. Which squares count as shade, mud and sun.

### R2. Weed Hunt: the same dark band

**What the picture shows.** Somebody has now looked: `game/pictures/small-faults-r1/whole/play/035-weeds-opens.jpg` shows the band. Below about 290 down, from the left edge to the mud, the shade turns blue-black along a straight line, and the plants there stand in near darkness. It is the farm's flat painted shade (`farm/farm.js`, line 256) cutting through Weed Hunt's lifted ground, the same cause as in My Robot Farm.

**The decision.** The band goes, but the oak's shade in Weed Hunt stays clearly darker than it is in My Robot Farm, because in this level the shade is the reason Digby is unsure and the child must see that at a glance. So the painted sheet is hidden as in My Robot Farm, and the level's own soft wash is made stronger to keep the shade dark.

**The change,** in `levels/2-weed-hunt/level.js` only.

1. Straight after the farm is built, hide the farm's painted shade in this page: the same line as `my-farm/patch.js`, line 37.
2. Line 167: the wash's default opacity changes from `0.2` to `0.34` (the `?wash=` switch stays for testing).

The ground slabs, the light and the mud sheet of Weed Hunt do not change. Its wet soil lies under the shade and the mud by design.

**The test.** "Weeds opens" at both sizes, with the average of red, green and blue over a block of 40 by 40 pixels: the shade at (300, 330) is between 32 and 52 and at least 15 lower than the sun at (1000, 330); there is no straight edge of darker ground anywhere in the shade; every plant in the shade can be told from its neighbour; the three labels over the picture can be read. Also one picture of "What Digby sees" with a plant in the shade.

**Fallback.** If the shade block is over 52, raise the wash to 0.42, and no more. If it is under 32, lower it to 0.28. If the shade cannot be told from the sun at 0.42, put the painted sheet back, leave the band and report.

**Must not change.** Digby's answers, the labels, the mud, `farm/farm.js`, My Robot Farm.

### R3. The empty band while the world map arrives

The decision of P1 in the Power City section holds for Robot Farm too, and its builder carries it out in `levels/0-opening/level.js` in the same way: Florence's sentence for the map is in her band from the moment the arrival starts, and the button comes when the arrival ends. If the opening is arranged so differently that this is more than moving one call, the builder reports and changes nothing.

---

## Wildlife Detective (game 5)

### D1. My Nature Reserve: a hazel hides the owl from the first camera place (L1)

**The cause, worked out from the code.** `eyeOf` in `my-reserve/studio.js` chooses where a trail camera's picture is taken from. It tries five directions round the place and takes the first from which a ray reaches the middle of the place. At L1 the first three directions are refused, and the fourth lies 1.2 radians round, on top of the 0.75 that L1's camera already stands to the side. The picture is therefore taken from the far side of the trees, more than a right angle away from the side the child looks from. From there the owl's stump, which stands on the child's side, is behind the home's own hazel and the owl is seen from behind. Moving the stump cannot help, as the builder found.

**The decision.** At night, at a place with trees, the camera's picture is chosen for the owl and not for the middle of the place: it is taken from the first direction that has a clear line to the top of the stump, and never from the far side. No plant is moved or hidden, and the stump stays where it is.

**The change,** in `my-reserve/studio.js` only.

1. Give `eyeOf` a third argument, `perch` (a point, or nothing). When it is given, the ray is tested to that point in place of `mid`, it starts 1.0 unit out from the point (in place of 3.6), and `ray.far = len - 1.2`.
2. When the child looks through a camera or takes a photograph at night at a place whose home is `trees`, call `eyeOf` with the perch: `[px + STUMP[0], ground at the stump + STUMP[2] + 0.6, pz + STUMP[1]]`. By day, and at every other kind of place, `eyeOf` is called as before.
3. For the perch test the directions are tried in this order, and a direction that is more than 1.3 radians away from the straight line to `EYE` (counting the place's own `SIDE`) is left out: `0, -0.6, 0.6, -1.2, 1.2`. For L1 that leaves `0, -0.6, -1.2`.
4. If no direction passes, `eyeOf` returns the first one tried, as it does now, and the builder reports which mesh stopped each ray (its name or its parent's name).

`midOf` keeps looking 1.5 units up at night at a place with trees.

**The test.** Through the camera at L1 by night, at both sizes: the owl is whole, at least 36 pixels from the top of the picture, at least 250 pixels tall at 1280, seen from the front or the side, and nothing stands in front of it. The same picture at L2 to L6: the owl is whole and at least as large as in `game/pictures/small-faults-r1/1-owl-L2-1280x720.jpg` to `1-owl-L6-1280x720.jpg`; if a place now chooses another direction, both pictures are shown side by side. One daytime picture through the camera at L1, to show that the day view did not change. `creative-play.mjs` to the end of the night photograph.

**Fallback.** If L1 still fails with the three directions, try the same three at a distance of 6.5 before 9 for the perch test only. If that fails too, leave it as it is and report with the name of the mesh in the way. Do not move the Hide, the hazel or the stump.

**Must not change.** `homes.js`, the plants, the wide view at night, where the cameras themselves stand.

### D2. The owl in the wide view at night

Closed. The owl is 28 pixels tall there because the whole reserve is in the picture. The cameras are the way to see it close.

### D3. `quiz-check.mjs` says question 1 shows a mark before the answer

**The decision.** A builder looks into it once, because it may be a real fault: a tick or cross that shows before the child answers gives the answer away. If the picture of question 1 as it is asked shows a tick, cross or dash that belongs to the answer, that is a fault: the mark is shown only after the child's answer, and nothing else changes. If what the script counts is a lamp of the evidence (question 1 keeps its lamps by the decision of 30 December, `4-question-1-keeps-its-lamps-1280x720.jpg`), the script is wrong: it leaves the evidence's lamps out of that count for question 1. Either way the builder says in the notes which it was.

### D4. The level's own script for Rain on the River

**The decision.** Repair the script. `levels/3-rain-on-the-river/play.mjs` presses through the instruction pages that now open the level ("Next" until the level's first step) before it waits for anything else. No change to the level.

### D5. The black blotches on the water

Left for a person on a computer with a graphics card, as before.

### D6. The empty band while the world map arrives

As R3: the decision of P1 holds, carried out in this game's `levels/0-opening/level.js`.

---

## Power City (game 6)

### P1. Florence's box is empty on the title, and on the world map before the ride

**The title.** This is not a fault. While the title shows, the whole band is out of sight by the shared plan (`world/title.js`), so there is no box for a child to see. Only the script is wrong.

**The world map.** When the opening is started, Florence's box really is empty for up to four seconds while the ticks of the finished towns pop in, and her sentence comes only when the arrival ends (`arrivedNow` in `levels/0-opening/level.js`, line 115).

**The decision.** Florence's sentence for the map is in her band from the moment the arrival starts, as it already is in games 7 to 12. The button "Skip the ride" still comes only when the arrival ends, and the Power City sign still appears last. No new sentence is needed: it is `W.map`.

**The change.**

1. In `levels/0-opening/level.js`: a small function `tellMap` does `ui({ say: W.map, tray: [] })`. It is called in the title's `onStart`, before `arr.begin()`, and, when there is no title, straight after `arr = arrive(...)`. `arrivedNow` stays as it is, so the button is added at the end.
2. In `levels/0-opening/play.mjs`, line 35: the check "Florence's box is empty" is skipped while `document.body.dataset.worldTitle === 'on'`. The check that names "Next", "Go to the city map" and "Skip the ride" as cut measures the button's own box and not its turning outline.

**The test.** The opening at both sizes, on a record with several finished towns (`?worlddone=eco,roads,sky`): a picture one second after "Start" shows `W.map` in the band and no button; a picture after the arrival shows the same sentence, the sign and, on a second opening, "Skip the ride". The opening's own play on its straight and its `--careless` route ends with no problem listed.

**Known and accepted.** For up to four seconds Florence asks for a click on a sign that has not appeared yet. The same is true in games 7 to 12 and is listed in `FUTURE-UPDATES.md`; it is better than a silent box, and one decision should hold for all the openings.

**Must not change.** `world/arrive.js`, `world/title.js`, the order in which the signs appear.

---

## Festival Frenzy (game 7)

### F1. Festival Studio: no watchers at the Pizza Wheel and the Noodle Cart

**The cause, worked out from the code.** The plan put the watchers of these two places straight in front of the stand, at `[4.5, 3.8]` and `[-4.5, 4.1]`. The poles of the strings of lights stand there (`ground/ground.js`, lines 284 and 285): at `(-3.4, 4.8)` and `(-3, 3.5)` beside the Noodle Cart, and at `(3.4, 2.1)` beside the Pizza Wheel.

**The decision.** Both places get their twelve watchers. They stand in front of the stand as planned, but moved 1.2 units outwards, away from the middle avenue and its poles, towards the next food stand. They still face their own stand.

**The change,** in `levels/7-festival-studio/scene.js`, line 36: add `pizzaWheel: [5.7, 3.8], noodleCart: [-5.7, 4.1]` to `WATCH`.

**The test.** The plan's own proof for these two places: under Node, the smallest distance between a watcher and a walker over 40 seconds is 0.6 or more. Then a picture of the build view with the board at each of the two places, at both sizes, enlarged as on the sheet of 30 December: twelve figures in two rows, none in a pole, a bench, a walker or a ring, none nearer than 1.2 units to a watcher's place of the Ice Lolly Lab or the Fruit Kebab Bar, and none under the small board mark or a name.

**Fallback.** Move outwards in steps of 0.3, as far as `[6.3, 3.8]` and `[-6.3, 4.1]`. If a place still fails, it stays without watchers and the point is closed with that said.

**Must not change.** `ground/`, the other seventeen places, the invitation's picture (take `rewards/invite.jpg` again only if its festival has its board at one of these two places).

### F2. The discovery message in Fake Out!

Closed. It stays where it is by the earlier decision.

---

## Impossible Inventions (game 8)

### I1. The Prize-Giving: the level's title covers "is over" in Ms Fizz's bubble

**The fault.** The title "The Prize-Giving" shows for three seconds over the top of the picture, and Ms Fizz's bubble opens at once in the same place (`game/pictures/small-faults-r1/whole-6-6/002-L6-01-open.jpg`).

**The decision.** Ms Fizz waits for the title. The stage is seen for those three seconds with the people on it, and she speaks when the title has gone. Florence's sentence is in the band from the start, because the band is clear of the title. Neither the title nor the bubble moves.

**The change,** in `levels/6-prize-giving/level.js`, `opening()` (line 141): keep `flo([W.open]); setTray([]);` and the camera at the start. Before `bubble('fizz', W.fizzOpen, { stay: true })` and before the block that makes Juno, Gus and Nan Dot cheer, wait until the page holds no `.press-title` without the class `gone`, and for at most 3.4 seconds. When no title shows, as with `?at=open`, there is no wait.

**The test.** The start of the level in the whole game at 1280 by 720: one picture one second in (the title, no bubble) and one at four seconds (the bubble whole, no title). The level's own play to the end with no page error.

**Must not change.** The words, the title's time, what follows the bubble.

### I2. Invention Workshop: the ladder across two machines in the close look

**The fault.** In the close look the iron stairs of the practice tower cross the crawler with the basket and the carpet with the bucket, and cover the end of Tin Pickle (`game/pictures/small-faults-r1/items/item1-1280-carpet-bucket.jpg`).

**The decision.** The close look is a portrait of the child's machine, so the practice tower's flight of stairs is out of sight while it shows, and comes back when it ends. The boards of the practice tower stay as the background.

**The change.**

1. In `yard/yard.js`, where the practice tower is built in the Crash Dome (after line 197): the meshes of its flight of iron stairs go into one group, and the yard gives that group back as `practiceStairs`. Nothing about how they look changes.
2. In `levels/7-invention-workshop/dome.js`: `look()` sets that group's `visible` to `false` before `closeCam()` is asked, and `endLook()` and `stop()` set it back to `true`.

**The test.** The six close looks at both sizes: each machine and Tin Pickle are whole and nothing crosses them. One picture straight after a click ends the close look: the stairs are back. One film in which the stairs are used or seen: they are there. Crash Test's own play at 1280 by 720, to show that the Crash Dome is unchanged there.

**Fallback.** If the stairs cannot be put in a group without changing how Crash Test uses them, leave the stairs and report.

### I3. The balloon bunch and the spring are narrower than 300 pixels

Closed. They are tall, thin machines, and each already fills most of the height. Making them wider would mean cutting their tops.

---

## Operation Surprise (game 9)

### O1. The studio's play script looks too late for the card after the shout

**The decision.** Repair the script only: it looks for the card as soon as the shout ends and for as long as the card stands, so that it no longer reports a fault that is not there. Whether the horn of the record player moves pleasantly stays with a person.

---

## Smart Port (game 10)

### M1. The overlaps that the levels' checks still name

Closed, with the reasons of the plan of 30 December, which I agree with after reading them against the pictures. Rumble's open panel stands over the spanner only until a click closes it, and anywhere else it would cover the agents it is about. The job tag passes over a hook and a bubble because the child is carrying it to the hook. The rings of two cranes reach the strip of hours for a moment and cover no word. The check lines stay in the scripts.

---

## Rescue Crew (game 11)

### RC1. Crisis Command: a clock in the vehicle bays

**The decision.** Build the clock in the place the builder tested: it hangs from the ceiling above and a little to the right of Bo, at `clockAt(2.35, 2.45, 2.45, 0.8)`. From the room's camera its middle should be near 426 across and between 60 and 80 down at 1280, about 170 pixels wide, above Bo's hat, right of the partition and left of the open slip. "Tally's plan looks right to me" opens below it.

**The change,** in `levels/5-crisis-command/scene.js`, inside the block that fills `roomClocks` (line 49 to 50): add `roomClocks.add(clockAt(2.35, 2.45, 2.45, 0.8).mesh);` and a rod 0.04 by 0.04 from the top of the clock (`y = 2.6`) up to `y = F`, colour `#2a2a30`, at the same x and z. Change the comment that says the bays have no clock. Because the clock is in `roomClocks`, My Rescue Command Centre already hides it.

**The test.** The plan's test of 30 December, in the bays, at both sizes: with a slip open, with "Change it" open, and with a source card enlarged, the whole clock is in the picture, nothing on the page lies on it, its figures are at least 24 pixels high, and it lies on no ring and no face. With the amber warning it turns amber like the others. In the picture of the whole station it hides no face and no door button. `play.mjs --clock` of level 5 is given this room as well.

**Fallback.** If "Change it" or an enlarged card touches the clock, move it up to `y = 2.55` with width 0.7. If it still fails, leave the bays without a clock and close the point: the bays' own wall clock shows as soon as a vehicle has left.

### RC2. Crisis Command: the magnifier covers the end of "What changed:"

**The fault.** On the small yellow tag at the lower left of the Map Room, the round magnifier in the top right corner lies on the end of the first line (`game/pictures/small-faults-r1/2a-map-g-1280.jpg`).

**The decision.** The tag grows upward by one line's height so that its words start below the magnifier. The words are not made smaller and the magnifier does not move.

**The change,** in `levels/5-crisis-command/level.css`, line 43: `.cc-tok-tag` gets `height: auto; min-height: 104px; padding-top: 26px;`. The row is aligned at its foot, so the tag grows upward.

**The test.** The Map Room with slip g at both sizes: every word of the tag is clear of the magnifier by at least 4 pixels, the tag is inside the picture, and it lies on no ring and no place of the Snow Table.

**Fallback.** If the taller tag reaches a ring, use `padding-right: 30px; width: 190px;` in place of the top padding, and check that the row's last thing still stands clear of the ring on the red piece.

### RC3. Resource Board: "As it stands …" is partly covered in the second hour

**The fault.** At one o'clock the white sentence stands behind the vehicle tiles (`game/pictures/small-faults-r1/7c-hour2-placing-1280.jpg`, behind "Rescue truck" and "Medic van").

**The cause.** `levels/3-resource-board/level.js`, line 223, puts the sentence above the tiles only while every piece lies in the tray. In the second hour Trundle is on its charging stand, so the test fails and the sentence drops to its other place, which is among the tiles.

**The decision.** A piece that is charging does not count. While every piece that can be used lies in the tray, the sentence stands 12 pixels above the tiles, as it does in the first hour.

**The change,** line 223: `const inTray = PIECES.every((q) => ST.at[q].kind === 'tray' || ST.at[q].kind === 'charge');`

**The test.** The second hour at both sizes in three states: no piece placed, one piece placed, every piece placed. In each the whole sentence can be read and it touches no tile, no tile's name, no ring, no card and no flag with a time.

**Fallback.** If the sentence meets a tile or a name once a piece is placed, use this rule instead: whenever at least one piece lies in the tray, the sentence stands 12 pixels above the highest tile; only with an empty tray does it take its other place. If it then meets a ring, let it wrap into two lines, at most 440 pixels wide and centred. Do not shorten it.

### RC4. Closed without a change

- **The magnifier of an open slip passes the top right corner while the pointer is on the slip.** The slip grows under the pointer by the shared rule for pressable things, and the magnifier is whole whenever the pointer is elsewhere. The child is already pointing at the slip, so nothing is lost.
- **Sam's wheelchair stands close against the bookshelf** (`5b-shelf-sam-1280.jpg`). He has rolled up to the shelf to reach a book, and the chair is whole and outside the shelf. It reads as intended.
- **Part of Tally's dial is behind the briefing card in The Big Snow** (`6a-card-1280.jpg`). The card stands for a few seconds, Captain Ife's whole face is clear of it, and Tally is seen whole as soon as "Begin the mission" is pressed. Every angle that showed the dial lost the face.
- **The first floor place of the Call Room** stays partly hidden by the earlier decision.

---

## Rocket Base (game 12)

### K1. T-Minus 60: a row of five decision cards runs 9 pixels past the Evidence Wall

**The decision.** A row of five cards is made a little tighter so that it ends inside the wall. The words and figures keep their size.

**The change,** in `levels/5-t-minus-60/level.css`, after line 47: `.tm-row:has(.tm-dec:nth-child(5)) .tm-dec { min-width: 54px; padding: 2px 4px; }`. Rows of one to four cards are unchanged.

**The test.** The result with five cards at both sizes (`x-item5-five-cards`): the row ends at least 4 pixels inside the wall's frame, "No-Go" is on one line, and every time can be read. One picture with four cards, unchanged.

**Fallback.** If it still overruns, set the row's `gap` to 2 pixels for five cards. Do not make the words smaller.

### K2. T-Minus 60: the rows of decision cards lie on the last lines of two evidence cards

**Seen while deciding K1; it is not in the list.** In `x-item5-five-cards-1280.jpg` the row covers the end of the sentences on "Navigation Malfunction" ("You solved two troubles: a …") and "Abort Drill" ("… 5 of 6 flights went on."). The rows are placed at 244 pixels from the wall's top (`level.js`, line 582), and the lower cards end at about 272, so every row lies on them. Words that the child is meant to read are covered.

**The decision.** The rows stand under the cards and not on them. While the wall holds at least one row it is 44 pixels taller at its top edge, the four cards keep their places on the screen, and the rows stand below them.

**The change,** in `levels/5-t-minus-60/level.js` and `level.css`: when `drawRows` has drawn at least one row, the wall has a class `rows`; `.tm-wall.rows` is 372 pixels high and stands 44 pixels higher, with its cards moved down inside it by 44 so that they do not move on the screen; the rows' tops become `288 + i * 40`.

**The test.** The result after one morning and after two mornings, at both sizes: all the words on the four cards can be read, each row is inside the wall, and the taller wall touches neither the clock, a bubble nor the map button. One picture during a second morning, with the rows of the first still on the wall.

**Fallback.** If the taller wall meets something at 1280 by 720, leave the wall and report with the picture. Do not shorten or shrink the cards' sentences.

### K3. Navigation Malfunction: a second click on an opened card

**The decision.** A second click on the opened wind map or route plan closes it. The row cards of T-Minus 60 in the same game already work this way, and a child who clicks a thing again expects it to go back. A click anywhere else still closes it too.

**The change,** in `levels/3-navigation-malfunction/level.js`, in the click handler of `THINGS` (line 220): after the test for tape, add `if (lifted === b && (k === 'windMap' || k === 'routePlan')) { unlift(); return; }` before `lookAt(k)`.

**The opened wind map behind the corner of the switch panel.** It moves down a little: in `level.css`, after line 134, add `.nm-card.lifted[data-thing="windMap"] { translate: 0 20px; }`.

**The test.** At both sizes: the wind map opened (at least 3 pixels clear below the panel of three switches and above the instrument panel), a second click on it (closed, Florence's sentence unchanged), then the route plan opened and closed in the same way. A click on a taped card still takes the tape off. The level's own play to the end.

**Fallback.** If the wind map then touches the instrument panel, use 12 pixels in place of 20.

### K4. Closed without a change

- **The pad camera's picture cuts a small piece off both round windows.** The hatch is the subject, it is whole and fills over half the height, and both tried alternatives were worse. Cut portholes at the top of a camera picture read as a camera picture.
- **The ring round Tick's checklist lies over the lamp beside "Weather".** The ring shows only while the child is asked to look closer, the word "Weather" stays clear, and the lamp is seen again as soon as the ring goes. A smaller ring would cut through the paper, and moving "Weather" would push it into "Fail-safe".

---

## Mars Farm, Mars Base and Space Station

Nothing is open.

---

## For the writer

One sentence is needed. Nothing else on this page needs new words.

1. **City Streets, the end of Traffic Detective** (`city-streets/traffic-detective/part.js`, line 250, the first sentence in Florence's band; decision C1). It stands today as "Florence counted the ${mode}, because that is what you asked her to count." It must say the same thing with Florence speaking as herself ("I" and "me"), in one sentence, to the child as "you". It must keep the counted thing as a slot that takes "cars", "vehicles" or "people", and it must stay about as long as it is now, so that it fits the band beside the sentence that follows it ("Next, you will plan a bus route for the people you followed."), which does not change.

---

## What a person still has to judge

These were not decided here, because no picture can settle them: the pace of clocks and films, sound, the bell, the read-aloud voice, the glow, how smoothly things move, the water of Wildlife Detective on a computer with a graphics card, the horn of the record player in Operation Surprise, and a game opened on the live Cloudflare site with a join code.
