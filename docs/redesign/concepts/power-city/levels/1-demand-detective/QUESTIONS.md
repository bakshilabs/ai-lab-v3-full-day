# Demand Detective: questions for the director

These are the small choices I had to make while building, where the brief or the direction did not settle them. Each one is built as described, so that the level plays, and each one can be changed without touching anything else.

## The picture

1. **Where the lanterns hang.** The brief asks for the lanterns to hang above the roofs against the sky, for people on the far pavement to be at least 100 pixels tall, and for Amara to be at least 200 pixels tall, all from the settled Lantern Street camera. From that camera the picture shows only about ten and a half units of the fronts of the buildings, so all three cannot be true at once. I kept the settled camera and hung the string of 24 lanterns in a fixed band near the top of the picture (from about 84 to 186 pixels down at 1280 by 720), in front of the near street lamps so that nothing hides them. The lanterns therefore hang over the top floor of the buildings, not against the sky.
2. **Amara's size.** Amara stands where the city puts her, and is about 150 pixels tall and whole, not 200. Making her 200 pixels tall would mean moving the camera or bringing her forward so far that she covers the school.
3. **The lanterns always line up with the hour rail.** The level keeps the same width of street in view at every window size, so that each lantern stands exactly over its hour on the rail. On a narrow window the picture shows a little more height instead.
4. **The shared city's own string of lights.** Lantern Street in the city has its own string of green lights along the top, which stays lit at every hour. It sits close to the level's lanterns and in the child's colour, so it competes with them a little. I hid only the two lantern strings the city lets a level hide (`lanternSouth` and `lanternQuarter`). Should the city let this one be hidden too?
5. **The evening is very bright.** From about 18:00 the city's own look for the hour adds a strong golden glow, which washes out the evening street and makes the lanterns harder to compare. I did not change the city. Is that the look you want for the evening, or should the city's evening be calmer here?
6. **The school bell.** The city's school bell sits above the top of this picture, so the bell is heard at 15:00 but not seen.
7. **The street clock showed 23:60.** At the very end of the day the city's clock rounds the minutes up to 60. The level now never gives the city an hour later than 23:59, which hides it, but the rounding is in the city's code.

## The words (all are placeholders)

8. **New sentences I had to add**, because the brief did not give them: the four lines Florence says when a place is clicked at the wrong time (for example "The school is still closed at 7:00. Its windows are dark. Try another place."), the line for a low lantern ("That lantern hangs lower than its neighbours. Look for the highest ones."), the line when the tray is clicked with no card chosen ("Click a card first, and then the tray."), the line when a card is dropped away from the tray, the 15:00 line for Sunday in the result, the tag "The Forecaster's tray", and the heading "Days you tried before".
9. **The marks in the result.** A tick means close, a dash means too low, and a cross means far too high. The parade evening is the only cross. Is a dash right for "too low", or should both be crosses?
10. **The shares at each place** (how much of the power the homes, the school, the tram stop and the bakery use at each busy time) and the numbers for Monday, Sunday and the parade night are my own, made to fit the shape the brief gives for a school day. They should be checked.

## The interface

11. **Lantern rings are 46 pixels, not 56.** The 24 lanterns are about 51 pixels apart at 1280 wide, so a 56 pixel ring would overlap its neighbours.
12. **The earlier tries are shown at the top left of the picture**, not at the edge of the band, because the band is full of the four day cards at that moment.
13. **No music plays in the level.** The background music belongs to the joined game; the level plays only its sounds.
14. **"Back to the city map" reloads the page** when the level is played by itself, because there is no map around it. Inside the joined game it sends the message `{ powerCity: 'next' }` as the other levels do.
15. **The tray sits beside Amara, not on the Forecaster.** On the Forecaster it hid the machine the child is teaching, so it now hangs just to the right of Amara with its name above it.
16. **The first tram comes at 7:00**, not 6:00, so that the street is open at the start of the day and the tram takes the people who have queued since 6:30.
17. **The guess lanterns are a slate-blue ghost**, not white, because white guess lanterns could not be seen against the cream walls in daylight.
