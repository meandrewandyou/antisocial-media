# Small versions of assets/photos for the main screen. Needs Pillow. Usage: python3 scripts/make-thumbs.py
import re
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
cats = re.findall(r"^\s+c\('(\w+)'.*?'#(\w{6})'", (root / 'src/data/categories.ts').read_text(), re.M)
out = root / 'assets/thumbs'
out.mkdir(exist_ok=True)
CELL = (132, 176)  # one of 8 x 4 cells in the strip on the Everything card
strip = Image.new('RGB', (CELL[0] * 8, CELL[1] * 4))
# The fade into the tile colour is part of the picture, so the phone does not draw 32 gradients.
fade = Image.new('L', (1, 400))
for y in range(400):
    fade.putpixel((0, y), round(255 * max(0, (y / 399 - 0.35) / 0.65)))
fade = fade.resize((540, 400))
for i, (cat, bg) in enumerate(cats):
    photo = Image.open(root / f'assets/photos/{cat}.webp').convert('RGB')
    tile = Image.composite(Image.new('RGB', (540, 400), '#' + bg), ImageOps.fit(photo, (540, 400), Image.LANCZOS), fade)
    tile.save(out / f'{cat}.webp', quality=78, method=6)
    strip.paste(ImageOps.fit(photo, CELL, Image.LANCZOS), (i % 8 * CELL[0], i // 8 * CELL[1]))
strip.save(out / 'all.webp', quality=78, method=6)
print(len(cats), 'thumbs')
