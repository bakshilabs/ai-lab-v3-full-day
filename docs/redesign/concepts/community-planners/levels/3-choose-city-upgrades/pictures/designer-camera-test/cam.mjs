// scratch test of the designer: level 3 with another camera, served by replacing yard/cam.js in the browser only. No project file is changed.
import { serve, open } from '/home/user/ai-lab-v3-full-day/docs/redesign/concepts/community-planners/levels/3-choose-city-upgrades/run.mjs';
import fs from 'fs';
const src = fs.readFileSync('/home/user/ai-lab-v3-full-day/docs/redesign/concepts/community-planners/yard/cam.js', 'utf8');
const [name, eye, at, fov, shots] = process.argv.slice(2);
const body = src.replace(/street: \{[^}]*\}/, `street: { eye: [${eye}], at: [${at}], fov: ${fov} }`);
if (body === src) throw new Error('no replace');
const srv = await serve(9473), B = await open(srv, 1280, 720);
await B.ctx.route('**/yard/cam.js', (r) => r.fulfill({ body, contentType: 'text/javascript' }));
for (const n of shots.split(';')) { const p = await B.page(`at=${n}`); await p.waitForTimeout(5000); await p.screenshot({ path: `${name}-${n.replace(/[&=,]/g, '-')}.jpg`, type: 'jpeg', quality: 85 }); await p.close(); console.log('shot', n); }
console.log(B.errors.length, 'errors'); await B.close(); srv.close(); process.exit(0);
