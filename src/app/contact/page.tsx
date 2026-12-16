import type { Metadata } from 'next';
import { Contact } from '@/components/sections/Contact';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez Dylan ADIGBLI pour un stage en cybersécurité SOC / Blue Team ou en Support IT / Sécurité.',
  openGraph: {
    title: 'Contact | Dylan ADIGBLI',
    description:
      'À la recherche d’un stage en cybersécurité SOC / Blue Team ou en Support IT / Sécurité.',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Aller au contenu principal
      </a>
      <Navigation />
      <main id="main" className="min-h-screen pt-16">
        <Contact />
      </main>
      <Footer />
    </>
  );
}
