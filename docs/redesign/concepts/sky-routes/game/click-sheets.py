# Makes the before-and-after contact sheets of the click revision (7 Dec 2026) from the pictures of two whole plays with --every.
#   python3 click-sheets.py pictures/click/before pictures/click/after pictures/click/sheets
# For each group (the map, the opening, each level, the rule book, the debrief and the questions) it makes one sheet: each row is one step,
# with the picture before at the left and the picture after at the right, matched by name. Each sheet is 2 x 1160 + gaps, about 2340 pixels wide.
import sys, os, re
from PIL import Image, ImageDraw, ImageFont
before, after, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
TW, TH, GAP, HEAD = 1160, 653, 8, 34
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
except Exception: font = ImageFont.load_default()
def names(d):
  # the first picture of a step wins, so that a level played again later (whose pictures have the same names) does not replace the first play
  out = {}
  for f in sorted(os.listdir(d), key=lambda f: int(re.match(r'^(\d+)', f).group(1)) if re.match(r'^\d+', f) else 0):
    if f.endswith('.jpg') and re.match(r'^\d+-', f): out.setdefault(re.sub(r'^\d+-', '', f[:-4]), f)
  return out
B, A = names(before), names(after)
order = [k for k in sorted(set(B) | set(A), key=lambda k: (A.get(k) or B.get(k)))]
GROUPS = [('map', lambda k: k.startswith('map') or k.startswith('arrival')), ('opening', lambda k: k.startswith('opening')),
  ('landing-pads', lambda k: k.startswith('landing-pads')), ('pilot-licence', lambda k: k.startswith('pilot-licence')), ('sky-rules', lambda k: k.startswith('sky-rules')),
  ('make-way', lambda k: k.startswith('make-way')), ('thirty-in-the-sky', lambda k: k.startswith('thirty-in-the-sky')),
  ('debrief-and-questions', lambda k: k.startswith('rule-book') and re.search(r'debrief|q\d', k)), ('rule-book', lambda k: k.startswith('rule-book') and not re.search(r'debrief|q\d', k))]
for g, test in GROUPS:
  keys = [k for k in order if test(k)]
  if not keys: continue
  for part in range(0, len(keys), 8):
    ks = keys[part:part + 8]
    sheet = Image.new('RGB', (2 * TW + 3 * GAP, len(ks) * (TH + HEAD + GAP) + GAP), (34, 34, 34)); d = ImageDraw.Draw(sheet)
    for r, k in enumerate(ks):
      y = GAP + r * (TH + HEAD + GAP)
      for c, (src, files, tag) in enumerate([(before, B, 'before'), (after, A, 'after')]):
        x = GAP + c * (TW + GAP); d.text((x + 4, y + 4), f'{tag}: {k}', fill=(240, 240, 240), font=font)
        if k in files: sheet.paste(Image.open(os.path.join(src, files[k])).convert('RGB').resize((TW, TH)), (x, y + HEAD))
        else: d.text((x + 20, y + HEAD + 20), '(no picture of this step)', fill=(200, 200, 200), font=font)
    name = f'{g}.jpg' if len(keys) <= 8 else f'{g}-{part // 8 + 1}.jpg'
    sheet.save(os.path.join(out, name), quality=80); print(os.path.join(out, name), sheet.size)
