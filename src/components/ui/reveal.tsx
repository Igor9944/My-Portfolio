'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

/**
 * Primitives de révélation partagées.
 * - `Reveal` : apparition au scroll (direction + délai).
 * - `MaskText` : révélation mot à mot sous un masque.
 * - `DrawLine` : ligne décorative qui se dessine.
 * - `SectionHeading` : en-tête de section cohérent (badge, titre, ligne, chapô).
 * - `Parallax` : profondeur liée au défilement (transform uniquement).
 * - `StaggerGroup` / `StaggerItem` : cascade d'éléments.
 *
 * En `prefers-reduced-motion`, tout est rendu statiquement et lisible
 * immédiatement (aucune animation, aucun contenu masqué).
 */

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

const directionOffsets: Record<RevealDirection, { x?: number; y?: number }> = {
  up: { y: 28 },
  down: { y: -24 },
  left: { x: -32 },
  right: { x: 32 },
  none: {},
};

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  amount = 0.25,
  once = true,
  className,
  style,
}: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, ...directionOffsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

interface MaskTextProps {
  text: string;
  className?: string;
  /** Classes appliquées à chaque mot (ex : dégradé de texte). */
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
}

/**
 * Révèle un texte mot à mot : chaque mot glisse sous un masque.
 * Les fins de mot restent lisibles (padding bas intégré au masque).
 */
export function MaskText({ text, className, wordClassName, delay = 0, stagger = 0.055, amount = 0.5 }: MaskTextProps) {
  const reduced = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  if (reduced) {
    return <span className={cn(className, wordClassName)}>{text}</span>;
  }

  return (
    <motion.span
      className={cn('inline-block', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, visible: {} }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
          aria-hidden="true"
        >
          <motion.span
            className={cn('inline-block', wordClassName)}
            variants={{
              hidden: { y: '125%' },
              visible: {
                y: '0%',
                transition: {
                  duration: 0.7,
                  ease: EASE_OUT_EXPO,
                  delay: delay + index * stagger,
                },
              },
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */

interface DrawLineProps {
  className?: string;
  delay?: number;
  origin?: 'center' | 'left';
}

export function DrawLine({ className, delay = 0, origin = 'center' }: DrawLineProps) {
  const reduced = useReducedMotion();

  const baseClass = cn(
    'h-px bg-gradient-to-r from-accent-primary/80 via-accent-secondary/55 to-transparent',
    className,
  );

  if (reduced) {
    return <div className={baseClass} aria-hidden="true" />;
  }

  return (
    <motion.div
      className={baseClass}
      style={{ transformOrigin: origin }}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
      aria-hidden="true"
    />
  );
}

/* ------------------------------------------------------------------ */

interface SectionHeadingProps {
  id: string;
  badge: ReactNode;
  title: string;
  highlight?: string;
  description?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
  /** Largeur / alignement du bloc de description (défaut : max-w-2xl). */
  descriptionClassName?: string;
  /** Index éditorial de la section (« 01 », « 02 »…) affiché en kicker mono */
  index?: string;
}

/**
 * En-tête de section premium : kicker (index mono + badge) → titre
 * display masqué → ligne qui se dessine → chapô resserré.
 * Chaque élément possède son propre décalage pour une révélation séquencée.
 */
export function SectionHeading({
  id,
  badge,
  title,
  highlight,
  description,
  align = 'center',
  className,
  descriptionClassName,
  index,
}: SectionHeadingProps) {
  const reduced = useReducedMotion();
  const centered = align === 'center';

  const lineClass = centered ? 'w-32 sm:w-44 mx-auto mt-5 mb-6' : 'w-32 sm:w-44 mt-5 mb-6';

  const gradientWords = 'bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent';

  const kicker = (
    <div className={cn('mb-4 flex flex-wrap items-center gap-3', centered && 'justify-center')}>
      {index && <span className="section-index">{index}</span>}
      {index && (
        <span className="h-px w-10 bg-gradient-to-r from-accent-primary/70 to-transparent" aria-hidden="true" />
      )}
      <span className="inline-flex">{badge}</span>
    </div>
  );

  const titleContent = (() => {
    if (!highlight) return <MaskText text={title} delay={0.08} />;
    const idx = title.indexOf(highlight);
    const before = idx === -1 ? title : title.slice(0, idx);
    return (
      <>
        {before.trim().length > 0 && (
          <>
            <MaskText text={before.trim()} delay={0.08} />{' '}
          </>
        )}
        <MaskText text={highlight} delay={0.2} wordClassName={gradientWords} />
      </>
    );
  })();

  const plainTitle = highlight && !title.includes(highlight) ? `${title} ${highlight}` : title;

  if (reduced) {
    return (
      <div className={cn('mb-14', centered ? 'text-center' : 'text-left', className)}>
        {kicker}
        <h2
          id={id}
          className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-black tracking-tight mb-0 text-balance text-text-primary"
        >
          {plainTitle}
        </h2>
        <div
          className={cn(
            'h-px bg-gradient-to-r from-accent-primary/80 via-accent-secondary/55 to-transparent',
            lineClass,
          )}
          aria-hidden="true"
        />
        {description && (
          <div
            className={cn(
              'text-pretty text-base sm:text-lg text-text-secondary/90 max-w-2xl leading-relaxed',
              centered && 'mx-auto',
              descriptionClassName,
            )}
          >
            {description}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn('mb-14', centered ? 'text-center' : 'text-left', className)}>
      <Reveal direction="up" delay={0} duration={0.5} amount={0.4}>
        {kicker}
      </Reveal>

      <h2
        id={id}
        className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-black tracking-tight mb-0 text-balance text-text-primary"
      >
        {titleContent}
      </h2>

      <DrawLine className={lineClass} delay={0.35} origin={centered ? 'center' : 'left'} />

      {description && (
        <Reveal
          direction="up"
          delay={0.45}
          duration={0.6}
          amount={0.4}
          className={cn(
            'text-pretty text-base sm:text-lg text-text-secondary/90 max-w-2xl leading-relaxed',
            centered && 'mx-auto',
            descriptionClassName,
          )}
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

interface ParallaxProps {
  children: ReactNode;
  /** Amplitude du déplacement en px (de -speed à +speed sur tout le passage). */
  speed?: number;
  className?: string;
}

export function Parallax({ children, speed = 50, className }: ParallaxProps) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  if (reduced) {
    return (
      <div ref={containerRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={containerRef} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  amount?: number;
  stagger?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className,
  amount = 0.15,
  stagger = 0.1,
  delayChildren = 0.05,
}: StaggerGroupProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren } },
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function StaggerItem({ children, className, delay = 0 }: StaggerItemProps) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, delay, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
