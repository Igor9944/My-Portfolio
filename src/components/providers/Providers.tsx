'use client';

import { ThemeProvider } from './ThemeProvider';
import { ToastProvider } from '@/components/ui/toast';
import { ThreeProvider } from '@/components/effects/ThreeProvider';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <ThreeProvider>
        <ToastProvider>
          {children}
        </ToastProvider>
      </ThreeProvider>
    </ThemeProvider>
  );
}