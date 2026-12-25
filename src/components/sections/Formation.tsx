'use client';

import { motion } from 'motion/react';
import { GraduationCap, BookOpen, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ReactiveCard } from '@/components/ui/reactive-card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { staggerContainer, staggerItem } from '@/lib/animations';
import type { CSSProperties } from 'react';

export function Formation() {
  const { title, subtitle, items } = siteConfig.formation;

  return (
    <section id="formation" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8" aria-labelledby="formation-title">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="formation-title"
          index="06"
          badge={
            <Badge variant="outline" size="lg">
              <GraduationCap className="w-4 h-4 mr-2" aria-hidden="true" />
              Formation académique
            </Badge>
          }
          title={title}
          description={subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="space-y-5 max-w-3xl mx-auto"
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              style={{ '--project-accent': '#00b8d4' } as CSSProperties}
              className="h-full"
            >
              <ReactiveCard intensity={4}>
                <Card variant="glass" className="h-full">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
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
                        <h3 className="text-lg font-bold text-text-primary mb-0.5 leading-snug">{item.institution}</h3>
                        <p className="text-sm sm:text-base text-accent-primary font-medium mb-0.5">{item.degree}</p>
                        <p className="text-xs sm:text-sm text-text-secondary mb-3">{item.field}</p>
                        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{item.description}</p>
                      </div>
                      <div className="card-icon w-11 h-11 rounded-lg bg-accent-primary/10 border border-accent-primary/25 flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ReactiveCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
