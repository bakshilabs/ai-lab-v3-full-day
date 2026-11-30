# Build the Bus Network: a critique of the first build

Written as an outside reviewer would, from the helper's 23 pictures.

## What works

The wooden model, the peg people and the large digital wall clock are a clear idea. The result really is worked out from the child's pins, and no route gets all twelve people there on time.

## What a child of eight would not understand

The trade-off is true in the rules but hard to see. Nothing on the table shows that a stop costs four minutes or that the long road costs fourteen. A card then says "6 late", which reads as "my route is worse", not as "I helped two people and it cost six others thirteen minutes". The people left at home say nothing unless they are clicked, so leaving the far homes out does not feel unfair to anyone.

The comparison is the heart of the part and its weakest screen: three small cards with figures about eight pixels wide. The rail of pegs is better evidence, but it shows only the newest morning.

## Where the look falls short

- The pegs, the place names and the yellow stop places are small and hard to find.
- The family's heads take a large share of the picture.
- The street picture should be the reward and is the weakest picture. A lamp post stands in the middle, the family is small, and its two pictures are identical.
- The band changes height between steps, so the picture jumps.

## Where little happens

After later mornings the child goes straight to the rail, so little changes on screen.

## What is broken or unchecked

`play.mjs` does not print the record. Nobody has heard the sound. The plan promised a closer camera for the people, and there is none.

## The one round of improvements, most important first

1. Every stop keeps a sign with the time the bus reached it. People who get off late show how many minutes late they are. People left at home speak without being clicked.
2. The comparison becomes two large cards, the morning the child is keeping and the new one.
3. The street picture is recomposed, with a larger family and a bus that arrives.
4. Larger pegs, names and stop places, and a smaller family.
5. A band of one height, and a record line in `play.mjs`.
