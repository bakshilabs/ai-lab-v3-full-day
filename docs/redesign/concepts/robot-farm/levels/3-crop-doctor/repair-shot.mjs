// Test pictures for the repair after the independent review: pictures/repairs-review/shots/<name>.jpg, with the leaf's size on the screen.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this file> '<json list of {name, at, size, glass, wait}>'
import fs from 'fs'; import path from 'path';
import { chromium, here, serve, URL0, sleep } from './tools/common.mjs';
const list = JSON.parse(process.argv[2]), out = path.join(here, 'pictures', 'repairs-review', 'shots'); fs.mkdirSync(out, { recursive: true });
const srv = await serve(), b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
for (const v of list) { const [W, H] = (v.size || '1280x720').split('x').map(Number); const p = await b.newPage({ viewport: { width: W, height: H } }); p.on('pageerror', (e) => console.log('ERR', v.name, e.message));
  try { await p.goto(`${URL0}${v.at ? `?at=${v.at}` : ''}${v.acts ? `&acts=${encodeURIComponent(JSON.stringify(v.acts))}` : ''}`); await p.waitForFunction(() => window.farm && window.farm.mode, null, { timeout: 60000 }); await sleep(v.wait || 4500);
    if (v.glass) { const t = await p.evaluate(() => window.farm.targets()); if (t.leaf) await p.mouse.move(t.leaf[0] + v.glass[0], t.leaf[1] + v.glass[1], { steps: 8 }); await sleep(500); }
    if (v.click) { const t = await p.evaluate(() => window.farm.targets()); for (const k of v.click) { const q = t[k]; if (q) { await p.mouse.move(q[0], q[1], { steps: 6 }); await p.mouse.down(); await p.mouse.up(); await sleep(1500); } else console.log(v.name, 'no target', k); } }
    await p.screenshot({ path: path.join(out, `${v.name}.jpg`), type: 'jpeg', quality: 85 });
    console.log(v.name, JSON.stringify(await p.evaluate(() => ({ mode: window.farm.mode(), m: window.farm.measure() && { leaf: window.farm.measure().leaf, fern: window.farm.measure().fern, joeHead: window.farm.measure().joeHead } })))); }
  catch (e) { console.log(v.name, 'FAILED', e.message.split('\n')[0]); }
  await p.close(); }
await b.close(); srv.close();
