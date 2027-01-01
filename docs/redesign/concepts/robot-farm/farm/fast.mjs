// For the play scripts only, on a machine without a graphics card: with FAST=1 the big 3D picture is drawn only while a picture is being taken. Everything else (time, words, buttons, the
// mouse) runs as always. Without FAST nothing is changed. PLAY_PICS=<folder> sends a script's pictures to another folder, so that the kept ones are not replaced.
export async function fast(page) { if (!process.env.FAST) return page;
  await page.addInitScript(() => { window.__draw = false; const P = WebGL2RenderingContext.prototype; for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) { const was = P[k]; P[k] = function (...a) { if (window.__draw) return was.apply(this, a); }; } });
  const was = page.screenshot.bind(page); page.screenshot = async (o) => { const set = (v) => page.evaluate((x) => { window.__draw = x; return x ? new Promise((ok) => { let n = 3; const go = () => (--n ? requestAnimationFrame(go) : ok()); requestAnimationFrame(go); }) : null; }, v).catch(() => {}); await set(true); try { return await was({ timeout: 180000, ...o }); } finally { await set(false); } };
  return page; }
export const picsOr = (dir) => process.env.PLAY_PICS || dir;
