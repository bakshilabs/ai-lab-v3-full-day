// Builder's helper: lists the files in a folder (relative to power-city), with their sizes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const d = path.resolve(root, process.argv[2] || '.');
for (const e of fs.readdirSync(d, { withFileTypes: true })) console.log(e.isDirectory() ? e.name + '/' : `${e.name}  ${fs.statSync(path.join(d, e.name)).size}`);
