"""Fig. — illustration for the cryptanalysis paper (pairing-based additive masking).

This figure is an illustration, not a result: the paper's attacks act on the masking relation
v_i = K_i + z^i and do not touch curve points. It draws the curve equation the repository's
BLS12-381 demonstrations use, y^2 = x^3 + 4 (attack/*/bls12_381/curve.py: EllipticCurve(field, [0, 4])),
over the reals (left) and over F_47, the prime field of the toy model (attack/two_values/toy_model:
F47 = GF(47)), on the right. Both are computed here; nothing is invented.

Accent: the points with y = 0 (the 2-torsion point), one on each side. On the right, y is drawn
as its symmetric representative in -23..23.
"""

import numpy as np

from halftone import LABEL, Plate, Region, source

REPO = ("archived", "elliptic-curve-mss", "attack")
P = 47
B = 4


def check_sources() -> None:
    curve_py = source(*REPO, "two_values", "bls12_381", "curve.py").read_text()
    assert "EllipticCurve(field, [0, 4])" in curve_py
    toy = source(*REPO, "two_values", "toy_model", "attacker.sage").read_text()
    assert "GF(47)" in toy


def main() -> None:
    check_sources()
    plate = Plate(width=960, height=600, pitch=10)

    # ---- left: y^2 = x^3 + 4 over the reals --------------------------------------------
    left = plate.region(24, 50, 400, 530)
    lx0, lx1 = plate.x(left.c0), plate.x(left.c1 - 1)
    ly0, ly1 = plate.y(left.r0), plate.y(left.r1 - 1)
    xmin, xmax, ymax = -2.2, 3.6, 7.6
    root = -np.cbrt(B)
    xs = np.concatenate([np.linspace(root, root + 0.02, 40), np.linspace(root + 0.02, xmax, 400)])
    ys = np.sqrt(np.maximum(xs**3 + B, 0))
    keep = ys <= ymax
    xs, ys = xs[keep], ys[keep]
    X = lambda x: lx0 + (x - xmin) / (xmax - xmin) * (lx1 - lx0)
    Y = lambda y: (ly0 + ly1) / 2 - y / ymax * (ly1 - ly0) / 2
    curve_x = np.concatenate([xs[::-1], xs])
    curve_y = np.concatenate([ys[::-1], -ys])
    plate.polyline([X(v) for v in curve_x], [Y(v) for v in curve_y], width=4.6, strength=0.8)
    plate.polyline([X(xmin), X(xmax)], [Y(0), Y(0)], width=1.4, strength=0.26)
    plate.polyline([X(0), X(0)], [Y(ymax), Y(-ymax)], width=1.4, strength=0.26)
    plate.disc(X(root), Y(0), 13, layer="accent")
    plate.label((lx0 + lx1) / 2, 580, "over ℝ", anchor="middle")

    # ---- right: the same equation over F_47 -----------------------------------------------
    # one lattice site per field element; y is drawn as its symmetric representative -23..23 so
    # that the picture is symmetric about y = 0, like the real curve
    c0 = plate.cols - P - 2
    r0 = (plate.rows - P) // 2
    right = Region(r0, r0 + P, c0, c0 + P)
    squares = {}
    for y in range(P):
        squares.setdefault(y * y % P, []).append(y)
    points = [(x, y) for x in range(P) for y in squares.get((x**3 + B) % P, [])]
    assert len(points) + 1 == P + 1          # p = 2 mod 3: y^2 = x^3 + b has p + 1 points with infinity
    half = P // 2
    for x, y in points:
        ys = y if y <= half else y - P
        row, col = right.r0 + (half - ys), right.c0 + x
        plate.site(row, col, 0.95, layer="accent" if y == 0 else "ink")
    plate.label((plate.x(right.c0) + plate.x(right.c1 - 1)) / 2, 580, "over F₄₇", anchor="middle")
    plate.label(plate.x(right.c1 - 1), plate.y(right.r0) - 14, f"{len(points)} points + ∞", anchor="end", colour=LABEL)
    plate.label(plate.x(left.c0), plate.y(right.r0) - 14, "y² = x³ + 4", anchor="start", colour=LABEL)

    plate.save(
        "cryptanalysis-curve",
        "Illustration: the curve y² = x³ + 4 over the real numbers and over the field with 47 elements",
        floor_region=[left, right],
    )


if __name__ == "__main__":
    main()
