# Figures

The home-page figures come from real outputs of the projects they illustrate. Figures 1–5 are
drawn from data saved in the project repositories. Figures 6–8 are the renders these projects
have always shown, restyled to a blue duotone. Nothing is computed fresh, and the scripts only
read from the repositories.

## One style

`style.py` holds every colour and size a figure uses, mirrored from the tokens in
`app/globals.css`. Each figure belongs to a research thread (`lib/threads.ts`):

| Thread | Colour |
|---|---|
| violet | `#bba3e8` |
| amber | `#e1ac6e` |
| teal | `#71cbb9` |
| blue | `#85b6e9` |

The tones:

- **Data ink:** neutral `#cfd1d3` mixed 30% toward the thread colour (45% for Fig. 1).
- **Highlight:** the one key element, if a figure has one, in the pure thread colour, with dots
  1.75× the data's size.
- **Context:** structure such as Fig. 4's uncompressed baseline, in `#3a3e42`.

Dots sit on one lattice in every figure, in CSS px as displayed: 6px pitch, 2.2px largest
radius. Each figure is drawn at the size of its slot (`wide` 550 × 344, `half` 468 × 293, and
`mobile` 350 × 219 below 760px) on a transparent background.

Labels are not drawn into the files. `<name>.json` lists them per slot, and
`components/Figure.tsx` sets them as live SVG text in the site font (Source Serif 4), 13px, tertiary.

## Regenerate

From the website repo root (Python 3.10+, NumPy; `restyle_renders.py` also needs Pillow with WebP):

```sh
uv run --no-project --with numpy python scripts/figures/dase.py
uv run --no-project --with numpy python scripts/figures/cryptanalysis.py
uv run --no-project --with numpy python scripts/figures/lattice_schwinger.py
uv run --no-project --with numpy python scripts/figures/hadamard.py
uv run --no-project --with numpy python scripts/figures/laguerre.py
uv run --no-project --with numpy --with pillow python scripts/figures/restyle_renders.py
```

Source repositories are looked up under `~/Projects`; set `PROJECTS_DIR` to point elsewhere.
Each script fails loudly if a source is missing or no longer has the expected shape. None falls
back to anything invented. Each one prints, per slot:

- the number of dots
- the largest radius used
- the inked share of the area, against the common band in `style.INK_BAND`
- the number of highlight dots

Output goes to `public/figures/`.

## Figures

Source paths are relative to `~/Projects` unless they start with `public/`.

| Fig. | Files (`public/figures/`) | Site entry | Source (read-only) | Script |
|---|---|---|---|---|
| 1 | `dase-pair-spectrum-{wide,mobile}.svg` | Current research: Dynamically assisted Schwinger pair creation | `active/dase-lgt/data/m1/response/scan_S12.5664_ratio+0.1.npz` | `dase.py` |
| 2 | `cryptanalysis-curve-{half,mobile}.svg` | Cryptanalysis of Pairing-Based Additive Masking | `archived/elliptic-curve-mss/attack/two_values/bls12_381/curve.py`, `…/toy_model/attacker.sage` (the curve equation and toy field are checked against these) | `cryptanalysis.py` |
| 3 | `lattice-schwinger-charge-{half,mobile}.svg` | Lattice Schwinger model simulation (QC4HEP) | `archived/lattice-schwinger-qc/data/baseline/ed/charge_dynamics_n8.npz` | `lattice_schwinger.py` |
| 4 | `hadamard-gpt2-perplexity-{half,mobile}.svg` | Hadamard decomposition vs truncated SVD on GPT-2 | `archived/hadamard-gpt2-compression/results/stage1/results.csv`, `…/stage2/diagnostics.csv` | `hadamard.py` |
| 5 | `laguerre-irreducibility-{half,mobile}.svg` | Irreducibility of generalised Laguerre polynomials | `archived/laguerre-irreducibility/results/summary.md`, `…/extension_a1078/summary.md` | `laguerre.py` |
| 6 | `penrose-render-{third,page,mobile}.webp` | Penrose | `public/images/projects/penrose.webp` | `restyle_renders.py` |
| 7 | `tempest-surface-{third,page,mobile}.webp` | Tempest | `public/images/projects/tempest.webp` | `restyle_renders.py` |
| 8 | `janus-tracks-{third,page,mobile}.webp` | Janus | `public/images/projects/janus.webp` | `restyle_renders.py` |

The cryptanalysis figure is an illustration, and its caption says so. It shows the curve
equation the code uses, over the reals and over the toy model's prime field. It is not a result
of the attack.

### How figures 6–8 are restyled

`restyle_renders.py` keeps each render's pixels where they are and changes only their colour.

1. **Levels:** Y = 0.2126R + 0.7152G + 0.0722B. The black point is the 8th percentile of Y and
   the white point the 99.5th; t = clip((Y − lo)/(hi − lo), 0, 1)^1.1.
2. **Ramp:** from the background `#0e0f10` at t = 0, to blue at t = 0.7, to blue mixed 45% with
   `#f0f0f2` at t = 1.
3. **Framing:** Penrose and Tempest are cropped to 16:10 about their centre. Janus (2.5:1) is
   fitted inside 16:10 on the background, so its forward cone isn't cut off.
4. **Edges:** the outer 10 display px fade into the background, so no rectangle edge shows.
5. **Export:** twice the display size, never above the source's own resolution (Tempest's source
   is 514px wide). No blur.

Figure 4's equal-storage rule matches the data: the repository's README and `tests/checks.py`
assert that Hadamard at rank r and SVD at rank 2r both store 2r(m + n) numbers.
