# Step 1: Demand Detective

Read `DIRECTION.md` and `BUILDER-RULES.md` first. Build in this folder. Your port is 8862. You make no design decisions. Every sentence in quotation marks is a placeholder, to be used exactly as written.

## The goal

The child finds the pattern in how the city uses power through a day, by dragging the hour and seeing yesterday happen again on one street. The child then chooses which past days the Forecaster learns from, and sees that a guess is only as good as the days it was made from.

It takes about 7 minutes. It reads `colour` (if missing, use `mint`) and writes `demand`.

## The place and the camera

The place is Lantern Street, seen like a page of a picture book. The camera stands on the south pavement, 3 units up, and looks straight north at the fronts of three buildings, which fill the picture from edge to edge (eye at about x −21, y 3, z 31, looking at x −21, y 5, z 15, field of view 45). The houses on the south side of the street, which would stand in front of the camera, are left out of this level. The camera never moves.

From left to right the fronts are: the school with its bell and its gate; the tall apartment house, four floors, with twelve windows and four balconies; and the bakery, with Jonas's oven window at street level and two floors of homes above. The tram stop, with its shelter and a digital clock, stands on the street in front of the apartment house, and the tram line runs across the whole picture. One light line with beads runs along the roofs.

Amara and the Forecaster's cart stand on the near pavement at the left edge, with Amara about 220 pixels tall. They cover none of the fronts' windows.

**The string of lanterns.** Twenty-four paper lanterns hang in one row across the street, level with the roofs, one for each hour from 0 to 23, left to right. A small sign under every third lantern gives the hour in figures ("0:00", "3:00" and so on). At the start all 24 hang low and unlit.

**The hour handle.** A rail runs along the bottom edge of the picture, above the band, with a yellow bead on it that carries a small sun or moon. Dragging the bead sets the hour, from 0:00 at the left to 23:59 at the right. The tram stop's clock and a large digital clock in the band show the hour. The bead can also be moved by clicking anywhere on the rail.

## Yesterday on the street

As the hour changes, the whole picture changes with it, smoothly, in both directions: the colour of the sky and the light, the shadows, and what everyone is doing. Yesterday was a Thursday and a school day.

- 0:00 to 4:59: deep blue night, two street lamps, one window lit, a cat on a wall.
- 5:00: Jonas's oven window glows and he carries a tray; it is the first light of the day.
- 6:00 to 8:59: pink dawn; windows come on floor by floor, kettles steam on balconies, people queue at the tram stop, and two full trams pass at 7:00 and 8:00. Children arrive at the school gate from 8:00 and the school's lights come on.
- 9:00 to 14:59: clear morning and midday with a low warm sun; the homes are mostly dark and empty, the school is lit and busy, the bakery has a queue at 12:00, a tram passes each hour.
- 15:00 to 17:59: the school bell rings at 15:00, children pour out, the trams are full again, and home windows come on as people return.
- 18:00 to 20:59: dusk to dark; every home window is lit, cooking steam rises, televisions flicker blue in some windows, the street lamps come on.
- 21:00 to 23:59: windows go dark one by one.

The use of power in each hour, on a scale of 0 to 10, is: 2, 2, 2, 2, 2, 3, 5, 8, 8, 5, 4, 4, 5, 4, 4, 7, 8, 7, 9, 10, 9, 7, 4, 3 for the hours 0 to 23. The beads on the roof line are as many as the number, and the hum of the street is as loud.

When the bead first passes through an hour, that hour's lantern lights in the child's colour and rises to a height that matches its number, and `note` plays at a pitch that matches. When all 24 have been lit, the shape of the whole day hangs across the street.

## Step by step

