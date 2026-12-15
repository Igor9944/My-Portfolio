'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useThreeContext } from './ThreeProvider';

interface ParticleNetworkProps {
  className?: string;
  particleCount?: number;
  connectionDistance?: number;
}

export function ParticleNetwork({
  className,
  particleCount = 80,
  connectionDistance = 4,
}: ParticleNetworkProps) {
  const { isWebGLSupported, isThreeInitialized } = useThreeContext();

  if (!isWebGLSupported || !isThreeInitialized) {
    return <div className={className} aria-hidden="true" />;
  }

  return (
    <FallbackNetwork
      className={className}
      particleCount={particleCount}
      connectionDistance={connectionDistance}
    />
  );
}

function FallbackNetwork({
  className,
  particleCount,
  connectionDistance,
}: {
  className?: string;
  particleCount: number;
  connectionDistance: number;
}) {
  const [sceneError, setSceneError] = useState<Error | null>(null);
  const width = typeof window !== 'undefined' ? window.innerWidth : 0;

  if (sceneError) {
    return (
      <div
        className={className}
        aria-hidden="true"
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      />
    );
  }

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const count = isMobile ? 25 : isTablet ? 50 : particleCount;
  const distance = isMobile ? 6 : isTablet ? 5 : connectionDistance;

  return (
    <Canvas
      className={className}
      style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
      camera={{ position: [0, 0, 6], fov: 45 }}
      frameloop="demand"
      onError={(e) => {
        const err = e as unknown as Error;
        setSceneError(err);
      }}
    >
      <ambientLight intensity={0.5} />
      <ParticleSystem
        count={count}
        connectionDistance={distance}
      />
    </Canvas>
  );
}

function ParticleSystem({ count, connectionDistance }: { count: number; connectionDistance: number }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const linesRef = useRef<THREE.Line[]>([]);

  const { geometry, material, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const vels = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      vels[i * 3] = (Math.random() - 0.5) * 0.015;
      vels[i * 3 + 1] = (Math.random() - 0.5) * 0.015;
      vels[i * 3 + 2] = (Math.random() - 0.5) * 0.015;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: '#00ff9f',
      size: 0.05,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    });

    return { geometry: geom, material: mat, velocities: vels };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  // Build connection lines lazily
  useEffect(() => {
    const scene = pointsRef.current.parent as THREE.Scene;
    if (!scene) return;

    const lineMaterial = new THREE.LineBasicMaterial({
      color: '#00ff9f',
      transparent: true,
      opacity: 0.15,
    });

    for (let i = 0; i < count; i++) {
      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const line = new THREE.Line(lineGeom, lineMaterial);
      line.frustumCulled = false;
      scene.add(line);
      linesRef.current.push(line);
    }

    return () => {
      linesRef.current.forEach((line) => {
        if (!line) return;
        line.geometry.dispose();
        const mat = line.material as THREE.Material;
        mat.dispose();
        scene.remove(line);
      });
      linesRef.current = [];
    };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];

      if (Math.abs(pos[i * 3]) > 20) velocities[i * 3] *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 20) velocities[i * 3 + 1] *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 20) velocities[i * 3 + 2] *= -1;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y += delta * 0.03;

    // Update connection lines based on proximity
    let lineIndex = 0;
    for (let i = 0; i < count; i++) {
      const xi = pos[i * 3];
      const yi = pos[i * 3 + 1];
      const zi = pos[i * 3 + 2];

      for (let j = i + 1; j < count; j++) {
        const xj = pos[j * 3];
        const yj = pos[j * 3 + 1];
        const zj = pos[j * 3 + 2];

        const dx = xi - xj;
        const dy = yi - yj;
        const dz = zi - zj;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDistance && lineIndex < linesRef.current.length) {
          const line = linesRef.current[lineIndex];
          const linePos = line.geometry.attributes.position.array as Float32Array;
          linePos[0] = xi;
          linePos[1] = yi;
          linePos[2] = zi;
          linePos[3] = xj;
          linePos[4] = yj;
          linePos[5] = zj;
          line.geometry.attributes.position.needsUpdate = true;

          const alpha = Math.max(0, 0.3 - dist / connectionDistance);
          (line.material as THREE.LineBasicMaterial).opacity = alpha;
          lineIndex++;
        }
      }
    }

    // Hide unused lines
    for (let k = lineIndex; k < linesRef.current.length; k++) {
      const line = linesRef.current[k];
      const linePos = line.geometry.attributes.position.array as Float32Array;
      linePos[0] = 0; linePos[1] = 0; linePos[2] = 0;
      linePos[3] = 0; linePos[4] = 0; linePos[5] = 0;
      line.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} material={material} />
  );
}
