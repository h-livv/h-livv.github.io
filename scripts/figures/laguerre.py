"""Fig. 5 — irreducibility of generalised Laguerre polynomials, a <= 1078.

Sources (read only):
  ~/Projects/archived/laguerre-irreducibility/results/summary.md                    (50 < a <= 1000)
  ~/Projects/archived/laguerre-irreducibility/results/extension_a1078/summary.md    (1000 < a <= 1078)
Each summary states the range it covers in its heading and lists "exceptions found (n, a)": the
(n, a) with n >= 2 for which L_n^(a) is reducible. Both lists are read from the files.

One lattice site per integer a from 51 to 1078, read left to right in rows. Dot radius encodes
which run covered a (the paper's range, reproduced, or the extension past 1000); rings mark the
exceptions; a = 1022, the one new exception, is the highlight.
"""

import json
import re

from halftone import Figure, source

ROOT = ("archived", "laguerre-irreducibility", "results")
SLOTS = ["half", "mobile"]
LAYOUT = {"half": (60, 2), "mobile": (48, 1)}      # values per row, lattice rows per row of values


def read_summary(*parts: str) -> tuple[int, int, list[int]]:
    text = source(*ROOT, *parts).read_text()
    lo, hi = map(int, re.search(r"for (\d+) < a <= (\d+)", text).groups())
    pairs = json.loads(re.search(r"exceptions found \(n, a\): (\[\[.*?\]\])", text).group(1))
    return lo, hi, sorted(a for _n, a in pairs)


def load():
    lo, mid, repro = read_summary("summary.md")
    mid2, hi, ext = read_summary("extension_a1078", "summary.md")
    assert mid == mid2 == 1000 and lo == 50 and hi == 1078
    exceptions = set(repro) | set(ext)
    new = sorted(set(ext))
    assert new == [1022]
    assert all(round((a + 2) ** 0.5) ** 2 == a + 2 for a in exceptions)   # all of the form m^2 - 2
    return lo, mid, hi, exceptions, new[0]


def draw(slot: str, data) -> Figure:
    lo, mid, hi, exceptions, new = data
    per_row, row_step = LAYOUT[slot]
    fig = Figure(slot, "amber")
    W, H = fig.width, fig.height
    first = lo + 1
    n_rows = (hi - first) // per_row + 1
    grid_w = (per_row - 1) * 6
    grid_h = (n_rows - 1) * 6 * row_step
    r0, c0 = fig.snap((W - grid_w) / 2 + 14, (H - 24 - grid_h) / 2)
    for a in range(first, hi + 1):
        k = a - first
        row, col = r0 + (k // per_row) * row_step, c0 + k % per_row
        if a == new:
            fig.site(row, col, 1.0, tone="highlight", ring=True)
        elif a in exceptions:
            fig.site(row, col, 0.95, ring=True)
        else:
            fig.site(row, col, 0.55 if a > mid else 0.3)

    last_row = r0 + (n_rows - 1) * row_step
    fig.label(fig.x(c0) - 10, fig.y(r0) + 4, f"{first}", anchor="end")
    fig.label(fig.x(c0) - 10, fig.y(last_row) + 4, f"{first + (n_rows - 1) * per_row}", anchor="end")
    base = H - 8
    k = new - first
    fig.label(fig.x(c0 + k % per_row), base, f"a = {new}", anchor="middle")
    return fig


def main() -> None:
    data = load()
    for slot in SLOTS:
        draw(slot, data).save("laguerre-irreducibility", "Every a from 51 to 1078, with the exceptions where some generalised Laguerre polynomial is reducible")


if __name__ == "__main__":
    main()
