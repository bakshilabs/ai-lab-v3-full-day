// fake-device.mjs: a pretend browser storage and page for the check scripts, which run under Node. Import it before anything that touches the device.
export const mem = new Map();
export const storage = (map = mem, limit = Infinity) => ({ getItem: (k) => map.get(k) ?? null, key: (i) => [...map.keys()][i] ?? null, get length() { return map.size; }, removeItem: (k) => { map.delete(k); },
  setItem(k, v) { let n = String(v).length; for (const [a, b] of map) if (a !== k) n += b.length; if (n > limit) throw new Error('no room'); map.set(k, String(v)); } });
globalThis.localStorage = storage(); globalThis.location = { search: '', hostname: '' };
const el = () => ({ append() {}, setAttribute() {}, style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {} } });
globalThis.document ??= { createElement: el, head: el(), body: el(), getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} }; globalThis.window ??= globalThis; globalThis.addEventListener ??= () => {};
export const J = (k) => JSON.parse(mem.get(k) ?? 'null'), set = (k, v) => mem.set(k, JSON.stringify(v));
