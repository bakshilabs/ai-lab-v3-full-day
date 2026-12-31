// Builds the protected Eco Town site into dist/ for Cloudflare Pages.
// - one minified, name-mangled JS bundle (game + three.js), no source maps or comments
// - only the files players need (no tests, docs, training code or readable modules)
// - hashed file names and strict security headers (_headers)
// Usage: npm ci && node build.mjs
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const here = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(here, 'game'), OUT = path.join(here, 'dist'), A = path.join(OUT, 'assets');
const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);

// the build's label: the version from package.json, the commit it was built from and the date (shown in the ☰ menu, kept in docs/RELEASES.md)
const pkg = JSON.parse(fs.readFileSync(path.join(here, 'package.json'), 'utf8'));
let commit = 'unknown'; try { commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: here, encoding: 'utf8' }).trim() + (execFileSync('git', ['status', '--porcelain', '--', '.'], { cwd: here, encoding: 'utf8' }).trim() ? '+changes' : ''); } catch { /* not a git checkout */ }
const BUILD = { version: pkg.version, commit, date: new Date().toISOString().slice(0, 10) };

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(A, 'fonts'), { recursive: true });

// 1. model files under hashed names
const names = {};
for (const f of ['plotter.json', 'plotter.bin']) {
  const buf = fs.readFileSync(path.join(SRC, 'models', f));
  names[f] = `m-${hash(buf)}${path.extname(f)}`;
  fs.writeFileSync(path.join(A, names[f]), buf);
}

// 2. fonts
for (const f of fs.readdirSync(path.join(SRC, 'fonts'))) fs.copyFileSync(path.join(SRC, 'fonts', f), path.join(A, 'fonts', f));

// 2b. recorded voices (one pack per age band; already content-hashed by voice/render.py)
const VO = path.join(SRC, 'voice');
if (fs.existsSync(VO)) { fs.mkdirSync(path.join(OUT, 'voice'), { recursive: true }); for (const f of fs.readdirSync(VO)) if (/^pack-/.test(f)) fs.copyFileSync(path.join(VO, f), path.join(OUT, 'voice', f)); }

// 2c. Florence's portrait, the build buttons' pictures (img/) and the build videos (videos/): plain paths
// the welcome film (videos/welcome/) is not published: it is removed for now and will be rebuilt later (owner, 8 Dec 2026); its files stay in the source as a record
for (const dir of ['img', 'videos']) { const from = path.join(SRC, dir); if (fs.existsSync(from)) fs.cpSync(from, path.join(OUT, dir), { recursive: true, filter: (f) => path.relative(path.join(SRC, 'videos'), f).split(path.sep)[0] !== 'welcome' }); }

// 3. JS bundle: resolve the 'three' import map entries to the vendored files
const vendor = path.join(SRC, 'vendor');
const res = await build({
  entryPoints: [path.join(SRC, 'js', 'main.js')],
  bundle: true, format: 'esm', target: 'es2020', minify: true, legalComments: 'none', sourcemap: false, write: false,
  define: { __ECO_BUILD__: JSON.stringify(BUILD), __ECO_HUB__: JSON.stringify('./'), __ECO_GAME__: JSON.stringify('play.html') },
  charset: 'utf8',
  plugins: [{
    name: 'three-vendor',
    setup(b) {
      b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(vendor, 'three.module.min.js') }));
      b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: path.join(vendor, 'addons', a.path.slice('three/addons/'.length)) }));
    },
  }],
});
let js = res.outputFiles[0].text;
// point the model loader at the hashed files
js = js.replaceAll('./models/', './assets/').replaceAll('plotter.json', names['plotter.json']).replaceAll('plotter.bin', names['plotter.bin']);
const jsName = `app-${hash(js)}.js`;
fs.writeFileSync(path.join(A, jsName), js);

// 4. CSS (minified; fonts now live in assets/fonts)
const cssRes = await build({ entryPoints: [path.join(SRC, 'css', 'game.css')], bundle: false, minify: true, write: false, loader: { '.css': 'css' } });
const css = cssRes.outputFiles[0].text.replaceAll('../fonts/', 'fonts/');
const cssName = `app-${hash(css)}.css`;
fs.writeFileSync(path.join(A, cssName), css);

