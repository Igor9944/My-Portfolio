'use client';

import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Download, Mail, Github, Linkedin, Shield, Network, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { GridBackground } from '@/components/effects/GridBackground';
import { TerminalDecorator } from '@/components/effects/TerminalDecorator';
import { siteConfig } from '@/lib/config';
import { scrollToSection } from '@/lib/utils';
import { useState, useEffect } from 'react';

const Hero3DScene = dynamic(
  () => import('@/components/effects/Hero3DScene').then((mod) => mod.Hero3DScene),
  { ssr: false }
);

export function Hero() {
  const handleCtaClick = (href: string) => {
    if (href.startsWith('#')) {
      scrollToSection(href);
    } else {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 pb-16"
      aria-labelledby="hero-title"
    >
      <GridBackground
        color="var(--accent-primary)"
        opacity={0.08}
        speed={0.2}
        density={50}
      />

      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent-primary)_0%,_transparent_70%)] opacity-15 pointer-events-none"
        aria-hidden="true"
      />

      <Hero3DScene className="absolute inset-0 z-0 pointer-events-none opacity-65" />

      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-16 z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 lg:order-2 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-md space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-bg-card/85 backdrop-blur-md border border-border-color shadow-lg">
                <div className="relative shrink-0">
                  <Avatar
                    src={siteConfig.hero.avatar}
                    alt={siteConfig.hero.name}
                    name={siteConfig.hero.name}
                    size="xl"
                    shape="circle"
                    status={siteConfig.hero.availability === 'available' ? 'online' : siteConfig.hero.availability}
                    statusPosition="bottom-right"
                  />
                  <div
                    className="absolute -inset-2 bg-gradient-to-r from-accent-primary/25 to-accent-secondary/25 rounded-full blur-xl -z-10"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0 text-left">
                  <p className="text-xs font-mono uppercase tracking-wider text-accent-primary">
                    SOC / Blue Team · ESGIS-Togo
                  </p>
                  <p className="font-display font-bold text-lg text-text-primary truncate">
                    {siteConfig.hero.name}
                  </p>
                  <p className="text-xs text-text-secondary truncate">
                    {siteConfig.location} · Remote / Relocation
                  </p>
                </div>
              </div>

              <TerminalDecorator
                className="w-full shadow-xl"
                height="300px"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-primary/10 border border-accent-primary/30 text-accent-primary text-xs sm:text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" aria-hidden="true" />
              <span>{siteConfig.availability}</span>
            </div>

            <h1
              id="hero-title"
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.12] tracking-tight mb-6"
            >
              <span className="block text-text-primary mb-2">
                {siteConfig.hero.name}
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem]">
                <AnimatedTitles />
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-text-secondary max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              {siteConfig.hero.description}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-10">
              <Button
                size="lg"
                onClick={() => handleCtaClick(siteConfig.hero.ctaPrimary.href)}
                leftIcon={<ArrowDown className="w-5 h-5" />}
              >
                {siteConfig.hero.ctaPrimary.label}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleCtaClick(siteConfig.hero.ctaSecondary.href)}
                leftIcon={<Download className="w-5 h-5" />}
              >
                {siteConfig.hero.ctaSecondary.label}
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => handleCtaClick(siteConfig.hero.ctaTertiary.href)}
                leftIcon={<Mail className="w-5 h-5" />}
              >
                {siteConfig.hero.ctaTertiary.label}
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                <span>SOC / Blue Team</span>
              </div>
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-accent-secondary" aria-hidden="true" />
                <span>Analyse de logs & Réseau</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                <span>Python / Bash / Linux</span>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 rounded-xl bg-bg-tertiary border border-border-color text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 rounded-xl bg-bg-tertiary border border-border-color text-text-secondary hover:text-accent-secondary hover:border-accent-secondary/50 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.email}
                className="flex items-center justify-center w-11 h-11 rounded-xl bg-bg-tertiary border border-border-color text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToSection('#about')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-card/80 backdrop-blur-sm border border-border-color text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-all cursor-pointer"
          aria-label="Descendre vers la section À propos"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          <span className="text-xs font-medium">Descendre</span>
        </button>
      </div>
    </section>
  );
}

function AnimatedTitles() {
  const titles = siteConfig.hero.animatedTitles;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % titles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <span className="inline-flex items-center min-h-[1.35em] overflow-hidden align-middle">
      <AnimatePresence mode="wait">
        <motion.span
          key={titles[index]}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="inline-flex items-center bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
        >
          {titles[index]}
          <motion.span
            className="ml-1.5 text-accent-primary"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            aria-hidden="true"
          >
            _
          </motion.span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
