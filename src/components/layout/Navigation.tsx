'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { X, Menu, Mail, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { navItems, siteConfig } from '@/lib/config';
import { cn, scrollToSection } from '@/lib/utils';
import { useScrollProgress } from '@/hooks/useScrollReveal';

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');
  const pathname = usePathname();
  const router = useRouter();
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        setScrolled(window.scrollY > 20);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (pathname !== '/') {
      setActiveSection('');
      return () => {
        window.removeEventListener('scroll', handleScroll);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const sectionIds = [...navItems.map(item => item.href), '#contact'];
    const elements = sectionIds
      .map(id => document.querySelector(id))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5] }
    );

    elements.forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [pathname]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      if (pathname !== '/') {
        router.push(`/${href}`);
      } else {
        scrollToSection(href);
      }
    } else {
      router.push(href);
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-bg-primary/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_32px_-20px_rgba(0,0,0,0.9)]'
            : 'bg-bg-primary/40 backdrop-blur-md border-b border-transparent'
        )}
        role="banner"
      >
        <nav
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          aria-label="Navigation principale"
        >
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              href={pathname === '/' ? '#hero' : '/'}
              onClick={(e) => {
                if (pathname === '/') {
                  e.preventDefault();
                  scrollToSection('#hero');
                }
              }}
              className="group flex items-center gap-2 font-semibold text-lg text-text-primary shrink-0"
            >
              <span className="logo-mark flex items-center justify-center w-8 h-8 rounded-lg bg-accent-primary/15 border border-accent-primary/30 text-accent-primary font-mono text-sm font-bold transition-all duration-200 group-hover:border-accent-primary/60 group-hover:bg-accent-primary/20 group-hover:shadow-[0_0_20px_-6px_var(--accent-primary)] group-active:scale-95">
                DA
              </span>
              <span className="hidden sm:inline xl:inline lg:hidden font-display tracking-tight whitespace-nowrap transition-colors group-hover:text-accent-primary">
                Dylan ADIGBLI
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
              {navItems.map(item => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    'relative py-2 px-2 xl:px-2.5 text-xs xl:text-sm font-medium transition-colors rounded-md whitespace-nowrap cursor-pointer',
                    activeSection === item.href
                      ? 'text-accent-primary bg-accent-primary/[0.08]'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.05]'
                  )}
                  aria-current={activeSection === item.href ? 'page' : undefined}
                >
                  {item.label}
                  {activeSection === item.href && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute bottom-0.5 left-2 right-2 h-0.5 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary shadow-[0_0_10px_rgba(0,212,126,0.65)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap"
                onClick={() => handleNavClick('#contact')}
                leftIcon={<Mail className="w-3.5 h-3.5" />}
              >
                Me contacter
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Ouvrir le menu"
                aria-expanded={isMobileMenuOpen}
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </nav>

        <div
          className="h-[2px] w-full bg-transparent overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-accent-primary via-emerald-400 to-accent-secondary shadow-[0_0_10px_rgba(0,212,126,0.6)] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            onClose={() => setIsMobileMenuOpen(false)}
            onNavClick={handleNavClick}
            activeSection={activeSection}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({
  onClose,
  onNavClick,
  activeSection,
}: {
  onClose: () => void;
  onNavClick: (href: string) => void;
  activeSection: string;
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const mobileItems = navItems;
  const socialLinks = [
    { href: siteConfig.social.github, label: 'GitHub', Icon: Github },
    { href: siteConfig.social.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: siteConfig.social.email, label: 'Email', Icon: Mail },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label="Menu mobile"
    >
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.aside
        className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-bg-secondary border-l border-white/[0.08] shadow-[0_0_60px_-10px_rgba(0,0,0,0.9)]"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between px-4 border-b border-border-color">
            <span className="flex items-center gap-2 font-display font-semibold text-text-primary">
              <span className="logo-mark flex h-7 w-7 items-center justify-center rounded-md border border-accent-primary/30 bg-accent-primary/15 font-mono text-[11px] font-bold text-accent-primary">
                DA
              </span>
              Navigation
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              aria-label="Fermer le menu"
              className="rounded-full w-9 h-9 p-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </Button>
          </div>

          <nav className="flex-1 py-4 px-4 overflow-y-auto" aria-label="Navigation mobile">
            <ul className="space-y-1" role="list">
              {mobileItems.map((item, index) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-base font-medium transition-all duration-200',
                        isActive
                          ? 'border-accent-primary/35 bg-accent-primary/10 text-accent-primary'
                          : 'border-transparent text-text-primary hover:border-white/[0.08] hover:bg-white/[0.04]',
                      )}
                      onClick={() => onNavClick(item.href)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span
                        className={cn(
                          'font-mono text-[10px] font-bold tracking-[0.18em]',
                          isActive ? 'text-accent-primary' : 'text-text-tertiary',
                        )}
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-primary shadow-[0_0_10px_var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 pt-6 border-t border-border-color space-y-4">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => onNavClick('#contact')}
                leftIcon={<Mail className="w-4 h-4" />}
              >
                Me contacter
              </Button>
              <div className="flex items-center justify-center gap-2">
                {socialLinks.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] text-text-secondary transition-all duration-200 hover:border-accent-primary/50 hover:text-accent-primary hover:shadow-[0_0_18px_-8px_var(--accent-primary)] active:scale-90"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </nav>

          <div className="px-4 py-4 border-t border-border-color">
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary">
              Dylan ADIGBLI · Portfolio Cybersécurité
            </p>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}