// 5. the game page (play.html in the built site): no import map, load the bundle
let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
html = html.replace(/<script type="importmap">[\s\S]*?<\/script>\n?/, '')
  .replace('href="fonts/inter.woff2"', 'href="assets/fonts/inter.woff2"')
  .replace('href="css/game.css"', `href="assets/${cssName}"`)
  .replace('<script type="module" src="js/main.js"></script>', `<script type="module" src="assets/${jsName}"></script>`)
  .replace('<head>', '<head>\n<meta name="robots" content="noindex, nofollow">');
fs.writeFileSync(path.join(OUT, 'play.html'), html);
// 5a. the AI Lab start page is the site's front door (index.html): the nineteen games.
// Its 3D island (js/home/island.js, with three.js) is a bundle of its own that hub.js loads after the first paint.
const islandRes = await build({ entryPoints: [path.join(SRC, 'js', 'home', 'island.js')], bundle: true, format: 'esm', target: 'es2020', minify: true, legalComments: 'none', sourcemap: false, write: false, charset: 'utf8' });
const islandJs = islandRes.outputFiles[0].text; const islandName = `island-${hash(islandJs)}.js`; fs.writeFileSync(path.join(A, islandName), islandJs);
// The page looks first which child is playing in this browser (explorer/player.js, PART-2-SHARED-PLAN.md section 7.4). It goes into this bundle, because the start page is open to everyone and the games' folder is not
const hubRes = await build({ stdin: { contents: "import '../../../../docs/redesign/concepts/explorer/player.js'; import './hub.js';", resolveDir: path.join(SRC, 'js'), sourcefile: 'start-page.js' }, bundle: true, format: 'esm', target: 'es2020', minify: true, legalComments: 'none', sourcemap: false, write: false, charset: 'utf8',
  define: { __ECO_BUILD__: JSON.stringify(BUILD), __ECO_HUB__: JSON.stringify('./'), __ECO_GAME__: JSON.stringify('play.html'), __ECO_ISLAND__: JSON.stringify(`./${islandName}`) } });
const hubJs = hubRes.outputFiles[0].text; const hubName = `hub-${hash(hubJs)}.js`; fs.writeFileSync(path.join(A, hubName), hubJs);
let hub = fs.readFileSync(path.join(SRC, 'start.html'), 'utf8');
hub = hub.replaceAll('fonts/', 'assets/fonts/').replace('<script type="module" src="js/hub.js"></script>', `<script type="module" src="assets/${hubName}"></script>`).replaceAll('href="index.html', 'href="play.html');
fs.writeFileSync(path.join(OUT, 'index.html'), hub);
// 5b. the club leader's one-page plan: a plain page, no scripts beyond its print button
// (welcome.html is not published: the welcome film is removed for now, owner 8 Dec 2026)
for (const page of ['leader.html', 'trailer.html']) if (fs.existsSync(path.join(SRC, page))) fs.writeFileSync(path.join(OUT, page), fs.readFileSync(path.join(SRC, page), 'utf8').replaceAll('href="start.html"', 'href="./"').replaceAll('href="index.html"', 'href="play.html"'));

