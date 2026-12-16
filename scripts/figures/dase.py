"""Fig. — dynamically assisted Schwinger pair creation (current research entry).

Source (read only): ~/Projects/active/dase-lgt/data/m1/response/scan_S12.5664_ratio+0.1.npz
  pair_number[0]      pair number per momentum mode after the strong Sauter pulse alone
  pair_number[1:]     the same after strong + weak pulse, one row per combined Keldysh gamma
  gamma               combined Keldysh parameter, 0.5 .. 5.0 (46 values)
  pair_density        total pair density for each gamma; reference_pair_density: strong pulse alone
Config of that file: 1024-site lattice, a = 0.025/m, strong field E = E_crit/4 (S = 4 pi),
weak-to-strong amplitude ratio 0.1.

Left: halftone of n(p, gamma), dot radius proportional to log10 n over 3 decades below the maximum.
Bottom row: the strong pulse alone, same scale. Right (accent): pair_density / reference_pair_density.
"""

import math

import numpy as np

from halftone import LABEL, Plate, Region, load_npz, source

SRC = source("active", "dase-lgt", "data", "m1", "response", "scan_S12.5664_ratio+0.1.npz")


def main() -> None:
    d = load_npz(SRC)
    n, p, gamma = d["pair_number"], d["momenta"], d["gamma"]
    ratio = d["pair_density"] / float(d["reference_pair_density"])

    # Row 0 must be the reference: its integrated yield must match reference_pair_density as the
    # other rows match pair_density (same constant of proportionality).
    k = d["pair_density"] / n[1:].sum(axis=1)
    k0 = float(d["reference_pair_density"]) / n[0].sum()
    assert np.allclose(k, k0, rtol=1e-6), "row 0 is not the strong-pulse-only reference"
    assert n.shape[0] == gamma.size + 1

    order = np.argsort(p)
    p, n = p[order], n[:, order]
    pmax = 3.2
    keep = (p >= -pmax) & (p <= pmax)
    p, n = p[keep], n[:, keep]

    decades = 3.0
    nmax = n.max()
    level = np.clip(1 + np.log10(np.maximum(n, 1e-300) / nmax) / decades, 0, 1)

    plate = Plate(width=960, height=600, pitch=12)
    field = plate.region(100, 36, 556, 486)
    scan = level[1:][::-1]                       # top row = largest gamma
    plate.field(scan, field)
    ref = plate.region(100, 522, 556, 534)       # one lattice row, below a gap: strong pulse alone
    plate.field(level[:1], ref)

    top, bottom = plate.y(field.r0), plate.y(field.r1 - 1)
    gy = lambda g: top + (gamma.max() - g) / (gamma.max() - gamma.min()) * (bottom - top)

    # right panel (accent): total yield relative to the strong pulse alone, against gamma
    panel = plate.region(640, 36, 930, 486)
    xa, xb = plate.x(panel.c0), plate.x(panel.c1 - 1)
    rx = lambda r: xa + (r - 1) / (ratio.max() - 1) * (xb - xa) if ratio.max() > 1 else xa
    plate.polyline([rx(r) for r in ratio], [gy(g) for g in gamma], width=6.5, layer="accent")
    plate.polyline([rx(1), rx(1)], [top, bottom], width=2.2, layer="ink", strength=0.32)

    # labels
    left = plate.x(field.c0) - 18
    plate.label(left, top + 7, "5", anchor="end")
    plate.label(left, gy(math.pi / 2) + 7, "π/2", anchor="end")
    plate.label(left, bottom + 7, "0.5", anchor="end")
    plate.label(left - 46, (top + bottom) / 2 + 8, "γ", anchor="end", size=26)
    xl, xr = plate.x(field.c0), plate.x(field.c1 - 1)
    plate.label(xl, 584, f"−{pmax:g}", anchor="middle")
    plate.label((xl + xr) / 2, 584, "p/m", anchor="middle")
    plate.label(xr, 584, f"{pmax:g}", anchor="middle")
    plate.label(xa, 584, "× 1", anchor="middle")
    plate.label(xb, 584, f"× {ratio.max():.1f}", anchor="middle")
    plate.rule(left + 8, gy(math.pi / 2), xb + 6, gy(math.pi / 2), dash="2 7")

    plate.save(
        "dase-pair-spectrum",
        "Pair spectrum against combined Keldysh parameter, with the total enhancement over the strong pulse alone",
        floor_region=[field, ref, panel],
    )


if __name__ == "__main__":
    main()
