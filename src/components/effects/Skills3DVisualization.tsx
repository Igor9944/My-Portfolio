'use client';

import React, { useEffect, useRef, useState, useImperativeHandle } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useThreeContext } from './ThreeProvider';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Skills3DVisualizationProps {
  className?: string;
}

export function Skills3DVisualization({ className }: Skills3DVisualizationProps) {
  const { isWebGLSupported, isThreeInitialized } = useThreeContext();

  if (!isWebGLSupported || !isThreeInitialized) {
    return <div className={className} aria-hidden="true" />;
  }

  return (
    <FallbackSkills className={className} />
  );
}

function FallbackSkills({ className }: { className?: string }) {
  const [sceneError, setSceneError] = useState<Error | null>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const width = typeof window !== 'undefined' ? window.innerWidth : 1024;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setHasEnteredViewport(true);
      },
      { rootMargin: '200px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

  const clusterData = isMobile
    ? [
        { name: 'Cybersecurity', color: '#00ff9f', count: 5, radius: 1.5 },
        { name: 'SOC / Blue Team', color: '#7c3aed', count: 4, radius: 1.5 },
      ]
    : isTablet
      ? [
          { name: 'Cybersecurity', color: '#00ff9f', count: 6, radius: 2 },
          { name: 'Network Security', color: '#00d4ff', count: 5, radius: 2.5 },
          { name: 'SOC / Blue Team', color: '#7c3aed', count: 5, radius: 2 },
        ]
      : [
          { name: 'Cybersecurity', color: '#00ff9f', count: 8, radius: 2 },
          { name: 'Network Security', color: '#00d4ff', count: 6, radius: 2.5 },
          { name: 'SOC / Blue Team', color: '#7c3aed', count: 6, radius: 2 },
          { name: 'Development', color: '#f59e0b', count: 7, radius: 1.8 },
          { name: 'Systems', color: '#ef4444', count: 5, radius: 1.5 },
          { name: 'Support IT', color: '#10b981', count: 5, radius: 1.5 },
        ];

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      {hasEnteredViewport && (
        <Canvas
          style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
          camera={{ position: [0, 0, 6], fov: 45 }}
          dpr={[1, 1.5]}
          frameloop={prefersReducedMotion || !isVisible ? 'demand' : 'always'}
          onError={(e) => {
            const err = e as unknown as Error;
            setSceneError(err);
          }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} intensity={0.8} />
          <SkillClusters clusters={clusterData} />
        </Canvas>
      )}
    </div>
  );
}

interface SkillClusterProps {
  name: string;
  color: string;
  count: number;
  radius: number;
  angleOffset: number;
}

function SkillClusterImpl(
  { name, color, count, radius, angleOffset }: SkillClusterProps,
  ref: React.ForwardedRef<THREE.Group>
) {
  void name;
  const groupRef = useRef<THREE.Group>(null!);

  useImperativeHandle(ref, () => groupRef.current);

  const clusterX = Math.cos(angleOffset) * 4;
  const clusterY = Math.sin(angleOffset) * 3;

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.z += delta * 0.03;
    }
  });

  const nodes: React.ReactElement[] = [];
  for (let i = 0; i < count; i++) {
    const nodeAngle = (i / count) * Math.PI * 2;
    nodes.push(
      <mesh
        key={i}
        position={[Math.cos(nodeAngle) * radius, Math.sin(nodeAngle) * radius, 0]}
      >
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>
    );
  }

  return (
    <group ref={groupRef} position={[clusterX, clusterY, 0]}>
      {nodes}
    </group>
  );
}

const SkillClusterForwarded = React.forwardRef<THREE.Group, SkillClusterProps>(
  SkillClusterImpl
);

interface SkillClustersProps {
  clusters: Array<{
    name: string;
    color: string;
    count: number;
    radius: number;
  }>;
}

function SkillClusters({ clusters }: SkillClustersProps) {
  const meshRefs = useRef<(THREE.Group | null)[]>([]);

  return (
    <>
      {clusters.map((cluster, i) => (
        <SkillClusterForwarded
          key={cluster.name}
          name={cluster.name}
          color={cluster.color}
          count={cluster.count}
          radius={cluster.radius}
          angleOffset={(i / clusters.length) * Math.PI * 2}
          ref={(el) => {
            meshRefs.current[i] = el ?? null;
          }}
        />
      ))}
    </>
  );
}
