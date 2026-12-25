'use client';

import { motion } from 'motion/react';
import { Globe, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ReactiveCard } from '@/components/ui/reactive-card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import type { CSSProperties } from 'react';

const levelStyles: Record<string, string> = {
  Courant: 'bg-accent-primary/15 text-accent-primary border-accent-primary/30',
  'Intermédiaire technique': 'bg-accent-secondary/15 text-accent-secondary border-accent-secondary/30',
  'Langue maternelle': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
};

const levelAccents: Record<string, string> = {
  Courant: '#00d47e',
  'Intermédiaire technique': '#00b8d4',
  'Langue maternelle': '#34d399',
};

export function Langues() {
  const langues = siteConfig.langues;

  return (
    <section
      id="langues"
      className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-bg-secondary/60"
      aria-labelledby="langues-title"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="langues-title"
          index="08"
          badge={
            <Badge variant="outline" size="lg">
              <Globe className="w-4 h-4 mr-2" aria-hidden="true" />
              Langues
            </Badge>
          }
          title="Langues parlées"
          description="Mes langues de travail et de communication au quotidien."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto"
        >
          {langues.map((lang) => (
            <motion.div
              key={lang.name}
              variants={staggerItem}
              style={{ '--project-accent': levelAccents[lang.level] || '#00d47e' } as CSSProperties}
              className="h-full"
            >
              <ReactiveCard intensity={6}>
                <Card variant="glass" className="h-full">
                  <CardContent className="p-5 text-center flex flex-col items-center">
                    <div
                      className="card-icon w-11 h-11 rounded-full flex items-center justify-center mb-3 border"
                      style={{
                        color: 'var(--project-accent)',
                        backgroundColor: 'color-mix(in srgb, var(--project-accent) 12%, transparent)',
                        borderColor: 'color-mix(in srgb, var(--project-accent) 30%, transparent)',
                      }}
                    >
                      <Globe className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold tracking-tight text-text-primary mb-2">
                      {lang.name}
                    </h3>
                    <Badge
                      variant="outline"
                      className={cn(
                        'whitespace-nowrap tracking-[0.1em]',
                        levelStyles[lang.level] || 'border-border-color text-text-secondary',
                      )}
                      size="sm"
                    >
                      {lang.level}
                    </Badge>
                    <p className="mt-3 text-xs sm:text-[13px] text-text-secondary leading-relaxed">{lang.description}</p>
                  </CardContent>
                </Card>
              </ReactiveCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="bordered" className="max-w-xl mx-auto">
            <CardContent className="p-4 sm:p-5">
              <MessageCircle className="w-6 h-6 text-accent-secondary mx-auto mb-2" aria-hidden="true" />
              <h3 className="text-base font-semibold text-text-primary mb-1.5">Disponible pour échanger</h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                Communiquez avec moi en français, anglais ou éwé selon vos préférences.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
