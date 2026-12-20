import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SOC_SCREENS, SCREEN_Z, visibleScreens, type ScreenId } from '@/lib/soc/soc-screens';
import { SCREEN_DRAWERS } from '@/lib/soc/drawers';
import { socBoot, socState, type SocQuality } from '@/lib/soc/soc-state';
import { boxGeo, matDarkMetal } from './shared';

/**
 * Mur principal de 6 écrans : cadres métal + plans à texture canvas animée
 * (redessinés ~8 Hz, pas par frame) + halo de survol dynamique.
 */

const TEX_W = 512;
const TEX_H = 288;
const REFRESH_MS = 100;

interface ScreenEntry {
  id: ScreenId;
  def: (typeof SOC_SCREENS)[number];
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
  mat: THREE.MeshBasicMaterial;
}

function buildScreens(quality: SocQuality): ScreenEntry[] {
  return visibleScreens(quality).map((def) => {
    const canvas = document.createElement('canvas');
    canvas.width = TEX_W;
    canvas.height = TEX_H;
    const ctx = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    const mat = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
    return { id: def.id, def, canvas, ctx, texture, mat };
  });
}

function ScreenPlane({ entry }: { entry: ScreenEntry }) {
  const def = entry.def;
  const world = def.world;
  const glowRef = useRef<THREE.Mesh>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const boostRef = useRef(0);

  useFrame(({ clock }) => {
    const hovered = socState.hoverScreen === def.id;
    // boost survol avec inertie
    boostRef.current += ((hovered ? 1 : 0) - boostRef.current) * 0.12;
    const boost = boostRef.current;

    const glow = glowRef.current;
    if (glow) {
      if (socState.perfLevel >= 2) {
        glow.visible = false;
      } else {
        const gm = glow.material as THREE.MeshBasicMaterial;
        gm.opacity = 0.05 + boost * 0.5 + 0.02 * Math.sin(clock.elapsedTime * 2.4);
        gm.color.set(boost > 0.02 ? '#7df9ff' : '#22d3ee');
        glow.visible = gm.opacity > 0.02;
      }
    }
    const sm = screenRef.current?.material as THREE.MeshBasicMaterial | undefined;
    if (sm) {
      // légère surbrillance du contenu au survol + battement discret au repos
      const k = 1 + boost * 0.35 + 0.03 * Math.sin(clock.elapsedTime * 1.7);
      sm.color.setScalar(k);
    }
  });

  return (
    <group position={[def.world.x, def.world.y, SCREEN_Z]}>
      {/* cadre */}
      <mesh
        position={[0, 0, -0.035]}
        scale={[world.w + 0.12, world.h + 0.12, 0.07]}
        material={matDarkMetal}
        geometry={boxGeo}
      />
      {/* halo (derrière le cadre) */}
      <mesh ref={glowRef} position={[0, 0, -0.06]} scale={[world.w + 0.3, world.h + 0.3, 0.01]}>
        <planeGeometry />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.05}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      {/* écran */}
      <mesh ref={screenRef} position={[0, 0, 0.006]} material={entry.mat}>
        <planeGeometry args={[world.w, world.h]} />
      </mesh>
      {/* petite barre LED sous l'écran */}
      <mesh position={[0, -world.h / 2 - 0.06, 0.02]} scale={[world.w * 0.36, 0.03, 0.02]} geometry={boxGeo}>
        <meshBasicMaterial color="#34e39a" toneMapped={false} />
      </mesh>
    </group>
  );
}

export function SocScreensWall({ quality }: { quality: SocQuality }) {
  const entries = useMemo(() => buildScreens(quality), [quality]);
  const nextAt = useRef<number[]>([]);
  const staticDrawn = useRef(false);
  const staticMode = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Redraw AMORTI : au plus UN écran redessiné par frame (temps frame stable),
  // cadence ~10 Hz par écran échelonnée ; ralentie si perfLevel augmente.
  useFrame(({ clock }) => {
    if (staticMode && staticDrawn.current) return;
    const now = performance.now();
    const interval = REFRESH_MS * (1 + socState.perfLevel);
    if (nextAt.current.length !== entries.length) {
      // initialisation échelonnée (16 ms d'écart → un dessin par frame au démarrage)
      nextAt.current = entries.map((_, i) => now + i * 16);
    }
    const t = staticMode ? 9 : clock.elapsedTime;
    const boot = socBoot();
    if (staticMode) staticDrawn.current = true;

    let budget = staticMode ? entries.length : 1; //1 draw/frame (toutes en mode statique)
    for (let i = 0; i < entries.length && budget > 0; i++) {
      if (!staticMode && now < nextAt.current[i]) continue;
      const entry = entries[i];
      nextAt.current[i] = now + interval;
      budget--;

      // allumage échelonné des écrans
      const screenBoot = Math.min(1, Math.max(0, boot * 2.4 - i * 0.3));
      if (screenBoot <= 0) {
        entry.mat.transparent = true;
        entry.mat.opacity = 0;
        continue;
      }
      entry.mat.transparent = screenBoot < 1;
      entry.mat.opacity = screenBoot;
      if (screenBoot >= 1 && entry.mat.transparent) {
        entry.mat.transparent = false;
        entry.mat.opacity = 1;
      }
      // dessin
      SCREEN_DRAWERS[entry.id]({ ctx: entry.ctx, w: TEX_W, h: TEX_H, t: t + i * 7 });
      entry.texture.needsUpdate = true;
    }
  });

  useEffect(() => {
    return () => {
      entries.forEach((e) => {
        e.texture.dispose();
        e.mat.dispose();
      });
    };
  }, [entries]);

  return (
    <group>
      {entries.map((entry) => (
        <ScreenPlane key={entry.id} entry={entry} />
      ))}
    </group>
  );
}
