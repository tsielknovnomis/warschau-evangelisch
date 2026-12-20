"""Split the real Luther rose (public/brand/lutherrose.png) into colour layers.

Usage: uv run --with pillow --with numpy scripts/rose_layers.py
Writes public/brand/rose/{grey,cross,heart,rose,ground,ring}.png (3x size, crisp edges).
The reel shows grey.png and fades the colour layers in one by one.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public/brand/lutherrose.png"
OUT = ROOT / "public/brand/rose"
UP = 3
PALETTE = {
    "ring": (240, 188, 20), "ground": (33, 115, 190), "petal": (255, 255, 255),
    "leaf": (0, 128, 0), "heart": (220, 45, 60), "line": (0, 0, 0),
}
GREY = {"ring": 201, "ground": 169, "petal": 243, "leaf": 143, "heart": 163, "line": 110, "cross": 132}

im = Image.open(SRC).convert("RGBA")
a = np.asarray(im).astype(np.float32)
h, w = a.shape[:2]
names = list(PALETTE)
dist = np.stack([((a[..., :3] - np.array(PALETTE[n])) ** 2).sum(-1) for n in names], -1)
cls = dist.argmin(-1)
yy, xx = np.mgrid[0:h, 0:w]
inside = (a[..., 3] > 128) & (np.hypot(xx - (w - 1) / 2, yy - (h - 1) / 2) <= min(w, h) / 2 + 3)
masks = {n: ((cls == i) & inside).astype(np.float32) for i, n in enumerate(names)}


def component(mask: np.ndarray, seed: tuple[int, int]) -> np.ndarray:
    """Connected region of `mask` around `seed` (x, y)."""
    grown = np.zeros((h, w), bool)
    grown[seed[1], seed[0]] = True
    while True:
        nxt = (np.asarray(Image.fromarray(grown).filter(ImageFilter.MaxFilter(3))) > 0) & mask
        if (nxt == grown).all():
            return grown
        grown = nxt


# The cross and the heart are single connected shapes; anything else of their colour
# (outlines, anti-aliased ray edges) belongs to the line work.
cx, cy = w // 2, h // 2
black, red = masks["line"] > 0, masks["heart"] > 0
cross = component(black, (cx, cy))
heart = component(red, (cx - 60, cy))
masks["cross"] = cross.astype(np.float32)
masks["heart"] = heart.astype(np.float32)
masks["line"] = ((black & ~cross) | (red & ~heart)).astype(np.float32)


def up(m: np.ndarray) -> np.ndarray:
    big = Image.fromarray((m * 255).astype(np.uint8)).resize((w * UP, h * UP), Image.BICUBIC)
    return np.clip((np.asarray(big).astype(np.float32) / 255 - 0.5) * 5 + 0.5, 0, 1)


big = {n: up(m) for n, m in masks.items()}


def layer(parts: dict[str, tuple[int, int, int]]) -> Image.Image:
    rgb = np.zeros((h * UP, w * UP, 3), np.float32)
    alpha = np.zeros((h * UP, w * UP), np.float32)
    for n, c in parts.items():
        m = big[n]
        rgb = rgb * (1 - m[..., None]) + np.array(c, np.float32) * m[..., None]
        alpha = np.maximum(alpha, m)
    return Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), "RGBA")


OUT.mkdir(parents=True, exist_ok=True)
order = ["ring", "ground", "petal", "leaf", "heart", "line", "cross"]
layer({n: (GREY[n],) * 3 for n in order}).save(OUT / "grey.png")
layer({"cross": (0, 0, 0)}).save(OUT / "cross.png")
layer({"heart": PALETTE["heart"]}).save(OUT / "heart.png")
layer({"petal": PALETTE["petal"], "leaf": PALETTE["leaf"], "line": (0, 0, 0)}).save(OUT / "rose.png")
layer({"ground": PALETTE["ground"]}).save(OUT / "ground.png")
layer({"ring": PALETTE["ring"]}).save(OUT / "ring.png")
print("ok", w * UP, h * UP)
