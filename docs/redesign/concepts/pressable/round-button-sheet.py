# Makes the contact sheet of the round-button check (BACKLOG-4-6-SHARED-PLAN.md, section 3.6): one row for each game, with the level, the game's map and
# the world map reached from it, and a last row with the house button on the world map. Run: python3 round-button-sheet.py [out.jpg]
import os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
PIC = os.path.join(HERE, 'pictures', 'round-button')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(PIC, 'sheet.jpg')
GAMES = [('1', 'eco', 'Eco Town'), ('2', 'roads', 'City Streets'), ('3', 'sky', 'Sky Routes'), ('4', 'robot', 'Robot Farm'), ('5', 'wild', 'Wildlife Detective'), ('6', 'power', 'Power City')]
W, H, PAD, LAB = 480, 270, 10, 22
try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
except OSError:
    FONT = ImageFont.load_default()
rows = [[(f'{n}a-{g}-level.jpg', f'{name}: a level'), (f'{n}b-{g}-map.jpg', f'{name}: its map'), (f'{n}c-{g}-world.jpg', f'{name}: the world map')] for n, g, name in GAMES]
rows.append([('7-world-house.jpg', 'World map: the house button (site only)')])
sheet = Image.new('RGB', (PAD + 3 * (W + PAD), PAD + len(rows) * (H + LAB + PAD)), (30, 34, 44))
d = ImageDraw.Draw(sheet)
for r, row in enumerate(rows):
    for c, (f, label) in enumerate(row):
        x, y = PAD + c * (W + PAD), PAD + r * (H + LAB + PAD)
        d.text((x, y + 2), label, fill=(240, 240, 240), font=FONT)
        p = os.path.join(PIC, f)
        if os.path.exists(p):
            sheet.paste(Image.open(p).convert('RGB').resize((W, H), Image.LANCZOS), (x, y + LAB))
        else:
            d.rectangle([x, y + LAB, x + W, y + LAB + H], outline=(200, 60, 60), width=3); d.text((x + 10, y + LAB + 10), 'missing', fill=(200, 60, 60), font=FONT)
sheet.save(OUT, quality=82)
print(OUT, sheet.size, os.path.getsize(OUT))
