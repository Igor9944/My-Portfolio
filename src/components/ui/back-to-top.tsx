'use client';

import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Retour en haut de page"
      className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] py-1.5 pl-4 pr-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:text-accent-primary hover:shadow-[0_0_22px_-10px_var(--accent-primary)] active:scale-95"
    >
      <span>Haut de page</span>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-primary/15 text-accent-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-active:translate-y-0.5">
        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}
