'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface GridBackgroundProps {
  className?: string;
  color?: string;
  opacity?: number;
  speed?: number;
  density?: number;
}

export function GridBackground({
  className,
  color = 'var(--accent-primary)',
  opacity = 0.15,
  speed = 0.3,
  density = 40,
}: GridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let offset = 0;
    let isVisible = true;
    let resolvedColor = color;

    const resolveColor = () => {
      const match = color.match(/^var\((--[^)]+)\)$/);
      if (match) {
        const computed = getComputedStyle(document.documentElement)
          .getPropertyValue(match[1])
          .trim();
        resolvedColor = computed || '#00d47e';
      } else {
        resolvedColor = color;
      }
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = rect.width;
      height = rect.height;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const draw = () => {
      if (!ctx || !isVisible) return;

      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = resolvedColor;
      ctx.globalAlpha = opacity;
      ctx.lineWidth = 1;

      const spacing = density;

      ctx.beginPath();
      for (let x = -offset; x < width; x += spacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = -offset; y < height; y += spacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      if (!prefersReducedMotion && isVisible) {
        offset = (offset + speed * 0.5) % spacing;
        animationRef.current = requestAnimationFrame(draw);
      }
    };

    const handleResize = () => {
      resolveColor();
      resize();
      draw();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible && !prefersReducedMotion) {
          animationRef.current = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      resolveColor();
      if (!isVisible) return;
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    });

    window.addEventListener('resize', handleResize);
    resolveColor();
    resize();
    if (!prefersReducedMotion) {
      animationRef.current = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      themeObserver.disconnect();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [color, opacity, speed, density, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={cn('absolute inset-0 w-full h-full pointer-events-none', className)}
      aria-hidden="true"
    />
  );
}

interface GridBackground3DProps {
  className?: string;
  color?: string;
  opacity?: number;
  perspective?: number;
}

export function GridBackground3D({
  className,
  color = 'var(--accent-primary)',
  opacity = 0.1,
  perspective = 500,
}: GridBackground3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = rect.width;
      height = rect.height;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const project = (x: number, y: number, z: number) => {
      const scale = perspective / (perspective + z);
      return {
        x: width / 2 + (x * scale),
        y: height / 2 + (y * scale),
        scale,
      };
    };

    const draw = () => {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = color;
      ctx.globalAlpha = opacity;
      ctx.lineWidth = 1;

      const gridSize = 20;
      const spacing = 40;
      const waveAmplitude = 30;
      const waveFrequency = 0.02;

      time += 0.003;

      ctx.beginPath();

      for (let i = -gridSize; i <= gridSize; i++) {
        for (let j = -gridSize; j <= gridSize; j++) {
          const x = i * spacing;
          const y = j * spacing;
          const z = Math.sin(time + x * waveFrequency + y * waveFrequency) * waveAmplitude;

          const p1 = project(x, y, z);
          const p2 = project(x + spacing, y, Math.sin(time + (x + spacing) * waveFrequency + y * waveFrequency) * waveAmplitude);
          const p3 = project(x, y + spacing, Math.sin(time + x * waveFrequency + (y + spacing) * waveFrequency) * waveAmplitude);

          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);

          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p3.x, p3.y);
        }
      }

      ctx.stroke();

      if (!prefersReducedMotion) {
        animationRef.current = requestAnimationFrame(draw);
      }
    };

    const handleResize = () => {
      resize();
      draw();
    };

    window.addEventListener('resize', handleResize);
    resize();
    if (!prefersReducedMotion) {
      animationRef.current = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [color, opacity, perspective, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={cn('absolute inset-0 w-full h-full pointer-events-none', className)}
      aria-hidden="true"
    />
  );
}