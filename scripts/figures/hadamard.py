"""Fig. — Hadamard decomposition vs truncated SVD on GPT-2 small.

Sources (read only), the same table as plot_benchmark() in the repo's experiments/plot.py:
  ~/Projects/archived/hadamard-gpt2-compression/results/stage1/results.csv
      method, r, perplexity  (all 24 MLP matrices compressed; r = 8..64) and the uncompressed baseline
  ~/Projects/archived/hadamard-gpt2-compression/results/stage2/diagnostics.csv
      method, r, perplexity_all  (r = 64..256; r = 64 repeats stage 1 with the same value)
Share of each 768 x 3072 MLP matrix stored at rank r: 100 * 2r(768 + 3072) / (768 * 3072),
truncated SVD at rank 2r against Hadamard (HadNet) at rank r, i.e. equal storage.

Both axes logarithmic. Hadamard is the accent curve; SVD is ink; the uncompressed baseline is a
faint row of dots.
"""

import csv
import math

from halftone import LABEL, Plate, source

ROOT = ("archived", "hadamard-gpt2-compression", "results")
FULL = 768 * 3072


def share(r: int) -> float:
    return 100 * 2 * r * (768 + 3072) / FULL


def main() -> None:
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

    ranks = sorted({r for (_, r) in table})
    plate = Plate(width=960, height=600, pitch=8)
    area = plate.region(110, 40, 930, 500)
    x0, x1 = plate.x(area.c0), plate.x(area.c1 - 1)
    y0, y1 = plate.y(area.r0), plate.y(area.r1 - 1)
    lx0, lx1 = math.log10(share(ranks[0])), math.log10(share(ranks[-1]))
    ly0, ly1 = math.log10(13), math.log10(4e4)
    X = lambda s: x0 + (math.log10(s) - lx0) / (lx1 - lx0) * (x1 - x0)
    Y = lambda v: y1 - (math.log10(v) - ly0) / (ly1 - ly0) * (y1 - y0)

    # the baseline sits on the nearest lattice row so it reads as a row of dots
    yb = plate.y(round((Y(baseline) - plate.y0) / plate.pitch))
    plate.polyline([x0, x1], [yb, yb], width=1.6, strength=0.34)
    for method, layer in [("svd", "ink"), ("hadamard", "accent")]:
        rs = [r for r in ranks if (method, r) in table]
        xs = [X(share(r)) for r in rs]
        ys = [Y(table[(method, r)]) for r in rs]
        plate.polyline(xs, ys, width=4.0, layer=layer, strength=0.7)
        for x, y in zip(xs, ys):
            plate.disc(x, y, 11, layer=layer)

    # labels: ranks along the bottom, decades on the left, curve names at their right ends
    for r in ranks:
        plate.label(X(share(r)), 548, f"{r}", anchor="middle")
    plate.label((x0 + x1) / 2, 584, "rank r  (share of each matrix stored, log)", anchor="middle")
    for decade in (100, 1000, 10000):
        plate.label(x0 - 26, Y(decade) + 7, f"{decade:,}".replace(",", " "), anchor="end")
    plate.label(x0 - 26, yb + 7, f"{baseline:.1f}", anchor="end")
    plate.label(x1, Y(table[("svd", ranks[-1])]) - 26, "SVD", anchor="middle")
    plate.label(x1 - 26, Y(table[("hadamard", ranks[-1])]) + 7, "Hadamard", anchor="end", colour=LABEL)
    plate.label(x0, 28, "perplexity", anchor="start")

    plate.save(
        "hadamard-gpt2-perplexity",
        "GPT-2 small perplexity against storage: truncated SVD and Hadamard decomposition",
        floor_region=area,
    )


if __name__ == "__main__":
    main()
