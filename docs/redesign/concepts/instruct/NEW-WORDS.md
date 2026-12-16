# Words of the shared instruction module, for the Sonnet writer

These are the only words the shared instruction module (`instruct.js`) shows. They come from section 4.4 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` and are working words until the writer has written them. They are kept in `WORDS` in `instruct.js`, and a game can pass the writer's final words with the option `words: { next, back, showMe, skip }`.

| Key | Working words | Where it stands and what it does |
|---|---|---|
| `next` | Next | The main yellow button at the right of Florence's band, with the turning outline. It moves to the next instruction page. On the last page the level's own starting words stand there instead. It is also the default button of `hold()`. |
| `back` | Back | A small still yellow button at the left of the band's buttons, on every page but the first. It goes back to the page before. |
| `showMe` | Show me | A still yellow button of the main button's size. On a page where the child tries an action, it stands where "Next" will be until the child has done the action. It plays a short demonstration with a drawn pointer, after which "Next" appears. |
| `skip` | Skip the instructions | A small still yellow button on the first page, shown only when this device has read the same run to its end before. It ends the run at once. |

The sentences on the demonstration page (`demo.html`) are samples for checking only and never ship, so they are not for the writer.
