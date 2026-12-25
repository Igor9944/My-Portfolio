import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Providers } from '@/components/providers/Providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  fallback: ['monospace'],
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dylan-adigbli.dev';

const siteTitle = 'Dylan Igor Yao Mawuenyegan ADIGBLI | Cybersécurité SOC / Blue Team | Support IT';
const siteDescription =
  "Étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l’ESGIS-Togo (2026-2027) et Lead UNIV-ACAN. Orienté défense des systèmes, analyse réseau, détection du phishing et support IT. Recherche un stage en SOC / Blue Team ou Support IT / Sécurité.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Dylan ADIGBLI',
  },
  description: siteDescription,
  keywords: [
    'cybersécurité',
    'SOC',
    'Blue Team',
    'support IT',
    'analyse réseau',
    'détection de phishing',
    'Threat Intelligence',
    'Python',
    'Rust',
    'Scapy',
    'FastAPI',
    'Wireshark',
    'Wazuh',
    'Cisco Packet Tracer',
    'Ro0t CLI',
    'Dylan ADIGBLI',
    'ESGIS-Togo',
  ],
  authors: [{ name: 'Dylan Igor Yao Mawuenyegan ADIGBLI' }],
  creator: 'Dylan Igor Yao Mawuenyegan ADIGBLI',
  publisher: 'Dylan Igor Yao Mawuenyegan ADIGBLI',
  robots: 'index, follow',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: siteUrl,
    siteName: 'Dylan ADIGBLI - Portfolio',
    title: siteTitle,
    description: 'Portfolio de Dylan Igor Yao Mawuenyegan ADIGBLI, étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l’ESGIS-Togo (2026-2027) et Lead UNIV-ACAN. Recherche un stage SOC / Blue Team ou Support IT / Sécurité.',
    images: [
      {
        url: '/images/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Dylan ADIGBLI - Portfolio Cybersecurity',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dylan ADIGBLI | Cybersecurity Portfolio',
    description: 'Étudiant en Licence 3 Informatique à l’ESGIS-Togo - Cybersécurité SOC / Blue Team | Support IT',
    images: ['/images/og-image.svg'],
    creator: '@dylan_adigbli',
  },
  other: {
    'theme-color': '#0a0f14',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0f14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontVariables = `${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`;

  return (
    <html lang="fr" className={`${fontVariables} dark scroll-smooth`}>
      <head>
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
        <noscript>
          {/* les primitives d'animation rendent leur état initial masqué côté serveur */}
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Dylan ADIGBLI',
              url: siteUrl,
              image: `${siteUrl}/images/dylan-adigbli.jpg`,
              sameAs: [
                'https://github.com/Igor9944',
                'https://linkedin.com/in/dylan-adigbli',
                'mailto:yao.adigbli@esgis.org',
              ],
              jobTitle: 'Stagiaire Cybersécurité · SOC / Blue Team · Support IT',
              worksFor: {
                '@type': 'Organization',
                name: 'ESGIS Togo',
              },
              alumniOf: {
                '@type': 'Organization',
                name: 'ESGIS Togo',
              },
              knowsAbout: [
                'Cybersecurity',
                'SOC',
                'Blue Team',
                'Network Analysis',
                'Phishing Detection',
                'Threat Intelligence',
                'Linux Administration',
                'Windows Server Administration',
                'Python',
                'Rust',
                'Scapy',
                'FastAPI',
                'PostgreSQL',
                'Supabase',
                'Bash',
                'Nmap',
                'Wireshark',
                'Wazuh',
                'SQLite',
              ],
              description: 'Étudiant en Licence 3 Informatique, Réseaux et Télécommunications / Sécurité Informatique à l’ESGIS-Togo (2026-2027), Lead UNIV-ACAN. Orienté défense des systèmes, analyse réseau, détection du phishing et support IT. À la recherche d’un stage en SOC / Blue Team ou Support IT / Sécurité.',
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-bg-primary text-text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}