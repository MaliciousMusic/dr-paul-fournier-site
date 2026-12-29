# Generates every image of the seal from public/logo/sceau-paul-fournier.svg: the header mask, the icons, the 1024 px versions.
# Run from the project's folder: python3 tools/logo.py   (needs inkscape and Pillow)
import os, subprocess, tempfile
from PIL import Image, ImageChops, ImageDraw
P = 'public/'
ENCRE, PAPIER = (27, 25, 22), (247, 244, 238)
f = os.path.join(tempfile.mkdtemp(), 'sceau.png') # a folder only this user can open
subprocess.run(['inkscape', P + 'logo/sceau-paul-fournier.svg', '-o', f, '-w', '4096', '-b', 'white'], check=True, capture_output=True)
grand = Image.open(f).convert('L')
rond = ImageChops.invert(grand).getbbox()          # the seal alone, without its margin
encre = ImageChops.invert(grand.crop(rond))        # 255 where there is ink
disque = Image.new('L', encre.size, 0); ImageDraw.Draw(disque).ellipse((0, 0, encre.width - 1, encre.height - 1), fill=255)

def pose(taille, marge, fond=None):
    """the seal in ink on paper, in a square with that margin; outside the ring: transparent, or the given colour"""
    n = taille - 2 * marge; e = encre.resize((n, n), Image.LANCZOS); d = disque.resize((n, n), Image.LANCZOS)
    s = Image.composite(Image.new('RGB', (n, n), ENCRE), Image.new('RGB', (n, n), PAPIER), e)
    o = Image.new('RGBA', (taille, taille), (*fond, 255) if fond else (*PAPIER, 0))
    s.putalpha(d); o.alpha_composite(s, (marge, marge)); return o

pose(48, 2).save(P + 'favicon-48.png', optimize=True)
pose(192, 8).save(P + 'favicon-192.png', optimize=True)
pose(180, 19, PAPIER).convert('RGB').save(P + 'apple-touch-icon.png', optimize=True)
m = Image.new('RGBA', (320, 320), (0, 0, 0, 0)); a = Image.new('L', (320, 320), 0)
a.paste(encre.resize((298, 298), Image.LANCZOS), (11, 11)); m.putalpha(a)
m.save(P + 'logo/sceau-masque.webp', quality=80, alpha_quality=90, method=6)
u = grand.resize((1024, 1024), Image.LANCZOS).convert('RGB')
u.save(P + 'logo/sceau-final-paul-fournier.png', optimize=True); u.save(P + 'logo/sceau-final-paul-fournier.webp', quality=88, method=6)
print('ok')
