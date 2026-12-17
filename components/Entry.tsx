import type { ReactNode } from 'react';
import Link from 'next/link';
import Figure from './Figure';
import type { FigureSlot, FigureSpec } from '@/lib/figures';
import type { Thread } from '@/lib/threads';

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
 * CSS (see .entry-body and .card in globals.css) gives every entry the same visual layout:
 * figure, meta line, title, description, links.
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
 * The project component, one card in three sizes.
 * `feature`: the one wide entry, text in columns 1–5 and the figure in 6–12.
 * `card`: figure on top, in a grid of cards (`half`: two up, `third`: three up); cards in a row
 * share their row tracks, so figures, titles and descriptions line up.
 * `thread` colours the entry's dot and figure number (see lib/threads.ts).
 * `compact`: one archive row on the grid.
 */
export default function Entry({
  density,
  parts,
  figure,
  slot = 'wide',
  figureAlt,
  eager = false,
  thread,
}: {
  density: 'feature' | 'card' | 'compact';
  thread?: Thread;
  parts: EntryPart[];
  figure?: FigureSpec;
  slot?: FigureSlot;
  figureAlt?: string;
  eager?: boolean;
}) {
  const t = thread ? { 'data-thread': thread } : {};
  const afterDate = density !== 'compact' && parts.some((part) => part.area === 'date');
  const body = parts.map((part, i) => <Part key={i} part={part} afterDate={afterDate} />);

  if (density === 'compact') {
    return <article className="entry entry--compact g" {...t}>{body}</article>;
  }

  const fig = figure ? <Figure figure={figure} slot={slot} alt={figureAlt} eager={eager} /> : null;
  if (density === 'card') {
    return (
      <article className="card" {...t}>
        <div className="entry-body">{body}</div>
        {fig}
      </article>
    );
  }
  return (
    <article className="entry entry--featured g" {...t}>
      <div className="entry-body">{body}</div>
      {fig}
    </article>
  );
}
