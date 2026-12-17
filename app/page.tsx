import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectSection from '../components/ProjectSection';
import BlogSection from '../components/BlogSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ArchiveSection from '../components/ArchiveSection';
import { socials } from '../data/socials';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Harliv Singh | Quantum Simulation & Scientific Computing',
  description: 'Harliv Singh is a mathematics and ECE student at BITS Pilani, Goa, working on quantum simulation of lattice gauge theories and scientific computing.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="intro wrap g">
          <div className="intro-flow">
          <Hero />
          <section id="about" className="about" aria-labelledby="about-title">
            <h2 id="about-title" className="about-title">About</h2>
            <p>
              Mathematics and ECE student at BITS Pilani, Goa. I’m curious about how complex systems work, whether physical, computational, biological or mathematical, and I understand things best by building them: deriving the model, implementing it, and testing it against what’s known.
            </p>
            <p>
              That has taken me through numerical PDEs, particle simulation, cryptography, number theory and neural-network interpretability, with side interests in cosmology, neuroscience and the philosophy of science. Right now most of my time goes to quantum simulation of lattice gauge theories.
            </p>
            <div className="about-links">
              {socials.filter(({ name }) => name !== 'Email').map(({ name, href }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="link ext">{name}</a>
              ))}
            </div>
          </section>
          </div>
        </div>

        <ProjectSection />
        <ArchiveSection />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
