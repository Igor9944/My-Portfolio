import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, Github, ExternalLink, Calendar, Clock, CheckCircle, AlertTriangle, Lightbulb, FolderOpen, Code2, Terminal, Shield, Brain, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getProjectBySlug, getAllProjectSlugs, type Project } from '@/lib/config';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/lib/utils';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

const categoryLabels: Record<Project['category'], string> = {
  cybersecurity: 'Cybersécurité',
  outils: 'Outils',
  développement: 'Développement',
  awareness: 'Sensibilisation',
};

async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Projet non trouvé' };
  }

  return {
    title: project.name,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | Dylan ADIGBLI`,
      description: project.shortDescription,
      type: 'website',
      images: project.screenshots.length > 0 ? project.screenshots : ['/images/og-image.svg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.name} | Dylan ADIGBLI`,
      description: project.shortDescription,
      images: project.screenshots.length > 0 ? project.screenshots : ['/images/og-image.svg'],
    },
  };
}

async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

function TechBadge({ tech, category }: { tech: string; category: Project['category'] }) {
  const categoryColors: Record<Project['category'], string> = {
    cybersecurity: 'border-accent-primary/30 text-accent-primary bg-accent-primary/10',
    outils: 'border-accent-secondary/30 text-accent-secondary bg-accent-secondary/10',
    awareness: 'border-amber-500/30 text-amber-700 dark:text-amber-400 bg-amber-500/10',
    développement: 'border-violet-500/30 text-violet-700 dark:text-violet-400 bg-violet-500/10',
  };

  return (
    <Badge variant="outline" className={cn(categoryColors[category], 'text-xs')}>
      {tech}
    </Badge>
  );
}

function ProjectIcon({ category }: { category: Project['category'] }) {
  const icons: Record<Project['category'], React.ComponentType<{ className?: string }>> = {
    cybersecurity: Shield,
    outils: Terminal,
    awareness: Users,
    développement: Code2,
  };
  const Icon = icons[category] || FolderOpen;
  return <Icon className="w-5 h-5 text-accent-primary" aria-hidden="true" />;
}

