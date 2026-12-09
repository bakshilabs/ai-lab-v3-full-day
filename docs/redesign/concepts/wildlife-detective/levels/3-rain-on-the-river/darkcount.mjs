// For each picture given: the mean brightness ((red + green + blue) / 3, 0 to 255) of the picture above the band (the top <rows> rows, 530 by
// default) and the share of it darker than 40 (round 2, item 5: no surface darker than 40 of 255 may fill more than 5 per cent of the picture;
// item 7: the ride's mean brightness above the band must be at least 100). The share is of all pixels above the band whose brightness is under 40.
//   NODE_PATH=... node darkcount.mjs <picture.jpg> [<picture.jpg> ...] [--rows 530]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire('/'), { chromium } = require('playwright');
// --dark=N sets the limit of "dark" (40 by default; the ride of The Quiet River uses --dark=60, repairs after the release of 9 December, repair 4)
const args = process.argv.slice(2), ri = args.indexOf('--rows'), ROWS = ri >= 0 ? +args[ri + 1] : 530, files = args.filter((a, i) => !a.startsWith('--') && (ri < 0 || i !== ri + 1));
const DARK = +((args.find((a) => a.startsWith('--dark=')) || '--dark=40').slice(7)) || 40;
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const f of files) { const data = `data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}`;
    const r = await page.evaluate(async ([src, rows, lim]) => { const im = new Image(); im.src = src; await im.decode(); const h = Math.min(rows, im.naturalHeight), c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = h;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, h).data; let dark = 0, sum = 0; const n = c.width * h;
      for (let i = 0; i < d.length; i += 4) { const b = (d[i] + d[i + 1] + d[i + 2]) / 3; sum += b; if (b < lim) dark++; }
      return { w: c.width, h, mean: sum / n, dark: dark / n }; }, [data, ROWS, DARK]);
    console.log(path.basename(f), `${r.w}x${r.h}`, 'mean', r.mean.toFixed(1), `darker than ${DARK}:`, `${(r.dark * 100).toFixed(2)} per cent`); }
} finally { await browser.close(); }
