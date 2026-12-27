# Street Studio: the proud test and the one round of changes

Written by an independent design reviewer who did not design or build the studio. It was judged from `sheet.jpg`, `pictures/1366/sheet.jpg`, twelve of the pictures at full size, `NOTES.md`, `PENDING-EDITS.md`, section 8 of `../game/PART-2-PLAN.md` and the code of `studio.js`. No game file was changed. The walk's camera was tried out in the browser with the studio's own test server, with `studio.js` changed in memory only; the figures in change 1 are the ones that gave the pictures in `proud-plan-walk-views.jpg`.

This is one round. The builder carries out the changes below in order and makes no design decisions of its own. Where a change gives a test picture, the builder makes it and states plainly whether it passes.

## The four answers

1. **Is it long enough for about nine minutes of free making?** Yes. Six spaces to rearrange, three crossing places, three shelter places, three colours, sixteen places for five kinds of thing, four lines of bunting and a walk of about forty seconds that is different on every street give more than nine minutes without repeating.
2. **Does it need more or fewer things to do?** Neither. The number is right. The work of this round goes into making the walk worth watching, because the walk is the reward for everything else.
3. **Am I proud of it?** Not yet. The building view, the living street and the crossing (picture 15) are good. The walk along the pavement is not: in pictures 13 and 14 the wall and the awning fill the left half, and in picture 22 a blank wall fills half the picture and the friend cannot be seen. After change 1 I would be.
4. **Am I impressed by the experience?** By the crossing and by the street answering every change, yes. Two things spoil it: the pavement views of the walk, and that the open tab and the chosen tool look almost the same as the others, so a child cannot see what is selected.

## Answers to the builder's two questions

- **Pictures 13 and 22.** Both are faults and change 1 repairs them. The cause in 13 is that the camera looks straight along the wall from under the awning, so the wall runs from the left edge to the middle of the picture. The cause in 22 is that the camera stands 0.1 from the walkers, against the shop front. Raising the camera does not help, because the awning is 1.8 deep and hides the two children from above; this was tried.
- **The music.** Summer Sunday, at 0.16, as proposed. It is the piece of Redesign the Street, which is the same street, it is the calmest of the four, and it is not the piece of the closing scene that comes just before, so the studio feels like a new, unhurried place. Edit 6 of `PENDING-EDITS.md` stands as written; only its sentence "It is a proposal: the design agent decides the piece" is replaced by "Decided in `PROUD-PLAN.md`."

## The changes, most important first

### 1. The walk's camera (`studio.js`, the function `walkView`, lines 137 and 138)

On a pavement the camera stays on the pavement, 1.2 from the walkers as now (1.45 was tried and it cuts into a bus that stands at the stop), but it is turned towards the street, so that the wall takes about a third of the picture and the street the rest. With no pavement the camera cannot stand beside the walkers, because the traffic is there, so it stands 5.5 out over the street and 3.3 high, above every vehicle (the bus is 3.1 high), and looks across at the two children squeezed along the shop fronts with the traffic passing between. At the middle of the crossing the view is exactly the one of picture 15, which is good and must not change.

Replace the whole function with this:

```js
function walkView(p) { const t = Math.max(0, Math.min(1, (p.z + 7.95) / 15.9)), up = Math.sin(Math.PI * t), e = ease(t), a = paved(-1) ? 1.2 : 5.5, b = paved(1) ? -1.2 : -5.5, o = a + (b - a) * e, on = paved(p.z), h = on ? 2.5 : 3.3;   // on a pavement: behind the two, 1.2 towards the street, turned towards the street. With no pavement: 5.5 out over the street and above the traffic, looking across at them
  return { eye: [p.x - 6 - 2 * up, h + (5.3 - h) * up, p.z * (1 - 0.35 * up) + o], at: [p.x + 6 - 5 * up, 1.5 + 0.1 * up + 1.2 * (1 - ease(Math.max(0, Math.min(1, (p.x + 55) / 4)))), p.z + o * (on ? 1.5 : 0.1)] }; }   /* on the open corner it looks a little higher, so that the clock tower's figures are whole there */
```

