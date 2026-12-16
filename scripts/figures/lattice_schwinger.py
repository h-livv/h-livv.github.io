"""Fig. — lattice Schwinger model simulation (QC4HEP).

Source (read only): ~/Projects/archived/lattice-schwinger-qc/data/baseline/ed/charge_dynamics_n8.npz
  q_n[e, t, n]   staggered-site charge q_n(t) = (1/2)(<Z_n> + (-1)^(n+1)) on N = 8 sites,
                 after a quench from the eps = 0 vacuum to background field eps = eps[e]
  eps            0.5, 1.0, 1.5, 2.0
  times          0 .. 12 in steps of 0.1 (a = m = g = 1), exact diagonalisation

One strip per field strength, sites top to bottom, time left to right.
Dot radius proportional to |q_n| / max |q_n| over all four runs; filled dots are positive
charge, rings are negative charge. No accent: the comparison between strips is the point.
"""

import numpy as np

from halftone import Plate, load_npz, source

SRC = source("archived", "lattice-schwinger-qc", "data", "baseline", "ed", "charge_dynamics_n8.npz")


def main() -> None:
    d = load_npz(SRC)
    q, eps, t = d["q_n"], d["eps"], d["times"]
    n_sites = int(d["N"])
    assert q.shape == (eps.size, t.size, n_sites)
    scale = np.abs(q).max()

    plate = Plate(width=960, height=600, pitch=12)
    left, right = 150, 930
    strip_h = n_sites * plate.pitch
    gap = 36
    total = eps.size * strip_h + (eps.size - 1) * gap
    top = (600 - total) / 2 - 10
    regions = []
    for e in range(eps.size):
        y0 = top + e * (strip_h + gap)
        region = plate.region(left, y0, right, y0 + strip_h - 1)
        assert region.rows == n_sites
        # resample time onto the strip's columns; keep every site as its own row
        cols = np.linspace(0, t.size - 1, region.cols)
        idx0 = np.floor(cols).astype(int)
        idx1 = np.minimum(idx0 + 1, t.size - 1)
        frac = cols - idx0
        series = q[e][idx0] * (1 - frac)[:, None] + q[e][idx1] * frac[:, None]   # (cols, sites)
        for col in range(region.cols):
            for site in range(n_sites):
                value = series[col, site] / scale
                plate.site(region.r0 + site, region.c0 + col, abs(value), ring=value < 0)
        regions.append(region)
        mid = (plate.y(region.r0) + plate.y(region.r1 - 1)) / 2
        plate.label(plate.x(region.c0) - 22, mid + 8, f"ε = {eps[e]:g}", anchor="end")

    last = regions[-1]
    base = plate.y(last.r1 - 1) + 44
    plate.label(plate.x(last.c0), base, f"t = {t[0]:g}", anchor="middle")
    plate.label(plate.x(last.c1 - 1), base, f"{t[-1]:g}", anchor="middle")
    plate.label((plate.x(last.c0) + plate.x(last.c1 - 1)) / 2, base, "time →", anchor="middle")

    plate.save(
        "lattice-schwinger-charge",
        "Local charge on an 8-site lattice Schwinger model after a field quench, for four field strengths",
        floor_region=regions,
    )


if __name__ == "__main__":
    main()
