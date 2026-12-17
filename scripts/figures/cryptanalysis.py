"""Fig. 2 — illustration for the cryptanalysis paper (pairing-based additive masking).

This figure is an illustration, not a result: the paper's attacks act on the masking relation
v_i = K_i + z^i and do not touch curve points. It draws the curve equation the repository's
BLS12-381 demonstrations use, y^2 = x^3 + 4 (attack/*/bls12_381/curve.py: EllipticCurve(field, [0, 4])),
over the reals (left) and over F_47, the prime field of the toy model (attack/two_values/toy_model:
F47 = GF(47)), on the right. Both are computed here; nothing is invented.

Highlight: the point of the F_47 curve with y = 0. On the right, y is drawn as its symmetric
representative in -23..23. Each F_47 point takes the nearest free lattice site, so all 47 stay
visible and distinct.
"""

import numpy as np

from halftone import Axis, Figure, source

REPO = ("archived", "elliptic-curve-mss", "attack")
P = 47
B = 4
SLOTS = ["half", "mobile"]


def check_sources() -> None:
    curve_py = source(*REPO, "two_values", "bls12_381", "curve.py").read_text()
    assert "EllipticCurve(field, [0, 4])" in curve_py
    toy = source(*REPO, "two_values", "toy_model", "attacker.sage").read_text()
    assert "GF(47)" in toy


def f47_points() -> list[tuple[int, int]]:
    squares: dict[int, list[int]] = {}
    for y in range(P):
        squares.setdefault(y * y % P, []).append(y)
    points = [(x, y) for x in range(P) for y in squares.get((x**3 + B) % P, [])]
    assert len(points) + 1 == P + 1          # p = 2 mod 3: y^2 = x^3 + b has p + 1 points with infinity
    return points


def draw(slot: str, points) -> Figure:
    fig = Figure(slot, "amber")
    W, H = fig.width, fig.height
    top, bottom = 10, H - 30
    base = H - 8

    # ---- left: over the reals --------------------------------------------------------------
    lx0, lx1 = 10, round(W * 0.40)
    xmin, xmax, ymax = -2.2, 3.6, 7.6
    X = Axis(xmin, xmax, lx0, lx1)
    Y = Axis(-ymax, ymax, bottom, top)
    root = -np.cbrt(B)
    xs = np.concatenate([np.linspace(root, root + 0.02, 40), np.linspace(root + 0.02, xmax, 400)])
    ys = np.sqrt(np.maximum(xs**3 + B, 0))
    keep = ys <= ymax
    xs, ys = xs[keep], ys[keep]
    fig.curve(X(np.concatenate([xs[::-1], xs])), Y(np.concatenate([ys[::-1], -ys])))
    fig.label((lx0 + lx1) / 2, base, "over ℝ", anchor="middle")

    # ---- right: over F_47 --------------------------------------------------------------------
    rx0, rx1 = round(W * 0.50), W - 10
    half = P // 2
    FX = Axis(0, P - 1, rx0, rx1)
    FY = Axis(-half, half, bottom, top)
    taken: set[tuple[int, int]] = set()
    for x, y in sorted(points, key=lambda p: (p[1] != 0, p)):          # the highlight first
        ys_ = y if y <= half else y - P
        row, col = fig.snap(float(FX(x)), float(FY(ys_)))
        if (row, col) in taken:
            row, col = min(((row + dr, col + dc) for dr in (-1, 0, 1) for dc in (-1, 0, 1)
                            if (row + dr, col + dc) not in taken),
                           key=lambda s: (abs(s[0] - row) + abs(s[1] - col), s))
        taken.add((row, col))
        fig.site(row, col, 1.0, tone="highlight" if y == 0 else "ink")
    assert len(taken) == len(points)
    fig.label((rx0 + rx1) / 2, base, "over F₄₇", anchor="middle")
    return fig


def main() -> None:
    check_sources()
    points = f47_points()
    for slot in SLOTS:
        draw(slot, points).save("cryptanalysis-curve", "Illustration: y² = x³ + 4 over the real numbers and over the field with 47 elements")


if __name__ == "__main__":
    main()
