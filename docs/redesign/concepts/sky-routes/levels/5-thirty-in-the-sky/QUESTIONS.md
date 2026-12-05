# Questions on the brief of Thirty in the Sky

These are the places where the brief was silent or a number did not come out. In each case the builder chose the smallest thing that kept the level moving. Each one can be changed in `level.js` or `model.js` if the director decides otherwise.

1. **When the sky taxis take off.** The brief gives every craft a delay of 0.4 seconds times its number. For the taxis (numbers 21 to 28) that is 8.4 to 11.2 seconds, so in a part of 10 seconds most taxis would never move. The taxis therefore use 0.4 seconds times their number less 20 (0.4 to 3.2 seconds).
2. **Standing still at the start.** The brief does not say whether craft wait before their first flight. No wait was added: each craft takes off at its delay.
3. **Where each craft starts.** Each craft starts the day at the far end of its way (its pad, the hospital roof, its point or its stop), with small offsets so that craft at the same end do not stand inside each other: four places round each pad, a grid of three by two on the hospital roof, six circles on the Depot roof, and places seven units apart along each taxi stop.
4. **The kind of pin for "back to the Depot".** The four journeys that are not finished when the closed-pad rule is "Take the parcel back to the Depot" have their own pin, with a picture of a parcel. Clicking the "Journeys finished" count makes these pins pulse.
5. **One or several.** When a count is 1, the singular is used in the sentences on the day board and in the line of a run (for example "1 close call").
6. **"See the whole day" after a single part is run again.** Once the whole day has been seen, running one part again ends with "See the whole day" as the yellow button, because the other parts have already been run. When the whole day is run again, the yellow button is "Start the afternoon" and then "Start the evening", as on the first day.
7. **The board while a pad moves.** When "Move the pad" is pressed, the board closes so that the pad can be seen flying to its new site in 2.5 seconds, and then the board opens again with the switch on.
8. **"One height".** The brief does not give the height for the rule "one height". It is 22, between the two heights of "going out low, coming back high" (18 out and 26 back).
9. **The emergency drone's times.** The clock (18 minutes for each second in the evening) and the flying speed do not give the times in the table, so the emergency drone follows the clock instead: with the wide path or the whole sky it flies from 17:30 to 17:42; with the narrow path from 17:30 to 17:50, passing (−10, 9) at 17:40; with no path it reaches (−10, 9) at 17:36, waits there until 17:50 and arrives at 17:56.
10. **The craft at the end.** At the end the craft are drawn at their normal size (1) and their shadows are hidden, because the camera is down on the Hill Top and the craft would otherwise look far too large.
11. **Florence while the board is open.** Florence's words are hidden while the rule board is open, so that the board and all eight cards fit at 1280 by 680.
12. **Florence and the Depot pins.** Florence says nothing when one of the four parcels goes back to the Depot, because the brief gives her sentences only for close calls, late flights and noisy moments.
13. **The title between parts.** The step title stays "Thirty in the Sky" while parts are run and after each one, until "The whole day" and "Your sky".
14. **The line of an earlier run.** The line of a run on the day board ("Second afternoon. Wind: …") is shown in Florence's bubble.
15. **The light of the day.** The light follows the real clock of each part, from 8:00 to 19:00. The end uses the street look at 19:00.
16. **"Another drone takes its parcel on".** This was left out, because the brief gives no time, place or craft for it, and it would be a second event.
17. **The aeroplane and the herons.** They stay at their normal size, while the thirty craft are drawn two and a half times larger so that they can be seen from high up.
18. **The "Last time" lines.** The "Last time" line on each card for surprises is made from the events of that card in the latest run of its part.
19. **Pins at the end.** The pins are hidden at the end, so that the family's view of the lit town is clear.
20. **The band.** To keep as much of the picture as possible for the town, Florence's words in this level are 19 pixels high (the kit uses 21) and the band has less padding. The four counts are in one row above her words.
21. **Signs and pins.** When a pin would cover the words of a sign ("Market day: lots of parcels at once", "Closed for repair" or "Drone 17: sensor broken"), the sign is lifted above the pins, so that its words stay whole.
22. **The good rules.** The brief speaks of "the four good surprise rules" without naming them. The builder took "Send drones in small groups", "Fly slowly and leave a bigger gap", "Go to the next nearest pad" and "Land on the nearest pad and call for help", because those are the four that give 0, 30, 0 and 0 in the table.
