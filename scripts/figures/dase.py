"""Fig. 1 — dynamically assisted Schwinger pair creation (current research entry).

Source (read only): ~/Projects/active/dase-lgt/data/m1/response/scan_S12.5664_ratio+0.1.npz
  pair_number[0]      pair number per momentum mode after the strong Sauter pulse alone
  pair_number[1:]     the same after strong + weak pulse, one row per combined Keldysh gamma
  gamma               combined Keldysh parameter, 0.5 .. 5.0 (46 values)
  pair_density        total pair density for each gamma; reference_pair_density: strong pulse alone
Config of that file: 1024-site lattice, a = 0.025/m, strong field E = E_crit/4 (S = 4 pi),
weak-to-strong amplitude ratio 0.1.

Left: n(p, gamma) for strong + weak pulse, |p| <= 2 (all drawn modes), dot radius proportional to log10 n over 3 decades below
the maximum, gamma upwards; below it, after a gap, one row for the strong pulse alone (pair_number[0],
same scale), labelled "ref". Right (the highlight): pair_density / reference_pair_density against gamma.
"""

import numpy as np

import style
from halftone import Axis, Figure, load_npz, source

SRC = source("active", "dase-lgt", "data", "m1", "response", "scan_S12.5664_ratio+0.1.npz")
SLOTS = ["wide", "mobile"]


def load():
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
    # Crop to |p| <= 2: every mode outside lies more than 3 decades below the maximum and would draw
    # no dot (checked below), so the crop removes only empty margin.
    pmax = 2.0
    full = np.clip(1 + np.log10(np.maximum(n, 1e-300) / n.max()) / 3.0, 0, 1)
    keep = (p >= -pmax) & (p <= pmax)
    assert not (full[:, ~keep] * style.R_MAX >= style.R_MIN).any(), "the crop would drop drawn dots"
    level = full[:, keep]
    return level, gamma, ratio, pmax


def draw(slot: str, data) -> Figure:
    level, gamma, ratio, pmax = data
    fig = Figure(slot, "violet", ink_mix=0.45)
    W, H = fig.width, fig.height
    top, bottom = 10, H - 54
    fx0, fx1 = 36, round(W * 0.60)
    fig.field(level[1:][::-1], (fx0, top, fx1, bottom))        # top row = largest gamma
    # the strong pulse alone: one lattice row, two rows below the field, sampled like the field
    ref_row = fig.snap(fx0, bottom)[0] + 4
    c0, c1 = fig.snap(fx0, 0)[1], fig.snap(fx1, 0)[1]
    for col in range(c0, c1 + 1, style.FIELD_STEP):
        f = (fig.x(col) - fx0) / (fx1 - fx0) * (level.shape[1] - 1)
        i = int(np.clip(np.floor(f), 0, level.shape[1] - 2))
        fig.site(ref_row, col, float(level[0, i] * (1 - (f - i)) + level[0, i + 1] * (f - i)))

    gy = Axis(gamma.min(), gamma.max(), bottom, top)
    px0, px1 = round(W * 0.70), W - 10
    rx = Axis(1, ratio.max(), px0, px1)
    fig.curve(rx(ratio), gy(gamma), tone="highlight")
    fig.label(fx1 + 8, fig.y(ref_row) + 4, "ref", anchor="start")

    base = H - 8
    fig.label(fx0 - 12, top + 9, f"{gamma.max():g}", anchor="end")
    fig.label(fx0 - 12, bottom + 4, f"{gamma.min():g}", anchor="end")
    fig.label(fx0 - 12, (top + bottom) / 2 + 4, "γ", anchor="end")
    fig.label(fx0, base, f"−{pmax:g}", anchor="start")
    fig.label((fx0 + fx1) / 2, base, "p/m", anchor="middle")
    fig.label(fx1, base, f"{pmax:g}", anchor="end")
    fig.label(px0, base, "×1", anchor="start")
    fig.label(px1, base, f"×{ratio.max():.1f}", anchor="end")
    return fig


def main() -> None:
    data = load()
    for slot in SLOTS:
        draw(slot, data).save("dase-pair-spectrum", "Pair spectrum against the combined Keldysh parameter, and the pair yield relative to the strong pulse alone")


if __name__ == "__main__":
    main()
