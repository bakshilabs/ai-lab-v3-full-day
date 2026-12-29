// make.mjs: takes every reward picture again, one after another (PART-2-PLAN.md, section 7).  NODE_PATH=$(npm root -g) node make.mjs [name ...]
// The fact's picture and the badge are taken without the screen effects (&plain), so that their paper keeps its exact colour to the corners.
import { spawnSync } from 'node:child_process'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), SHOOT = path.resolve(HERE, '../../../explorer/art/shoot.mjs'), page = (s) => `concepts/operation-surprise/game/rewards/shoot.html?shot=${s}`, at = (f) => path.join(HERE, f);
const ALL = [['postcard.jpg', page('postcard'), 1120, 720], ['postcard-s.jpg', at('postcard.jpg'), 336, 216], ['cover-s.jpg', page('cover'), 336, 216], ['fact.jpg', page('fact&plain'), 800, 600], ['badge.png', page('badge&plain'), 512, 512], ['invite.jpg', page('invite'), 800, 450]];
const want = process.argv.slice(2); let bad = 0;
for (const [file, from, w, h] of ALL) { if (want.length && !want.includes(file)) continue; const r = spawnSync(process.execPath, [SHOOT, from, at(file), String(w), String(h)], { stdio: 'inherit', env: process.env }); if (r.status) bad++; }
process.exit(bad ? 1 : 0);
