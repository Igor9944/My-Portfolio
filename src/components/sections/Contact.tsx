'use client';

import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle, AlertCircle, MessageSquare, FileText, ExternalLink, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/toast';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';
import { useState } from 'react';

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
      className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8"
      aria-labelledby="contact-title"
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
            <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
            Me contacter
          </Badge>
          <h2 id="contact-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-text-primary">Travaillons </span>
            <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
              ensemble
            </span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {siteConfig.contactDescription}
          </p>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-8 lg:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem}>
            <Card variant="glass" className="h-full">
              <CardContent className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-text-primary mb-6">
                  Informations de contact
                </h3>
                <div className="space-y-5" role="list" aria-label="Moyens de contact">
                  {contactInfo.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-4"
                      role="listitem"
                    >
                      <div className={cn('w-11 h-11 rounded-xl border flex items-center justify-center shrink-0', item.iconBoxClass)}>
                        <item.icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-text-primary">{item.label}</span>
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
                        <p className="text-sm text-text-secondary mt-0.5 break-all">{item.value}</p>
                        <p className="text-xs text-text-tertiary mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-8" />

                <div className="space-y-4">
                  <h4 className="font-semibold text-text-primary flex items-center gap-2">
                    <FileText className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                    Disponibilités
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(siteConfig.availabilityTags ?? ['Stage', 'SOC / Blue Team', 'Support IT / Sécurité']).map((tag) => (
                      <Badge key={tag} variant="primary" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="pt-2">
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
          </motion.div>

          <motion.div variants={staggerItem}>
            <Card variant="glass">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-display">Envoyer un message</CardTitle>
                <p className="text-text-secondary text-sm mt-1">Je réponds généralement sous 24-48h</p>
              </CardHeader>
              <CardContent className="pt-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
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
                        Prénom & Nom <span className="text-accent-primary" aria-hidden="true">*</span>
                      </label>
                      <Input
                        id="name"
                        placeholder="Votre nom complet"
                        {...register('name')}
                        error={errors.name?.message}
                        leftIcon={<MessageSquare className="w-4 h-4" aria-hidden="true" />}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">
                        Email <span className="text-accent-primary" aria-hidden="true">*</span>
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        {...register('email')}
                        error={errors.email?.message}
                        leftIcon={<Mail className="w-4 h-4" aria-hidden="true" />}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-text-primary mb-1.5">
                      Sujet <span className="text-accent-primary" aria-hidden="true">*</span>
                    </label>
                    <Input
                      id="subject"
                      placeholder="Objet de votre message"
                      {...register('subject')}
                      error={errors.subject?.message}
                      leftIcon={<FileText className="w-4 h-4" aria-hidden="true" />}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1.5">
                      Message <span className="text-accent-primary" aria-hidden="true">*</span>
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

                  <p className="text-center text-xs text-text-tertiary leading-relaxed">
                    {siteConfig.privacyPolicy}
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="bordered" className="max-w-2xl mx-auto">
            <CardContent className="p-6 sm:p-8">
              <Mail className="w-8 h-8 text-accent-primary mx-auto mb-3" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">Préférez-vous un email direct ?</h3>
              <p className="text-text-secondary text-sm mb-5">
                Vous pouvez également m'écrire directement à :
              </p>
              <a
                href={`mailto:${siteConfig.email}?subject=Contact%20depuis%20le%20portfolio`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent-primary/10 border border-accent-primary/30 text-accent-primary rounded-xl font-medium hover:bg-accent-primary/20 transition-all break-all"
              >
                <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                {siteConfig.email}
              </a>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
