# Kinect-style point cloud from a 2D clip: pseudo-depth from tone, back-projected, orbiting camera, dots on dark slate.
import subprocess, sys, numpy as np
from PIL import Image, ImageFilter
SRC, OUT, DEPTH = sys.argv[1], sys.argv[2], sys.argv[3]
W, H = 1280, 720; OW, OH = 960, 540
MAX = int(sys.argv[4]) if len(sys.argv) > 4 else 10**9
DP = np.load(DEPTH).astype(np.float32)
LO, HI = np.percentile(DP, 4), np.percentile(DP, 99.5)   # one scale for the whole clip: no flicker
FPS = 30000/1001
dec = subprocess.Popen(['ffmpeg','-v','error','-i',SRC,'-f','rawvideo','-pix_fmt','gray','-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{OW}x{OH}','-r','30000/1001','-i','-',
  '-c:v','libx264','-preset','slow','-crf','30','-pix_fmt','yuv420p','-movflags','+faststart','-an',OUT], stdin=subprocess.PIPE)
SX, SY = 2, 4                                   # columns every 2 px, rows every 3 px: the scan-line texture
vs, us = np.mgrid[0:H:SY, 0:W:SX]
us = us.astype(np.float32); vs = vs.astype(np.float32)
rng = np.random.default_rng(7)
keep = rng.random(us.shape) > 0.18              # fixed speckle dropout, like structured light holes
f = 1100.0; cx, cy = W/2, H/2
BG = np.array([27,25,22], np.float32); DOT = np.array([247,244,238], np.float32)
prev = None; n = 0
while True:
    if n >= MAX: break
    b = dec.stdout.read(W*H)
    if len(b) < W*H: break
    g = np.frombuffer(b, np.uint8).reshape(H, W)
    im = Image.fromarray(g)
    k = min(n, len(DP)-1)
    dn = np.clip((DP[k]-LO)/(HI-LO), 0, 1)        # model depth, 1 = nearest
    d = np.asarray(Image.fromarray(dn).resize((W, H), Image.BILINEAR), np.float32)
    if prev is not None: d = 0.55*prev + 0.45*d   # temporal smoothing, no flicker
    prev = d
    gf = g.astype(np.float32)/255
    hp = gf - np.asarray(im.filter(ImageFilter.GaussianBlur(3)), np.float32)/255   # fine detail: edges, folds, faces
    tex = np.clip(0.5 + 2.2*hp, 0, 1)[::SY, ::SX]
    dd = d[::SY, ::SX]
    far = dd < 0.22                               # out of the sensor's range: the far wall falls away
    m = keep & ~far
    Z = 2.2 + (1 - dd)*2.4                        # metres
    X = (us - cx)/f*Z; Y = (vs - cy)/f*Z
    t = n/FPS
    yaw = np.radians(9*np.sin(2*np.pi*t/14)); pitch = np.radians(3*np.sin(2*np.pi*t/9))
    pz = 3.3                                       # orbit around the middle of the scene
    Zc = Z - pz
    X2 = X*np.cos(yaw) + Zc*np.sin(yaw); Z2 = -X*np.sin(yaw) + Zc*np.cos(yaw)
    Y2 = Y*np.cos(pitch) - Z2*np.sin(pitch); Z3 = Y*np.sin(pitch) + Z2*np.cos(pitch) + pz
    sc = 1.08
    px = (X2/Z3*f*sc*OW/W + OW/2).astype(np.int32); py = (Y2/Z3*f*sc*OH/H + OH/2).astype(np.int32)
    near = np.clip(1 - (Z3 - 2.2)/2.2, 0, 1)
    inten = np.clip(0.30 + 0.85*near**1.1, 0, 1) * (0.62 + 0.70*tex)
    ok = m & (px>=0)&(px<OW)&(py>=0)&(py<OH)
    buf = np.zeros((OH, OW), np.float32)
    np.maximum.at(buf, (py[ok], px[ok]), inten[ok])
    glow = np.asarray(Image.fromarray((buf*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6)), np.float32)/255
    a = np.clip(buf*1.15 + glow*0.6, 0, 1)[..., None]
    frame = (BG*(1-a) + DOT*a).astype(np.uint8)
    enc.stdin.write(frame.tobytes()); n += 1
    if n == 120: Image.fromarray(frame).save(OUT.rsplit('.',1)[0]+'-affiche.png')
enc.stdin.close(); enc.wait(); print('frames', n)
