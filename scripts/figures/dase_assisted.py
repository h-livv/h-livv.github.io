"""Fig. 1 — dynamically assisted Schwinger effect (current research entry).

Source: scripts/figures/data/schwinger-pair-production.json, written by schwinger_values.py from
a run of ~/Projects/active/schwinger-pair-production/assisted_pulse.py (its Plot 3), unchanged:
  gamma_values   combined Keldysh parameter γ = m/(eE_s·τ_w), 0.5 .. 5 (13 values)
  strong_value   final upper-level probability n at p = 0, strong pulse alone (eE_s = 0.25, τ_s = 20)
  sum_values     strong alone + weak alone (eE_w = 0.025, width τ_w), run separately
  both_values    both pulses together
m = 1, dt = 0.01.

Final probability against γ, y logarithmic over 3e-6 .. 2e-4, which spans every drawn value (the
repo's plot runs 1e-7 .. 1e-3 to fit the weak pulse alone, which is not drawn here). Each series is
named at its right-hand end. Both pulses together is the highlight curve; the separate runs added
are ink; the strong pulse alone is a row of context dots. Each simulated γ is a full-size dot; the segments between are smaller.
"""

import json
from pathlib import Path

import numpy as np

from halftone import Axis, Figure

SRC = Path(__file__).resolve().parent / "data" / "schwinger-pair-production.json"
SLOTS = ["wide", "mobile"]


def load():
    d = json.loads(SRC.read_text())["assisted_pulse"]
    g = np.array(d["gamma_values"])
    both, total = np.array(d["both_values"]), np.array(d["sum_values"])
    assert np.all(both > total), "both together should beat the separate runs at every γ"
    return g, float(d["strong_value"]), total, both


def draw(slot: str, data) -> Figure:
    g, strong, total, both = data
    fig = Figure(slot, "violet", ink_mix=0.45)
    W, H = fig.width, fig.height
    # the series are named at their right-hand ends, so the plot stops short of the right edge
    x0, x1 = (52, W - 96) if slot == "wide" else (44, W - 104)
    y0, y1 = 18, H - 34
    lo, hi = 3e-6, 2e-4                       # spans every drawn value: 3.9e-6 .. 1.3e-4
    assert lo < strong and both.max() < hi
    X = Axis(g.min(), g.max(), x0, x1)
    Y = Axis(lo, hi, y1, y0, log=True)

    ys = float(Y(strong))
    fig.curve([x0, x1], [ys, ys], tone="context")
    for values, tone in [(total, "ink"), (both, "highlight")]:
        xs, yv = [float(v) for v in X(g)], [float(v) for v in Y(values)]
        fig.curve(xs, yv, tone=tone, value=0.6)
        for x, y in zip(xs, yv):
            fig.point(x, y, 1.0, tone=tone)

    base = H - 8
    fig.label(x0, base, f"{g.min():g}", anchor="middle")
    fig.label((x0 + x1) / 2, base, "γ", anchor="middle")
    fig.label(x1, base, f"{g.max():g}", anchor="middle")
    for v, text in [(1e-4, "10⁻⁴"), (1e-5, "10⁻⁵")]:
        fig.label(x0 - 14, float(Y(v)) + 4, text, anchor="end")
    # names at the right-hand end of each series, at least one line apart
    ends = sorted([(float(Y(both[-1])), "together"), (float(Y(total[-1])), "separately"), (ys, "strong alone")])
    last = -1e9
    for y, text in ends:
        y = max(y, last + 16)
        fig.label(x1 + 12, y + 4, text, anchor="start")
        last = y
    return fig


def main() -> None:
    data = load()
    for slot in SLOTS:
        draw(slot, data).save("dase-assisted-yield", "Final pair probability against the Keldysh parameter: strong and weak pulses together, run separately, and the strong pulse alone")


if __name__ == "__main__":
    main()
