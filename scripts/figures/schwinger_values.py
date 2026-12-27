"""Values for the two schwinger-pair-production figures (Fig. 1 and Fig. 3).

The repository saves plots but no data files, so this runs its own scripts, unchanged and with
their own parameters, and keeps the variables they compute:

  constant_field.py   field_values, log_prob_values (ln of the final upper-level probability),
                      slope and intercept of the straight-line fit against 1/eE (its Plot 2)
  assisted_pulse.py   gamma_values, strong_value, weak_values, both_values, sum_values (its Plot 3),
                      the exponent fits (Plot 5) and the pair totals (Plot 6), kept to check the
                      numbers its README quotes

Source (read only): ~/Projects/active/schwinger-pair-production/{constant_field,assisted_pulse}.py
Output: scripts/figures/data/schwinger-pair-production.json, read by dase_assisted.py and
schwinger_pair_production.py. Runs in about four minutes; needs NumPy and Matplotlib.
The repository is not written to: no bytecode, no figure files (its scripts only call plt.show).
"""

import contextlib
import io
import json
import os
import runpy
import sys
from pathlib import Path

os.environ.setdefault("MPLBACKEND", "Agg")
sys.dont_write_bytecode = True

import numpy as np  # noqa: E402

from halftone import source  # noqa: E402

REPO = source("active", "schwinger-pair-production")
OUT = Path(__file__).resolve().parent / "data" / "schwinger-pair-production.json"


def run(script: str) -> dict:
    sys.path.insert(0, str(REPO))
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            return runpy.run_path(str(REPO / script), run_name="__main__")
    finally:
        sys.path.remove(str(REPO))


def floats(values) -> list[float]:
    return [float(v) for v in np.asarray(values, float).ravel()]


def main() -> None:
    c = run("constant_field.py")
    constant = {
        "m": c["m"], "dt": c["dt"],
        "field_values": floats(c["field_values"]),
        "log_prob_values": floats(c["log_prob_values"]),
        "slope": float(c["slope"]), "intercept": float(c["intercept"]),
    }

    a = run("assisted_pulse.py")
    assisted = {
        "eE_s": a["eE_s"], "tau_s": a["tau_s"], "eta": a["eta"], "m": a["m"], "dt": a["dt"],
        "gamma_values": floats(a["gamma_values"]),
        "strong_value": float(a["strong_value"]),
        "weak_values": floats(a["weak_values"]),
        "both_values": floats(a["both_values"]),
        "sum_values": floats(a["sum_values"]),
        "fit_gammas": floats(a["fit_gammas"]),
        "S0_fitted": floats(a["S0_values"]),
        "S0_theory": floats(a["S0_theory"]),
        "pairs_strong": float(a["pairs_strong"]),
        "pairs_both": float(a["pairs_both"]),
        "pairs_weak": float(a["pairs_weak"]),
    }

    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps({"constant_field": constant, "assisted_pulse": assisted}, indent=1) + "\n")

    # The README's numbers, checked against this run.
    diff = np.array(assisted["S0_fitted"]) / np.array(assisted["S0_theory"]) - 1
    gain = assisted["pairs_both"] / assisted["pairs_strong"]
    assert f"{constant['slope']:.3f}" == "-3.142", constant["slope"]
    assert np.all(np.abs(diff) < 0.05), diff
    print(f"wrote {OUT}")
    print(f"constant field: slope {constant['slope']:.4f} (README −3.142, theory −π)")
    print(f"assisted: S0 fitted/theory − 1 = {np.round(100 * diff, 2)} % (README: within about 5%)")
    print(f"assisted: pairs both / strong only = {gain:.3f}, both / (strong + weak) = "
          f"{assisted['pairs_both'] / (assisted['pairs_strong'] + assisted['pairs_weak']):.3f} (README: about 3.4)")
    print(f"assisted: largest both / sum = {max(np.array(assisted['both_values']) / np.array(assisted['sum_values'])):.3f}")


if __name__ == "__main__":
    main()
