# The engagement round of Power City

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.6 and 2.19, on 31 December 2026 and 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence that a child reads or hears was written or changed, and no item needed a new one.

The proof is `engage.mjs` in this folder, with its helper `engage-kit.mjs`. It holds the page's clock and moves it on by hand, so that three pictures can be exactly 0.15 seconds apart, and it plays with a real mouse at 1280 by 720. Run it with `--old <folder>` to serve an unchanged copy of the game, with `--calm` to ask for less movement, with `--only` and the names of the parts, and with `--sheet` to make the contact sheet. The pictures are in `pictures/engage/`.

## PC-1. The lights go out as a wave

- This is in the night of the Blackout Challenge. A place that is newly asked to wait dims first. After "Let the night go on" the dimmed places go dark one after another from the harbour to the hills, half a second apart, each with a low thud, and then only the rain is heard for one second.
- The plan did not fit the code in one point. The places went dark when the child pressed them, before the night went on, so there was no moment for a wave. That is why they dim first.
- The practice part is unchanged, and so is the moment when the homes go dark because the jars ran out.
- No music plays in the storm, so the dip in the music cannot be heard there.

## PC-2. Dawn is conducted by the child

- Each place the child brings back plays the next note of one scale and throws a small burst of sparks at its roof. After the last place comes a large chord and a wave of light through every place of the city, and then the first tram goes.
- The music grows with each place. It begins low, and gains the pulse, the shaker, and two brighter moods. The plan's bells and drone are not used, because the shared rule keeps them for another piece of music.
- `game.js` keeps the music playing between the last place and the result. It stopped there before.

## PC-3. The tap becomes a wheel

- In Grid Balancer the handle has a round yellow end that is dragged round the hub. It settles on the nearest of its three places and then does the same as a click on that plate. The plates work as before.
- The gauge of the jars stands 14 pixels higher and the line about the balance 30 pixels lower than before, because the round end would have covered them.

## PC-4. The child carries the lantern up

- In the closing, a press and a move picks the lantern up and carries it. Let go near the way to the beacon, it flies on from there. Let go anywhere else, it glides home. A plain click works as before.
- The plan did not fit the code in one point. The beacon is behind the camera in this view, so the child cannot carry the lantern to it. The place to let go is where the lantern's own flight leaves the top of the picture.
- The lantern's light was a plain square, which could be seen once the lantern was held still. It is now a round glow.

## PC-5. The cloud is a real cloud

- In Weather Watch the cloud follows the hand a little behind it, stretches by up to 15 per cent along its way, and goes on to the place the hand gave it. The shadow and the sums use the cloud as it is seen. The moment the day begins, the cloud is put at its place at once.
- A click for the ring and a click for the sky still put the cloud there at once.
- One older fault was repaired. When such a click was the child's very first change of the sky, the band grew and the cloud could go back to where it had been.

## PC-6. Light runs from the hill to the jars

- While power is being made, one pulse runs down a cable every 1.5 seconds and ends at the last filled jar with a small sound. It takes turns between the turbines and the solar roofs when both are giving. No pulse runs at night. The dots stay. It is built in the level, so `city/city.js` is unchanged.

## PC-7. The guess stands in the street

- During the test the pale lanterns stand in the street without an edge, and after the review only the ones that did not match get a dashed edge. Where the guess was close, a clink sounds and the pale copy goes. Where it was not, the copy stays and swings by 6 degrees beside its bracket. The level's own measure of "close" is used, which is a difference of less than 2. The result is unchanged.

## PC-8. Six towns together

- Florence's band is emptied and there is a breath of 0.8 seconds. Then a pulse runs along all five lines at once, a wash of light crosses the land, sparks rise over each town in the child's colour, and the large chord sounds before the tune. Florence speaks after that.

## The music rules

- The music follows the progress of the game in `game.js` (MU-a), and it dips for half a second before the reward and plays at its fullest in the closing (MU-d).
- The music holds its breath at the start of each test in levels 1 to 5 (MU-b), and turns bright for six seconds after the best result only (MU-c). The small calls for this are in `city/tune.js`.

## Less movement

- When the device asks for less movement, the pulses, waves and sparks are still or absent as the shared pieces decide, the cloud does not stretch or lean, and the pale lanterns do not swing. Everything the child can do gives the same result.

## An older fault that was repaired on the way

- In Blackout Challenge, on a second try of the night, the strip of the earlier night covered the button "None are glowing", and that button is the right answer when the jars are empty. The child could not go on. The fault was there before this round. The button now stands to the right of the strip (`level.js`, where `NONE` is placed).

## What a person must still judge

- No picture shows sound, music, glow or smooth movement. A person must judge the thuds and the second of rain, the scale at dawn, the clinks and the small sounds of the jars over a few minutes, and how the heavy cloud, the lantern and the handle feel in the hand.
- The play scripts of levels 1 to 6 now take their port from `PORT`, wait longer, and take `GAP` and `PLAIN` for a machine without a graphics card (`game/easier.mjs`). Where a short moment (the two-second cut in Blackout Challenge, the result step before the buttons) passes before a slow machine can look, the script says so or goes on instead of failing.
- The sparks of PC-2 were too small to see at first and then too large at the Big Wheel. After the review each one is between 11 and 14 pixels at every place.

## Review repairs

These repairs answer `docs/redesign/engagement/review/REVIEW-B.md`, section 3. No sentence was changed.

- The opening of the night (PC-1) stays at 23:00, so the clock only goes forward.
- The knob of the tap (PC-3) is 48 pixels wide and has a two-way arrow, a dark edge and a lower shadow. It is clear of the gauge and of the sentence.
- The sparks of PC-2 are between 11 and 14 pixels at every place, and they start beside the bow. They are made in the level, because the shared burst sizes its blocks by distance.
- The light that runs along the line (PC-6) is a bead that keeps 16 pixels.
- Only the pale lanterns that did not match have a dashed edge (PC-7).
- Letting the lantern go anywhere in the upper half of the picture counts (PC-4).
- Left as they are, because the review gives no exact change: the last wave through the windows, the wave of dark that shows mainly in the glasshouses, the sparks over Sky Routes in PC-8, and the result card over Amara.
