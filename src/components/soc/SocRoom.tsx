import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ROOM, boxGeo, matDarkMetal, matFloor, matWall, matAccent, ledCyan, ledBlue } from './shared';
import { socBoot } from '@/lib/soc/soc-state';

/**
 * Coque de la salle SOC : sol réfléchissant sombre, murs métal foncé,
 * plafond, bandeaux LED intégrés, colonnes structurelles, lignes lumineuses.
 * Animations : circulation lumineuse discrète sur les bandeaux (signal réseau).
 */

function LedStrip({
  position,
  scale,
  material,
  phase = 0,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  material: THREE.Material;
  phase?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  // clone par bandeau : chaque LED a sa propre couleur animable
  const localMat = useMemo(() => (material as THREE.MeshBasicMaterial).clone(), [material]);
  const base = useMemo(() => localMat.color.clone(), [localMat]);

  useEffect(() => () => localMat.dispose(), [localMat]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    // allumage progressif (montée en puissance de la salle)
    const boot = socBoot();
    // flux lumineux doux : variation sinusoïdale décalée
    const k = (0.72 + 0.28 * Math.sin(t * 1.1 + phase)) * boot;
    localMat.color.copy(base).multiplyScalar(k);
    mesh.visible = boot > 0.02;
  });

  return <mesh ref={ref} position={position} scale={scale} material={localMat} geometry={boxGeo} />;
}

export function SocRoom() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame(({ clock }) => {
    const g = gridRef.current;
    if (!g) return;
    const m = g.material as THREE.Material & { opacity: number; transparent: boolean };
    if (!m.transparent) m.transparent = true;
    const boot = socBoot();
    m.opacity = (0.16 + 0.05 * Math.sin(clock.elapsedTime * 0.6)) * boot;
  });

  return (
    <group>
      {/* Sol */}
      <mesh rotation-x={-Math.PI / 2} position-y={0} material={matFloor}>
        <planeGeometry args={[ROOM.width, ROOM.depth]} />
      </mesh>
      <gridHelper ref={gridRef} args={[ROOM.width, 32, '#14323f', '#0e2230']} position={[0, 0.01, 0.5]} />

      {/* Mur du fond (écrans) */}
      <mesh position={[0, ROOM.height / 2, ROOM.wallZ - 0.1]} material={matWall}>
        <boxGeometry args={[ROOM.width + 0.4, ROOM.height, 0.2]} />
      </mesh>

      {/* Murs latéraux */}
      <mesh position={[-ROOM.width / 2 - 0.1, ROOM.height / 2, 1]} material={matWall}>
        <boxGeometry args={[0.2, ROOM.height, ROOM.depth]} />
      </mesh>
      <mesh position={[ROOM.width / 2 + 0.1, ROOM.height / 2, 1]} material={matWall}>
        <boxGeometry args={[0.2, ROOM.height, ROOM.depth]} />
      </mesh>

      {/* Plafond */}
      <mesh position={[0, ROOM.height + 0.1, 1]} rotation-x={Math.PI / 2} material={matAccent}>
        <planeGeometry args={[ROOM.width, ROOM.depth]} />
      </mesh>

      {/* Poutres / colonnes */}
      {[-6, -2, 2, 6].map((x) => (
        <mesh key={x} position={[x, ROOM.height / 2, ROOM.wallZ + 0.25]} material={matDarkMetal}>
          <boxGeometry args={[0.28, ROOM.height, 0.3]} />
        </mesh>
      ))}

      {/* Poutres de plafond */}
      {[-5.2, -2.0, 1.2, 4.4].map((z) => (
        <mesh
          key={z}
          position={[0, ROOM.height - 0.14, z]}
          scale={[ROOM.width, 0.16, 0.22]}
          material={matDarkMetal}
          geometry={boxGeo}
        />
      ))}

      {/* Pilastres le long des murs latéraux */}
      {[-1, 1].map((s) =>
        [-4.6, -2.2, 0.2, 2.6, 5.0].map((z) => (
          <mesh
            key={`${s}-${z}`}
            position={[s * (ROOM.width / 2 - 0.04), ROOM.height / 2, z]}
            scale={[0.12, ROOM.height, 0.24]}
            material={matAccent}
            geometry={boxGeo}
          />
        )),
      )}

      {/* Consoles latérales (habillage technique) */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (ROOM.width / 2 - 0.35), 0.5, -2.2]} rotation-y={s * -0.35} material={matAccent}>
          <boxGeometry args={[0.5, 1, 3.4]} />
        </mesh>
      ))}

      {/* Bandeaux LED plafond (flux lumineux) */}
      <LedStrip position={[0, ROOM.height - 0.06, -3.4]} scale={[13, 0.05, 0.1]} material={ledCyan} phase={0} />
      <LedStrip position={[0, ROOM.height - 0.06, -0.6]} scale={[13, 0.05, 0.1]} material={ledBlue} phase={2.1} />
      <LedStrip position={[0, ROOM.height - 0.06, 2.4]} scale={[13, 0.05, 0.1]} material={ledCyan} phase={4.2} />

      {/* Lignes lumineuses de sol le long des murs */}
      <LedStrip
        position={[-ROOM.width / 2 + 0.18, 0.05, 1]}
        scale={[0.06, 0.04, ROOM.depth - 1]}
        material={ledCyan}
        phase={1.2}
      />
      <LedStrip
        position={[ROOM.width / 2 - 0.18, 0.05, 1]}
        scale={[0.06, 0.04, ROOM.depth - 1]}
        material={ledBlue}
        phase={3.3}
      />
      <LedStrip
        position={[0, 0.05, ROOM.wallZ + 0.3]}
        scale={[ROOM.width - 1, 0.04, 0.06]}
        material={ledCyan}
        phase={0.6}
      />
    </group>
  );
}
