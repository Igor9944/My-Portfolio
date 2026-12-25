import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { boxGeo, cylGeo, matDarkMetal, matMatte, matAccent, ledCyan, ledGreen, ledDim } from './shared';

/**
 * Postes de travail : bureaux, écrans, chaises, baies serveurs, rack réseau.
 * Géométries réutilisées (box unitaire), animations limitées (LED, écrans).
 */

function Desk({ x, z, rot = 0 }: { x: number; z: number; rot?: number }) {
  return (
    <group position={[x, 0, z]} rotation-y={rot}>
      {/* plateau */}
      <mesh position={[0, 0.74, 0]} scale={[2.3, 0.06, 0.95]} material={matDarkMetal} geometry={boxGeo} />
      {/* pieds */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.05, 0.37, 0]} scale={[0.08, 0.74, 0.8]} material={matMatte} geometry={boxGeo} />
      ))}
      {/* écrans poste (statiques, léger éclat) */}
      {[-0.55, 0.55].map((mx, i) => (
        <group key={mx} position={[mx, 1.12, -0.18]} rotation-x={-0.06}>
          <mesh position={[0, -0.22, 0]} scale={[0.06, 0.32, 0.06]} material={matMatte} geometry={boxGeo} />
          <mesh scale={[0.72, 0.42, 0.04]} material={matMatte} geometry={boxGeo} />
          <mesh position={[0, 0, 0.025]} scale={[0.66, 0.36, 0.01]}>
            <planeGeometry />
            <meshBasicMaterial color={i === 0 ? '#0d2b36' : '#0c2430'} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {/* clavier */}
      <mesh position={[0, 0.78, 0.22]} scale={[0.7, 0.025, 0.24]} material={matMatte} geometry={boxGeo} />
    </group>
  );
}

function Chair({ x, z, rot = 0 }: { x: number; z: number; rot?: number }) {
  return (
    <group position={[x, 0, z]} rotation-y={rot}>
      <mesh position={[0, 0.5, 0]} scale={[0.46, 0.07, 0.46]} material={matMatte} geometry={boxGeo} />
      <mesh
        position={[0, 0.82, -0.2]}
        rotation-x={-0.12}
        scale={[0.44, 0.55, 0.07]}
        material={matMatte}
        geometry={boxGeo}
      />
      <mesh position={[0, 0.26, 0]} scale={[0.07, 0.44, 0.07]} material={matDarkMetal} geometry={cylGeo} />
      <mesh position={[0, 0.04, 0]} scale={[0.34, 0.05, 0.34]} material={matDarkMetal} geometry={cylGeo} />
    </group>
  );
}

function ServerRack({ x, z, rot = 0, seed = 0 }: { x: number; z: number; rot?: number; seed?: number }) {
  const ledsRef = useRef<THREE.Group>(null);
  const rows = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);
  // matériaux LED propres à chaque baie (clonés une fois, disposés au démontage)
  const ledMats = useMemo(() => rows.map((i) => (i % 3 === 0 ? ledGreen.clone() : ledCyan.clone())), [rows]);
  useEffect(() => () => ledMats.forEach((m) => m.dispose()), [ledMats]);

  useFrame(({ clock }) => {
    const g = ledsRef.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.children.forEach((child, i) => {
      const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      const k = 0.5 + 0.5 * Math.sin(t * (2 + (i % 3) * 0.7) + i + seed);
      m.color.setHex(k > 0.55 ? 0x34e39a : 0x123243);
    });
  });

  return (
    <group position={[x, 0, z]} rotation-y={rot}>
      {/* baie */}
      <mesh position={[0, 1.05, 0]} scale={[0.8, 2.1, 0.62]} material={matDarkMetal} geometry={boxGeo} />
      {/* unités serveur */}
      {rows.map((i) => (
        <mesh
          key={i}
          position={[0, 0.25 + i * 0.24, 0.33]}
          scale={[0.7, 0.16, 0.03]}
          material={matMatte}
          geometry={boxGeo}
        />
      ))}
      {/* LED d'état */}
      <group ref={ledsRef} position={[0.28, 0.25, 0.36]}>
        {rows.map((i) => (
          <mesh
            key={i}
            position={[0, i * 0.24, 0]}
            scale={[0.05, 0.05, 0.01]}
            material={ledMats[i]}
            geometry={boxGeo}
          />
        ))}
      </group>
      {/* bandeau devanture */}
      <mesh position={[0, 2.14, 0]} scale={[0.72, 0.04, 0.04]} material={ledDim} geometry={boxGeo} />
    </group>
  );
}

function NetworkGear({ x, z }: { x: number; z: number }) {
  // petit switch / PDU sur un meuble technique
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.45, 0]} scale={[1.2, 0.9, 0.7]} material={matAccent} geometry={boxGeo} />
      <mesh position={[0, 0.95, 0]} scale={[1.1, 0.12, 0.6]} material={matDarkMetal} geometry={boxGeo} />
      {/* ports lumineux */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          position={[-0.42 + i * 0.12, 0.95, 0.32]}
          scale={[0.05, 0.03, 0.01]}
          material={i % 2 ? ledCyan : ledDim}
          geometry={boxGeo}
        />
      ))}
    </group>
  );
}

export function SocWorkstations() {
  // légère oscillation des chaises (vie discrète) — désactivée en réduction
  const chairs = useMemo(
    () => [
      { x: -4.6, z: -3.6, rot: 0.12 },
      { x: -2.2, z: -3.7, rot: -0.08 },
      { x: 2.3, z: -3.7, rot: 0.1 },
      { x: 4.7, z: -3.6, rot: -0.14 },
    ],
    [],
  );

  return (
    <group>
      <Desk x={-3.4} z={-4.5} />
      <Desk x={3.4} z={-4.5} />
      {chairs.map((c) => (
        <Chair key={`${c.x}-${c.z}`} {...c} />
      ))}
      <ServerRack x={-7.1} z={-4.8} rot={0.18} seed={1} />
      <ServerRack x={-7.1} z={-3.6} rot={0.18} seed={4} />
      <ServerRack x={7.1} z={-4.8} rot={-0.18} seed={2} />
      <ServerRack x={7.1} z={-3.6} rot={-0.18} seed={5} />
      {/* Baies supplémentaires le long du mur gauche */}
      {[0.2, 1.4, 2.6, 3.8].map((z, i) => (
        <ServerRack key={`left-${z}`} x={-7.42} z={z} rot={Math.PI / 2} seed={7 + i} />
      ))}
      <NetworkGear x={-6.6} z={-1.4} />
      <NetworkGear x={6.6} z={-1.4} />
      {/* marquage sol zone projets (subtil) */}
      <mesh position={[6.2, 0.012, -2.4]} rotation-x={-Math.PI / 2} scale={[3.4, 2.8, 1]}>
        <ringGeometry args={[1.25, 1.32, 48]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.22} toneMapped={false} />
      </mesh>
    </group>
  );
}
