import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState } from '@/lib/soc/soc-state';
import { boxGeo, matDarkMetal } from './shared';

/**
 * Zone projets (scène 5) : panneaux flottants le long du mur droit,
 * illustrant les projets réels du portfolio (texte procédural, pas de
 * captures inventées). L'illumination suit la progression de scroll.
 */

interface PanelDef {
  name: string;
  tag: string;
  accent: string;
  y: number;
  z: number;
}

const PANELS: PanelDef[] = [
  { name: 'TOGO-SHIELD', tag: 'Anti-phishing', accent: '#00d47e', y: 2.9, z: -4.8 },
  { name: 'Ro0t CLI', tag: 'Rust · Audit réseau', accent: '#f97316', y: 2.1, z: -3.6 },
  { name: 'CodeAlpha Sniffer', tag: 'Réseau · Python', accent: '#38bdf8', y: 3.0, z: -2.4 },
  { name: 'CyberSafe Online', tag: 'Anti-fraude', accent: '#34d399', y: 2.2, z: -1.2 },
  { name: 'TradeLink SaaS', tag: 'B2B · SaaS', accent: '#f59e0b', y: 3.0, z: 0.0 },
  { name: 'TradeVault PRO', tag: 'Trading · SaaS', accent: '#8b5cf6', y: 2.2, z: 1.2 },
  { name: 'PROSPECTiA', tag: 'CRM · FastAPI', accent: '#22d3ee', y: 3.0, z: 2.4 },
  { name: 'Prospect IA', tag: 'IA · Outreach', accent: '#f472b6', y: 2.2, z: 3.6 },
];

const TEX_W = 384;
const TEX_H = 192;

function drawPanel(canvas: HTMLCanvasElement, def: PanelDef, active: boolean, t: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = TEX_W;
  const h = TEX_H;
  ctx.fillStyle = active ? '#0b1620' : '#070d13';
  ctx.fillRect(0, 0, w, h);
  // bordure accent
  ctx.strokeStyle = def.accent;
  ctx.globalAlpha = active ? 0.95 : 0.4;
  ctx.lineWidth = active ? 4 : 2;
  ctx.strokeRect(4, 4, w - 8, h - 8);
  ctx.globalAlpha = 1;
  // balayage discret
  if (active) {
    const sy = ((t * 60) % (h + 40)) - 20;
    const g = ctx.createLinearGradient(0, sy - 18, 0, sy + 18);
    g.addColorStop(0, 'rgba(34,211,238,0)');
    g.addColorStop(0.5, 'rgba(34,211,238,0.12)');
    g.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = g;
    ctx.fillRect(6, sy - 18, w - 12, 36);
  }
  ctx.font = '700 30px "Space Grotesk", ui-sans-serif, sans-serif';
  ctx.fillStyle = active ? '#e2eef8' : '#93a7b8';
  ctx.fillText(def.name, 22, 78);
  ctx.font = '500 18px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = def.accent;
  ctx.fillText(def.tag.toUpperCase(), 22, 116);
  ctx.font = '600 14px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = '#5d7183';
  ctx.fillText(active ? '▶ PROJET ACTIF' : 'GITHUB · DÉMO', 22, 154);
}

function Panel({ def, index }: { def: PanelDef; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = TEX_W;
    canvas.height = TEX_H;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    return { canvas, tex };
  }, []);
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: texture.tex, toneMapped: false, transparent: true, opacity: 0 }),
    [texture],
  );
  // initialisation décalée par index → jamais7 dessins dans la même frame
  const lastDraw = useRef(typeof performance !== 'undefined' ? performance.now() + index * 20 : 0);
  const activeRef = useRef(0);

  useEffect(
    () => () => {
      texture.tex.dispose();
      mat.dispose();
    },
    [texture, mat],
  );

  useFrame(({ clock }) => {
    const now = performance.now();
    // progression des panneaux selon le scroll section projets (actif = socState.activePanel)
    const isActive = socState.activePanel === index;
    activeRef.current += ((isActive ? 1 : 0) - activeRef.current) * 0.1;

    const mesh = meshRef.current;
    if (!mesh) return;
    // flottement doux
    if (!socState.reduced) {
      mesh.position.y = def.y + Math.sin(clock.elapsedTime * 0.7 + index) * 0.06;
      mesh.rotation.y = -0.62 + Math.sin(clock.elapsedTime * 0.4 + index * 0.7) * 0.05;
    } else {
      mesh.rotation.y = -0.62;
    }
    // allumage progressif (montée en scène)
    const boot = socBoot();
    mat.opacity = boot * (0.55 + 0.45 * activeRef.current);

    if (now - lastDraw.current > 140) {
      lastDraw.current = now;
      drawPanel(texture.canvas, def, activeRef.current > 0.5, clock.elapsedTime);
      texture.tex.needsUpdate = true;
    }
  });

  return (
    <group position={[7.3, def.y, def.z]}>
      <mesh ref={meshRef} rotation-y={-0.62} material={mat}>
        <planeGeometry args={[1.7, 0.85]} />
      </mesh>
      {/* support mural */}
      <mesh position={[0.06, -0.62, 0]} scale={[0.06, 0.4, 0.06]} material={matDarkMetal} geometry={boxGeo} />
    </group>
  );
}

export function SocProjectPanels() {
  // l'index actif est lu dans useFrame via socState.activePanel (écrit par le scroll)
  return (
    <group>
      {PANELS.map((p, i) => (
        <Panel key={p.name} def={p} index={i} />
      ))}
    </group>
  );
}
