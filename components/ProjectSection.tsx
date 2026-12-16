import Link from 'next/link';
import {
  currentResearch,
  type ResearchEntry,
  physicsSimulations,
  selectedWork,
  type Project,
} from '../data/projects';
import SectionKicker from './SectionKicker';
import DitheredImage from './DitheredImage';
import AsciiDivider from './AsciiDivider';
import ProjectAnchor, { isExternalProject } from './ProjectAnchor';
import ResearchPlate from './ResearchPlate';

function StatusLine({ date, status }: { date?: string; status?: string }) {
  if (!date && !status) return null;

  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
      {date}
      {date && status ? (
        <span className="text-white/20 mx-1.5" aria-hidden="true">
          ·
        </span>
      ) : null}
      {status}
    </p>
  );
}

function DestinationLabel({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <span
      className={`${compact ? 'mt-auto pt-4' : 'mt-6'} inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary/75 group-hover:text-primary transition-colors duration-200`}
    >
      {project.linkLabel ?? (isExternalProject(project) ? 'Repository' : 'Project')}
      <span aria-hidden="true">→</span>
    </span>
  );
}

function ArchivedTile({ project }: { project: Project }) {
  return (
    <ProjectAnchor
      project={project}
      className="block group h-full focus-visible:outline-none focus-visible:bg-white/[0.02]"
    >
      <article className="flex h-full flex-col">
        {project.image ? (
          <DitheredImage
            src={project.image}
            alt={project.description ?? project.title}
            sizes="(min-width: 768px) 30vw, 100vw"
            className="aspect-[16/10] bg-black"
          />
        ) : null}
        <h3 className="mt-4 font-serif text-xl md:text-2xl font-normal tracking-normal text-primary leading-tight">
          {project.title}
        </h3>
        <div className="mt-2">
          <StatusLine date={project.date} status={project.status} />
        </div>
        <p className="mt-3 text-xs text-secondary leading-relaxed">
          {project.description}
        </p>
        <DestinationLabel project={project} compact />
      </article>
    </ProjectAnchor>
  );
}

function SelectedEntry({ project, index }: { project: Project; index: number }) {
  const kinds = ['curve', 'lattice', 'attention', 'fourier'] as const;
  const card = (
    <article className="h-full flex flex-col">
      <div className="research-card-image">
        <ResearchPlate kind={kinds[index % kinds.length]} />
      </div>
      <div className="research-card-copy flex flex-col flex-1">
        <StatusLine status={project.status} />
        <h3 className="font-serif text-3xl md:text-4xl leading-[1.08] mt-5 mb-5">{project.title}</h3>
        <p className="text-sm text-secondary">{project.description}</p>
        <div className="mt-auto pt-8 flex justify-between items-center">
          <span className="font-mono text-[10px] text-secondary">{project.date}</span>
          {project.links ? (
            <span className="flex gap-5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary/75 hover:text-primary transition-colors duration-200"
                >
                  {link.label}
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </span>
          ) : (
            <DestinationLabel project={project} compact />
          )}
        </div>
      </div>
    </article>
  );

  // Cards with several destinations cannot be one anchor (no nested links).
  if (project.links) {
    return <div className={`research-card research-card-${index} group`}>{card}</div>;
  }

  return (
    <ProjectAnchor project={project} className={`research-card research-card-${index} group`}>
      {card}
    </ProjectAnchor>
  );
}

function CurrentEntry({ entry, index }: { entry: ResearchEntry; index: number }) {
  const ongoing = !entry.end;
  const body = (
    <>
      <span className="note-index" aria-hidden="true">[{String(index + 1).padStart(2, '0')}]</span>
      <div className="min-w-0">
        <h3 className="current-entry-title">{entry.title}</h3>
        <p className="mt-3 text-sm text-secondary leading-relaxed max-w-xl">{entry.summary}</p>
      </div>
      <p className="current-entry-meta">
        {ongoing ? <span className="status-dot" aria-hidden="true" /> : null}
        <span>{entry.affiliation}</span>
        <span className="text-white/20" aria-hidden="true">·</span>
        <span>{entry.start} – {entry.end ?? 'present'}</span>
      </p>
      <span className="note-arrow" aria-hidden="true">{entry.href ? '↗' : null}</span>
    </>
  );

  return entry.href ? (
    <Link href={entry.href} className="current-entry group">{body}</Link>
  ) : (
    <div className="current-entry">{body}</div>
  );
}

export default function ProjectSection() {
  return (
    <section
      id="work"
      className="work-section px-6 md:px-12 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <AsciiDivider />
        <div className="current-research">
          <div className="section-heading">
            <div>
              <SectionKicker tone="current">Current research</SectionKicker>
              <h2 className="font-serif text-5xl md:text-7xl mt-5">
                Computational Physics<span className="text-accent">.</span>
              </h2>
            </div>
            <p className="section-note">Research at BITS Goa.</p>
          </div>
          <div className="current-band mt-12">
            <ResearchPlate kind="pairs" />
          </div>
          <ol className="current-list">
            {currentResearch.map((entry, index) => (
              <li key={`${entry.title}-${index}`}>
                <CurrentEntry entry={entry} index={index} />
              </li>
            ))}
          </ol>
        </div>

        <div className="work-group">
          <div className="section-heading">
            <div><SectionKicker>Research & code</SectionKicker><h2 className="font-serif text-5xl md:text-7xl mt-5">Selected work.</h2></div>
          </div>
          <div className="research-grid mt-12">
            {selectedWork.map((project, index) => (
              <SelectedEntry key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>

        <div className="work-group">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <SectionKicker>Computational Physics &amp; Simulation</SectionKicker>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {physicsSimulations.map((project) => (
              <ArchivedTile key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
