// Joins pictures into one sheet with Chromium (no other tools).
//   node sheet.mjs strip <folder of frames> <out.jpg> [crop x,y,w,h] [seconds between frames]   twelve frames in a grid of four, each labelled with its time
//   node sheet.mjs pairs <before folder> <after folder> <out.jpg>                                each screen before beside after, in the order of the after run
//   node sheet.mjs grid <folder> <out.jpg>                                                       every picture of one run, four across
// Sheets are at most 2400 pixels wide.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire('/')('playwright'); const [mode, ...a] = process.argv.slice(2);
const img = (f) => `data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}`, list = (d) => fs.readdirSync(d).filter((f) => f.endsWith('.jpg')).sort();
const name = (f) => f.replace(/^\d+-/, '').replace(/\.jpg$/, '');
let html = '', width = 2400; const cell = (src, label, w, crop) => { const [cx, cy, cw, ch] = crop || [0, 0, 1280, 720], k = w / cw; return `<div class="c" style="width:${w}px;height:${Math.round(ch * k)}px"><img src="${src}" style="left:${-cx * k}px;top:${-cy * k}px;width:${1280 * k}px">${label ? `<b>${label}</b>` : ''}</div>`; };
if (mode === 'strip') { const [dir, out, crop, gap = '0.333'] = a, c = crop ? crop.split(',').map(Number) : null, f = list(dir); html = `<div class="g" style="grid-template-columns:repeat(4,594px)">${f.map((x, k) => cell(img(path.join(dir, x)), `frame ${k + 1}, about ${(k * gap).toFixed(1)} s`, 594, c)).join('')}</div>`; a.out = out; }
if (mode === 'pairs') { const [bd, ad, out] = a, bf = list(bd), af = list(ad); const byName = Object.fromEntries(bf.map((f) => [name(f), f]));
  html = `<div class="g" style="grid-template-columns:repeat(2,582px) 20px repeat(2,582px)">${af.map((f, k) => { const b = byName[name(f)]; return `${b ? cell(img(path.join(bd, b)), `before: ${name(f)}`, 582) : `<div class="c" style="width:582px;height:327px;background:#444"><b>before: no such screen</b></div>`}${cell(img(path.join(ad, f)), `after: ${name(f)}`, 582)}${k % 2 === 0 ? '<i></i>' : ''}`; }).join('')}</div>`; a.out = out; }
if (mode === 'grid') { const [dir, out] = a; html = `<div class="g" style="grid-template-columns:repeat(4,594px)">${list(dir).map((f) => cell(img(path.join(dir, f)), name(f), 594)).join('')}</div>`; a.out = out; }
const out = mode === 'strip' ? a[1] : mode === 'pairs' ? a[2] : a[1];
const b = await chromium.launch(), p = await b.newPage({ viewport: { width, height: 600 } });
await p.setContent(`<style>body{margin:0;background:#222;width:${width}px}.g{display:grid;gap:8px;padding:8px;justify-content:center}.c{position:relative;overflow:hidden}.c img{position:absolute}.c b{position:absolute;left:6px;top:6px;font:700 15px sans-serif;color:#fff;background:#000b;padding:2px 7px;border-radius:4px}</style>${html}`);
await p.waitForTimeout(500); await p.screenshot({ path: out, type: 'jpeg', quality: 78, fullPage: true }); await b.close(); console.log('saved', out);
