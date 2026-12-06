# Landing Pads: questions for the director

The brief was silent on these points, or a number in it did not work out. For each one I took the smallest choice that kept the work moving, and I say here what I did. Nothing here changes a word, a step, a rule or a count of the brief.

1. **The size and place of the board.** The brief asks for a board of pale wood with a darker rim round the plot. I made it an oval centred at (−3, 0), 90 units wide and 72 deep from its middle, so that the rim also passes under the tray at the front (the tray sits at z 70). The tray's pads stand on the board at a height of −0.6.

2. **The camera does not fit the band as written.** With the eye at (0, 150, 118), the look-at point (−3, 0, −3) and a field of view of 40, the band under the picture cuts off the tray and the signs at the top. I kept the eye and the look-at point, moved the picture's window down, and only where that is not enough widened the angle in steps of a quarter of a degree, until the front of the tray is 8 pixels above the band, the back of the board is in view and the group signs clear the pills at the top. At 1280 by 720 the angle while placing is 44.5 degrees; on the result screen, where the band is taller, it is about 51 degrees.

3. **Pads at 2.5 times their size are large.** At 12.5 units across, the pads on the School roof and the Market Hall roof hang over the roof edges, and pads near the taxi stops touch the shelters. I left the size as the brief gives it.

4. **The groups of neighbours were moved a little.** At the points the brief gives, some figures would stand on a pad. I moved the West Homes group 2.5 units west and 1 south, the Lakeside group 1.5 west and the Old Town group 4.5 west and 1.5 south. The Hill Homes group is where the brief puts it.

5. **The names of the sites were placed by hand.** The brief asks that no name sign covers another site or a face. Each name sits beside its ring: sites 1, 5, 6 and 8 to the right, 4 and 7 to the left, 2 above and 3 below.

6. **The signs over the groups.** So that no sign covers a ring, the Hill Homes and West Homes signs sit to the left of their groups, over the edge of the board, the Lakeside sign above its group and the Old Town sign below it.

7. **The speech signs and the Depot sign stand on the floor.** Placed above the speakers, the four speech signs and the Depot sign covered rings, pads and each other. Each now stands on the dark floor beside the board, joined to its speaker or to the Depot by a thin dark line. In a narrow window a sign slides inwards along the floor so that it stays whole, and at 1024 pixels wide the Depot sign is narrower.

8. **The figures are small.** At the brief's camera the large figures are only about 15 pixels tall, so the cheering, covering of ears and shrugging can be seen but not read closely.

9. **The Lakeside Homes with a pad on site 7.** Their walk is then 6 minutes from site 7, which is shorter than the Depot. The brief says that neighbourhoods which still walk more than 3 minutes walk to the Depot; I let only those whose nearest place is the Depot walk there, and the Lakeside group only shrugs.

10. **Clicking a placed pad while sending.** In `send`, a click on a placed pad sends its parcels, as the brief says. Such a pad can therefore only be moved by dragging in that step, not by click-then-click.

11. **A pad taken back to the tray.** The brief does not say what Florence says then. She says the second sentence of the opening again ("People walk to a pad …"), and the step goes back to `place`.

12. **Walkers on roofs and the jetty.** The walkers walk on the ground and climb to the height of a roof or the jetty over the last quarter of their walk. At 3 times their size they pass through some buildings on the way.

13. **The kit's label.** The kit's own "This is a first build" label shrinks to 11 pixels in small windows. That is the kit's style and I did not change it.

14. **The result screen is tall.** With three rows, two buttons and the list of tries, the band takes nearly half the window, so the model is small on the result screen (the picture is about 397 pixels tall at 1280 by 720).

15. **Rim lights (Part B and decision 7).** When I first built Part B the shared pad had four green lights, so the level added eight of its own. The shared town's upgrade has since landed with eight running lights on every pad, so the level's own lights are gone and the shared lights are used, as decision 7 asks. The shared lights are small from the table, so over each one the level lays a soft green halo that is on only while that shared light is on (decision 3). In the tray the shared lights are switched off, and they start when a pad is set on a site.

