'use client';

import { motion } from 'motion/react';
import { Briefcase, Award, Users, GraduationCap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/config';
import { cn, formatDateRange } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import type { Experience } from '@/types';

const typeIcons: Record<Experience['type'], React.ComponentType<{ className?: string }>> = {
  internship: Briefcase,
  leadership: Users,
  freelance: Briefcase,
  stage: GraduationCap,
};

const typeLabels: Record<Experience['type'], string> = {
  internship: 'Stage',
  leadership: 'Leadership',
  freelance: 'Indépendant',
  stage: 'Stage',
};

const typeBadgeVariants: Record<Experience['type'], 'primary' | 'secondary' | 'success' | 'warning'> = {
  internship: 'primary',
  leadership: 'secondary',
  freelance: 'success',
  stage: 'warning',
};

const typeColors: Record<Experience['type'], string> = {
  internship: 'border-accent-primary/30 bg-accent-primary/10',
  leadership: 'border-accent-secondary/30 bg-accent-secondary/10',
  freelance: 'border-green-500/30 bg-green-500/10',
  stage: 'border-amber-500/30 bg-amber-500/10',
};

export function Experience() {
  const experiences = siteConfig.experiences;

  return (
    <section
      id="experience"
      className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4" size="lg">
            <Briefcase className="w-4 h-4 mr-2" aria-hidden="true" />
            Parcours & Leadership
          </Badge>
          <h2 id="experience-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-text-primary">Mon </span>
            <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
              Expérience
            </span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {siteConfig.experiencesDescription}
          </p>
        </motion.div>

        <motion.div
          className="relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          <div
            className="absolute left-3.5 lg:left-[33.3333%] top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent-primary/60 via-accent-secondary/40 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {experiences.map((exp) => {
              const Icon = typeIcons[exp.type];
              const periodLabel = formatDateRange(exp.startDate, exp.endDate, exp.current);

              return (
                <motion.div
                  key={exp.id}
                  variants={staggerItem}
                  className="relative flex flex-col lg:flex-row gap-4 lg:gap-0 pl-10 lg:pl-0"
                >
                  <div
                    className="absolute left-[9px] lg:left-[calc(33.3333%-6px)] top-6 w-3.5 h-3.5 rounded-full border-[3px] bg-bg-primary z-10"
                    style={{ borderColor: `var(--${exp.type === 'leadership' ? 'accent-secondary' : 'accent-primary'})` }}
                    aria-hidden="true"
                  />

                  <div className="lg:w-1/3 lg:pr-10 shrink-0 flex items-start gap-3 lg:flex-col lg:items-end lg:text-right pt-1">
                    <div className={cn('w-11 h-11 rounded-xl border flex items-center justify-center shrink-0', typeColors[exp.type])}>
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-accent-primary mb-1">
                        {periodLabel}
                      </p>
                      <p className="text-base font-semibold text-text-primary">{exp.organization}</p>
                      <p className="text-xs text-text-tertiary mt-0.5">{exp.location}</p>
                    </div>
                  </div>

                  <div className="lg:w-2/3 lg:pl-10 flex-1">
                    <Card variant="glass" className="h-full transition-all duration-300 hover:border-accent-primary/35">
                      <CardContent className="p-6">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <Badge variant={typeBadgeVariants[exp.type]} size="sm">
                            <Icon className="w-3 h-3 mr-1" aria-hidden="true" />
                            {typeLabels[exp.type]}
                          </Badge>
                          {exp.current && (
                            <Badge variant="primary" size="sm" dot>
                              En cours
                            </Badge>
                          )}
                          {exp.highlights && exp.highlights.length > 0 && (
                            <Badge variant="secondary" size="sm">
                              {exp.highlights.length} réalisations
                            </Badge>
                          )}
                        </div>

                        <h3 className="text-xl font-bold text-text-primary mb-2">{exp.role}</h3>

                        <p className="text-text-secondary leading-relaxed mb-5">{exp.description}</p>

                        {exp.highlights && exp.highlights.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-sm font-semibold text-text-primary flex items-center gap-2">
                              <Award className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                              Points forts & Réalisations
                            </h4>
                            <ul className="space-y-2" role="list">
                              {exp.highlights.map((highlight, hIndex) => (
                                <li
                                  key={hIndex}
                                  className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed"
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0 mt-2"
                                    aria-hidden="true"
                                  />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="mt-14 grid sm:grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="bordered" className="text-center">
            <CardContent className="p-6">
              <Users className="w-7 h-7 text-accent-primary mx-auto mb-2" aria-hidden="true" />
              <div className="text-3xl font-bold font-display text-text-primary">
                {experiences.filter(e => e.type === 'leadership').length}
              </div>
              <div className="text-sm text-text-secondary">Rôle de leadership étudiant</div>
            </CardContent>
          </Card>
          <Card variant="bordered" className="text-center">
            <CardContent className="p-6">
              <Briefcase className="w-7 h-7 text-accent-secondary mx-auto mb-2" aria-hidden="true" />
              <div className="text-3xl font-bold font-display text-text-primary">
                {experiences.filter(e => e.type === 'internship' || e.type === 'stage' || e.type === 'freelance').length}
              </div>
              <div className="text-sm text-text-secondary">Expériences professionnelles</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
