'use client';

import { useEffect, useRef } from 'react';
import { socState } from '@/lib/soc/soc-state';

/**
 * HUD discret (bas droite, desktop) : scène SOC courante, barre de
 * progression et pourcentage. Mis à jour en rAF sans re-rendu React.
 */

const SCENES = [
  'ENTRÉE SOC',
  'BRIEFING',
  'MONITORING RÉSEAU',
  'THREAT INTELLIGENCE',
  'ZONE PROJETS',
  'EXPÉRIENCE',
  'CERTIFICATIONS',
  'CONTACT',
];

export function SocHud() {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    let lastLabel = '';
    let lastPct = -1;
    let lastAlert = false;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const sf = Math.min(SCENES.length - 1, Math.max(0, socState.sceneFloat));
      const idx = Math.min(SCENES.length - 1, Math.floor(sf + 0.5));
      const label = SCENES[idx];
      if (labelRef.current && label !== lastLabel) {
        labelRef.current.textContent = label;
        lastLabel = label;
      }
      const pct = Math.round(socState.progress * 100);
      if (pctRef.current && pct !== lastPct) {
        pctRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
        lastPct = pct;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${socState.progress.toFixed(4)})`;
      }
      const alert = socState.alert > 0.55;
      if (rootRef.current && alert !== lastAlert) {
        rootRef.current.dataset.alert = alert ? 'true' : 'false';
        lastAlert = alert;
      }
      // le HUD s'efface à l'approche de la section contact (formulaire)
      if (rootRef.current) {
        const op = socState.sceneFloat > 6.25 || socState.modalOpen ? '0' : '1';
        if (rootRef.current.style.opacity !== op) rootRef.current.style.opacity = op;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={rootRef} className="soc-hud" data-alert="false" aria-hidden="true">
      <span className="soc-hud-dot" />
      <span className="soc-hud-code">SOC-07</span>
      <span className="soc-hud-sep">//</span>
      <span ref={labelRef} className="soc-hud-label">
        ENTRÉE SOC
      </span>
      <span className="soc-hud-bar">
        <span ref={barRef} className="soc-hud-bar-fill" />
      </span>
      <span ref={pctRef} className="soc-hud-pct">
        00%
      </span>
    </div>
  );
}
