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
    name: 'dase-pair-spectrum',
    kind: 'data',
    order: 1,
    caption: 'Free-fermion baseline, N = 1024: pair spectrum against γ; yield ratio relative to the strong pulse alone.',
  },
  'pairing-mask-cryptanalysis': {
    name: 'cryptanalysis-curve',
    kind: 'illustration',
    order: 2,
    caption: 'Illustration: y² = x³ + 4 over ℝ and over F₄₇.',
  },
  'lattice-schwinger-qc': {
    name: 'lattice-schwinger-charge',
    kind: 'data',
    order: 3,
    caption: 'Site charge after a quench, by field ε; rings negative.',
  },
  'hadamard-gpt2-compression': {
    name: 'hadamard-gpt2-perplexity',
    kind: 'data',
    order: 4,
    caption: 'Perplexity at equal storage (SVD rank 2r, Hadamard rank r).',
  },
  'laguerre-irreducibility': {
    name: 'laguerre-irreducibility',
    kind: 'data',
    order: 5,
    caption: 'a ≤ 1078; reducible cases ringed; extension past 1000 enlarged.',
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
