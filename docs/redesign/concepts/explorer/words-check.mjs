// node words-check.mjs: fails while a word of the shared Explorer code is missing, holds a bracket or an id, breaks a word rule, or is asked for by code but not listed in words.js.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { WORDS, MISSING, IDS } from './words.js'; import { WRITTEN } from './words-written.js'; import { CATALOGUE } from './catalogue.js';
const HERE = path.dirname(fileURLToPath(import.meta.url)), bad = [];
for (const id of MISSING) bad.push(`${id} is not written yet`);
for (const id of Object.keys(WRITTEN)) if (!IDS.includes(id)) bad.push(`words-written.js holds ${id}, which words.js does not know`);
{ const page = Object.fromEntries([...fs.readFileSync(path.join(HERE, 'WORDS-WRITTEN.md'), 'utf8').matchAll(/^\*\*(W-[\w-]+)\.\*\*[^\n]*\n> (.+)$/gm)].map((m) => [m[1], m[2]])); for (const id of new Set([...Object.keys(page), ...Object.keys(WRITTEN)])) if (page[id] !== WRITTEN[id]) bad.push(`${id} is not the same in words-written.js as in WORDS-WRITTEN.md`); }
for (const [id, t] of Object.entries(WORDS)) { if (/[[\]]|W-[a-z]|placeholder/i.test(t)) bad.push(`${id} shows a bracket, an id or a stand-in: ${t}`); if (/\b(swipe|points?|locked|score)\b/i.test(t)) bad.push(`${id} uses a word that the plan rules out: ${t}`); }
for (const m of CATALOGUE) for (const id of [m.concept, m.nameWord]) if (id && !IDS.includes(id)) bad.push(`catalogue.js asks for ${id}, which words.js does not know`);
for (const dir of [HERE, path.join(HERE, '../start-here')]) if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (f.endsWith('.js') && f !== 'words.js' && f !== 'words-written.js') {
  const code = fs.readFileSync(path.join(dir, f), 'utf8').replace(/^\s*\/\/.*$/gm, ''); for (const [, id] of code.matchAll(/['"`](W-[a-z0-9-]*[a-z0-9])['"`]/g)) if (!IDS.includes(id)) bad.push(`${f} asks for ${id}, which words.js does not know`); }
for (const b of bad) console.log(`FAIL ${b}`); console.log(bad.length ? `words-check: ${bad.length} things to put right, ${MISSING.length} of them words that the writer has not written` : 'words-check passes'); process.exit(bad.length ? 1 : 0);
