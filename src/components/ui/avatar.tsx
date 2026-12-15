'use client';

import { forwardRef, type HTMLAttributes, isValidElement, cloneElement, type ReactElement } from 'react';
import Image from 'next/image';
import { cn, getInitials } from '@/lib/utils';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square';
  status?: 'online' | 'offline' | 'busy' | 'away';
  statusPosition?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

const sizeStyles = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-24 h-24 text-2xl',
};

const statusSizeStyles = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
  xl: 'w-4 h-4',
  '2xl': 'w-5 h-5',
};

const statusColors = {
  online: 'bg-accent-primary',
  offline: 'bg-text-secondary',
  busy: 'bg-red-500',
  away: 'bg-amber-500',
};

const statusPositions = {
  'bottom-right': 'bottom-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'top-right': 'top-0 right-0',
  'top-left': 'top-0 left-0',
};

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      className,
      src,
      alt,
      name,
      size = 'md',
      shape = 'circle',
      status,
      statusPosition = 'bottom-right',
      children,
      ...props
    },
    ref
  ) => {
    const showStatus = status && status !== 'offline';
    const initials = name ? getInitials(name) : '?';

    return (
      <div
        ref={ref}
        className={cn(
          'relative inline-flex shrink-0 overflow-hidden',
          sizeStyles[size],
          shape === 'circle' ? 'rounded-full' : 'rounded-xl',
          'bg-bg-tertiary border border-border-color',
          className
        )}
        {...props}
      >
        {children ? (
          children
        ) : src ? (
          <Image
            src={src}
            alt={alt || name || 'Avatar'}
            fill
            unoptimized
            className="object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center font-medium text-text-secondary bg-gradient-to-br from-bg-tertiary to-bg-secondary"
            aria-label={name || 'Avatar'}
          >
            {initials}
          </div>
        )}
        {showStatus && (
          <>
            <span
              className={cn(
                'absolute rounded-full border-2 border-bg-primary',
                statusSizeStyles[size],
                statusColors[status],
                statusPositions[statusPosition]
              )}
              aria-hidden="true"
            />
            <span className="sr-only">
              Statut : {status === 'online' ? 'disponible' : status}
            </span>
          </>
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number;
  size?: AvatarProps['size'];
  overlap?: number;
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, max = 5, size = 'md', overlap: _overlap = 8, children, ...props }, ref) => {
    const childArray = Array.isArray(children) ? children : [children];
    const visibleChildren = childArray.slice(0, max);
    const remainingCount = childArray.length - max;

    return (
      <div
        ref={ref}
        className={cn('flex -space-x-2', className)}
        {...props}
      >
        {visibleChildren.map((child, index) =>
          isValidElement(child) ? (
            cloneElement(child as ReactElement<AvatarProps>, {
              key: child.key || index,
              size,
              className: cn(
                (child.props as AvatarProps).className,
                'ring-2 ring-bg-primary',
                index === visibleChildren.length - 1 && remainingCount > 0 && 'z-10'
              ),
            })
          ) : (
            <span key={index}>{child}</span>
          )
        )}
        {remainingCount > 0 && (
          <div
            className={cn(
              'flex items-center justify-center font-medium text-text-secondary bg-bg-tertiary border-2 border-bg-primary',
              sizeStyles[size],
              'rounded-full'
            )}
            aria-label={`${remainingCount} autres personnes`}
          >
            +{remainingCount}
          </div>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = 'AvatarGroup';