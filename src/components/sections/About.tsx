'use client';

import { motion } from 'motion/react';
import { Shield, GraduationCap, Target, Code2, Network, Layers, BookOpen, Lightbulb, MapPin, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';

const statStyles = [
  { icon: Shield, color: 'text-accent-primary', bg: 'bg-accent-primary/10 border-accent-primary/20' },
  { icon: GraduationCap, color: 'text-accent-secondary', bg: 'bg-accent-secondary/10 border-accent-secondary/20' },
  { icon: Target, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  { icon: Lightbulb, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
];

const focusAreas = [
  {
    icon: Shield,
    title: 'SOC & Blue Team',
    description: 'Surveillance, détection et réponse aux incidents de sécurité',
    iconClass: 'text-accent-primary bg-accent-primary/10 border-accent-primary/20',
  },
  {
    icon: Network,
    title: 'Analyse Réseau & Logs',
    description: 'Scapy, filtres BPF, Nmap et analyse de journaux',
    iconClass: 'text-accent-secondary bg-accent-secondary/10 border-accent-secondary/20',
  },
  {
    icon: Code2,
    title: 'Automatisation & Scripting',
    description: 'Python, Bash, outils de sécurité personnalisés',
    iconClass: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
  {
    icon: Layers,
    title: 'Infrastructure & Systèmes',
    description: 'TCP/IP, administration Linux et Windows Server, support utilisateur',
    iconClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    icon: BookOpen,
    title: 'Veille & Apprentissage Continu',
    description: 'Certifications Cisco Networking Academy et Threat Intelligence',
    iconClass: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
  {
    icon: GraduationCap,
    title: 'Formation & Partage',
    description: 'Animation communautaire, leadership étudiant et partage de connaissances',
    iconClass: 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4" size="lg">
            <Shield className="w-4 h-4 mr-2" aria-hidden="true" />
            À propos de moi
          </Badge>
          <h2 id="about-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-text-primary">Qui suis-je ? </span>
            <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
              Parcours & Vision
            </span>
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {siteConfig.about.description.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-16 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem} className="lg:col-span-5">
            <Card variant="glass" className="overflow-hidden border-border-color">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-5">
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
                  <h3 className="font-display text-xl font-bold text-text-primary">
                    {siteConfig.hero.name}
                  </h3>
                  <p className="text-sm font-medium text-accent-primary mt-1">
                    {siteConfig.title}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-text-tertiary mt-2">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{siteConfig.location}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border-color space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-accent-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-text-primary">{siteConfig.about.education.institution}</p>
                      <p className="text-xs text-text-secondary">
                        {siteConfig.about.education.degree} · {siteConfig.about.education.period}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {siteConfig.availability}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={staggerItem} className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {siteConfig.about.education.institution}
                </h3>
                <p className="text-text-secondary">
                  {siteConfig.about.education.degree} — {siteConfig.about.education.field}
                </p>
                <p className="text-sm text-text-tertiary mt-1">
                  {siteConfig.about.education.period} · {siteConfig.about.education.location}
                </p>
              </div>

              <div className="pt-6 border-t border-border-color">
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Orientation professionnelle
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {siteConfig.about.orientation}
                </p>
              </div>

              <div className="pt-6 border-t border-border-color">
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  Ce qui me motive
                </h3>
                <ul className="space-y-2.5 text-text-secondary">
                  {siteConfig.about.motivations.map((motivation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span
                        className="w-2 h-2 rounded-full bg-accent-primary shrink-0 mt-2"
                        aria-hidden="true"
                      />
                      <span>{motivation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {siteConfig.about.stats.map((stat, index) => {
            const style = statStyles[index % statStyles.length];
            const Icon = style.icon;
            return (
              <motion.div key={stat.label} variants={staggerItem}>
                <Card variant="glass" className="h-full transition-all duration-300 hover:border-accent-primary/40">
                  <CardContent className="p-6">
                    <div className={cn('w-10 h-10 rounded-xl border flex items-center justify-center mb-4', style.bg)}>
                      <Icon className={cn('w-5 h-5', style.color)} aria-hidden="true" />
                    </div>
                    <div className="font-display text-3xl lg:text-4xl font-bold text-text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-display text-2xl font-bold text-text-primary text-center mb-10">
            Domaines d'expertise & Focus
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {focusAreas.map((area) => (
              <Card
                key={area.title}
                variant="bordered"
                className="h-full group transition-all duration-300 hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={cn('w-11 h-11 rounded-xl border flex items-center justify-center shrink-0', area.iconClass)}>
                      <area.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary mb-1">{area.title}</h4>
                      <p className="text-sm text-text-secondary leading-relaxed">{area.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
