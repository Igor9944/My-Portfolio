'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'dashed' | 'dotted' | 'gradient';
  length?: 'full' | 'auto';
}

const separatorStyles = {
  base: 'bg-border-color',
  variants: {
    default: '',
    dashed: 'border-t border-dashed',
    dotted: 'border-t border-dotted',
    gradient: 'bg-gradient-to-r from-transparent via-accent-primary to-transparent',
  },
  orientations: {
    horizontal: 'w-full h-px',
    vertical: 'h-full w-px',
  },
  lengths: {
    full: '',
    auto: 'max-w-fit',
  },
};

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  (
    {
      className,
      orientation = 'horizontal',
      variant = 'default',
      length = 'full',
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={cn(
          separatorStyles.base,
          separatorStyles.variants[variant],
          separatorStyles.orientations[orientation],
          separatorStyles.lengths[length],
          className
        )}
        {...props}
      />
    );
  }
);

Separator.displayName = 'Separator';