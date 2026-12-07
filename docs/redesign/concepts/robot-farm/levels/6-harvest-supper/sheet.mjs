// A contact sheet of the pictures in a folder, drawn by the browser: node sheet.mjs <folder> <out.jpg> [prefix] [columns]
// Also used by play.mjs and mouse.mjs: makeSheet(browser, files, out, columns).
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
export async function makeSheet(browser, files, out, cols = 4) {
  const p = await browser.newPage({ viewport: { width: 1600, height: 900 } }); const w = Math.floor((1600 - 10 * (cols + 1)) / cols);
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  await p.setContent(`<style>body{margin:0;background:#20242c;font:600 13px system-ui;color:#eee}main{display:grid;grid-template-columns:repeat(${cols},${w}px);gap:10px;padding:10px}figure{margin:0}img{width:100%;display:block;border-radius:4px}figcaption{padding:3px 0 0}</style><main>${cells}</main>`);
  await p.waitForTimeout(300); const h = await p.evaluate(() => document.querySelector('main').scrollHeight); await p.setViewportSize({ width: 1600, height: h }); await p.screenshot({ path: out, type: 'jpeg', quality: 80, fullPage: true }); await p.close(); }
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const require = createRequire('/'), { chromium } = require('playwright'); const [dir, out, prefix = '', cols = '4'] = process.argv.slice(2);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg') && f.startsWith(prefix) && !f.includes('sheet')).sort().map((f) => path.join(dir, f));
  const b = await chromium.launch(); await makeSheet(b, files, out, +cols); await b.close(); console.log('sheet', out, files.length);
}
