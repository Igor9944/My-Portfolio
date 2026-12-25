'use client';

import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { SocRoom } from './SocRoom';
import { SocScreensWall } from './SocScreensWall';
import { SocWorkstations } from './SocWorkstations';
import { SocLighting } from './SocLighting';
import { SocParticles } from './SocParticles';
import { SocProjectPanels } from './SocProjectPanels';
import { SocCameraRig } from './SocCameraRig';
import { SocProjector } from './SocProjector';
import { SocPerfGuard } from './SocPerfGuard';
import { SocHoloCore } from './SocHoloCore';
import { SocDataStreams } from './SocDataStreams';
import { SocScanners } from './SocScanners';
import { SocSignage } from './SocSignage';
import { socState, resetSocState, type SocQuality } from '@/lib/soc/soc-state';

/**
 * Portail de la scène SOC :
 *  - détection WebGL / qualité (desktop puissant, desktop modeste, mobile)
 *  - chargement différé (l'identité et les projets ne sont jamais bloqués)
 *  - pause hors onglet (frameloop demand) + fallback statique sans WebGL
 *  - prefers-reduced-motion : scène statique, contenu 100 % lisible
 */

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

function detectQuality(): SocQuality {
  const w = window.innerWidth;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (saveData) return 'low';
  if (w < 768) return 'low';
  if (w < 1200) return 'medium';
  return 'high';
}

export function SocScene() {
  const [phase, setPhase] = useState<'idle' | 'ready' | 'unsupported'>('idle');
  const [quality, setQuality] = useState<SocQuality>('high');
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const q = detectQuality();
    setQuality(q);
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduced(rm);
    socState.quality = q;
    socState.reduced = rm;

    if (!hasWebGL()) {
      setPhase('unsupported');
      return;
    }
    // chargement différé : on laisse le HTML s'afficher d'abord
    const t = window.setTimeout(() => {
      socState.bootAt = performance.now();
      setPhase('ready');
    }, 120);

    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // nettoyage GPU/état uniquement au démontage complet
  useEffect(() => () => resetSocState(), []);

  const renderCanvas = phase === 'ready';

  return (
    <>
      {/* le fond CSS permanent est rendu par page.tsx (côté serveur) */}
      {renderCanvas && (
        <div className="soc-canvas" aria-hidden>
          <Canvas
            dpr={quality === 'high' ? [1, 1.5] : quality === 'medium' ? [1, 1.35] : 1}
            camera={{ fov: 50, near: 0.1, far: 60, position: [0, 1.75, 12] }}
            gl={{
              antialias: quality === 'high',
              powerPreference: 'high-performance',
              alpha: false,
            }}
            frameloop={paused || reduced ? 'demand' : 'always'}
            style={{ touchAction: 'pan-y', width: '100%', height: '100%' }}
            onCreated={({ gl }) => {
              gl.setClearColor('#04070b', 1);
            }}
          >
            <Suspense fallback={null}>
              <SocLighting />
              <SocRoom />
              <SocSignage quality={quality} />
              <SocScreensWall quality={quality} />
              <SocHoloCore quality={quality} />
              <SocWorkstations />
              <SocDataStreams quality={quality} />
              <SocScanners quality={quality} />
              <SocProjectPanels />
              <SocParticles quality={quality} />
              <SocCameraRig />
              <SocProjector />
              <SocPerfGuard />
            </Suspense>
          </Canvas>
        </div>
      )}
      {phase === 'unsupported' && (
        <p className="soc-webgl-note" role="status">
          Vue 3D indisponible — le portfolio reste entièrement utilisable.
        </p>
      )}
    </>
  );
}
