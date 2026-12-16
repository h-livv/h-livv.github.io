# Figures

The home-page figures are drawn from real outputs saved in the project repositories. Nothing is
computed fresh, and the scripts only read from those repositories: they never write to them.

Every generated figure uses the same halftone plate (`halftone.py`). Each plate is a regular
lattice of dot sites, and a value becomes a dot whose radius is proportional to it. There are two
colours: ink, and the single site accent, which marks the one point each figure is about. Rings
(hollow dots) encode a sign or a category without adding a colour.

Which figure belongs to which entry, and its caption, is set in `lib/figures.ts`.

## Regenerate

The scripts need only Python 3.10+ and NumPy. From the website repo root:

```sh
uv run --no-project --with numpy python scripts/figures/dase.py
uv run --no-project --with numpy python scripts/figures/cryptanalysis.py
uv run --no-project --with numpy python scripts/figures/lattice_schwinger.py
uv run --no-project --with numpy python scripts/figures/hadamard.py
uv run --no-project --with numpy python scripts/figures/laguerre.py
```

The source repositories are looked up under `~/Projects`; set `PROJECTS_DIR` to point elsewhere.
Each script fails loudly if a source file is missing or no longer has the expected shape. It
never falls back to anything invented. The output is deterministic: rerunning a script
reproduces its SVG byte for byte.

Output goes to `public/figures/`.

## Figures

Source paths below are relative to `~/Projects`.

| Figure (`public/figures/`) | Site entry | Source (read-only) | Script |
|---|---|---|---|
| `dase-pair-spectrum.svg` | Current research: Dynamically assisted Schwinger pair creation | `active/dase-lgt/data/m1/response/scan_S12.5664_ratio+0.1.npz` | `dase.py` |
| `cryptanalysis-curve.svg` | Cryptanalysis of Pairing-Based Additive Masking | `archived/elliptic-curve-mss/attack/two_values/bls12_381/curve.py`, `archived/elliptic-curve-mss/attack/two_values/toy_model/attacker.sage` (curve equation and toy field are checked against these) | `cryptanalysis.py` |
| `lattice-schwinger-charge.svg` | Lattice Schwinger model simulation (QC4HEP) | `archived/lattice-schwinger-qc/data/baseline/ed/charge_dynamics_n8.npz` | `lattice_schwinger.py` |
| `hadamard-gpt2-perplexity.svg` | Hadamard decomposition vs truncated SVD on GPT-2 | `archived/hadamard-gpt2-compression/results/stage1/results.csv`, `archived/hadamard-gpt2-compression/results/stage2/diagnostics.csv` | `hadamard.py` |
| `laguerre-irreducibility.svg` | Irreducibility of generalised Laguerre polynomials | `archived/laguerre-irreducibility/results/summary.md`, `archived/laguerre-irreducibility/results/extension_a1078/summary.md` | `laguerre.py` |

The cryptanalysis figure is an illustration, and its caption says so. It shows the curve
equation that the code uses, over the reals and over the toy model's prime field. It is not a
result of the attack.

The three simulation projects (Penrose, Tempest, Janus) use the images that already lived in
`public/images/projects/`, unchanged and without regeneration.
