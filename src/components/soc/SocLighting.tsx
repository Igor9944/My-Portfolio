import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState } from '@/lib/soc/soc-state';

/**
 * Éclairage : ambiant + directionnel + points + spot.
 * Peu de lumières dynamiques (5 max), intensité pilotée par l'allumage
 * (boot), l'assombrissement (scène expérience) et le survol des écrans.
 */

/** Cible statique du spot (dans le graphe de scène via <primitive/>). */
const spotTarget = new THREE.Object3D();
spotTarget.position.set(0, 1.2, -2);

export function SocLighting() {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const dirRef = useRef<THREE.DirectionalLight>(null);
  const washRef = useRef<THREE.PointLight>(null);
  const leftRef = useRef<THREE.PointLight>(null);
  const rightRef = useRef<THREE.PointLight>(null);
  const spotRef = useRef<THREE.SpotLight>(null);

  // intensités de base
  const BASE = { ambient: 0.3, dir: 0.55, wash: 26, side: 9, spot: 30 };

  useEffect(() => {
    if (spotRef.current) spotRef.current.target = spotTarget;
  }, []);

  useFrame(({ clock }) => {
    const boot = socBoot();
    const ease = boot * boot * (3 - 2 * boot);
    const dim = socState.dim; // 0..1
    const dimK = 1 - 0.5 * dim;
    const t = clock.elapsedTime;
    // micro-respiration des points lumineux
    const breathe = 1 + 0.05 * Math.sin(t * 0.8);

    if (ambientRef.current) ambientRef.current.intensity = BASE.ambient * ease * (1 - 0.25 * dim);
    if (dirRef.current) dirRef.current.intensity = BASE.dir * ease * dimK;
    if (washRef.current) washRef.current.intensity = BASE.wash * ease * dimK * breathe;
    if (leftRef.current) leftRef.current.intensity = BASE.side * ease * dimK;
    if (rightRef.current) rightRef.current.intensity = BASE.side * ease * dimK * (0.9 + 0.1 * Math.sin(t * 0.7 + 2));
    if (spotRef.current) spotRef.current.intensity = BASE.spot * ease * (1 - 0.35 * dim);
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0} color="#8fb3c7" />
      <directionalLight ref={dirRef} position={[5, 9, 7]} intensity={0} color="#cfe4f2" />
      {/* lavis cyan depuis les écrans */}
      <pointLight ref={washRef} position={[0, 3.1, -4.4]} intensity={0} distance={15} decay={2} color="#22d3ee" />
      {/* accents latéraux */}
      <pointLight ref={leftRef} position={[-6, 2.6, 1.5]} intensity={0} distance={11} decay={2} color="#0ea5e9" />
      <pointLight ref={rightRef} position={[6, 2.6, 1.5]} intensity={0} distance={11} decay={2} color="#00d47e" />
      {/* spot d'entrée (cône volumétrique discret) */}
      <spotLight
        ref={spotRef}
        position={[0, 4.1, 6.5]}
        angle={0.62}
        penumbra={0.85}
        intensity={0}
        distance={18}
        decay={2}
        color="#67e8f9"
      />
      {/* cible du spot vers le centre de la salle */}
      <primitive object={spotTarget} />
    </>
  );
}
