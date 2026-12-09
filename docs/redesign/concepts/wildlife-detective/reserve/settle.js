// Waiting for animations themselves, never for a fixed time alone (8 Dec 2026).
// A result that appears after a fixed wait can race the animation or the load it depends on: on a slow machine, or when a level runs at another speed
// (?lspeed), the fixed wait can end first and the child sees the result before the evidence has finished arriving. These helpers wait for the real end.
//   settled(...els)          resolves when every finite CSS transition and animation now running on these elements (and inside them) has finished
//   classDone(el, cls, on)   adds (or with on = false removes) a class and resolves when the transitions it starts have finished
//   frames(n)                resolves after n drawn frames, so that a class added in a frame callback has started its transition
// Infinite animations (a waiting button's turning outline, a breathing glow) are never waited for.
export const frames = (n = 1) => new Promise((res) => { const f = (k) => (k <= 0 ? res() : requestAnimationFrame(() => f(k - 1))); f(n); });

export function settled(...els) {
  const list = [];
  for (const el of els.flat()) { if (!el || !el.getAnimations) continue;
    for (const a of el.getAnimations({ subtree: true })) { const t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
      if (t && t.endTime === Infinity) continue; list.push(a.finished.catch(() => {})); } }
  return Promise.all(list).then(() => {});
}

export function classDone(el, cls, on = true) {
  if (!el) return Promise.resolve(); el.classList.toggle(cls, on); void getComputedStyle(el).opacity;   // the style is worked out now, so that the transition has started
  return settled(el);
}
