# Questions and small choices in the shared town

The brief says that the builder of the shared town makes no design decisions. Where `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` were silent, or where a number did not work out, I chose the smallest thing that kept the work moving. Each choice is listed here so that the director can keep it or change it. None of them changes a place name, a point, a site, an area, a cell or a height of `DIRECTION.md` section 4.

## Choices about the layout

1. The Drone Depot's hangar stands on columns 20 and 21. The brief gives the Depot four squares, so the squares on columns 19 and 22 beside it are marked as the Depot's yard of paving. The printed grid therefore shows the Depot as four letters wide.
2. The Lakeside green (columns 20 and 21), the Old Town green (columns 20 and 21) and the West Homes green (columns 4 and 5) are marked as homes in the grid, because the brief lists them inside the home areas. They are drawn as grass with no home on them.
3. The playground is row 14 of the school's squares, and the school building stands on row 13. The school's middle is therefore at z = 12, which is where site 2 (the school roof) is.
4. The airfield's hangar and the windsock would both have stood on the square at (63, 18). The hangar now stands at (63, 17.8) with its doors to the north, and the windsock stands at (63, 20.9), just south of it.
5. The hospital and the Drone Depot are each moved 0.5 north, so that their walls do not stand on the pavement of Long Street. The roof pad of the hospital still has its top at height 15 and its middle at the point the direction gives (-57, 15, -9). The Depot's launch point stays at (39, 5, -9).
6. The Old Town homes are 3.5 deep instead of 4.5 and are set back, so that the lane at site 8 is 5 wide between them. They face each other across the lane. Every other home faces south.
7. The front of the Market Hall stands 0.5 onto the pavement, because the site on its roof is fixed at z = 6 and the hall must be 5 deep to hold it.
8. The Lakeside homes in column 18 overlap the pavement of Tower Road by 0.25.
9. The Lakeside green has two trees, in its two north corners. Each is about 5.9 from the taxi stop and from site 6, so neither hides the stop or the site.
10. The walkway of the lake jetty joins the deck to the west shore, and the reeds are left open where the walkway meets the shore.
11. The three Glass Towers are placed off the straight line from the start view on the hill top to the Sky Tower. In the first test picture the towers stood in a block and hid the clock completely from the start view. Two towers now stand along the south edge of the two squares and the tallest stands in the north-east corner, so the clock shows between them. The towers keep the heights 22, 28 and 25 and stay inside their two squares, which are closed cell (6, 4).
12. There is no street lamp within 8 of the street view's eye at (16.5, 3.4, 30). The lamp that stood there crossed the foot of the Sky Tower in that picture.
13. The bus stop has no shelter, because the direction gives a shelter only for the taxi stops. There is no street lamp within 3.5 of the bus stop.
14. Each taxi stop's shelter stands 2.6 north of the stop's point and faces south, so that a taxi can land on the point itself.
15. Trees on plain grass stand on about one square in five, chosen by a fixed pattern, and never within 6 of a pad site, a taxi stop or the dotted red line. The first pictures had one tree on about one square in three, and the town looked crowded from above.
16. The tree on the Hill Top green stands in its north-east corner, and the bench stands south of it facing east. In the first start view the tree stood in the north-west corner, right beside the camera, and filled a third of the picture.
17. The noticeboard in Tower Square faces south, and its face is left empty for the levels to fill.

## Choices about the look

18. The direction gives the look at 9:00, 12:00, 15:00, 17:30 and 20:00. Between them the sun's direction is blended from a short table (8:00, 9:00, 12:00, 15:00, 17:30 and 20:00), and the sky, light and glow are blended across three stages: day up to 16:00, dusk at 17:30 and night at 20:00.
19. The values for dusk and night are mine. At dusk the sun is low in the west at about 20 degrees, warm orange and at power 2.8, and the light from the sky is a warm peach at power 1.7. A first try with a pink sky light and a sun at 13 degrees made the overhead dusk picture a muddy olive colour, so I made it warmer and brighter. At night the sun is a pale blue moonlight at power 0.5.
20. The clock shows the time in 24-hour figures, such as 09:00 and 20:00, in yellow on dark navy.
21. Lit windows are a warm peach (`#ffbf80`), not yellow, because nothing but the clock may be yellow.
22. At night the leaves of the trees are darkened by the kit's `dimLeaves`. The darkening grows with the square of the night value, so the trees stay green at dusk and are dark only at night.
23. The land outside the plot has 18 low hills in three steps, between 270 and 320 from the middle, turned to face the town. The first hills were tall single boxes, and through the haze they looked like grey walls.
24. Eight block clouds drift slowly from west to east in lanes outside the plot, so that they never cover a site from the high views.
25. Inside the Drone Depot there is one warm light, so that the racks of drones show through the open doors.

## Choices about the craft and the people

26. The nose and tail lights of the delivery drone are raised a little above the top of the body. Where the direction put them, on the front and back faces, they could not be seen from above, and the brief asks for glowing drone lights in the overhead pictures.
27. The heron has a small head and an orange beak on top of its neck, which is two blocks more than the direction's four. Without them the heron looked like a small white chair in the craft picture. The herons have no legs, because they stand in the reeds of the island.
28. The emergency drone is white with red crosses on its box and a blue light that flashes twice a second. The direction did not say whether its stripe is the fleet's colour, so it has a red stripe.
29. The hospital's roof pad has four green lights, like every other pad.
30. The baker wears a white apron and a white hat, and the two crew wear orange vests. The nurse wears a white coat, and the teacher a cardigan.
31. The story people stand where the direction places them, or as near as the buildings allow: the nurse under the hospital's canopy looking up, the teacher by the school, the ranger on the lake's west shore by the jetty pointing at the island, the pilot at the west end of the runway beside the parked aeroplane, the grandmother on the second step of the hill by the Hill Homes, the two crew at the Depot (one carrying a parcel) and the baker at the bakery.
32. Eight children play in the playground and three fly kites in Kite Park. Their kites are not yellow.
33. The family in the start view stands at (-58.5, 9, -30.2), facing the town. The child's yellow rucksack comes from the kit's family, which this module does not change. It is the only yellow besides the clock, and it appears only where a level adds the family.

## Choices about the way-finding

34. Lengths in `routes.js` are measured on the ground, in x and z only, because the craft fly at fixed heights.
35. A straight line that only touches a cell at its corner does not pass through that cell. This agrees with the corner steps that `findWay` allows.
36. When `areasCrossed` is given a list of painted cells, it also says, for each area, whether every one of its cells is painted. This is my reading of the brief's word "painted".

## Questions for the director

37. **Lit windows from straight above.** The brief asks for lit windows in `down-1730` and `night-20`. In `night-20` they show clearly. In `down-1730` the camera looks straight down, so it sees only roofs, and windows on the walls cannot be seen at all. The picture shows the street lamps and the drones' lights instead. Should the overhead view show light in some other way, for example roof lights, or is this acceptable?
38. **The start view and the Sky Tower.** The start view on the hill top looks straight across the Glass Towers at the Sky Tower. I moved the towers inside their squares (choice 11) so that the clock can be seen, but the gap is narrow, and a level that moves the camera even a little may hide the clock again. Is the clock meant to be readable from the start view?
39. **Extras in `buildDistrict`.** Besides what the brief lists, the town gives `tick(t)` (the turbines, clouds, children, kites and herons), `applyLook` and `people`. A level can ignore them.
