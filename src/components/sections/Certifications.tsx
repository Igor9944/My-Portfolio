'use client';

import { motion, AnimatePresence } from 'motion/react';
import { Award, ExternalLink, CheckCircle, ChevronLeft, ChevronRight, X, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { formatDate } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<(typeof siteConfig.certifications)[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const certifications = siteConfig.certifications;

  const openCert = useCallback(
    (cert: (typeof certifications)[0]) => {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      setSelectedCert(cert);
      setCurrentIndex(certifications.findIndex((c) => c.id === cert.id));
      document.body.style.overflow = 'hidden';
    },
    [certifications],
  );

  const closeCert = useCallback(() => {
    setSelectedCert(null);
    document.body.style.overflow = '';
    lastFocusedRef.current?.focus();
  }, []);

  useEffect(() => {
    if (selectedCert) {
      closeButtonRef.current?.focus();
    }
  }, [selectedCert]);

  const navigateCert = useCallback(
    (direction: number) => {
      setCurrentIndex((prev) => {
        const next = (prev + direction + certifications.length) % certifications.length;
        setSelectedCert(certifications[next]);
        return next;
      });
    },
    [certifications],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCert) return;
      if (e.key === 'Escape') closeCert();
      if (e.key === 'ArrowLeft') navigateCert(-1);
      if (e.key === 'ArrowRight') navigateCert(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert, closeCert, navigateCert]);

  return (
    <>
      <section
        id="certifications"
        className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
        aria-labelledby="certifications-title"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            id="certifications-title"
            index="07"
            badge={
              <Badge variant="outline" size="lg">
                <Award className="w-4 h-4 mr-2" aria-hidden="true" />
                Certifications &amp; Formations
              </Badge>
            }
            title="Mes Certifications"
            highlight="Certifications"
            description={siteConfig.certificationsDescription}
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="holo-frame grid sm:grid-cols-2 lg:grid-cols-3 gap-6 rounded-2xl p-4"
            role="list"
            aria-label="Liste des certifications"
          >
            {certifications.map((cert) => (
              <motion.div key={cert.id} variants={staggerItem} role="listitem">
                <article className="group h-full">
                  <Card
                    variant="glass"
                    padding="none"
                    className="h-full overflow-hidden transition-all duration-300 hover:border-accent-primary/50 hover:shadow-[0_22px_48px_-24px_var(--accent-primary)] hover:-translate-y-1.5 flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => openCert(cert)}
                      aria-label={`Voir le certificat ${cert.name}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-bg-tertiary p-4 flex items-center justify-center border-b border-border-color/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-inset"
                    >
                      {cert.image ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={cert.image}
                            alt={`${cert.name} - Certificat`}
                            fill
                            unoptimized
                            className="object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-text-tertiary">
                          <Shield className="w-12 h-12" aria-hidden="true" />
                          <span className="text-sm">{cert.provider}</span>
                        </div>
                      )}
                      <div
                        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        aria-hidden="true"
                      >
                        <Badge variant="default" size="sm" className="bg-bg-primary/85 backdrop-blur-sm">
                          <ExternalLink className="w-3 h-3" />
                        </Badge>
                      </div>
                    </button>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <Badge variant="primary" size="sm">
                          <CheckCircle className="w-3 h-3 mr-1" aria-hidden="true" />
                          Validé
                        </Badge>
                        <span className="text-xs font-mono text-text-tertiary">{formatDate(cert.date)}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary mb-1 group-hover:text-accent-primary transition-colors">
                        <button
                          type="button"
                          onClick={() => openCert(cert)}
                          className="text-left hover:text-accent-primary transition-colors cursor-pointer"
                        >
                          {cert.name}
                        </button>
                      </h3>
                      <p className="text-xs font-medium text-text-tertiary mb-3">{cert.provider}</p>
                      <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">{cert.description}</p>
                      <div className="flex flex-wrap gap-1.5" aria-label="Compétences validées">
                        {cert.skills.slice(0, 4).map((skill) => (
                          <Badge key={skill} variant="outline" size="sm" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {cert.skills.length > 4 && (
                          <Badge variant="outline" size="sm" className="text-xs">
                            +{cert.skills.length - 4}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </article>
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
              <CardContent className="p-6">
                <Award className="w-8 h-8 text-accent-primary mx-auto mb-3" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-text-primary mb-2">Cisco Networking Academy</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  Les certificats ci-dessus ont été obtenus via Cisco Networking Academy, référence mondiale en
                  formation réseaux et cybersécurité.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Cybersécurité', 'Réseaux', 'Python', 'Packet Tracer', 'IT Essentials'].map((skill) => (
                    <Badge key={skill} variant="primary" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {siteConfig.linkedinCertifications.length > 0 && (
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
            >
              <Card variant="bordered" className="max-w-4xl mx-auto">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl border border-accent-secondary/30 bg-accent-secondary/10 flex items-center justify-center shrink-0">
                      <Shield className="w-5 h-5 text-accent-secondary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">
                        Certifications &amp; parcours visibles sur LinkedIn
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        Parcours complémentaires en cybersécurité, réseaux, IA et développement — intitulés repris
                        tels quels, sans date ni organisme émetteur lorsqu’ils ne sont pas confirmés.
                      </p>
                    </div>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5" role="list">
                    {siteConfig.linkedinCertifications.map((title) => (
                      <li key={title} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <CheckCircle className="w-4 h-4 text-accent-secondary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={closeCert}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-bg-secondary rounded-2xl border border-border-color shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-bg-secondary/95 backdrop-blur-sm border-b border-border-color">
                <span className="text-xs font-mono text-text-tertiary">
                  Certificat {currentIndex + 1} / {certifications.length}
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigateCert(-1)}
                    className="rounded-full w-9 h-9 p-0"
                    aria-label="Certificat précédent"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigateCert(1)}
                    className="rounded-full w-9 h-9 p-0"
                    aria-label="Certificat suivant"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </Button>
                  <Button
                    ref={closeButtonRef}
                    variant="ghost"
                    size="sm"
                    onClick={closeCert}
                    className="rounded-full w-9 h-9 p-0 ml-1"
                    aria-label="Fermer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 bg-bg-tertiary flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-border-color">
                  {selectedCert.image ? (
                    <Image
                      src={selectedCert.image}
                      alt={`${selectedCert.name} - Certificat complet`}
                      width={800}
                      height={600}
                      unoptimized
                      className="max-w-full max-h-[360px] w-auto h-auto object-contain rounded-lg"
                    />
                  ) : (
                    <div className="text-center text-text-tertiary py-12">
                      <Shield className="w-20 h-20 mx-auto mb-3" aria-hidden="true" />
                      <p className="text-base">{selectedCert.provider}</p>
                    </div>
                  )}
                </div>

                <div className="flex-1 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="primary" size="sm">
                      <CheckCircle className="w-3 h-3 mr-1" aria-hidden="true" />
                      Certificat validé
                    </Badge>
                    <span className="text-xs font-mono text-text-tertiary">{formatDate(selectedCert.date)}</span>
                  </div>

                  <h2 id="cert-modal-title" className="text-2xl font-display font-bold text-text-primary mb-1">
                    {selectedCert.name}
                  </h2>
                  <p className="text-sm text-text-secondary mb-6">{selectedCert.provider}</p>

                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-text-primary mb-2">Description</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{selectedCert.description}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-text-primary mb-3">Compétences validées</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCert.skills.map((skill) => (
                        <Badge key={skill} variant="primary" size="sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
