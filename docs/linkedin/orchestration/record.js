// Records orchestration.html frame by frame and builds orchestration.gif and sheet.jpg.
// Usage: node record.js <outDir> [framesDir]
//   outDir    where orchestration.gif and sheet.jpg are written. If outDir holds
//             profile.jpg, it is inlined as a data URI and drawn as the owner's photo;
//             without it the neutral person icon is used.
//   framesDir where the PNG frames go (default: outDir/frames).
// Needs the pre-installed Playwright, ffmpeg and ImageMagick (montage).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');

const HERE = __dirname;
const FPS = 12;
const OUT = path.resolve(process.argv[2] || HERE);
const FRAMES_DIR = path.resolve(process.argv[3] || path.join(OUT, 'frames'));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.rmSync(FRAMES_DIR, { recursive: true, force: true });
  fs.mkdirSync(FRAMES_DIR, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(HERE, 'orchestration.html') + '?still');
  await page.evaluate(async () => { await document.fonts.load('800 40px Inter'); await document.fonts.load('600 22px Inter'); await document.fonts.ready; });

  const photo = path.join(OUT, 'profile.jpg');
  if (fs.existsSync(photo)) {
    const uri = 'data:image/jpeg;base64,' + fs.readFileSync(photo).toString('base64');
    const ok = await page.evaluate(src => window.setProfile(src), uri);
    console.log(ok ? 'profile photo used' : 'profile.jpg could not be decoded; person icon used');
  } else {
    console.log('no profile.jpg; person icon used');
  }

  const duration = await page.evaluate(() => window.DURATION);
  const n = Math.round(duration * FPS);
  const canvas = await page.$('canvas');
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.setTime(t), i / FPS);
    await canvas.screenshot({ path: path.join(FRAMES_DIR, `f${String(i).padStart(4, '0')}.png`) });
  }
  await browser.close();

  const gif = path.join(OUT, 'orchestration.gif');
  const pal = path.join(FRAMES_DIR, 'palette.png');
  const input = ['-framerate', String(FPS), '-i', path.join(FRAMES_DIR, 'f%04d.png')];
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...input, '-vf', 'palettegen=max_colors=192:stats_mode=full', pal]);
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...input, '-i', pal,
    '-lavfi', 'paletteuse=dither=none:diff_mode=rectangle', '-loop', '0', gif]);

  // contact sheet of twelve evenly spaced frames
  const picks = [];
  for (let k = 0; k < 12; k++) picks.push(path.join(FRAMES_DIR, `f${String(Math.floor(k * n / 12) + 6).padStart(4, '0')}.png`));
  execFileSync('montage', [...picks, '-tile', '4x3', '-geometry', '600x450+6+6', '-background', '#888888', '-quality', '85', path.join(OUT, 'sheet.jpg')]);
  console.log('frames', n, 'gif bytes', fs.statSync(gif).size);
})();
