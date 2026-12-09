// Builder's helper: prints the lines that match a pattern in the files under a folder.
// Usage: node find.mjs <folder-relative-to-power-city> <regex> [flags] [extensions]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [dir = '.', pat = '', flags = '', exts = 'js,mjs,html,css'] = process.argv.slice(2);
const re = new RegExp(pat, flags);
const ok = new Set(exts.split(',').map((e) => '.' + e));
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'pictures' && e.name !== 'node_modules') walk(p); continue; }
    if (!ok.has(path.extname(e.name))) continue;
    const lines = fs.readFileSync(p, 'utf8').split('\n');
    lines.forEach((l, i) => { if (re.test(l)) console.log(`${path.relative(root, p)}:${i + 1}: ${l.trim().slice(0, 220)}`); });
  }
};
walk(path.resolve(root, dir));
