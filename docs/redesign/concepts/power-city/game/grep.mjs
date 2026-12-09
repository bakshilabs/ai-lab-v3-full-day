// A small read-only search for the builders: node grep.mjs <regex> <dir-or-file> [<ext>]
// Prints file:line: text for every line that matches. It changes nothing.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const [re, root, ext = '.js,.css,.html,.mjs'] = process.argv.slice(2);
const rx = new RegExp(re), exts = ext.split(',');
const walk = (p) => { const st = statSync(p); if (st.isDirectory()) { for (const n of readdirSync(p)) { if (n === 'node_modules' || n === 'pictures') continue; walk(join(p, n)); } return; }
  if (!exts.some((e) => p.endsWith(e))) return; const lines = readFileSync(p, 'utf8').split('\n');
  lines.forEach((l, i) => { if (rx.test(l)) console.log(`${p}:${i + 1}: ${l.length > 260 ? l.slice(0, 260) + ' …' : l}`); }); };
walk(root);
