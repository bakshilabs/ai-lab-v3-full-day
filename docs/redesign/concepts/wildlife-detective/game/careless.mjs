// The careless play (PART-2-PLAN.md section 10.3): a child who takes the least that each level allows. It agrees with every machine, rests on nothing in the
// field guide, compares nothing, tries again nowhere and skips the questions. The mission must still end with a whole reveal, without the stamp and without a word
// about one, and the child must have less than 75.
//   NODE_PATH=$(npm root -g) SLOW=8 node careless.mjs [--size 1366x768]
// It uses play.mjs's own mouse (the route --least), so that both scripts press things in the same way; its pictures go to pictures/<PICS_SUB or careless-least>/play/.
import { spawnSync } from 'child_process'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const r = spawnSync(process.execPath, [path.join(here, 'play.mjs'), '--from', '0', '--to', '7', '--least', ...process.argv.slice(2)], { stdio: 'inherit', env: { PICS_SUB: 'careless-least', ...process.env } });
process.exit(r.status ?? 1);
