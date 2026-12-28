// Plays the Drone Playground with the real mouse, for its own play.mjs and for ../game/play.mjs, ../game/careless.mjs and ../game/part2-check.mjs.
//   const d = driver(p, f)      p is the Playwright page and f the frame the playground stands in (or the page itself)
//   await d.begin()             waits for the page and presses "Start creating"; false when the page did not come
//   await d.tab('drone'), d.pick('Ribbon'), d.tool('Kite'), d.sky('Night'), d.place(9)   the tools
//   await d.takeOff(), d.fly([[x, y, z], ...], { slowNear }), d.land({ gentle })          the flight, steered with the pointer and landed with "Come down"
//   await d.undo(), d.reset(), d.leave()
const T = 600000;
export function driver(p, f = p) { const ev = (fn, a) => f.evaluate(fn, a), until = (fn, a, ms = T) => f.waitForFunction(fn, a, { timeout: ms }), offset = async () => { if (f === p || !f.frameElement) return [0, 0]; const b = await (await f.frameElement()).boundingBox(); return [b.x, b.y]; };
  const click = async (sel, words) => { const l = words ? f.locator(sel, { hasText: words }).first() : f.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: T }); await p.waitForTimeout(120); await l.click({ force: true }); await p.waitForTimeout(250); };
  const world = () => ev(() => window.playground.world()), state = () => ev(() => window.playground.state());
  const d = { world, state, placeOf: (n) => ev((k) => (k ? window.playground.places[k] : [39, 5, -9]), n),
    async begin() { await until(() => window.playground && window.playground.first()); await p.waitForTimeout(800); await click('#tray .btn', 'Start creating'); await until(() => window.playground.mode() !== 'invite'); },
    tab: async (k) => { await click(`[data-tab="${k}"]`); await p.waitForTimeout(k === 'pads' ? 2600 : 300); if (k !== 'pads') await p.waitForTimeout(1600); }, pick: (w) => click(`.rnd[aria-label="${w}"]`), tool: (w) => click('.tool', w), sky: async (w) => { await click(`.rnd[aria-label="${w}"]`); await p.waitForTimeout(2500); },
    async spot(n) { const [ox, oy] = await offset(), q = await ev((k) => window.playground.screen(k), n); return [q[0] + ox, q[1] + oy]; },
    async place(n) { const [x, y] = await d.spot(n); await p.mouse.move(x - 6, y - 3); await p.waitForTimeout(150); await p.mouse.move(x, y); await p.waitForTimeout(200); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(500); },
    async drag(a, b) { const [x, y] = await d.spot(a), [u, v] = await d.spot(b); await p.mouse.move(x, y); await p.waitForTimeout(200); await p.mouse.down(); await p.mouse.move((x + u) / 2, (y + v) / 2, { steps: 6 }); await p.waitForTimeout(500); if (d.onDrag) await d.onDrag(); await p.mouse.move(u, v, { steps: 6 }); await p.waitForTimeout(200); await p.mouse.up(); await p.waitForTimeout(500); },
    async middle() { const [ox, oy] = await offset(), r = (await state()).rect; await p.mouse.move(ox + r.left + r.width / 2, oy + r.top + r.height / 2); },
    async takeOff() { await click('.off', 'Take off'); await d.middle(); await until(() => window.playground.S.phase === 'fly'); },
    // steers as a child does: the pointer left or right of the middle turns the drone, above or below makes it climb or come lower. The button is held near the last point when hold is on
    async fly(pts, { hold = false, until: stop = null, ms = 1200000, each = null } = {}) { const [ox, oy] = await offset(), t0 = Date.now(); let i = 0, held = false; for (;;) { const s = await state(); if (s.phase !== 'fly' || Date.now() - t0 > ms || (stop && stop(s))) break; while (i < pts.length - 1 && Math.hypot(pts[i][0] - s.x, pts[i][2] - s.z) < 7) i++;
        const q = pts[i], dist = Math.hypot(q[0] - s.x, q[2] - s.z); if (i === pts.length - 1 && !hold && dist < 6) break; const err = Math.atan2(Math.sin(Math.atan2(q[0] - s.x, q[2] - s.z) - s.heading), Math.cos(Math.atan2(q[0] - s.x, q[2] - s.z) - s.heading)), turn = Math.max(-1, Math.min(1, -err * 1.5)), px = Math.abs(turn) < 0.04 ? 0 : Math.sign(turn) * (0.1 + 0.9 * Math.abs(turn)), cl = Math.max(-1, Math.min(1, (q[1] - s.y) * 0.4)), py = Math.abs(cl) < 0.08 ? 0 : Math.sign(cl) * (0.12 + 0.88 * Math.abs(cl));
        await p.mouse.move(ox + s.rect.left + s.rect.width * (0.5 + px * 0.49), oy + s.rect.top + s.rect.height * (0.5 - py * 0.48)); if (hold && !held && i === pts.length - 1 && s.near !== null) { await p.mouse.down(); held = true; } if (each) await each(s); await p.waitForTimeout(60); }
      if (held) await p.mouse.up(); },
    async land({ gentle = true, onway = null } = {}) { await until(() => window.playground.S.phase === 'down'); const b = f.locator('.hold'); await b.waitFor({ state: 'visible' }); const q = await b.boundingBox(); await p.mouse.move(q.x + q.width / 2, q.y + q.height / 2); let down = false, seen = false;
      for (;;) { const s = await state(); if (s.phase !== 'down') break; const want = gentle ? s.vy < 1.2 : true; if (want !== down) { if (want) await p.mouse.down(); else await p.mouse.up(); down = want; } if (onway && !seen) { seen = true; await onway(); } await p.waitForTimeout(40); }
      if (down) await p.mouse.up(); }, grounded: () => until(() => window.playground.S.phase === 'ground' && window.playground.mode() !== 'fly'),
    undo: () => click('.corner2 button', 'Undo'), async reset(yes = true) { await click('.corner2 button', 'Start again'); await f.waitForSelector('.ms-slip'); await p.waitForTimeout(500); if (d.onAsk) await d.onAsk(); await click('.ms-slip .btn', yes ? 'Yes, start again' : 'No, keep it'); await p.waitForTimeout(700); },
    leave: () => click('.leave') };
  return d; }
// flies to pad n and lands on it
export async function visit(d, n, { gentle = true, onway = null, near = null, by = [] } = {}) { const a = await d.placeOf(n); await d.takeOff(); let seen = false; await d.fly([...by, [a[0], a[1] + 9, a[2]]], { hold: true, each: async (s) => { if (near && !seen && s.near === n) { seen = true; await near(); } } }); await d.land({ gentle, onway }); await d.grounded(); }
