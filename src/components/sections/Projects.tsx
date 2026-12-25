'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Github, Code, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading, Reveal } from '@/components/ui/reveal';
import { siteConfig, getAllCategories } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { ReactiveCard } from '@/components/ui/reactive-card';
import type { CSSProperties } from 'react';
import type { Project } from '@/types';

const categoryLabels: Record<Project['category'] | 'all', string> = {
  all: 'Tous',
  cybersecurity: 'Cybersécurité',
  outils: 'Outils',
  développement: 'Développement',
  awareness: 'Sensibilisation',
};

/** Identité chromatique propre à chaque projet (halo, bordure, trait lumineux). */
const projectAccents: Record<string, string> = {
  'togo-shield': '#00d47e',
  'ro0t-cli': '#f97316',
  'codealpha-sniffer': '#38bdf8',
  'cybersafe-online': '#34d399',
  'tradelink-saas': '#f59e0b',
  'tradevault-pro': '#8b5cf6',
  prospectia: '#22d3ee',
  'prospect-ia': '#f472b6',
};

const fallbackAccents = ['#00d47e', '#8b5cf6', '#38bdf8', '#f59e0b'];

function accentFor(slug: string): string {
  const known = projectAccents[slug];
  if (known) return known;
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return fallbackAccents[hash % fallbackAccents.length];
}

export function Projects({ showHeading = true }: { showHeading?: boolean } = {}) {
  const [selectedCategory, setSelectedCategory] = useState<Project['category'] | 'all'>('all');

  const categories = getAllCategories();
  const projects = siteConfig.projects;
  const filteredProjects =
    selectedCategory === 'all' ? projects : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className={cn(
        'px-4 sm:px-6 lg:px-8',
        showHeading ? 'py-20 lg:py-32' : 'pb-20 pt-10 lg:pb-32 lg:pt-14',
      )}
      aria-labelledby={showHeading ? 'projects-title' : undefined}
    >
      <div className="mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            id="projects-title"
            index="03"
            badge={
              <Badge variant="outline" size="lg">
                <Code className="w-4 h-4 mr-2" aria-hidden="true" />
                Projets &amp; Réalisations
              </Badge>
            }
            title="Mes Projets"
            highlight="Projets"
            description={
              siteConfig.projectsDescription ||
              'Sélection de réalisations en cybersécurité, réseaux et développement — avec code source et fiches détaillées.'
            }
          />
        )}

        <Reveal direction="up" delay={0.15} amount={0.4} className="mb-10">
          <div className="seg-control" role="tablist" aria-label="Filtrer les projets par catégorie">
            {categories.map((category) => {
              const count =
                category === 'all' ? projects.length : projects.filter((p) => p.category === category).length;
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className="seg-btn"
                >
                  <span>{categoryLabels[category]}</span>
                  <span className={cn('text-[10px] font-bold', isActive ? 'text-cyan-200' : 'opacity-60')}>
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          key={selectedCategory}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.slug}
              variants={staggerItem}
              className="h-full"
              style={{ '--project-accent': accentFor(project.slug) } as CSSProperties}
            >
              <ReactiveCard intensity={6} className="h-full">
                <Card
                  variant="glass"
                  padding="none"
                  className="h-full overflow-hidden flex flex-col"
                >
                  <span className="accent-topline" aria-hidden="true" />
                  {project.screenshots[0] && (
                    <motion.div
                      className="relative aspect-[16/9] overflow-hidden bg-bg-tertiary border-b border-white/[0.08]"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.55, delay: 0.1 }}
                    >
                      <Link href={`/projects/${project.slug}`} className="group/img block w-full h-full">
                        <Image
                          src={project.screenshots[0]}
                          alt={`Aperçu du projet ${project.name}`}
                          fill
                          unoptimized
                          className="logo-media object-cover transition-transform duration-500 group-hover/img:scale-105"
                        />
                        <span
                          className="absolute inset-0 bg-gradient-to-t from-[#0a0f14] via-[#0a0f14]/10 to-transparent opacity-85"
                          aria-hidden="true"
                        />
                      </Link>
                      <span
                        className="absolute top-2 right-2 rounded-md border border-white/15 bg-black/55 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-cyan-200/90"
                        aria-hidden="true"
                      >
                        PRJ-{String(filteredProjects.indexOf(project) + 1).padStart(2, '0')}
                      </span>
                    </motion.div>
                  )}

                  <CardHeader className="p-4 pb-2.5 mb-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <Badge variant="outline" size="sm">
                        {categoryLabels[project.category]}
                      </Badge>
                      <Badge variant={project.status === 'production' ? 'success' : 'primary'} size="sm">
                        {project.status === 'production' ? (
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Clock className="w-3 h-3" aria-hidden="true" />
                        )}
                        {project.statusLabel}
                      </Badge>
                    </div>
                    <CardTitle className="text-base lg:text-[1.05rem] font-display leading-snug">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-[var(--project-accent)]"
                      >
                        {project.name}
                      </Link>
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="px-4 pb-3 pt-0 space-y-3 flex-1">
                    <p className="text-text-secondary text-xs sm:text-[13px] leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="default" size="sm">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge variant="outline" size="sm">
                          +{project.technologies.length - 4}
                        </Badge>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="mt-0 px-4 py-3 border-t border-border-color/60 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-text-secondary hover:text-accent-primary transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-text-secondary hover:text-accent-secondary transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Démo</span>
                        </a>
                      )}
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--project-accent)] hover:underline underline-offset-4"
                    >
                      <span>Détails</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </CardFooter>
                </Card>
              </ReactiveCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
