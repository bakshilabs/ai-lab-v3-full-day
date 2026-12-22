// Copies the sentences of one part, word for word, from ../../WORDS-WRITTEN.md into words.js, so that nobody types a sentence twice. Run it again when the writer changes a sentence.
//   node make-words.mjs            writes words.js          node make-words.mjs --check     says whether words.js is still what the written file says
// WD['W1.6'][3] is the fourth form of W1.6 in the order of the written file. Names are NM.N2 and so on.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), text = fs.readFileSync(path.join(here, '../../WORDS-WRITTEN.md'), 'utf8'), PART = 'W1.', NAMES = ['N2', 'N25'], WD = {}, NM = {};
for (const p of text.split(/\n(?=\*\*W[\w.-]+\*\*)/).slice(1)) { const id = p.match(/^\*\*(W[\w.-]+?)\.?\*\*/)[1]; if (!id.startsWith(PART)) continue; const L = p.split('\n#')[0].split('\n').slice(1), quote = L.filter((l) => l.startsWith('> ')).map((l) => l.slice(2).trim()).join(' ');
  WD[id] = quote ? [quote] : L.filter((l) => /^\s*- /.test(l)).map((l) => l.replace(/^\s*- [^:]*: /, '').trim()); }
for (const m of text.matchAll(/^\| (N\d+) \| [^|]* \| ([^|]+) \|/gm)) if (NAMES.includes(m[1])) NM[m[1]] = m[2].trim();
const out = `// Made by make-words.mjs from ../../WORDS-WRITTEN.md. Do not change a sentence here.\nexport const WD = ${JSON.stringify(WD, null, 1)};\nexport const NM = ${JSON.stringify(NM)};\n`, file = path.join(here, 'words.js');
if (process.argv.includes('--check')) { const same = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === out; console.log(same ? 'words.js is as the written file' : 'words.js DIFFERS from the written file'); process.exit(same ? 0 : 1); } fs.writeFileSync(file, out); console.log(Object.keys(WD).length, 'items');
