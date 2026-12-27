"""Fig. 3 — Schwinger pair production: the constant-field exponent.

Source: scripts/figures/data/schwinger-pair-production.json, written by schwinger_values.py from
a run of ~/Projects/active/schwinger-pair-production/constant_field.py (its Plot 2), unchanged:
  field_values      eE = 0.25 .. 1.0 (6 values), m = 1, dt = 0.01
  log_prob_values   ln of the final upper-level probability in a constant field
  slope, intercept  the straight-line fit against 1/eE (README: slope −3.142)

ln P against m²/eE (the repo's 1/eE, with m = 1). The simulated points are the highlight; the predicted Schwinger exponent,
ln P = −π m²/eE (slope −π, intercept 0), is a line of ink, a full dot on every lattice site.
"""

import json
import math
from pathlib import Path

import numpy as np

from halftone import Axis, Figure

SRC = Path(__file__).resolve().parent / "data" / "schwinger-pair-production.json"
SLOTS = ["half", "mobile"]


def load():
    d = json.loads(SRC.read_text())["constant_field"]
    inv = 1 / np.array(d["field_values"])
    logp = np.array(d["log_prob_values"])
    assert f"{d['slope']:.3f}" == "-3.142", d["slope"]
    return inv, logp, float(d["slope"])


def draw(slot: str, data) -> Figure:
    inv, logp, slope = data
    fig = Figure(slot, "violet")
    W, H = fig.width, fig.height
    x0, x1 = 44, W - 14
    y0, y1 = 40, H - 34
    X = Axis(1, 4, x0, x1)
    Y = Axis(-13, -2.5, y1, y0)   # spans the data, ln P = −3.1 .. −12.6

    line = np.array([1, 4])
    fig.curve(X(line), Y(-math.pi * line), value=1.0, step=1)   # a full dot on every site along the line
    for a, b in zip(inv, logp):
        fig.point(float(X(a)), float(Y(b)), 1.0, tone="highlight")

    base = H - 8
    fig.label(x0, base, "1", anchor="middle")
    fig.label((x0 + x1) / 2, base, "m²/eE", anchor="middle")   # m = 1 in the run
    fig.label(x1, base, "4", anchor="end")
    for v in (-4, -8):                      # ticks inside the range, clear of the corners
        fig.label(x0 - 14, float(Y(v)) + 4, f"−{-v}", anchor="end")
    fig.label(x0 - 14, 22, "ln P", anchor="start")
    mid = 2.5
    fig.label(float(X(mid)) + 14, float(Y(-math.pi * mid)) - 10, f"slope −π; fit {slope:.3f}".replace("-", "−"), anchor="start")
    return fig


def main() -> None:
    data = load()
    for slot in SLOTS:
        draw(slot, data).save("schwinger-exponent", "Log of the constant-field pair probability against m²/eE, with the predicted Schwinger exponent")


if __name__ == "__main__":
    main()
