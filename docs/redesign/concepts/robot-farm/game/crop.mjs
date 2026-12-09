// node crop.mjs <in.jpg> <out.jpg> <x> <y> <w> <h> [scale] : a part of a picture, enlarged (default 3 times), to look at small things closely.
// Paths are relative to this folder or absolute. It refuses to overwrite an existing picture. (Proud plan round 2, a builder's helper.)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire('/'), { chromium } = require('playwright');
const HERE = path.dirname(new URL(import.meta.url).pathname), abs = (p) => (path.isAbsolute(p) ? p : path.join(HERE, p));
const [inArg, outArg, x, y, w, h, k = '3'] = process.argv.slice(2); const src = abs(inArg), out = abs(outArg);
if (fs.existsSync(out)) { console.log(`refused: ${out} exists already`); process.exit(1); }
const W = Math.round(+w * +k), H = Math.round(+h * +k);
const browser = await chromium.launch(); const page = await (await browser.newContext({ viewport: { width: W, height: H } })).newPage();
await page.setContent(`<body style="margin:0;overflow:hidden"><div style="width:${W}px;height:${H}px;background:url(data:image/jpeg;base64,${fs.readFileSync(src).toString('base64')}) -${+x * +k}px -${+y * +k}px / auto ${720 * +k}px no-repeat;image-rendering:auto"></div></body>`);
await page.waitForTimeout(300); fs.mkdirSync(path.dirname(out), { recursive: true }); await page.screenshot({ path: out, type: 'jpeg', quality: 90 }); await browser.close(); console.log('crop', out);
