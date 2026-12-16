import type { Metadata } from 'next';
import Link from 'next/link';
import ProjectFooter from '@/components/projects/ProjectFooter';
import ProjectRow from '@/components/projects/ProjectRow';
import Figure from '@/components/Figure';
import { figures } from '@/lib/figures';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Tempest',
  description:
    'A computational physics laboratory for numerical methods, PDE simulation, and scientific machine learning.',
  path: '/projects/tempest',
});

export default function TempestPage() {
  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link href="/projects/tempest" className="brand">
            Tempest
          </Link>
          <nav className="site-nav" aria-label="Project">
            <Link href="/blog/tempest">
              <span>Notes</span>
            </Link>
            <Link href="https://github.com/h-livv/tempest" target="_blank" rel="noopener noreferrer" className="ext">
              <span>GitHub</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 wrap">
        <section className="proj-hero">
          <h1 className="proj-title">Tempest</h1>
          <p className="proj-subtitle">
            A computational physics laboratory for numerical methods, PDE simulation, and scientific machine learning.
          </p>
          <span className="proj-status">Archived</span>
          <div className="proj-figure" style={{ maxWidth: Math.round(figures.tempest.width * 1.4) }}>
            <Figure figure={figures.tempest} numbered={false} natural eager sizes="(min-width: 1164px) 1100px, 100vw" />
          </div>
        </section>

        <ProjectRow label="Motivation">
          <p>
            Numerical methods are fundamental to computational science, yet they are often encountered only as equations or black-box implementations. Tempest was created to build these methods from first principles, validate them against analytical solutions and reference implementations, and understand how they behave across diverse physical systems.
          </p>
          <p>
            Rather than treating numerical algorithms as tools to apply, Tempest treats them as objects of study, explored through implementation, experimentation, validation, and comparison.
          </p>
        </ProjectRow>

        <ProjectRow label="Focus">
          <div className="proj-pairs">
            {[
              {
                title: 'Numerical Methods',
                text: 'Finite difference methods, time integration schemes, stability analysis, and convergence studies.',
              },
              {
                title: 'Physical Systems',
                text: 'Partial differential equations ranging from linear advection and diffusion to shallow water dynamics and geophysical fluid models.',
              },
              {
                title: 'Scientific Machine Learning',
                text: 'Neural operators and physics-informed approaches alongside traditional numerical methods.',
              }
            ].map((card, idx) => (
              <div key={idx}>
                <h3>{card.title}</h3>
                <p>
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </ProjectRow>

        <ProjectRow label="Explorations">
          <ul className="proj-list">
            {[
              'Geophysical Systems',
              'Fourier Neural Operators',
              'Stability Analysis of Numerical Methods'
            ].map((item, idx) => (
              <li key={idx}>
                <h3>{item}</h3>
              </li>
            ))}
          </ul>
        </ProjectRow>

        <section className="proj-close">
          <h2>
            Explore Tempest.
          </h2>
          <p>
            The repository preserves an archived computational laboratory for numerical methods, PDE simulation, and scientific machine learning.
          </p>
          <div className="proj-links">
            <Link href="/blog/tempest" className="link">
              <span>Documentation</span>
            </Link>
            <Link href="https://github.com/h-livv/tempest" target="_blank" rel="noopener noreferrer" className="link ext">
              <span>GitHub</span>
            </Link>
          </div>
        </section>
      </main>
      <ProjectFooter />
    </>
  );
}
