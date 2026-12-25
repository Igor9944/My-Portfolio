'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { Github, Linkedin, Mail, FileText, ArrowDown, Radar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal, MaskText } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { scrollToSection } from '@/lib/utils';
import { socState } from '@/lib/soc/soc-state';
import type { ScreenId } from '@/lib/soc/soc-screens';

/**
 * Scène 1 — Entrée du SOC : panneau d'identité sur la salle 3D.
 * DYLAN ADIGBLI · CYBERSECURITY | SOC / BLUE TEAM | SUPPORT IT
 * + intro courte + 2 CTA + accès direct aux 6 écrans (sans WebGL).
 */

function ConsoleButton({ id, label }: { id: ScreenId; label: string }) {
  return (
    <button
      type="button"
      onClick={() => socState.openScreen?.(id)}
      className="rounded-full border border-cyan-400/25 bg-cyan-400/5 px-3 py-1.5 font-mono text-[11px] text-cyan-200/90 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400/15 hover:text-cyan-100 hover:shadow-[0_0_18px_-8px_rgba(34,211,238,0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 active:scale-95"
    >
      {label}
    </button>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const heroOpacity = useMotionValue(1);
  const heroY = useMotionValue(0);
  const hintOpacity = useMotionValue(1);

  const nameParts = siteConfig.hero.name.trim().split(/\s+/);
  const nameFirst = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : nameParts[0];
  const nameLast = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const opacity = Math.max(0, Math.min(1, 1 - Math.max(0, (v - 0.75) / 0.25)));
    heroOpacity.set(opacity);
    heroY.set(-70 * Math.min(1, v / 0.75));
    hintOpacity.set(Math.max(0, opacity - 0.2));
  });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden py-20"
      aria-label="Présentation"
    >
      {/* voile léger derrière le texte pour la lisibilité sur la scène 3D */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-full max-w-[820px]"
        style={{
          background: 'linear-gradient(90deg, rgba(4,7,11,0.88) 0%, rgba(4,7,11,0.72) 55%, rgba(4,7,11,0) 100%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div style={{ opacity: heroOpacity, y: heroY }}>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            {/* badge disponibilité */}
            <Reveal direction="up" delay={0.05}>
              <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {siteConfig.availability}
              </span>
            </Reveal>

            {/* identité */}
            <h1 className="font-display text-5xl leading-[0.95] font-black tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              <MaskText text={nameFirst.toUpperCase()} delay={0.15} stagger={0.08} wordClassName="inline-block" />
              {nameLast && (
                <>
                  {' '}
                  <MaskText
                    text={nameLast.toUpperCase()}
                    delay={0.28}
                    stagger={0.08}
                    wordClassName="inline-block bg-gradient-to-r from-accent-primary via-emerald-300 to-accent-secondary bg-clip-text pb-[0.08em] -mb-[0.08em] text-transparent"
                  />
                </>
              )}
            </h1>

            {/* ligne SOC / BLUE TEAM / SUPPORT IT */}
            <Reveal direction="up" delay={0.5}>
              <p className="mt-5 flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.22em] text-cyan-300/90 sm:text-sm">
                <span
                  className="hidden h-px w-8 shrink-0 bg-gradient-to-r from-accent-primary to-accent-secondary sm:block"
                  aria-hidden
                />
                CYBERSECURITY | SOC / BLUE TEAM | SUPPORT IT
              </p>
            </Reveal>

            {/* intro courte */}
            <Reveal direction="up" delay={0.62}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {siteConfig.hero.description}
              </p>
            </Reveal>

            {/* CTA — accès direct au contenu */}
            <Reveal direction="up" delay={0.75}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  onClick={() => scrollToSection('projects')}
                  rightIcon={<ArrowDown className="h-[18px] w-[18px]" />}
                >
                  Explorer mes projets
                </Button>
                <a
                  href={siteConfig.hero.ctaSecondary.href}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg border-2 border-border-color bg-white/[0.02] px-7 py-3.5 text-lg font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary hover:bg-accent-primary/10 hover:shadow-[0_0_28px_-12px_var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                >
                  <FileText className="h-[18px] w-[18px]" aria-hidden />
                  {siteConfig.hero.ctaSecondary.label}
                </a>
              </div>
            </Reveal>

            {/* accès direct aux écrans du SOC (sans WebGL / mobile) */}
            <Reveal direction="up" delay={0.88}>
              <div className="mt-8">
                <p className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  <Radar className="h-3.5 w-3.5 text-cyan-400" aria-hidden />
                  Écrans du SOC — vue détaillée
                </p>
                <div className="flex flex-wrap gap-2">
                  <ConsoleButton id="dashboard" label="Dashboard" />
                  <ConsoleButton id="network" label="Réseau" />
                  <ConsoleButton id="threat" label="Menaces" />
                  <ConsoleButton id="alerts" label="Alertes" />
                  <ConsoleButton id="terminal" label="Terminal" />
                  <ConsoleButton id="analytics" label="Analytics" />
                </div>
              </div>
            </Reveal>

            {/* réseaux */}
            <Reveal direction="up" delay={1.0}>
              <div className="mt-8 flex items-center gap-4">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-white/15 bg-white/[0.02] p-2.5 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 active:scale-95"
                >
                  <Github className="h-5 w-5" aria-hidden />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-white/15 bg-white/[0.02] p-2.5 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 active:scale-95"
                >
                  <Linkedin className="h-5 w-5" aria-hidden />
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  aria-label="Email"
                  className="rounded-full border border-white/15 bg-white/[0.02] p-2.5 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 active:scale-95"
                >
                  <Mail className="h-5 w-5" aria-hidden />
                </a>
              </div>
            </Reveal>
          </motion.div>
        </motion.div>

        {/* indicateur de scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
          style={{ opacity: hintOpacity }}
        >
          <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">Scroll</span>
          <span className="flex h-10 w-6 justify-center rounded-full border border-muted-foreground/30 pt-2">
            <motion.span
              animate={reduced ? {} : { y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1 rounded-full bg-cyan-400"
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
