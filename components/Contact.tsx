import { socials } from '../data/socials';
import SectionHead from './SectionHead';

export default function Contact() {
  return (
    <section id="contact" className="section section--last wrap" aria-labelledby="contact-title">
      <SectionHead title="Contact" titleId="contact-title" />
      <div className="g">
        <div className="contact-list">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              {...(social.href.startsWith('http')
                ? { target: '_blank', rel: 'noopener noreferrer', className: 'ext' }
                : {})}
            >
              <span>{social.name}</span>
              {social.href.startsWith('mailto:') ? (
                <span className="contact-addr">{social.href.slice('mailto:'.length)}</span>
              ) : null}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
