'use client';

import { useEffect, useState, useRef } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReduced;
}

export function useReducedMotionValue<T>(reducedValue: T, normalValue: T): T {
  const prefersReduced = useReducedMotion();
  return prefersReduced ? reducedValue : normalValue;
}

interface MotionProps {
  initial?: Record<string, unknown>;
  animate?: Record<string, unknown>;
  transition?: Record<string, unknown>;
}

export function useMotionProps(
  normalProps: MotionProps,
  reducedProps: MotionProps = { initial: {}, animate: {}, transition: { duration: 0 } }
): MotionProps {
  const prefersReduced = useReducedMotion();
  return prefersReduced ? reducedProps : normalProps;
}

export function useAnimationFrame(callback: (time: number) => void): void {
  const prefersReduced = useReducedMotion();
  const requestRef = useRef<number | undefined>(undefined);
  const previousTimeRef = useRef<number | undefined>(undefined);

  const animate = (time: number) => {
    if (previousTimeRef.current !== undefined) {
      const deltaTime = time - previousTimeRef.current;
      callback(deltaTime);
    }
    previousTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (!prefersReduced) {
      requestRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [prefersReduced, callback]);
}