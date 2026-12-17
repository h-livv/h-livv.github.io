"""Figs. 6–8 — the original Penrose, Tempest and Janus renders, restyled to a blue duotone.

Sources: public/images/projects/{penrose,tempest,janus}.webp, the images these projects have
always shown (renders from the projects themselves). Nothing is redrawn, re-simulated or added:
each image keeps its pixels' geometry; only its colours change.

Duotone, per pixel, from the luminance Y = 0.2126 R + 0.7152 G + 0.0722 B:
  levels   black point lo = 8th percentile of Y, white point hi = 99.5th percentile,
           t = clip((Y - lo) / (hi - lo), 0, 1) ** 1.1
  ramp     background (#0e0f10) at t = 0 -> blue (the simulation thread) at t = 0.7
           -> the highlight tint (blue mixed 45% with #f0f0f2) at t = 1
Framing: Penrose and Tempest are cropped to 16:10 about their centre; Janus, a 2.5:1 render,
is fitted inside 16:10 on the background colour, since a crop would cut off its forward cone.
The outer 10 display px of each image fade linearly into the background, so no rectangle edge
shows. Each slot is exported at twice its display size, but never above the source's own
resolution (Tempest's source is 514 px wide), and no blur is applied.
Output: <name>-<slot>.webp and <name>.json describing the slots. Needs Pillow (WebP) and NumPy.
"""

import json

import numpy as np
from PIL import Image

import style
from halftone import OUT_DIR, SITE

SRC = SITE / "public" / "images" / "projects"
SLOTS = ["third", "page", "mobile"]
BG = "#0e0f10"
TINT = style.mix(style.THREADS["blue"], "#f0f0f2", 0.45)
FADE = 10                                   # display px
FIGURES = {"penrose": ("penrose-render", "cover"),
           "tempest": ("tempest-surface", "cover"),
           "janus": ("janus-tracks", "contain")}


def rgb(hex_: str) -> np.ndarray:
    return np.array([int(hex_[i:i + 2], 16) for i in (1, 3, 5)], float)


def duotone(img: np.ndarray) -> np.ndarray:
    y = 0.2126 * img[..., 0] + 0.7152 * img[..., 1] + 0.0722 * img[..., 2]
    lo, hi = np.percentile(y, 8), np.percentile(y, 99.5)
    t = np.clip((y - lo) / (hi - lo), 0, 1) ** 1.1
    bg, blue, tint = rgb(BG), rgb(style.THREADS["blue"]), rgb(TINT)
    a = np.clip(t / 0.7, 0, 1)[..., None]
    b = np.clip((t - 0.7) / 0.3, 0, 1)[..., None]
    out = np.where(t[..., None] <= 0.7, bg + (blue - bg) * a, blue + (tint - blue) * b)
    return out


def render(src: np.ndarray, w: int, h: int, mode: str) -> Image.Image:
    """Fit the duotone into w x h display px, at 2x (capped at the source's resolution)."""
    sh, sw = src.shape[:2]
    if mode == "cover":                      # crop the source to 16:10 about its centre
        if sw / sh > w / h:
            cw = round(sh * w / h); x0 = (sw - cw) // 2; src = src[:, x0:x0 + cw]
        else:
            ch = round(sw * h / w); y0 = (sh - ch) // 2; src = src[y0:y0 + ch]
        sh, sw = src.shape[:2]
        k = min(2.0, sw / w)                 # output px per display px
        ow, oh = round(w * k), round(h * k)
        box = (ow, oh)
    else:                                    # fit inside, on the background
        k = min(2.0, sw / w)
        ow, oh = round(w * k), round(h * k)
        s = min(ow / sw, oh / sh)
        box = (round(sw * s), round(sh * s))
    img = Image.fromarray(src.round().clip(0, 255).astype(np.uint8)).resize(box, Image.LANCZOS)
    arr = np.asarray(img, float)
    # fade the outer FADE display px into the background
    f = FADE * k
    ramp = lambda n: np.clip(np.minimum(np.arange(n) + 0.5, n - np.arange(n) - 0.5) / f, 0, 1)
    m = np.outer(ramp(arr.shape[0]), ramp(arr.shape[1]))[..., None]
    arr = rgb(BG) + (arr - rgb(BG)) * m
    canvas = Image.new("RGB", (ow, oh), tuple(int(v) for v in rgb(BG)))
    canvas.paste(Image.fromarray(arr.round().astype(np.uint8)), ((ow - box[0]) // 2, (oh - box[1]) // 2))
    return canvas


def main() -> None:
    for key, (name, mode) in FIGURES.items():
        src = duotone(np.asarray(Image.open(SRC / f"{key}.webp").convert("RGB"), dtype=float))
        meta = {}
        for slot in SLOTS:
            w, h = style.SLOTS[slot]
            out = render(src, w, h, mode)
            out.save(OUT_DIR / f"{name}-{slot}.webp", quality=90, method=6)
            meta[slot] = {"width": w, "height": h, "labels": [], "format": "webp"}
            print(f"{name}-{slot}.webp  {out.size[0]}x{out.size[1]} for {w}x{h} display")
        (OUT_DIR / f"{name}.json").write_text(json.dumps(meta, indent=1) + "\n")


if __name__ == "__main__":
    main()
