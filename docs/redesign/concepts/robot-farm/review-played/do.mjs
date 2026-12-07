// Sends one batch of mouse commands to driver.mjs and prints what came back.   node do.mjs '<json array>'
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), CMDS = path.join(here, 'cmds');
const n = fs.readdirSync(CMDS).filter((f) => /^\d+\.json$/.test(f)).length;
JSON.parse(process.argv[2]);
fs.writeFileSync(path.join(CMDS, `${n}.json.tmp`), process.argv[2]); fs.renameSync(path.join(CMDS, `${n}.json.tmp`), path.join(CMDS, `${n}.json`));
const out = path.join(CMDS, `${n}.out.json`), t0 = Date.now();
while (!fs.existsSync(out)) { if (Date.now() - t0 > 8 * 60 * 1000) { console.log('no answer from the driver'); process.exit(1); } await new Promise((r) => setTimeout(r, 100)); }
await new Promise((r) => setTimeout(r, 80));
const r = JSON.parse(fs.readFileSync(out, 'utf8')); r.shots = (r.shots || []).map((s) => path.basename(s)); if (r.sheet) r.sheet = path.basename(r.sheet);
console.log(JSON.stringify(r));
