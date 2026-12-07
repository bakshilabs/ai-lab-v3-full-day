# Sound and music in Sky Routes (7 December 2026)

The owner asked for sounds and music in Sky Routes ("Let reruns finish. And add sounds and music."). The owner has not chosen music for Sky Routes, so the game uses only the four pieces the owner chose for Eco Town, and no new recording was added from anywhere. Every sound added for this work is made in the browser, in the style of `district/sky-sound.js`, or is one of the three Kenney recordings the level kit already plays. No word, picture, timing or play of any level was changed, and the four counts of every level stay as they were (see "How it was checked").

## What the game sounded like before this work

This list was made in two ways. Every call to a sound in every level and in the joined game was read in the code, and every level's own play script was run in the browser with a recorder that noted each press and each sound that started, so that a press with no sound within 0.4 seconds shows up as silent.

### The town map (the joined game, `game/`)

- A click on an open sign played a soft note, and a click on a locked sign played a low note. The arrival of what a level added played the kit's ding.
- The "Town map" button in the bar above a level, the buttons of the question at the start of a game, and the "Start a new game" button in the corner made no sound.
- There was no open air under the map at all: the town was silent apart from the music.
- Music already played, through Eco Town's player: Flowerbed Fields on the map and in levels 0 to 3 and 6, and Summer Sunday in levels 4 and 5, all at Eco Town's volume of 0.22. It did not pause while the page was hidden, there was no way to turn it off, the night was as loud as the day, and Florence's warnings did not lower it.

### The opening (level 0)

- Already sounding: the bus ride's own sounds; the open air of the morning; a note for each colour tried and for "This is our colour"; the drone's hum on the Depot roof; the race drone's hum, louder as it comes closer; a soft bump and a flutter when it lands; the ding when it arrives; the jingle at the end.
- Silent: none of the presses in the play script was silent. The hums kept one pitch whatever the drone was doing.

### Pilot Licence (level 1)

- Already sounding: the morning air; take-off; a hum close to the camera; wind; a whoosh at every close call; the urgent two notes when the drone flies too low; a flutter; Florence's alert; a bump when the drone touches something; the ding on landing; a note for each line of the report; the jingle at the end.
- Silent: the "Come down" button, which the child holds down rather than clicks, made no sound of its own when pressed. The hum kept one pitch whether the drone was climbing at full speed or settling onto the pad.

### Landing Pads (level 2)

- Already sounding: the morning air from the first press; a note when a pad is picked up, when it is dropped and when it springs back; a whoosh while it is dragged; a bump when it is set down; a hum for each delivery; a bell, a whoosh or a flutter at a place a drone disturbs; the ding and one note for each line when the result arrives; the jingle when the pads are built.
- Silent: none of the presses in the play script was silent. "Keep these pads" makes no sound of its own, but the jingle of the built pads follows it.

### Sky Rules (level 3)

- Already sounding: a note for each button, a rising or falling note for each square painted or cleared, a hum for every flight (louder as it comes closer), the result notes and the jingle.
- Silent: there was no open air at all, so between flights the level was silent. Taking hold of the knob of the gap's slider makes no sound; it sounds a note only when the knob reaches a new stop.

### Make Way! (level 4)

- Already sounding: a note for each button and each craft clicked; the urgent two notes; the ding; the result notes; the jingle; a bump and a whoosh; one hum for the emergency drone.
- Silent: there was no open air at all. The emergency drone's hum stayed at one pitch and one loudness from take-off to landing.

### Thirty in the Sky (level 5)

- Already sounding: the open air for each time of day (morning, afternoon and the evening at seven); one hum for the fleet, louder as it comes closer; the flutter, the whoosh and the urgent notes during each run; the ding and the result notes.
- Silent: almost every button. In the play script 21 of 23 presses made no sound: "Start the morning", "Start the afternoon", "Start the evening", every "Run ... again", "My rules", every rule the child picks, "Back to the sky" and "See the whole day". Only a press on a drone of the fleet sounded a note.

### Your Rule Book (level 6)

- Already sounding: the night air (crickets) and the fleet's hum from the first press; a bump when a card is dropped; a note for each button and ring; the drone's hum at the end; the jingle.
- Silent: taking hold of a word card to drag it makes no sound; the card sounds only when it is dropped in a box.

## What was added

All the shared additions are in `district/sky-sound.js`, which every level and the joined game already import, so that they reach every level without repeating code in seven places. The level kit was not changed.

