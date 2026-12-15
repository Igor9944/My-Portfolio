'use client';

import { motion } from 'motion/react';
import { GraduationCap, BookOpen, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/config';
import { staggerContainer, staggerItem } from '@/lib/animations';

export function Formation() {
  const { title, subtitle, items } = siteConfig.formation;

  return (
    <section
      id="formation"
      className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
      aria-labelledby="formation-title"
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
            <GraduationCap className="w-4 h-4 mr-2" aria-hidden="true" />
            Formation académique
          </Badge>
          <h2 id="formation-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-text-primary">{title}</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="space-y-8 max-w-4xl mx-auto"
        >
          {items.map((item, index) => (
            <motion.div key={index} variants={staggerItem}>
              <Card variant="glass" className="overflow-hidden hover:border-accent-primary/35 transition-all duration-300">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <Badge variant="primary" size="sm" dot>
                          {item.status}
                        </Badge>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text-tertiary">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-text-tertiary">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-text-primary mb-1">{item.institution}</h3>
                      <p className="text-base text-accent-primary font-medium mb-1">{item.degree}</p>
                      <p className="text-sm text-text-secondary mb-4">{item.field}</p>
                      <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-accent-primary/10 border border-accent-primary/25 flex items-center justify-center shrink-0">
                      <BookOpen className="w-7 h-7 text-accent-primary" aria-hidden="true" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
