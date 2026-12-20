'use client';

import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { Briefcase, Award, Users, GraduationCap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading, Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { cn, formatDateRange } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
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
  const reduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  // La ligne centrale se dessine au fil du défilement.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });

  return (
    <section id="experience" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8" aria-labelledby="experience-title">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          id="experience-title"
          index="04"
          badge={
            <Badge variant="outline" size="lg">
              <Briefcase className="w-4 h-4 mr-2" aria-hidden="true" />
              Parcours &amp; Leadership
            </Badge>
          }
          title="Mon Expérience"
          highlight="Expérience"
          description={siteConfig.experiencesDescription}
        />

        <div ref={timelineRef} className="holo-frame relative rounded-2xl py-6">
          {reduced ? (
            <div
              className="absolute left-3.5 lg:left-[33.3333%] top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent-primary/60 via-accent-secondary/40 to-transparent"
              aria-hidden="true"
            />
          ) : (
            <motion.div
              className="absolute left-3.5 lg:left-[33.3333%] top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent-primary/60 via-accent-secondary/40 to-transparent origin-top"
              style={{ scaleY: scrollYProgress }}
              aria-hidden="true"
            />
          )}

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const Icon = typeIcons[exp.type];
              const periodLabel = formatDateRange(exp.startDate, exp.endDate, exp.current);
              const dotColor = exp.type === 'leadership' ? 'var(--accent-secondary)' : 'var(--accent-primary)';
              const delay = Math.min(index * 0.1, 0.35);

              return (
                <motion.div
                  key={exp.id}
                  className="relative flex flex-col lg:flex-row gap-4 lg:gap-0 pl-10 lg:pl-0"
                  initial={reduced ? false : { opacity: 0, x: index % 2 === 0 ? -26 : 26, y: 14 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  {/* Point de timeline : activation + onde au passage */}
                  <div
                    className="absolute left-[9px] lg:left-[calc(33.3333%-6px)] top-6 w-3.5 h-3.5 z-10"
                    aria-hidden="true"
                  >
                    <motion.span
                      className="block w-3.5 h-3.5 rounded-full border-[3px] bg-bg-primary"
                      style={{ borderColor: dotColor }}
                      initial={reduced ? false : { scale: 0.3, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{
                        duration: 0.5,
                        delay: delay + 0.18,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    />
                    <motion.span
                      className="absolute inset-0 rounded-full border"
                      style={{ borderColor: dotColor }}
                      initial={reduced ? false : { scale: 1, opacity: 0.65 }}
                      whileInView={{ scale: 2.6, opacity: 0 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{
                        duration: 0.9,
                        delay: delay + 0.3,
                        ease: 'easeOut',
                      }}
                    />
                  </div>

                  <div className="lg:w-1/3 lg:pr-10 shrink-0 flex items-start gap-3 lg:flex-col lg:items-end lg:text-right pt-1">
                    <div
                      className={cn(
                        'w-11 h-11 rounded-xl border flex items-center justify-center shrink-0',
                        typeColors[exp.type],
                      )}
                    >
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
        </div>

        <Reveal direction="up" className="mt-14 grid sm:grid-cols-2 gap-4">
          <Card
            variant="bordered"
            className="text-center transition-all duration-300 hover:border-accent-primary/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-primary/10"
          >
            <CardContent className="p-6">
              <Users className="w-7 h-7 text-accent-primary mx-auto mb-2" aria-hidden="true" />
              <div className="text-3xl font-bold font-display text-text-primary">
                {experiences.filter((e) => e.type === 'leadership').length}
              </div>
              <div className="text-sm text-text-secondary">Rôle de leadership étudiant</div>
            </CardContent>
          </Card>
          <Card
            variant="bordered"
            className="text-center transition-all duration-300 hover:border-accent-secondary/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-secondary/10"
          >
            <CardContent className="p-6">
              <Briefcase className="w-7 h-7 text-accent-secondary mx-auto mb-2" aria-hidden="true" />
              <div className="text-3xl font-bold font-display text-text-primary">
                {
                  experiences.filter((e) => e.type === 'internship' || e.type === 'stage' || e.type === 'freelance')
                    .length
                }
              </div>
              <div className="text-sm text-text-secondary">Expériences professionnelles</div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