1. **Drag the day.** Florence says: "This is Lantern Street. Yesterday is saved in these lanterns. Drag the yellow bead along the rail to move through the day. A lantern rises higher when the street uses more power." A small counter in the band says "Lanterns lit: 0 of 24". It is not yellow. The child drags, forwards and backwards as they like. After 10 lanterns Florence says: "Look at what the people are doing when the lanterns are high."
2. **Three busy times.** When all 24 are lit, Florence says: "That is the shape of a school day. Three times of day are busier than the rest. Click a lantern at each busy time to pin a flag on it." Every lantern gets a thin yellow ring. A click on a lantern at 7:00 or 8:00, at 15:00, 16:00 or 17:00, or at 18:00, 19:00 or 20:00 pins a flag in the child's colour there, and the bead jumps to that hour so that the street shows it. A click on any other lantern makes it swing, and Florence says: "That lantern hangs lower than its neighbours. Look for the highest ones." A second flag in the same busy time moves the first one. The counter says "Flags: 1 of 3".
3. **Who is using the power?** After each flag the street stands at that hour, and four places get yellow rings: the school, the homes, the tram stop and the bakery. Florence says: "It is 7:00. Which place is using the most power now? Click it." Each place, when clicked, shows a small lantern of its own beside it at the height of its share, so the child can compare by looking and by clicking more than one. The largest share is the homes and the trams at 7:00 or 8:00 (either is accepted), the trams and the school at 15:00 to 17:00 (either), and the homes at 18:00 to 20:00. When the child clicks a largest one, Florence names what the picture shows, for example: "Yes. At 7:00 people are getting up. Kettles and showers are on, and the trams are full." When the child clicks another, Florence says what the picture shows there, for example: "The school is still closed at 7:00. Its windows are dark. Try another place." There are three flags and so three of these.
4. **Days for the Forecaster.** Amara wheels the Forecaster a step forward and its eye lights. Four day cards stand in the band, each with a small picture of that day's string of lanterns and its name: "Monday, a school day", "Thursday, a school day", "Sunday", and "Saturday, the night of the Lantern Parade". Sunday's shape has no high lanterns at 7:00 or 15:00, a rise at 10:00 and a high evening. The parade's shape is low all day and very high from 19:00 to 22:00. Florence says: "Tomorrow is Friday, a school day. The Forecaster guesses tomorrow from days it has already seen. Give it two days to learn from. Drag two cards onto its tray, or click a card and then the tray." The tray is a yellow plate on the Forecaster's front with two places.
5. **The guess.** When two cards are on the tray, the Forecaster ticks and prints, and a second string of 24 pale paper lanterns rises across the street, one pale lantern just behind each real one. Each pale lantern's height is the average of the two cards for that hour. Florence says: "This pale string is the Forecaster's guess for a Friday." One yellow button appears: "Test the guess on a real Friday".
6. **The test.** Florence says: "Last Friday was kept secret from the Forecaster. Here is what really happened on it." Over 8 seconds the street runs through last Friday at speed, and a bright lantern rises for each hour beside its pale one. Last Friday's numbers are yesterday's, with 7 at 15:00 and 9 at 20:00. Where a pale lantern is 2 or more away from the bright one, a thin bracket joins the two and shows the gap.
7. **The result.** The two strings hang side by side, and the evidence is the picture. Then one sentence appears for each busy time, with a tick, a dash or a cross beside it. With two school days, all three fit: "The guess was close at 7:00." "The guess was close at 15:00." "The guess was close in the evening." With one school day and Sunday: "The guess was too low at 7:00, because Sunday has no school and people get up later." and the same for 15:00. With the parade: "The guess was far too high in the evening, because the parade happens only once a year." Florence adds: "The Forecaster did not make a mistake in its sums. It can only learn from the days it is given."
8. **Keep or change.** Two yellow buttons: "Try other days" and "Keep these days". "Try other days" empties the tray, keeps a small picture of the earlier pair of strings at the edge of the band with its two day names, and returns to step 4; the test then plays at double speed. "Keep these days" plays `jingle`. Florence says, when the guess fitted: "The Forecaster is ready for tomorrow. It knows the shape of a school day." and when it did not: "You have kept these days. The Forecaster's guess for tomorrow will be loose. You can come back and change them." Then a yellow button: "Back to the city map".

## What each choice changes

The flags stay on the string and are shown on the map. The two days decide the pale string, the three result sentences, and `fit`. In levels 3 and 5 the Forecaster's "could be" bands are drawn half as wide again when `fit` is `loose`. On the map, Lantern Street carries the child's bright string with its flags and the pale string of the kept days.

## What is recorded

`demand`: `flags` (three hours), `days` (two names), `fit` (`close` when both are school days, otherwise `loose`), and `tries` (every pair tested, in order). `done` gains 1.

## Sounds

The street's hum, as loud as the hour's number; a tram bell and roll when a tram passes; the school bell at 15:00; a rising or falling `note` as each lantern lights; the Forecaster's ticking and printing; `ding` when the result sentences arrive; `jingle` on keeping. Summer Sunday plays quietly.

## Aliveness

Every window, person, tram, lantern, the cat, the school bell, the bakery's tray and the Forecaster answer the pointer as `DIRECTION.md` section 10 says. A lantern that is not yet a target swings and gives a paper rustle.

## The four counts expected

Presses that only move the story on: 2 ("Test the guess on a real Friday" and "Back to the city map"). Real decisions: at least 9 (three flags, three places, two cards, and keep or change). Longest wait: 8 seconds, in the test. First action: within 10 seconds, by dragging the bead.

## The three things most likely to go wrong

1. Dragging the hour is jerky, because the whole street is rebuilt at each step. Everything must be set from the hour as a smooth function, with nothing created or destroyed while the bead moves, and the builder must prove it by dragging with a real mouse from end to end and back.
2. The lanterns, the hour signs, the flags and the brackets crowd each other or cover the top windows. The string must hang above the roofs against the sky, and no sign may sit on a lantern.
3. The three fronts are too small for the people to be seen. A person on the far pavement must be at least 100 pixels tall and Amara at least 200.
