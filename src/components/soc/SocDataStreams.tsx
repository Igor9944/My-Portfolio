import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState, type SocQuality } from '@/lib/soc/soc-state';

/**
 * Conduits de données au sol : lignes lumineuses reliant les baies, les
 * équipements réseau et les postes au cœur holographique, parcourues par
 * des impulsions additives qui matérialisent le trafic.
 */

const Y = 0.035;
const AMBER = new THREE.Color('#fbbf24');

interface RouteDef {
  pts: [number, number][];
  color: string;
  pulses: number;
  speed: number;
  offset: number;
}

const ROUTES: RouteDef[] = [
  // baies arrière gauche / droite → cœur
  { pts: [[-6.9, -3.4], [-4.4, -3.1], [-1.7, -1.6], [-0.55, -1.1]], color: '#22d3ee', pulses: 2, speed: 0.34, offset: 0 },
  { pts: [[6.9, -3.4], [4.4, -3.1], [1.7, -1.6], [0.55, -1.1]], color: '#22d3ee', pulses: 2, speed: 0.34, offset: 0.5 },
  // équipements réseau latéraux → cœur
  { pts: [[-6.4, -1.4], [-3.4, -0.9], [-1.0, -0.9]], color: '#34e39a', pulses: 2, speed: 0.42, offset: 0.2 },
  { pts: [[6.4, -1.4], [3.4, -0.9], [1.0, -0.9]], color: '#34e39a', pulses: 2, speed: 0.42, offset: 0.7 },
  // cœur → postes de travail
  { pts: [[-0.35, -1.5], [-0.9, -3.0], [-2.7, -4.6], [-3.3, -5.1]], color: '#38bdf8', pulses: 1, speed: 0.38, offset: 0.15 },
  { pts: [[0.35, -1.5], [0.9, -3.0], [2.7, -4.6], [3.3, -5.1]], color: '#38bdf8', pulses: 1, speed: 0.38, offset: 0.6 },
  // cœur → mur d'écrans
  { pts: [[0, -1.85], [0, -3.2], [0, -5.5]], color: '#22d3ee', pulses: 2, speed: 0.5, offset: 0.3 },
  // baies du mur gauche → cœur (côté)
  { pts: [[-6.8, 0.2], [-5.2, 0.1], [-3.0, -0.35], [-0.95, -0.8]], color: '#22d3ee', pulses: 2, speed: 0.3, offset: 0.1 },
  // conduit avant gauche / droit → cœur (premier plan)
  { pts: [[-6.9, 3.8], [-5.0, 3.2], [-2.6, 1.4], [0, 0.02]], color: '#34e39a', pulses: 2, speed: 0.27, offset: 0.4 },
  { pts: [[6.9, 4.4], [5.0, 3.6], [2.6, 1.5], [0, 0.02]], color: '#22d3ee', pulses: 2, speed: 0.27, offset: 0.85 },
];

interface PathData {
  points: THREE.Vector3[];
  cum: number[];
  total: number;
}

function buildPath(pts: [number, number][]): PathData {
  const points = pts.map(([x, z]) => new THREE.Vector3(x, Y, z));
  const cum = [0];
  for (let i = 1; i < points.length; i++) {
    cum.push(cum[i - 1] + points[i].distanceTo(points[i - 1]));
  }
  return { points, cum, total: cum[cum.length - 1] };
}

function samplePath(pd: PathData, u: number, out: THREE.Vector3): void {
  const d = Math.min(pd.total, Math.max(0, u * pd.total));
  let i = 0;
  while (i < pd.cum.length - 2 && pd.cum[i + 1] < d) i++;
  const a = pd.points[i];
  const b = pd.points[i + 1];
  const seg = Math.max(1e-5, pd.cum[i + 1] - pd.cum[i]);
  const f = Math.min(1, Math.max(0, (d - pd.cum[i]) / seg));
  out.set(a.x + (b.x - a.x) * f, Y + 0.012, a.z + (b.z - a.z) * f);
}

function RouteLine({ pts, color }: { pts: [number, number][]; color: string }) {
  const line = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(pts.map(([x, z]) => new THREE.Vector3(x, Y, z)));
    const mat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    return new THREE.Line(geo, mat);
  }, [pts, color]);

  useEffect(
    () => () => {
      line.geometry.dispose();
      (line.material as THREE.Material).dispose();
    },
    [line],
  );

  useFrame(() => {
    const mat = line.material as THREE.LineBasicMaterial;
    const boot = Math.min(1, socState.reduced ? 1 : socBoot() * 1.15);
    mat.opacity = 0.17 * boot * (socState.perfLevel >= 2 ? 0.5 : 1);
  });

  return <primitive object={line} />;
}

function StreamPulse({
  pd,
  color,
  speed,
  offset,
  phase,
}: {
  pd: PathData;
  color: string;
  speed: number;
  offset: number;
  phase: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const base = useMemo(() => new THREE.Color(color), [color]);
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [color],
  );
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => () => mat.dispose(), [mat]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const hidden = socState.perfLevel >= 2;
    mesh.visible = !hidden;
    if (hidden) return;
    const t = socState.reduced ? 0 : clock.elapsedTime;
    const alert = socState.alert;
    const u = (((t * speed + offset) % 1) + 1) % 1;
    samplePath(pd, u, tmp);
    mesh.position.copy(tmp);
    const boot = Math.min(1, socState.reduced ? 1 : socBoot() * 1.2);
    mat.opacity = boot * (0.75 + 0.25 * Math.sin(t * 3 + phase));
    mat.color.copy(base).lerp(AMBER, Math.max(0, alert - 0.35) * 1.1);
    mesh.scale.setScalar(0.8 + 0.28 * Math.sin(t * 4 + phase));
  });

  return (
    <mesh ref={meshRef} material={mat}>
      <sphereGeometry args={[0.038, 8, 6]} />
    </mesh>
  );
}

export function SocDataStreams({ quality }: { quality: SocQuality }) {
  const routes = useMemo(() => ROUTES.map((r) => ({ ...r, pd: buildPath(r.pts) })), []);
  if (quality === 'low') return null;

  return (
    <group>
      {routes.map((r, i) => (
        <group key={i}>
          <RouteLine pts={r.pts} color={r.color} />
          {Array.from({ length: r.pulses }).map((_, p) => (
            <StreamPulse
              key={p}
              pd={r.pd}
              color={r.color}
              speed={r.speed}
              offset={(r.offset + p / r.pulses) % 1}
              phase={i * 1.7 + p * 2.1}
            />
          ))}
        </group>
      ))}
    </group>
  );
}
