import type { ReactNode } from 'react';

/**
 * Section header, the same template for every section: an optional label above a serif H2
 * in columns 1–8, an optional note right-aligned in columns 9–12 on the H2's baseline.
 */
export default function SectionHead({
  eyebrow,
  title,
  titleId,
  note,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  titleId?: string;
  note?: ReactNode;
}) {
  return (
    <header className="section-head g">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={titleId} className="section-title">
          {title}
        </h2>
      </div>
      {note ? <p className="section-note">{note}</p> : null}
    </header>
  );
}
