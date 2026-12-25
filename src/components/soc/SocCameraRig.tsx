import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState } from '@/lib/soc/soc-state';
import { screenById, type ScreenId } from '@/lib/soc/soc-screens';

/**
 * Pilote caméra : spline Catmull-Rom continue sur les waypoints mesurés
 * depuis le DOM (scroll), inertie douce, parallaxe pointeur, focus écran
 * au survol, entrée (dolly), élan de scroll (fov + roulis) et dérive
 * organique. Aucun scroll forcé ; tout est neutralisé en reduced-motion.
 */

const tmpLook = new THREE.Vector3();
const targetPos = new THREE.Vector3();
const targetLook = new THREE.Vector3();

function smoothstep(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

function catmull(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

export function SocCameraRig() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const currentLook = useRef(new THREE.Vector3(0, 2.1, -5.5));
  const fovRef = useRef(50);
  const velRef = useRef(0);
  const rollRef = useRef(0);

  useFrame((state, delta) => {
    const path = socState.cameraPath;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // — cible sur la spline (progression scroll) —
    if (path.length > 0) {
      const p = socState.progress;
      const n = path.length;
      let seg = 0;
      while (seg < n - 2 && path[seg + 1].p <= p) seg++;
      const a = path[Math.max(0, seg - 1)].w;
      const b = path[seg].w;
      const c = path[seg + 1].w;
      const d = path[Math.min(n - 1, seg + 2)].w;
      const span = Math.max(1e-5, path[seg + 1].p - path[seg].p);
      const u = Math.min(1, Math.max(0, (p - path[seg].p) / span));

      targetPos.set(
        catmull(a.x, b.x, c.x, d.x, u),
        catmull(a.y, b.y, c.y, d.y, u),
        catmull(a.z, b.z, c.z, d.z, u),
      );
      targetLook.set(
        catmull(a.lx, b.lx, c.lx, d.lx, u),
        catmull(a.ly, b.ly, c.ly, d.ly, u),
        catmull(a.lz, b.lz, c.lz, d.lz, u),
      );
      let targetFov = catmull(a.fov, b.fov, c.fov, d.fov, u);

      // responsive mobile/portrait : recadrage plus large pour garder
      // la salle entière dans un viewport étroit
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

      // élan de scroll + dérive organique « caméra vivante »
      let roll = 0;
      if (!socState.reduced) {
        velRef.current += (socState.scrollVel - velRef.current) * Math.min(1, 7 * dt);
        socState.scrollVel *= Math.exp(-4.2 * dt);
        const v = Math.max(-3.2, Math.min(3.2, velRef.current));
        targetFov = Math.min(targetFov + 5.5, targetFov + Math.abs(v) * 1.5);
        roll = -v * 0.012;
        targetPos.x += Math.sin(t * 0.31) * 0.05;
        targetPos.y += Math.sin(t * 0.47 + 1.3) * 0.035;
        targetLook.y += Math.sin(t * 0.27 + 0.4) * 0.05;
        roll += Math.sin(t * 0.23) * 0.006;
      }

      // inertie douce : suivi exponentiel « très soft », jamais saccadé
      const k = 1 - Math.exp(-2.5 * dt);
      camera.position.lerp(targetPos, k);
      currentLook.current.lerp(targetLook, k);
      rollRef.current += (roll - rollRef.current) * k;

      if (Math.abs(targetFov - fovRef.current) > 0.02) {
        fovRef.current += (targetFov - fovRef.current) * k;
        camera.fov = fovRef.current;
        camera.updateProjectionMatrix();
      }
    }

    camera.lookAt(currentLook.current);
    if (Math.abs(rollRef.current) > 0.00005) {
      camera.rotateZ(rollRef.current);
    }
  });

  return null;
}
