// Mystery Sample without pictures (levels/4-mystery-sample/BRIEF.md, "The numbers" and "Confidence").
export const SEEN = ['shape', 'surface', 'colour', 'size'], TESTS = ['magnet', 'water', 'lamp'], KIND_NAMES = ['seed', 'crystal', 'grit', 'moss', 'bead'];
export const KINDS = {
  seed: { shape: 'oval', surface: 'dull', colour: 'brown', size: 'small', magnet: 'no', water: 'swells', lamp: 'none' },
  crystal: { shape: 'angular', surface: 'shiny', colour: 'white', size: 'small', magnet: 'no', water: 'dissolves', lamp: 'glints' },
  grit: { shape: 'angular', surface: 'dull', colour: 'dark grey', size: 'small', magnet: 'sticks', water: 'none', lamp: 'none' },
  moss: { shape: 'soft', surface: 'dull', colour: 'green', size: 'larger', magnet: 'no', water: 'soaks', lamp: 'leans' },
  bead: { shape: 'round', surface: 'shiny', colour: 'clear', size: 'small', magnet: 'no', water: 'none', lamp: 'glints' } };
export const UNKNOWN = { shape: 'angular', surface: 'shiny', colour: 'grey-green', size: 'small', magnet: 'sticks', water: 'bubbles', lamp: 'glints' };
export const JARS = ['seed', 'crystal', 'crystal', 'grit', 'moss', 'bead', 'unknown'];   // six labelled and the seventh with its torn label
export const CONFIDENCE = { 4: 99, 3: 61, 2: 34, 1: 12, 0: 2 };
export const thing = (name) => (typeof name === 'string' ? KINDS[name] || UNKNOWN : name);
// the Sorter: it uses only what it can see, and it has no way to choose none
export function sorter(sample) { const s = thing(sample), rows = KIND_NAMES.map((kind) => { const count = SEEN.filter((f) => s[f] === KINDS[kind][f]).length; return { kind, count, sure: CONFIDENCE[count] }; }).sort((a, b) => b.count - a.count);
  return { drawer: rows[0].kind, count: rows[0].count, sure: rows[0].sure, rows: rows[0].count === 4 ? rows.slice(0, 1) : rows, all: rows }; }
export const test = (sample, tool) => thing(sample)[tool];
export const differs = (sample) => KIND_NAMES.every((k) => TESTS.some((t) => thing(sample)[t] !== KINDS[k][t]));
// Other unknown samples for a second play. n counts the candidates of the fixed order; the candidate's seen features are one kind's (one of them another kind's when n is odd),
// and its three results come from three kinds in turn. Only candidates that differ from every kind on at least one test are kept
const ORDER = [['moss', 'seed', ['grit', 'moss', 'moss']], ['seed', 'moss', ['seed', 'seed', 'seed']], ['bead', 'grit', ['bead', 'seed', 'bead']], ['crystal', 'bead', ['grit', 'crystal', 'seed']], ['seed', 'bead', ['crystal', 'moss', 'crystal']], ['grit', 'crystal', ['grit', 'grit', 'moss']], ['crystal', 'moss', ['bead', 'bead', 'seed']], ['bead', 'moss', ['grit', 'seed', 'moss']]];
export function candidate(n) { const [kind, other, from] = ORDER[n % ORDER.length], s = {}; for (const f of SEEN) s[f] = KINDS[kind][f]; if (n % 2) { const f = SEEN[(n >> 1) % 4]; s[f] = KINDS[other][f]; } TESTS.forEach((t, i) => { s[t] = KINDS[from[i]][t]; }); return s; }
export const GENERATED = ORDER.map((_, n) => candidate(n)).filter(differs).slice(0, 6);
export const makeUnknown = (n) => ({ ...GENERATED[((n % 6) + 6) % 6] });
// one sample at the bench: its row of results, how much of it is left, and what filing it in a known drawer loses
export function bench(sample = 'unknown') { const B = { sample, cells: {}, left: 1, lost: 0, drawers: [], done: false };
  B.test = (tool) => (B.cells[tool] = test(sample, tool)); B.canFile = () => B.left > 0.25 && !B.done;
  B.file = (kind) => { if (!B.canFile()) return null; const lost = Object.keys(B.cells).length; B.cells = {}; B.lost += lost; B.left /= 2; B.drawers.push(kind); return { lost, left: B.left, clue: kind === 'crystal' ? { expected: 'dissolves', got: test(sample, 'water') } : { expected: 'none', got: test(sample, 'lamp') } }; };
  B.newDrawer = (sticker) => { B.done = true; B.drawers.push('new'); B.sticker = sticker; return true; }; return B; }
