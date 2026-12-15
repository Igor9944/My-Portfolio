'use client';

import { motion } from 'motion/react';
import { Globe, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';

const levelStyles: Record<string, string> = {
  Courant: 'bg-accent-primary/15 text-accent-primary border-accent-primary/30',
  'Intermédiaire technique': 'bg-accent-secondary/15 text-accent-secondary border-accent-secondary/30',
  'Langue maternelle': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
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
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4" size="lg">
            <Globe className="w-4 h-4 mr-2" aria-hidden="true" />
            Langues
          </Badge>
          <h2 id="langues-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-text-primary">Langues parlées</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Mes langues de travail et de communication au quotidien.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {langues.map((lang) => (
            <motion.div key={lang.name} variants={staggerItem}>
              <Card variant="glass" className="h-full overflow-hidden hover:border-accent-primary/35 transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 bg-accent-primary/10 border border-accent-primary/25">
                    <Globe className="w-7 h-7 text-accent-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">{lang.name}</h3>
                  <Badge
                    variant="outline"
                    className={cn(levelStyles[lang.level] || 'border-border-color text-text-secondary')}
                    size="md"
                  >
                    {lang.level}
                  </Badge>
                  <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                    {lang.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="bordered" className="max-w-2xl mx-auto">
            <CardContent className="p-6 sm:p-8">
              <MessageCircle className="w-7 h-7 text-accent-secondary mx-auto mb-3" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Disponible pour échanger
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Communiquez avec moi en français, anglais ou éwé selon vos préférences.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
