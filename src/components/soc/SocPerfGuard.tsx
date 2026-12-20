import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { socState } from '@/lib/soc/soc-state';

/**
 * Garde de performance : mesure la cadence moyenne sur des fenêtres de
 * 2,5 s et dégrade progressivement si elle descend sous ~43 fps :
 *   niveau 1 → DPR ramené à 1, particules masquées, écrans plus lents
 *   niveau 2 → halo des écrans coupés, cadence écrans divisée par 4
 * Une seule direction (jamais de montée) pour éviter les oscillations.
 */
export function SocPerfGuard() {
  const setDpr = useThree((s) => s.setDpr);
  const acc = useRef(0);
  const frames = useRef(0);
  const windowT = useRef(0);

  useFrame((_, delta) => {
    if (socState.reduced) return;
    const dt = Math.min(delta, 0.1);
    acc.current += dt;
    frames.current += 1;
    windowT.current += dt;
    if (windowT.current < 2.5) return;

    const avg = acc.current / Math.max(1, frames.current);
    acc.current = 0;
    frames.current = 0;
    windowT.current = 0;

    // avg > 23,5 ms/frame ≈ moins de ~43 fps sur la fenêtre observée
    if (avg > 0.0235 && socState.perfLevel < 2) {
      socState.perfLevel = (socState.perfLevel + 1) as 0 | 1 | 2;
      if (socState.perfLevel === 1) setDpr(1);
    }
  });

  return null;
}