function StatusBadge({ status, label }: { status: Project['status']; label?: string }) {
  const variants: Record<Project['status'], { variant: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline'; icon: React.ComponentType<{ className?: string }>; defaultLabel: string }> = {
    production: { variant: 'success', icon: CheckCircle, defaultLabel: 'En production' },
    development: { variant: 'primary', icon: Code2, defaultLabel: 'En développement' },
    design: { variant: 'warning', icon: Lightbulb, defaultLabel: 'En conception' },
    concept: { variant: 'secondary', icon: AlertTriangle, defaultLabel: 'Conception' },
  };

  const config = variants[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="gap-1.5">
      <Icon className="w-3 h-3" aria-hidden="true" />
      {label || config.defaultLabel}
    </Badge>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allSlugs = getAllProjectSlugs();
  const currentIndex = allSlugs.indexOf(slug);
  const prevProject = currentIndex > 0 ? getProjectBySlug(allSlugs[currentIndex - 1]) : null;
  const nextProject = currentIndex < allSlugs.length - 1 ? getProjectBySlug(allSlugs[currentIndex + 1]) : null;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <Navigation />

      <article className="relative min-h-screen overflow-x-clip bg-bg-primary pt-16">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -top-36 left-[16%] h-80 w-80 rounded-full bg-accent-primary/[0.10] blur-3xl" />
          <div className="absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-accent-secondary/[0.08] blur-3xl" />
        </div>
        <div className="relative border-b border-border-color bg-bg-secondary/60 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 py-3.5 text-sm text-text-secondary hover:text-accent-primary transition-colors"
              aria-label="Retour aux projets"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span className="font-medium">Tous les projets</span>
            </Link>
          </div>
        </div>

        <main id="main-content" className="relative py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="animate-fade-in mb-10">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="card-icon flex h-9 w-9 items-center justify-center rounded-lg border border-accent-primary/25 bg-accent-primary/10">
                  <ProjectIcon category={project.category} />
                </span>
                <Badge variant="outline" size="sm">
                  {categoryLabels[project.category]}
                </Badge>
                <StatusBadge status={project.status} label={project.statusLabel} />
              </div>

              <h1 className="mb-4 text-balance font-display text-3xl font-black tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
                {project.name}
              </h1>

              <p className="max-w-3xl text-pretty text-lg leading-relaxed text-text-secondary sm:text-xl">
                {project.shortDescription}
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {project.screenshots[0] && (
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border-color bg-bg-secondary shadow-lg">
                    <Image
                      src={project.screenshots[0]}
                      alt={`Aperçu de ${project.name}`}
                      fill
                      unoptimized
                      className="logo-media object-cover"
                    />
                  </div>
                )}

                <section aria-labelledby="objectif-title" className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="card-icon w-10 h-10 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center shrink-0">
                      <Lightbulb className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                    </div>
                    <h2 id="objectif-title" className="text-2xl font-display font-bold text-text-primary">
                      Objectif & Contexte
                    </h2>
                  </div>
                  <div className="space-y-4 text-text-secondary leading-relaxed sm:pl-13">
                    <p>{project.objective}</p>
                    <p>{project.description}</p>
                  </div>
                </section>

                <Separator />

                <section aria-labelledby="stack-title" className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="card-icon w-10 h-10 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center shrink-0">
                      <Code2 className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                    </div>
                    <h2 id="stack-title" className="text-2xl font-display font-bold text-text-primary">
                      Stack Technique
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:pl-13" role="list" aria-label="Technologies utilisées">
                    {project.technologies.map((tech) => (
                      <span key={tech} role="listitem">
                        <TechBadge tech={tech} category={project.category} />
                      </span>
                    ))}
                  </div>
                </section>

                {project.highlights && project.highlights.length > 0 && (
                  <>
                    <Separator />
                    <section aria-labelledby="highlights-title" className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="card-icon w-10 h-10 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center shrink-0">
                          <CheckCircle className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                        </div>
                        <h2 id="highlights-title" className="text-2xl font-display font-bold text-text-primary">
                          Points Forts
                        </h2>
                      </div>
                      <ul className="space-y-3 sm:pl-13" role="list">
                        {project.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-3 text-text-secondary">
                            <CheckCircle className="w-5 h-5 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </>
                )}

                {project.challenges && project.challenges.length > 0 && (
                  <>
                    <Separator />
                    <section aria-labelledby="challenges-title" className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="card-icon w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                          <AlertTriangle className="w-5 h-5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                        </div>
                        <h2 id="challenges-title" className="text-2xl font-display font-bold text-text-primary">
                          Défis Relevés
                        </h2>
                      </div>
                      <ul className="space-y-3 sm:pl-13" role="list">
                        {project.challenges.map((challenge, index) => (
                          <li key={index} className="flex items-start gap-3 text-text-secondary">
                            <AlertTriangle className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </>
                )}

                {project.learnings && project.learnings.length > 0 && (
                  <>
                    <Separator />
                    <section aria-labelledby="learnings-title" className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="card-icon w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                          <Brain className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        </div>
                        <h2 id="learnings-title" className="text-2xl font-display font-bold text-text-primary">
                          Apprentissages Clés
                        </h2>
                      </div>
                      <ul className="space-y-3 sm:pl-13" role="list">
                        {project.learnings.map((learning, index) => (
                          <li key={index} className="flex items-start gap-3 text-text-secondary">
                            <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{learning}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </>
                )}
              </div>

              <div className="space-y-6">
                <Card variant="glass" className="lg:sticky lg:top-24">
                  <CardHeader className="p-5 pb-3">
                    <CardTitle className="text-base font-display">Informations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 p-5 pt-0">
                    <div className="space-y-2.5 text-[13px]">
                      <div className="flex items-center gap-3 text-text-secondary">
                        <Calendar className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
                        <time dateTime={project.startDate}>
                          {project.startDate}
                          {project.endDate
                            ? ` – ${project.endDate}`
                            : project.status === 'development'
                              ? ' – Présent'
                              : ''}
                        </time>
                      </div>
                      <div className="flex items-center gap-3 text-text-secondary">
                        <Clock className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
                        <span>{project.statusLabel}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                        Liens du projet
                      </h3>
                      <div className="flex flex-col gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-3.5 py-2.5 bg-bg-tertiary rounded-lg hover:bg-bg-card-hover hover:border-accent-primary/40 hover:translate-x-0.5 transition-all border border-border-color group text-sm"
                          >
                            <Github className="w-4 h-4 text-text-secondary group-hover:text-accent-primary transition-colors" aria-hidden="true" />
                            <span className="text-text-primary group-hover:text-accent-primary transition-colors font-medium">
                              Voir sur GitHub
                            </span>
                            <ExternalLink className="w-3.5 h-3.5 text-text-muted ml-auto group-hover:text-accent-primary transition-colors" aria-hidden="true" />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-3.5 py-2.5 bg-accent-primary/10 border border-accent-primary/30 rounded-lg hover:bg-accent-primary/20 hover:translate-x-0.5 transition-all text-sm"
                          >
                            <ExternalLink className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                            <span className="text-accent-primary font-medium">Démo en ligne</span>
                          </a>
                        )}
                        {!project.githubUrl && !project.demoUrl && (
                          <p className="text-text-muted text-xs leading-relaxed">
                            Projet déployé en contexte interne / académique (dépôt privé).
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {(prevProject || nextProject) && (
              <div className="mt-14 pt-7 border-t border-border-color">
                <h2 className="text-lg font-display font-bold text-text-primary mb-4">Autres projets</h2>
                <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
                  {prevProject && (
                    <Link
                      href={`/projects/${prevProject.slug}`}
                      className="group flex items-center gap-3.5 p-3.5 bg-bg-card border border-border-color rounded-xl hover:border-accent-primary/50 hover:bg-bg-card-hover hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_var(--accent-primary)] transition-all"
                    >
                      <ArrowLeft
                        className="w-5 h-5 text-accent-primary shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] text-text-muted">Projet précédent</p>
                        <p className="font-medium text-sm text-text-primary group-hover:text-accent-primary transition-colors truncate">
                          {prevProject.name}
                        </p>
                      </div>
                    </Link>
                  )}
                  {nextProject && (
                    <Link
                      href={`/projects/${nextProject.slug}`}
                      className="group flex items-center gap-3.5 p-3.5 bg-bg-card border border-border-color rounded-xl hover:border-accent-primary/50 hover:bg-bg-card-hover hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_var(--accent-primary)] transition-all justify-end md:col-start-2"
                    >
                      <div className="text-right min-w-0">
                        <p className="text-[11px] text-text-muted">Projet suivant</p>
                        <p className="font-medium text-sm text-text-primary group-hover:text-accent-primary transition-colors truncate">
                          {nextProject.name}
                        </p>
                      </div>
                      <ArrowLeft
                        className="w-5 h-5 text-accent-primary shrink-0 rotate-180 transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </main>
      </article>

      <Footer />
    </>
  );
}

export { generateMetadata, generateStaticParams };
