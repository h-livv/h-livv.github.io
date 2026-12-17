"""The one figure style. Every figure script draws through halftone.py, which takes all of its
colours, sizes and type from here; no figure sets its own.

Colours mirror the site tokens in app/globals.css (the thread colours, --underline, --text-3).
The dots carry them literally; labels carry no style at all: components/Figure.tsx draws them as
live SVG text and .fig-labels in globals.css sets them in the site font at 13px in --text-3.
"""

# ---- colour -------------------------------------------------------------------------------
# Each figure belongs to a research thread (lib/threads.ts) and takes its colours from it:
#   ink        the data: NEUTRAL mixed INK_MIX of the way toward the thread colour
#   highlight  the one key element, if a figure has one: the pure thread colour, drawn larger
#   context    structure such as a reference baseline: the site's underline colour
THREADS = {
    "violet": "#bba3e8",   # lattice gauge / Schwinger
    "amber": "#e1ac6e",    # crypto and number theory
    "teal": "#71cbb9",     # ML and interpretability
    "blue": "#85b6e9",     # simulation
}
NEUTRAL = "#cfd1d3"
INK_MIX = 0.30
CONTEXT = "#3a3e42"    # --underline
LABEL = "#8f9396"      # --text-3: all text inside figures (set by CSS on the page)
HIGHLIGHT_SCALE = 1.75 # the highlight's dots are this much larger than the data's


def mix(a: str, b: str, t: float) -> str:
    """The colour t of the way from a to b (sRGB, as CSS color-mix does by default)."""
    ca = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    cb = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(ca, cb))


def tones(thread: str, ink_mix: float = INK_MIX) -> dict[str, str]:
    colour = THREADS[thread]
    return {"ink": mix(NEUTRAL, colour, ink_mix), "highlight": colour, "context": CONTEXT}

# ---- type (set on the page by CSS; recorded here because the layouts are planned around it) -
LABEL_FONT = "Source Serif 4"   # the site's one family (--serif); set on the page by CSS
LABEL_SIZE = 13        # px as displayed: the caption's size, at every slot

# ---- the dot lattice (CSS px as displayed) ------------------------------------------------
PITCH = 6.0            # distance between neighbouring sites, in every figure
R_MAX = 2.2            # largest dot radius, in every figure
R_MIN = 0.6            # smallest dot drawn; values that would draw smaller are left empty
THRESHOLD = 0.06       # values below this (on 0..1) draw nothing
RING_STROKE = 1.0      # rings (hollow dots) encode sign or category, not a second colour
FIELD_STEP = 2         # 2D fields are sampled on every second site in each direction
CURVE_STEP = 2         # curves place a dot every second site along their length

# Target share of the figure area covered by ink (dots and rings), the same for every figure.
INK_BAND = (0.0075, 0.035)

# ---- slots: each figure is drawn at the exact size it is displayed at ---------------------
# 12-column grid, 1040px max, 40px padding, 24px gutter: one column is 58px.
SLOTS = {
    "wide": (550, 344),    # columns 6-12 (7 columns), the current-research feature
    "half": (468, 293),    # 6 columns: Selected work, two up
    "third": (304, 190),   # 4 columns: Computational Physics & Simulation, three up
    "page": (632, 395),    # 8 columns: the figure on a project page
    "mobile": (350, 219),  # one column at a 390px viewport (20px padding)
}
