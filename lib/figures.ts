/**
 * Presentation layer: which figure belongs to which existing entry.
 *
 * Keys are existing identifiers from data/projects.ts (the `slug` of a Project, or the `href`
 * of a ResearchEntry, which has no slug). Nothing here changes content: figures 1–5 are drawn
 * by scripts/figures/ from real outputs of the projects; figures 6–8 are the images these
 * projects have always shown, restyled to the site's palette (scripts/figures/restyle_renders.py).
 * Captions are the only new text.
 *
 * `name` is the base name of the figure's files in public/figures/: one file per slot
 * (<name>-<slot>.svg, or .webp at twice the display size) and <name>.json with each slot's size and labels,
 * which Figure.tsx sets as live text.
 * `caption` is the one line shown under the figure. `order` is the figure's number on the home page.
 */

export type FigureKind = 'data' | 'illustration' | 'image';

/** Display sizes the figures are drawn at (see SLOTS in scripts/figures/style.py). */
export type FigureSlot = 'wide' | 'half' | 'third' | 'page';

export interface FigureSpec {
  name: string;
  caption: string;
  kind: FigureKind;
  order: number;
}

export const figures: Record<string, FigureSpec> = {
  '/blog/dase': {
    name: 'dase-assisted-yield',
    kind: 'data',
    order: 1,
    caption: 'Free fermions, zero-momentum mode: pair probability against γ, for both pulses together, the sum of separate runs, and the strong pulse alone.',
  },
  'pairing-mask-cryptanalysis': {
    name: 'cryptanalysis-curve',
    kind: 'illustration',
    order: 2,
    caption: 'Illustration: y² = x³ + 4 over ℝ and over F₄₇.',
  },
  'schwinger-pair-production': {
    name: 'schwinger-exponent',
    kind: 'data',
    order: 3,
    caption: 'Constant field: ln P against m²/eE, with a fitted slope of −3.142 against the predicted −π.',
  },
  'lattice-schwinger-qc': {
    name: 'lattice-schwinger-charge',
    kind: 'data',
    order: 4,
    caption: 'Site charge after a quench, by field ε; rings negative.',
  },
  theseus: {
    name: 'theseus-grooming',
    kind: 'data',
    order: 5,
    caption: 'Grooming with each of 388 active neurons removed on its own; only removing aBN1 stops it.',
  },
  penrose: {
    name: 'penrose-render',
    kind: 'image',
    order: 6,
    caption: 'Lensed accretion disk, rendered in Penrose.',
  },
  tempest: {
    name: 'tempest-surface',
    kind: 'image',
    order: 7,
    caption: 'A 2D solution field from Tempest.',
  },
  janus: {
    name: 'janus-tracks',
    kind: 'image',
    order: 8,
    caption: 'Geant4 event display, proton on target.',
  },
};

export function figureFor(key: string | undefined): FigureSpec | undefined {
  return key ? figures[key] : undefined;
}
