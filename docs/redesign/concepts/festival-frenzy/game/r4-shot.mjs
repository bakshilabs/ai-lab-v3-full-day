// A single test picture of one page (round 4). NODE_PATH=$(npm root -g) node <this file> <out.jpg> <address under docs/redesign, with its query> [WxH] [wait in ms] [--when <js that must become true first>] [--steps <file of [[js, wait ms], ...]>] [--eval <js to print>] [--seed <file of localStorage values>]
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path';
const require = createRequire('/'), { chromium } = require('playwright'), root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => srv.listen(0, res)); const PORT = srv.address().port;
const [out, url, size = '1280x720', waitms = '7000'] = process.argv.slice(2); const [W, H] = size.split('x').map(Number);
const ei = process.argv.indexOf('--eval'), js = ei > 0 ? process.argv[ei + 1] : null;
const si = process.argv.indexOf('--seed'), seed = si > 0 ? JSON.parse(fs.readFileSync(process.argv[si + 1], 'utf8')) : null;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } });
if (seed) await ctx.addInitScript((sd) => { try { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(sd)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) {} }, seed);
const p = await ctx.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message));
const wi = process.argv.indexOf('--when'); await p.goto(`http://localhost:${PORT}/${url}`); if (wi > 0) await p.waitForFunction(process.argv[wi + 1], null, { timeout: 120000, polling: 50 }); await p.waitForTimeout(+waitms);
const sti = process.argv.indexOf('--steps'); if (sti > 0) for (const [code, ms] of JSON.parse(fs.readFileSync(process.argv[sti + 1], 'utf8'))) { console.log('step', JSON.stringify(await p.evaluate(code))); await p.waitForTimeout(ms); }
if (js) console.log(JSON.stringify(await p.evaluate(js)));
await p.screenshot({ path: out, type: 'jpeg', quality: 86 }); console.log('saved', out);
await b.close(); srv.close();
