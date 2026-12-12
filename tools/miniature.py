# Crea le miniature WebP (larghezza massima 640 px) delle immagini usate come copertina delle schede.
# Uso: python3 -I tools/miniature.py file1.jpg file2.jpg ...  (nomi relativi a img/)
# Le miniature vanno in img/t/ e si rigenerano solo se manca il file o l'originale è più recente. Niente EXIF.
import os, sys
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img')
os.makedirs(os.path.join(root, 't'), exist_ok=True)
for name in sys.argv[1:]:
    src = os.path.join(root, name)
    dst = os.path.join(root, 't', os.path.splitext(name)[0] + '.webp')
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
        continue
    with Image.open(src) as im:
        im = im.convert('RGB')
        if im.width > 640:
            im = im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS)
        im.save(dst, 'WEBP', quality=72, method=6)
    print('miniatura', dst)
