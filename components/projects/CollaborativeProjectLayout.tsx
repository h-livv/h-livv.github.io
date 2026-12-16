import React from 'react';
import Link from 'next/link';
import ProjectNavbar from './ProjectNavbar';
import ProjectFooter from './ProjectFooter';
import ProjectRow from './ProjectRow';
import Figure from '../Figure';
import type { FigureSpec } from '@/lib/figures';

export interface CollaborativeProjectLayoutProps {
  title: string;
  subtitle: string;
  organization?: string;
  role?: string;
  summaryParagraphs: string[];
  contributionItems: string[];
  technologies: string[];
  repoUrl: string;
  figure?: FigureSpec;
  repositoryDescription?: string;
  statusContext?: string;
  motivationHeader?: string;
  contributionHeader?: string;
  children?: React.ReactNode;
}

export default function CollaborativeProjectLayout({
  title,
  subtitle,
  organization,
  role,
  summaryParagraphs,
  contributionItems,
  technologies,
  repoUrl,
  figure,
  repositoryDescription,
  statusContext,
  motivationHeader,
  contributionHeader,
  children,
}: CollaborativeProjectLayoutProps) {
  return (
    <>
      <ProjectNavbar title={title} repoUrl={repoUrl} />
      <main className="flex-1 wrap">
        <section className="proj-hero">
          <h1 className="proj-title">{title}</h1>
          <p className="proj-subtitle">{subtitle}</p>
          {statusContext && <span className="proj-status">{statusContext}</span>}

          {(organization || role) && (
            <dl className="proj-pairs" style={{ marginTop: 'var(--s4)' }}>
              {organization && (
                <div>
                  <dt>Organization</dt>
                  <dd>{organization}</dd>
                </div>
              )}
              {role && (
                <div>
                  <dt>Role</dt>
                  <dd>{role}</dd>
                </div>
              )}
            </dl>
          )}

          {figure ? (
            <div className="proj-figure" style={{ maxWidth: Math.min(1100, Math.round(figure.width * 1.4)) }}>
              <Figure figure={figure} numbered={false} natural eager sizes="(min-width: 1164px) 1100px, 100vw" />
            </div>
          ) : null}
        </section>

        <ProjectRow label={motivationHeader || 'Motivation'}>
          {summaryParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </ProjectRow>

        <ProjectRow label={contributionHeader || 'My Contribution'}>
          <ul className="proj-list">
            {contributionItems.map((item, idx) => (
              <li key={idx}>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ProjectRow>

        <ProjectRow label="Technology">
          <div className="proj-tags">
            {technologies.map((tech, idx) => (
              <span key={idx}>{tech}</span>
            ))}
          </div>
        </ProjectRow>

        {children}

        <section className="proj-close">
          <h2>Explore {title}.</h2>
          <p>{repositoryDescription || 'The repository contains source code and documentation.'}</p>
          <div className="proj-links">
            <Link href={repoUrl} target="_blank" rel="noopener noreferrer" className="link ext">
              <span>View Repository</span>
            </Link>
          </div>
        </section>
      </main>
      <ProjectFooter />
    </>
  );
}
