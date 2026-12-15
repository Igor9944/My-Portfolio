'use client';

import {
  forwardRef,
  type HTMLAttributes,
  useState,
  useRef,
  useEffect,
  type ReactNode,
  isValidElement,
  cloneElement,
  type ReactElement,
  createContext,
  useContext,
} from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  delay?: number;
  gap?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export interface TooltipProviderProps {
  children: ReactNode;
  delayDuration?: number;
  skipDelayDuration?: number;
}

export interface TooltipTriggerProps extends HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

type TooltipConflictingProps =
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onDragEnter'
  | 'onDragLeave'
  | 'onDragOver'
  | 'onDrop'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration'
  | 'onTransitionStart'
  | 'onTransitionEnd';

export interface TooltipContentProps extends Omit<HTMLAttributes<HTMLDivElement>, TooltipConflictingProps> {
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  alignOffset?: number;
}

interface TooltipContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  delayDuration: number;
  skipDelayDuration: number;
}

const TooltipContext = createContext<TooltipContextValue | null>(null);

const sideStyles = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

const alignStyles = {
  start: {
    top: 'left-0 -translate-x-0',
    bottom: 'left-0 -translate-x-0',
    left: 'top-0 -translate-y-0',
    right: 'top-0 -translate-y-0',
  },
  center: {
    top: 'left-1/2 -translate-x-1/2',
    bottom: 'left-1/2 -translate-x-1/2',
    left: 'top-1/2 -translate-y-1/2',
    right: 'top-1/2 -translate-y-1/2',
  },
  end: {
    top: 'right-0 -translate-x-0',
    bottom: 'right-0 -translate-x-0',
    left: 'bottom-0 -translate-y-0',
    right: 'bottom-0 -translate-y-0',
  },
};

const arrowStyles = {
  top: 'bottom-[-4px] left-1/2 -translate-x-1/2 rotate-45',
  bottom: 'top-[-4px] left-1/2 -translate-x-1/2 rotate-45',
  left: 'right-[-4px] top-1/2 -translate-y-1/2 rotate-45',
  right: 'left-[-4px] top-1/2 -translate-y-1/2 rotate-45',
};

