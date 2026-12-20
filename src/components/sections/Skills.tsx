'use client';

import { motion } from 'motion/react';
import { Shield, Server, Code, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading, Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';

const categoryStyles: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    boxClass: string;
    iconClass: string;
  }
> = {
  'cybersecurity-soc': {
    icon: Shield,
    boxClass: 'bg-accent-primary/15 border-accent-primary/30',
    iconClass: 'text-accent-primary',
  },
  'reseaux-systemes': {
    icon: Server,
    boxClass: 'bg-accent-secondary/15 border-accent-secondary/30',
    iconClass: 'text-accent-secondary',
  },
  'developpement-donnees': {
    icon: Code,
    boxClass: 'bg-violet-500/15 border-violet-500/30',
    iconClass: 'text-violet-600 dark:text-violet-400',
  },
};

const levelConfig = {
  pratique: {
    variant: 'primary' as const,
    icon: CheckCircle,
    label: 'Pratique sur projets',
  },
  intermédiaire: {
    variant: 'secondary' as const,
    icon: AlertCircle,
    label: 'Niveau intermédiaire',
  },
  notions: {
    variant: 'warning' as const,
    icon: Info,
    label: 'Notions & apprentissage',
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
          viewport={{ once: true, amount: 0.08 }}
          variants={staggerContainer}
          className="space-y-8"
        >
          {categories.map((category) => {
            const catStyle = categoryStyles[category.id] || categoryStyles['developpement-donnees'];
            const CategoryIcon = catStyle.icon;

            return (
              <motion.div key={category.id} variants={staggerItem}>
                <Card
                  variant="glass"
                  className="group overflow-hidden transition-all duration-300 hover:border-accent-primary/40 hover:shadow-[0_0_44px_-20px_var(--accent-primary)]"
                >
                  <CardHeader className="pb-4 border-b border-border-color/60">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={cn(
                            'w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5',
                            catStyle.boxClass,
                          )}
                        >
                          <CategoryIcon className={cn('w-6 h-6', catStyle.iconClass)} aria-hidden="true" />
                        </div>
                        <div>
                          <CardTitle className="font-display text-xl font-bold tracking-tight">
                            {category.name}
                          </CardTitle>
                          {category.description && (
                            <p className="text-sm text-text-secondary mt-0.5">{category.description}</p>
                          )}
                        </div>
                      </div>
                      <Badge variant="outline" size="sm">
                        {category.skills.length} compétences
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="grid md:grid-cols-2 gap-3">
                      {category.skills.map((skill, skillIndex) => {
                        const lvl = levelConfig[skill.level];
                        const LevelIcon = lvl.icon;

                        return (
                          <Reveal
                            key={skill.name}
                            delay={Math.min(skillIndex * 0.06, 0.3)}
                            duration={0.5}
                            amount={0.4}
                            className="flex flex-col justify-between gap-2 rounded-md border border-white/[0.08] bg-white/[0.03] p-3.5 transition-all duration-300 hover:border-accent-primary/40 hover:bg-white/[0.06] hover:shadow-[0_0_24px_-14px_var(--accent-primary)]"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-medium text-text-primary leading-snug">{skill.name}</span>
                              <Badge variant={lvl.variant} size="sm" className="shrink-0">
                                <LevelIcon className="w-3 h-3 mr-1" aria-hidden="true" />
                                {lvl.label}
                              </Badge>
                            </div>
                            {skill.description && (
                              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                                {skill.description}
                              </p>
                            )}
                          </Reveal>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <Reveal direction="up" className="mt-12 text-center">
          <Card variant="bordered" className="max-w-3xl mx-auto">
            <CardContent className="p-6 sm:p-8">
              <Info className="w-6 h-6 text-accent-primary mx-auto mb-3" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">Niveaux honnêtes & Transparence</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{siteConfig.skills.honestyNote}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {Object.entries(levelConfig).map(([key, config]) => (
                  <Badge key={key} variant={config.variant} size="sm">
                    <config.icon className="w-3 h-3 mr-1" aria-hidden="true" />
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
