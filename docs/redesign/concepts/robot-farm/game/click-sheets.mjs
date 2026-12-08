// Contact sheets for the pressable-and-clutter revision (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node click-sheets.mjs before
//       copies the pictures of the last whole play (taken before the revision) into pictures/click/before/ and makes one sheet per screen group
//   ... node click-sheets.mjs after
//       the same from pictures/play/ after the revision, into pictures/click/after/
// Each sheet is at most 2400 pixels wide: four pictures of 1280 by 720 shown at 560 by 315, with the file name under each.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
// ... node click-sheets.mjs test   one sheet of every picture in pictures/click/test/ (the single pictures of click-shot.mjs)
const which = process.argv[2] || 'before', PLAY = path.join(here, 'pictures', which === 'test' ? 'click/test' : 'play'), OUT = path.join(here, 'pictures', 'click', which);
fs.mkdirSync(OUT, { recursive: true });
// the screen groups, by the words in the file names of play.mjs
const GROUPS = [
  ['start-and-opening', /^\d+-opening/], ['map', /^\d+-(map|back-map)/], ['1-training-table', /^\d+-table-/], ['2-weed-hunt', /^\d+-(back-)?weeds-/], ['3-crop-doctor', /^\d+-(back-)?doctor-/],
  ['4-water-predictor', /^\d+-water-/], ['5-new-season-harvest', /^\d+-harvest-/], ['6-harvest-supper', /^\d+-supper-(opens|book|good|question)/], ['debrief', /^\d+-supper-debrief/], ['questions', /^\d+-supper-q\d/],
];
const files = fs.readdirSync(PLAY).filter((f) => (which === 'test' ? /^(?!sheet-).*\.jpg$/ : /^\d{3}-.*\.jpg$/).test(f)).sort();
if (which === 'test') GROUPS.splice(0, GROUPS.length, ['all', /./]);
if (which === 'before') for (const f of files) fs.copyFileSync(path.join(PLAY, f), path.join(OUT, f));
const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: 2300, height: 400 } });
for (const [name, re] of GROUPS) {
  const list = files.filter((f) => re.test(f)); if (!list.length) { console.log('no pictures for', name); continue; }
  const cells = list.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(PLAY, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  await pg.setContent(`<html><body style="margin:0;background:#1f2a44;font:600 15px system-ui;color:#fff"><h1 style="margin:10px 14px 0;font-size:22px">${which}: ${name}</h1><div style="display:grid;grid-template-columns:repeat(4,560px);gap:12px;padding:12px">${cells}</div>
    <style>figure{margin:0} img{width:560px;height:315px;display:block} figcaption{padding:4px 2px}</style></body></html>`);
  await pg.waitForTimeout(300);
  const f = path.join(OUT, `sheet-${name}.jpg`); await pg.screenshot({ path: f, type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', f, list.length, 'pictures');
}
await browser.close();
