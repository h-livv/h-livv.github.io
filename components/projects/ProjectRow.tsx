import type { ReactNode } from 'react';

/** One labelled row of a project page: label in columns 1–3, body in 4–11. */
export default function ProjectRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <section className="proj-row g">
      <h2 className="proj-label">{label}</h2>
      <div className="proj-body">{children}</div>
    </section>
  );
}
