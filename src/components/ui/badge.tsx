'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  dotColor?: string;
}

const badgeStyles = {
  base: 'inline-flex items-center gap-1.5 font-mono font-semibold uppercase tracking-[0.14em] rounded-md border transition-colors',
  variants: {
    default: 'bg-white/[0.05] text-text-secondary border-white/[0.1]',
    primary: 'bg-accent-primary/15 text-accent-primary border-accent-primary/40',
    secondary: 'bg-accent-secondary/15 text-accent-secondary border-accent-secondary/40',
    success: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/35',
    warning: 'bg-amber-500/12 text-amber-300 border-amber-400/35',
    danger: 'bg-red-500/14 text-red-300 border-red-400/40',
    outline: 'bg-white/[0.03] text-text-secondary border-white/[0.14] backdrop-blur-sm',
  },
  sizes: {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-[11px]',
    lg: 'px-3.5 py-1.5 text-xs',
  },
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', dot = false, dotColor, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeStyles.base, badgeStyles.variants[variant], badgeStyles.sizes[size], className)}
        {...props}
      >
        {dot && (
          <span
            className={cn('w-1.5 h-1.5 rounded-full', size === 'sm' && 'w-1 h-1', size === 'lg' && 'w-2 h-2')}
            style={{ backgroundColor: dotColor || 'currentColor' }}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  },
);

Badge.displayName = 'Badge';
