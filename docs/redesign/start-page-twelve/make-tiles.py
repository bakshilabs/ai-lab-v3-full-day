import sys, json
from PIL import Image
spec = json.load(open(sys.argv[1])); out = sys.argv[2]
for name, (src, x, y, w) in spec.items():
    h = round(w * 9 / 16); im = Image.open(src).convert('RGB').crop((x, y, x + w, y + h)).resize((800, 450), Image.LANCZOS)
    im.save(f'{out}/{name}.webp', quality=82, method=6); print(name, src, (x, y, w, h))
