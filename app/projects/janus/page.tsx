import React from 'react';
import type { Metadata } from 'next';
import CollaborativeProjectLayout from '../../../components/projects/CollaborativeProjectLayout';
import ProjectRow from '../../../components/projects/ProjectRow';
import { figures } from '@/lib/figures';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'JANUS',
  description: 'A research code for Geant4 particle production and handwritten relativistic Boris transport through idealized magnetic beamlines, with a historical validation campaign.',
  path: '/projects/janus',
});

export default function JanusPage() {
  const summary = [
    'Janus is a from-scratch particle-production and beam-transport research code. Its C++ Geant4 engine models proton bombardment of a high-Z target and records secondary-particle phase space.',
    'A separate handwritten relativistic Boris integrator transports selected charged particles through prescribed electromagnetic fields. The repository preserves an archived validation campaign; its reported figures are historical and were not regenerated for this website update.'
  ];

  const explored = [
    'Particle production: Geant4 simulates target interactions and writes secondary-particle data for transport.',
    'Particle transport: Janus integrates the relativistic Lorentz force with a staggered Boris leapfrog scheme in prescribed fields.',
    'Validation: archived cases cover single-particle trajectories, conservation, timestep convergence, composite lattices, beam observables, and linear-optics comparisons.'
  ];

  const technologies = ['Geant4', 'Relativistic Boris Integrator', 'Python', 'C++', 'ROOT'];

  return (
    <CollaborativeProjectLayout
      title="JANUS"
      subtitle="A computational framework for studying high-energy particle transport and production."
      statusContext="Archived"
      motivationHeader="Overview"
      contributionHeader="PHYSICAL MODEL"
      summaryParagraphs={summary}
      contributionItems={explored}
      technologies={technologies}
      repoUrl="https://github.com/h-livv/janus"
      figure={figures.janus}
      repositoryDescription="Archived research snapshot containing the handwritten transport implementation, validation framework, and historical validation figures. No further development is planned."
    >
      <ProjectRow label="Pipeline">
        <p className="proj-mono">
          Proton Beam → Geant4 Target Interaction → Secondary Phase Space → Boris Transport → Beamline Diagnostics
        </p>
      </ProjectRow>

      <ProjectRow label="Research Question">
        <p className="quote">
          &ldquo;How well can a handwritten relativistic particle tracker reproduce expected motion through idealized beamline fields?&rdquo;
        </p>
        <p>
          The project separates stochastic particle production in Geant4 from classical transport in externally prescribed fields. The tracker does not model self-consistent fields or collective space-charge effects.
        </p>
      </ProjectRow>

      <ProjectRow label="Implementation">
        <p>The implemented system includes:</p>
        <ul className="proj-list">
          <li>Geant4 target bombardment and collision validation</li>
          <li>ROOT output and phase-space input for selected secondary particles</li>
          <li>Handwritten relativistic Boris leapfrog integration of the Lorentz force</li>
          <li>Idealized drift, dipole, quadrupole, and magnetic-horn fields with apertures</li>
          <li>Historical validation cases for trajectories, conservation, timestep convergence, composite lattices, beam observables, and linear optics</li>
        </ul>
      </ProjectRow>

    </CollaborativeProjectLayout>
  );
}
