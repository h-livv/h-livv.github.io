/**
 * Presentation layer: the research thread of each entry, which sets its colour (thread dot,
 * figure number, figure ink). Keys are existing identifiers: a Project's `slug`, a
 * ResearchEntry's `href`, a post's `slug`. Colours are the --violet/--amber/--teal/--blue tokens.
 */
export type Thread = 'violet' | 'amber' | 'teal' | 'blue';

const entries: Record<string, Thread> = {
  '/blog/dase': 'violet',
  'schwinger-pair-production': 'violet',
  'lattice-schwinger-qc': 'violet',
  atlas: 'violet',
  'pairing-mask-cryptanalysis': 'amber',
  'laguerre-irreducibility': 'amber',
  optimization: 'amber',
  'cryptography-schemes': 'amber',
  'graph-theory': 'amber',
  theseus: 'teal',
  'hadamard-gpt2-compression': 'teal',
  'grokking-mechinterp': 'teal',
  'emergent-misalignment': 'teal',
  'transformer-numpy': 'teal',
  penrose: 'blue',
  tempest: 'blue',
  janus: 'blue',
  geantpy: 'blue',
  deconvolution: 'blue',
  'exoplanet-detection': 'blue',
  'coffee-flow': 'blue',
  'sim-sgl': 'blue',
  nereid: 'blue',
};

const posts: Record<string, Thread> = {
  dase: 'violet',
  'the-schwinger-model': 'violet',
  'what-are-derivatives': 'amber',
  tempest: 'blue',
};

export const threadOf = (key: string | undefined) => (key ? entries[key] : undefined);
export const postThreadOf = (slug: string) => posts[slug];
