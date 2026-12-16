# Crane Scheduler: the builder's notes (15 December 2026)

The level is built from `BRIEF.md` on the shared port and the level kit. It has one whole play at 1280 by 720 (`pictures/run1/`, with its contact sheet `pictures/run1/sheet.jpg` and `report.json`). After that play the builder changed the camera and several placings in code, and then the Mac's safety check refused its next command (see `../../HANDOVER.md`, "Crane Scheduler"). From then on the builder only edited code, so the changes after `run1` have not been seen in any picture, and the key screens at 1366 by 768 have not been taken.

## Handover pass (15 December 2026)

The handed-over repair of the result's white words was run exactly as written in `../../HANDOVER.md`, and then three whole plays were run at 1280 by 720 (`pictures/run2`, `run3`, `run4`), followed by the key screens at 1366 by 768 (`pictures/keys-1366`). Every play reached its end with no page errors; Florence and the white words agreed on both plans; the three discoveries came once each; the second play offered the skip on both runs of pages.

Repairs made in this pass, after `run2` showed them:

- The tide board's card lay over the tide board and the two buffers, which are targets. It now sits at the foot of the picture, starting at least 470 pixels from the left so that it stays clear of the discovery slip (`layout()` in `level.js`).
- With the second plan, the ships' lines rose into the strip and ran into one another. A ship's line now never rises above the foot of the strip (or of both strips), and each line wraps at 190 pixels, not 250 (`level.css`), so "Northern Star sailed at 14:00" and "Sea Otter sailed at 14:00" no longer touch.
- The discovery slip at the bottom left covered the mark "The ships sailed on time". The marks now start at least 470 pixels from the left.

`run4` reports 3 problems; none is a play that stops:

- At 13:00 of the second plan (`20-plan2-13.jpg`), with crane A at W1, its cab ring lies on the tide board, a white square lies over the tide board, and the second strip (pushed down below the pale one) covers the cab rings of cranes B and C. This follows from the camera and where the strips stand, and needs a decision about the camera or the strips.
- The play script still reports that the boxes of the Sea Otter and Puffin lines touch at the result; in the pictures the words are apart and readable.
- In the result with the second plan, the band grows taller (three earlier-plan buttons) and the picture shrinks from about 530 to about 425 pixels high, against the rule that the picture keeps its size.

Still as before: the title over the three lists on the first page; Lofty and Jonah about 27 pixels tall; Marla about 230 pixels and mostly hidden behind Finn, who stands large in the right foreground; the Port Board in the spyglass is dark and hard to read; the rail is low in the picture.

## The four questions

**Is the level long enough?** Not quite, as far as the play shows. The play ran at twice the speed and was not timed as a child would play it, so the builder can only estimate: twelve hours worked at 4 seconds each, the muddle, five pages, three cards, two results and the Port Board come to about five or six minutes for a child who reads and thinks, against the nine the brief asks for. Two plans of six hours, three cards, the muddle and the Port Board fill most of it, but a child who finds the right plan at once finishes early.

**Does it need more activities or scenes?** It has the activities the brief gives, and the builder added none of its own, because that would be a design decision. The muddle, the hours, the low water and the Port Board are all there. What the play shows is that the Port Board scene is small: it is seen only in the spyglass, so the lists falling and the agents turning are hard to see.

**Am I proud of it?** Not yet. The hour by hour play works and Florence and the white words agree with the shared results in both plans of the sample path. But in `run1` the result's white words at the berths lie on top of one another, Marla stood in front of the tide board, the spyglass covered the tide board's frame when Jonah was shown, and the discovery note covered the card. The repairs for all of these are in code, but no picture has shown them yet, and the repair of the white words waits for the main session (see `HANDOVER.md`).

**Am I impressed by the experience?** Partly. Dragging a crane along its rail and feeling it stop at the buffer with a clang is good, and watching the hour play out with the loads swinging ashore reads well. The picture is busier than it should be at the right (the shed wing, Marla, Finn and the tide board crowd that corner), and Lofty and Jonah are too small in the main picture to carry their part without the spyglass.

## What is still wrong or not seen

1. The result's white words overlap in `run1`; the repair is the refused command in `HANDOVER.md`.
2. The camera, the roof wing and the places of Marla, Finn and the tide board were changed after `run1`; no picture shows them yet. The overlap check in the play script should be read again after the next play.
3. The Port Board in the spyglass was blocked by crane A's leg in `run1`; the spyglass now looks from the north-east, not yet seen.
4. Jonah was seen from behind in the spyglass in `run1`; the spyglass now looks from his side, not yet seen.
5. The level's title, shown for three seconds at the start, lies over the three paper lists on the first page.
6. In `run1` the hour took up to about 5.4 seconds where the brief asks for 4; the hour is now shorter, not yet timed.
7. Lofty (about 25 pixels) and Jonah (about 25) are far below the brief's sizes in the main picture; see `QUESTIONS.md` 49.
8. The rail sits at about two thirds down the picture, not at its middle; see `QUESTIONS.md` 48.
9. The key screens at 1366 by 768 were not taken.
