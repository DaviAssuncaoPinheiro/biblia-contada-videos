# Folha de contato: python3 tools/folha.py <pasta> <prefixo> <f1,f2,...> <saida.jpg> [colunas]
import sys
from PIL import Image, ImageDraw, ImageFont
pasta, pre, fs, out = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(",")], sys.argv[4]
cols = int(sys.argv[5]) if len(sys.argv) > 5 else 3
ims = [Image.open(f"{pasta}/{pre}{f:04d}.jpg") for f in fs]
tw = 640; th = int(ims[0].height * tw / ims[0].width)
rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cols * tw, rows * th), "#111")
d = ImageDraw.Draw(S)
try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
except Exception: font = ImageFont.load_default()
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * tw, (i // cols) * th
    S.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    lab = f"{i+1:02d}  f{f}  {f/30:.2f}s"
    d.rectangle([x, y, x + 260, y + 30], fill="#000a"); d.text((x + 6, y + 3), lab, fill="#fff", font=font)
S.save(out, quality=90)
print(out, S.size)