- **Every press answers.** A click on any button of a page whose own work starts no sound plays the kit's soft note at once. A button that already makes a sound plays only its own sound, and a button that is held down (the hold buttons of Make Way!) is left alone. This covers every button of Thirty in the Sky, the "Back to the town map" buttons, and the map's "Town map", "Start a new game" and question buttons.
- **The rotor hum rises and falls.** A hum's pitch now follows its craft. In Pilot Licence it rises with the drone's speed and with the climb, and sinks as the drone comes down to the pad, so holding "Come down" is now heard as the rotor slowing. In Make Way! it follows how fast the emergency drone is going. In every level a hum also rises a little as its craft comes nearer and falls as it goes away, so a passing drone sounds like it is passing. The pitch glides, so it never jumps.
- **Hums cannot pile up.** However many hums are live (Sky Rules and Thirty in the Sky have many), together they are never louder than about three.
- **Loud sounds cannot pile up.** The whoosh, the alert, the urgent notes, the bump, the flutter and the bell never start at the same instant: a second one waits a tenth of a second. The same sound is not started again within a quarter of a second, and a sound that would have to wait longer than 0.4 seconds is left out.
- **Open air everywhere.** Sky Rules now has the air of three in the afternoon and Make Way! the air of half past five, each from the first press, as the other levels already had. The town map has the open air of the map's own time of day (birds by day, a low hum at dusk, crickets after Thirty in the Sky), which fades out while a level is open, because each level has its own.
- **The music dips when Florence warns.** When a level sounds Florence's alert inside the joined game, the music drops to six tenths of its volume and comes back after 2 seconds (LOOK-AND-FEEL-UPGRADE.md B5).
- **Hidden page.** While the page is hidden (another tab, a minimised window), the music and the sounds of the sky pause, and they go on from the same place when the page shows again. Nothing queues up while it is hidden.
- **Nothing before the first press.** As before, no sound and no music plays before the child's first press. The first press, on the map or anywhere inside a level, starts the music at once; a browser allows nothing earlier.

Two small moments were left as they are, because they are drags rather than presses and their sound comes as soon as something changes: taking hold of the knob of the gap's slider in Sky Rules (it sounds at each new stop) and taking hold of a word card in Your Rule Book (it sounds when it is dropped). A button that sounds a little later of its own accord (for example a ding a third of a second after the press) also gets the soft note at the press, so it answers twice, softly.

## Which piece plays where

The music plays in the page that holds the whole game (`game/index.html`), not inside the levels, so it carries on without a break between the map and a level. It uses the same player as Eco Town and City Streets (`../game/music.js`), and the choice of pieces is one list near the end of `game/game.js` called `MUSIC`, so the owner can change a piece by changing one name there. Only one piece plays at a time; when the piece changes, the old one fades out while the new one fades in over about one second. The volumes are those of City Streets: quieter than Eco Town's 0.22, so the music sits under the game's own sounds.

| Where | Piece | Volume |
| --- | --- | --- |
| The town map by day (before Thirty in the Sky is played) | Flowerbed Fields | 0.16 |
| The town map at night (after Thirty in the Sky) | Flowerbed Fields | 0.12 |
| The opening (level 0) | Flowerbed Fields | 0.16 |
| Pilot Licence (level 1) | Flowerbed Fields | 0.16 |
| Landing Pads (level 2) | Flowerbed Fields | 0.16 |
| Sky Rules (level 3) | Flowerbed Fields | 0.16 |
| Make Way! (level 4) | Summer Sunday | 0.12 |
| Thirty in the Sky (level 5) | Summer Sunday | 0.12 |
| Your Rule Book (level 6, at night) | Flowerbed Fields | 0.12 |

The pieces follow the director's choice in `DIRECTION.md` section 9: the lighter piece for the map and levels 0 to 3 and 6, and the calmest piece, quieter, for the two busy levels with an emergency and a fleet of thirty, where the music must not cover the warnings. Flowerbed Fields is also the tune of the AI Lab start page, of Eco Town's Land level and of the City Streets journey, so the child arrives in Sky Routes with a tune they know. The night (the map after Thirty in the Sky, and Your Rule Book) is quieter, so the evening feels calm. The other two pieces (Summer Park and the 8-bit piece) are not used, so that Sky Routes does not sound like City Streets, which uses them for its busy car town.

A "Music on / Music off" button, with the same words as Eco Town's and City Streets', sits in the bar above every level. The choice is remembered on the device and is shared with Eco Town, City Streets and the AI Lab start page. The map has no button of its own, because the map's corner and signs are laid out so that nothing covers them; a teacher can turn the music off in any level and it stays off on the map.

