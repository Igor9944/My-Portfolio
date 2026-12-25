'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated' | 'bordered';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const cardStyles = {
  base: 'premium-card group relative overflow-hidden rounded-xl transition-all duration-300',
  variants: {
    default:
      'bg-gradient-to-b from-white/[0.05] to-white/[0.015] border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_18px_40px_-28px_rgba(0,0,0,0.9)]',
    glass:
      'bg-[#0b1219]/85 border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.055),0_18px_44px_-26px_rgba(0,0,0,0.9)]',
    elevated:
      'bg-gradient-to-b from-white/[0.065] to-white/[0.02] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_28px_60px_-30px_rgba(0,0,0,0.95)]',
    bordered: 'bg-white/[0.025] border border-white/[0.1]',
  },
  padding: {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  },
  hover:
    'hover:border-accent-primary/45 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_0_44px_-22px_var(--accent-primary),0_22px_50px_-28px_rgba(0,0,0,0.9)] hover:-translate-y-0.5',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'md', hover = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          cardStyles.base,
          cardStyles.variants[variant],
          cardStyles.padding[padding],
          hover && cardStyles.hover,
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  ),
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h3 ref={ref} className={cn('text-xl font-semibold text-text-primary', className)} {...props}>
      {children}
    </h3>
  ),
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => (
    <p ref={ref} className={cn('mt-1 text-text-secondary text-sm', className)} {...props}>
      {children}
    </p>
  ),
);
CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props}>
      {children}
    </div>
  ),
);
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('mt-4 flex items-center gap-3', className)} {...props}>
      {children}
    </div>
  ),
);
CardFooter.displayName = 'CardFooter';
