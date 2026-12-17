import { archive } from '../data/projects';
import Entry from './Entry';
import { threadOf } from '@/lib/threads';
import SectionHead from './SectionHead';

export default function ArchiveSection() {
  return (
    <section id="archive" className="section wrap" aria-labelledby="archive-title">
      <SectionHead title="Archive" titleId="archive-title" tight />
      <div className="list list--closed">
        {archive.map((project) => (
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
