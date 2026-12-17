# Vidéo d'accueil en nuage de points (effet capteur Kinect)

1. Profondeur image par image (Depth Anything V2 Small, ONNX, ~100 Mo, téléchargé depuis Hugging Face `onnx-community/depth-anything-v2-small`) :
   `python profondeur.py source.mp4 model.onnx depth.npy` (venv avec `onnxruntime numpy pillow`)
2. Rendu des points (orbite lente, points clairs sur ardoise) : `python rendu.py source.mp4 brut.mp4 depth.npy`
3. Compression : `ffmpeg -i brut.mp4 -c:v libx264 -preset veryslow -crf 35 -pix_fmt yuv420p -movflags +faststart -an public/video/nuage.mp4`
4. Affiches : première image en WebP 960 px (q40) et 640 px (q50).

Le même pipeline servira pour le film de Paul.
