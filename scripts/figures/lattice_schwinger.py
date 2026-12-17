"""Fig. 3 — lattice Schwinger model simulation (QC4HEP).

Source (read only): ~/Projects/archived/lattice-schwinger-qc/data/baseline/ed/charge_dynamics_n8.npz
  q_n[e, t, n]   staggered-site charge q_n(t) = (1/2)(<Z_n> + (-1)^(n+1)) on N = 8 sites,
                 after a quench from the eps = 0 vacuum to background field eps = eps[e]
  eps            0.5, 1.0, 1.5, 2.0
  times          0 .. 12 in steps of 0.1 (a = m = g = 1), exact diagonalisation

One strip per field strength, sites top to bottom, time left to right (every second lattice
column). Dot radius proportional to |q_n| / max |q_n| over all four runs; filled dots are positive
charge, rings negative. No highlight: no single element is the point. Strips are stacked on the desktop slot and
set two by two on the narrow mobile slot, where four stacked strips do not fit.
"""

import numpy as np

import style
from halftone import Figure, load_npz, source

SRC = source("archived", "lattice-schwinger-qc", "data", "baseline", "ed", "charge_dynamics_n8.npz")
SLOTS = ["half", "mobile"]


def draw(slot: str, d) -> Figure:
    q, eps, t = d["q_n"], d["eps"], d["times"]
    n_sites = int(d["N"])
    assert q.shape == (eps.size, t.size, n_sites)
    scale = np.abs(q).max()

    fig = Figure(slot, "violet")
    W, H = fig.width, fig.height
    P = style.PITCH
    strip = n_sites * P
    if slot == "mobile":
        grid = [(0, 0), (0, 1), (1, 0), (1, 1)]         # (row, col) of each strip
        gap_y, n_rows, n_cols = 30, 2, 2
        left, right, gap_x = 34, W - 8, 30
    else:
        grid = [(i, 0) for i in range(eps.size)]
        gap_y, n_rows, n_cols = 18, eps.size, 1
        left, right, gap_x = 40, W - 10, 0
    width = (right - left - (n_cols - 1) * gap_x) / n_cols
    total = n_rows * strip + (n_rows - 1) * gap_y
    top = (H - 22 - total) / 2

    for e, (gr, gc) in enumerate(grid):
        x0 = left + gc * (width + gap_x)
        y0 = top + gr * (strip + gap_y)
        r0, c0 = fig.snap(x0, y0)
        _, c1 = fig.snap(x0 + width, y0)
        cols = list(range(c0, c1 + 1, style.CURVE_STEP))
        ti = np.round(np.linspace(0, t.size - 1, len(cols))).astype(int)
        for col, k in zip(cols, ti):
            for site in range(n_sites):
                v = q[e, k, site] / scale
                fig.site(r0 + site, col, abs(v), ring=v < 0)
        mid = fig.y(r0) + strip / 2 - P / 2 + 4
        fig.label(fig.x(c0) - 10, mid, f"{eps[e]:g}", anchor="end")

    base = H - 8
    fig.label(8, base, "ε", anchor="start")
    fig.label(left, base, "t = 0", anchor="start")
    fig.label(right, base, f"{t[-1]:g}", anchor="end")
    return fig


def main() -> None:
    d = load_npz(SRC)
    for slot in SLOTS:
        draw(slot, d).save("lattice-schwinger-charge", "Local charge on an 8-site lattice Schwinger model after a field quench, for four field strengths")


if __name__ == "__main__":
    main()
