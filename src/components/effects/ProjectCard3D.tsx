'use client';

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ProjectCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function ProjectCard3D({
  children,
  className,
  intensity = 8,
}: ProjectCard3DProps) {
  const [hovered, setHovered] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((centerY - y) / centerY) * intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className={cn('relative group', className)}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              rotateX: tilt.x,
              rotateY: tilt.y,
              scale: hovered ? 1.015 : 1,
            }
      }
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      <div
        className="absolute inset-0 bg-gradient-to-t from-accent-primary/15 via-transparent to-transparent rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
}
