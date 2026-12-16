import type { ReactNode } from 'react';
import Link from 'next/link';
import Figure from './Figure';
import type { FigureSpec } from '@/lib/figures';

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href) || href.startsWith('mailto:');

/** A link that opens off-site links in a new tab and marks them with the one external indicator. */
export function SmartLink({ href, className = '', children }: { href: string; className?: string; children: ReactNode }) {
  if (isExternal(href)) {
    const web = !href.startsWith('mailto:');
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${className}${web ? ' ext' : ''}`}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * One part of an entry. Parts are rendered in the order given, which follows the content;
 * CSS grid areas (see .entry-body in globals.css) give every entry the same visual layout.
 */
export type EntryPart =
  | { area: 'date'; content: ReactNode }
  | { area: 'status'; content: ReactNode }
  | { area: 'meta'; content: ReactNode }
  | { area: 'title'; content: ReactNode; href?: string; tag?: ReactNode }
  | { area: 'desc'; content: ReactNode }
  | { area: 'links'; links: { label: string; href: string }[] };

function Part({ part, inRowLink }: { part: EntryPart; inRowLink: boolean }) {
  switch (part.area) {
    case 'date':
      return <p className="e-date num">{part.content}</p>;
    case 'status':
      return <p className="e-status">{part.content}</p>;
    case 'meta':
      return <p className="e-meta">{part.content}</p>;
    case 'title':
      return (
        <h3 className="e-title">
          {part.href && !inRowLink ? <SmartLink href={part.href}>{part.content}</SmartLink> : part.content}
          {part.tag}
        </h3>
      );
    case 'desc':
      return <p className="e-desc">{part.content}</p>;
    case 'links':
      return (
        <p className="e-links">
          {part.links.map((link) =>
            inRowLink ? (
              <span key={link.href} className={isExternal(link.href) ? 'ext' : undefined}>
                {link.label}
              </span>
            ) : (
              <SmartLink key={link.href} href={link.href} className="link">
                {link.label}
              </SmartLink>
            ),
          )}
        </p>
      );
  }
}

/**
 * The project component. `featured` shows a figure beside (wide containers) or above
 * (narrow containers) the text; `compact` is a single archive line, linked as a whole.
 */
export default function Entry({
  density,
  parts,
  figure,
  figureSrc,
  figureAlt,
  rowHref,
  sizes = '(min-width: 1100px) 540px, 100vw',
  eager = false,
}: {
  density: 'featured' | 'compact';
  parts: EntryPart[];
  figure?: FigureSpec;
  figureSrc?: string;
  figureAlt?: string;
  rowHref?: string;
  sizes?: string;
  eager?: boolean;
}) {
  if (density === 'compact') {
    const body = parts.map((part, i) => <Part key={i} part={part} inRowLink={Boolean(rowHref)} />);
    return (
      <article className="entry entry--compact">
        {rowHref ? (
          isExternal(rowHref) ? (
            <a href={rowHref} target="_blank" rel="noopener noreferrer">{body}</a>
          ) : (
            <Link href={rowHref}>{body}</Link>
          )
        ) : (
          <div>{body}</div>
        )}
      </article>
    );
  }

  return (
    <article className="entry entry--featured">
      <div className="entry-inner">
        {figure ? <Figure figure={figure} src={figureSrc} alt={figureAlt} sizes={sizes} eager={eager} /> : null}
        <div className="entry-body">
          {parts.map((part, i) => (
            <Part key={i} part={part} inRowLink={false} />
          ))}
        </div>
      </div>
    </article>
  );
}
