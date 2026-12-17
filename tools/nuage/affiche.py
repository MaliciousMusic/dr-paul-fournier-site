# Still of the dot cloud: same maths as the canvas in src/components/VideoFond.astro, supersampled for crisp dots.
import sys, math, numpy as np
from PIL import Image, ImageDraw
fr = np.load(sys.argv[1]); out = sys.argv[2]; OW, OH = int(sys.argv[3]), int(sys.argv[4])
GH, GW = fr.shape[0], fr.shape[1]//2; T, D = fr[:, :GW], fr[:, GW:]
SS = 3; cw, ch = OW*SS, OH*SS
A = 16/9; F = 1.5; S = max(ch, cw/A)*1.06; esp = S/GH*F/3.3
img = Image.new('RGB', (cw, ch), (247,244,238)); dr = ImageDraw.Draw(img)
for j in range(GH):
    for i in range(GW):
        d = float(D[j,i])
        if d < 0.2: continue
        t = float(T[j,i]); Z = 2.2 + (1-d)*2.4
        X = ((i+0.5)/GW-0.5)*A*Z/F; Y = ((j+0.5)/GH-0.5)*Z/F
        px = cw/2 + X/Z*F*S; py = ch/2 + Y/Z*F*S
        near = max(0.0, min(1.0, 1-(Z-2.2)/2.4))
        k = (1-t)**1.25*(0.55+0.45*near) + 0.06*near
        r = esp*0.66*min(1.0, k)
        if r < 0.35*SS: continue
        dr.ellipse((px-r, py-r, px+r, py+r), fill=(27,25,22))
img.resize((OW, OH), Image.LANCZOS).save(out, quality=int(sys.argv[5]) if len(sys.argv) > 5 else 72, method=6)
