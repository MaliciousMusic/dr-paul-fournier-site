# Depth Anything V2 Small on every frame -> depth.npy (frames x 360 x 640, float16, larger = nearer)
import subprocess, sys, time, numpy as np, onnxruntime as ort
from PIL import Image
SRC, MOD, OUT = sys.argv[1:4]
W, H = 1280, 720; IW, IH = 924, 518
s = ort.InferenceSession(MOD, providers=['CUDAExecutionProvider', 'CPUExecutionProvider'])
print('provider', s.get_providers()[0]); nom = s.get_inputs()[0].name
dec = subprocess.Popen(['ffmpeg','-v','error','-i',SRC,'-f','rawvideo','-pix_fmt','rgb24','-'], stdout=subprocess.PIPE)
mean = np.array([0.485,0.456,0.406],np.float32); std = np.array([0.229,0.224,0.225],np.float32)
out = []; t0 = time.time()
while True:
    b = dec.stdout.read(W*H*3)
    if len(b) < W*H*3: break
    im = Image.frombuffer('RGB',(W,H),b).resize((IW,IH), Image.BICUBIC)
    x = ((np.asarray(im,np.float32)/255 - mean)/std).transpose(2,0,1)[None]
    d = s.run(None, {nom: x})[0][0]
    out.append(np.asarray(Image.fromarray(d.astype(np.float32)).resize((640,360), Image.BILINEAR), np.float16))
np.save(OUT, np.stack(out)); print(len(out), 'frames', round(time.time()-t0), 's')
