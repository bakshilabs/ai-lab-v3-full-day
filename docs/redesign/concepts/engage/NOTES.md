# Notes on base.js, sound.js, burst.js, wave.js, breath.js and the demo (batch 0, builder A)

These are the places where the plan was silent or did not fit the code, and what was chosen.

## base.js

- `speed()`, `wait(sec)`, `run(sec, fn)` and the colour `CREAM` are given as well, because every piece needs them.
- "Close to `#ffd257`" is a distance of 60 out of 441 in red, green and blue. That also takes in the other yellows of the games (`#ffd23f`, `#ffdf3d`, `#ffe27a`), and leaves the cream `#fff3d6` and the lamp's `#ffe2b0` alone.

## sound.js

- `hiss()` makes up for the strength that its filter takes away. Without that, `slap`, `crumble` and `roll` were almost silent beside `thud`. The greatest strength of every sound was measured from the sound itself (`probe()`, for checking only), and none passes 0.12 before the master gain.
- The recorded note can be played only between 258 and 1919 hertz. A row of more than ten steps therefore starts one octave lower, and a single `note()` above that is made in the browser.
- The recorded sounds go through `level-kit/sound.js`, which plays straight to the loudspeaker. So `quiet()` lowers a `note()` that starts during it, but not `ding.mp3` or `jingle.mp3`, and nothing already sounding. The strength of the recordings is the kit's own, and was not measured against 0.12.
- `setSound(on)` was added for a game that has a sound setting of its own.
- A bed looks at "Music off" (`eco-town-music`, the one name that every game's music uses) twice a second, and is also silent while the page is hidden.
- `scale().finish(true)` plays the medium chord. Where the plan asks for another size, call `chord({ size })` and `finish(false)`.
- (No longer true, see `NOTES-GATE.md`.) `chord({ size: 'l' })` ends with `jingle.mp3`. Several items ask for a large chord just before a closing that already plays the same tune (the finale of Power City is one). There the builder should use the medium chord or leave out the existing tune, or the tune is heard twice. The plan does not say which.

## burst.js

- `unit` was added, because the games' scenes are not all of one size. Its default is 1, the plan's own numbers.
- `colour` may also be a list, because the plan asks for streamers in red and cream.
- A spark dies in 0.3 seconds, as the plan says, but a medium or large burst has a longer life in the plan too. So a larger burst of sparks goes on throwing new ones for its 0.8 or 1.4 seconds.
- Leaves, streamers and confetti live 1, 1.6 and 2.2 seconds by size, because the plan gives only the longest time.
- "Between 0.04 and 0.09 units across" is the size of a whole block. Leaves and confetti are flatter than that, and streamers are longer and thinner.
- (No longer true for sparks, see `NOTES-GATE.md`.) The blocks take the scene's light, as the scenery does, so sparks in a dark scene are as dark as the scene. If a game needs sparks that shine in the dark, that is a question for the design agent.

## wave.js

- `on(k)` is called once for each thing. The plan writes `on(k)` without saying what k is; it is how far along the wave the thing stands, from 0 to 1.
- When there are more than 24 things, the piece groups them by itself and all of them still answer.
- The wash fades towards its rim, so that it has no edge that looks like a ring. It lasts 0.4 seconds longer than the wave.
- With `notes: false` there is no chord either. With `out: true` there is no wash.
- Under reduced motion `out` plays one `thud`, and a pulse shows no bead: every `onPass` is called in order after 0.2 seconds. The plan gives no rule for a pulse.
- `unit` was added to `pulse()` for the same reason as in the bursts.

## breath.js

- The light goes down in the first 0.2 seconds and comes back in 0.3 seconds after the promise is kept, so that it rises together with the result. Sound is back within 0.1 seconds, so that the notes of a wave that follows are not quiet.
- Under reduced motion `dim` is not called, because the plan keeps only the dip of sound and music.
- `jolt` and `lean` are laid over the camera while it works out its place for each picture. The kit's stage sets the camera again on every frame, and some games use `setViewOffset`, so a change to the camera itself would have been lost or left behind.
- A jolt within two seconds of the last one does nothing.
- One item (MS-2, the meeting point in Mars Signal Crisis) asks for a breath that lasts until the meeting. `breath()` lasts at most 1 second, so the builder must start it that long before the meeting.

## The demo

The words in `demo.html` are for designers and builders and are never seen by a child.

## What a person must still judge

Every sound and bed by ear, on a school laptop; whether the notes, the chord and the recorded tune sit well together and with the music; whether the makeup of loudness feels even; how the wave, the slowed time, the jolt and the lean feel in movement.
