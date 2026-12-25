'use client';

import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  FileText,
  ExternalLink,
  Download,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ReactiveCard } from '@/components/ui/reactive-card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/toast';
import { SectionHeading, Reveal } from '@/components/ui/reveal';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';
import { useState } from 'react';
import type { CSSProperties } from 'react';

export function Contact() {
  const { addToast } = useToast();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('submitting');
    setSubmitMessage('');
    setFallbackMailto(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus('success');
        setSubmitMessage(result.message || 'Message envoyé avec succès !');
        addToast({
          type: 'success',
          title: 'Message envoyé',
          message: 'Je vous répondrai dans les plus brefs délais.',
        });
        reset();
      } else {
        setSubmitStatus('error');
        setSubmitMessage(result.message || 'Une erreur est survenue. Veuillez réessayer.');
        if (typeof result.fallback === 'string') {
          setFallbackMailto(result.fallback);
        }
        addToast({
          type: 'error',
          title: 'Envoi impossible',
          message: result.message || 'Veuillez utiliser le lien email direct.',
        });
      }
    } catch {
      setSubmitStatus('error');
      setSubmitMessage('Erreur de connexion. Veuillez réessayer ou me contacter directement par email.');
      addToast({
        type: 'error',
        title: 'Erreur de connexion',
        message: 'Impossible de joindre le serveur.',
      });
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      description: 'Réponse sous 24-48h',
      iconBoxClass: 'bg-accent-primary/10 border-accent-primary/25 text-accent-primary',
    },
    {
      icon: Phone,
      label: 'Téléphone',
      value: siteConfig.phone1,
      href: `tel:${siteConfig.phone1.replace(/\s+/g, '')}`,
      description: `Ligne directe (alt. ${siteConfig.phone2})`,
      iconBoxClass: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400',
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: siteConfig.contact.location,
      href: null,
      description: 'À la recherche d’un stage en cybersécurité ou Support IT / Sécurité',
      iconBoxClass: 'bg-accent-secondary/10 border-accent-secondary/25 text-accent-secondary',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/dylan-adigbli',
      href: siteConfig.social.linkedin,
      description: 'Réseau & opportunités',
      iconBoxClass: 'bg-blue-500/10 border-blue-500/25 text-blue-600 dark:text-blue-400',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/Igor9944',
      href: siteConfig.social.github,
      description: 'Repos publics & outils cybersécurité',
      iconBoxClass: 'bg-violet-500/10 border-violet-500/25 text-violet-600 dark:text-violet-400',
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
      aria-labelledby="contact-title"
    >
      {/* Fond vivant mais discret : halos en dérive lente */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="orb-drift-a absolute -top-24 left-[15%] w-72 h-72 rounded-full bg-accent-primary/[0.07] blur-3xl" />
        <div className="orb-drift-b absolute bottom-0 right-[10%] w-80 h-80 rounded-full bg-accent-secondary/[0.06] blur-3xl" />
        <div className="orb-drift-a absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-violet-500/[0.04] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl relative">
        {/* Halo derrière le titre */}
        <div
          className="halo-breathe pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[28rem] h-40 rounded-full bg-accent-primary/[0.08] blur-3xl"
          aria-hidden="true"
        />

        <SectionHeading
          id="contact-title"
          index="09"
          badge={
            <Badge variant="outline" size="lg">
              <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
              Me contacter
            </Badge>
          }
          title="Travaillons ensemble"
          highlight="ensemble"
          description={siteConfig.contactDescription}
        />

        {/* Panneau final — transition lumineuse de clôture (scène 7) */}
        <Reveal direction="up" delay={0.12}>
          <p className="soc-closing-glow mx-auto mt-8 mb-2 max-w-3xl rounded-2xl border border-cyan-400/25 bg-[#071018]/85 px-6 py-5 text-center">
            <span className="font-display text-lg font-black tracking-[0.08em] text-transparent sm:text-2xl bg-gradient-to-r from-cyan-300 via-emerald-200 to-cyan-300 bg-clip-text">
              LET&apos;S BUILD A MORE SECURE DIGITAL WORLD.
            </span>
            <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              GitHub · LinkedIn · Email · CV
            </span>
          </p>
        </Reveal>

        <motion.div
          className="grid lg:grid-cols-2 gap-6 lg:gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem} style={{ '--project-accent': '#00d47e' } as CSSProperties}>
            <ReactiveCard intensity={3}>
              <Card variant="glass" className="h-full">
                <CardContent className="p-5 sm:p-7">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary mb-5">
                    Informations de contact
                  </h3>
                  <div className="space-y-4" role="list" aria-label="Moyens de contact">
                    {contactInfo.map((item) => (
                      <div key={item.label} className="flex items-start gap-3.5" role="listitem">
                        <div
                          className={cn(
                            'card-icon w-10 h-10 rounded-lg border flex items-center justify-center shrink-0',
                            item.iconBoxClass,
                          )}
                        >
                          <item.icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-text-primary text-sm">{item.label}</span>
                            {item.href && (
                              <a
                                href={item.href}
                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="inline-flex items-center gap-1 text-xs font-medium text-accent-primary hover:underline"
                              >
                                Ouvrir
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                          <p className="text-[13px] text-text-secondary mt-0.5 break-all">{item.value}</p>
                          <p className="text-xs text-text-tertiary mt-0.5">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-text-primary flex items-center gap-2">
                      <FileText className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                      Disponibilités
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {(siteConfig.availabilityTags ?? ['Stage', 'SOC / Blue Team', 'Support IT / Sécurité']).map(
                        (tag) => (
                          <Badge key={tag} variant="primary" size="sm">
                            {tag}
                          </Badge>
                        ),
                      )}
                    </div>
                    <div className="pt-1.5">
                      <a
                        href={siteConfig.hero.ctaSecondary.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-accent-primary hover:underline underline-offset-4"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>Télécharger mon CV (PDF)</span>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ReactiveCard>
          </motion.div>

          <motion.div variants={staggerItem}>
            <Card variant="glass" className="h-full">
              <CardHeader className="p-5 pb-3">
                <CardTitle className="text-xl sm:text-2xl font-display">Envoyer un message</CardTitle>
                <p className="text-text-secondary text-sm mt-1">Je réponds généralement sous 24-48h</p>
              </CardHeader>
              <CardContent className="px-5 pb-5 pt-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only"
                    {...register('honeypot')}
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1.5">
                        Prénom & Nom{' '}
                        <span className="text-accent-primary" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <Input
                        id="name"
                        placeholder="Votre nom complet"
                        autoComplete="name"
                        {...register('name')}
                        error={errors.name?.message}
                        leftIcon={<MessageSquare className="w-4 h-4" aria-hidden="true" />}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">
                        Email{' '}
                        <span className="text-accent-primary" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        autoComplete="email"
                        {...register('email')}
                        error={errors.email?.message}
                        leftIcon={<Mail className="w-4 h-4" aria-hidden="true" />}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-text-primary mb-1.5">
                      Sujet{' '}
                      <span className="text-accent-primary" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <Input
                      id="subject"
                      placeholder="Objet de votre message"
                      autoComplete="off"
                      {...register('subject')}
                      error={errors.subject?.message}
                      leftIcon={<FileText className="w-4 h-4" aria-hidden="true" />}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1.5">
                      Message{' '}
                      <span className="text-accent-primary" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Décrivez votre projet, votre opportunité ou votre question..."
                      rows={5}
                      {...register('message')}
                      error={errors.message?.message}
                      disabled={isSubmitting}
                    />
                    <p className="text-xs text-text-tertiary mt-1 text-right">Minimum 20 caractères</p>
                  </div>

                  {submitStatus === 'success' && (
                    <div
                      className="flex items-center gap-3 p-4 rounded-lg bg-accent-primary/10 border border-accent-primary/30"
                      role="status"
                      aria-live="polite"
                    >
                      <CheckCircle className="w-5 h-5 text-accent-primary shrink-0" aria-hidden="true" />
                      <p className="text-text-primary text-sm">{submitMessage}</p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div
                      className="flex flex-col gap-2 p-4 rounded-lg bg-red-500/10 border border-red-500/30"
                      role="alert"
                      aria-live="assertive"
                    >
                      <div className="flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400 shrink-0" aria-hidden="true" />
                        <p className="text-text-primary text-sm">{submitMessage}</p>
                      </div>
                      {fallbackMailto && (
                        <a
                          href={fallbackMailto}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary hover:underline ml-8"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          Envoyer via votre client email
                        </a>
                      )}
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                    loading={isSubmitting}
                    leftIcon={<Send className="w-5 h-5" aria-hidden="true" />}
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </Button>

                  <p className="text-center text-xs text-text-tertiary leading-relaxed">{siteConfig.privacyPolicy}</p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <Reveal direction="up" className="mt-10 text-center">
          <div style={{ '--project-accent': '#00b8d4' } as CSSProperties} className="max-w-xl mx-auto">
            <ReactiveCard intensity={5}>
              <Card variant="bordered">
                <CardContent className="p-4 sm:p-5">
                  <Mail className="w-6 h-6 text-accent-primary mx-auto mb-2" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-text-primary mb-1.5">
                    Préférez-vous un email direct ?
                  </h3>
                  <p className="text-text-secondary text-xs sm:text-sm mb-4">
                    Vous pouvez également m'écrire directement à :
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}?subject=Contact%20depuis%20le%20portfolio`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-primary/10 border border-accent-primary/30 text-accent-primary rounded-xl text-sm font-medium hover:bg-accent-primary/20 hover:-translate-y-0.5 hover:shadow-[0_0_32px_-12px_var(--accent-primary)] transition-all break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                </CardContent>
              </Card>
            </ReactiveCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
