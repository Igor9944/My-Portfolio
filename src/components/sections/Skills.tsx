'use client';

import { motion } from 'motion/react';
import { Shield, Server, Code, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ReactiveCard } from '@/components/ui/reactive-card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading, Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import type { CSSProperties } from 'react';

const categoryStyles: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    boxClass: string;
    iconClass: string;
    accent: string;
  }
> = {
  'cybersecurity-soc': {
    icon: Shield,
    boxClass: 'bg-accent-primary/15 border-accent-primary/30',
    iconClass: 'text-accent-primary',
    accent: '#00d47e',
  },
  'reseaux-systemes': {
    icon: Server,
    boxClass: 'bg-accent-secondary/15 border-accent-secondary/30',
    iconClass: 'text-accent-secondary',
    accent: '#00b8d4',
  },
  'developpement-donnees': {
    icon: Code,
    boxClass: 'bg-violet-500/15 border-violet-500/30',
    iconClass: 'text-violet-600 dark:text-violet-400',
    accent: '#a78bfa',
  },
};

const levelConfig = {
  pratique: {
    variant: 'primary' as const,
    icon: CheckCircle,
    label: 'Pratique sur projets',
    short: 'Pratique',
  },
  intermédiaire: {
    variant: 'secondary' as const,
    icon: AlertCircle,
    label: 'Niveau intermédiaire',
    short: 'Intermédiaire',
  },
  notions: {
    variant: 'warning' as const,
    icon: Info,
    label: 'Notions & apprentissage',
    short: 'Notions',
  },
};

export function Skills() {
  const categories = siteConfig.skills.categories;

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-bg-secondary/40"
      aria-labelledby="skills-title"
    >
      <div className="mx-auto max-w-7xl relative z-10">
        <SectionHeading
          id="skills-title"
          index="02"
          badge={
            <Badge variant="outline" size="lg">
              <Code className="w-4 h-4 mr-2" aria-hidden="true" />
              Compétences techniques
            </Badge>
          }
          title="Mes Compétences"
          highlight="Compétences"
          description={siteConfig.skills.description}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 items-stretch"
        >
          {categories.map((category) => {
            const catStyle = categoryStyles[category.id] || categoryStyles['developpement-donnees'];
            const CategoryIcon = catStyle.icon;

            return (
              <motion.div
                key={category.id}
                variants={staggerItem}
                style={{ '--project-accent': catStyle.accent } as CSSProperties}
                className="h-full"
              >
                <ReactiveCard intensity={5}>
                  <Card variant="glass" padding="none" className="h-full flex flex-col">
                    <span className="accent-topline" aria-hidden="true" />
                    <CardHeader className="p-4 pb-3 mb-0 border-b border-border-color/60">
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            'card-icon w-10 h-10 rounded-lg border flex items-center justify-center shrink-0',
                            catStyle.boxClass,
                          )}
                        >
                          <CategoryIcon className={cn('w-5 h-5', catStyle.iconClass)} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <CardTitle className="font-display text-base font-bold tracking-tight leading-snug">
                              {category.name}
                            </CardTitle>
                            <Badge variant="outline" size="sm" className="shrink-0" aria-label={`${category.skills.length} compétences`}>
                              {category.skills.length}
                            </Badge>
                          </div>
                          {category.description && (
                            <p className="text-[11px] text-text-secondary mt-1 leading-relaxed">
                              {category.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-3 flex-1 space-y-2">
                      {category.skills.map((skill) => {
                        const lvl = levelConfig[skill.level];
                        const LevelIcon = lvl.icon;

                        return (
                          <div
                            key={skill.name}
                            className="group/skill rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 transition-all duration-200 hover:translate-x-0.5 hover:border-[color-mix(in_srgb,var(--project-accent)_42%,transparent)] hover:bg-white/[0.055]"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-[13px] font-medium text-text-primary leading-snug">
                                {skill.name}
                              </span>
                              <Badge variant={lvl.variant} size="sm" className="shrink-0" title={lvl.label}>
                                <LevelIcon className="w-3 h-3" aria-hidden="true" />
                                {lvl.short}
                              </Badge>
                            </div>
                            {skill.description && (
                              <p className="text-xs text-text-secondary leading-relaxed mt-1">{skill.description}</p>
                            )}
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                </ReactiveCard>
              </motion.div>
            );
          })}
        </motion.div>

        <Reveal direction="up" className="mt-8 text-center">
          <Card variant="bordered" className="max-w-3xl mx-auto">
            <CardContent className="p-4 sm:p-5">
              <Info className="w-5 h-5 text-accent-primary mx-auto mb-2" aria-hidden="true" />
              <h3 className="text-base font-semibold text-text-primary mb-1.5">Niveaux honnêtes & Transparence</h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">{siteConfig.skills.honestyNote}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {Object.entries(levelConfig).map(([key, config]) => (
                  <Badge key={key} variant={config.variant} size="sm">
                    <config.icon className="w-3 h-3" aria-hidden="true" />
                    {config.label}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
