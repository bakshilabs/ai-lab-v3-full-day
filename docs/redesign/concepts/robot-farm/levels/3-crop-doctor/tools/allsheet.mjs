// One contact sheet of the level's key moments, from the pictures play.mjs and mouse.mjs already made. Writes pictures/sheet.jpg.
import path from 'path';
import { chromium, here, sheet } from './common.mjs';
const p = (f) => path.join(here, 'pictures', f);
const files = ['play/01-opens-on-A.jpg', 'play/02-glass-over-A.jpg', 'play/05-D-not-sure-joe.jpg', 'play/16-C-match-card.jpg', 'play/17-E-underside.jpg', 'play/08-days-3600.jpg',
  'play/11-result-1.jpg', 'play/12-card-A.jpg', 'play/20-result-2.jpg', 'play/23-two-pages.jpg', 'play/24-row2-2700.jpg', 'play/27-fern-asks.jpg',
  'play/28-small-F.jpg', 'play/30-end.jpg', 'mouse/1024x768/01-careful-open.jpg', 'mouse/1280x680/08-careful-asks.jpg'].map(p);
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
await sheet(browser, files, p('sheet.jpg'), 'Crop Doctor, the level in sixteen pictures');
// the mouse sheet: every picture of the five parts of mouse.mjs (they run one part per command, so each stays under nine minutes)
import fs from 'fs';
const md = p('mouse'), mfiles = [];
for (const sub of ['1280x720', '1024x768', '1280x680']) { const d = path.join(md, sub); if (fs.existsSync(d)) for (const f of fs.readdirSync(d).sort()) if (f.endsWith('.jpg')) mfiles.push(path.join(d, f)); }
await sheet(browser, mfiles, path.join(md, 'sheet.jpg'), 'Crop Doctor, mouse.mjs: careful, careless, middle, hover and sizes');
await browser.close(); console.log('written', p('sheet.jpg'), 'and', path.join(md, 'sheet.jpg'), mfiles.length);
