// a small search tool for the builder: node find.mjs <file relative to wildlife-detective> <word> — prints each line holding the word, with its number
import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url';
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../..');
const [file, ...words] = process.argv.slice(2); const word = words.join(' ');
const lines = fs.readFileSync(path.join(root, file), 'utf8').split('\n');
lines.forEach((l, i) => { if (l.includes(word)) console.log(`${i + 1}: ${l.slice(0, 260)}`); });
