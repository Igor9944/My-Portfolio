'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" aria-label="Chargement du thème" disabled>
        <span className="w-5 h-5" />
      </Button>
    );
  }

  const currentTheme = resolvedTheme || theme;

  return (
    <Tooltip content="Changer de thème" side="bottom" delay={300}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          if (currentTheme === 'dark') setTheme('light');
          else if (currentTheme === 'light') setTheme('dark');
          else setTheme('system');
        }}
        aria-label={`Thème actuel : ${currentTheme === 'dark' ? 'sombre' : currentTheme === 'light' ? 'clair' : 'système'}. Cliquer pour changer.`}
        className="relative"
      >
        <motion.div
          className="relative w-5 h-5"
          animate={{ rotate: currentTheme === 'dark' ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Sun className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-amber-400',
            currentTheme === 'light' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          )} aria-hidden="true" />
          <Moon className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-blue-400',
            currentTheme === 'dark' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          )} aria-hidden="true" />
          <Monitor className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary',
            currentTheme === 'system' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          )} aria-hidden="true" />
        </motion.div>
      </Button>
    </Tooltip>
  );
}