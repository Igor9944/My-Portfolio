import { Metadata } from 'next';
import { FolderKanban } from 'lucide-react';
import { Projects } from '@/components/sections/Projects';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Projets',
  description: 'Découvrez mes projets en cybersécurité, développement et sensibilisation. De l\'audit de sécurité à la création d\'outils pédagogiques.',
  openGraph: {
    title: 'Projets | Dylan ADIGBLI',
    description: 'Portfolio de projets en cybersécurité et développement',
    type: 'website',
  },
};

export default function ProjectsPage() {
  const projectCount = siteConfig.projects.length;
  const categoryCount = new Set(siteConfig.projects.map((project) => project.category)).size;

  return (
    <>
      <a href="#main" className="skip-link">
        Aller au contenu principal
      </a>
      <Navigation />
      <main id="main" className="min-h-screen pt-16">
        <section
          className="relative overflow-hidden border-b border-border-color px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pb-12 lg:pt-20"
          aria-labelledby="projects-hero-title"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-28 left-1/2 h-64 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-accent-primary/[0.08] blur-3xl" />
            <div className="absolute -top-8 right-[10%] h-48 w-48 rounded-full bg-accent-secondary/[0.07] blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-7xl">
            <div className="animate-fade-in">
              <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
                <span className="section-index">CATALOGUE</span>
                <span
                  className="h-px w-10 bg-gradient-to-r from-accent-primary/70 to-transparent"
                  aria-hidden="true"
                />
                <Badge variant="outline" size="lg">
                  <FolderKanban className="mr-2 h-4 w-4" aria-hidden="true" />
                  {projectCount} projets · {categoryCount} catégories
                </Badge>
              </div>
              <h1
                id="projects-hero-title"
                className="text-balance text-center font-display text-4xl font-black leading-[1.05] tracking-tight text-text-primary sm:text-5xl lg:text-[3.4rem]"
              >
                Mes <span className="text-gradient">Projets</span>
              </h1>
              <div
                className="mx-auto mb-6 mt-5 h-px w-32 bg-gradient-to-r from-accent-primary/80 via-accent-secondary/55 to-transparent sm:w-44"
                aria-hidden="true"
              />
              <p className="mx-auto max-w-2xl text-pretty text-center text-base leading-relaxed text-text-secondary/90 sm:text-lg">
                Une sélection de projets réalisés dans le cadre de ma formation, de stages et d'initiatives personnelles.
                Chaque projet reflète mon apprentissage continu en cybersécurité et développement.
              </p>
            </div>
          </div>
        </section>
        <Projects showHeading={false} />
      </main>
      <Footer />
    </>
  );
}
