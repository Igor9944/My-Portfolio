'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, Phone, MapPin, Code2, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { siteConfig, navItems } from '@/lib/config';
import { cn } from '@/lib/utils';

export function Footer() {
  const footerLinks = [
    ...navItems,
    { label: 'Tous les projets', href: '/projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-border-color bg-bg-secondary/60" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold text-xl text-text-primary mb-4"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-primary/15 border border-accent-primary/30 text-accent-primary font-mono text-sm font-bold">
                DA
              </span>
              <span className="font-display">Dylan ADIGBLI</span>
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
                  'flex items-center justify-center w-10 h-10 rounded-lg border border-border-color',
                  'text-text-secondary hover:text-accent-primary hover:border-accent-primary/50',
                  'transition-all duration-200'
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
                  'flex items-center justify-center w-10 h-10 rounded-lg border border-border-color',
                  'text-text-secondary hover:text-accent-secondary hover:border-accent-secondary/50',
                  'transition-all duration-200'
                )}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.email}
                className={cn(
                  'flex items-center justify-center w-10 h-10 rounded-lg border border-border-color',
                  'text-text-secondary hover:text-accent-primary hover:border-accent-primary/50',
                  'transition-all duration-200'
                )}
                aria-label="Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Navigation</h3>
            <nav aria-label="Navigation du pied de page">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2" role="list">
                {footerLinks.map(item => (
                  <li key={item.href}>
                    <Link
                      href={item.href.startsWith('#') ? `/${item.href}` : item.href}
                      className="text-sm text-text-secondary hover:text-accent-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Compétences clés</h3>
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
            <h3 className="font-semibold text-text-primary mb-4">Contact</h3>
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
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-sm text-text-secondary">
              {siteConfig.footer.copyright}
            </p>
            <p className="text-sm text-text-secondary inline-flex items-center gap-2">
              <Code2 className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
              {siteConfig.footer.madeWith}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
