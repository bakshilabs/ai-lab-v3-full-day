// Terrain Trainer: the sample path at both screen sizes with real mouse presses only, every carry made with two clicks and no drag (play.mjs makes the same path with drags).
// play.mjs checks at each press that the middle of the thing is not covered, that only one thing has the turning outline, that a slip lies over nothing that can be pressed,
// that the count is the number of ticks and that nothing of the band is outside the screen.
//   NODE_PATH=$(npm root -g) node mouse.mjs [--size=1366x768]
import { spawnSync } from 'child_process'; import { here } from './tools.mjs';
const only = process.argv.find((a) => a.startsWith('--size=')); let bad = 0; for (const s of only ? [only.slice(7)] : ['1280x720', '1366x768']) { const r = spawnSync('node', [`${here}/play.mjs`, '--clicks', '--name=mouse', `--size=${s}`], { stdio: 'inherit' }); bad += r.status ? 1 : 0; } process.exit(bad ? 1 : 0);
