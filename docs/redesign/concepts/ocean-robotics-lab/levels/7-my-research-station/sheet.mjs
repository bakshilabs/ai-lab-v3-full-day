// sheet.mjs: one contact sheet of the pictures that mouse.mjs took, in order.     node sheet.mjs [--in=stand-in]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { browser, sheet } from '../../../careers-chapter/shell/serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const from = (process.argv.find((a) => a.startsWith('--in=')) || '--in=stand-in').split('=')[1];
const folder = path.join(here, 'pictures', from);
const list = fs.readdirSync(folder).filter((f) => /^\d+-.*\.jpg$/.test(f)).sort((a, b) => parseInt(a) - parseInt(b));
const b = await browser();
const out = path.join(folder, 'sheet.jpg');
await sheet(b, list.map((f) => ({ name: f.replace('.jpg', ''), pic: fs.readFileSync(path.join(folder, f)) })), out, { cols: 2, wide: 760 });
await b.close();
console.log(list.length, 'pictures in', out, `${(fs.statSync(out).size / 1e6).toFixed(2)} MB`);
