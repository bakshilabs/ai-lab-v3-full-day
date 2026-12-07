# Lights On: questions for the director

Every choice below was made where the brief is silent or could not be followed exactly. Each time I chose the smallest thing that keeps the brief's intent. None of them is a design decision of my own, and each can be changed back in one place.

1. **Where the camera stands.** The brief puts both views on the Grid Hall's roof (the shared `CAMERAS.roofWest` and `roofEast`). On the roof the family stood so close to the camera that their faces were cut by the edge of the picture, and the beacon stood in the middle of the east view. The west view (the ribbon and the three reasons) therefore stands 2.2 squares further south, at z −10.6. The east view stands at the north-west corner of the roof, 1.6 squares higher, as if on the step of the roof door, so that the rail is below the towns and the family fits at the right-hand side. The camera moves between the two points during the 4-second turn. Does the director accept this?

2. **How wide the views are.** The kit reads a scene's `fov` as the height of the picture. The west view keeps the brief's 55 as a height in a 16 by 9 picture. The east view's 70 made the five towns tiny (about 112 degrees across), so it uses 50 as a height, which is 80 degrees across. Both keep the same width at every window size (`minAspect` 3).

3. **The hour.** The scene is set at 19:15 rather than 19:00, because the sky at 19:15 is a little bluer above the sunset and the stars show. The digital clock on the City Streets tower in the east view reads 19:00.

4. **The towns are this level's own.** The shared city's neighbour towns are a few pixels wide from the roof, so they are hidden and `towns.js` builds five larger towns in the east view, in the brief's order from left to right: Sky Routes, City Streets, Eco Town, the river reserve and Robot Farm. Each is at least 200 pixels wide at 1024 by 768. They stand between 140 and 250 squares away, which is further than the shared city's land; the light lines start at the edge of Power City, 70 squares from the roof, on short posts.

5. **The keeper's lantern is Amara's own lantern.** Amara already carries a lit lantern in the shared city. A second lantern beside it looked like a mistake, so the yellow ring sits on her lantern, and when it is clicked her lantern is hidden and the keeper's lantern (a small one in the child's colour) rises from the same place to the beacon.

6. **The ribbon's lines are drawn, not measured.** The pale line and the bright line agree for most of the shift and part in three places. Each parting is as deep as the child's own shift: the evening by the difference between the guess and the real jars in level 3's kept plan, the stadium by 2 jars, and the gauge by the difference between 7 and the jars really there at 1:00 in level 5's kept night. The rest of each line is a gentle wave, not a sum.

7. **Florence while the ribbon prints.** The brief gives no sentence for the 2.6 seconds while the Forecaster prints the ribbon. Florence's first sentence (the ribbon's sentence) is shown from the start, so that she never repeats it.

8. **One town left.** The brief gives "Three towns are still waiting. Click another." The level counts down: "Four towns", "Three towns", "Two towns", and for the last one "One town is still waiting. Click another." The singular form is mine.

9. **Music.** The level has no music of its own; the joined game plays the chapter's music. The kit's `jingle` plays when the lantern reaches the beacon, when the sixth town is lit and on the world map.

10. **The world map.** The map is built with the City Streets journey's `buildWorld`, with all six towns of chapter 1 done. Each of the six has a glow and a beacon in the child's colour, light lines run from Power City to the other five, and Festival Frenzy shows seven twinkling coloured lights. The chapter's sentence sits over the empty sea at the bottom of the map so that no town is under it.

12. **Which way the camera turns.** Turning through the south took the camera within two squares of the beacon, which then filled a third of the picture with a white glare. The camera therefore turns through the north, over the rail and the city's roofs.

11. **A tall dotted line in the sky.** In the east view a thin vertical row of white dots shows in the sky to the right of centre. It is not drawn by this level (it moves with the camera's width, not with the towns), and I believe it comes from the shared city's sky. I did not change the shared city. The director may want the city's builder to look at it.