export function TooltipProvider({
  children,
  delayDuration = 200,
  skipDelayDuration = 300,
}: TooltipProviderProps) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onOpenChange = (value: boolean) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (value) {
      timeoutRef.current = setTimeout(() => setOpen(true), delayDuration);
    } else {
      setOpen(false);
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <TooltipContext.Provider value={{ open, onOpenChange, delayDuration, skipDelayDuration }}>
      {children}
    </TooltipContext.Provider>
  );
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      className,
      content,
      children,
      side = 'top',
      align = 'center',
      delay = 200,
      gap = 8,
      open: controlledOpen,
      onOpenChange,
      ...props
    },
    ref
  ) => {
    const context = useContext(TooltipContext);
    const isControlled = controlledOpen !== undefined;
    const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
    const open = isControlled ? controlledOpen : (context?.open ?? uncontrolledOpen);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showTooltip = () => {
      const setOpen = isControlled ? (onOpenChange as (open: boolean) => void) : setUncontrolledOpen;
      const delayDuration = context?.delayDuration ?? delay;
      if (delayDuration > 0) {
        timeoutRef.current = setTimeout(() => setOpen(true), delayDuration);
      } else {
        setOpen(true);
      }
    };

    const hideTooltip = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      const setOpen = isControlled ? (onOpenChange as (open: boolean) => void) : setUncontrolledOpen;
      setOpen(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Tab') {
        hideTooltip();
      }
    };

    useEffect(() => {
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }, []);

    const child = Array.isArray(children) ? children[0] : children;
    const isChildElement = isValidElement(child);

    return (
      <div
        ref={ref}
        className={cn('relative inline-flex', className)}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {isChildElement ? cloneElement(child as ReactElement, {
          'aria-describedby': open ? 'tooltip-content' : undefined,
        } as Record<string, unknown>) : child}
        <AnimatePresence>
          {open && (
            <motion.div
              id="tooltip-content"
              role="tooltip"
              className={cn(
                'absolute z-50 px-3 py-2 text-xs font-medium text-text-primary',
                'bg-bg-tertiary border border-border-color rounded-lg shadow-xl',
                'whitespace-nowrap pointer-events-none',
                sideStyles[side],
                alignStyles[align][side]
              )}
              style={{ gap: `${gap}px` }}
              initial={{ opacity: 0, scale: 0.9, y: side === 'top' ? 4 : side === 'bottom' ? -4 : 0, x: side === 'left' ? 4 : side === 'right' ? -4 : 0 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: side === 'top' ? 4 : side === 'bottom' ? -4 : 0, x: side === 'left' ? 4 : side === 'right' ? -4 : 0 }}
              transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {content}
              <div
                className={cn(
                  'absolute w-2 h-2 bg-bg-tertiary border border-border-color rotate-45',
                  arrowStyles[side]
                )}
                aria-hidden="true"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Tooltip.displayName = 'Tooltip';

type ChildProps = Record<string, unknown>;

export const TooltipTrigger = forwardRef<HTMLDivElement, TooltipTriggerProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const context = useContext(TooltipContext);
    const child = Array.isArray(children) ? children[0] : children;
    const isChildElement = isValidElement(child);

    if (asChild && isChildElement) {
      const childElement = child as ReactElement<ChildProps>;
      const childProps = childElement.props as ChildProps;

      return cloneElement(childElement, {
        ref,
        onMouseEnter: (e: React.MouseEvent<Element>) => {
          context?.onOpenChange?.(true);
          if (typeof childProps.onMouseEnter === 'function') {
            childProps.onMouseEnter(e);
          }
        },
        onMouseLeave: (e: React.MouseEvent<Element>) => {
          context?.onOpenChange?.(false);
          if (typeof childProps.onMouseLeave === 'function') {
            childProps.onMouseLeave(e);
          }
        },
        onFocus: (e: React.FocusEvent<Element>) => {
          context?.onOpenChange?.(true);
          if (typeof childProps.onFocus === 'function') {
            childProps.onFocus(e);
          }
        },
        onBlur: (e: React.FocusEvent<Element>) => {
          context?.onOpenChange?.(false);
          if (typeof childProps.onBlur === 'function') {
            childProps.onBlur(e);
          }
        },
        onKeyDown: (e: React.KeyboardEvent<Element>) => {
          if (e.key === 'Escape' || e.key === 'Tab') {
            context?.onOpenChange?.(false);
          }
          if (typeof childProps.onKeyDown === 'function') {
            childProps.onKeyDown(e);
          }
        },
        'aria-describedby': context?.open ? 'tooltip-content' : undefined,
        ...props,
      });
    }

    return (
      <div
        ref={ref}
        className={cn('inline-flex', className)}
        onMouseEnter={() => context?.onOpenChange?.(true)}
        onMouseLeave={() => context?.onOpenChange?.(false)}
        onFocus={() => context?.onOpenChange?.(true)}
        onBlur={() => context?.onOpenChange?.(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' || e.key === 'Tab') {
            context?.onOpenChange?.(false);
          }
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TooltipTrigger.displayName = 'TooltipTrigger';

export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  (
    {
      className,
      children,
      side = 'top',
      align = 'center',
      sideOffset = 8,
      alignOffset = 0,
      ...props
    },
    ref
  ) => {
    const context = useContext(TooltipContext);

    if (!context?.open) return null;

    return (
      <motion.div
        ref={ref}
        id="tooltip-content"
        role="tooltip"
        className={cn(
          'absolute z-50 px-3 py-2 text-xs font-medium text-text-primary',
          'bg-bg-tertiary border border-border-color rounded-lg shadow-xl',
          'whitespace-nowrap pointer-events-none',
          sideStyles[side],
          alignStyles[align][side],
          className
        )}
        style={{ margin: `${sideOffset}px`, transform: `translate(${alignOffset}px, 0)` }}
        initial={{ opacity: 0, scale: 0.9, y: side === 'top' ? 4 : side === 'bottom' ? -4 : 0, x: side === 'left' ? 4 : side === 'right' ? -4 : 0 }}
        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: side === 'top' ? 4 : side === 'bottom' ? -4 : 0, x: side === 'left' ? 4 : side === 'right' ? -4 : 0 }}
        transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
        {...props}
      >
        {children}
        <div
          className={cn(
            'absolute w-2 h-2 bg-bg-tertiary border border-border-color rotate-45',
            arrowStyles[side]
          )}
          aria-hidden="true"
        />
      </motion.div>
    );
  }
);

TooltipContent.displayName = 'TooltipContent';