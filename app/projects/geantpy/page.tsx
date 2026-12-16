import Link from 'next/link';
import ProjectNavbar from '../../../components/projects/ProjectNavbar';
import ProjectFooter from '../../../components/projects/ProjectFooter';
import ProjectRow from '../../../components/projects/ProjectRow';

export default function GeantPyPage() {
  return (
    <>
      <ProjectNavbar title="GeantPy" repoUrl="https://github.com/h-livv/geantpy" />

      <main className="flex-1 wrap">
        <section className="proj-hero">
          <h1 className="proj-title">
            GeantPy
          </h1>
          <p className="proj-subtitle">
            A Python orchestration layer for Geant4 simulation workflows.
          </p>
          <span className="proj-status">
            Archived
          </span>
        </section>

        <ProjectRow label="Motivation">
          <p>
            GeantPy is a Python orchestration layer built around the Geant4 simulation toolkit. Rather than replacing Geant4&apos;s simulation engine, it automates experiment configuration, execution, parameter exploration, and result collection through a unified Python interface.
          </p>
          <p>
            Designed for reproducible computational physics workflows, GeantPy enables researchers to build scalable simulation pipelines while preserving the flexibility and performance of the underlying Geant4 framework.
          </p>
        </ProjectRow>

        <ProjectRow label="Why GeantPy?">
          <p>
            Large simulation studies in Geant4 often require repetitive C++ configuration, manual execution, and fragmented data processing.
          </p>
          <p>
            GeantPy streamlines these workflows through a Python-first orchestration layer, enabling reproducible experiment configuration, automated parameter sweeps, and structured analysis without modifying the underlying Geant4 simulation engine.
          </p>
        </ProjectRow>

        <ProjectRow label="Workflow">
          <div className="proj-diagram">
            <svg className="diagram" width="200" height="275" viewBox="0 0 160 220">
              <rect className="d-box" x="10" y="10" width="140" height="30" rx="2" />
              <text className="d-text" x="80" y="29" fontSize="9" textAnchor="middle">Experiment Configuration</text>
              <path className="d-arrow" d="M 80,40 L 80,65" markerEnd="url(#arrow)" />
              <rect className="d-box" x="10" y="70" width="140" height="30" rx="2" />
              <text className="d-text" x="80" y="89" fontSize="9" textAnchor="middle">Simulation Execution</text>
              <path className="d-arrow" d="M 80,100 L 80,125" markerEnd="url(#arrow)" />
              <rect className="d-box" x="10" y="130" width="140" height="30" rx="2" />
              <text className="d-text" x="80" y="149" fontSize="9" textAnchor="middle">Data Extraction</text>
              <path className="d-arrow" d="M 80,160 L 80,185" markerEnd="url(#arrow)" />
              <rect className="d-box" x="10" y="190" width="140" height="30" rx="2" />
              <text className="d-text" x="80" y="209" fontSize="9" textAnchor="middle">Analysis</text>
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                  <path className="d-head" d="M 0 0 L 10 5 L 0 10 z" />
                </marker>
              </defs>
            </svg>
          </div>
        </ProjectRow>

        <ProjectRow label="Core Features">
          <div className="proj-pairs">
            <div>
              <h3>Experiment Configuration</h3>
              <p>Configure simulations through Python rather than manually editing C++ applications.</p>
            </div>
            <div>
              <h3>Reproducible Execution</h3>
              <p>Launch batches of simulations with reproducible configurations.</p>
            </div>
            <div>
              <h3>Parameter Exploration</h3>
              <p>Generate datasets across multiple beam energies, target materials, or geometries.</p>
            </div>
            <div>
              <h3>Structured Data Pipeline</h3>
              <p>Collect simulation outputs into analysis-ready formats for downstream scientific tasks.</p>
            </div>
          </div>
        </ProjectRow>

        <ProjectRow label="Ecosystem">
          <div className="proj-diagram">
            <svg className="diagram" width="300" height="195" viewBox="0 0 200 130">
              <rect className="d-box d-box--quiet" x="50" y="5" width="100" height="24" rx="2" />
              <text className="d-text d-text--quiet" x="100" y="20" fontSize="8" textAnchor="middle">Geant4 Solver</text>
              <path className="d-link" d="M 100,29 L 100,47" />
              <rect className="d-box d-box--key" x="40" y="48" width="120" height="26" rx="2" />
              <text className="d-text d-text--key" x="100" y="64" fontSize="8.5" textAnchor="middle">GeantPy (Orchestration)</text>
              <path className="d-link" d="M 100,74 L 100,92" />
              <rect className="d-box d-box--quiet" x="50" y="93" width="100" height="24" rx="2" />
              <text className="d-text" x="100" y="108" fontSize="8" textAnchor="middle">Janus Platform</text>
            </svg>
          </div>
          <p>
            GeantPy serves as the orchestration layer powering Janus while remaining fully modular and independently usable for automated Geant4-based computational physics workflows.
          </p>
        </ProjectRow>

        <ProjectRow label="Technology">
          <div className="proj-tags">
            {['Python', 'Geant4', 'NumPy', 'Pandas', 'Matplotlib'].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </ProjectRow>

        <section className="proj-close">
          <h2>
            Explore GeantPy.
          </h2>
          <p>
            The repository is preserved as an archived orchestration layer for Geant4 simulation workflows.
          </p>
          <div className="proj-links">
            <Link href="https://github.com/h-livv/geantpy" target="_blank" rel="noopener noreferrer" className="link ext">
              <span>View Repository</span>
            </Link>
          </div>
        </section>
      </main>
      <ProjectFooter />
    </>
  );
}