A level opened on its own (its own `index.html`, which is how its builder checks it) plays no music, because the music belongs to the joined game. It still has all its own sounds and its open air from the first press.

## The files Sky Routes needs, for a future build of the site

`games/ecotown/build.mjs` was not changed and nothing was deployed; Sky Routes is not live. When it goes live, the build must copy these files, all under `docs/redesign/`:

- `concepts/sky-routes/`, the whole folder except the `pictures` folders and the review folders. The sounds of the sky are in `concepts/sky-routes/district/sky-sound.js`; they are made in the browser and need no files.
- `concepts/level-kit/`, including `concepts/level-kit/sounds/note.mp3`, `ding.mp3` and `jingle.mp3` and their licence `LICENSE-kenney.txt` (Kenney, CC0).
- `concepts/game/music.js` and the two pieces Sky Routes plays, `concepts/game/music/flowerbed-fields.mp3` and `concepts/game/music/summer-sunday.mp3`. If the owner changes a piece in `MUSIC`, the other two files in that folder are needed as well. The build already copies `music.js` and all four pieces for Eco Town, to `eco-town/concepts/game/`, so the same paths will work if Sky Routes is copied to `eco-town/concepts/sky-routes/`, as City Streets is.
- `ui/tokens.css`.
- For the bus ride of the opening: `concepts/city-streets/journey/`, `concepts/city-streets/district/`, `concepts/city-streets/opening-and-recap/common.js`, `concepts/city-streets/alive/`, `concepts/kit-v2.js` and `animation/vox.js`, which those files import in turn. City Streets' build already copies these.

The licences of the music are unchanged: Flowerbed Fields (Zane Little Music) and Summer Sunday (celestialghost8) are public domain (CC0, OpenGameArt), as written at the top of `concepts/game/music.js`.

## How it was checked

Nobody in the session can hear sound, so everything was checked in the pre-installed Chromium, with the browser's rule that sound needs a press switched on, in a copy of `docs/redesign` served by a local web server.

A check written for this work played the joined game with the mouse and passed all 38 of its tests. Before any press, the map played nothing and fetched no music. After the first press on the map by day, Flowerbed Fields played at 0.16, the sound system was running and the playing position moved forward, and the open air of the town played. A click on the Make Way! sign made a sound, and inside the level Summer Sunday played at 0.12. Clicking the emergency drone made a sound. Florence's alert lowered the music to 0.072 and it was back at 0.12 two seconds later. "Music off" faded the piece out, changed the button's words and remembered the choice, and "Music on" brought it back. With the page hidden, the music stopped moving and no new sound started in the level; shown again, it went on. Back on the map, Flowerbed Fields played at 0.16 again. On the night map (after Thirty in the Sky) and in Your Rule Book, Flowerbed Fields played at 0.12. In a new game, the opening stayed silent until the first press inside it, which started Flowerbed Fields at 0.16. Sky Rules and Make Way! opened on their own stayed silent until a press, then played their sounds and open air, and fetched no music. A counter on every long sound showed exactly one piece playing after each fade. There were no page errors, no failed requests and no console errors.

Each level's own play script was run one after another before the change, and each level's play script and the joined game's play script were run one after another after it, all with the same recorder and with no page errors. After the change, every button press in the seven levels and on the map made a sound, except "Come down" (a held button, heard through the hum) and the two drags described above; in the whole game 121 of 127 presses sounded within 0.4 seconds, and the other six were those drags. Thirty in the Sky went from 21 silent presses to none. In the whole game only one music piece was ever started at a time in the game's page, and no level started music of its own. The moves-on and decisions counts of every level are the same before and after (for example 2 and 12 in Pilot Licence, 1 and 16 in Sky Rules), and the whole game still adds up to 11 moves on and 58 decisions, as in `game/NOTES.md`. The longest wait and the first action are measured with the clock on this slow machine and wander by a few tenths of a second from run to run, before the change as much as after it (Make Way!'s longest wait was 3.6 and 3.8 seconds in two runs of the old code and 2.7 seconds after); nothing in this work touches the code that sets them.

## What was not checked

Nobody has heard any of it. Whether the pieces suit each place, whether the hums, the open air and the music sit well together, and whether the volumes are right on a classroom computer's speakers can only be judged by the owner listening. The smoothness of the hum's rise and fall could only be checked as numbers, not by ear. Nothing was tried on a phone or tablet, in Safari, or on the live site behind a join code, because Sky Routes is not live.
