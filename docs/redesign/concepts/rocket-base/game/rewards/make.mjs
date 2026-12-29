// make.mjs: takes every reward picture again, one after another (PART-2-PLAN.md, section 11).  NODE_PATH=$(npm root -g) node make.mjs [name ...]
// The badge is taken without the screen effects (&plain), so that its paper keeps its exact colour to the corners.
import { spawnSync } from 'node:child_process'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), SHOOT = path.resolve(HERE, '../../../explorer/art/shoot.mjs'), page = (s) => `concepts/rocket-base/game/rewards/shoot.html?shot=${s}`, at = (f) => path.join(HERE, f);
const card = (c) => [`postcard${c === 'coral' ? '' : `-${c}`}.jpg`, page(`postcard&colour=${c}&fx=on`), 1120, 720];
const ALL = [...['coral', 'teal', 'violet', 'sky', 'leaf'].map(card), ['postcard-s.jpg', at('postcard.jpg'), 336, 216], ['cover-s.jpg', page('cover&fx=on'), 336, 216], ['fact.jpg', page('fact&fx=on'), 800, 600], ['badge.png', page('badge&plain'), 512, 512], ['invite.jpg', 'concepts/rocket-base/levels/7-rocket-playground/index.html?shot=invite', 800, 450]];
const want = process.argv.slice(2); let bad = 0;
for (const [file, from, w, h] of ALL) { if (want.length && !want.includes(file)) continue; const r = spawnSync(process.execPath, [SHOOT, from, at(file), String(w), String(h)], { stdio: 'inherit', env: process.env }); if (r.status) bad++; }
process.exit(bad ? 1 : 0);
