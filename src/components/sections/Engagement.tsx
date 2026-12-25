'use client';

import { motion } from 'motion/react';
import { Users, Award, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ReactiveCard } from '@/components/ui/reactive-card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { staggerContainer, staggerItem } from '@/lib/animations';
import type { CSSProperties } from 'react';

export function Engagement() {
  const { title, subtitle, description, items } = siteConfig.engagement;

  return (
    <section
      id="engagement"
      className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-bg-secondary/60"
      aria-labelledby="engagement-title"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="engagement-title"
          index="05"
          badge={
            <Badge variant="outline" size="lg">
              <Users className="w-4 h-4 mr-2" aria-hidden="true" />
              {subtitle}
            </Badge>
          }
          title={title}
          description={description}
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
              style={{ '--project-accent': index % 2 === 0 ? '#00d47e' : '#00b8d4' } as CSSProperties}
              className="h-full"
            >
              <ReactiveCard intensity={4}>
                <Card variant="glass" className="h-full">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                      <div className="card-icon w-10 h-10 rounded-lg bg-accent-primary/10 border border-accent-primary/25 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <Badge variant="primary" size="sm">
                            {item.role}
                          </Badge>
                          <span className="inline-flex items-center gap-1.5 text-xs text-text-tertiary">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-text-tertiary">
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            {item.location}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-text-primary mb-2 leading-snug">{item.organization}</h3>
                        <p className="text-sm text-text-secondary leading-relaxed mb-3.5">{item.description}</p>
                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-accent-secondary" aria-hidden="true" />
                            Actions &amp; Impact
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-[13px] text-text-secondary leading-relaxed" role="list">
                            {item.highlights.map((highlight, hIndex) => (
                              <li key={hIndex} className="flex items-start gap-2.5">
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-accent-secondary shrink-0 mt-1.5"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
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
