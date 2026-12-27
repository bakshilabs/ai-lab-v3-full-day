// node ready.mjs [--check]: writes ../rewards-ready.js, the list of the missions whose pictures the Passport can show. A mission is in it when its rewards-data.js and its two small pictures
// (game/rewards/postcard-s.jpg and cover-s.jpg) are there. Run it after a game's rewards have been added. With --check nothing is written, and it fails when the list is out of date.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { MISSIONS } from '../catalogue.js';
const HERE = path.dirname(fileURLToPath(import.meta.url)), C = path.resolve(HERE, '../..'), FILE = path.join(HERE, '../rewards-ready.js'), has = (f) => fs.existsSync(path.join(C, f));
const missing = (m) => [m.data, ...['postcard-s.jpg', 'cover-s.jpg'].map((f) => `${path.dirname(m.data)}/rewards/${f}`)].filter((f) => !has(f)), ready = MISSIONS.filter((m) => !missing(m).length).map((m) => m.id);
const text = `// Written by passport/ready.mjs, never by hand: the missions whose rewards-data.js, postcard-s.jpg and cover-s.jpg are there, so that the Passport asks for no missing file\nexport const READY = ${JSON.stringify(ready).replace(/"/g, "'").replace(/,/g, ', ')};\n`;
const same = fs.existsSync(FILE) && fs.readFileSync(FILE, 'utf8') === text; if (process.argv.includes('--check')) { console.log(same ? 'ready.mjs passes: the list is up to date' : 'ready.mjs FAILS: run "node passport/ready.mjs"'); } else if (!same) fs.writeFileSync(FILE, text);
console.log(`${ready.length} of ${MISSIONS.length} missions are ready for the Passport: ${ready.join(', ') || 'none'}`); for (const m of MISSIONS) if (missing(m).length) console.log(`  not ready: ${m.id}, without ${missing(m).join(', ')}`);
process.exit(process.argv.includes('--check') && !same ? 1 : 0);