16. **The walk drawn on placing (Part B).** When a pad is set down, a dotted line and one walker are shown only for the neighbourhoods whose walk that pad makes shorter. The line and the walker go away about 4 seconds later, or at once when the pad is sent or moved.

17. **The wave of light (Part B).** The wave runs out from the Sky Tower over the model as four thin rings at the heights of the ground and the hill's steps, and stops at the edge of the plot. A single ring drawn over everything looked like a halo round the table and turned the grass yellow, so I did not use that.

## Choices made while carrying out the director's decisions (5 December 2026)

18. **Where the camera stands for each close view.** The director asked for a close view of each pad and its neighbourhood, with the figures at least 60 pixels tall and the site's event in the picture. The brief gives no camera for this, so I chose one for each of the eight sites by trying it in pictures. Site 1 is seen from the north-west so that the hospital does not hide it. Site 5 is seen from the south edge of the board, looking north, so that the lake, the jetty pad and the rising herons are side by side and no drone flies between the camera and the pad. Site 6 is seen from the same side. The other sites are seen from the front, a little to one side.

19. **Sending is now one pad at a time.** Because the camera pushes in to the pad being sent and stays there for about four seconds, the other pads' "Send parcels here" signs are hidden while a pad is sending, and a click on another pad waits until the camera is back. The whole sending takes the same 5 seconds per pad as before.

20. **When Florence says what happened at a pad.** The brief says that after each pad she says what happened there in one sentence. Her sentence now appears when the first drone lands, so that while the camera is close to the herons or Old Town her box says what the child is looking at, instead of still showing the sentence about the pad before. The words are the brief's, unchanged.

21. **Signs in a close view.** In a close view only the sign of the neighbourhood that the pad serves stays up, and it moves down if it would sit on the speech sign over a speaker's head. The speech signs on the floor and the Depot sign wait out of sight until the camera is back. When pads stand on both site 5 and site 6, the "Send parcels here" sign of site 6 stands to the right of its pad, because the two signs stacked on top of each other.

22. **The shared town's upgrade on the table.** The table model is built with `traffic: false`, because the cars and buses drove off the edge of the board and over the dark floor. The full-size town at "Your pads are built" keeps its traffic. The shared town's quiet bed of open air (`ambience`) starts after the child's first press, at midday.

23. **How long the camera leans after a pad is set down.** Decision 2 says about a second. I first used 1.8 seconds, and then went back to 1 second, because after the third pad the leaning camera pushed two "Send parcels here" signs under the pills at the top of the window.

## Repairs made during the proud test (6 December 2026)

24. **The Lakeside Homes sign in the table view.** The pictures showed that the sign over the Lakeside Homes was hidden for the whole of the table view, because it sat under the yellow pill at the top of the window and the level hid any sign there. A sign that would sit under a pill now steps to the right of the pill, still beside its own neighbours, and it is hidden only if it would then sit on a speech sign. To make room for it, the herons' speech sign on the floor stands a little further to the right than before (it moved from 95 to 112 units across). Nothing else about the signs changed.

25. **The path of the dive at "Your pads are built".** Pictures of the dive held at points along its move (with the check-only address `?dive=0.75`) showed that the camera came straight down through the crown of the tree beside its last spot, so that for a moment the picture was filled with leaves. It now heads across the town for a spot above the pad's side of the hill and comes down from there along a slant to its last spot, so it passes through open air. It still rises first, clears every roof and then dives, and it takes the same time.

26. **Things I would like the director to consider, which I did not change.** These would make the level stronger, but each is a change of design and so is not mine to make. (a) The herons are the shared town's, and in their close view they are small birds against the sky; larger herons, or a close view that follows them, would make the moment read better. (b) In the table view the neighbours stand about 15 to 20 pixels tall, because the whole board must fit in the window; their reactions are clear only in the close views. (c) No sound has been heard by a person, so whether the bed of air and the effects sound good is not known.

## Repairs after the independent review (6 December 2026)

These carry out `../../DIRECTOR-AFTER-REVIEW.md` and the Landing Pads part of `../../REVIEW-independent.md`. No word a child reads and no step was changed. Where the director's words left a choice open, I list what I did.

