# Packs the clip for the browser: left half = tone, right half = depth (1 = near), 160x90 each, smoothed in time.
import subprocess, sys, numpy as np
from PIL import Image, ImageFilter
SRC, DEPTH, OUT = sys.argv[1:4]
W, H = 1280, 720; GW, GH = 224, 126
DP = np.load(DEPTH).astype(np.float32); LO, HI = np.percentile(DP, 4), np.percentile(DP, 99.5)
dec = subprocess.Popen(['ffmpeg','-v','error','-i',SRC,'-f','rawvideo','-pix_fmt','gray','-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','gray','-s',f'{GW*2}x{GH}','-r','30000/1001','-i','-',
  '-vf','fps=24','-c:v','libx264','-preset','veryslow','-crf','14','-pix_fmt','yuv420p','-movflags','+faststart','-an',OUT], stdin=subprocess.PIPE)
pt = pd = None; n = 0; first = None
while True:
    b = dec.stdout.read(W*H)
    if len(b) < W*H: break
    src = Image.frombuffer('L',(W,H),b)
    t = np.asarray(src.resize((GW,GH), Image.BOX), np.float32)/255
    tb = np.asarray(src.resize((GW,GH), Image.BOX).filter(ImageFilter.GaussianBlur(1.6)), np.float32)/255
    t = np.clip(t + 1.1*(t - tb), 0, 1)            # local contrast: edges of faces, arms, instruments
    lo, hi = np.percentile(t, 2), np.percentile(t, 98); t = np.clip((t-lo)/(hi-lo), 0, 1)
    d = np.clip((DP[min(n,len(DP)-1)]-LO)/(HI-LO), 0, 1)
    d = np.asarray(Image.fromarray(d).resize((GW,GH), Image.BOX), np.float32)
    pt = t if pt is None else 0.5*pt + 0.5*t
    pd = d if pd is None else 0.6*pd + 0.4*d
    fr = np.concatenate([pt, pd], 1)
    if first is None: first = fr.copy(); np.save(OUT.rsplit('.',1)[0]+'-0.npy', first)
    enc.stdin.write((fr*255).round().astype(np.uint8).tobytes()); n += 1
enc.stdin.close(); enc.wait(); print(n, 'frames')
