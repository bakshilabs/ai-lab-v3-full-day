# python3 sheet.py <width>: puts the pictures of pictures/play-<width>/ on one contact sheet, sheet.jpg (or sheet-<width>.jpg when the width is not 1280)
import sys, glob, os
from PIL import Image, ImageDraw
w = sys.argv[1] if len(sys.argv) > 1 else '1280'; here = os.path.dirname(os.path.abspath(__file__)); f = sorted(glob.glob(f'{here}/pictures/play-{w}/*.jpg')); tw = 480; first = Image.open(f[0]); th = tw * first.height // first.width
s = Image.new('RGB', (4 * (tw + 8) + 8, -(-len(f) // 4) * (th + 28) + 8), '#fffaf0'); d = ImageDraw.Draw(s)
for k, p in enumerate(f): x = 8 + k % 4 * (tw + 8); y = 8 + k // 4 * (th + 28); s.paste(Image.open(p).resize((tw, th), Image.LANCZOS), (x, y)); d.text((x + 2, y + th + 5), os.path.basename(p)[:-4], fill='#1f2a44')
s.save(f'{here}/sheet{"" if w == "1280" else "-" + w}.jpg', quality=82); print(len(f), s.size)
