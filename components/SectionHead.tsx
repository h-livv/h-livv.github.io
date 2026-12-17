import type { ReactNode } from 'react';
import type { Thread } from '@/lib/threads';

/**
 * Section header, the same template for every section: an optional label above a serif H2
 * in columns 1–8, an optional note right-aligned in columns 9–12 on the H2's baseline, or
 * directly under the H2 with noteUnder.
 */
export default function SectionHead({
  eyebrow,
  title,
  titleId,
  note,
  thread,
  tight = false,
  noteUnder = false,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  titleId?: string;
  note?: ReactNode;
  /** colours the label */
  thread?: Thread;
  /** 32px to the content instead of 40 (Archive, Writing) */
  tight?: boolean;
  /** the note sits directly under the H2 instead of right-aligned */
  noteUnder?: boolean;
}) {
  return (
    <header className={tight ? 'section-head section-head--tight g' : 'section-head g'} {...(thread ? { 'data-thread': thread } : {})}>
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={titleId} className="section-title">
          {title}
        </h2>
        {note && noteUnder ? <p className="section-note section-note--under">{note}</p> : null}
      </div>
      {note && !noteUnder ? <p className="section-note">{note}</p> : null}
    </header>
  );
}
