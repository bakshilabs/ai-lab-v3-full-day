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

## Choices made during the look-and-feel upgrade (Part A, 5 December 2026)

`../LOOK-AND-FEEL-UPGRADE.md` replaces choices 19 (the dusk and night values, now those of its table A5), 23 (the hills, now four rings) and 24 (the clouds, now three layers). Where the upgrade was silent, or where its numbers did not give what its own words ask for, I chose the smallest thing that kept the work moving.

40. **The dusk tint.** With the table's light at 17:30 and grass and leaves mixed 35 per cent towards `#2f6f78`, the straight-above pictures at dusk still came out olive and brown, which the upgrade's checklist forbids. The tint is therefore 60 per cent at 17:30 and 85 per cent at 20:00 (towards `#1f4f6a`), in place of 35 and 55 (at 55 and at 70 the night still read as black-green, which the checklist also forbids), and it is given to every colour of the land outside the plot (stubble fields and far hills too), not only to green ones. The colours of the light and the sky are the table's.
41. **Haze seen from above.** The table's haze colour at dusk is a mauve (`#c98aa0`). From a camera 420 units up it laid a mauve veil over the whole land, so that the land read as brown. Haze now thins when the camera looks steeply down, to a quarter when it looks straight down. Cameras that look across the land, including `high-12`, keep the full haze.
42. **The far colour of the hills seen from above.** The hills are mixed towards the colour of the horizon so that they fade into it. From straight above at dusk this made them bright orange slabs, so the mix now applies only to land seen edge-on.
43. **The high wisps.** The six thin wisps at 160 units lay as pale bars across the town in the straight-above views, whose camera is above them. They now fade out when the camera is higher than 190 units, and are gone above 250.
44. **The middle clouds' lanes.** Two lanes of middle clouds lay just in front of the `high-12` and `night-20` camera and filled the bottom of the picture with one white cloud. The southern lanes now run at z 186 to 226, behind those cameras. The northern lanes are as before, outside the plot.
45. **The fields.** The upgrade asks for about 220 patches of 18 to 40 units on a side out to 260 units. With every patch kept clear of the roads, the river, the brook, the woods, the farms, Eco Town, City Streets, the ridge and the rocket, 89 patches fitted on the eight slanted grids. A patch that does not fit is now tried again at two thirds and at half its size (never under 18), and the gaps are then filled with loose patches, which gives 136. More would need smaller patches or fewer of the other things.
46. **The avenue of poplars.** The poplars on the west side of Tower Road between the crossroads and the street camera (at z 12 and 20) filled the middle of `street-9` and hid the Sky Tower, which that picture must show against the sky. The avenue now starts at z 36 on both sides, behind the street camera.
47. **The craft picture.** The trees of Eco Town and the hedge trees of the fields stood right in front of the `craft` camera, so the craft stood in front of large green balls instead of the sky. No tree of the land now stands inside that camera's view (the same strip that was already kept free of Eco Town's homes).
48. **The Market Hall's planters** stand about 5 units from site 7, a little inside the 6 that new things keep from a pad site, because the hall's front leaves no other room. They are 0.6 high and hide nothing.
49. **No roof lights on the school,** because its roof is site 2, which must stay clear. Every other building has two to four.
50. **The third flight of stairs on the hill** comes down at the edge of Hill Road. The upgrade asks for stairs between the steps of the hill but does not say where, so they meet the road where people walk.
51. **The aeroplane's round.** The upgrade asks for the airfield to have life, and the plane now flies a slow 90-second round by itself. As soon as a level calls `park`, `land` or `climbAway`, the round stops for good and the level is in charge, as before.
52. **Flat roofs in Old Town.** Two Old Town homes (column 22 row 15 and column 24 row 16) have flat roofs with roof gardens, besides the four shapes the upgrade lists. This was my choice and is easy to undo; no home is taller than before.
53. **Walkers on Long Street east of the crossroads** start at x 34.5, not 24, so that they do not walk through the Depot's yard.

## Choices made in the proud test (5 December 2026)

56. **Three review views.** To look at the town from every kind of camera the levels use, the demo has three more views, which are not pictures of the brief: `above-9` and `above-12` (straight down from 420 units at 9:00 and at noon) and `chase-12` (low over the roofs from the south-west, like the Pilot Licence camera).
57. **Shadows in the wide views from above.** From 420 units up the edge of the 110 units of shadow showed as a faint square at dusk. For the views from 420 units only, the demo stretches the shadows to 320 units each way. A level's own camera, including the straight-down camera of Make Way! at 330 units with a narrow view, never sees beyond 110 units, so `applyLook` is unchanged.
58. **The birds' bodies.** Seen from the street, the birds' wings read as loose dark sticks. Each bird now has a small body between its wings, so the flock reads as birds in a V.

## Choices made after the independent review (6 December 2026)

59. **How low the day suns go.** The review asks for about 30 degrees. I set 28 degrees at 9:00, 30 at 10:00 and 32 at 12:00, and kept each bearing as it was except 10:00, which moved from 150 to 155 degrees so that the sun still turns through the morning. The 15:00 and later rows are unchanged.
60. **Softer shadows.** The kit's renderer already uses soft shadow edges, and the kit may not be changed, so the shadows are softer only in that the fill light is lighter on them. I did not blur them further.
61. **Stronger colour.** I made it stronger by weakening the sky's fill light (from 1.3 to 1.1 in the morning and from 1.2 to 1.05 at noon) and warming the ground light, not by changing any colour in `COLOURS`, so the three greens of grass, fields and trees stay the ones the direction gives.
62. **Less haze.** The haze is 0.65 times its old density by day, rising back to its full density between 15:00 and 17:30, so that dusk and night look as they did. Far land still turns paler and bluer through the horizon tint in `bake.js`.
63. **The no-fly rim colour.** A bright light red (`#ff6b70`), because the rim must be crisp and bright but nothing may be yellow, and white would read as a road line. The floor is tinted with the zone's red at a low opacity.
64. **The light on a high craft.** A glowing dot of the fleet's colour sits just above the body, 3.4 units across; the trail is 10 units long, as "short" in the review.

## Questions for the director after Part A

54. **South road picture.** In `south-road-9`, at the camera the upgrade gives, City Streets lies about 80 degrees to the left of where the camera looks, so the picture cannot show it or its clock tower. Should the camera turn east a little, or is Eco Town alone enough in that picture?
55. **How heavy the town is.** After the upgrade the town draws in fewer calls than before but with about four times as many triangles, and in the software renderer here each picture takes about two and a half times as long. Is a measurement on a classroom computer wanted before the levels rely on it?
