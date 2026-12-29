# Words needed for the Surprise Party Studio (Part 2, stage 2)

The writer's file (`PART-2-WORDS-WRITTEN.md`) has every sentence of the studio. Two short labels are missing. The plan (`PART-2-PLAN.md`, section 8.5, the row "The blinds") writes them as "Open" and "Closed", but says that the choices have the words of Surprise Countdown, and Surprise Countdown has no words for the blinds, because the child pulls a cord there. Until the labels are written, the two buttons show only a small drawing of a blind that is up and a blind that is down.

| Id | What it is for | Where it stands | Room | The plan's own wording |
|---|---|---|---|---|
| C-blinds-open | The choice in which the Sun Room's blinds are open, so that the camera on the patio can see the glow of the party. | The Helpers tools, in the row "The Sun Room's blinds", on the first of two small buttons, beside its drawing. | About 60 pixels at 14 pixels high, which is one word of six letters. | Open |
| C-blinds-closed | The choice in which the blinds are closed, so that the camera sees nothing. | The same row, on the second button. | About 60 pixels, which is one word of six letters. | Closed |

The words go into `NEEDED` near the top of `levels/7-party-studio/level.js`. With them the row needs two lines instead of one, so the panel must be looked at again at 1280 by 720.
