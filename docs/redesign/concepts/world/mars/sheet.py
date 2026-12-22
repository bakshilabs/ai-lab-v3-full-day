# A contact sheet of the pictures in one folder: python3 sheet.py <folder> <out.jpg> [columns] [width of each] [part of a name]
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1:3]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4; w = int(sys.argv[4]) if len(sys.argv) > 4 else 420; part = sys.argv[5] if len(sys.argv) > 5 else ''
fs = [f for f in sorted(glob.glob(d + '/*.jpg')) if part in f and os.path.abspath(f) != os.path.abspath(out)]; ims = [Image.open(f) for f in fs]; h = round(w * ims[0].height / ims[0].width); rows = -(-len(fs) // cols)
S = Image.new('RGB', (cols * (w + 8) + 8, rows * (h + 26) + 8), '#fff'); D = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(fs, ims)): x, y = 8 + (i % cols) * (w + 8), 8 + (i // cols) * (h + 26); S.paste(im.resize((w, h)), (x, y)); D.text((x, y + h + 4), os.path.basename(f)[:-4], fill='#222')
S.save(out, quality=88); print(out, len(fs), 'pictures')
