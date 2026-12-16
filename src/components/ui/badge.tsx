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
  base: 'inline-flex items-center gap-1.5 font-medium rounded-full transition-colors',
  variants: {
    default: 'bg-bg-tertiary text-text-primary border border-border-color',
    primary: 'bg-accent-primary text-text-inverse border border-accent-primary',
    secondary: 'bg-accent-secondary text-text-inverse border border-accent-secondary',
    success: 'bg-emerald-500 text-slate-950 border border-emerald-500',
    warning: 'bg-amber-500 text-slate-950 border border-amber-500',
    danger: 'bg-red-500 text-slate-950 border border-red-500',
    outline: 'bg-transparent text-text-secondary border border-border-color',
  },
  sizes: {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  },
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      dot = false,
      dotColor,
      children,
      ...props
    },
    ref
  ) => {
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
  }
);

Badge.displayName = 'Badge';