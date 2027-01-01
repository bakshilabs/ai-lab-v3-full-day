// shoot.mjs: one browser picture of a place from a named camera.
//   node <this file> place=<folder> out=<file.jpg or .png> [state=night] [camera=main] [scene=<script>] [sharp=2] [port=7300]
// sharp=2 gives a picture 2560 wide, to set beside a still from shot.py.
import { open, picture, words } from './open.mjs';

const { page, errors, close } = await open({ ...words, sharp: Number(words.sharp || 1) });
await picture(page, words.out);
const told = await page.evaluate(() => ({ ms: Math.round(window.kit.ms), ...window.kit.count() }));
console.log(`${words.out}\nready in ${told.ms} ms; ${told.triangles} triangles in ${told.pieces} pieces, ${told.patches} soft patches`);
if (errors.length) {
  console.log(`ERRORS\n${errors.join('\n')}`);
  process.exitCode = 1;
}
await close();
