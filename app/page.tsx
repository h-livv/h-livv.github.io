import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectSection from '../components/ProjectSection';
import BlogSection from '../components/BlogSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ArchiveSection from '../components/ArchiveSection';
import { pageMetadata } from '@/lib/metadata';
import { coursework } from '../data/projects';

export const metadata = pageMetadata({
  title: 'Harliv Singh | Lattice Field Theory & Computational Physics',
  description: 'Harliv Singh is a mathematics and ECE student at BITS Pilani, Goa, working on strong-field QFT and lattice gauge theory.',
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
              Mathematics and ECE at BITS Goa. Currently working on strong-field QFT and lattice gauge theory, with interests in computational physics, cryptography, and interpretability.
            </p>
          </section>
        </div>

        <ProjectSection />
        <BlogSection />
        <ArchiveSection title="Coursework" id="coursework" items={coursework} />
        <ArchiveSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
