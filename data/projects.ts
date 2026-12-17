export interface ResearchEntry {
  title: string;
  /** One line. */
  summary: string;
  affiliation: string;
  /** e.g. 'Jul 2026' */
  start: string;
  /** Omit while the work is ongoing; rendered as "present". */
  end?: string;
  href?: string;
}

// Max 3 entries. Official or ongoing work only. Finished projects move to Selected work or Archive.
export const currentResearch: ResearchEntry[] = [
  {
    title: 'Dynamically assisted Schwinger pair creation in lattice gauge theory',
    summary: 'Pair creation in strong electric fields, studied in the lattice Schwinger model.',
    affiliation: 'qBITS',
    start: 'Jul 2026',
    href: '/blog/dase',
  },
];

export interface Project {
  title: string;
  slug: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  image?: string;
  date?: string;
  status?: string;
  external?: boolean;
  imageAlign?: 'left' | 'right';
  links?: { label: string; href: string }[];
  tier: 'selected' | 'physics' | 'earlier';
}

export const projects: Project[] = [
  // ── Selected Work ─────────────────────────────────────────────────────────
  {
    title: 'Cryptanalysis of Pairing-Based Additive Masking with Prime-Field Secrets',
    slug: 'pairing-mask-cryptanalysis',
    description: 'IACR ePrint 2026/2768.',
    links: [
      { label: 'ePrint', href: 'https://eprint.iacr.org/2026/2768' },
      { label: 'Repository', href: 'https://github.com/h-livv/pairing-mask-cryptanalysis' },
    ],
    date: '2026',
    status: 'PAPER',
    external: true,
    tier: 'selected',
  },
  {
    title: 'Lattice Schwinger model simulation (QC4HEP)',
    slug: 'lattice-schwinger-qc',
    description:
      'Reproduced digital quantum simulation of nonequilibrium Schwinger-model dynamics (VQE, VQD, Trotterization, 8 qubits).',
    href: 'https://github.com/qBITS-github/lattice-schwinger-qc',
    date: 'Sep – Nov 2026',
    external: true,
    tier: 'selected',
  },
  {
    title: 'Hadamard decomposition vs truncated SVD on GPT-2',
    slug: 'hadamard-gpt2-compression',
    description:
      'Compared at equal storage on GPT-2 small. On single matrices the spectrum picks the winner: SVD on steep spectra, Hadamard on flat ones.',
    href: 'https://github.com/h-livv/hadamard-gpt2-compression',
    date: 'Nov – Dec 2026',
    external: true,
    tier: 'selected',
  },
  {
    title: 'Irreducibility of generalised Laguerre polynomials',
    slug: 'laguerre-irreducibility',
    description:
      'Reproduced the computations of arXiv:2610.10614 and extended its main theorem from a ≤ 1000 to a ≤ 1078 (one new exception, a = 1022).',
    href: 'https://github.com/h-livv/laguerre-irreducibility',
    date: 'Nov 2026',
    external: true,
    tier: 'selected',
  },

  // ── Computational Physics & Simulation ───────────────────────────────────
  {
    title: 'Penrose',
    slug: 'penrose',
    description:
      'Numerical exploration of particle and photon motion in curved spacetime, focusing on geodesic integration in Schwarzschild spacetime and relativistic visualization.',
    href: '/projects/penrose',
    image: '/images/projects/penrose.webp',
    date: 'Mar – Jul 2026',
    status: 'Club Project',
    imageAlign: 'left',
    tier: 'physics',
  },
  {
    title: 'Tempest',
    slug: 'tempest',
    description:
      'A computational physics laboratory exploring numerical methods for partial differential equations alongside learned surrogate solvers, including experiments on long-horizon rollout and generalization.',
    href: '/projects/tempest',
    image: '/images/projects/tempest.webp',
    date: 'Jun – Aug 2026',
    status: 'Archived',
    imageAlign: 'left',
    tier: 'physics',
  },
  {
    title: 'Janus',
    slug: 'janus',
    description:
      'A research code combining Geant4 target particle production with a handwritten relativistic Boris tracker for charged-particle transport through idealized magnetic beamlines.',
    href: '/projects/janus',
    image: '/images/projects/janus.webp',
    date: 'Jun – Aug 2026',
    status: 'Archived',
    imageAlign: 'right',
    tier: 'physics',
  },

  // ── Archive ───────────────────────────────────────────────────────────────
  {
    title: 'Grokking & mechanistic interpretability',
    slug: 'grokking-mechinterp',
    description: 'Grokking reproduction and Fourier-circuit analysis (Nanda et al., §4.1–4.2).',
    href: 'https://github.com/h-livv/grokking-mechinterp',
    date: 'Oct – Nov 2026',
    external: true,
    tier: 'earlier',
  },
  {
    title: 'Emergent misalignment',
    slug: 'emergent-misalignment',
    description: 'Small-scale reproduction attempt; the effect did not appear at the tested scale.',
    href: 'https://github.com/h-livv/emergent-misalignment',
    date: 'Aug – Sep 2026',
    external: true,
    tier: 'earlier',
  },
  {
    title: 'Transformer from scratch',
    slug: 'transformer-numpy',
    description: 'Character-level decoder-only Transformer in NumPy with manual backprop.',
    href: 'https://github.com/h-livv/transformer-numpy',
    date: 'Aug – Sep 2026',
    external: true,
    tier: 'earlier',
  },
  {
    title: 'GeantPy',
    slug: 'geantpy',
    description: 'Python macro-generation layer for Geant4 workflows.',
    href: 'https://github.com/h-livv/geantpy',
    date: 'Jul – Sep 2026',
    external: true,
    tier: 'earlier',
  },
  {
    title: 'Atlas',
    slug: 'atlas',
    description: 'Hamiltonian simulation and variational algorithms.',
    href: 'https://github.com/h-livv/atlas',
    date: 'Jun – Sep 2026',
    external: true,
    tier: 'earlier',
  },
  {
    title: 'Deconvolution',
    slug: 'deconvolution',
    description: 'Direct, Fourier and iterative reconstruction methods compared.',
    href: 'https://github.com/h-livv/deconvolution',
    date: 'Aug 2026',
    external: true,
    tier: 'earlier',
  },
  {
    title: 'Exoplanet detection',
    slug: 'exoplanet-detection',
    description: 'BLS period search and transit fitting on TESS data.',
    href: 'https://github.com/h-livv/exoplanet-detection',
    date: 'Jun – Aug 2026',
    external: true,
    tier: 'earlier',
  },
  {
    title: 'Optimization',
    slug: 'optimization',
    description: 'Mathematical optimization methods implemented from scratch.',
    href: 'https://github.com/h-livv/optimization',
    date: 'Sep 2026',
    external: true,
    tier: 'earlier',
  },
];

export const selectedWork = projects.filter((project) => project.tier === 'selected');
export const physicsSimulations = projects.filter((project) => project.tier === 'physics');
export const archive = projects.filter((project) => project.tier === 'earlier');
