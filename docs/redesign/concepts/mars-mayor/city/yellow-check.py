"""Yellow means clickable. Counts the pixels of each sample picture's picture area (above Florence's band) that lie within 38 of the button yellow #ffd257. The round map button in the corner is left out, because it can be pressed. 150 or more fails.
    python3 yellow-check.py <a folder of pictures>"""
import sys, os
from PIL import Image
import numpy as np
bad = 0
for f in sorted(os.listdir(sys.argv[1])):
    if not f.endswith('.png'): continue
    im = np.asarray(Image.open(os.path.join(sys.argv[1], f)).convert('RGB')).astype(int); a = im[:im.shape[0] - 150]; m = ((a - [255, 210, 87]) ** 2).sum(2) < 38 * 38; m[:84, :84] = False; n = int(m.sum()); bad += n >= 150
    where = ''
    if n: ys, xs = np.nonzero(m); where = f', near x {int(np.median(xs))}, y {int(np.median(ys))}'
    print(f"{'passes' if n < 150 else 'FAILS '} {f} {n} pixels{where}")
print('All passed.' if not bad else f'{bad} did not pass.'); sys.exit(1 if bad else 0)
