import { archive, type Project } from '../data/projects';
import Entry from './Entry';
import { threadOf } from '@/lib/threads';
import SectionHead from './SectionHead';

/** A compact list of projects: the Archive by default, and the Coursework section. */
export default function ArchiveSection({
  title = 'Archive',
  id = 'archive',
  items = archive,
}: {
  title?: string;
  id?: string;
  items?: Project[];
}) {
  return (
    <section id={id} className="section wrap" aria-labelledby={`${id}-title`}>
      <SectionHead title={title} titleId={`${id}-title`} />
      <div className="list list--closed">
        {items.map((project) => (
          <Entry
            key={project.slug}
            density="compact"
            thread={threadOf(project.slug)}
            parts={[
              {
                area: 'title',
                content: project.title,
                tag: project.status ? <span className="e-tag">({project.status})</span> : null,
              },
              { area: 'date', content: project.date },
              { area: 'desc', content: project.description },
              { area: 'links', links: project.href ? [{ label: 'GitHub', href: project.href }] : [] },
            ]}
          />
        ))}
      </div>
    </section>
  );
}
