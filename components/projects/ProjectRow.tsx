import type { ReactNode } from 'react';

/** One labelled row of a project page: label in the narrow column, body in the wide one. */
export default function ProjectRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <section className="proj-row">
      <h2 className="proj-label">{label}</h2>
      <div className="proj-body">{children}</div>
    </section>
  );
}
