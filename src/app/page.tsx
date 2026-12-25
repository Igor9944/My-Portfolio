import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Engagement } from '@/components/sections/Engagement';
import { Formation } from '@/components/sections/Formation';
import { Certifications } from '@/components/sections/Certifications';
import { Langues } from '@/components/sections/Langues';
import { Contact } from '@/components/sections/Contact';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { SocSceneLazy } from '@/components/soc/SocSceneLazy';
import { SocOverlay } from '@/components/soc/SocOverlay';

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Aller au contenu principal
      </a>
      <Navigation />
      {/* fond SOC rendu côté serveur : visible avant hydratation / sans JS */}
      <div className="soc-backdrop" aria-hidden />
      <SocSceneLazy />
      <div className="soc-vignette" aria-hidden />
      <SocOverlay />
      <main id="main" className="soc-root min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Engagement />
        <Formation />
        <Certifications />
        <Langues />
        <Contact />
      </main>
      <Footer />
      <CustomCursor />
    </>
  );
}
