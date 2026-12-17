import Image from 'next/image';
import type { FigureSpec } from '@/lib/figures';

/**
 * A figure in the 16:10 frame (figure fill, 1px rule, contained image) with its caption.
 * `alt` is passed through unchanged where the content already provides one.
 */
export default function Figure({
  figure,
  src,
  alt = '',
  numbered = true,
  eager = false,
  sizes,
}: {
  figure: FigureSpec;
  src?: string;
  alt?: string;
  numbered?: boolean;
  eager?: boolean;
  sizes: string;
}) {
  return (
    <figure className="fig">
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
