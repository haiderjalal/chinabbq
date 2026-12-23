"""
Writes WebP and AVIF copies next to every JPEG in public/menu and public/gallery.
The site serves AVIF first, then WebP, then the JPEG (see src/components/Picture.js).

    python3 tools/build_images.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DIRS = [ROOT / "public" / "menu", ROOT / "public" / "gallery"]

for folder in DIRS:
    for jpg in sorted(folder.glob("*.jpg")):
        img = Image.open(jpg).convert("RGB")
        img.save(jpg.with_suffix(".webp"), "WEBP", quality=78, method=6)
        img.save(jpg.with_suffix(".avif"), "AVIF", quality=50, speed=6)
        print(f"{jpg.relative_to(ROOT)}  jpg {jpg.stat().st_size // 1024} KB  "
              f"webp {jpg.with_suffix('.webp').stat().st_size // 1024} KB  "
              f"avif {jpg.with_suffix('.avif').stat().st_size // 1024} KB")
