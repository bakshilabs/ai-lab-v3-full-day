"""Mars is never yellow (BUILDER-RULES.md, section 3, rule 1). Reports every colour in the picture area with a hue from 35 to 70 degrees and a saturation above 40 per cent
that lies outside the things that can be pressed.
    python3 colour-check.py <a folder of pictures, or one picture> [--allow=x,y,w,h ...]
Beside each picture a file of the same name ending in .json may hold { "picture": [x, y, w, h], "press": [[x, y, w, h], ...] }; shoot.mjs writes it.
A few pixels are the soft edges of a jpeg; more than 0.05 per cent of the picture area fails. Very dark colours (value under 12 per cent) have no hue an eye can see."""
import sys, os, json
from PIL import Image
paths = [a for a in sys.argv[1:] if not a.startswith('--')]; allow = [[int(v) for v in a[8:].split(',')] for a in sys.argv[1:] if a.startswith('--allow=')]
files = []
for p in paths: files += [os.path.join(p, f) for f in sorted(os.listdir(p)) if f.endswith('.jpg') and f != 'sheet.jpg'] if os.path.isdir(p) else [p]
bad = 0
for f in files:
    im = Image.open(f).convert('RGB'); W, H = im.size; j = f.rsplit('.', 1)[0] + '.json'; info = json.load(open(j)) if os.path.exists(j) else {}
    x0, y0, w, h = info.get('picture', [0, 0, W, H]); keep = info.get('press', []) + allow; im = im.crop((x0, y0, min(W, x0 + w), min(H, y0 + h))); w, h = im.size; px = im.load(); n = 0; tot = 0; cell = {}
    for y in range(0, h, 2):
        row = [k for k in keep if k[1] - y0 <= y <= k[1] - y0 + k[3]]
        for x in range(0, w, 2):
            if any(k[0] - x0 <= x <= k[0] - x0 + k[2] for k in row): continue
            tot += 1; r, g, b = px[x, y]; hi = max(r, g, b); lo = min(r, g, b)
            if hi < 31 or hi == lo or (hi - lo) / hi <= .4: continue
            d = hi - lo; hue = (60 * ((g - b) / d) % 360) if hi == r else 60 * ((b - r) / d) + 120 if hi == g else 60 * ((r - g) / d) + 240
            if 35 <= hue <= 70: n += 1; c = (x // 40, y // 40); cell.setdefault(c, [0, (r, g, b)]); cell[c][0] += 1
    share = 100 * n / max(1, tot); ok = share <= .05; bad += not ok; worst = max(cell.items(), key=lambda q: q[1][0]) if cell else None
    print(f"{'passes' if ok else 'FAILS '} {os.path.basename(f):16} {share:.3f} per cent of the picture" + (f", most near x {worst[0][0]*40+20}, y {worst[0][1]*40+20}, for example rgb{worst[1][1]}" if worst else ''))
print('All passed.' if not bad else f'{bad} did not pass.'); sys.exit(1 if bad else 0)
