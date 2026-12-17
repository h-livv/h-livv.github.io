import { currentResearch, physicsSimulations, selectedWork, type Project } from '../data/projects';
import { figureFor } from '@/lib/figures';
import Entry, { isExternal, type EntryPart } from './Entry';
import SectionHead from './SectionHead';

const FIG = '(min-width: 1040px) 550px, (min-width: 760px) 55vw, 100vw';

/** Destination labels exactly as the content has always named them. */
function linksOf(project: Project) {
  if (project.links) return project.links;
  if (!project.href) return [];
  return [{ label: project.linkLabel ?? (isExternal(project.href) || project.external ? 'Repository' : 'Project'), href: project.href }];
}

/** A Project rendered as an Entry: featured when it has a figure, compact otherwise. */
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
      density={figure ? 'featured' : 'compact'}
      parts={parts}
      figure={figure}
      figureSrc={project.image ?? figure?.src}
      figureAlt={project.image ? project.description ?? project.title : ''}
      sizes={FIG}
    />
  );
}

export default function ProjectSection() {
  return (
    <div id="work">
      <section className="section section--first wrap" aria-labelledby="current-title">
        <SectionHead
          eyebrow="Current research"
          title="Computational Physics"
          titleId="current-title"
          note={<>Research at BITS Goa.</>}
        />
        <div className="list">
          {currentResearch.map((entry, index) => (
            <Entry
              key={`${entry.title}-${index}`}
              density={figureFor(entry.href) ? 'featured' : 'compact'}
              figure={figureFor(entry.href)}
              sizes={FIG}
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
        <div className="list">
          {selectedWork.map((project) => (
            <ProjectEntry key={project.slug} project={project} layout="selected" />
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="physics-title">
        <SectionHead title={'Computational Physics & Simulation'} titleId="physics-title" />
        <div className="list">
          {physicsSimulations.map((project) => (
            <ProjectEntry key={project.slug} project={project} layout="physics" />
          ))}
        </div>
      </section>
    </div>
  );
}
