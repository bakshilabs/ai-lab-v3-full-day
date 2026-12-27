// node apply-pending.mjs [--check] [--root=<a copy of the repository>]: makes the edits written in PENDING-EDITS.md, all of them or none. --check only says whether each still fits.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = (process.argv.find((a) => a.startsWith('--root=')) || '').slice(7) || path.resolve(HERE, '../../../..'), files = new Map(); let bad = 0, n = 0;
for (const [, name, old, now] of fs.readFileSync(path.join(HERE, 'PENDING-EDITS.md'), 'utf8').matchAll(/^## Edit \d+: `([^`]+)`$[\s\S]*?^Old:\n\n~~~js\n([\s\S]*?)\n~~~\n\nNew:\n\n~~~js\n([\s\S]*?)\n~~~$/gm)) {
  n++; const file = path.join(ROOT, name), text = files.get(file) ?? fs.readFileSync(file, 'utf8'), times = text.split(old).length - 1;
  if (times !== 1) { bad++; console.log(`FAIL edit ${n}, ${name}: the old text is there ${times} times${text.includes(now) ? ' (the new text is already there)' : ''}`); continue; }
  files.set(file, text.replace(old, () => now)); console.log(`ok   edit ${n}, ${name}`); }
if (!n || bad) { console.log('nothing was changed'); process.exit(1); }
if (process.argv.includes('--check')) console.log(`${n} edits fit; nothing was changed`); else { for (const [f, t] of files) fs.writeFileSync(f, t); console.log(`${n} edits made in ${files.size} files`); }
