// A quick strip of the play break: opens the level, goes straight to the play break with the far hill (window.trial.choose), and saves twelve frames
// a third of a second apart (as near as the slow recording machine allows) into <out folder>.   node strip-break.mjs <out folder> [plan]
import { openLevel } from './record.mjs'; import fs from 'fs';
const [out = 'pictures/strip-land', plan = 2] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const r = await openLevel({ page: 'index.html', out: null, width: 1280, height: 720 });
await r.p.evaluate((i) => window.trial.choose(i), +plan); await r.until(() => !!document.querySelector('#tray .tok')); await r.p.waitForTimeout(6000); await r.p.mouse.move(5, 5);
const t0 = Date.now(); for (let k = 0; k < 12; k++) { const t = Date.now(); await r.p.screenshot({ path: `${out}/${String(k + 1).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 85 }); const dt = Date.now() - t; if (dt < 333) await r.p.waitForTimeout(333 - dt); }
console.log('twelve frames in', ((Date.now() - t0) / 1000).toFixed(1), 's'); await r.close(); process.exit(0);
