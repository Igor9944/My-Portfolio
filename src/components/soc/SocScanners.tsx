import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState, type SocQuality } from '@/lib/soc/soc-state';
import { boxGeo, matDarkMetal } from './shared';

/**
 * Balayage et ambiance d'alerte :
 *  - deux scanners suspendus au plafond (cônes de lumière additifs en rotation)
 *  - bandeaux muraux latéraux qui passent du cyan à l'ambre/rouge et
 *    accélèrent leur pulsation lorsque socState.alert monte.
 */

const AMBER = new THREE.Color('#fbbf24');
const ROSE = new THREE.Color('#fb7185');
const tmpColor = new THREE.Color();

function ScannerBeam({
  position,
  color,
  phase,
  speed,
}: {
  position: [number, number, number];
  color: string;
  phase: number;
  speed: number;
}) {
  const spinRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const opacityRef = useRef(0);

  useFrame(({ clock }, delta) => {
    const spin = spinRef.current;
    const mat = matRef.current;
    if (!spin || !mat) return;
    const t = clock.elapsedTime;
    const alert = socState.alert;
    if (socState.reduced) {
      spin.rotation.y = phase;
    } else {
      const vel = 1 + Math.min(0.9, Math.abs(socState.scrollVel) * 0.28) + alert * 0.95;
      spin.rotation.y = phase + t * speed * vel;
    }
    const boot = Math.min(1, socState.reduced ? 1 : socBoot() * 1.1);
    const target = socState.perfLevel >= 2 ? 0 : boot * (0.042 + alert * 0.018);
    opacityRef.current += (target - opacityRef.current) * Math.min(1, 3 * delta);
    mat.opacity = opacityRef.current;
    mat.color.set(color).lerp(tmpColor.copy(AMBER).lerp(ROSE, Math.max(0, alert - 0.5) * 1.6), alert * 0.7);
    spin.visible = opacityRef.current > 0.002;
  });

  return (
    <group position={position}>
      {/* boîtier et diode du scanner */}
      <mesh position={[0, 0.05, 0]} scale={[0.34, 0.14, 0.34]} material={matDarkMetal} geometry={boxGeo} />
      <mesh position={[0.12, -0.06, 0.12]} scale={[0.05, 0.05, 0.05]} geometry={boxGeo}>
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      <group ref={spinRef}>
        <mesh position={[0, -1.85, 0]} rotation-x={0.16}>
          <coneGeometry args={[1.2, 3.7, 20, 1, true]} />
          <meshBasicMaterial
            ref={matRef}
            color={color}
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

function AlertStrip({
  position,
  scale,
  phase,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  phase: number;
}) {
  const base = useMemo(() => new THREE.Color('#22d3ee'), []);
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0,
        toneMapped: false,
      }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);

  useFrame(({ clock }) => {
    const t = socState.reduced ? 0 : clock.elapsedTime;
    const alert = socState.alert;
    const boot = Math.min(1, socState.reduced ? 1 : socBoot() * 1.1);
    const pulse = 0.5 + 0.5 * Math.sin(t * (1.1 + alert * 5.2) + phase);
    mat.color
      .copy(base)
      .lerp(AMBER, Math.min(1, alert * 1.25))
      .lerp(ROSE, Math.max(0, alert - 0.55) * 1.4);
    mat.opacity = boot * (0.3 + 0.35 * pulse) * (0.8 + alert * 0.45);
  });

  return <mesh position={position} scale={scale} material={mat} geometry={boxGeo} />;
}

export function SocScanners({ quality }: { quality: SocQuality }) {
  const beams = quality !== 'low';
  return (
    <group>
      {beams && (
        <>
          <ScannerBeam position={[-5.4, 4.26, 1.4]} color="#22d3ee" phase={0.4} speed={0.27} />
          <ScannerBeam position={[5.4, 4.26, 1.4]} color="#38bdf8" phase={2.6} speed={0.23} />
        </>
      )}
      <AlertStrip position={[-7.87, 3.42, 0.5]} scale={[0.04, 0.09, 10.5]} phase={0} />
      <AlertStrip position={[7.87, 3.42, 0.5]} scale={[0.04, 0.09, 10.5]} phase={1.7} />
    </group>
  );
}
