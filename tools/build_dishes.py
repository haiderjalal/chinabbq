"""
Builds one life-size (metres) GLB per menu dish in public/models/<id>.glb.

    python3 tools/build_dishes.py

Method (same approach as the Crema Lounge Hi Tea model):
  * a ceramic plate (lathe of revolution, 24 cm, real rim profile)
  * the food as a heightfield dome over a superellipse footprint, photo-mapped
    top-down from a crop of the dish, and displaced by that crop's luminance
    (noodle strands, rice grains, dumpling folds show up as relief)

Sources:
  * noodles and polao: the restaurant's own top-down photos (public/gallery/, public/menu/)
  * all other dishes: the printed-menu crops in public/menu/<id>.jpg

Geometry is built, not scanned. To upgrade a dish to a real scan, drop a .glb of the same
name into public/models/ and the AR page will use it instead; no code change needed.
"""

from __future__ import annotations

import io
import json
import math
import shutil
import struct
import subprocess
from pathlib import Path

import cv2
import numpy as np
import trimesh
from PIL import Image
from trimesh.visual import TextureVisuals
from trimesh.visual.material import PBRMaterial

ROOT = Path(__file__).resolve().parent.parent
MENU = ROOT / "public" / "menu"
GALLERY = ROOT / "public" / "gallery"
OUT = ROOT / "public" / "models"
RNG = np.random.default_rng(7)

PLATE_R = 0.12  # 24 cm plate

# Per-dish source photo and food shape. Heights are in metres above the plate floor.
# (photo, plate centre in px, crop side in px). The polao photo is stored sideways.
REAL_TOP = {
    "fried-beef-noodles": (ROOT / "public" / "menu" / "fried-beef-noodles.jpg", (555, 565), 560),
    "beef-polao": (ROOT / "public" / "menu" / "beef-polao.jpg", (640, 470), 520),
}

# style -> (height, dome power, dome q, displacement, bumps, roughness, footprint radius)
STYLES = {
    "noodle": (0.040, 1.6, 0.55, 0.0040, 0.15, 0.45, 0.095),
    "rice": (0.024, 2.0, 0.50, 0.0020, 0.10, 0.70, 0.088),
    "dumpling": (0.022, 2.2, 0.60, 0.0015, 0.35, 0.55, 0.085),
    "salad": (0.026, 1.8, 0.65, 0.0020, 0.12, 0.50, 0.088),
    "dry": (0.020, 2.0, 0.55, 0.0015, 0.10, 0.60, 0.085),
    "bbq": (0.018, 2.4, 0.60, 0.0010, 0.25, 0.60, 0.085),
}

STYLE_OF = {
    "beef-noodles": "noodle", "sauce-noodles": "noodle", "fried-beef-noodles": "noodle",
    "stir-fried-noodles": "noodle", "cold-beef-noodles": "noodle", "chicken-fried-noodles": "noodle",
    "vermicelli": "noodle", "egg-fried-rice": "rice", "beef-polao": "rice", "chinese-rice": "rice",
    "beef-dumplings": "dumpling", "chicken-dumplings": "dumpling", "fried-dumplings": "dumpling",
    "hot-sour-dumplings": "dumpling",
    "cold-beef-salad": "salad", "cucumber-salad": "salad", "cold-three-shreds": "salad",
    "cold-potato": "salad", "cold-gluten": "salad", "cold-black-fungus": "salad",
    "cold-tofu-skin": "salad", "cold-broccoli": "salad", "cold-soybean": "salad",
    "mutton-bbq": "bbq", "beef-bbq": "bbq", "chicken-wings": "bbq", "chicken-sausage": "bbq",
    "potato-bbq": "bbq", "pancake": "bbq", "prawn-bbq": "bbq",
}


# ------------------------------------------------------------------ textures


def square_crop(path: Path, centre=None, side_px=None, out: int = 512) -> np.ndarray:
    """Square crop of a photo as RGB, resized: the footprint maps onto a square texture."""
    img = cv2.cvtColor(cv2.imread(str(path)), cv2.COLOR_BGR2RGB)
    h, w = img.shape[:2]
    cx, cy = centre if centre else (w / 2, h / 2)
    s = int(side_px or min(h, w))
    x0, y0 = int(max(0, cx - s / 2)), int(max(0, cy - s / 2))
    crop = img[y0 : y0 + s, x0 : x0 + s]
    return cv2.resize(crop, (out, out), interpolation=cv2.INTER_AREA)


def to_texture(rgb: np.ndarray, max_side: int = 512) -> Image.Image:
    h, w = rgb.shape[:2]
    s = min(1.0, max_side / max(h, w))
    rgb = cv2.resize(rgb, (max(8, int(w * s)), max(8, int(h * s))), interpolation=cv2.INTER_AREA)
    buf = io.BytesIO()
    Image.fromarray(rgb).save(buf, format="JPEG", quality=82)
    buf.seek(0)
    return Image.open(buf)


