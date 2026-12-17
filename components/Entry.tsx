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
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${className}${web ? ' ext' : ''}`.trim()}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className || undefined}>
      {children}
    </Link>
  );
}

/**
 * One part of an entry. Parts are rendered in the order given, which follows the content;
 * CSS `order` (see .entry-body in globals.css) gives every entry the same visual layout:
 * meta line, title, description, links.
 */
export type EntryPart =
  | { area: 'date'; content: ReactNode }
  | { area: 'status'; content: ReactNode }
  | { area: 'meta'; content: ReactNode }
  | { area: 'title'; content: ReactNode; href?: string; tag?: ReactNode }
  | { area: 'desc'; content: ReactNode }
  | { area: 'links'; links: { label: string; href: string }[] };

function Part({ part, afterDate }: { part: EntryPart; afterDate: boolean }) {
  switch (part.area) {
    case 'date':
      return <p className="e-date">{part.content}</p>;
    case 'status':
      return <p className={afterDate ? 'e-status e-status--after' : 'e-status'}>{part.content}</p>;
    case 'meta':
      return <p className="e-meta">{part.content}</p>;
    case 'title':
      return (
        <h3 className="e-title">
          {part.href ? <SmartLink href={part.href}>{part.content}</SmartLink> : part.content}
          {part.tag}
        </h3>
      );
    case 'desc':
      return <p className="e-desc">{part.content}</p>;
    case 'links':
      return (
        <p className="e-links">
          {part.links.map((link) => (
            <SmartLink key={link.href} href={link.href} className="link">
              {link.label}
            </SmartLink>
          ))}
        </p>
      );
  }
}

/**
 * The project component. `featured`: text in columns 1–5 and the figure in 6–12 (text first
 * on small screens). `compact`: one archive row on the same grid.
 */
export default function Entry({
  density,
  parts,
  figure,
  figureSrc,
  figureAlt,
  sizes = '(min-width: 760px) 550px, 100vw',
  eager = false,
}: {
  density: 'featured' | 'compact';
  parts: EntryPart[];
  figure?: FigureSpec;
  figureSrc?: string;
  figureAlt?: string;
  sizes?: string;
  eager?: boolean;
}) {
  const afterDate = parts.some((part) => part.area === 'date');
  const body = parts.map((part, i) => <Part key={i} part={part} afterDate={afterDate} />);

  if (density === 'compact') {
    return <article className="entry entry--compact g">{body}</article>;
  }

  return (
    <article className="entry entry--featured g">
      <div className="entry-body">{body}</div>
      {figure ? <Figure figure={figure} src={figureSrc} alt={figureAlt} sizes={sizes} eager={eager} /> : null}
    </article>
  );
}
