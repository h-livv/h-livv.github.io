import { socials } from '../data/socials';

/** The hero's left column: the name, then the links (Selected work, GitHub, LinkedIn). */
export default function Hero() {
  return (
    <div className="intro-main">
      <h1 className="intro-name">Harliv<span> Singh</span><span className="name-period">.</span></h1>
      <div className="intro-links">
        <a href="#work" className="intro-jump link">
          Selected work
        </a>
        {socials.filter(({ name }) => name !== 'Email').map(({ name, href }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="link ext">{name}</a>
        ))}
      </div>
    </div>
  );
}
