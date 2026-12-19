'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ProjectCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Carte à inclinaison 3D contrôlée.
 * - perspective sur le conteneur, tilt lissé par spring (sans re-rendu React) ;
 * - halo radial suivant le curseur via variables CSS (--mx / --my) ;
 * - trait lumineux d'accent (--project-accent) au survol ;
 * - désactivé en prefers-reduced-motion.
 */
export function ProjectCard3D({ children, className, intensity = 8 }: ProjectCard3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateXRaw.set(((centerY - y) / centerY) * intensity);
    rotateYRaw.set(((x - centerX) / centerX) * intensity);

    // Suivi du curseur pour le halo (mise à jour directe du DOM, sans re-rendu).
    cardRef.current.style.setProperty('--mx', `${x}px`);
    cardRef.current.style.setProperty('--my', `${y}px`);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    if (cardRef.current) {
      cardRef.current.style.setProperty('--mx', '-999px');
      cardRef.current.style.setProperty('--my', '-999px');
    }
  };

  return (
    <div className={cn('relative group h-full', className)} style={{ perspective: 1200 }} data-interactive>
      <motion.div
        ref={cardRef}
        className="h-full"
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        {/* Halo radial qui suit le curseur */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--project-accent, var(--accent-primary)) 15%, transparent), transparent 65%)',
          }}
          aria-hidden="true"
        />
        {/* Trait lumineux d'identité projet */}
        <span
          className="absolute -top-px left-6 right-6 h-px rounded-full bg-gradient-to-r from-transparent via-[var(--project-accent,var(--accent-primary))] to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-500"
          aria-hidden="true"
        />
        {/* Voile supérieur au survol */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--project-accent,var(--accent-primary))_12%,transparent)] via-transparent to-transparent rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  );
}
