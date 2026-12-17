import { currentResearch, physicsSimulations, selectedWork, type Project } from '../data/projects';
import { figureFor } from '@/lib/figures';
import { threadOf } from '@/lib/threads';
import Entry, { isExternal, type EntryPart } from './Entry';
import SectionHead from './SectionHead';

/** Destination labels exactly as the content has always named them. */
function linksOf(project: Project) {
  if (project.links) return project.links;
  if (!project.href) return [];
  return [{ label: project.linkLabel ?? (isExternal(project.href) || project.external ? 'Repository' : 'Project'), href: project.href }];
}

/** A Project rendered as a card: two up in Selected work, three up in Physics. */
function ProjectEntry({ project, layout }: { project: Project; layout: 'selected' | 'physics' }) {
  const figure = figureFor(project.slug);
  // part order follows the order this content has always been read in
  const parts: EntryPart[] =
    layout === 'selected'
      ? [
          ...(project.status ? [{ area: 'status' as const, content: project.status }] : []),
          { area: 'title', content: project.title },
          { area: 'desc', content: project.description },
          { area: 'date', content: project.date },
          { area: 'links', links: linksOf(project) },
        ]
      : [
          { area: 'title', content: project.title },
          { area: 'date', content: project.date },
          { area: 'status', content: project.status },
          { area: 'desc', content: project.description },
          { area: 'links', links: linksOf(project) },
        ];
  return (
    <Entry
      density="card"
      thread={threadOf(project.slug)}
      parts={parts}
      figure={figure}
      slot={layout === 'selected' ? 'half' : 'third'}
      figureAlt={project.image ? project.description ?? project.title : ''}
    />
  );
}

export default function ProjectSection() {
  return (
    <div id="work">
      <section className="section section--lead wrap" aria-labelledby="current-title">
        <SectionHead
          eyebrow="Current research"
          title="Computational Physics"
          titleId="current-title"
          thread="violet"
          note={<>Research at BITS Goa.</>}
          noteUnder
        />
        <div>
          {currentResearch.map((entry, index) => (
            <Entry
              key={`${entry.title}-${index}`}
              density={figureFor(entry.href) ? 'feature' : 'compact'}
              figure={figureFor(entry.href)}
              thread={threadOf(entry.href)}
              slot="wide"
              eager
              parts={[
                { area: 'title', content: entry.title, href: entry.href },
                { area: 'desc', content: entry.summary },
                {
                  area: 'meta',
                  content: (
                    <>
                      <span>{entry.affiliation}</span>
                      <span aria-hidden="true">·</span>
                      <span className="num">{entry.start} – {entry.end ?? 'present'}</span>
                    </>
                  ),
                },
              ]}
            />
          ))}
        </div>
      </section>

      <section className="section section--lead wrap" aria-labelledby="selected-title">
        <SectionHead eyebrow="Research & code" title="Selected work." titleId="selected-title" />
        <div className="cards cards--half">
          {selectedWork.map((project) => (
            <ProjectEntry key={project.slug} project={project} layout="selected" />
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="physics-title">
        <SectionHead title={'Computational Physics & Simulation'} titleId="physics-title" />
        <div className="cards cards--third">
          {physicsSimulations.map((project) => (
            <ProjectEntry key={project.slug} project={project} layout="physics" />
          ))}
        </div>
      </section>
    </div>
  );
}
