# Music that listens (E7): notes

Built on 31 December 2026 from `docs/redesign/engagement/BUILD-PLAN.md`, sections E7 and 2.19. **How any of it sounds has not been judged. Nobody can hear in the cloud machine.**

## The files

- `../game/music.js` has the new functions `dip`, `rise`, `mood`, `layer`, `stage` and `state`, and a listener for the event `engage:music`. The functions that were there keep their names and their behaviour.
- `pieces.js` holds the measured tempo and key of each piece. It is written by `measure-pieces.mjs`.
- `music-check.mjs` drives the new functions in a real browser and prints the values. It takes about two and a half minutes. `--quick` leaves out the wait for the loop.
- `music-same.mjs <older music.js>` compares every call the older file and the new file make to the browser's sound for the same story.

## How a level or a game uses it

A level sends `music({ ... })` from `breath.js`. A game calls the functions of `music.js`.

| Call | Event | What it does |
|---|---|---|
| `dip(k, sec)` | `{ dip: 0.35, sec: 0.4 }` | Everything falls to that share of its loudness. It comes back by itself after 10 seconds. |
| `rise(sec)` | `{ rise: 0.8 }` | The loudness comes back. |
| `mood(name, sec, much)` | `{ mood: 'thin', sec: 1.2, much: 1 }` | `full`, `low`, `far`, `thin`, `bright` or `alone`. |
| `mood(null)` | `{ mood: null }` | The mood of the stage returns. |
| `layer(name, on, sec)` | `{ layer: 'pulse', on: true }` | `pulse`, `shaker`, `drone` or `bells`. `on: null` gives the layer back to the stage. |
| `stage(n)` | `{ stage: 2 }` | 0 to 3. It also clears every mood and layer a level has set. |
| `state()` | | For checking: what is asked for, and the values in the sound. |

- **A game must call `stage(n)` when a level opens and again when it closes.** `music.js` cannot see a level close, so that call is what clears the level's own mood and layers. A game whose `music()` function also runs during a level (Sky Routes does this when it lowers the music) must not call `stage(n)` there.
- A dip that lasts longer than 10 seconds has to be sent again before the 10 seconds are over. For a long quiet passage use a mood instead. `{ mood: 'alone', much: 0.8 }` leaves the piece at 20 per cent for as long as the level likes, and the layers stay at their own loudness.
- For "the layer pulse alone", send `{ mood: 'alone' }` and `{ layer: 'pulse', on: true }`. The layers need a piece that is playing, because they take their time from it. After `stop()` there are no layers.

## The measured pieces

| Piece | Beats a minute | Strongest note | Beside the second strongest | Sure | Likeliest key by the usual key profiles |
|---|---|---|---|---|---|
| flowerbed-fields | 145 | A sharp | 1.01 times | no | D minor (weak, 0.60) |
| summer-park | 120 | C | 1.52 times | yes | C major (0.93) |
| summer-sunday | 90 | G | 1.09 times | no | C major (0.90) |
| eight-bit-medium | 135 | A | 1.11 times | no | A minor or D minor (0.76 and 0.75) |

The beats stay within about 5 thousandths of a second of the pieces from beginning to end. Each tempo could also be counted at half its speed (72.5, 60, 45 and 67.5). The beat between 80 and 160 a minute was taken. Four beats are taken as a bar, which the pieces' lengths and low notes support, but where a bar begins in `summer-sunday` and `eight-bit-medium` is not certain.

## Where the plan does not fit, and what was done

1. **`drone` and `bells` sound with `summer-park` only.** The plan's rule (the strongest note at least 1.3 times as strong as the second) makes the other three pieces unsure, so these two layers stay silent for them. Stage 3 with another piece is therefore `bright` with `shaker` and no bells. The items that ask for the drone alone or for all four layers in a row (Mars Signal Crisis, Mars Landing, Eco Town's School, Power City) work only while `summer-park` plays. This needs a design decision: accept it, change the piece in those places, or allow the likely key of `summer-sunday` (C major) after a person has listened.
2. **A third filter.** The two filters in the plan cannot lower everything under 900 hertz, which `thin` asks for. A low-shelf filter at 900 hertz was added, at minus 15 decibels in `thin` and 0 otherwise. The plan gives no number, so 15 is a choice.
3. **The filters come before `out`, not after it,** and the mood has its own volume there. The piece sounds the same either way. The layers join after the filters, because the plan asks for `thin` with `pulse` in several games, and `thin` would take most of a low thump away. Dips, reading aloud and "Music off" still act on the layers.
4. **The filters are put in at the first use** and not from the start, so that a game that uses nothing new has exactly the sound it had. A 20,000 hertz filter is not quite without effect.
5. **A sixth mood, `alone`.** Section 2.19 asks for "the layer pulse alone" and "the layer drone alone", and none of the five moods makes the piece silent while a layer goes on.
6. **`much` in a mood.** Mars Base asks for the thinness to go away by thirds, and Sky Routes for the piece at 20 per cent beside a layer.
7. **`mood(null)` and `layer(name, null)`** give the setting back to the stage. MU-c needs this after its 6 seconds of `bright`.
8. **Layers are quieter beside a quieter piece.** They have their full loudness (pulse 0.04, shaker 0.014, drone 0.022, bells 0.028) at the usual volume of 0.22 and fall in step with it. Most games play at 0.10 to 0.16.
9. **`first` in `pieces.js`** is the second of the first beat in the file. The layers need it to be in step.
10. **`pieces.js` is loaded at the first layer** and not at the start, so that a missing `engage/` folder can never silence a game.
11. **A silent source keeps the volumes and filters awake.** Chromium leaves a volume half way if the sound through it stops during a change; this was measured here. The source is made at the first use of a new function.

## Every file that loads `music.js`

These load `game/music.js` itself:

- Eco Town `game/game.js`, City Streets `city-streets/game/game.js`, Community Planners `community-planners/game/game.js`, Start Here `start-here/level.js`.
- `game/game.js` of Sky Routes, Robot Farm, Wildlife Detective, Power City, Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port, Rescue Crew and Rocket Base. Rescue Crew's opening, `rescue-crew/levels/0-the-big-snow/level.js`, also loads it when it is played as its own page.
- `game/game.js` of Space Station, Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor.
- The world maps, `world/world-map.js` and `world/mars/mars-map.js`, and the demonstration `world/demo.js`.
- The read-aloud demonstration `explorer/speak/demo.html`. `explorer/speak.js` does not load it; it sends the event `explorer:reading`.

These have a player of their own and are not changed: `click-sample/music.js` (an older copy for one sample) and `careers-chapter/shell/music.js` (games 19 to 24, which uses the same four recordings).

They use only `playPiece`, `playFor`, `stop`, `isOn`, `setOn`, `hush`, `playing` and `loudness`, which all remain. None calls a new function yet.

## What was proved, and what was not

- `music-same.mjs`: for a story of pieces, volumes, a missing piece, reading aloud, music off and on, and a hidden page, the older and the new file make the same 153 calls and values, line for line.
- In Eco Town and City Streets, `loudness()` and `playing()` give the same values with the older and the new file at seven moments, and no file of `engage/` is loaded for the music. The other games were not opened.
- `music-check.mjs`: all 44 printed moments have the values asked for, with no page errors and no time that is negative or not a number. The layers were measured in the sound that leaves the page, and they are 0.5 seconds apart at 120 beats a minute, also over the seam of the loop.
- **Not proved:** whether the moods, the layers and their loudness sound good, whether the layers sit well on the beat to an ear, and how it runs on a busy page or in a browser other than Chromium.