27. **The room and its people.** The table now stands in a room at the top of the Sky Tower: a wooden table on four legs, a light wooden floor, a cream wall with a wide window, and a warm light from the left. The window shows a painted picture of sky, hills, fields and roofs, not the real three-dimensional town, because the real town is already on the table as the model and a second full town behind the window would have doubled the work of drawing every frame. Three people stand behind the table: a grandmother on the left, a child in the middle and a crew member on the right. Decision 1 asks for three or four people at least 150 pixels tall. With the model at 70 per cent or more of the width and the camera low enough for the room to show, only two places behind the table leave a grown-up at that size without being hidden by the pills at the top of the window or by the tall towers of the model; the child in the middle shows about 100 pixels of head and shoulders. The grown-ups show about 140 to 160 pixels from the top of the head down to the table's edge, because the table hides the rest of them. They react: the one nearer a pad just set down turns and points at it, all three cover their ears when a landing disturbs someone, all three raise their arms when all three checks are ticks, and they hold out their hands when any check is not a tick.

28. **The camera of the table view.** To make the model fill 70 per cent of the width and show the room behind it, the camera now stands lower and nearer (52 units up and 215 back, looking at a point 6 units up) and its angle starts at 26 degrees and widens only until the whole board fits with a margin. The model fills about 80 to 85 per cent of the width at 1280 by 720 and about 75 per cent at 1024 by 768.

29. **The low view of a place when its drones land.** Decision 2. The close view now glides in from 0.4 to 1 second after the press, holds about 2 seconds while the first drones land and the people there react, and glides back to the table from 3 to 3.6 seconds; at double speed every time is halved. It is lower than before (a little over half the old height) and narrower (30 degrees in place of 40), so that the people there stand about 100 pixels tall. Two places needed their own view: the hilltop is ringed by tall trees and the hospital, so its view stays higher and comes from the west; Old Town lane is seen from the south-west, past its trees.

30. **At most four signs.** The review's repair. At any moment at most four signs show, in this order: what someone says, then "Send parcels here", then the name of a ring while a pad is held, then the walk signs, and the Depot sign last. Among the walk signs, one that has just changed (for 3 seconds) or whose neighbourhood is under the pointer comes first. In practice the opening shows the four walk signs, the step of sending shows the three "Send parcels here" signs and one walk sign, and the Depot sign shows only when fewer than four others do.

31. **The three checks as flags on the table.** Decision 7. At the result, three small flags rise one after another on the front of the table, each showing the shape of its mark (a green circle with a tick, a grey rounded square with a dash, or a red eight-sided sign with a cross) and the check's name exactly as in the result cards. No flag is yellow. The result cards stay in the band, now with each card's mark beside its title and the small picture of the two narrow cards in the title row, so that the band is shorter.

32. **The height of the result band.** The review asks for at most a quarter of the height. At 1280 by 720 with one try the band is about 185 pixels high, which is about 26 per cent; with several tries, where the list of tries needs a second row, it is about 200 pixels (28 per cent), and at 1024 by 768 about 240 pixels (31 per cent), because Florence's words and the long sentences of the safe sky card wrap to more lines in the narrower window. Bringing it lower would need fewer or shorter words, which is not mine to change.

33. **The four identical pictures of the closing flight.** They were identical because each picture takes 4 to 8 seconds on this machine and the whole move takes 3.2 seconds, so all four were taken after the move had ended. The move itself was fine. The play script now draws the move at fixed points (0.3, 0.6 and 0.85 of the way) with a check-only call, `window.sky.diveAt(k)`, takes a picture of each, and then lets the move finish; the three pictures have "held" in their names. As the room fades, its three people sink out of sight with it.

34. **The low views in the play pictures.** For the same reason as item 33, the two-second low view of a place had already ended before the slow screenshot was taken, so the play pictures showed the table instead. A check-only call, `window.sky.holdClose(true)`, now keeps the low view of a pad that is sent while the hold is on until the picture has been taken; the held time is not counted in the longest wait. A child never meets the hold.

35. **Two small repairs found in the pictures.** When two "Send parcels here" signs overlap, the later one now steps sideways (stepping it down covered its own pad and blocked a drag). The signs and the scene can no longer be selected as blue text when the child drags across them.

