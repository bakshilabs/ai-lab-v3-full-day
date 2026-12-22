# Greenhouse Tuner: questions the builder could not decide

In each case the level does the smallest thing that works, and that thing is written here.

1. **The counter of sols.** The brief gives the words "Sol {n} of {total}" and starts at sol 2. A growing lasts ten sols, so the counter runs from "Sol 2 of 12" to "Sol 12 of 12".
2. **The button after the lettuce.** No word is written for the button that goes on from the lettuce to the two care cards. The level uses the shared word "Next", so the sample path has five presses of "Next" and the brief expects four.
3. **Yusuf and the lettuce.** When Yusuf sets the controls for the lettuce, no sentence is written for his bubble (W37b speaks of tomatoes). He sets them without a bubble, and Florence's W39b says on the next screen that he helped.
4. **The story button after Yusuf has set the controls.** The child presses the story button a second time, so that W37b and the healthy plants can be seen for as long as the child likes. The brief does not say whether the level should go on by itself.
5. **The leaves of a bolted lettuce.** The note for leaves that are too hot (W30) says that "flowers have dropped", while the lettuce is standing with white flowers on its spike. A sentence for a lettuce that is too hot is needed, or the leaves of a bolted lettuce should carry no ring. The level uses W30 as the brief says. A child meets this on the usual path, because the tomato's best care is too hot for lettuce.
6. **A mark beside a plant with one sign.** At water 2, light 3, heat 2 and feed 2 the plant earns the tick (health 6) and Florence says that the plants are healthy, while the leaves are small and purple and carry a ring. The brief asks for exactly this. A child may find it odd.
7. **The care card on the rack.** It is clipped to the left post, beside Yusuf. Yusuf's bubble W37b therefore stands above his head and not beside him, because it covered the card.
8. **Yusuf's bubble and a note.** When the child opens a note, Yusuf's bubble goes, because on the bolted lettuce the note of the leaves lay over it.
9. **A strip on the test board.** The brief says that strips stay to be compared. The level also lets the child click a strip to bring it nearer, and click again to put it back.
10. **The middle rack.** Rack 2 holds half-grown potatoes, only as something to see behind the wide view.
11. **Music.** The level has its own sounds and no music. The music of the plan is taken to belong to the joined game.

## Changes made in the shared place

- `dome/click.js`: a button that stands on the picture stayed in its place only until it was pressed; the kit's press style then moved it from under the pointer, and the press was lost. It now keeps its place. This would have blocked every level.
- `dome/plants.js`: a lettuce with too little light now stands on a long pale leaning stalk, because nothing on it showed the sign before; small purple leaves are plainly purple; crisp leaf edges have deeper teeth.
- `dome/tools.js`: the care card is drawn at three times the sharpness, and the figure of each setting stands at the end of its row.
