import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          Harliv
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Link href="/#work">Work</Link>
          <Link href="/#blog">Writing</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
