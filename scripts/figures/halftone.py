"""Shared halftone renderer for the site's figures.

Every figure is drawn on the same kind of plate: a regular lattice of dot sites at a fixed
pitch. A data value v in [0, 1] at a site becomes a dot whose radius is proportional to v
(r = v * r_max). Sites below the visibility threshold are left to the faint floor lattice, which
is drawn once as an SVG pattern so that empty regions still read as "measured and empty".

Data enter the lattice in three ways, all ending in the same dots:
  * a 2D scalar field, resampled onto a rectangular region of sites      (Plate.field)
  * geometry (curves, points) rasterised as a soft distance field         (Plate.polyline, Plate.disc)
  * explicit per-site values for discrete data                            (Plate.site)

Two layers exist: "ink" (the neutral data colour) and "accent" (the single highlight colour,
reserved for the one point each figure is about). A site can also be drawn as a ring
(hollow dot) to encode a sign or a category without adding a colour.

Only NumPy is needed. Output is a standalone SVG with a fixed viewBox.
"""

from __future__ import annotations

import math
import os
from dataclasses import dataclass, field as dc_field
from pathlib import Path

import numpy as np

# Keep in step with the site tokens in app/globals.css.
INK = "#dcddd8"
FLOOR = "#e6e6e3"
LABEL = "#8f9396"
ACCENT = "#5fd4be"
FONT = "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace"

PROJECTS = Path(os.environ.get("PROJECTS_DIR", Path.home() / "Projects"))
SITE = Path(__file__).resolve().parents[2]
OUT_DIR = SITE / "public" / "figures"


def source(*parts: str) -> Path:
    """Path inside ~/Projects (or $PROJECTS_DIR). Sources are only ever read."""
    path = PROJECTS.joinpath(*parts)
    if not path.exists():
        raise FileNotFoundError(f"source not found: {path}")
    return path


def load_npz(path: Path) -> dict[str, np.ndarray]:
    with np.load(path, allow_pickle=False) as data:
        return {key: data[key] for key in data.files}


@dataclass
class Region:
    """A rectangle of lattice sites: rows r0..r1-1, columns c0..c1-1."""

    r0: int
    r1: int
    c0: int
    c1: int

    @property
    def rows(self) -> int:
        return self.r1 - self.r0

    @property
    def cols(self) -> int:
        return self.c1 - self.c0


