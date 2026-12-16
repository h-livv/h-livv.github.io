import type { ReactNode } from 'react';

/** Section heading: an optional small label above a serif title, with an optional note. */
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
    <header className="section-head">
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
