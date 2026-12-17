import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectSection from '../components/ProjectSection';
import BlogSection from '../components/BlogSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ArchiveSection from '../components/ArchiveSection';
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
          <Hero />
          <section id="about" className="about" aria-label="About">
                        <p>
              Mathematics and ECE at BITS Goa. Currently working on quantum simulation of lattice gauge theories, with work in computational physics, cryptography, number theory, and interpretability.
            </p>
          </section>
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