@dataclass
class Plate:
    width: int = 960
    height: int = 600
    pitch: float = 12.0
    margin: float = 18.0
    threshold: float = 0.06
    labels: list[str] = dc_field(default_factory=list)

    def __post_init__(self) -> None:
        self.cols = int((self.width - 2 * self.margin) // self.pitch) + 1
        self.rows = int((self.height - 2 * self.margin) // self.pitch) + 1
        # centre the lattice in the canvas
        self.x0 = (self.width - (self.cols - 1) * self.pitch) / 2
        self.y0 = (self.height - (self.rows - 1) * self.pitch) / 2
        shape = (self.rows, self.cols)
        self.ink = np.zeros(shape)
        self.accent = np.zeros(shape)
        self.ring = np.zeros(shape, dtype=bool)
        self.r_max = self.pitch * 0.5

    # ---- coordinates ---------------------------------------------------------------
    def x(self, col: float) -> float:
        return self.x0 + col * self.pitch

    def y(self, row: float) -> float:
        return self.y0 + row * self.pitch

    def region(self, x0: float, y0: float, x1: float, y1: float) -> Region:
        """Sites whose centres fall inside the pixel rectangle (x0, y0)-(x1, y1)."""
        c0 = max(0, math.ceil((x0 - self.x0) / self.pitch))
        c1 = min(self.cols, math.floor((x1 - self.x0) / self.pitch) + 1)
        r0 = max(0, math.ceil((y0 - self.y0) / self.pitch))
        r1 = min(self.rows, math.floor((y1 - self.y0) / self.pitch) + 1)
        return Region(r0, r1, c0, c1)

    def _layer(self, name: str) -> np.ndarray:
        return {"ink": self.ink, "accent": self.accent}[name]

    # ---- data in -------------------------------------------------------------------
    def field(self, values: np.ndarray, region: Region, layer: str = "ink", ring: np.ndarray | None = None) -> None:
        """Resample a 2D array (row 0 = top) onto a region by bilinear interpolation."""
        values = np.asarray(values, dtype=float)
        src_r = np.linspace(0, values.shape[0] - 1, region.rows)
        src_c = np.linspace(0, values.shape[1] - 1, region.cols)
        sampled = _bilinear(values, src_r, src_c)
        target = self._layer(layer)
        block = target[region.r0:region.r1, region.c0:region.c1]
        np.maximum(block, np.clip(sampled, 0, 1), out=block)
        if ring is not None:
            ring_sampled = _bilinear(ring.astype(float), src_r, src_c) > 0.5
            self.ring[region.r0:region.r1, region.c0:region.c1] |= ring_sampled

    def site(self, row: int, col: int, value: float, layer: str = "ink", ring: bool = False) -> None:
        target = self._layer(layer)
        target[row, col] = max(target[row, col], float(np.clip(value, 0, 1)))
        if ring:
            self.ring[row, col] = True

    def polyline(self, xs, ys, width: float, layer: str = "ink", strength: float = 1.0) -> None:
        """Rasterise a curve given in pixel coordinates as a soft band of dots."""
        pts = np.column_stack([np.asarray(xs, float), np.asarray(ys, float)])
        gx = self.x0 + np.arange(self.cols) * self.pitch
        gy = self.y0 + np.arange(self.rows) * self.pitch
        X, Y = np.meshgrid(gx, gy)
        d = np.full(X.shape, np.inf)
        for (ax, ay), (bx, by) in zip(pts[:-1], pts[1:]):
            vx, vy = bx - ax, by - ay
            length2 = vx * vx + vy * vy or 1e-12
            t = np.clip(((X - ax) * vx + (Y - ay) * vy) / length2, 0, 1)
            d = np.minimum(d, np.hypot(X - (ax + t * vx), Y - (ay + t * vy)))
        value = strength * np.exp(-((d / width) ** 2))
        target = self._layer(layer)
        np.maximum(target, value, out=target)

    def disc(self, cx: float, cy: float, radius: float, layer: str = "ink", strength: float = 1.0) -> None:
        """A soft disc centred at a pixel position (used for markers on curves)."""
        gx = self.x0 + np.arange(self.cols) * self.pitch
        gy = self.y0 + np.arange(self.rows) * self.pitch
        X, Y = np.meshgrid(gx, gy)
        d = np.hypot(X - cx, Y - cy)
        value = strength * np.clip(1.15 - d / radius, 0, 1)
        target = self._layer(layer)
        np.maximum(target, value, out=target)

    def label(self, x: float, y: float, text: str, anchor: str = "start", size: float = 22,
              colour: str = LABEL, italic: bool = False) -> None:
        style = ' font-style="italic"' if italic else ""
        self.labels.append(
            f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-size="{size}" fill="{colour}"{style}>'
            f"{_escape(text)}</text>"
        )

    def rule(self, x0: float, y0: float, x1: float, y1: float, colour: str = LABEL, opacity: float = 0.45,
             dash: str | None = None) -> None:
        dash_attr = f' stroke-dasharray="{dash}"' if dash else ""
        self.labels.append(
            f'<line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="{colour}" '
            f'stroke-opacity="{opacity}" stroke-width="1.5"{dash_attr}/>'
        )

    # ---- data out ------------------------------------------------------------------
    def svg(self, title: str, floor_region: Region | list[Region] | None = None) -> str:
        p = self.pitch
        regions = floor_region if isinstance(floor_region, list) else [floor_region or Region(0, self.rows, 0, self.cols)]
        floor = []
        for reg in regions:
            fx, fy = self.x(reg.c0) - p / 2, self.y(reg.r0) - p / 2
            floor.append(f'<rect x="{fx:.1f}" y="{fy:.1f}" width="{reg.cols * p:.1f}" height="{reg.rows * p:.1f}" fill="url(#lattice)"/>')

        def dots(layer: np.ndarray, colour: str) -> str:
            filled, rings = [], []
            for r, c in zip(*np.nonzero(layer >= self.threshold)):
                radius = max(0.9, layer[r, c] * self.r_max)
                item = f'<circle cx="{self.x(c):.1f}" cy="{self.y(r):.1f}" r="{radius:.2f}"/>'
                (rings if self.ring[r, c] else filled).append(item)
            out = ""
            if filled:
                out += f'<g fill="{colour}">' + "".join(filled) + "</g>"
            if rings:
                out += f'<g fill="none" stroke="{colour}" stroke-width="2">' + "".join(rings) + "</g>"
            return out

        ink_only = np.where(self.accent >= self.threshold, 0, self.ink)
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.width} {self.height}" '
            f'width="{self.width}" height="{self.height}" role="img" font-family="{FONT}">'
            f"<title>{_escape(title)}</title>"
            f'<defs><pattern id="lattice" width="{p}" height="{p}" patternUnits="userSpaceOnUse" '
            f'x="{self.x0 - p / 2:.1f}" y="{self.y0 - p / 2:.1f}">'
            f'<circle cx="{p / 2}" cy="{p / 2}" r="0.85" fill="{FLOOR}" fill-opacity="0.16"/></pattern></defs>'
            + "".join(floor)
            + dots(ink_only, INK)
            + dots(self.accent, ACCENT)
            + "".join(self.labels)
            + "</svg>\n"
        )

    def save(self, name: str, title: str, floor_region=None) -> Path:
        OUT_DIR.mkdir(parents=True, exist_ok=True)
        path = OUT_DIR / f"{name}.svg"
        path.write_text(self.svg(title, floor_region))
        print(f"wrote {path.relative_to(SITE)} ({path.stat().st_size / 1024:.0f} KB)")
        return path


def _bilinear(values: np.ndarray, rows: np.ndarray, cols: np.ndarray) -> np.ndarray:
    r0 = np.clip(np.floor(rows).astype(int), 0, values.shape[0] - 1)
    c0 = np.clip(np.floor(cols).astype(int), 0, values.shape[1] - 1)
    r1 = np.clip(r0 + 1, 0, values.shape[0] - 1)
    c1 = np.clip(c0 + 1, 0, values.shape[1] - 1)
    fr = (rows - r0)[:, None]
    fc = (cols - c0)[None, :]
    top = values[np.ix_(r0, c0)] * (1 - fc) + values[np.ix_(r0, c1)] * fc
    bottom = values[np.ix_(r1, c0)] * (1 - fc) + values[np.ix_(r1, c1)] * fc
    return top * (1 - fr) + bottom * fr


def _escape(text: str) -> str:
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
