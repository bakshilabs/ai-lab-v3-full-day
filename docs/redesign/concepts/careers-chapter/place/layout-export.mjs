// layout-export.mjs: writes a game's layout.js as layout.json, so that Blender reads the same positions as the game's own code.
//   node <this file> from=<full path of layout.js> out=<full path of layout.json>
// Everything that layout.js exports is written, except functions. A function that gives a position cannot be read by Blender: the game exports its result as well.
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const words = Object.fromEntries(process.argv.slice(2).map((w) => w.split(/=(.*)/s).slice(0, 2)));
const made = await import(pathToFileURL(words.from).href);

/** A value as plain data. */
function plain(v) {
  if (typeof v === 'function') {
    return undefined;
  }
  if (v instanceof Set || ArrayBuffer.isView(v)) {
    return Array.from(v);
  }
  if (v instanceof Map) {
    return Object.fromEntries(Array.from(v, ([k, q]) => [k, plain(q)]));
  }
  if (Array.isArray(v)) {
    return v.map(plain);
  }
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, q]) => [k, plain(q)]).filter(([, q]) => q !== undefined));
  }
  return v;
}

const all = plain({ ...made });
const left = Object.keys(made).filter((k) => typeof made[k] === 'function');
await writeFile(words.out, `${JSON.stringify(all, null, 1)}\n`);
console.log(`${words.out}: ${Object.keys(all).join(', ')}`);
if (left.length) {
  console.log(`left out, because they are functions: ${left.join(', ')}`);
}
