// measure-pieces.mjs: measures the tempo and the key of the four pieces in ../game/music/ and writes pieces.js beside itself (docs/redesign/engagement/BUILD-PLAN.md, section E7).
// Run: node measure-pieces.mjs         measures and writes pieces.js
//      node measure-pieces.mjs --dry   measures and prints only
// The files are decoded in the pre-installed browser by an OfflineAudioContext, the same decoder as in the games, so the times are the times the player hears. Nobody listens here: the numbers are calculated.
//   tempo  the rise in loudness of 40 bands from one moment to the next gives the onsets. Every tempo from 60 to 180 (then finer steps round the best) is tried as an even row of beats over the whole piece,
//          and the row on which the most onset falls wins. `fit` is how much stronger the onsets on that row are than the average moment. A row at half the tempo always fits as well, so the beat is the
//          best row between 80 and 160. `first` is the second of its first beat in the file; where a row half a beat later fits nearly as well, the one with more low sound (the drum or the bass) is taken
//   key    the strength of the twelve pitch classes from 65 to 2,100 hertz over the whole piece. `root` is the strongest class; it is sure only if it is 1.3 times as strong as the second (the plan's rule)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const HERE = path.dirname(fileURLToPath(import.meta.url)), MUSIC = path.join(HERE, '../game/music'), NAMES = ['flowerbed-fields', 'summer-park', 'summer-sunday', 'eight-bit-medium'], DRY = process.argv.includes('--dry');
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch (e) { pw = req('/opt/node22/lib/node_modules/playwright'); }
const server = http.createServer((q, r) => { const f = path.join(MUSIC, path.basename(q.url)); if (q.url.endsWith('.mp3') && fs.existsSync(f)) { r.writeHead(200, { 'content-type': 'audio/mpeg' }); r.end(fs.readFileSync(f)); } else { r.writeHead(200, { 'content-type': 'text/html' }); r.end('<!doctype html><title>measure</title>'); } });
await new Promise((y) => server.listen(7330, '127.0.0.1', y));
const b = await pw.chromium.launch({ timeout: 180000 }), page = await b.newPage(); page.setDefaultTimeout(600000); await page.goto('http://127.0.0.1:7330/');
const out = {};
for (const name of NAMES) {
  const m = await page.evaluate(async (file) => {
    const RATE = 44100, buf = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(await (await fetch(file)).arrayBuffer()), n = buf.length, x = new Float32Array(n);
    for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) x[i] += d[i] / buf.numberOfChannels; }
    const fft = (N) => { const rev = new Uint32Array(N), cos = new Float32Array(N / 2), sin = new Float32Array(N / 2), bits = Math.log2(N); for (let i = 0; i < N; i++) { let r = 0; for (let k = 0; k < bits; k++) r |= ((i >> k) & 1) << (bits - 1 - k); rev[i] = r; } for (let i = 0; i < N / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / N); sin[i] = Math.sin(2 * Math.PI * i / N); }
      const win = new Float32Array(N); for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N); const re = new Float32Array(N), im = new Float32Array(N), mag = new Float32Array(N / 2);
      return (at) => { for (let i = 0; i < N; i++) { re[rev[i]] = (x[at + i] || 0) * win[i]; im[rev[i]] = 0; } for (let s = 2; s <= N; s *= 2) { const h = s / 2, st = N / s; for (let i = 0; i < N; i += s) for (let j = 0; j < h; j++) { const wr = cos[j * st], wi = -sin[j * st], a = i + j, q = a + h, tr = re[q] * wr - im[q] * wi, ti = re[q] * wi + im[q] * wr; re[q] = re[a] - tr; im[q] = im[a] - ti; re[a] += tr; im[a] += ti; } } for (let i = 0; i < N / 2; i++) mag[i] = Math.hypot(re[i], im[i]); return mag; }; };
    // onsets
    const N = 1024, HOP = 256, f1 = fft(N), F = Math.floor((n - N) / HOP), on = new Float32Array(F), low = new Float32Array(F), B = 40, edge = Array.from({ length: B + 1 }, (_, i) => Math.round(1 + (N / 2 - 2) * (i / B) ** 2)); let prev = new Float32Array(B);
    for (let k = 0; k < F; k++) { const m = f1(k * HOP), now = new Float32Array(B); let s = 0; for (let j = 0; j < B; j++) { let e = 0; for (let i = edge[j]; i < Math.max(edge[j] + 1, edge[j + 1]); i++) e += m[i]; now[j] = Math.log1p(e); if (k) { const up = Math.max(0, now[j] - prev[j]); s += up; } } on[k] = s; prev = now; }
    const fl = fft(2048); let was = null; for (let k = 0; k < F; k++) { const m = fl(k * HOP - 512).slice(2, 10); if (was) for (let i = 0; i < 8; i++) low[k] += Math.max(0, Math.log1p(m[i]) - Math.log1p(was[i])); was = m; }   // the low sound alone, 40 to 200 hertz
    const mean = on.reduce((a, v) => a + v, 0) / F, dt = HOP / RATE, half = N / 2 / RATE;
    const soft = new Float32Array(F); for (let k = 0; k < F; k++) { const a = Math.max(0, k - 43), z = Math.min(F, k + 43); let q = 0; for (let i = a; i < z; i++) q += on[i]; soft[k] = Math.max(0, on[k] - q / (z - a)); }
    const sm = soft.reduce((a, v) => a + v, 0) / F; const val = (t) => { const k = (t - half) / dt, i = Math.round(k); let v = 0; for (let j = -2; j <= 2; j++) v = Math.max(v, soft[i + j] || 0); return v; };
    const row = (bpm, ph) => { const p = 60 / bpm; let s = 0, c = 0; for (let t = ph; t < n / RATE - 0.05; t += p) { s += val(t); c++; } return s / c / sm; };
    const best = (bpm) => { const p = 60 / bpm; let top = [0, 0]; for (let ph = 0; ph < p; ph += 0.01) { const r = row(bpm, ph); if (r > top[0]) top = [r, ph]; } return top; };
    const all = []; for (let bpm = 60; bpm <= 180; bpm += 0.1) all.push([...best(bpm), bpm]); all.sort((a, z) => z[0] - a[0]);
    // a row at half or two thirds of the beat also fits well: keep the few best that differ, refine each
    const cand = []; for (const c of all) if (cand.length < 6 && !cand.some((d) => Math.abs(d[2] - c[2]) < 1.5)) cand.push(c);
    const fine = cand.map((c) => { let top = c; for (let bpm = c[2] - 0.15; bpm <= c[2] + 0.15; bpm += 0.01) { const r = best(bpm); if (r[0] > top[0]) top = [...r, bpm]; } let ph = top; for (let q = top[1] - 0.012; q <= top[1] + 0.012; q += 0.001) { const r = row(top[2], q); if (r > ph[0]) ph = [r, q, top[2]]; } return ph; }).sort((a, z) => z[0] - a[0]);
    const beat = [...(fine.find((c) => c[2] >= 80 && c[2] <= 160) || fine[0])]; { if (Math.abs(beat[2] - Math.round(beat[2])) < 0.05) beat[2] = Math.round(beat[2]);   // a piece made on a computer has a whole number of beats a minute
      const p = 60 / beat[2], tidy = (q) => { q = ((q % p) + p) % p; return q > p - 0.03 ? 0 : q; }, other = tidy(beat[1] + p / 2); beat[1] = tidy(beat[1]);
      const deep = (ph) => { let s = 0, c = 0; for (let t = ph; t < n / RATE - 0.2; t += p) { const k = Math.max(0, Math.round((t - half) / dt)); let v = 0; for (let j = -4; j <= 6; j++) v = Math.max(v, low[k + j] || 0); s += v; c++; } return s / c; };
      beat[3] = +deep(beat[1]).toFixed(3); beat[4] = +deep(other).toFixed(3); beat[5] = +row(beat[2], other).toFixed(3); if (beat[5] > 0.8 * beat[0] && beat[4] > beat[3]) beat[1] = other; }
    // autocorrelation of the onsets, for a second opinion on the tempo
    const ac = []; for (let bpm = 60; bpm <= 180; bpm += 0.5) { const L = 60 / bpm / dt; let s = 0; for (const mul of [1, 2, 4]) { const l = Math.round(L * mul); let q = 0; for (let k = 0; k + l < F; k++) q += soft[k] * soft[k + l]; s += q / (F - l); } ac.push([s, bpm]); } ac.sort((a, z) => z[0] - a[0]);
    // drift: the shift of the best row in each quarter of the piece, in milliseconds
    const [, ph0, bpm0] = beat, P = 60 / bpm0, drift = [0, 1, 2, 3].map((q) => { let top = [0, 0]; for (let d = -0.08; d <= 0.08; d += 0.004) { let s = 0; for (let t = ph0; t < n / RATE; t += P) if (Math.floor(t / (n / RATE) * 4) === q) { const i = Math.round((t + d - half) / dt); s += (soft[i] || 0) + (soft[i - 1] || 0) + (soft[i + 1] || 0); } if (s > top[0]) top = [s, d]; } return Math.round(top[1] * 1000); });
    // the weight of each of four beats, to see where a bar could begin
    const bar = [0, 0, 0, 0], cnt = [0, 0, 0, 0]; for (let i = 0, t = ph0; t < n / RATE - 0.1; t += P, i++) { let e = 0; const a = Math.floor(t * RATE); for (let j = 0; j < 4000; j++) e += Math.abs(x[a + j] || 0); bar[i % 4] += e; cnt[i % 4]++; }
    // pitch classes: peaks only, magnitudes, 65 to 2100 hertz
    const M = 16384, f2 = fft(M), pc = new Float64Array(12), bass = new Float64Array(12), tun = [0, 0]; for (let at = 0; at + M < n; at += 4096) { const m = f2(at); for (let i = Math.floor(65 * M / RATE); i < 2100 * M / RATE; i++) if (m[i] > m[i - 1] && m[i] >= m[i + 1]) { const d = 0.5 * (m[i - 1] - m[i + 1]) / (m[i - 1] - 2 * m[i] + m[i + 1]), midi = 69 + 12 * Math.log2((i + d) * RATE / M / 440), a = 2 * Math.PI * midi; tun[0] += m[i] * Math.cos(a); tun[1] += m[i] * Math.sin(a); const k = ((Math.round(midi) % 12) + 12) % 12; pc[k] += m[i]; if (midi < 55) bass[k] += m[i]; } }
    const top = Math.max(...pc), btop = Math.max(...bass);
    return { len: n / RATE, beat: beat.map((v) => +v.toFixed(3)), rows: fine.slice(0, 5).map((c) => c.map((v) => +v.toFixed(3))), ac: ac.slice(0, 5).map((c) => c[1]), drift, bar: bar.map((v, i) => +(v / cnt[i] / (bar[0] / cnt[0])).toFixed(2)), pc: [...pc].map((v) => +(v / top).toFixed(3)), bass: [...bass].map((v) => +(v / btop).toFixed(3)), cents: Math.round(Math.atan2(tun[1], tun[0]) / (2 * Math.PI) * 100) };
  }, `/${name}.mp3`);
  const NOTE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], order = m.pc.map((v, i) => [v, i]).sort((a, z) => z[0] - a[0]), ratio = order[0][0] / order[1][0];
  // the likeliest major or minor key by the usual key profiles (Krumhansl), as a check on the plan's rule
  const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], MIN = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17], corr = (p, k) => { const a = m.pc.map((_, i) => m.pc[(i + k) % 12]), ma = a.reduce((s, v) => s + v, 0) / 12, mp = p.reduce((s, v) => s + v, 0) / 12; let n = 0, da = 0, dp = 0; for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (p[i] - mp); da += (a[i] - ma) ** 2; dp += (p[i] - mp) ** 2; } return n / Math.sqrt(da * dp); };
  const keys = []; for (let k = 0; k < 12; k++) keys.push([corr(MAJ, k), k, 'major'], [corr(MIN, k), k, 'minor']); keys.sort((a, z) => z[0] - a[0]);
  const root = order[0][1], agrees = keys[0][1] === root;
  out[name] = { bpm: m.beat[2], first: m.beat[1], root, note: NOTE[root], sure: ratio >= 1.3, ratio, agrees };
  console.log(`${name}: ${m.len.toFixed(3)} s\n  rows [fit, first, bpm] ${JSON.stringify(m.rows)}\n  the beat ${m.beat[2]} a minute from ${m.beat[1]} s (low sound there ${m.beat[3]}, half a beat on ${m.beat[4]}, where the row fits ${m.beat[5]})\n  tempo by self-likeness ${m.ac.join(', ')}; drift by quarter ${m.drift.join(', ')} ms; loudness of beats 1 to 4 ${m.bar.join(', ')}\n  notes ${m.pc.map((v, i) => `${NOTE[i]} ${v}`).join('  ')}\n  bass  ${m.bass.map((v, i) => `${NOTE[i]} ${v}`).join('  ')}; tuning ${m.cents} cents\n  strongest ${NOTE[root]}, ${ratio.toFixed(2)} times the second (${NOTE[order[1][1]]}); by key profiles ${keys.slice(0, 3).map((k) => `${NOTE[k[1]]} ${k[2]} ${k[0].toFixed(2)}`).join(', ')}`);
}
await b.close(); server.closeAllConnections(); server.close();
if (!DRY) write(out);
function write(o) { const rows = Object.entries(o).map(([k, p]) => `  '${k}': { bpm: ${p.bpm}, first: ${p.first}, root: ${p.root}, note: '${p.note}', sure: ${p.sure} },   // the strongest note is ${p.ratio.toFixed(2)} times as strong as the second`);
  fs.writeFileSync(path.join(HERE, 'pieces.js'), `// pieces.js: the measured tempo and key of the four pieces of music in ../game/music/, for the layers of ../game/music.js. Written by measure-pieces.mjs: run that again rather than change a number here.
//   bpm    beats a minute        first  the second of the first beat in the file
//   root   the strongest note of the piece (0 is C, 11 is B), and its name in note
//   sure   true when that note is at least 1.3 times as strong as the next. When it is false the layers that need a key, drone and bells, stay silent for the piece
export const PIECES = {
${rows.join('\n')}
};
`); console.log('written: pieces.js'); }
