# Brief: where each game can be made more engaging

The owner said on 31 December 2026: "send opus 5.6 agents to play all games and identify where effects, animations and interactions can be added to make all of the games of a more engaging and positively addictive experience". You play the games you are given and write, for each, a report of exactly where effects, animations and interactions can be added. You change no game file. Nothing in your report is built until the owner has seen it.

## Read first

- `/tmp/claude-0/s/592108243613/scratchpad/week/COMMON.md` (common rules: plain node commands, one browser at a time, your own scratch folder and ports, stop only what you started, stop and report if a command is refused).
- `CLAUDE.md`, the owner's dated decisions. The ones that bound your proposals: `docs/redesign/CLICKABLE-AND-CLUTTER.md` (only the most likely next press has the turning outline; no glow or sparkles round waiting buttons; yellow fill only on pressable things; less clutter and fewer words), "Everything a child sees responds" (7 December: things that are only alive respond like toys on mouse over or click and must not look like buttons), mouse only, laptop screens, Florence is never wrong, clocks are digital.
- `docs/redesign/CAREERS-DIRECTORS-BRIEF.md`, the two sections added on 31 December, for the level the owner now asks of new games: look, interaction, special effects, experience, sound and music.

## How you play

The built site is in `/home/user/ai-lab-v3-full-day/games/ecotown/dist`. Do not build it again. Serve it on a port of your own and play each game from its first screen to its last with the mouse in the pre-installed browser, at 1280 by 720, using the game's own play script where one exists to get through it (`game/play.mjs` or the like; each game's `game/NOTES.md` says how) and your own clicks where you want to try something. The machine has no graphics card and is slow; a slow page is not a fault. Fifteen games were played whole today and their pictures are in `<game>/game/pictures/small-faults-site/` (contact sheet `sheet.jpg`): use them as your record of the whole play so that your own playing time goes on the moments that matter.

At each main action of each level, find out what really happens now: move the pointer over things, click things that are not buttons, do the action well and badly, and take several pictures a fraction of a second apart to see what moves. Read the level's code to confirm which animations, effects and sounds exist, since still pictures hide them. Do not report something as missing unless you have looked for it in the code.

## What "more engaging and positively addictive" means here

The children are 8 to 12 and play for an hour in a class. Wanted: the pull of a good toy or a good game, where a child wants one more try because the action itself feels good and the result is satisfying to watch. Look for:

- **Feel of the main action.** Does the thing respond continuously while the mouse moves (weight, drift, snap, squash and stretch, trails), or only afterwards?
- **Cause shown as an effect.** When the child tests something, does the scene show what happened (water, light, dust, sparks, crowds, machines), or does a card say it?
- **Reward moments.** What happens at a success, a discovery, a level's end, the postcard and badge? Is there anticipation, a build-up, a release, something to watch?
- **Wanting another go.** Is trying again quick, and does a second try visibly differ? Is there something to find by playing about?
- **Life in the scene.** What idles, what answers the pointer, what the people and machines do while waiting.
- **Camera and pacing.** Moves between moments, slow stretches, long reading with nothing to do.
- **Sound and music.** Which actions and results are silent, and where music should change.

Never propose: streaks, timers that punish, scores that rank children, loss of progress, rewards by chance, countdowns to come back, or anything that works by pressure or fear of missing out. Never propose effects on things that cannot be pressed that would make them look pressable.

## What you write

One file for each game, `docs/redesign/engagement/<game folder name>.md`, in plain British English in full sentences:

1. **What the game feels like now**, in five sentences or fewer, with its strongest moment and its flattest.
2. **Proposals, level by level.** For each: the exact moment (level, step, and a picture path that shows it), what happens now (with the file and function), what to add, the kind (effect, animation, interaction, sound, camera), why a child would enjoy it, how big the work is (small: a few lines in one file; medium: one new piece in one level; large: a new mechanic or scene), and anything it risks (clutter, a rule above, slow machines).
3. **The ten that would change the game most**, in order, best value first.
4. **Things that would suit a shared piece** used by many games (for example a reward burst, a discovery moment, a camera move, a hover response), so that it is built once.

Be concrete: "when the crane sets the box down, the box squashes by a tenth and dust puffs from its four corners, with the low thud already in the kit" is a proposal; "add more juice" is not. Aim for twenty to forty proposals a game, fewer for a short one.

Do not commit. Report back in twelve sentences or fewer: which games you played whole, the single best proposal for each, any game you could not finish and why, and the shared pieces you recommend.
