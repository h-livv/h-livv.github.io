"""Fig. 4 — Hadamard decomposition vs truncated SVD on GPT-2 small.

Sources (read only), the same table as plot_benchmark() in the repo's experiments/plot.py:
  ~/Projects/archived/hadamard-gpt2-compression/results/stage1/results.csv
      method, r, perplexity  (all 24 MLP matrices compressed; r = 8..64) and the uncompressed baseline
  ~/Projects/archived/hadamard-gpt2-compression/results/stage2/diagnostics.csv
      method, r, perplexity_all  (r = 64..256; r = 64 repeats stage 1 with the same value)
Truncated SVD at rank 2r against Hadamard (HadNet) at rank r, i.e. equal storage; x is the rank r.

Both axes logarithmic. Hadamard is the highlight curve; SVD is ink; the uncompressed baseline is a
row of context dots. Each measured rank is a full-size dot; the segments between are smaller.
"""

import csv
import math

from halftone import Axis, Figure, source

ROOT = ("archived", "hadamard-gpt2-compression", "results")
SLOTS = ["half", "mobile"]


def load():
    table: dict[tuple[str, int], float] = {}
    baseline = None
    with open(source(*ROOT, "stage1", "results.csv")) as fh:
        for row in csv.DictReader(fh):
            if row["method"] == "baseline":
                baseline = float(row["perplexity"])
            else:
                table[(row["method"], int(row["r"]))] = float(row["perplexity"])
    with open(source(*ROOT, "stage2", "diagnostics.csv")) as fh:
        for row in csv.DictReader(fh):
            key = (row["method"], int(row["r"]))
            value = float(row["perplexity_all"])
            if key in table:
                assert math.isclose(table[key], value, rel_tol=1e-9), key
            table[key] = value
    assert baseline is not None
    return table, baseline


def draw(slot: str, data) -> Figure:
    table, baseline = data
    ranks = sorted({r for (_, r) in table})
    fig = Figure(slot, "teal")
    W, H = fig.width, fig.height
    x0, x1 = 52, W - 14
    y0, y1 = 26, H - 30
    X = Axis(ranks[0], ranks[-1], x0, x1, log=True)
    Y = Axis(13, 4e4, y1, y0, log=True)

    yb = float(Y(baseline))
    fig.curve([x0, x1], [yb, yb], tone="context")
    for method, tone in [("svd", "ink"), ("hadamard", "highlight")]:
        rs = [r for r in ranks if (method, r) in table]
        xs = [float(X(r)) for r in rs]
        ys = [float(Y(table[(method, r)])) for r in rs]
        fig.curve(xs, ys, tone=tone, value=0.6)
        for x, y in zip(xs, ys):
            fig.point(x, y, 1.0, tone=tone)

    base = H - 8
    fig.label(x0, base, f"{ranks[0]}", anchor="middle")
    fig.label((x0 + x1) / 2, base, "rank r", anchor="middle")
    fig.label(x1, base, f"{ranks[-1]}", anchor="end")
    fig.label(x0 - 12, yb + 4, f"{baseline:.1f}", anchor="end")
    fig.label(x0 - 12, float(Y(1e4)) + 4, "10⁴", anchor="end")
    fig.label(x0 - 12, 12, "perplexity", anchor="start")
    end = table[("hadamard", ranks[-1])]
    fig.label(x1 - 8, float(Y(end)) + 4, f"{end:.1f}", anchor="end")          # the highlighted value
    return fig


def main() -> None:
    data = load()
    for slot in SLOTS:
        draw(slot, data).save("hadamard-gpt2-perplexity", "GPT-2 small perplexity against rank at equal storage: truncated SVD and Hadamard decomposition")


if __name__ == "__main__":
    main()
