'use client';

import { motion } from 'motion/react';
import { Users, Award, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SectionHeading } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { staggerContainer, staggerItem } from '@/lib/animations';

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
          className="space-y-8 max-w-4xl mx-auto"
        >
          {items.map((item, index) => (
            <motion.div key={index} variants={staggerItem}>
              <Card
                variant="glass"
                className="overflow-hidden hover:border-accent-primary/35 transition-all duration-300"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-accent-primary/10 border border-accent-primary/25 flex items-center justify-center shrink-0">
                      <Users className="w-6 h-6 text-accent-primary" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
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
                      <h3 className="text-xl font-bold text-text-primary mb-3">{item.organization}</h3>
                      <p className="text-text-secondary leading-relaxed mb-5">{item.description}</p>
                      <div className="space-y-2.5">
                        <h4 className="text-sm font-semibold text-text-primary flex items-center gap-2">
                          <Award className="w-4 h-4 text-accent-secondary" aria-hidden="true" />
                          Actions & Impact
                        </h4>
                        <ul className="space-y-2 text-sm text-text-secondary leading-relaxed" role="list">
                          {item.highlights.map((highlight, hIndex) => (
                            <li key={hIndex} className="flex items-start gap-3">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-accent-secondary shrink-0 mt-2"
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
