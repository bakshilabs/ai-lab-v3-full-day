// How much of a picture is pure white: for each picture given, the share of the picture above the band (the top <rows> rows, 530 by default) whose
// red, green and blue are all 250 or more (plan round 1, item 3: no more than 2 per cent of the frame may be pure white).
//   NODE_PATH=... node whitecount.mjs <picture.jpg> [<picture.jpg> ...] [--rows 530]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire('/'), { chromium } = require('playwright');
const args = process.argv.slice(2), ri = args.indexOf('--rows'), ROWS = ri >= 0 ? +args[ri + 1] : 530, files = args.filter((a, i) => !a.startsWith('--') && (ri < 0 || i !== ri + 1));
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const f of files) { const data = `data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}`;
    const r = await page.evaluate(async ([src, rows]) => { const im = new Image(); im.src = src; await im.decode(); const h = Math.min(rows, im.naturalHeight), c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = h;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, h).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] >= 250 && d[i + 1] >= 250 && d[i + 2] >= 250) n++;
      return { w: c.width, h, white: n, share: n / (c.width * h) }; }, [data, ROWS]);
    console.log(path.basename(f), `${r.w}x${r.h}`, 'pure white', r.white, 'pixels,', `${(r.share * 100).toFixed(2)} per cent`); }
} finally { await browser.close(); }
