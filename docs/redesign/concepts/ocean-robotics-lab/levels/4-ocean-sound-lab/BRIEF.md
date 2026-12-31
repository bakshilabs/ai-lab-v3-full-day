# Level 4: Ocean Sound Lab

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 7 minutes.

## What this level is for

The child goes through seven sounds that the underwater microphone caught, and files each as an animal, a ship, equipment, or "not known yet". Conch, the sound sorter, labels every clip with great confidence, and is wrong or incomplete about three of them: one clip holds two things, one is too short to tell, and one is like nothing anybody knows. The child finds that "not known yet" is a proper answer, and sees it proved. The record: "The child can leave a clip unknown rather than force a label."

**The mistaken machine is Conch.** Where the record says "Ask Florence to group them" and "Florence can offer a confident but incomplete guess", the child asks Florence to run Conch, and Florence reads out Conch's label and Conch's figure as Conch's. Florence herself states only facts: how long a clip is, and how many films fit it.

**This level can be played with the sound off.** Every clip is also a picture, and every decision can be made from the pictures.

## Place, camera, time and light

- **The dry lab at 21:00.** Night in the round windows, with the moon's path on the sea moving as the ship rolls. One desk lamp. The camera is at the listening desk at seated height.
- **Callum** sits at the left in headphones, at least 280 pixels high, lit by the desk's glow, with his mug. He closes his eyes to listen, raises his eyebrows at the strange clip and laughs at the reveal.
- **The light table** fills the middle: a glowing glass desk on which one clip lies as a long paper ribbon. **Conch** sits at the table's far right corner.
- **The Listening Post** is seen in a small round window above the table: the microphone on its tripod in dark blue water, with faint rings arriving at it while a clip plays.
- The camera opens on that round window, as if looking out into the sea, and draws back to the desk in two seconds.

## The arrangement in the picture of 1280 by 530

