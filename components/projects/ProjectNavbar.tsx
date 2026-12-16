import Link from 'next/link';

interface ProjectNavbarProps {
  title: string;
  repoUrl: string;
}

/** Project-page header: the same bar as the site header, with the page's own title and link. */
export default function ProjectNavbar({ title, repoUrl }: ProjectNavbarProps) {
  return (
    <header className="site-header">
      <div className="wrap">
        <div className="brand">{title}</div>
        <nav className="site-nav" aria-label="Project">
          <Link href={repoUrl} target="_blank" rel="noopener noreferrer" className="ext">
            <span>GitHub</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
