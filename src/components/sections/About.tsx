'use client';

import { motion } from 'motion/react';
import {
  Shield,
  GraduationCap,
  Target,
  Code2,
  Network,
  Layers,
  BookOpen,
  Lightbulb,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ReactiveCard } from '@/components/ui/reactive-card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { SectionHeading, Reveal, StaggerGroup, StaggerItem, Parallax } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import type { CSSProperties } from 'react';

/** Ligne décorative qui se dessine à l'entrée dans le champ de vision. */
function DrawnRule({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn('h-px bg-border-color origin-left', className)}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    />
  );
}

const statStyles = [
  {
    icon: Shield,
    color: 'text-accent-primary',
    bg: 'bg-accent-primary/10 border-accent-primary/20',
    accent: '#00d47e',
  },
  {
    icon: GraduationCap,
    color: 'text-accent-secondary',
    bg: 'bg-accent-secondary/10 border-accent-secondary/20',
    accent: '#00b8d4',
  },
  {
    icon: Target,
    color: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    accent: '#f59e0b',
  },
  {
    icon: Lightbulb,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    accent: '#34d399',
  },
];

const focusAreas = [
  {
    icon: Shield,
    title: 'SOC & Blue Team',
    description: 'Surveillance, détection et réponse aux incidents de sécurité',
    iconClass: 'text-accent-primary bg-accent-primary/10 border-accent-primary/20',
    accent: '#00d47e',
  },
  {
    icon: Network,
    title: 'Analyse Réseau & Logs',
    description: 'Scapy, filtres BPF, Nmap et analyse de journaux',
    iconClass: 'text-accent-secondary bg-accent-secondary/10 border-accent-secondary/20',
    accent: '#00b8d4',
  },
  {
    icon: Code2,
    title: 'Automatisation & Scripting',
    description: 'Python, Rust, Bash, outils de sécurité personnalisés',
    iconClass: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
    accent: '#f59e0b',
  },
  {
    icon: Layers,
    title: 'Infrastructure & Systèmes',
    description: 'TCP/IP, administration Linux et Windows Server, support utilisateur',
    iconClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    accent: '#34d399',
  },
  {
    icon: BookOpen,
    title: 'Veille & Apprentissage Continu',
    description: 'Certifications Cisco Networking Academy, parcours LinkedIn et Threat Intelligence',
    iconClass: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
    accent: '#a78bfa',
  },
  {
    icon: GraduationCap,
    title: 'Formation & Partage',
    description: 'Animation communautaire, leadership étudiant et partage de connaissances',
    iconClass: 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20',
    accent: '#fb7185',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8" aria-labelledby="about-title">
      <Parallax speed={44} className="pointer-events-none absolute -inset-y-20 inset-x-0 overflow-hidden">
        <div className="absolute -top-8 left-[12%] w-56 h-56 rounded-full bg-accent-primary/[0.06] blur-3xl" />
        <div className="absolute top-1/3 right-[6%] w-72 h-72 rounded-full bg-accent-secondary/[0.05] blur-3xl" />
        <div className="absolute bottom-8 left-[40%] w-40 h-40 rounded-full bg-violet-500/[0.05] blur-3xl" />
      </Parallax>

      <div className="mx-auto max-w-7xl relative">
        <SectionHeading
          id="about-title"
          index="01"
          badge={
            <Badge variant="outline" size="lg">
              <Shield className="w-4 h-4 mr-2" aria-hidden="true" />À propos de moi
            </Badge>
          }
          title="Qui suis-je ? Parcours & Vision"
          highlight="Parcours & Vision"
          description={
            <div className="text-left">
              <p className="text-base leading-relaxed text-text-primary/90 sm:text-lg">
                {siteConfig.about.description[0]}
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-8">
                {siteConfig.about.description.slice(1).map((paragraph, i) => (
                  <p key={i} className="text-sm leading-relaxed text-text-secondary/90 sm:text-[15px]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          }
          descriptionClassName="max-w-4xl"
        />

        <motion.div
          className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-16 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem} className="lg:col-span-5">
            <div style={{ '--project-accent': '#00d47e' } as CSSProperties} className="h-full">
              <ReactiveCard intensity={4}>
                <Card variant="glass" className="h-full overflow-hidden border-border-color">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <Avatar
                          src={siteConfig.hero.avatar}
                          alt={siteConfig.hero.name}
                          name={siteConfig.hero.name}
                          size="2xl"
                          shape="circle"
                          status="online"
                          statusPosition="bottom-right"
                        />
                        <div
                          className="absolute -inset-3 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 rounded-full blur-xl -z-10"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-primary">{siteConfig.hero.name}</h3>
                      <p className="text-sm font-medium text-accent-primary mt-1">{siteConfig.title}</p>
                      <div className="flex items-center gap-1.5 text-xs text-text-tertiary mt-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{siteConfig.location}</span>
                      </div>
                    </div>

                    <div className="mt-5 pt-5 border-t border-border-color space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <GraduationCap className="card-icon w-4 h-4 text-accent-secondary shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="font-medium text-text-primary">{siteConfig.about.education.institution}</p>
                          <p className="text-xs text-text-secondary">
                            {siteConfig.about.education.degree} · {siteConfig.about.education.period}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="card-icon w-4 h-4 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="text-xs text-text-secondary leading-relaxed">{siteConfig.availability}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ReactiveCard>
            </div>
          </motion.div>

          <motion.div variants={staggerItem} className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-text-primary mb-2">
                  {siteConfig.about.education.institution}
                </h3>
                <p className="text-text-secondary">
                  {siteConfig.about.education.degree} — {siteConfig.about.education.field}
                </p>
                <p className="text-sm text-text-tertiary mt-1">
                  {siteConfig.about.education.period} · {siteConfig.about.education.location}
                </p>
              </div>

              <div>
                <DrawnRule className="mb-6" />
                <h3 className="font-display text-xl font-bold tracking-tight text-text-primary mb-2">Orientation professionnelle</h3>
                <p className="text-text-secondary leading-relaxed">{siteConfig.about.orientation}</p>
              </div>

              <div>
                <DrawnRule className="mb-6" />
                <h3 className="font-display text-xl font-bold tracking-tight text-text-primary mb-3">Ce qui me motive</h3>
                <ul className="space-y-2.5 text-text-secondary">
                  {siteConfig.about.motivations.map((motivation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-accent-primary shrink-0 mt-2" aria-hidden="true" />
                      <span>{motivation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {siteConfig.about.stats.map((stat, index) => {
            const style = statStyles[index % statStyles.length];
            const Icon = style.icon;
            return (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                style={{ '--project-accent': style.accent } as CSSProperties}
              >
                <ReactiveCard intensity={5}>
                  <Card variant="glass" className="h-full">
                    <CardContent className="p-4">
                      <div
                        className={cn(
                          'card-icon w-9 h-9 rounded-lg border flex items-center justify-center mb-3',
                          style.bg,
                        )}
                      >
                        <Icon className={cn('w-4 h-4', style.color)} aria-hidden="true" />
                      </div>
                      <div className="font-display text-2xl lg:text-3xl font-black tracking-tight text-text-primary mb-0.5 tabular-nums">
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-sm text-text-secondary leading-snug">{stat.label}</div>
                    </CardContent>
                  </Card>
                </ReactiveCard>
              </motion.div>
            );
          })}
        </motion.div>

        <Reveal direction="up" className="mt-14">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary text-center mb-8">
            Domaines d'expertise &amp; Focus
          </h3>
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4" amount={0.1}>
            {focusAreas.map((area) => (
              <StaggerItem key={area.title} className="h-full">
                <div style={{ '--project-accent': area.accent } as CSSProperties} className="h-full">
                  <ReactiveCard intensity={5}>
                    <Card variant="glass" className="h-full">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div
                            className={cn(
                              'card-icon w-9 h-9 rounded-lg border flex items-center justify-center shrink-0',
                              area.iconClass,
                            )}
                          >
                            <area.icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm font-semibold text-text-primary mb-0.5">{area.title}</h4>
                            <p className="text-xs text-text-secondary leading-relaxed">{area.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </ReactiveCard>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </div>
    </section>
  );
}
