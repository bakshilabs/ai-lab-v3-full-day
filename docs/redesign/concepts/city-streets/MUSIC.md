# Background music in City Streets (7 December 2026)

This section is written so that it can be copied into `docs/RELEASES.md`.

## Background music in City Streets (7 December 2026)

The owner asked for music in City Streets ("send an opus agent to add music to game 2, city streets"). The owner has not chosen pieces for City Streets, so it uses only the four pieces the owner chose for Eco Town: Flowerbed Fields, Summer Park, Summer Sunday and moodmode's "8 bit music on medium". No new music was added from anywhere.

City Streets uses the same music player as Eco Town, `docs/redesign/concepts/game/music.js`, and the same music files in `docs/redesign/concepts/game/music/`. The player gained two small additions that only City Streets uses: one call that plays a piece by its name at a chosen volume, and one call that pauses the music while the page is hidden. Eco Town's own calls behave exactly as before; this was checked in the browser, level by level. The choice of pieces is one list near the top of `docs/redesign/concepts/city-streets/game/game.js`, called `MUSIC`, so the owner can change a piece by changing one name there.

The music plays in the page that holds the whole game, not inside the parts, so it carries on without a break while one part's frame is replaced by the next. Only one piece plays at a time. When the part changes, the old piece fades out while the new one fades in over about one second. It begins with the child's first press (a browser allows no sound before one), loops, stops on the start screen as Eco Town's music stops in its town, and pauses while the page is hidden, carrying on from the same place when the page is shown again. A "Music on / Music off" button, with the same words as Eco Town's, sits in the bar above every part. The choice is remembered on the device and is shared with Eco Town and the AI Lab start page.

The music is quieter than in Eco Town (a volume of 0.16 against Eco Town's 0.22), so that it sits under the game's own sounds. It is quieter still in the Shuttle Test (0.12), because the shuttle's motor, brakes and rain are soft sounds that the music must not cover.

The pieces were chosen by mood. The district starts as grey car town and becomes brighter and greener, so the busy 8-bit piece goes with car town and the machine, and the warmer pieces come in as the streets turn green. Neighbouring parts never play the same piece.

- The journey from Eco Town plays Flowerbed Fields, the tune of the AI Lab start page and of Eco Town's Land level, so the bus leaves Eco Town with a tune the child already knows.
- Part 1, The town opens, plays the 8-bit piece, for car town stuck in traffic at eight in the morning.
- Part 2, Traffic Detective, plays Summer Park, a steadier piece for looking carefully at the traffic.
- Part 3, Plan the Bus Route, plays the 8-bit piece, for a puzzle of stops and routes.
- Part 4, Redesign the Street, plays Summer Sunday, the warm, calm piece, as the street first turns green.
- Part 5, the Shuttle Test, plays the 8-bit piece, for the machine in the test hall, at the lower volume.
- Part 6, Morning Rush, plays Summer Park, for the busy Monday and the concert in the park.
- Part 7, the closing, plays Flowerbed Fields, so the game ends on Eco Town's tune in the brighter, greener town.

The 8-bit piece is used three times and Flowerbed Fields and Summer Park twice each. If the owner prefers fewer repeats or a different mood for a part, only the names in `MUSIC` need to change.

`games/ecotown/build.mjs` already copied `music.js` and the four music files to `eco-town/concepts/game/` for Eco Town, and City Streets reaches them there, so the build script did not need to change. On the live site the music files are served from KV with a join code, exactly as for Eco Town (`worker/deploy.mjs` and `worker/router.js` already cover that folder).

### How it was checked

Nobody in the session can hear sound, so the music was checked in the pre-installed Chromium, with the browser's rule that sound needs a press switched on. Both the source folder and the built folder were checked, each served from a local web server. Before any press nothing played. After "Start" the journey played Flowerbed Fields. Each of the seven parts was then opened in turn, and in each one the page reported the expected piece, the expected volume, a running sound system and a playing position that moved forward. A counter on every long sound showed that two pieces overlapped only during the one-second fade and that a single piece was left playing afterwards. "Music off" silenced it, changed the button's words and remembered the choice, and "Music on" brought it back. Hiding the page paused the music and showing it again let it go on. Going back to the start screen stopped it. A part opened directly with `?step=5`, which is for checking only, stayed silent until the first press inside the part and then played the Shuttle Test's piece at its lower volume. No page errors appeared and no file was missing; the only failed request was a file whose loading was cut short on purpose, when the check replaced a part before it had finished loading. Eco Town's six levels were checked through the same player and still play their own pieces at their own volume. The game's own play-through script (`game/play.mjs`) and the unit tests were also run.

### What was not checked

Nobody has heard the music. Whether the pieces suit each part, and whether the volume sits well under the parts' own sounds on a classroom computer's speakers, can only be judged by the owner listening. The music was not tried on the live site behind a join code, on a phone or tablet, or in Safari.
