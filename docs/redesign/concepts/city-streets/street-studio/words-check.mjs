// node words-check.mjs: every word of the studio against its source. It fails while a word is missing or differs by one letter.
import fs from 'node:fs'; import { WRITTEN, OLD } from './words.js';
const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8'), src = read('../game/PART-2-WORDS-WRITTEN.md'), part = read('../redesign-the-street/part.js'), used = read('./studio.js'); let bad = 0;
const fail = (t) => { bad++; console.log(`FAIL ${t}`); }, given = new Map([...src.matchAll(/^\*\*([A-Z]\d?-[\w-]+)\.\*\*.*\n> (.+)$/gm)].map((m) => [m[1], m[2].trim()]));
for (const [id, t] of Object.entries(WRITTEN)) if (!t.trim()) fail(`${id} is empty`); else if (given.get(id) !== t) fail(`${id} is not the writer's: "${t}" and "${given.get(id)}"`);
for (const id of given.keys()) if (id.startsWith('C-') && !(id in WRITTEN)) fail(`${id} was written and is not in words.js`);
for (const m of used.matchAll(/'((?:C|R)-[a-z-]+[a-z])'/g)) if (!(m[1] in WRITTEN)) fail(`${m[1]} is used by studio.js and is not in words.js`);
for (const t of [...Object.values(OLD.name), ...Object.values(OLD.short), OLD.hintNoStop, ...OLD.colours, '1 left', '${n} left']) if (!part.includes(t)) fail(`"${t}" is not in redesign-the-street/part.js`);
console.log(bad ? `${bad} faults` : `${Object.keys(WRITTEN).length} written words and the existing ones agree with their sources`); process.exit(bad ? 1 : 0);
