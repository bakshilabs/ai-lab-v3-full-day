# Makes a before-and-after contact sheet: one row for each pair of pictures, the old look on the left and the new look on the right.
#   python3 sheet.py out.jpg "Title" before1.jpg after1.jpg "caption 1" [before2.jpg after2.jpg "caption 2" ...]
import sys
from PIL import Image, ImageDraw, ImageFont

out, title, rest = sys.argv[1], sys.argv[2], sys.argv[3:]
rows = [rest[i:i + 3] for i in range(0, len(rest), 3)]
W, GAP, HEAD, CAP = 760, 16, 64, 40
font = lambda size: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', size)
pics = []
for b, a, cap in rows:
    ib, ia = Image.open(b).convert('RGB'), Image.open(a).convert('RGB')
    h = round(ib.height * W / ib.width)
    pics.append((ib.resize((W, h)), ia.resize((W, round(ia.height * W / ia.width))), cap, h))
H = HEAD + sum(CAP + h + GAP for *_, h in pics) + GAP
sheet = Image.new('RGB', (GAP * 3 + W * 2, H), '#fffaf0')
d = ImageDraw.Draw(sheet)
d.text((GAP, 14), title, fill='#1f2a44', font=font(26))
d.text((GAP, HEAD - 22), 'Before', fill='#9a3b20', font=font(16)); d.text((GAP * 2 + W, HEAD - 22), 'After', fill='#1c7a45', font=font(16))
y = HEAD
for ib, ia, cap, h in pics:
    d.text((GAP, y + 10), cap, fill='#1f2a44', font=font(17))
    y += CAP
    sheet.paste(ib, (GAP, y)); sheet.paste(ia, (GAP * 2 + W, y))
    y += h + GAP
sheet.save(out, quality=82)
print(out, sheet.size)
