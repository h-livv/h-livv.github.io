"""Fig. 5 — Theseus: grooming with one neuron removed at a time.

Sources (read only), the same table as hinge() in the repo's plot.py:
  ~/Projects/archived/theseus/results/behaviour/one_removed.csv
      task, neuron_removed, mean_spikes_per_s (20 trials), mean_in_200_new_trials (filled for the
      five lowest and five highest of each task, measured again; used where present, as plot.py does)
  ~/Projects/archived/theseus/results/behaviour/normal_brain.csv
      task, mean: firing of the measured neuron with the whole brain intact
aBN1 is neuron 720575940630907434 (CELLS in plot.py).

Grooming only: every active neuron removed on its own, sorted by the firing it leaves (spikes/s
of the neuron that drives grooming). The 387 others are a curve of ink with a dot on every lattice
site, full-size at each end; aBN1, the highlight, sits alone at zero. The normal brain is a row of
context dots.
"""

import csv

from halftone import Axis, Figure, source

ROOT = ("archived", "theseus", "results", "behaviour")
ABN1 = "720575940630907434"
SLOTS = ["half", "mobile"]


def load():
    with open(source(*ROOT, "one_removed.csv")) as fh:
        rows = [r for r in csv.DictReader(fh) if r["task"] == "groom"]
    with open(source(*ROOT, "normal_brain.csv")) as fh:
        normal = next(float(r["mean"]) for r in csv.DictReader(fh) if r["task"] == "groom")
    rates = sorted((float(r["mean_in_200_new_trials"] or r["mean_spikes_per_s"]), r["neuron_removed"]) for r in rows)
    assert len(rates) == 388, len(rates)
    assert rates[0] == (0.0, ABN1), rates[0]           # aBN1 is the lowest, at zero
    assert rates[1][0] > 15, rates[1]                   # and alone there: the next is 16.65
    return [v for v, _ in rates], normal


def draw(slot: str, data) -> Figure:
    rates, normal = data
    n = len(rates)
    fig = Figure(slot, "teal")
    W, H = fig.width, fig.height
    x0, x1 = 40, W - 14
    y0, y1 = 36, H - 34
    X = Axis(1, n, x0, x1)
    top = 40
    assert max(rates) < top, max(rates)          # nothing drawn outside the plot
    Y = Axis(0, top, y1, y0)

    yn = float(Y(normal))
    fig.curve([x0, x1], [yn, yn], tone="context")
    xs = [float(X(i)) for i in range(2, n + 1)]
    ys = [float(Y(v)) for v in rates[1:]]
    fig.curve(xs, ys, value=0.8, step=1)   # every site: 387 neurons are a dense curve
    fig.point(xs[0], ys[0], 1.0)
    fig.point(xs[-1], ys[-1], 1.0)
    hx, hy = float(X(1)), float(Y(0))
    fig.point(hx, hy, 1.0, tone="highlight")

    base = H - 8
    fig.label((x0 + x1) / 2, base, "neuron removed, sorted", anchor="middle")
    fig.label(x1, base, f"{n}", anchor="end")
    fig.label(x0 - 14, yn + 4, f"{normal:.1f}", anchor="end")
    fig.label(x0 - 14, hy + 4, "0", anchor="end")
    fig.label(x0 - 14, 22, "spikes/s", anchor="start")
    fig.label(hx + 12, hy + 4, "aBN1", anchor="start")
    return fig


def main() -> None:
    data = load()
    for slot in SLOTS:
        draw(slot, data).save("theseus-grooming", "Grooming with each active neuron removed on its own, sorted: only removing aBN1 stops it")


if __name__ == "__main__":
    main()
