// For checking only: finds which object of the closing's towns view draws something in one small part of the picture, by hiding the scene's objects
// one at a time and seeing whether that part changes. Port 8838.  node probe.mjs "<level path and query>" x y w h
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'); const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); }); });
await new Promise((go) => server.listen(8838, go));
const [url, x, y, w, h] = process.argv.slice(2); const clip = { x: +x, y: +y, width: +w, height: +h };
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
try { const pg = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await pg.goto(`http://localhost:8838${url}`); await pg.waitForTimeout(9000);
  // the level's scene is reached through the kit's stage module; each object gets a path name such as 3/1/0
  await pg.evaluate(async () => { const st = await import('/concepts/level-kit/stage.js'); window.__sc = st.cur.scene; });
  // the number of near-white pixels in the part: the thing looked for is a thin bright line
  const shotOf = async () => { const b64 = (await pg.screenshot({ clip, type: 'png' })).toString('base64');
    return pg.evaluate(async (s) => { const im = new Image(); im.src = `data:image/png;base64,${s}`; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 225 && d[i + 1] > 225 && d[i + 2] > 225) n++; return n; }, b64); };
  console.log('bright pixels at the start:', await shotOf());
  console.log(await pg.evaluate(() => window.__sc.children.slice(0, 8).map((c, i) => `${i} ${c.type} ${c.geometry ? c.geometry.type + ' r' + (c.geometry.parameters || {}).radius : ''} ${c.material && c.material.uniforms ? Object.keys(c.material.uniforms).join(',') : ''} ${c.material && c.material.fragmentShader ? c.material.fragmentShader.slice(0, 900).replace(/\s+/g, ' ') : ''}`).join('\n')));
  // the sky dome's own parts, one at a time
  for (const u of ['uStars', 'uSunUp', 'uCloud', 'uFlash']) { const was = await pg.evaluate((k) => { const m = window.__sc.children.find((c) => c.material && c.material.uniforms && c.material.uniforms[k]); if (!m) return null; const v = m.material.uniforms[k].value; m.material.uniforms[k].value = 0; return v; }, u);
    await pg.waitForTimeout(300); console.log(`with ${u} 0 (was ${was}):`, await shotOf()); await pg.evaluate(([k, v]) => { const m = window.__sc.children.find((c) => c.material && c.material.uniforms && c.material.uniforms[k]); if (m) m.material.uniforms[k].value = v; }, [u, was]); }
  if (process.argv.includes('--sky')) { await browser.close(); server.close(); process.exit(0); }
  const differs = (a, b) => b < a * 0.9;
  let todo = [''], found = [];
  for (let depth = 0; depth < 7 && todo.length; depth++) { const next = [];
    for (const p of todo) { const kids = await pg.evaluate((q) => { let o = window.__sc; if (q) for (const i of q.split('/')) o = o.children[+i]; return o.children.map((c, i) => [i, c.type, c.name || '', c.visible, c.children.length]); }, p);
      for (const [i, type, name, vis, nk] of kids) { if (!vis) continue; const q = p ? `${p}/${i}` : String(i);
        const base = await shotOf(); await pg.evaluate((qq) => { let o = window.__sc; for (const j of qq.split('/')) o = o.children[+j]; o.visible = false; }, q); await pg.waitForTimeout(250); const off = await shotOf();
        await pg.evaluate((qq) => { let o = window.__sc; for (const j of qq.split('/')) o = o.children[+j]; o.visible = true; }, q); await pg.waitForTimeout(150);
        if (differs(base, off)) { const info = await pg.evaluate((qq) => { let o = window.__sc; for (const j of qq.split('/')) o = o.children[+j]; const m = o.material; return { geo: o.geometry ? o.geometry.type : '', mat: m ? (m.type + ' ' + (m.color ? m.color.getHexString() : '')) : '', pos: o.position.toArray().map((v) => +v.toFixed(1)), count: o.count }; }, q);
          console.log('changes the part:', q, type, name, nk, 'children', JSON.stringify(info)); next.push(q); if (!nk) found.push(q); } } }
    todo = next.length > 12 ? next.slice(0, 12) : next; }
  console.log('leaves:', found.join(' '));
} finally { await browser.close(); server.close(); }