def luminance(rgb: np.ndarray) -> np.ndarray:
    g = cv2.GaussianBlur(cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY), (5, 5), 0).astype(np.float32) / 255
    return g - g.mean()


def material(tex: Image.Image | None, rough: float, metal: float = 0.0, color=None) -> PBRMaterial:
    return PBRMaterial(
        baseColorTexture=tex,
        baseColorFactor=color if color is not None else [255, 255, 255, 255],
        roughnessFactor=rough,
        metallicFactor=metal,
        doubleSided=False,
    )


# ------------------------------------------------------------------ geometry


def smooth_field(x, z, scale: float, k: int = 6) -> np.ndarray:
    out = np.zeros_like(x)
    for _ in range(k):
        ang = RNG.uniform(0, 2 * math.pi)
        freq = 2 * math.pi / (scale * RNG.uniform(0.7, 1.4))
        out += np.sin(freq * (math.cos(ang) * x + math.sin(ang) * z) + RNG.uniform(0, 2 * math.pi))
    return out / math.sqrt(k / 2)


def dome(a, b, height, rgb, *, n=2.0, p=2.0, q=0.5, rough=0.7, disp=0.0, bumps=0.0, bump_scale=0.03, rings=24, segs=72):
    """Closed dome over a superellipse footprint, photo mapped top-down, displaced by luminance."""
    t = np.linspace(0, 1, rings + 1)[1:]
    th = np.linspace(0, 2 * math.pi, segs, endpoint=False)
    c, s = np.cos(th), np.sin(th)
    radius = (np.abs(c / a) ** n + np.abs(s / b) ** n) ** (-1 / n)
    T, _ = np.meshgrid(t, th, indexing="ij")
    X = T * radius * c
    Z = T * radius * s
    Y = height * np.clip(1 - T**p, 0, 1) ** q
    U = 0.5 + 0.49 * X / (radius * c).max()
    V = 0.5 - 0.49 * Z / (radius * s).max()
    inner = 1 - np.clip(T, 0, 1) ** 6
    if bumps:
        Y = Y + height * bumps * smooth_field(X, Z, bump_scale) * inner * 0.5
    if disp:
        lum = luminance(rgb)
        h, w = lum.shape
        Y = Y + disp * lum[((1 - V) * (h - 1)).astype(int), (U * (w - 1)).astype(int)] * inner * 2
    Y = np.maximum(Y, 0)

    verts = [[0, height, 0], *np.stack([X, Y, Z], -1).reshape(-1, 3)]
    uvs = [[0.5, 0.5], *np.stack([U, V], -1).reshape(-1, 2)]
    R, S = len(t), segs
    idx = lambda r, k: 1 + r * S + (k % S)  # noqa: E731
    faces = [[0, idx(0, k + 1), idx(0, k)] for k in range(S)]
    for r in range(R - 1):
        for k in range(S):
            a0, a1, b0, b1 = idx(r, k), idx(r, k + 1), idx(r + 1, k), idx(r + 1, k + 1)
            faces += [[a0, a1, b1], [a0, b1, b0]]
    base = len(verts)
    verts.append([0, 0, 0])
    uvs.append([0.5, 0.5])
    for k in range(S):
        x, _, z = verts[idx(R - 1, k)]
        verts.append([x, 0, z])
        uvs.append(uvs[idx(R - 1, k)])
    faces += [[base, base + 1 + k, base + 1 + (k + 1) % S] for k in range(S)]

    mesh = trimesh.Trimesh(np.array(verts, np.float32), np.array(faces), process=False)
    if mesh.face_normals[0][1] < 0:
        mesh.invert()
    mesh.visual = TextureVisuals(uv=np.array(uvs, np.float32), material=material(to_texture(rgb), rough))
    return mesh


def lathe(profile, rgb, *, segs=96, rough=0.3, color=None) -> trimesh.Trimesh:
    """Solid of revolution around +y. Profile is (radius, y) pairs from the foot up and across the rim."""
    pts = np.array(profile, np.float32)
    th = np.linspace(0, 2 * math.pi, segs + 1)
    verts, uvs = [], []
    for j, (r, y) in enumerate(pts):
        for k, a in enumerate(th):
            verts.append([r * math.cos(a), y, r * math.sin(a)])
            uvs.append([k / segs, j / max(1, len(pts) - 1)])
    faces, W = [], segs + 1
    for j in range(len(pts) - 1):
        for k in range(segs):
            a0, a1, b0, b1 = j * W + k, j * W + k + 1, (j + 1) * W + k, (j + 1) * W + k + 1
            faces += [[a0, b1, a1], [a0, b0, b1]]
    mesh = trimesh.Trimesh(np.array(verts, np.float32), np.array(faces), process=False)
    mesh.visual = TextureVisuals(uv=np.array(uvs, np.float32), material=material(to_texture(rgb), rough, 0.0, color))
    return mesh


