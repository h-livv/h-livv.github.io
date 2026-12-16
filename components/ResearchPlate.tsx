type PlateKind = 'lattice' | 'fourier' | 'curve' | 'attention' | 'pairs';

/*
 * 'pairs': a 1+1D spacetime picture of dynamically assisted pair creation.
 * Time runs left to right, space top to bottom. Faint rows alternate in weight
 * like staggered-fermion sites, a short oscillating pulse sits mid-band, and
 * particle–antiparticle pairs nucleate inside it and separate along hyperbolic
 * worldlines. Illustrative only, not simulation output.
 */
const PAIRS: { t0: number; y0: number }[] = [
  { t0: 0.2, y0: 0.15 },
  { t0: 0.36, y0: -0.5 },
  { t0: 0.46, y0: 0.4 },
  { t0: 0.53, y0: -0.08 },
  { t0: 0.61, y0: 0.6 },
  { t0: 0.7, y0: -0.42 },
  { t0: 0.84, y0: 0.18 },
];

function pairsValue(t: number, y: number, row: number): number {
  // Staggered lattice: even and odd sites carry slightly different weight.
  let value = row % 2 === 0 ? 0.06 : 0.1;

  // Assisting pulse: a fast oscillation under a Gaussian envelope.
  const envelope = Math.exp(-(((t - 0.55) / 0.2) ** 2));
  value += 0.3 * envelope * Math.cos(t * 55) ** 2;

  for (const { t0, y0 } of PAIRS) {
    const dt = t - t0;
    if (dt < 0) continue;
    // Constant-field worldlines: y = y0 ± s(√(a² + dt²) − a).
    const spread = 7 * (Math.sqrt(0.0016 + dt * dt) - 0.04);
    const d = Math.min(Math.abs(y - (y0 + spread)), Math.abs(y - (y0 - spread)));
    value += Math.exp(-((d / 0.08) ** 2)) * Math.exp(-dt / 0.22);
  }
  return value;
}

/** Decorative mathematical studies, not plots of experimental results. */
export default function ResearchPlate({ kind, className = '' }: { kind: PlateKind; className?: string }) {
  const wide = kind === 'pairs';
  const cols = wide ? 168 : 72;
  const rows = wide ? 20 : 48;
  const marks = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col - 36) / 18;
      const y = (row - 24) / 12;
      let value = 0;
      if (kind === 'pairs') {
        value = pairsValue(col / (cols - 1), (row - (rows - 1) / 2) / ((rows - 1) / 2), row);
      } else if (kind === 'lattice') {
        value = Math.exp(-.48 * (x * x + y * y)) * Math.abs(Math.cos(x * 4 + y * 2) * Math.sin(y * 4 - x));
      } else if (kind === 'fourier') {
        value = Math.pow((Math.cos(x * 5 + y * 3) + Math.cos(y * 6 - x * 2) + 2) / 4, 3) * Math.exp(-.16 * (x * x + y * y));
      } else if (kind === 'curve') {
        const residual = y * y - x * x * x + x;
        value = Math.exp(-Math.abs(residual) * 4) + .12 * Math.exp(-Math.abs(residual));
      } else {
        const a = col / 72, b = row / 48;
        value = b < a ? 0 : Math.exp(-Math.abs(a - b) * 8) * (.4 + .6 * Math.pow(Math.sin(col * .7 + row * .3), 2));
      }
      if (value < .055) continue;
      marks.push(<circle key={`${row}-${col}`} cx={col * 8 + 12} cy={row * 8 + 12} r={.6 + Math.min(1, value) * 1.8} opacity={.15 + Math.min(1, value) * .85} />);
    }
  }
  return (
    <div className={`research-plate plate-${kind} ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${cols * 8 + 16} ${rows * 8 + 16}`} fill="currentColor" preserveAspectRatio="xMidYMid slice">
        {marks}
      </svg>
    </div>
  );
}
