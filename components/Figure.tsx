import fs from 'node:fs';
import path from 'node:path';
import type { FigureSlot, FigureSpec } from '@/lib/figures';

type Label = [x: number, y: number, anchor: 'start' | 'middle' | 'end', text: string];
type SlotLayout = { width: number; height: number; labels: Label[]; format?: 'webp' };

/** The file of one slot: a drawn SVG, or a restyled render exported at twice the display size. */
function sources(name: string, slot: string, layout: SlotLayout) {
  const src = `/figures/${name}-${slot}.${layout.format ?? 'svg'}`;
  return { src, srcSet: src };
}

/** Each slot's size and labels, written by scripts/figures/ beside the SVGs. Read at build time. */
function layoutOf(name: string): Record<string, SlotLayout> {
  const file = path.join(process.cwd(), 'public', 'figures', `${name}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

/** The labels of one slot as live text: font, size and colour come from .fig-labels. */
function Labels({ layout, variant }: { layout: SlotLayout; variant: 'desktop' | 'mobile' }) {
  return (
    <svg
      className={`fig-labels fig-labels--${variant}`}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      aria-hidden="true"
      focusable="false"
    >
      {layout.labels.map(([x, y, anchor, text], i) => (
        <text key={i} x={x} y={y} textAnchor={anchor}>
          {text}
        </text>
      ))}
    </svg>
  );
}

/**
 * A figure drawn at the exact size of its slot (and of the one-column mobile slot below 760px):
 * transparent dots with labels as live text over them, or an original image restyled to the
 * site's palette; then a one-line caption. `alt`, where the content provides one, names the figure.
 */
export default function Figure({
  figure,
  slot,
  alt = '',
  numbered = true,
  eager = false,
}: {
  figure: FigureSpec;
  slot: FigureSlot;
  alt?: string;
  numbered?: boolean;
  eager?: boolean;
}) {
  const layout = layoutOf(figure.name);
  const desktop = layout[slot];
  const mobile = layout.mobile;
  const big = sources(figure.name, slot, desktop);
  const small = sources(figure.name, 'mobile', mobile);
  return (
    <figure className={`fig fig--${slot}`}>
      <div className="fig-art" style={{ maxWidth: desktop.width }} {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}>
        <picture>
          <source media="(max-width: 759px)" srcSet={small.srcSet} width={mobile.width} height={mobile.height} />
          <img
            src={big.src}
            srcSet={big.srcSet}
            alt=""
            width={desktop.width}
            height={desktop.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        </picture>
        <Labels layout={desktop} variant="desktop" />
        <Labels layout={mobile} variant="mobile" />
      </div>
      <figcaption className="fig-cap">
        {numbered ? <span className="fig-num">Fig. {figure.order}</span> : null}
        {figure.caption}
      </figcaption>
    </figure>
  );
}
