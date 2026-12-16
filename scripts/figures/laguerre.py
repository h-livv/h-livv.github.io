"""Fig. — irreducibility of generalised Laguerre polynomials, a <= 1078.

Sources (read only):
  ~/Projects/archived/laguerre-irreducibility/results/summary.md                    (50 < a <= 1000)
  ~/Projects/archived/laguerre-irreducibility/results/extension_a1078/summary.md    (1000 < a <= 1078)
Each summary states the range it covers in its heading and lists "exceptions found (n, a)": the
(n, a) with n >= 2 for which L_n^(a) is reducible. Both lists are read from the files.

One lattice site per integer a from 51 to 1078, forty per row. Dot radius encodes which run
covered a (reproduction of the paper's a <= 1000 range, or the extension to 1078); rings mark
the exceptions; a = 1022, the one new exception, is the accent.
"""

import json
import re

from halftone import LABEL, Plate, Region, source

ROOT = ("archived", "laguerre-irreducibility", "results")
PER_ROW = 40


def read_summary(*parts: str) -> tuple[int, int, list[int]]:
    text = source(*ROOT, *parts).read_text()
    lo, hi = map(int, re.search(r"for (\d+) < a <= (\d+)", text).groups())
    pairs = json.loads(re.search(r"exceptions found \(n, a\): (\[\[.*?\]\])", text).group(1))
    return lo, hi, sorted(a for _n, a in pairs)


def main() -> None:
    lo, mid, repro = read_summary("summary.md")
    mid2, hi, ext = read_summary("extension_a1078", "summary.md")
    assert mid == mid2 == 1000 and lo == 50 and hi == 1078
    exceptions = set(repro) | set(ext)
    new = sorted(set(ext))
    assert new == [1022]
    assert all(round((a + 2) ** 0.5) ** 2 == a + 2 for a in exceptions)   # all of the form m^2 - 2

    first_row_start = (lo // PER_ROW) * PER_ROW + 1          # 41: rows run 41-80, 81-120, ...
    n_rows = (hi - first_row_start) // PER_ROW + 1
    plate = Plate(width=960, height=600, pitch=19.5, margin=12)
    c0 = plate.cols - PER_ROW - 1                           # leave the left columns for row labels
    region = Region(1, 1 + n_rows, c0, c0 + PER_ROW)
    assert region.r1 <= plate.rows - 2, (plate.rows, n_rows)

    for a in range(lo + 1, hi + 1):
        k = a - first_row_start
        row, col = region.r0 + k // PER_ROW, region.c0 + k % PER_ROW
        in_extension = a > mid
        if a in new:
            plate.site(row, col, 0.92, layer="accent", ring=True)
            plate.site(row, col, 0.92, layer="ink")
        elif a in exceptions:
            plate.site(row, col, 0.80, ring=True)
        else:
            plate.site(row, col, 0.56 if in_extension else 0.34)

    # row labels: the first a of selected rows; mark where the extension begins
    for r in range(n_rows):
        start = first_row_start + r * PER_ROW
        if r % 5 == 0 or r == n_rows - 1:
            plate.label(plate.x(region.c0) - 26, plate.y(region.r0 + r) + 7, f"{start}", anchor="end")
    k = new[0] - first_row_start
    last_row_y = plate.y(region.r1 - 1)
    plate.label(plate.x(region.c0 + k % PER_ROW), last_row_y + 48, f"a = {new[0]}", anchor="middle", colour=LABEL)
    plate.label(plate.x(region.c0), last_row_y + 48, "a →", anchor="start")

    plate.save(
        "laguerre-irreducibility",
        "Every a from 51 to 1078, with the exceptions where some generalised Laguerre polynomial is reducible",
        floor_region=Region(region.r0, region.r1, region.c0, region.c1),
    )


if __name__ == "__main__":
    main()
