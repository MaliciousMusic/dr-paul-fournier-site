# Fond de la page d'accueil : nuage de points d'encre (taille variable, en 3D)

Le navigateur dessine les points en direct (WebGL2, `src/components/NuageFond.astro`) à partir d'une petite vidéo de données :
moitié gauche = ton de l'image, moitié droite = profondeur. Netteté parfaite à toute résolution, ~1,4 Mo.

1. Profondeur image par image (Depth Anything V2 Small, ONNX, ~100 Mo, Hugging Face `onnx-community/depth-anything-v2-small`),
   dans un venv avec `onnxruntime numpy pillow` : `python profondeur.py source.mp4 model.onnx depth.npy`
2. Vidéo de données 2×384×216 : `python donnees.py source.mp4 depth.npy public/video/nuage-donnees.mp4` (écrit aussi `nuage-donnees-0.npy`)
3. Affiches (mêmes calculs que le shader) : `python affiche.py nuage-donnees-0.npy public/video/nuage.png 960 540`
   et `python affiche.py nuage-donnees-0.npy public/video/nuage-640.png 640 360` (PNG indexé transparent : la couleur de fond est celle de la page)

Le même pipeline servira pour le film de Paul. Les constantes (profondeur, taille des points, orbite) sont identiques
dans `affiche.py` et dans le shader : les changer aux deux endroits.
