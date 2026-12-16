import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

import ProjectSection from '../components/ProjectSection';
import BlogSection from '../components/BlogSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ArchiveSection from '../components/ArchiveSection';
import AsciiBackground from '../components/AsciiBackground';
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
      <main className="flex-1 relative z-10 bg-transparent">
        <Hero />

        <section id="about" className="page-section px-6 md:px-12 scroll-mt-24">
          <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
            <h2 className="font-serif text-4xl md:text-5xl">About<span className="text-accent">.</span></h2>
            <div className="max-w-2xl">
              <p className="text-sm md:text-base text-secondary leading-relaxed">
                Mathematics and ECE student at BITS Pilani, Goa. I’m curious about how complex systems work, whether physical, computational, biological or mathematical, and I understand things best by building them: deriving the model, implementing it, and testing it against what’s known.
              </p>
              <p className="mt-4 text-sm md:text-base text-secondary leading-relaxed">
                That has taken me through numerical PDEs, particle simulation, cryptography, number theory and neural-network interpretability, with side interests in cosmology, neuroscience and the philosophy of science. Right now most of my time goes to quantum simulation of lattice gauge theories.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                {socials.filter(({ name }) => name !== 'Email').map(({ name, href }) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors">{name} ↗</a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ProjectSection />
        <div className="lower-page">
          <div className="lower-page-backdrop" aria-hidden="true">
            <AsciiBackground variant="flow" />
          </div>
          <ArchiveSection />
          <BlogSection />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
