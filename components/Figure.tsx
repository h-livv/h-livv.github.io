import Image from 'next/image';
import type { FigureSpec } from '@/lib/figures';

/**
 * A figure plate with its caption. Data figures and illustrations are contained in a 16:10
 * frame; photographs fill it. `natural` shows an image at its own aspect ratio (project pages).
 * `alt` is passed through unchanged where the content already provides one.
 */
export default function Figure({
  figure,
  src,
  alt = '',
  numbered = true,
  natural = false,
  eager = false,
  sizes,
}: {
  figure: FigureSpec;
  src?: string;
  alt?: string;
  numbered?: boolean;
  natural?: boolean;
  eager?: boolean;
  sizes: string;
}) {
  return (
    <figure className={`fig fig--${figure.kind}${natural ? ' fig--natural' : ''}`}>
      <div className="fig-frame">
        <Image
          src={src ?? figure.src}
          alt={alt}
          width={figure.width}
          height={figure.height}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
        />
      </div>
      <figcaption className="fig-cap">
        {numbered ? <span className="fig-num">Fig. {figure.order}</span> : null}
        {figure.caption}
      </figcaption>
    </figure>
  );
}
