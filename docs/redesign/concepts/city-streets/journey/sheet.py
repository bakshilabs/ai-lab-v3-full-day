# Makes one contact sheet of the pictures in a folder:  python3 sheet.py pictures/play
import sys, glob, os
from PIL import Image
d = sys.argv[1]; fs = sorted(f for f in glob.glob(os.path.join(d, '*.jpg')) if 'sheet' not in f); cols = 3; w, h = 853, 507
W = Image.new('RGB', (cols * w, ((len(fs) + cols - 1) // cols) * h), 'white')
for i, f in enumerate(fs): W.paste(Image.open(f).resize((w, int(w * Image.open(f).height / 1280))).crop((0, 0, w, h)), ((i % cols) * w, (i // cols) * h))
W.save(os.path.join(d, 'sheet.jpg'), quality=84); print(len(fs), 'pictures on', os.path.join(d, 'sheet.jpg'))
