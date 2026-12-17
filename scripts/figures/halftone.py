"""Shared halftone renderer for the site's figures.

Every figure is a set of dots on one regular lattice (style.PITCH apart, the same in every figure,
in CSS px at the size the figure is displayed). A value v in [0, 1] at a site becomes a dot of
radius v * style.R_MAX. Rings (hollow dots) encode a sign or a category. Tones come from style.py:
ink (neutral tinted toward the figure's thread), context, and the highlight: the thread colour,
drawn larger, for the one key element if the figure has one.

Data reach the lattice in four ways, all ending in the same dots:
  * a raster (an existing render), one dot per cell, sized by what lies under it (Figure.image_cells)
  * a 2D field, sampled on every style.FIELD_STEP-th site         (Figure.field)
  * a curve given in px, one dot every style.CURVE_STEP sites     (Figure.curve, Figure.circle)
  * explicit points, snapped to the nearest site                  (Figure.point, Figure.site)

Output, per figure, in public/figures/:
  <name>-<slot>.svg   the dots, one SVG per slot, drawn at the slot's exact pixel size: transparent,
                      no frame, no text. The page shows it with <img> (or <picture>, for the mobile slot).
  <name>.json         per slot: size, the labels (x, y of the baseline, anchor, text) and the
                      measured metrics. components/Figure.tsx draws the labels as live SVG <text>
                      over the dots, so they are set in the site's mono font at 13px in the
                      tertiary colour by CSS, never scaled.
Only NumPy is needed.
"""

from __future__ import annotations

import json
import math
import os
from pathlib import Path

import numpy as np

import style

PROJECTS = Path(os.environ.get("PROJECTS_DIR", Path.home() / "Projects"))
SITE = Path(__file__).resolve().parents[2]
OUT_DIR = SITE / "public" / "figures"

PRIORITY = {"highlight": 2, "ink": 1, "context": 0}


def source(*parts: str) -> Path:
    """Path inside ~/Projects (or $PROJECTS_DIR). Sources are only ever read."""
    path = PROJECTS.joinpath(*parts)
    if not path.exists():
        raise FileNotFoundError(f"source not found: {path}")
    return path


def load_npz(path: Path) -> dict[str, np.ndarray]:
    with np.load(path, allow_pickle=False) as data:
        return {key: data[key] for key in data.files}


class Axis:
    """Map data values to px, linearly or logarithmically."""

    def __init__(self, lo: float, hi: float, p0: float, p1: float, log: bool = False):
        self.log = log
        self.lo, self.hi = (math.log10(lo), math.log10(hi)) if log else (lo, hi)
        self.p0, self.p1 = p0, p1

    def __call__(self, v):
        v = np.log10(v) if self.log else np.asarray(v, float)
        return self.p0 + (v - self.lo) / (self.hi - self.lo) * (self.p1 - self.p0)


