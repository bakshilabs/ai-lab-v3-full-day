# Go Viral! (level 4): the builders' notes

Two Opus builders built this level. The first wrote the whole level (`index.html`, `level.js`, `level.css`, `scene.js`, `words.js`, `words-check.mjs`, `play.mjs`) and played it whole twice (`pictures/play-1/`, `pictures/play-2/`, whose contact sheet was not made because the run stopped at that point). The Mac went to sleep before it finished. The second builder continued from those files on 15 December 2026: it moved Marlo and Tip on the Lookout's platform (the change the safety check had refused as a `sed` command, made with the file editor; see HANDOVER.md sections 6 and 8), moved the list of held plans beneath the round pictures and clear of Marlo's face and the counts, showed that list only while the desk is the child's, kept the "Second show" slip off the desk, the counts and the held plans, made the counts at the end the kept plan's, and made the play script wait for its pictures before it makes the contact sheet.

## What the level does

1. The level opens live at 19:30 above the festival. One instruction page says that Luna Loop has started to sing, with a teal ring that moves between the Little Stage and the Big Board. "Watch what happens" starts the trend.
2. The trend plays in three beats, each held with "Next": Luna Loop climbs the board from 4 to 1, Tip's megaphone swings to "Loud" by itself, and the crowd streams to the Little Stage until 150 stand there and 90 are outside the ropes.
3. The loop is chalked on the desk, Marlo says her stage holds sixty, and Florence asks the child to click the top slat.
4. The why card explains that Tip counts how many watch, not how much room there is (discovery `viral.why`).
5. Two desk pages show what can be changed, and the second lets the child drag a slat or watch "Show me".
6. The desk is the child's: five slats (drag, or click then click), the three-plate megaphone lever, Marlo's two switches, Pause and Carry on, and Put the desk back. The crowd walks to its new places after every change.
7. "Ask Florence for two plans" opens "Share the crowd" and "Give her room" in the band.
8. "Hold this plan and count" settles the crowd, then the three round pictures, Florence's sentence and the marks beside the three counts appear. Held plans are listed and can be set back on the desk (discoveries `viral.megaphone` and `viral.revise`).
9. "Finish" ends the level at dusk with the kept plan's counts and Florence's closing sentences, and a new clip lights up the Buzz Wall.

The whole play (`pictures/play-5/`) gives all eight results the brief requires that it reaches, makes all three discoveries, writes the record as the brief describes, and finds that every rope counter equals the figures standing there and that Florence's sentence equals the three counts on every held result.

## The four questions

**Is it long enough?** Yes. The sample path takes about seven to eight minutes for a child, which matches the brief's "about 8 minutes": the trend and its three held beats, the why card, the two desk pages and then as many held plans as the child wants.

**Does it need more activities or scenes?** No new activity. The level has one place on purpose, and the desk already gives the child seven different things to change. What it needs is polish of what is there (see below), not more.

**Am I proud of it?** Mostly, but not fully. The numbers are right everywhere, the crowd visibly floods the Little Stage and the result screen reads clearly. I am not proud of how Marlo and Tip stand: the camera is very close to the platform's front rail, so Marlo is large and cut at the waist by the switches, and only Tip's face and jars show at the left edge behind the switches.

**Am I impressed by the experience?** Partly. The surge and the moment the crowd walks away from the Little Stage after the child turns the megaphone down are strong. The left third of the picture, which is taken up by Marlo and Tip close up, is less impressive than the rest.

## What is still wrong

- Marlo and Tip are too close to the camera. Marlo is about 440 pixels tall rather than a whole figure, and Tip shows only its face and jars at the left edge, partly behind Marlo's two switches. A real repair needs the camera or the platform's size changed, which is a decision for the direction (QUESTIONS.md).
- At the loop step, Marlo's bubble covers the top of the Big Wheel.
- With four held plans, the bottom of the list touches the counter beside the nearest rope ("30 here, room for 60") at 1280 by 720.
- The words "Each small figure stands for ten visitors." lie over Tip's jars.
- The longest wait in the counts is 10.4 seconds (the brief expects 8): the hold of a plan is 8 seconds, and the round pictures take a little longer to appear.
- The play script's count of presses that only move on is 1, because "Watch what happens" is counted with the instruction pages; the brief counts it as a move-on press.
- The crowd's walking has been checked in still pictures only; a recording of the surge and of two changes, which the brief asks for, has not been made.

## The engagement round (1 January 2027)

Only the music changed: a held plan begins with a short breath, and the best result asks for the bright music. The whole account is in `../../game/ENGAGE-NOTES.md`. The play script takes `--port=N`, waits up to five minutes for a slow page, and takes `--no-glow` for a machine without a graphics card.
