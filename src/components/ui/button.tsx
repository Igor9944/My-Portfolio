'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const buttonStyles = {
  base: 'group inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer',
  variants: {
    primary:
      'bg-gradient-to-b from-[color-mix(in_srgb,var(--accent-primary)_88%,white)] to-accent-primary text-text-inverse shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_28px_-12px_var(--accent-primary)] hover:brightness-[1.04] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_14px_34px_-10px_var(--accent-primary)] hover:-translate-y-0.5 active:translate-y-0',
    secondary:
      'bg-bg-tertiary text-text-primary border border-border-color hover:bg-bg-card-hover hover:border-accent-primary/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-primary/10',
    outline:
      'bg-white/[0.02] text-text-primary border-2 border-border-color hover:border-accent-primary hover:bg-accent-primary/10 hover:-translate-y-0.5 hover:shadow-[0_0_28px_-12px_var(--accent-primary)]',
    ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/[0.06] hover:-translate-y-0.5',
    danger:
      'bg-red-600 text-white hover:bg-red-500 active:bg-red-700 shadow-lg shadow-red-600/25 hover:-translate-y-0.5',
  },
  sizes: {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-base gap-2',
    lg: 'px-7 py-3.5 text-lg gap-2.5',
    xl: 'px-10 py-4 text-xl gap-3',
  },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={cn(
          buttonStyles.base,
          buttonStyles.variants[variant],
          buttonStyles.sizes[size],
          fullWidth && 'w-full',
          className,
        )}
        disabled={isDisabled}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!loading && leftIcon && (
          <span className="inline-flex transition-transform duration-200 group-hover:scale-110 group-active:scale-90" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <span>{children}</span>
        {!loading && rightIcon && (
          <span className="inline-flex transition-transform duration-200 group-hover:scale-110 group-active:scale-90" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