class Figure:
    def __init__(self, slot: str, thread: str, ink_mix: float = style.INK_MIX):
        self.slot = slot
        self.tones = style.tones(thread, ink_mix)
        self.width, self.height = style.SLOTS[slot]
        self.cols = int(self.width // style.PITCH)
        self.rows = int(self.height // style.PITCH)
        # centre the lattice in the slot
        self.x0 = (self.width - (self.cols - 1) * style.PITCH) / 2
        self.y0 = (self.height - (self.rows - 1) * style.PITCH) / 2
        self.dots: dict[tuple[int, int], tuple[float, str, bool]] = {}
        self.labels: list[list] = []

    # ---- coordinates -------------------------------------------------------------------
    def x(self, col: float) -> float:
        return self.x0 + col * style.PITCH

    def y(self, row: float) -> float:
        return self.y0 + row * style.PITCH

    def snap(self, x: float, y: float) -> tuple[int, int]:
        return (int(round((y - self.y0) / style.PITCH)), int(round((x - self.x0) / style.PITCH)))

    # ---- data in -----------------------------------------------------------------------
    def site(self, row: int, col: int, value: float, tone: str = "ink", ring: bool = False) -> None:
        if not (0 <= row < self.rows and 0 <= col < self.cols):
            return
        value = float(np.clip(value, 0, 1))
        if value < style.THRESHOLD:
            return
        old = self.dots.get((row, col))
        if old is None or (PRIORITY[tone], value) > (PRIORITY[old[1]], old[0]):
            self.dots[(row, col)] = (value, tone, ring)

    def point(self, x: float, y: float, value: float = 1.0, tone: str = "ink", ring: bool = False) -> tuple[int, int]:
        row, col = self.snap(x, y)
        self.site(row, col, value, tone, ring)
        return row, col

    def field(self, values: np.ndarray, box: tuple[float, float, float, float], tone: str = "ink",
              step: int = style.FIELD_STEP) -> None:
        """Sample a 2D array (row 0 at the top) on every `step`-th site inside box (x0, y0, x1, y1).
        Values are expected in -1..1; negative values are drawn as rings of radius |v|."""
        values = np.asarray(values, float)
        x0, y0, x1, y1 = box
        r0, c0 = self.snap(x0, y0)
        r1, c1 = self.snap(x1, y1)
        for row in range(r0, r1 + 1, step):
            for col in range(c0, c1 + 1, step):
                fy = (self.y(row) - y0) / (y1 - y0) * (values.shape[0] - 1)
                fx = (self.x(col) - x0) / (x1 - x0) * (values.shape[1] - 1)
                v = _bilinear(values, fy, fx)
                self.site(row, col, abs(v), tone, ring=v < 0)

    def curve(self, xs, ys, tone: str = "ink", value: float = 1.0, step: int = style.CURVE_STEP) -> list[tuple[int, int]]:
        """Place a dot every `step` sites along a polyline given in px; returns the sites used."""
        pts = np.column_stack([np.asarray(xs, float), np.asarray(ys, float)])
        seg = np.hypot(*np.diff(pts, axis=0).T)
        s = np.concatenate([[0], np.cumsum(seg)])
        spacing = step * style.PITCH
        used: list[tuple[int, int]] = []
        for target in np.arange(0, s[-1] + 1e-9, spacing):
            i = min(np.searchsorted(s, target, side="right") - 1, len(seg) - 1)
            f = 0 if seg[i] == 0 else (target - s[i]) / seg[i]
            x, y = pts[i] + f * (pts[i + 1] - pts[i])
            site = self.snap(x, y)
            if used and _near(site, used[-1], step):
                continue
            self.site(*site, value, tone)
            used.append(site)
        return used

    def circle(self, cx: float, cy: float, r: float, tone: str = "ink", value: float = 1.0) -> None:
        t = np.linspace(0, 2 * np.pi, 721)
        self.curve(cx + r * np.cos(t), cy + r * np.sin(t), tone, value)

    def image_cells(self, shape: tuple[int, int], step: int = 1):
        """For a raster of `shape` (h, w) fitted to cover the slot (centred, cropped to 16:10),
        yield (row, col, (y0, y1, x0, x1)): each `step`-th site and the pixels under its cell."""
        h, w = shape
        scale = max(self.width / w, self.height / h)          # display px per image px
        ox = (self.width - w * scale) / 2
        oy = (self.height - h * scale) / 2
        half = step * style.PITCH / 2 / scale
        for row in range(0, self.rows, step):
            for col in range(0, self.cols, step):
                cx = (self.x(col) - ox) / scale
                cy = (self.y(row) - oy) / scale
                y0, y1 = int(max(0, cy - half)), int(min(h, cy + half))
                x0, x1 = int(max(0, cx - half)), int(min(w, cx + half))
                if y0 < y1 and x0 < x1:
                    yield row, col, (y0, y1, x0, x1)

    def label(self, x: float, y: float, text: str, anchor: str = "start") -> None:
        """A label whose baseline is at y."""
        self.labels.append([round(x, 1), round(y, 1), anchor, text])

    # ---- data out ----------------------------------------------------------------------
    def radius(self, value: float, tone: str = "ink") -> float:
        scale = style.HIGHLIGHT_SCALE if tone == "highlight" else 1
        return max(style.R_MIN, value * style.R_MAX * scale)

    def metrics(self) -> dict:
        area = 0.0
        radii = []
        for (value, tone, ring) in self.dots.values():
            r = self.radius(value, tone)
            radii.append(r)
            area += 2 * math.pi * (r - style.RING_STROKE / 2) * style.RING_STROKE if ring else math.pi * r * r
        highlights = sum(1 for (_, tone, _) in self.dots.values() if tone == "highlight")
        return {
            "slot": self.slot, "size": f"{self.width}x{self.height}", "dots": len(self.dots),
            "pitch": style.PITCH, "r_max_used": round(max(radii), 2) if radii else 0,
            "ink_fraction": round(area / (self.width * self.height), 4), "highlight_dots": highlights,
        }

    def svg(self, title: str) -> str:
        groups: dict[tuple[str, bool], list[str]] = {}
        for (row, col), (value, tone, ring) in sorted(self.dots.items()):
            r = self.radius(value, tone) - (style.RING_STROKE / 2 if ring else 0)
            x, y = self.x(col), self.y(row)
            groups.setdefault((tone, ring), []).append(
                f"M{_n(x - r)} {_n(y)}a{_n(r)} {_n(r)} 0 1 0 {_n(2 * r)} 0a{_n(r)} {_n(r)} 0 1 0 {_n(-2 * r)} 0"
            )
        paths = []
        for tone in ("context", "ink", "highlight"):
            for ring in (False, True):
                d = groups.get((tone, ring))
                if not d:
                    continue
                colour = self.tones[tone]
                paint = (f'fill="none" stroke="{colour}" stroke-width="{style.RING_STROKE}"' if ring
                         else f'fill="{colour}"')
                paths.append(f'<path {paint} d="{"".join(d)}"/>')
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.width} {self.height}" '
            f'width="{self.width}" height="{self.height}">'
            f"<title>{_escape(title)}</title>" + "".join(paths) + "</svg>\n"
        )

    def save(self, name: str, title: str) -> dict:
        OUT_DIR.mkdir(parents=True, exist_ok=True)
        path = OUT_DIR / f"{name}-{self.slot}.svg"
        path.write_text(self.svg(title))
        m = self.metrics()
        meta_path = OUT_DIR / f"{name}.json"
        meta = json.loads(meta_path.read_text()) if meta_path.exists() else {}
        meta[self.slot] = {"width": self.width, "height": self.height, "labels": self.labels, "metrics": m}
        meta_path.write_text(json.dumps(meta, ensure_ascii=False, indent=1) + "\n")
        lo, hi = style.INK_BAND
        band = "ok" if lo <= m["ink_fraction"] <= hi else "OUTSIDE BAND"
        print(f"wrote {path.relative_to(SITE)} ({path.stat().st_size / 1024:.0f} KB)  "
              f"dots {m['dots']}  r_max {m['r_max_used']}  ink {m['ink_fraction']:.4f} [{band}]  highlight dots {m['highlight_dots']}")
        return m


def _bilinear(values: np.ndarray, fy: float, fx: float) -> float:
    r0 = int(np.clip(math.floor(fy), 0, values.shape[0] - 1))
    c0 = int(np.clip(math.floor(fx), 0, values.shape[1] - 1))
    r1, c1 = min(r0 + 1, values.shape[0] - 1), min(c0 + 1, values.shape[1] - 1)
    a, b = fy - r0, fx - c0
    top = values[r0, c0] * (1 - b) + values[r0, c1] * b
    bottom = values[r1, c0] * (1 - b) + values[r1, c1] * b
    return float(top * (1 - a) + bottom * a)


def _near(a: tuple[int, int], b: tuple[int, int], step: int) -> bool:
    return max(abs(a[0] - b[0]), abs(a[1] - b[1])) < step


def _n(v: float) -> str:
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def _escape(text: str) -> str:
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
