// Proves the engagement round of Pilot Licence (SR-1, SR-2, SR-3 and its music) with the real mouse: pictures in pictures/engage/, one printed line for each check.
//   node engage.mjs [--old <folder>] [--calm] [--only high,low,heavy] [--port 7440]      see ../../game/engage-kit.mjs
import path from 'path'; import { fileURLToPath } from 'url'; import { lab, steerTo, want, OLD, CALM } from '../../game/engage-kit.mjs';
const L = await lab(path.dirname(fileURLToPath(import.meta.url))), READY = () => window.sky && window.sky.firstAt && window.sky.step, pre = CALM ? 'calm-' : '';
const press = async (p, words) => { const b = p.locator(`button:text-is("${words}")`).first(); await b.waitFor({ state: 'visible' }); const q = await b.boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await p.mouse.down(); await p.mouse.up(); };
const state = (p) => p.evaluate(() => window.sky.state());
// flies through the points; at(st) may take a picture; held(st) says whether the mouse button is held
async function fly(p, pts, { at = null, held = () => false } = {}) { await p.until(() => window.sky.state().phase === 'fly'); let i = 0, down = false;
  for (let n = 0; n < 1500; n++) { const st = await state(p); if (st.phase !== 'fly') break; while (i < pts.length - 1 && Math.hypot(pts[i][0] - st.x, pts[i][2] - st.z) < 8) i++; const h = held(st, i); if (h !== down) { down = h; if (h) await p.mouse.down(); else await p.mouse.up(); }
    await p.mouse.move(...steerTo(st, pts[i])); if (at) await at(st, i); await p.go(100, 100); } if (down) await p.mouse.up(); }
// comes down with the real button: gentle keeps the fall near 1.2 a second
async function land(p, gentle) { await p.until(() => window.sky.state().phase === 'down'); const b = await p.locator('.hold').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); let down = false;
  for (let n = 0; n < 900; n++) { const st = await state(p); if (st.phase !== 'down') break; const w = gentle ? st.vy < 1.2 : true; if (w !== down) { down = w; if (w) await p.mouse.down(); else await p.mouse.up(); } await p.go(50); } if (down) await p.mouse.up(); }
const flights = async (p, label) => { const f = await p.evaluate(() => window.sky.flights()); L.say(`record ${label}:`, JSON.stringify(f)); return f; };
const card = async (p, label) => L.say(`report ${label}:`, await p.evaluate(() => { const c = document.querySelector('#repCard .paper') || document.querySelector('.tray .paper'); return c ? c.innerText.replace(/\s+/g, ' ').trim() : 'none'; }), '| record', await p.evaluate(() => localStorage.getItem('skyroutes.v1')));

if (want('high')) { const p = await L.open('levels/1-pilot-licence/index.html?fx=on', { ready: READY }); await p.go(3000, 100); await press(p, 'Take off'); let shot = 0;
  await fly(p, [[20, 20, -9], [16, 30, -30], [-9, 32, -32], [-40, 20, -33], [-57, 18, -33]], { at: async (st) => { if (!OLD && shot < 2 && Math.abs(st.rate) > 1.1 && st.y > 9 && Math.abs((await p.evaluate(() => window.sky.weight())).roll) > 11) { shot++; await p.snap(`${pre}SR-1-${shot === 1 ? 'a' : 'b'}`); L.say('   ', JSON.stringify(await p.evaluate(() => window.sky.weight && window.sky.weight()))); await p.go(300, 100); } } });
  await p.until(() => window.sky.state().phase === 'down'); await land(p, true); await p.go(100); if (!OLD) await p.three(`${pre}SR-3-gentle`, 600); await p.until(() => window.sky.step === 'report1'); await p.go(2500, 100); await flights(p, 'high flight'); await card(p, 'high flight'); await p.close(); }
if (want('low')) { const p = await L.open('levels/1-pilot-licence/index.html?fx=on', { ready: READY }); await p.go(3000, 100); await press(p, 'Take off'); let k = 0, got = {}; 
  const LOW = [[28, 9, -18], [36, 5, -30], [48, 4, -31], [40, 6, -42], [24, 9, -30], [4, 6, -16], [-2, 5, -14], [-6, 8, -14], [9, 14, -22], [14, 9, 6], [18, 4, 15], [10, 4, 24], [0, 5, 27], [-14, 8, 26], [-30, 9, 10], [-30, 12, -20], [-40, 14, -33], [-57, 16, -33]];
  await fly(p, LOW, { held: (st, i) => i === 14, at: async (st) => { k++; if (OLD) return; const w = await p.evaluate(() => window.sky.weight && window.sky.weight()); if (!w) return;
    for (const [name, on] of [['ground', w.over === 'ground'], ['lake', w.over === 'water'], ['tree', w.tree]]) if (on && !got[name]) { got[name] = 1; L.say(`   ${name} at ${st.x.toFixed(1)}, ${st.y.toFixed(1)}, ${st.z.toFixed(1)}`, JSON.stringify(w)); await p.go(150); await p.three(`${pre}SR-2-${name}`, 0); }
    if (st.phase === 'fly' && w.pitch < -1 && !got.brake) { got.brake = 1; L.say('   braking', JSON.stringify(w)); await p.snap(`${pre}SR-1-brake`); } } });
  await land(p, false); await p.go(60); if (!OLD) await p.three(`${pre}SR-3-heavy`, 900); await p.until(() => window.sky.step === 'report1'); await p.go(2500, 100); await flights(p, 'low flight'); await card(p, 'low flight'); L.say('   shown on the way:', Object.keys(got).join(' ')); await p.close(); }
await L.close();
