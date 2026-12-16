import Link from 'next/link';

export default function ProjectFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-note">
        <span>Harliv Singh</span>
        <Link href="/#work" className="link">
          Back to Portfolio
        </Link>
      </div>
    </footer>
  );
}
