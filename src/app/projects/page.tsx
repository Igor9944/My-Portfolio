import { Metadata } from 'next';
import { Projects } from '@/components/sections/Projects';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';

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
  return (
    <>
      <a href="#main" className="skip-link">
        Aller au contenu principal
      </a>
      <Navigation />
      <main id="main" className="min-h-screen pt-16">
        <section className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-bg-secondary/50 border-b border-border-color">
          <div className="mx-auto max-w-7xl text-center">
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-text-primary mb-6">
              Mes <span className="text-gradient">Projets</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Une sélection de projets réalisés dans le cadre de ma formation, de stages et d'initiatives personnelles.
              Chaque projet reflète mon apprentissage continu en cybersécurité et développement.
            </p>
          </div>
        </section>
        <Projects />
      </main>
      <Footer />
    </>
  );
}