Nothing else in the walk changes: the field of view stays 50, the route, the speeds, the formations and the rule that hides what the camera passes through stay as they are. Correct the third bullet of `NOTES.md` under "Where the build differs" to say what the camera now does.

**Test pictures, at 1280 by 720, added to `play.mjs` in place of today's pictures 13, 14, 16 and 22** (the builder holds the walk as `play.mjs` already does):

| Picture | Street | Moment | It passes when |
|---|---|---|---|
| `walk-pavement` | the play's decorated street | `p.x > -36` on the north side, clear of the shelter | both children are whole, the shop wall and awning take less than 40 per cent of the picture's width, and at least two lanes can be seen |
| `walk-by-shelter` | the same | `p.x > -42` (today's picture 13) | no vehicle or shelter is cut open by the camera |
| `walk-waiting` | the same | as now | as `proud-plan-walk-views.jpg`, top right |
| `walk-far-side` | the same | as now | both children can be seen and the signpost is in the picture |
| `walk-no-pavement-start` | today's street with no pavement | as today's picture 22 | as `proud-plan-walk-views.jpg`, middle right: both children, the corner and the street |
| `walk-no-pavement` | the same | `p.z > 6 && p.x > -30` | both children can be seen under the awning with a vehicle beside them |
| `walk-mixed` | `['walking', 'cars', 'bus', 'bikes', 'trees', 'cars']`, crossing 1 | `p.z > 0 && p.z < 3` and again `p.z > 6 && p.x > -30` | the picture does not jump or pass through a vehicle (this case was not tried by the reviewer) |

If a picture fails, the builder reports it with the picture and changes no figure.

### 2. The open tab and the chosen tool must show at a glance (`studio.css`)

In pictures 02, 06 and 09 the open tab differs from the other two only by a missing shadow, and the chosen tool (picture 09, "Bench") only by a paler face.

- Line 10, `.tray .tab.btn.on, .tray .tab.btn.on:hover`: add `background: var(--ui-ink); color: #fff; border-color: var(--ui-ink);`. The open tab is then dark with white words, and yellow stays with what can be pressed.
- Add after line 13: `.tools .tok.on, .tools .tok.on:hover { box-shadow: inset 0 0 0 4px var(--ui-ink); transform: translateY(5px); }`. The chosen tool then has a thick dark frame and sits pressed in.
- Test picture: the Decorations tab with "Bench" chosen at 1280 by 720 and at 1366 by 768. It passes when a person who is shown the picture for one second can name the open tab and the chosen tool.

### 3. The music (`PENDING-EDITS.md`, edit 6)

As said above: Summer Sunday at 0.16. Only the sentence in the file changes.

### 4. The pictures of the play and the sheets

Run `node play.mjs` and `node play.mjs 1366 768` again after changes 1 and 2, and make both sheets again. Every check of the play must still pass. Make `invite.jpg` again only if `node shot.mjs` gives a different picture than before (it sets its own camera, so it should not).

## Looked at and left as it is

- The building view keeps the camera of Redesign the Street. A closer view (`eye [-70, 17, 0]`, `fov 27`) was tried: the things are about a quarter larger, but the nearest crossing place falls off the bottom of the picture, so it is not worth it.
- The quiet rings on the strips and on placed decorations are right, because those things can be dragged or lifted.
- The turning outline on "Walk to school" from the third change, and nowhere else, is right.
- The arrival at school (picture 17) pushes the two children to the right half. Their faces and the cheer can be seen, so it stays.
- Near the shelter the two walk in single file behind it, and the one behind partly hides the one in front for about three seconds. This is what single file looks like and it stays.

## What was and was not checked

- Checked in the browser by the reviewer: the camera of change 1 on the play's decorated street (by the shelter, waiting, far side) and on the street with no pavement (start and two moments on the south side), at 1280 by 720, picture only.
- Not checked: the mixed street, 1366 by 768 for the walk, change 2 in a picture, smooth movement of the camera between the moments, and sound.

## Words needed

None. This round adds no sentence, label or button. The Sonnet writer has nothing to write for the Street Studio.
