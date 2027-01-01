// folk-export.mjs: writes the people of a scene as they stand on the page, so that shot.py can stand the same people in a Cycles still.
//   node <this file> place=<folder> scene=<script> out=<people.json> [state=…] [seconds=2] [port=7300]
// The scene script gives back its people as a table of names (see proof/lantern/scene.js).
import { writeFile } from 'node:fs/promises';
import { open, words } from './open.mjs';

const { page, errors, close } = await open(words);
await page.waitForTimeout(Number(words.seconds || 2) * 1000);
const people = await page.evaluate(() => Object.fromEntries(
  Object.entries(window.kit.people).filter(([, p]) => p && p.boxes).map(([name, p]) => [name, p.boxes()]),
));
await writeFile(words.out, JSON.stringify(people));
console.log(`${words.out}: ${Object.entries(people).map(([name, boxes]) => `${name}, ${boxes.length} boxes`).join('; ')}`);
if (errors.length) {
  console.log(`ERRORS\n${errors.join('\n')}`);
}
await close();