## Round 3, after the director's decisions on the two reservations (6 December 2026)

36. **The people at the ends of the table.** As the director decided, nobody stands behind the middle of the model. The grandmother and her friend stand at the right end and the crew member at the left end, turned three quarters towards the model and seen from about the waist up. I put the pair at the right end because the left end already carries the signs of the Hill Homes and the West Homes, which covered the friend's face in a test picture. So that they are seen from the waist up at natural proportions, the table is now at their waist height (the floor was raised from 34 to 24 units below the table top, and the table legs shortened), and the people are smaller (heads about 75 to 85 pixels wide at 1280 by 720). The table is narrower (230 units instead of 276), so that its ends and the people come into the picture. The nearer person of each end points when a pad is set down.

37. **The window.** The window now shows a soft blue sky that grows paler and warmer towards the horizon, two layers of far blue-green hills, three soft clouds on their own layer that drift slowly across, and, every 22 seconds or so, one orange and one teal drone passing far off. The patterned fields and roofs are gone. The room's colours are toned down a step: the table top is a quieter mid-brown, the floor and wall paler and greyer. The warm light from the left is kept.

38. **The camera.** It is a little higher and nearer (eye at 0, 66, 200 instead of 0, 52, 215), and the model may now reach 92 per cent of the half-width on each side instead of 86. The flags on the result moved back from 95 to 84 units in front of the centre, and the camera's fit now keeps the bottom of the flags in the picture.

39. **Question 15.** The level's own halos over the rim lights are dropped; only the pad's own lights run.

## Repairs after the played review (REVIEW-played.md, faults 1, 3 and 13; 6 December 2026)

These are repairs only, asked for by the coordinator. Nothing in the story or the steps changed. Two sentences of new words were needed; they are in items 41 and 42, and both are placeholders written by the builder, not words from the brief.

40. **The closing camera ("Your pads are built").** The last spot of the dive is no longer a fixed offset from the pad. When the closing scene is built, spots round the pad are tried in turn, lowest and closest to the old direction first, and the first spot wins where nothing stands between the camera and the pad, the pad's rim and the visitor's last spot, nothing stands within 5 units in front of the lens anywhere in the picture, and the camera's way down from above is open. The camera only ever looks at the first pad in the fixed order (Hill Top green, West Homes green, Lakeside green, Market Hall roof, School roof, The meadow, Lake jetty, Old Town lane), and only six sites can come first in a set of three, so six checks cover all 56 sets. All six found a clear spot at the lowest height tried; for the West Homes green the camera turns 60 degrees from the old direction and comes a little nearer (pictures in `pictures/review-repairs/`). The proof pictures also showed that a held pad could vanish behind the hospital; the pad now comes forward along the line of sight, in front of whatever would hide it, so it is always seen and stays under the pointer.

41. **Placing.** The pad is no longer pulled on to a nearby ring; it stays under the pointer at the height it would land at, and the ring it would land on swells and turns paler instead. A name now stands beside its ring, outside the ring and outside the held pad, and never on another ring or another name; the ring nearest the held pad is named first; a name that has no free place stays out of sight. The Hill Top green ring, which the hospital hides from the table view, is drawn through the hospital while a pad is held (any ring found hidden from the camera is treated the same way). When a pad is let go away from every ring, or a click after picking a pad misses every ring, Florence now says (placeholder words): "That pad went back. Let go of a pad over a yellow ring. Or click a pad, then click a yellow ring." While sending, the words are: "That pad went back. To move a pad, let go of it over a yellow ring. To send its parcels, click it." When a pad is picked by a click, Florence says (placeholder words): "Now click a yellow ring to put this pad there."

42. **The second way to place.** The sentence "Drag each pad on to a yellow ring." is now "Drag each pad on to a yellow ring, or click a pad and then click a ring." (placeholder words), in the opening, after a pad is put back in the tray, and after "Move the pads and try again".

43. **Signs on the result and while sending.** On the result a speech sign on the floor steps back across the floor, with its line, until it no longer covers a flag. A "Send parcels here" sign never covers a pad, a pad's yellow ring or another such sign: it first rises a little at a time, and if that does not clear it, it stands to the right of its pad, then to the left, then below.
