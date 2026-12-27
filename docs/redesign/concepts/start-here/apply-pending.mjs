// node apply-pending.mjs [--check]: makes the edits of PENDING-EDITS.md and copies the start page's picture, all of it or nothing. --check only says whether every edit still fits.
import fs from 'node:fs'; import path from 'node:path'; import { pendingFiles, ROOT, HERE } from './run.mjs';
const { files, bad } = pendingFiles(), to = path.join(ROOT, 'games/ecotown/game/img/home/start-here.webp'); for (const b of bad) console.log(`FAIL ${b}`);
if (bad.length || !files.size) { console.log('nothing was changed'); process.exit(1); }
if (process.argv.includes('--check')) console.log(`the edits to ${files.size} files fit; nothing was changed`); else { for (const [f, t] of files) fs.writeFileSync(path.join(ROOT, f), t); fs.copyFileSync(path.join(HERE, 'offer.webp'), to); console.log(`${files.size} files written and one picture copied`); }
