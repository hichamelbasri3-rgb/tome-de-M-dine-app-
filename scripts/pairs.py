import sys, subprocess, glob, os
from PIL import Image, ImageDraw

# usage: pairs.py <pdf> <first> <last> <dpi> <outdir> [per_image]
pdf, first, last, dpi, outdir = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5]
per = int(sys.argv[6]) if len(sys.argv) > 6 else 2
os.makedirs(outdir, exist_ok=True)
for f in glob.glob(os.path.join(outdir, "*")):
    os.remove(f)
subprocess.run(["pdftoppm", "-r", dpi, "-f", str(first), "-l", str(last), "-png", pdf, os.path.join(outdir, "pg")], check=True)
files = sorted(glob.glob(os.path.join(outdir, "pg-*.png")))
n = 0
for i in range(0, len(files), per):
    chunk = files[i:i + per]
    ims = []
    for j, f in enumerate(chunk):
        im = Image.open(f).convert("L")
        d = ImageDraw.Draw(im)
        d.rectangle((0, 0, 56, 16), fill=0)
        d.text((3, 2), "p%d" % (first + i + j), fill=255)
        ims.append(im)
    w = sum(im.size[0] for im in ims)
    h = max(im.size[1] for im in ims)
    sheet = Image.new("L", (w, h), 255)
    x = 0
    for im in ims:
        sheet.paste(im, (x, 0))
        x += im.size[0]
    n += 1
    sheet.save(os.path.join(outdir, "v%02d.png" % n))
print(n, "images", sheet.size)
