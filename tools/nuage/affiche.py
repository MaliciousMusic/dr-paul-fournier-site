# Still of the dot cloud: same maths as the canvas in src/components/VideoFond.astro, supersampled for crisp dots.
import sys, math, numpy as np
from PIL import Image, ImageDraw
fr = np.load(sys.argv[1]); out = sys.argv[2]; OW, OH = int(sys.argv[3]), int(sys.argv[4])
GH, GW = fr.shape[0], fr.shape[1]//2; T, D = fr[:, :GW], fr[:, GW:]
SS = 3; cw, ch = OW*SS, OH*SS
A = 16/9; F = 1.5; S = max(ch, cw/A)*1.06; esp = S/GH*F/3.3
img = Image.new('RGBA', (cw, ch), (27,25,22,0)); dr = ImageDraw.Draw(img)   # transparent: the page's own colour shows through
for j in range(GH):
    for i in range(GW):
        d = float(D[j,i])
        if d < 0.02: continue
        t = float(T[j,i]); Z = 2.2 + (1-d)*3.2
        X = ((i+0.5)/GW-0.5)*A*Z/F; Y = ((j+0.5)/GH-0.5)*Z/F
        px = cw/2 + X/Z*F*S; py = ch/2 + Y/Z*F*S
        near = max(0.0, min(1.0, 1-(Z-2.2)/3.2))
        s = min(1.0, max(0.0, (t - 0.1) / 0.75)); s = s*s*(3 - 2*s)      # S-curve on tone
        k = math.sqrt(0.05 + 0.95*(1 - s)*(0.35 + 0.65*near))          # dot area follows darkness
        r = esp*0.74*k
        if r < 0.22*SS: continue
        dr.ellipse((px-r, py-r, px+r, py+r), fill=(27,25,22,255))
img = img.resize((OW, OH), Image.LANCZOS)
# ink at four opacity levels on transparent: a tiny indexed PNG, and the page's own colour behind it
a = img.getchannel('A').point(lambda v: min(3, round(v / 85)))
p = Image.new('P', img.size); p.putpalette([174, 171, 165] * 4)   # --nuage, light warm grey; p.putdata(list(a.getdata()))
p.save(out, optimize=True, transparency=bytes([0, 85, 170, 255]))
