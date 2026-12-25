import Link from 'next/link';
import { ArrowLeft, FolderKanban, ShieldAlert } from 'lucide-react';

export const metadata = {
  title: 'Page introuvable',
};

export default function NotFound() {
  return (
    <>
      <div className="soc-backdrop" aria-hidden />
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-20 sm:px-6">
        <div className="w-full max-w-xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden />
            Erreur 404
          </span>

          <p
            className="mt-8 font-display text-[5.5rem] leading-none font-black tracking-tight text-transparent sm:text-[7rem]"
            style={{
              backgroundImage: 'linear-gradient(120deg, #22d3ee 0%, #34e39a 55%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
            aria-hidden
          >
            404
          </p>

          <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-text-primary sm:text-4xl">
            Page introuvable
          </h1>

          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-text-secondary">
            Cette page n’existe pas ou a été déplacée. Revenez à l’accueil pour explorer le portfolio et ses
            projets.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[color-mix(in_srgb,var(--accent-primary)_88%,white)] to-accent-primary px-6 py-3 text-sm font-semibold text-text-inverse shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_28px_-12px_var(--accent-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Retour à l’accueil
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-border-color bg-white/[0.02] px-6 py-3 text-sm font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary hover:bg-accent-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
            >
              <FolderKanban className="h-4 w-4" aria-hidden />
              Voir les projets
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
