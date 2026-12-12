"""Monte les captures avant / après des pilotes côte à côte (lot 5K).

python3 -I work/v4/composer_captures.py <dossier des captures brutes> → docs/v4/captures/pilotes/<écran>.png
Deux hauteurs d'écran au plus (1688 px) par colonne, 96 couleurs : de quoi comparer sans alourdir le dépôt.
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

src, dst, H = sys.argv[1], 'docs/v4/captures/pilotes', 1688
police = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16)
os.makedirs(dst, exist_ok=True)
for n in sorted({f.rsplit('-', 1)[0] for f in os.listdir(src) if f.endswith('.png')}):
    cols = []
    for v, lib in (('avant', 'Avant (cd1f726)'), ('apres', 'Après (V4)')):
        f = f'{src}/{n}-{v}.png'
        im = Image.open(f).convert('RGB') if os.path.exists(f) else None
        cols.append((lib, im.crop((0, 0, 390, min(H, im.height))) if im else None))
    h = max(im.height if im else 200 for _, im in cols)
    c = Image.new('RGB', (800, h + 34), 'white'); d = ImageDraw.Draw(c)
    for k, (lib, im) in enumerate(cols):
        x = k * 410; d.text((x + 8, 8), lib, fill=(16, 45, 50), font=police)
        if im: c.paste(im, (x, 34))
        else: d.text((x + 8, 60), 'Écran absent dans cette version', fill=(120, 120, 120), font=police)
    c.quantize(colors=96).save(f'{dst}/{n}.png', optimize=True)
    print(n)
