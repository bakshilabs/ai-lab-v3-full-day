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
