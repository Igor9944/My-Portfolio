'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useThreeContext } from './ThreeProvider';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Hero3DSceneProps {
  className?: string;
}

export function Hero3DScene({ className }: Hero3DSceneProps) {
  const { isWebGLSupported, isThreeInitialized } = useThreeContext();

  if (!isWebGLSupported || !isThreeInitialized) {
    return <div className={className} aria-hidden="true" />;
  }

  return <FallbackScene className={className} />;
}

function FallbackScene({
  className,
}: {
  className?: string;
}) {
  const [sceneError, setSceneError] = useState<Error | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const width = typeof window !== 'undefined' ? window.innerWidth : 1024;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.01 }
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

  const particleCount = isMobile ? 30 : isTablet ? 60 : 95;
  const connectionCount = isMobile ? 3 : isTablet ? 5 : 7;

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      <Canvas
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={prefersReducedMotion || !isVisible ? 'demand' : 'always'}
        onError={(e) => {
          const err = e as unknown as Error;
          setSceneError(err);
        }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <Nucleus />
        <ParticleField count={particleCount} />
        <NodeConnections count={connectionCount} />
      </Canvas>
    </div>
  );
}

function Nucleus() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12;
      meshRef.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <mesh ref={meshRef} position={[1.4, 0.2, -1.5]}>
      <icosahedronGeometry args={[1.15, 1]} />
      <meshStandardMaterial
        color="#00d47e"
        emissive="#00d47e"
        emissiveIntensity={0.25}
        wireframe
        transparent
        opacity={0.28}
      />
    </mesh>
  );
}

function ParticleField({ count }: { count: number }) {
  const particlesRef = useRef<THREE.Points>(null!);

  const { geometry, material, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const vels = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      vels[i * 3] = (Math.random() - 0.5) * 0.008;
      vels[i * 3 + 1] = (Math.random() - 0.5) * 0.008;
      vels[i * 3 + 2] = (Math.random() - 0.5) * 0.008;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: '#00d47e',
      size: 0.04,
      transparent: true,
      opacity: 0.55,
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

  useFrame((_, delta) => {
    if (!particlesRef.current) return;
    const pos = particlesRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      if (Math.abs(pos[i * 3]) > 6) velocities[i * 3] *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 6) velocities[i * 3 + 1] *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 6) velocities[i * 3 + 2] *= -1;
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    particlesRef.current.rotation.y += delta * 0.03;
  });

  return <points ref={particlesRef} geometry={geometry} material={material} />;
}

function NodeConnections({ count }: { count: number }) {
  const groupRef = useRef<THREE.Group | null>(null);
  const meshRefs = useRef<THREE.Mesh[]>([]);
  const { size } = useThree();

  useEffect(() => {
    const scene = groupRef.current;
    if (!scene) return;

    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.02, 2),
        new THREE.MeshStandardMaterial({
          color: '#00d47e',
          transparent: true,
          opacity: 0.35,
        })
      );
      meshRefs.current[i] = mesh;
      scene.add(mesh);
    }

    return () => {
      meshRefs.current.forEach((mesh) => {
        if (mesh) {
          mesh.geometry.dispose();
          (mesh.material as THREE.Material).dispose();
          scene.remove(mesh);
        }
      });
      meshRefs.current = [];
    };
  }, [count]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!size.width || !size.height) return;
      const mouseX = (event.clientX / size.width) * 2 - 1;
      const mouseY = -(event.clientY / size.height) * 2 + 1;

      meshRefs.current.forEach((mesh, index) => {
        if (!mesh) return;
        const offset = (index / count) * Math.PI * 2;
        mesh.position.x = Math.sin(offset + mouseX * 0.5) * 2;
        mesh.position.y = Math.cos(offset + mouseY * 0.5) * 2;
        mesh.position.z = Math.sin(offset * 2) * 1;
        mesh.rotation.y = mouseX * 0.3;
        mesh.rotation.x = mouseY * 0.3;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [count, size]);

  return <group ref={groupRef} />;
}
