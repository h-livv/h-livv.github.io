import { currentResearch, physicsSimulations, selectedWork, type Project } from '../data/projects';
import { figureFor } from '@/lib/figures';
import Entry, { isExternal, type EntryPart } from './Entry';
import SectionHead from './SectionHead';

const WIDE = '(min-width: 1164px) 620px, (min-width: 760px) 58vw, 100vw';
const HALF = '(min-width: 1164px) 530px, (min-width: 900px) 46vw, 100vw';
const THIRD = '(min-width: 1164px) 340px, (min-width: 900px) 30vw, (min-width: 600px) 46vw, 100vw';

/** Destination labels exactly as the content has always named them. */
function linksOf(project: Project) {
  if (project.links) return project.links;
  if (!project.href) return [];
  return [{ label: project.linkLabel ?? (isExternal(project.href) || project.external ? 'Repository' : 'Project'), href: project.href }];
}

/** A Project rendered as an Entry: featured when it has a figure, compact otherwise. */
function ProjectEntry({ project, layout, sizes }: { project: Project; layout: 'selected' | 'physics'; sizes: string }) {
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
      density={figure ? 'featured' : 'compact'}
      parts={parts}
      figure={figure}
      figureSrc={project.image ?? figure?.src}
      figureAlt={project.image ? project.description ?? project.title : ''}
      sizes={sizes}
    />
  );
}

export default function ProjectSection() {
  return (
    <div id="work">
      <section className="section section--tight wrap" aria-labelledby="current-title">
        <SectionHead
          eyebrow="Current research"
          title="Computational Physics"
          titleId="current-title"
          note={<>Research at BITS Goa.</>}
        />
        <div className="stack">
          {currentResearch.map((entry, index) => (
            <Entry
              key={`${entry.title}-${index}`}
              density={figureFor(entry.href) ? 'featured' : 'compact'}
              figure={figureFor(entry.href)}
              sizes={WIDE}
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

      <section className="section wrap" aria-labelledby="selected-title">
        <SectionHead eyebrow="Research & code" title="Selected work." titleId="selected-title" />
        <div className="grid-2">
          {selectedWork.map((project) => (
            <ProjectEntry key={project.slug} project={project} layout="selected" sizes={HALF} />
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="physics-title">
        <SectionHead title={'Computational Physics & Simulation'} titleId="physics-title" />
        <div className="grid-3">
          {physicsSimulations.map((project) => (
            <ProjectEntry key={project.slug} project={project} layout="physics" sizes={THIRD} />
          ))}
        </div>
      </section>
    </div>
  );
}
