import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState, type SocQuality } from '@/lib/soc/soc-state';

/**
 * Poussières lumineuses discrètes (Points) — quantité selon la qualité,
 * déplacement lent, hors-échelle mobile (0 particule).
 */

const COUNT: Record<SocQuality, number> = { high: 130, medium: 60, low: 0 };

export function SocParticles({ quality }: { quality: SocQuality }) {
  const count = COUNT[quality];
  const ref = useRef<THREE.Points>(null);

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(Math.max(count, 1) * 3);
    const speeds = new Float32Array(Math.max(count, 1));
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = Math.random() * 4 + 0.2;
      positions[i * 3 + 2] = Math.random() * 12 - 5.5;
      speeds[i] = 0.05 + Math.random() * 0.12;
    }
    return { positions, speeds };
  }, [count]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
    return g;
  }, [positions]);

  useFrame((_, delta) => {
    if (count === 0) return;
    const pts = ref.current;
    if (!pts) return;
    // coupées dès la première dégradation de performance
    if (socState.perfLevel >= 1) {
      pts.visible = false;
      return;
    }
    const boot = socBoot();
    pts.visible = boot > 0.05;
    (pts.material as THREE.PointsMaterial).opacity = 0.32 * boot;
    if (socState.reduced) return;
    const attr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const dt = Math.min(delta, 0.05);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      arr[i * 3] += Math.sin(performance.now() * 0.0002 + i) * 0.002;
      if (arr[i * 3 + 1] > 4.3) arr[i * 3 + 1] = 0.15;
    }
    attr.needsUpdate = true;
  });

  if (count === 0) return null;

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.035}
        color="#7dd3fc"
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        toneMapped={false}
      />
    </points>
  );
}
