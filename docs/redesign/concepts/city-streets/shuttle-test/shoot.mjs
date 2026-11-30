// Saves the six posed pictures as pictures/01.jpg to 06.jpg, each exactly 1280 by 720, with the pre-installed Playwright Chromium.
// It needs a local server on port 8805 that serves docs/redesign, for example:  cd docs/redesign && python3 -m http.server 8805
// Run it from this folder with:  node shoot.mjs        (node shoot.mjs 3 saves only picture 3; a second word is another folder to save into)
import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire('/')('playwright'), only = +process.argv[2] || 0, out = process.argv[3] || 'pictures'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (let n = 1; n <= 6; n++) { if (only && n !== only) continue; const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('CON', m.text()); });
  await p.goto(`http://localhost:8805/concepts/city-streets/shuttle-test/scenes.html?s=${n}&fx=on`); await p.waitForFunction(() => window.shuttleScene, null, { timeout: 120000 }); await p.waitForTimeout(6000);
  const f = `${out}/${String(n).padStart(2, '0')}.jpg`; let q = 86; do { await p.screenshot({ path: f, type: 'jpeg', quality: q, timeout: 180000 }); q -= 6; } while (fs.statSync(f).size > 250000 && q > 40);
  console.log(f, Math.round(fs.statSync(f).size / 1024), 'KB'); await p.close(); }
await b.close();
