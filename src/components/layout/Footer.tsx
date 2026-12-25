'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, Phone, MapPin, Code2, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { BackToTop } from '@/components/ui/back-to-top';
import { siteConfig, navItems } from '@/lib/config';
import { cn } from '@/lib/utils';

const columnHeading = 'mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-tertiary';

export function Footer() {
  const footerLinks = [
    ...navItems,
    { label: 'Tous les projets', href: '/projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border-color bg-bg-secondary/70" role="contentinfo">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-primary/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-accent-primary/[0.06] blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-semibold text-xl text-text-primary mb-4"
            >
              <span className="logo-mark flex items-center justify-center w-8 h-8 rounded-lg bg-accent-primary/15 border border-accent-primary/30 text-accent-primary font-mono text-sm font-bold transition-all duration-200 group-hover:border-accent-primary/60 group-hover:bg-accent-primary/20 group-hover:shadow-[0_0_20px_-6px_var(--accent-primary)] group-active:scale-95">
                DA
              </span>
              <span className="font-display transition-colors group-hover:text-accent-primary">Dylan ADIGBLI</span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center justify-center w-10 h-10 rounded-lg border border-border-color bg-white/[0.02]',
                  'text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 hover:-translate-y-0.5',
                  'hover:shadow-[0_0_20px_-8px_var(--accent-primary)] transition-all duration-200 active:scale-90'
                )}
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center justify-center w-10 h-10 rounded-lg border border-border-color bg-white/[0.02]',
                  'text-text-secondary hover:text-accent-secondary hover:border-accent-secondary/50 hover:-translate-y-0.5',
                  'hover:shadow-[0_0_20px_-8px_var(--accent-secondary)] transition-all duration-200 active:scale-90'
                )}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.email}
                className={cn(
                  'flex items-center justify-center w-10 h-10 rounded-lg border border-border-color bg-white/[0.02]',
                  'text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 hover:-translate-y-0.5',
                  'hover:shadow-[0_0_20px_-8px_var(--accent-primary)] transition-all duration-200 active:scale-90'
                )}
                aria-label="Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className={columnHeading}>
              <span className="h-px w-4 bg-accent-primary/80" aria-hidden="true" />
              Navigation
            </h3>
            <nav aria-label="Navigation du pied de page">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2" role="list">
                {footerLinks.map(item => (
                  <li key={item.href}>
                    <Link
                      href={item.href.startsWith('#') ? `/${item.href}` : item.href}
                      className="text-sm text-text-secondary hover:text-accent-primary hover:underline underline-offset-4 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className={columnHeading}>
              <span className="h-px w-4 bg-accent-primary/80" aria-hidden="true" />
              Compétences clés
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                'SOC / Blue Team',
                'Analyse de logs',
                'Sécurité réseau',
                'Linux / Windows',
                'Python / Rust / Bash',
                'Scapy / BPF / Nmap',
              ].map((label) => (
                <Badge key={label} variant="outline" size="sm">
                  {label}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className={columnHeading}>
              <span className="h-px w-4 bg-accent-primary/80" aria-hidden="true" />
              Contact
            </h3>
            <address className="not-italic space-y-3 text-sm text-text-secondary">
              <a
                href={siteConfig.social.email}
                className="flex items-center gap-2 hover:text-accent-primary transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={`tel:${siteConfig.phone1.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-accent-primary transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.phone1}</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 shrink-0 mt-0.5 text-accent-primary" aria-hidden="true" />
                <span>{siteConfig.availability}</span>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-color">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-sm text-text-secondary">
              <p>{siteConfig.footer.copyright}</p>
              <p className="inline-flex items-center gap-2">
                <Code2 className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
                {siteConfig.footer.madeWith}
              </p>
            </div>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
