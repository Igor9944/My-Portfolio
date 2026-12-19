'use client';

import dynamic from 'next/dynamic';

/**
 * Chargement différé de la scène SOC : le bundle three.js/R3F est
 * découpé hors du JS critique — l'identité et les projets (HTML) ne
 * sont jamais bloqués. Le fond visuel (.soc-backdrop) est rendu par
 * le serveur dans page.tsx, donc visible avant même l'hydratation.
 */
const SocScene = dynamic(() => import('@/components/soc/SocScene').then((mod) => mod.SocScene), { ssr: false });

export function SocSceneLazy() {
  return <SocScene />;
}
