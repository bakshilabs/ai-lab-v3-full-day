// Level 2: single pictures of single page loads, one after another in one browser.
//   node shot.mjs                         every ?at= name at 1280 by 720
//   node shot.mjs ghost,pole --size 1366x768 --name try-2    only these, at another size, in a new folder pictures/shots-<name>-<size>
//   a name may carry more of the address: "building&rec=two"
// Port 9402 (--port to change). Nothing is deleted; use a new --name for each try. A contact sheet (sheet.jpg) is made at the end.
import { serve, open, sheet, arg } from './run.mjs'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), ALL = ['told-1', 'told-2', 'told-3', 'notice-plan', 'price-two', 'price-three', 'price-four', 'saturday-noon', 'result-notice', 'wishes', 'slip-three', 'ghost', 'sign-list', 'sign-birds', 'another', 'big-green', 'six-doors', 'pole', 'five', 'again', 'keep-unhappy', 'building', 'moved-in'];
const names = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2].split(',') : ALL, [w, h] = arg('--size', '1280x720').split('x').map(Number), out = path.join(here, 'pictures', `shots-${arg('--name', 'all')}-${w}`); fs.mkdirSync(out, { recursive: true });
const SECS = { building: 9, 'moved-in': 6, wishes: 5 }, srv = await serve(+arg('--port', 9402)), B = await open(srv, w, h); const files = []; let bad = 0;
for (const n of names) { for (let go = 1; go <= 3; go++) { try { const p = await B.page(`at=${n}`); await p.waitForTimeout(1000 * (+arg('--secs', 0) || SECS[n.split('&')[0]] || 4)); const f = path.join(out, `${n.replace(/[&=]/g, '-')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 120000 }); await p.close(); files.push([f, n]); console.log('picture', f); break; } catch (e) { console.log(`try ${go} of ${n}:`, e.message.split('\n')[0]); if (go === 3) bad++; } } }
await sheet(B, files, path.join(out, 'sheet.jpg'), w, h); console.log('contact sheet', path.join(out, 'sheet.jpg')); console.log(`${files.length} pictures, ${bad} failed, ${B.errors.length} page errors`); await B.close(); srv.close(); process.exit(bad || B.errors.length ? 1 : 0);
