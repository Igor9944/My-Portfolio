import type { Metadata } from 'next';
import { Contact } from '@/components/sections/Contact';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez Dylan ADIGBLI pour des opportunités de stage, alternance ou premier emploi en cybersécurité (SOC / Blue Team) et Support IT.',
  openGraph: {
    title: 'Contact | Dylan ADIGBLI',
    description:
      'Disponible pour stage, alternance ou premier emploi en cybersécurité (SOC / Blue Team) et Support IT.',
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
