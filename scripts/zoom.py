import sys, subprocess, os, glob
from PIL import Image
# usage: zoom.py <pdf> <page> <outdir> [dpi] [bands]
pdf, page, outdir = sys.argv[1], int(sys.argv[2]), sys.argv[3]
dpi = sys.argv[4] if len(sys.argv) > 4 else "220"
bands = int(sys.argv[5]) if len(sys.argv) > 5 else 3
os.makedirs(outdir, exist_ok=True)
base = os.path.join(outdir, "z%03d" % page)
subprocess.run(["pdftoppm", "-r", dpi, "-f", str(page), "-l", str(page), "-png", "-singlefile", pdf, base], check=True)
im = Image.open(base + ".png").convert("L")
w, h = im.size
step = h // bands
for i in range(bands):
    top = max(0, i * step - 40); bot = min(h, (i + 1) * step + 40)
    im.crop((0, top, w, bot)).save("%s_%d.png" % (base, i + 1))
print(w, h, bands)
