import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState } from '@/lib/soc/soc-state';
import { screenById, type ScreenId } from '@/lib/soc/soc-screens';

/**
 * Pilote caméra : interpolation inertielle sur le chemin de waypoints
 * mesuré depuis le DOM (scroll), parallaxe pointeur légère, focus écran
 * au survol, entrée (dolly) et recul final. Aucun scroll forcé.
 */

const tmpLook = new THREE.Vector3();
const targetPos = new THREE.Vector3();
const targetLook = new THREE.Vector3();

function smoothstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

export function SocCameraRig() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const currentLook = useRef(new THREE.Vector3(0, 2.1, -5.5));
  const fovRef = useRef(50);

  useFrame((_, delta) => {
    const path = socState.cameraPath;
    const dt = Math.min(delta, 0.05);

    // — cible sur le chemin (progression scroll) —
    if (path.length > 0) {
      const p = socState.progress;
      let i = 0;
      while (i < path.length - 1 && path[i + 1].p <= p) i++;
      const a = path[i];
      const b = path[Math.min(i + 1, path.length - 1)];
      const span = Math.max(1e-5, b.p - a.p);
      const u = smoothstep((p - a.p) / span);
      targetPos.set(a.w.x + (b.w.x - a.w.x) * u, a.w.y + (b.w.y - a.w.y) * u, a.w.z + (b.w.z - a.w.z) * u);
      targetLook.set(a.w.lx + (b.w.lx - a.w.lx) * u, a.w.ly + (b.w.ly - a.w.ly) * u, a.w.lz + (b.w.lz - a.w.lz) * u);
      let targetFov = a.w.fov + (b.w.fov - a.w.fov) * u;

      // responsive mobile/portrait : recadrage plus large pour garder
      // la salle entière dans un viewport étroit (très soft, pas de coupure)
      const aspect = size.width / Math.max(1, size.height);
      if (aspect < 1.05) {
        targetFov = Math.min(74, targetFov + (1.05 - aspect) * 24);
      }

      // entrée cinématique : recul initial qui se résorbe (scène 1)
      const boot = socBoot();
      const bootEase = smoothstep(boot);
      if (!socState.reduced) {
        targetPos.z += (1 - bootEase) * 4.5;
        targetPos.y += (1 - bootEase) * 0.35;
      }

      // parallaxe pointeur (desktop uniquement, très douce)
      if (socState.pointerActive && !socState.reduced) {
        targetPos.x += socState.pointerX * 0.4;
        targetPos.y += socState.pointerY * 0.22;
        targetLook.x += socState.pointerX * 0.68;
        targetLook.y += socState.pointerY * 0.34;
      }

      // focus doux vers l'écran survolé
      const hover: ScreenId | null = socState.modalOpen ? null : socState.hoverScreen;
      if (hover) {
        const s = screenById(hover);
        tmpLook.set(s.world.x, s.world.y, -5.85);
        targetLook.lerp(tmpLook, 0.38);
        targetPos.x += (s.world.x - targetPos.x) * 0.09;
      }

      // inertie douce : suivi exponentiel « très soft », jamais saccadé
      const k = 1 - Math.exp(-2.5 * dt);
      camera.position.lerp(targetPos, k);
      currentLook.current.lerp(targetLook, k);

      if (Math.abs(targetFov - fovRef.current) > 0.02) {
        fovRef.current += (targetFov - fovRef.current) * k;
        camera.fov = fovRef.current;
        camera.updateProjectionMatrix();
      }
    }

    camera.lookAt(currentLook.current);
  });

  return null;
}
