'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, RotateCcw, Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TerminalLine {
  id: string;
  text: string;
  type: 'command' | 'output' | 'prompt' | 'error' | 'success';
  delay?: number;
}

const defaultLines: TerminalLine[] = [
  { id: '1', text: 'whoami', type: 'command', delay: 200 },
  { id: '2', text: 'dylan-adigbli · SOC / Blue Team', type: 'output', delay: 180 },
  { id: '3', text: 'cat /etc/profile.d/mission.txt', type: 'command', delay: 450 },
  { id: '4', text: 'ESGIS-Togo | Licence 3 Réseaux & Cybersécurité', type: 'output', delay: 180 },
  { id: '5', text: 'nmap -sV --top-ports 3 192.168.1.10', type: 'command', delay: 450 },
  { id: '6', text: '22/tcp open ssh  |  80/tcp open http  |  443/tcp open https', type: 'output', delay: 220 },
  { id: '7', text: 'systemctl is-active wazuh-agent', type: 'command', delay: 450 },
  { id: '8', text: 'active (monitoring & threat detection)', type: 'success', delay: 220 },
  { id: '9', text: 'echo "Always learning. Always defending."', type: 'command', delay: 450 },
  { id: '10', text: 'Always learning. Always defending.', type: 'success', delay: 200 },
];

interface TerminalDecoratorProps {
  className?: string;
  lines?: TerminalLine[];
  autoStart?: boolean;
  loop?: boolean;
  typingSpeed?: number;
  width?: string;
  height?: string;
}

export function TerminalDecorator({
  className,
  lines = defaultLines,
  autoStart = true,
  loop = true,
  typingSpeed = 28,
  width = '100%',
  height = '300px',
}: TerminalDecoratorProps) {
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [runId, setRunId] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef<boolean>(false);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!autoStart) return;

    if (prefersReducedMotion) {
      setVisibleLines(lines);
      setIsTyping(false);
      return;
    }

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timerId = setTimeout(resolve, ms);
      });

    const waitWhilePaused = async () => {
      while (pausedRef.current && !cancelled) {
        await sleep(120);
      }
    };

    const runSequence = async () => {
      setVisibleLines([]);

      for (const line of lines) {
        if (cancelled) return;
        await waitWhilePaused();
        if (cancelled) return;

        if (line.delay) {
          await sleep(line.delay);
        }
        if (cancelled) return;

        if (line.type === 'command') {
          setIsTyping(true);
          setVisibleLines(prev => [...prev, { ...line, text: '' }]);
          for (let i = 1; i <= line.text.length; i++) {
            if (cancelled) return;
            await waitWhilePaused();
            if (cancelled) return;
            const slice = line.text.slice(0, i);
            setVisibleLines(prev => {
              const copy = [...prev];
              if (copy.length > 0) {
                copy[copy.length - 1] = { ...line, text: slice };
              }
              return copy;
            });
            await sleep(typingSpeed);
          }
          setIsTyping(false);
        } else {
          setVisibleLines(prev => [...prev, line]);
        }
      }

      if (loop && !cancelled) {
        await sleep(3200);
        if (!cancelled) {
          setRunId(prev => prev + 1);
        }
      }
    };

    runSequence();

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [autoStart, lines, loop, typingSpeed, prefersReducedMotion, runId]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [visibleLines.length]);

  const typeStyles: Record<string, string> = {
    command: 'text-text-primary',
    output: 'text-text-secondary',
    prompt: 'text-accent-secondary',
    error: 'text-red-500 dark:text-red-400',
    success: 'text-accent-primary',
  };

  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden rounded-xl border border-border-color bg-bg-secondary/95 backdrop-blur-md',
        'font-mono text-xs sm:text-sm',
        className
      )}
      style={{ width, height }}
      role="region"
      aria-label="Terminal SOC interactif"
    >
      <div className="flex items-center gap-2 px-3 py-2 bg-bg-tertiary border-b border-border-color shrink-0">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <span className="flex-1 text-center text-xs text-text-secondary font-mono truncate">
          dylan@esgis:~
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsPaused(prev => !prev)}
            className="p-1 rounded text-text-secondary hover:text-text-primary hover:bg-bg-card transition-colors cursor-pointer"
            aria-label={isPaused ? 'Reprendre le terminal' : 'Mettre en pause le terminal'}
            title={isPaused ? 'Reprendre' : 'Pause'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPaused(false);
              setRunId(prev => prev + 1);
            }}
            className="p-1 rounded text-text-secondary hover:text-accent-primary hover:bg-bg-card transition-colors cursor-pointer"
            aria-label="Relancer le terminal"
            title="Relancer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={bodyRef} className="flex-1 overflow-y-auto p-4 space-y-1.5 text-left">
        <AnimatePresence initial={false}>
          {visibleLines.map((line, index) => (
            <motion.div
              key={`${runId}-${line.id}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
              className={cn('flex items-start gap-2 leading-relaxed', typeStyles[line.type])}
            >
              {line.type === 'command' && (
                <span className="text-accent-primary font-semibold shrink-0" aria-hidden="true">
                  $
                </span>
              )}
              {line.type === 'success' && (
                <span className="text-accent-primary shrink-0" aria-hidden="true">✓</span>
              )}
              {line.type === 'error' && (
                <span className="text-red-500 shrink-0" aria-hidden="true">✗</span>
              )}
              <span className="whitespace-pre-wrap break-words flex-1">
                {line.text}
                {isTyping && index === visibleLines.length - 1 && (
                  <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-accent-primary animate-pulse" aria-hidden="true" />
                )}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="px-3 py-1.5 bg-bg-tertiary border-t border-border-color text-[11px] text-text-secondary flex items-center gap-2 shrink-0">
        <Terminal className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
        <span className="truncate">Simulation SOC · Blue Team</span>
        <span className="ml-auto flex items-center gap-1.5 shrink-0">
          <span
            className={cn(
              'w-2 h-2 rounded-full',
              isPaused ? 'bg-amber-400' : isTyping ? 'bg-accent-primary animate-pulse' : 'bg-emerald-500'
            )}
            aria-hidden="true"
          />
          {isPaused ? 'Pause' : isTyping ? 'Exécution' : 'Actif'}
        </span>
      </div>
    </div>
  );
}

export function MiniTerminal({ className }: { className?: string }) {
  const miniLines: TerminalLine[] = [
    { id: '1', text: 'whoami', type: 'command', delay: 0 },
    { id: '2', text: 'dylan-adigbli', type: 'output', delay: 200 },
    { id: '3', text: 'echo "Blue Team | SOC Analyst"', type: 'command', delay: 500 },
    { id: '4', text: 'Blue Team | SOC Analyst', type: 'success', delay: 200 },
  ];

  return <TerminalDecorator lines={miniLines} height="180px" className={className} typingSpeed={20} />;
}
