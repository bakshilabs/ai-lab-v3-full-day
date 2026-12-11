# Makes the contact sheets of the pictures of quiz-check.mjs: four pictures in a row, each with its name under it, about 2000 pixels wide,
# 24 pictures to a sheet, in the order record, size, question, moment. Writes pictures/quiz-rethink/sheet.jpg, sheet-2.jpg and so on.
#   python3 quiz-sheets.py
import os, re
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); d = os.path.join(here, 'pictures', 'quiz-rethink')
RECS = ['sample', 'poor', 'none', 'whole', 'wideslow', 'fallback', 'noway']
def key(f):
  m = re.match(r'^(\w+)-(\d+)x(\d+)-q(\d)-(\d)-', f)
  return (RECS.index(m.group(1)) if m.group(1) in RECS else 99, int(m.group(2)), int(m.group(4)), int(m.group(5)), f) if m else (999, 0, 0, 0, f)
files = sorted([f for f in os.listdir(d) if f.endswith('.jpg') and not f.startswith('sheet')], key=key)
TW, TH, GAP, LAB, PER, ROWS = 492, 277, 8, 30, 4, 6
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
except Exception: font = ImageFont.load_default()
for old in [f for f in os.listdir(d) if f.startswith('sheet')]: os.remove(os.path.join(d, old))
pages = [files[i:i + PER * ROWS] for i in range(0, len(files), PER * ROWS)]
for n, page in enumerate(pages):
  rows = (len(page) + PER - 1) // PER
  sheet = Image.new('RGB', (PER * TW + (PER + 1) * GAP, rows * (TH + LAB) + (rows + 1) * GAP), (238, 234, 224)); dr = ImageDraw.Draw(sheet)
  for i, f in enumerate(page):
    im = Image.open(os.path.join(d, f)).convert('RGB'); im.thumbnail((TW, TH), Image.LANCZOS)
    x, y = GAP + (i % PER) * (TW + GAP), GAP + (i // PER) * (TH + LAB + GAP)
    sheet.paste(im, (x, y)); dr.text((x + 4, y + TH + 5), f[:-4], fill=(31, 42, 68), font=font)
  name = 'sheet.jpg' if n == 0 else f'sheet-{n + 1}.jpg'; sheet.save(os.path.join(d, name), quality=84); print(name, sheet.size, len(page), 'pictures')
