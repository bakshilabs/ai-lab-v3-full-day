# Build the Bus Network: a critique of the first build

This is written as a reviewer who did not build it would write it, after looking at the helper's 23 pictures.

## What works

The wooden model, the peg people, the pins, the ribbon and the large digital wall clock are a clear idea, and they are worth keeping. The result really is worked out from the pins the child placed, and no route gets all twelve people there on time.

## What a child of eight would not understand

The trade-off is true in the rules but hard to see. Nothing on the table shows that a stop costs four minutes or that the long road costs fourteen. The clock runs, and then a card says "6 late". That reads as "my route is worse", not as "I helped two people and it cost six others thirteen minutes". The people left at home say nothing unless the child clicks them, so leaving the far homes out does not feel unfair to anyone.

The comparison is the heart of the part, and it is the weakest screen. Three small cards with figures about eight pixels wide are squeezed into the band, with small buttons. The rail of pegs is far better evidence, but it shows only the newest morning.

## Where the look falls short

- The pegs, the place names and the yellow stop places are small. The yellow places are hard to find among the buildings.
- The family's heads behind the table take a large share of the picture.
- The street picture should be the reward and is the weakest picture. A black lamp post stands in the middle, the family is small, one person hides behind another, and the two pictures of it are identical.
- The band changes height between steps, so the picture jumps.

## Where little happens

After the first morning the child is asked who did not get there. After later mornings that step is skipped, so the pictures before and after the bell are nearly the same, and the child never looks at the table again before the rail.

## What is broken or unchecked

- `play.mjs` does not print the record, so nobody has checked that `route` is written.
- Sound has never been heard by anyone.
- The plan promised that the camera would move closer for the people, and it does not.

## The one round of improvements, most important first

1. Every stop keeps a tag with the time the bus reached it, and tags after the bell look different. People who get off late show how many minutes late they are. People left at home speak without being clicked.
2. The comparison becomes two large cards, the morning the child is keeping and the new one, with figures a child can count.
3. The street picture is recomposed with no post in the way, a larger family, and a bus that arrives.
4. Larger pegs, names and stop places, and a smaller family.
5. A band of one height, and a record line in `play.mjs`.