def plate() -> trimesh.Trimesh:
    """Cream stoneware plate: foot, rounded wall, a rim that curls outward, and a shallow well."""
    profile = [
        (0.0, 0.0), (0.060, 0.0), (0.068, 0.003), (0.095, 0.006), (0.112, 0.011), (0.119, 0.017),
        (0.1215, 0.0215), (0.119, 0.0235), (0.110, 0.0215), (0.090, 0.0150), (0.0, 0.0150),
    ]
    cream = np.full((8, 8, 3), [236, 228, 214], np.uint8)
    return lathe(profile, cream, rough=0.22)


# ------------------------------------------------------------------ export


def jpeg_textures(glb: bytes, quality: int = 82) -> bytes:
    """trimesh embeds PNGs (about 4x larger); re-encode the material images as JPEG."""
    json_len = struct.unpack("<I", glb[12:16])[0]
    tree = json.loads(glb[20 : 20 + json_len])
    bin_start = 20 + json_len + 8
    blob = glb[bin_start : bin_start + struct.unpack("<I", glb[20 + json_len : 24 + json_len])[0]]
    views = tree["bufferViews"]
    swapped = {}
    for image in tree.get("images", []):
        view = views[image["bufferView"]]
        raw = blob[view.get("byteOffset", 0) : view.get("byteOffset", 0) + view["byteLength"]]
        buf = io.BytesIO()
        Image.open(io.BytesIO(raw)).convert("RGB").save(buf, format="JPEG", quality=quality, optimize=True)
        swapped[image["bufferView"]] = buf.getvalue()
        image["mimeType"] = "image/jpeg"
    out = bytearray()
    for i, view in enumerate(views):
        data = swapped.get(i) or blob[view.get("byteOffset", 0) : view.get("byteOffset", 0) + view["byteLength"]]
        out += b"\0" * (-len(out) % 4)
        view["byteOffset"], view["byteLength"] = len(out), len(data)
        out += data
    out += b"\0" * (-len(out) % 4)
    tree["buffers"] = [{"byteLength": len(out)}]
    js = json.dumps(tree, separators=(",", ":")).encode()
    js += b" " * (-len(js) % 4)
    total = 12 + 8 + len(js) + 8 + len(out)
    return struct.pack("<III", 0x46546C67, 2, total) + struct.pack("<I4s", len(js), b"JSON") + js + struct.pack("<I4s", len(out), b"BIN\0") + bytes(out)


def export_glb(scene: trimesh.Scene) -> bytes:
    for mesh in scene.geometry.values():
        normals = mesh.vertex_normals.copy()
        normals[np.linalg.norm(normals, axis=1) < 1e-6] = [0.0, 1.0, 0.0]
        mesh.vertex_normals = normals
    return jpeg_textures(scene.export(file_type="glb", include_normals=True))


# ------------------------------------------------------------------ build


def build_dish(dish_id: str) -> bytes:
    style = STYLE_OF.get(dish_id, "dry")
    height, p, q, disp, bumps, rough, radius = STYLES[style]
    if dish_id in REAL_TOP:
        src, centre, side = REAL_TOP[dish_id]
        rgb = square_crop(src, centre, side)
    else:
        rgb = square_crop(MENU / f"{dish_id}.jpg")

    scene = trimesh.Scene()
    scene.add_geometry(plate(), node_name="plate")
    # The food sits on the plate well (y = 0.015), with its footprint inside the rim.
    food = dome(radius, radius, height, rgb, p=p, q=q, disp=disp, bumps=bumps, rough=rough)
    food.apply_translation([0, 0.015, 0])
    scene.add_geometry(food, node_name="food")
    return export_glb(scene)


def compress(path: Path) -> None:
    """Quantise positions, normals and UVs to 16-bit (about a third smaller). Needs npx; skipped without it."""
    npx = shutil.which("npx")
    if not npx:
        return
    tmp = path.with_suffix(".tmp.glb")
    subprocess.run(
        [npx, "-y", "@gltf-transform/cli@4", "optimize", str(path), str(tmp), "--compress", "quantize",
         "--texture-compress", "false", "--simplify", "false", "--instance", "false"],
        check=True, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    tmp.replace(path)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    ids = sorted(p.stem for p in MENU.glob("*.jpg"))
    for dish_id in ids:
        data = build_dish(dish_id)
        path = OUT / f"{dish_id}.glb"
        path.write_bytes(data)
        compress(path)
        print(f"{dish_id:28s} {path.stat().st_size / 1024:6.0f} KB")
    print(f"Done: {len(ids)} models in {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
