'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ReactiveCardProps {
  children: React.ReactNode;
  className?: string;
  /** Amplitude de l'inclinaison 3D en degrés (0 pour la désactiver). */
  intensity?: number;
  /** Zoom au survol. */
  hoverScale?: number;
}

/**
 * Carte réactive : inclinaison 3D lissée par ressorts, halo lumineux qui suit le
 * curseur (variables CSS --mx / --my), liseré d'accent et petit rebond au clic.
 * L'accent provient de --project-accent (sinon --accent-primary).
 * Désactivée si prefers-reduced-motion.
 */
export function ReactiveCard({ children, className, intensity = 6, hoverScale = 1.02 }: ReactiveCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 300, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 300, damping: 24, mass: 0.5 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const tilt = intensity;

    rotateXRaw.set(((rect.height / 2 - y) / Math.max(1, rect.height / 2)) * tilt);
    rotateYRaw.set(((x - rect.width / 2) / Math.max(1, rect.width / 2)) * tilt);

    cardRef.current.style.setProperty('--mx', `${x}px`);
    cardRef.current.style.setProperty('--my', `${y}px`);
  };

  const reset = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--mx', '-999px');
      cardRef.current.style.setProperty('--my', '-999px');
    }
  };

  return (
    <div className={cn('reactive-card group/reactive relative h-full', className)} data-interactive>
      <motion.div
        ref={cardRef}
        className="relative h-full [transform-style:preserve-3d]"
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        whileHover={prefersReducedMotion ? undefined : { scale: hoverScale }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.45 }}
      >
        <div className="relative h-full">{children}</div>
        {/* Halo radial qui suit le curseur */}
        <div
          className="reactive-glow pointer-events-none absolute inset-0 z-10 rounded-xl opacity-0 transition-opacity duration-300 group-focus-within/reactive:opacity-100 group-hover/reactive:opacity-100"
          aria-hidden="true"
        />
        {/* Liseré lumineux d'accent */}
        <span
          className="reactive-beam pointer-events-none absolute -top-px left-5 right-5 z-20 h-px rounded-full opacity-0 transition-opacity duration-500 group-focus-within/reactive:opacity-90 group-hover/reactive:opacity-90"
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}
