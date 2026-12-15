'use client';

import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { Shield, Server, Code, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';

const Skills3DVisualization = dynamic(
  () => import('@/components/effects/Skills3DVisualization').then((mod) => mod.Skills3DVisualization),
  { ssr: false }
);

const categoryStyles: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; boxClass: string; iconClass: string }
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
    badgeClass: 'bg-accent-primary/15 text-accent-primary border-accent-primary/30',
    icon: CheckCircle,
    label: 'Pratique sur projets',
  },
  'intermédiaire': {
    badgeClass: 'bg-accent-secondary/15 text-accent-secondary border-accent-secondary/30',
    icon: AlertCircle,
    label: 'Niveau intermédiaire',
  },
  notions: {
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30',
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
      <Skills3DVisualization className="absolute inset-0 -z-10 pointer-events-none opacity-25" />

      <div className="mx-auto max-w-7xl relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4" size="lg">
            <Code className="w-4 h-4 mr-2" aria-hidden="true" />
            Compétences techniques
          </Badge>
          <h2 id="skills-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-text-primary">Mes </span>
            <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
              Compétences
            </span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {siteConfig.skills.description}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="space-y-8"
        >
          {categories.map((category) => {
            const catStyle = categoryStyles[category.id] || categoryStyles['developpement-donnees'];
            const CategoryIcon = catStyle.icon;

            return (
              <motion.div key={category.id} variants={staggerItem}>
                <Card variant="glass" className="overflow-hidden transition-all duration-300 hover:border-accent-primary/35">
                  <CardHeader className="pb-4 border-b border-border-color/60">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className={cn('w-12 h-12 rounded-xl border flex items-center justify-center shrink-0', catStyle.boxClass)}>
                          <CategoryIcon className={cn('w-6 h-6', catStyle.iconClass)} aria-hidden="true" />
                        </div>
                        <div>
                          <CardTitle className="text-xl font-display">{category.name}</CardTitle>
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
                      {category.skills.map((skill) => {
                        const lvl = levelConfig[skill.level];
                        const LevelIcon = lvl.icon;

                        return (
                          <div
                            key={skill.name}
                            className="flex flex-col justify-between gap-2 p-3.5 rounded-lg bg-bg-tertiary/60 hover:bg-bg-tertiary border border-border-color/50 transition-colors"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-medium text-text-primary leading-snug">{skill.name}</span>
                              <Badge
                                variant="outline"
                                size="sm"
                                className={cn('shrink-0', lvl.badgeClass)}
                              >
                                <LevelIcon className="w-3 h-3 mr-1" aria-hidden="true" />
                                {lvl.label}
                              </Badge>
                            </div>
                            {skill.description && (
                              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                                {skill.description}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="bordered" className="max-w-3xl mx-auto">
            <CardContent className="p-6 sm:p-8">
              <Info className="w-6 h-6 text-accent-primary mx-auto mb-3" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Niveaux honnêtes & Transparence
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {siteConfig.skills.honestyNote}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {Object.entries(levelConfig).map(([key, config]) => (
                  <Badge key={key} variant="outline" size="sm" className={config.badgeClass}>
                    <config.icon className="w-3 h-3 mr-1" aria-hidden="true" />
                    {config.label}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
