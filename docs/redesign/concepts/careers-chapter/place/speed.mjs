// speed.mjs: how long one picture of a place takes, and how soon the place is ready (section 4.3 of the brief).
//   node <this file> place=<folder> [state=…] [camera=…] [scene=<script>] [port=7300]
// The limits: 4 milliseconds for one picture at 1366 by 768 on the Mac's graphics card; ready within 2 seconds from the Mac's own disk and within
// 8 seconds at 20 megabits a second. This is a stand-in for a classroom laptop and not a proof.
import { open, words } from './open.mjs';

const size = { wide: 1366, high: 768 };
const one = await open({ ...words, ...size });
const card = await one.page.evaluate(() => {
  const gl = window.kit.stage.renderer.getContext();
  const more = gl.getExtension('WEBGL_debug_renderer_info');
  return more ? gl.getParameter(more.UNMASKED_RENDERER_WEBGL) : 'not said';
});
console.log(`drawn by: ${card}`);
const ms = await one.page.evaluate(() => window.kit.speed());
const told = await one.page.evaluate(() => ({ ready: window.kit.ms, ...window.kit.count(), calls: window.kit.stage.renderer.info.render.calls }));
console.log(`one picture at 1366 by 768: ${ms.toFixed(2)} ms (limit 4) ${ms <= 4 ? 'good' : 'OVER'}`);
console.log(`ready from the disk: ${(told.ready / 1000).toFixed(2)} s (limit 2) ${told.ready <= 2000 ? 'good' : 'OVER'}`);
console.log(`triangles in the scene ${told.triangles} (limit 350000); pieces ${told.pieces} (limit 150)`);
await one.close();

const slow = await open({ ...words, ...size, mbit: 20 });
const ready = await slow.page.evaluate(() => window.kit.ms);
console.log(`ready at 20 megabits a second: ${(ready / 1000).toFixed(2)} s (limit 8) ${ready <= 8000 ? 'good' : 'OVER'}`);
await slow.close();