// 5c. the new Eco Town game (owner, 25 Nov 2026): the six levels of the redesign, joined into one game, replace the old Eco Town part on the start page.
// The files are copied as they are from docs/redesign, keeping its folders, because the game opens each level's own page in a frame by a relative address.
// Its start page is eco-town/concepts/game/index.html. Its words are the design agents' labelled placeholders (owner: no OpenAI for this build).
{
  const RD = path.join(here, '..', '..', 'docs', 'redesign'), NEW = path.join(OUT, 'eco-town');
  const want = ['ui/tokens.css', 'concepts/kit-v2.js', 'animation/vox.js', 'animation/three.module.min.js', 'animation/inter.woff2', 'animation/bricolage.woff2', 'animation/florence-sprite.webp',
    'concepts/game/index.html', 'concepts/game/game.js', 'concepts/game/town.js', 'concepts/game/game.css', 'concepts/trial/index.html', 'concepts/trial/trial.js', 'concepts/trial/home.js'];
  const dirFiles = (rel, ok) => fs.readdirSync(path.join(RD, rel)).filter(ok).map((f) => `${rel}/${f}`);
  want.push(...dirFiles('concepts/level-kit', (f) => f.endsWith('.js') || f === 'kit.css' || f === 'press.css'));
  // the shared effects for things that can be pressed, and the opening title and corner button (owner, 7 Dec 2026: docs/redesign/CLICKABLE-AND-CLUTTER.md).
  // The kit and the debrief load them from eco-town/concepts/pressable/
  want.push(...dirFiles('concepts/pressable', (f) => f === 'pressable.js' || f === 'pressable.css'));
  want.push(...dirFiles('concepts/level-kit/sounds', (f) => f.endsWith('.mp3'))); // the kit's recorded sounds (Kenney, public domain)
  want.push('concepts/game/music.js', ...dirFiles('concepts/game/music', (f) => f.endsWith('.mp3'))); // each level's background music (served from KV, see worker/deploy.mjs)
  for (const l of ['land', 'getting-around', 'food', 'power', 'school']) want.push(...dirFiles(`concepts/levels/${l}`, (f) => /\.(js|css)$/.test(f) || f === 'index.html'));
  // City Streets, the second game (owner, 30 Nov 2026): its start page is eco-town/concepts/city-streets/game/index.html. It uses the same kit, and each part's page is opened in a frame.
  // Left out: each part's storyboard scenes, wireframe words, demo and recording scripts, notes and pictures.
  const play = (f) => (/\.(js|css)$/.test(f) || f === 'index.html' || f === 'closing.html') && !/^(scenes|wireframe|demo)/.test(f);
  for (const d of ['game', 'journey', 'district', 'alive', 'opening-and-recap', 'traffic-detective', 'build-the-network', 'redesign-the-street', 'shuttle-test', 'morning-rush', 'street-studio']) want.push(...dirFiles(`concepts/city-streets/${d}`, play));   // the Street Studio's picture for its invitation is one of the reward pictures below
  // The Mission Debrief and Florence's three questions (owner, 7 Dec 2026), shared by Eco Town, City Streets and Sky Routes; and the Eco Town game's own debrief files.
  want.push(...dirFiles('concepts/debrief', (f) => /\.(js|css)$/.test(f)), 'concepts/game/records.js', 'concepts/game/notice-board.js', 'concepts/game/notice-board.css');
  // Sky Routes, the third game (id 'drone'): its start page is eco-town/concepts/sky-routes/game/index.html, its town is concepts/sky-routes/district/, and each level's page
  // is opened in a frame from concepts/sky-routes/levels/. It also uses the level kit, City Streets' district, alive and journey files (copied above) and the Eco Town music.
  for (const d of ['game', 'district', 'press', 'levels/0-opening', 'levels/0-opening/journey', 'levels/1-pilot-licence', 'levels/2-landing-pads', 'levels/3-sky-rules', 'levels/4-make-way', 'levels/5-thirty-in-the-sky', 'levels/6-closing']) want.push(...dirFiles(`concepts/sky-routes/${d}`, play));
  // Robot Farm (id 'robots'), Wildlife Detective (id 'film') and Power City (id 'power'), games 4 to 6 (built on the MacBook, 7 Dec 2026): each start page is
  // eco-town/concepts/<game>/game/index.html, each has its own shared place (farm/, reserve/, city/), and each level's page is opened in a frame from <game>/levels/.
  // They also use the level kit, the pressable effects, the debrief, the Eco Town music and City Streets' journey and district files (all copied above).
  const games46 = { 'robot-farm': ['game', 'farm', 'levels/0-opening', 'levels/0-opening/journey', 'levels/1-training-table', 'levels/2-weed-hunt', 'levels/3-crop-doctor', 'levels/4-water-predictor', 'levels/5-new-season-harvest', 'levels/6-harvest-supper'],
    'wildlife-detective': ['game', 'reserve', 'levels/0-the-quiet-river', 'levels/1-night-cameras', 'levels/2-follow-ripple', 'levels/3-rain-on-the-river', 'levels/4-the-whole-picture', 'levels/5-the-case-board', 'levels/6-the-rescue-plan', 'levels/7-the-river-at-dawn'],
    'power-city': ['game', 'city', 'island', 'levels/0-opening', 'levels/1-demand-detective', 'levels/2-weather-watch', 'levels/3-battery-boss', 'levels/4-grid-balancer', 'levels/5-blackout-challenge', 'levels/6-closing'] };
  for (const [g, dirs] of Object.entries(games46)) for (const d of dirs) want.push(...dirFiles(`concepts/${g}/${d}`, play));
  // Chapter 2, games 7 to 12 (built 14 to 17 Dec 2026): Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port, Rescue Crew and Rocket Base.
  // Carried exactly like games 4 to 6: each start page is eco-town/concepts/<game>/game/index.html, each has its own shared place (ground/, yard/, house/,
  // port/, valley/, base/), and each level's page is opened in a frame from <game>/levels/. They also use the level kit, the pressable effects, the debrief,
  // the discoveries, the instructions, the world files, the Eco Town music and City Streets' journey and district files (all copied here).
  // Left out as for games 4 to 6: pictures, notes, plans, demonstration pages and scripts, and hidden files (a builder's backups start with a dot).
  // Unlike City Streets, a file named scenes.js is part of the game here (Nook's Clue Chain loads its marble run's scenes from it), so only demo files are left out by name.
  const play2 = (f) => (/\.(js|css)$/.test(f) || f === 'index.html') && !/^demo/.test(f) && !f.startsWith('.');
  const games712 = { 'festival-frenzy': 'ground', 'impossible-inventions': 'yard', 'operation-surprise': 'house', 'smart-port': 'port', 'rescue-crew': 'valley', 'rocket-base': 'base' };
  for (const [g, place] of Object.entries(games712)) {
    const levels = fs.readdirSync(path.join(RD, `concepts/${g}/levels`), { withFileTypes: true }).filter((e) => e.isDirectory() && /^\d-/.test(e.name)).map((e) => `levels/${e.name}`);
    for (const d of ['game', place, ...levels]) want.push(...dirFiles(`concepts/${g}/${d}`, play2));
  }
  // Community Planners and chapter 3, games 13 to 18 (built 22 to 25 Dec 2026): Community Planners, Space Station, Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor.
  // Carried like games 7 to 12: each start page is eco-town/concepts/<game>/game/index.html, each has its own shared place (yard/, station/, basin/, hab/, dome/, ridge/, city/),
  // and each level's page is opened in a frame from <game>/levels/. Some keep files that several levels share in levels/shared/ or levels/kit/. They also use the level kit,
  // the pressable effects, the debrief, the discoveries, the instructions, the world files, the Mars chapter's shell and the places of the earlier games (all copied here).
  // Their few pictures (postcards and a porthole) stand beside the code and are copied. Left out: pictures/ folders, notes, plans, demonstration and test pages, and scripts.
  const play3 = (f) => (play2(f) || f === 'my-discoveries.html' || f.endsWith('.jpg')) && !/-test\./.test(f) && !f.startsWith('.');
  const games19 = { 'community-planners': 'yard', 'space-station': 'station', 'mars-landing': 'basin', 'mars-base': 'hab', 'mars-farm': 'dome', 'mars-signal-crisis': 'ridge', 'mars-mayor': 'city' };
  for (const [g, place] of Object.entries(games19)) {
    const levels = fs.readdirSync(path.join(RD, `concepts/${g}/levels`), { withFileTypes: true }).filter((e) => e.isDirectory() && /^(\d-|shared$|kit$)/.test(e.name)).map((e) => `levels/${e.name}`);
    for (const d of ['game', place, ...levels]) want.push(...dirFiles(`concepts/${g}/${d}`, play3));
  }
  want.push(...dirFiles('concepts/space-station/station/postcards', (f) => f.endsWith('.jpg')));   // the twenty postcards of Space Station, one for each patch
  // The shared world files (the world map screen that each game's globe button opens, the title beat and the arrival), the instructions the child moves
  // through and the discoveries (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, sections 1 to 4). Left out: their demonstration pages, scripts and pictures.
  want.push(...dirFiles('concepts/world', (f) => (/\.(js|css)$/.test(f) || f === 'index.html') && !/^demo/.test(f)));
  want.push(...dirFiles('concepts/world/mars', (f) => (/\.(js|css)$/.test(f) || f === 'index.html') && !/^(demo|far-sheet)/.test(f)));   // the map of Mars (chapter 3)
  want.push('concepts/world/mars/WORDS-WRITTEN.md');   // Mars Landing's opening reads its sentence MM1 from this file while it runs
  want.push(...dirFiles('concepts/mars-chapter/shell', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the Mars chapter's shared shell; the map uses far.js
  execFileSync(process.execPath, [path.join(RD, 'concepts/explorer/passport/ready.mjs'), '--check'], { stdio: 'inherit' });   // the Passport's list of missions with pictures is up to date (explorer/rewards-ready.js)
  want.push(...dirFiles('concepts/explorer', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the shared Explorer code: the records and the catalogue, which the maps and the Mars shell import
  want.push(...dirFiles('concepts/start-here', (f) => (/\.(js|css)$/.test(f) || f === 'offer.jpg' || f === 'index.html')));   // Game 0, "Start here": the check scripts, the demonstration page and the pictures stay out
  if (fs.existsSync(path.join(RD, 'concepts/engage'))) want.push(...dirFiles('concepts/engage', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the shared engagement pieces: sounds, bursts, waves, carrying and the rest (docs/redesign/engagement/BUILD-PLAN.md)
  want.push(...dirFiles('concepts/explorer/art', (f) => f.endsWith('.png')));   // the Future Earth Explorer badge; the scripts that take pictures stay out
  // each game's reward pictures, <game>/game/rewards/ (PART-2-SHARED-PLAN.md, section 1.6), as the games arrive. Their data, game/rewards-data.js, comes with the game's code; Eco Town's files are named one by one above, so its own is added here
  for (const rel of ['concepts/game', ...fs.readdirSync(path.join(RD, 'concepts')).map((g) => `concepts/${g}/game`)]) if (fs.existsSync(path.join(RD, rel, 'rewards'))) want.push(...dirFiles(`${rel}/rewards`, (f) => /\.(jpg|png)$/.test(f) || f === 'station.js'));   // station.js: Power City's island reads it while it runs
  want.push(...dirFiles('concepts/game', (f) => ['rewards-data.js', 'discoveries.js', 'marks.js', 'level-extras.js'].includes(f)));
  // Eco Town's creative play (Part 2): the page and its code, without the page that only the play scripts use
  want.push(...dirFiles('concepts/game/creative', (f) => (/\.(js|css)$/.test(f) || f === 'index.html') && f !== 'check-page.js'));
  // the creative play of Sky Routes, Robot Farm and Wildlife Detective (Part 2 stage 2), each in a folder of its own beside the game
  for (const d of ['sky-routes/drone-playground', 'robot-farm/my-farm', 'wildlife-detective/my-reserve']) want.push(...dirFiles(`concepts/${d}`, (f) => /\.(js|css)$/.test(f) || f === 'index.html'));
  want.push(...dirFiles('concepts/wildlife-detective/my-reserve/icons', (f) => f.endsWith('.png')));
  for (const d of ['instruct', 'discovery']) want.push(...dirFiles(`concepts/${d}`, (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));
  for (const rel of want) { fs.mkdirSync(path.dirname(path.join(NEW, rel)), { recursive: true }); fs.copyFileSync(path.join(RD, rel), path.join(NEW, rel)); }
  console.log(`eco-town/: the nineteen games (Eco Town to Power City with Community Planners, Festival Frenzy to Rocket Base, Space Station to Mars Mayor), ${want.length} files`);
}

// 5c2. the start page's background music (served from KV like the pictures, open to everyone like the start page): Land's piece
fs.mkdirSync(path.join(OUT, 'home-music'), { recursive: true });
fs.copyFileSync(path.join(here, '..', '..', 'docs', 'redesign', 'concepts', 'game', 'music', 'flowerbed-fields.mp3'), path.join(OUT, 'home-music', 'flowerbed-fields.mp3'));

// 5d. (the welcome page's script, welcome-page.js, is no longer published: the welcome film is removed for now, owner 8 Dec 2026)

// 6. security headers for Cloudflare Pages
fs.copyFileSync(path.join(here, '_headers'), path.join(OUT, '_headers'));

const total = fs.readdirSync(A, { recursive: true }).map((f) => path.join(A, f)).filter((f) => fs.statSync(f).isFile()).reduce((a, f) => a + fs.statSync(f).size, 0);
fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify(BUILD));
console.log(`Eco Town ${BUILD.version} (${BUILD.commit}, ${BUILD.date})`);
console.log(`dist/ built: index.html (start page), play.html (game), assets/${jsName} (${(js.length / 1024).toFixed(0)} KB), assets/${cssName}, model, fonts — ${(total / 1024 / 1024).toFixed(1)} MB`);