- Callum: 20 to 240 across, 140 to 530 down.
- The ribbon on the light table: 270 to 920 across, 150 to 330 down (650 by 180). Its upper half is the wave shape and its lower half is the sound picture, in which low sounds lie low and high sounds high, drawn in blocks.
- The playing head: a yellow handle 56 pixels wide on the ribbon's top edge, with a bright line down the ribbon.
- The looking glass: a round yellow-rimmed glass 90 pixels across, resting at 300 across and 380 down.
- The shelf of six reference films: 420 to 920 across, 350 to 430 down, each film 76 pixels wide on a yellow plate. The films are two of an animal (a long sliding call; a crackle), two of a ship (a steady drone; a drone with a beat) and two of equipment (even sharp ticks; a chain's rattle). Each is named only by its tray's picture and a number.
- The four trays: 270 to 920 across, 445 to 520 down, each 150 wide with a picture and its name: an animal, a ship, equipment, and "not known yet", which is drawn as an open question-shaped hook and is the same size as the others.
- The Listening Post's window: centred at 600 across, 80 down, 110 pixels across, clear of the top strip's left part.
- The evidence column, 950 to 1280: the stack of seven clip tickets from 24 to 250 down, each with its number, its length in seconds, and, once sorted, its tray's picture; Conch's slip for the clip on the table from 260 to 380 down, with `sure({ name: 'Conch' })`; Florence's count of fitting films from 390 to 520 down.
- The tray: [long view] and [close view], [ask Conch], and the story button.

## The seven clips, in `reef/clips.js`

Every clip is made in the browser. None is a recording.

| Clip | Seconds | What it is | Conch says | What the films show |
|---|---|---|---|---|
| 1 | 8 | A long sliding call, three times | An animal, 96 | Only the animal's sliding-call film fits |
| 2 | 8 | A steady engine drone | A ship, 94 | Only the ship's drone film fits |
| 3 | 6 | Even sharp ticks: Puffin's own sonar | Equipment, 97 | Only the ticks film fits |
| 4 | 8 | A ship's drone with quick clicks over it in the second half | A ship, 88 | The drone film fits all of it, and the crackle film fits the upper part of the second half. It takes two labels. |
| 5 | 0.6 | The start of a low moan | An animal, 91 | The sliding-call film and the chain film both fit its half second, and so does the beat film. Three fit. |
| 6 | 8 | A rising "whoop" that repeats every two seconds | Equipment, 62 | No film fits |
| 7 | 7 | A crackle like frying | Equipment, 71 | Only the animal's crackle film fits |

A clip may carry two tray marks. Conch always gives one.

**The proof for clip 5.** If clip 5 is in "not known yet" at the end, Callum sets the microphone to record for longer, and the longer clip arrives at once on the table: eight seconds in which the moan becomes a rattle, and only the chain film fits. It was the Tern's own anchor chain. If clip 5 is in the animal tray at the end, the same longer clip arrives, a small pin "an animal was heard here" that had gone onto the chart is taken off again, and the child moves the ticket.

## Step by step

1. **Pages `told-1` to `told-4`.** Callum and the microphone (W-S1). The ribbon: one sound drawn two ways (W-S2), with a teal ring. The page to try, with "Show me" (W-S3): the drawn pointer drags the playing head along the ribbon and the clip plays under it, forwards and backwards. The films and the trays (W-S4). [start listening] (W-S5).
2. **`listen`.** Clip 1 lies on the table. A click on the playing head's handle picks it up; the clip plays under it at the hand's speed and direction, and the Listening Post's window shows rings arriving. Put down at rest, a second click on it plays the clip through at its true speed. [close view] (W-S6) stretches the ribbon to four times its length under the looking glass, which the child drags along it; [long view] (W-S7) returns.
3. **`film`.** A film dragged from the shelf onto the ribbon lies over it like tracing paper and slides along it with the pointer. Where its shapes meet the clip's shapes they glow teal, and when enough meet the film clicks into place with the paper click. Florence's count in the evidence column shows how many films fit this clip (W-S8, with its figure). A film that does not fit slides free.
4. **`conch`.** [ask Conch] (W-S9) sends the clip's ticket through Conch's slot. Conch toots, and its slip shows its label's picture and its figure. Florence reads it out as Conch's (W-S10). The child may ask Conch before or after looking.
5. **`file`.** The clip's ticket is dragged to a tray, or to two. The next clip then lies on the table. Any ticket in the stack can be clicked to bring its clip back to the table, and moved to another tray. No tray has the outline, because the label is the child's decision.
6. **`short`, held, when clip 5 first lies on the table.** Florence states its length and that no closer view exists of something so short (W-S11). "Next".
7. **`done`.** When all seven are filed, [finish the sorting] (W-S12) has the outline.
8. **`longer`, held.** The proof for clip 5 plays as written above (W-S13 if it was left unknown, W-S14 if it was filed under a label). Callum laughs (W-S15). "Next".
9. **`result`.** The seven tickets stand in a row with two small pictures under each: Conch's label and the child's. Three lines stand beside them, each a short name with its figure and then its mark (W-S16 to W-S18): clips where the films agree with the child's tray; clips filed with two marks; clips left as not known yet, which carries a dash and never a cross. Florence's sentence is chosen from the record (W-S19, three cases). Clip 6 goes onto a small board of its own on the lab wall, headed by the writer's words for "nobody knows yet" (W-S20). The tray shows [sort them again] (W-S21) and [go on] (W-S22).

`sound.look` is made when, on one clip, the playing head has been moved through two different thirds of the ribbon and the close view has been opened once. `sound.compare` is made when a second, different film lies or has lain on the same clip, or the same clip has been played in both views. `sound.unknown` is made at [finish the sorting] if clip 5 or clip 6 is in "not known yet", or at any time a ticket that the child had filed under Conch's wrong label (clips 4, 5, 6 or 7) is moved to a different tray.

## Raising the level here

- **Visual:** a night scene lit by a glowing table, with the sea alive in the windows. The ribbon is a real strip of paper with the light coming through it.
- **Interactive:** the child plays the sound with the hand, like running a finger along a record, and feels a film click when it fits.
- **Effects:** the bright head on the ribbon; rings arriving at the microphone; teal glow where a film meets the clip; Conch's slip popping out; the longer clip unrolling across the table.
- **Experience:** the moment to tell a friend about is the "whale" that turned out to be the ship's own anchor chain, and the sound that nobody can name.
- **Sound and music:** no music while a clip plays. The clips themselves are the sound of this level, scrubbed by hand. Conch's toot, the paper click, the ticket's tap in a tray. The thinking music returns quietly at the result.

## The record

`sound: { first, shown }`, each `{ trays: { 1: [..], … 7: [..] }, askedConch: [..] }`. Ready-made: clips 1, 2, 3 and 7 by the films; clip 4 with two marks; clip 5 first as an animal and then moved to not known yet; clip 6 not known yet.

## Pictures to prove it

At both sizes: the ribbon with the head half way; the close view under the glass; a film fitting and a film not fitting; clip 4 with two films on it; clip 5 with three films fitting and Florence's count; Conch's slip at 91 beside it; the longer clip; the result row. Each discovery's slip as it appears. One whole play with the sound off.

## Finished when

A child with the sound off can file every clip by the films alone; the "not known yet" tray is as large and as plain as the others and its result line never carries a cross; Conch's figure is never spoken or shown as Florence's; no kind of animal is named anywhere; the films, the glass, the head and the trays never lie under each other or under a card; the ribbon's shapes read in a grey picture.
