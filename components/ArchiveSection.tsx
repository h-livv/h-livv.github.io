import { archive } from '../data/projects';
import ProjectAnchor from './ProjectAnchor';
import SectionKicker from './SectionKicker';

export default function ArchiveSection() {
  return (
    <section id="archive" className="page-section experiments-section px-6 md:px-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionKicker>Archive</SectionKicker>
        <div className="experiment-index mt-6">
          {archive.map((project) => (
            <ProjectAnchor key={project.slug} project={project} className="block group experiment-row">
              <article className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 py-3 items-baseline">
                <h3 className="sm:col-span-4 text-sm text-primary group-hover:text-white transition-colors duration-200">
                  {project.title}
                  {project.status ? (
                    <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.16em] text-secondary/70">
                      ({project.status})
                    </span>
                  ) : null}
                </h3>
                <p className="sm:col-span-2 font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                  {project.date}
                </p>
                <p className="sm:col-span-5 text-xs text-secondary leading-relaxed">{project.description}</p>
                <p className="sm:col-span-1 sm:text-right font-mono text-[10px] uppercase tracking-[0.16em] text-primary/45 group-hover:text-primary transition-colors">
                  GitHub <span aria-hidden="true">↗</span>
                </p>
              </article>
            </ProjectAnchor>
          ))}
        </div>
      </div>
    </section>
  );
}
