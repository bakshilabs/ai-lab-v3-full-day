# One contact sheet of the pictures of test-b.mjs.  python3 test-b-sheet.py <folder of pictures> <sheet.jpg> [part,part]
import sys, os
from PIL import Image, ImageDraw
folder, out = sys.argv[1], sys.argv[2]; only = tuple(sys.argv[3].split(',')) if len(sys.argv) > 3 else ('carry', 'dom', 'hold', 'pull', 'notch', 'turn', 'rub', 'hand', 'toy', 'lamp')
names = [f for p in only for f in sorted(os.listdir(folder)) if f.startswith(p + '-') and f.endswith('.png')]
w, h, n = 384, 216, 6; sheet = Image.new('RGB', (w * n, (h + 20) * -(-len(names) // n)), 'white'); d = ImageDraw.Draw(sheet)
for i, f in enumerate(names):
    x, y = i % n * w, i // n * (h + 20); sheet.paste(Image.open(os.path.join(folder, f)).convert('RGB').resize((w, h), Image.LANCZOS), (x, y + 20)); d.text((x + 4, y + 4), f[:-4], fill='black')
sheet.save(out, quality=88); print(out, len(names), sheet.size)
