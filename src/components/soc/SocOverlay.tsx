'use client';

import { useCallback, useEffect, useState } from 'react';
import { SOC_SCREENS, type ScreenId } from '@/lib/soc/soc-screens';
import { socState, RAW_WAYPOINTS } from '@/lib/soc/soc-state';
import { SocScreenModal } from './SocScreenModal';
import { SocHud } from './SocHud';

/**
 * Couche d'interaction SOC (hors canvas) :
 *  - hotspots HTML projetés sur les écrans 3D (survol/clic, desktop)
 *  - modale HTML détaillée (accessible, sans WebGL)
 *  - pilote de scroll (progression, chemin caméra, dim, panneaux projets)
 *  - parallaxe pointeur (desktop)
 */

/* ─────────────── pilote de scroll + mesures ─────────────── */

function absTop(el: HTMLElement): number {
  return el.getBoundingClientRect().top + window.scrollY;
}

function measureCameraPath(): void {
  const ids = ['hero', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
  const els = ids.map((id) => document.getElementById(id));
  if (els.some((e) => !e)) return;
  const [hero, about, skills, projects, experience, certifications, contact] = els as HTMLElement[];
  void hero;
  void projects;
  const vh = window.innerHeight;
  const docH = document.documentElement.scrollHeight - vh;
  if (docH <= 0) return;

  const pAt = (el: HTMLElement, frac: number): number => {
    const y = absTop(el) + el.offsetHeight * frac - vh * 0.5;
    return Math.min(1, Math.max(0, y / docH));
  };

  // waypoints index 0..7 (RAW_WAYPOINTS) → sections
  const raw: { p: number; w: (typeof socState.cameraPath)[number]['w'] }[] = [
    { p: 0, w: RAW_WAYPOINTS[0] },
    { p: pAt(about, 0.25), w: RAW_WAYPOINTS[1] },
    { p: pAt(skills, 0.08), w: RAW_WAYPOINTS[2] },
    { p: pAt(skills, 0.6), w: RAW_WAYPOINTS[3] },
    { p: pAt(projects, 0.28), w: RAW_WAYPOINTS[4] },
    { p: pAt(experience, 0.3), w: RAW_WAYPOINTS[5] },
    { p: pAt(certifications, 0.3), w: RAW_WAYPOINTS[6] },
    { p: pAt(contact, 0.4), w: RAW_WAYPOINTS[7] },
  ];
  // strictement croissant
  let last = 0;
  for (const r of raw) {
    r.p = Math.min(1, Math.max(r.p, last + 0.004));
    last = r.p;
  }
  socState.cameraPath = raw;
}

function updateDerived(): void {
  const path = socState.cameraPath;
  if (path.length < 8) return;
  const p = socState.progress;

  // assombrissement : scène 6 (expérience → certifications), revenu à 0 sur contact
  const p5 = path[5].p;
  const p6 = path[6].p;
  const p7 = path[7].p;
  let dim = 0;
  if (p > p5) dim = Math.min(1, (p - p5) / Math.max(0.01, p6 - p5));
  if (p > p6) dim = Math.max(0, 1 - (p - p6) / Math.max(0.01, p7 - p6));
  socState.dim = dim;

  // panneau projet actif selon la progression dans la section projets
  const projectsEl = document.getElementById('projects');
  if (projectsEl) {
    const rect = projectsEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const prog = Math.min(1, Math.max(0, (vh * 0.8 - rect.top) / Math.max(1, rect.height * 0.85)));
    socState.activePanel = Math.min(6, Math.floor(prog * 7));
  }

  // scène continue (0..7) : pilote le HUD et l'ambiance de la salle
  let seg = 0;
  while (seg < path.length - 2 && path[seg + 1].p <= p) seg++;
  const a = path[seg];
  const b = path[seg + 1];
  const uSeg = Math.min(1, Math.max(0, (p - a.p) / Math.max(1e-5, b.p - a.p)));
  socState.sceneFloat = seg + uSeg;

  // alerte simulée autour de l'écran Threat Intelligence (scène 3)
  const dThreat = Math.abs(socState.sceneFloat - 3);
  let alert = Math.max(0, 1 - dThreat / 0.85);
  if (socState.hoverScreen === 'threat') alert = Math.max(alert, 0.75);
  socState.alert = alert;
}

function ScrollDriver() {
  useEffect(() => {
    let raf = 0;
    let lastP = socState.progress;
    let lastT = 0;
    const tick = () => {
      raf = 0;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const p = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      const now = performance.now();
      if (lastT > 0 && !socState.reduced) {
        const dt = Math.min(0.12, Math.max(0.008, (now - lastT) / 1000));
        const v = Math.min(6, Math.max(-6, (p - lastP) / dt));
        if (Math.abs(v) > Math.abs(socState.scrollVel)) socState.scrollVel = v;
      }
      lastP = p;
      lastT = now;
      socState.progress = p;
      updateDerived();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      measureCameraPath();
      lastP = socState.progress;
      lastT = 0;
      tick();
    };

    measureCameraPath();
    tick();
    // après chargement des polices / images (hauteurs qui bougent)
    const t1 = setTimeout(onResize, 600);
    const t2 = setTimeout(onResize, 1600);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      socState.scrollVel = 0;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return null;
}

/* ─────────────── parallaxe pointeur ─────────────── */

function PointerDriver() {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;
    const onMove = (e: MouseEvent) => {
      socState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      socState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
      socState.pointerActive = true;
    };
    const onLeave = () => {
      socState.pointerActive = false;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);
  return null;
}

/* ─────────────── hotspots + modale ─────────────── */

export function SocOverlay() {
  const [open, setOpen] = useState<ScreenId | null>(null);

  useEffect(() => {
    socState.openScreen = (id) => setOpen(id);
    socState.modalOpen = open !== null;
    return () => {
      socState.openScreen = null;
      socState.modalOpen = false;
    };
  }, [open]);

  const makeRef = useCallback(
    (i: number) =>
      (el: HTMLButtonElement | null): void => {
        socState.hotspotEls[i] = el;
        if (el) {
          // état initial masqué (le projecteur 3D révèle)
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        }
      },
    [],
  );

  return (
    <>
      <ScrollDriver />
      <PointerDriver />
      <div className="soc-hotspot-layer" role="group" aria-label="Écrans interactifs du SOC">
        {SOC_SCREENS.map((s, i) => (
          <button
            key={s.id}
            ref={makeRef(i)}
            type="button"
            className="soc-hotspot"
            onMouseEnter={() => {
              socState.hoverScreen = s.id;
            }}
            onMouseLeave={() => {
              if (socState.hoverScreen === s.id) socState.hoverScreen = null;
            }}
            onFocus={() => {
              socState.hoverScreen = s.id;
            }}
            onBlur={() => {
              if (socState.hoverScreen === s.id) socState.hoverScreen = null;
            }}
            onClick={() => setOpen(s.id)}
            aria-label={`Ouvrir la vue détaillée : ${s.title}`}
          >
            <span className="soc-hotspot-ring" aria-hidden />
            <span className="soc-hotspot-label">{s.title}</span>
          </button>
        ))}
      </div>
      <SocHud />
      <SocScreenModal id={open} onClose={() => setOpen(null)} />
    </>
  );
}
