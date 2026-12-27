// The closing: single pictures of single page loads, one after another in one browser.
//   node shot.mjs                         every ?at= name at 1280 by 720
//   node shot.mjs result,walk --size 1366x768 --name try-2    only these, at another size, in a new folder pictures/shots-<name>-<size>
//   a name may carry more of the address: "painting&rec=two"
// Port 9407 (--port to change). Nothing is deleted; use a new --name for each try. A contact sheet (sheet.jpg) is made at the end.
import { serve, open, sheet, arg } from './run.mjs'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), ALL = ['gather', 'photo', 'then-and-now', 'debrief', 'debrief-page-2', 'showed-goal', 'showed-fix', 'showed-wait', 'q1', 'q1-other', 'q1-shown', 'q2', 'q2-shown', 'q3-door1', 'q3-door2', 'q3-door3', 'q3-square', 'reward-postcard', 'reward-badge', 'reward-stamp', 'reward-fact', 'reward-no-stamp', 'goodbye'];
const names = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2].split(',') : ALL, [w, h] = arg('--size', '1280x720').split('x').map(Number), out = path.join(here, 'pictures', `shots-${arg('--name', 'all')}-${w}`); fs.mkdirSync(out, { recursive: true });
const SECS = {}, srv = await serve(+arg('--port', 9407)), B = await open(srv, w, h); const files = []; let bad = 0;
for (const n of names) { for (let go = 1; go <= 3; go++) { try { const p = await B.page(`at=${n}&fx=on`); await p.waitForTimeout(1000 * (+arg('--secs', 0) || SECS[n.split('&')[0]] || 4)); const f = path.join(out, `${n.replace(/[&=]/g, '-')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 120000 }); await p.close(); files.push([f, n]); console.log('picture', f); break; } catch (e) { console.log(`try ${go} of ${n}:`, e.message.split('\n')[0]); if (go === 3) bad++; } } }
await sheet(B, files, path.join(out, 'sheet.jpg'), w, h); console.log('contact sheet', path.join(out, 'sheet.jpg')); console.log(`${files.length} pictures, ${bad} failed, ${B.errors.length} page errors`); await B.close(); srv.close(); process.exit(bad || B.errors.length ? 1 : 0);
