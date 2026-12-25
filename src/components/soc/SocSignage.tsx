import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState, type SocQuality } from '@/lib/soc/soc-state';

/**
 * Signalétique du SOC :
 *  - bandeau défilant au-dessus du mur d'écrans (ticker canvas)
 *  - deux panneaux muraux verticaux : niveau de menace et santé système
 *  - marquage holographique au sol « SOC-07 // BLUE TEAM »
 * Les couleurs et certaines valeurs réagissent à socState.alert.
 */

const MONO = 'ui-monospace, "JetBrains Mono", "Cascadia Mono", monospace';
const DISPLAY = '"Space Grotesk", "Segoe UI", system-ui, sans-serif';
const AMBER = new THREE.Color('#fbbf24');

/* ─────────────── ticker ─────────────── */

const TICKER_W = 1024;
const TICKER_H = 64;
const TICKER_TEXT =
  'SOC-07 // SUPERVISION EN TEMPS RÉEL   ●   SURVEILLANCE RÉSEAU ACTIVE   ●   THREAT INTEL : FLUX ANALYSÉ   ●   BLUE TEAM // DÉTECTION & RÉPONSE   ●   TOGO-SHIELD EN LIGNE';

function drawTicker(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, alert: number): void {
  ctx.clearRect(0, 0, w, h);
  ctx.font = `700 30px ${MONO}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  const segW = ctx.measureText(TICKER_TEXT).width + 90;
  const shift = (t * 62) % segW;

  const r = Math.round(125 + (251 - 125) * alert);
  const g = Math.round(249 + (191 - 249) * alert);
  const b = Math.round(255 + (36 - 255) * alert);
  ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.92)`;
  ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.85)`;
  ctx.shadowBlur = 10;
  const y = h / 2 + 1;
  for (let x = -shift; x < w; x += segW) {
    ctx.fillText(TICKER_TEXT, x, y);
  }
  ctx.shadowBlur = 0;

  // évanouissement sur les bords
  ctx.globalCompositeOperation = 'destination-out';
  const fade = ctx.createLinearGradient(0, 0, w, 0);
  fade.addColorStop(0, 'rgba(0, 0, 0, 1)');
  fade.addColorStop(0.08, 'rgba(0, 0, 0, 0)');
  fade.addColorStop(0.92, 'rgba(0, 0, 0, 0)');
  fade.addColorStop(1, 'rgba(0, 0, 0, 1)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';
}

function Ticker({ quality }: { quality: SocQuality }) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const canvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = TICKER_W;
    c.height = TICKER_H;
    return c;
  }, []);
  const texture = useMemo(() => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [canvas]);
  useEffect(() => () => texture.dispose(), [texture]);

  useEffect(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawTicker(ctx, TICKER_W, TICKER_H, 0, 0);
    texture.needsUpdate = true;

    let raf = 0;
    let last = 0;
    let stillDrawn = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (matRef.current) {
        // discret dans le hero (derrière le titre), plus présent dans la salle
        const dim = socState.sceneFloat < 0.8 ? 0.4 : 0.82;
        matRef.current.opacity = Math.min(1, socState.reduced ? 1 : socBoot() * 1.15) * dim;
      }
      const still = socState.reduced || socState.perfLevel >= 2;
      if (still && stillDrawn) return;
      if (!still) stillDrawn = false;
      const step = (quality === 'low' ? 60 : 36) * (1 + socState.perfLevel * 0.9);
      if (!still && now - last < step) return;
      last = now;
      drawTicker(ctx, TICKER_W, TICKER_H, still ? 0 : now / 1000, socState.alert);
      texture.needsUpdate = true;
      if (still) stillDrawn = true;
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [canvas, texture, quality]);

  return (
    <mesh position={[0, 3.93, -5.92]}>
      <planeGeometry args={[11, 0.6875]} />
      <meshBasicMaterial
        ref={matRef}
        map={texture}
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ─────────────── panneaux muraux ─────────────── */

const BOARD_W = 256;
const BOARD_H = 384;

function drawBoard(
  ctx: CanvasRenderingContext2D,
  variant: 'threat' | 'system',
  t: number,
  alert: number,
  upSec: number,
): void {
  const w = BOARD_W;
  const h = BOARD_H;
  const threat = variant === 'threat';
  ctx.clearRect(0, 0, w, h);

  const level = alert < 0.3 ? 0 : alert < 0.65 ? 1 : 2;
  const levelColor = ['52, 227, 154', '251, 191, 36', '251, 113, 133'][level];
  const accent = threat ? levelColor : '52, 227, 154';
  const soft = threat
    ? level === 0
      ? '186, 247, 227'
      : level === 1
        ? '253, 230, 138'
        : '254, 202, 202'
    : '186, 247, 227';

  // panneau + cadre
  ctx.fillStyle = 'rgba(5, 13, 19, 0.93)';
  ctx.fillRect(2, 2, w - 4, h - 4);
  ctx.strokeStyle = `rgba(${accent}, 0.5)`;
  ctx.lineWidth = 2;
  ctx.strokeRect(6, 6, w - 12, h - 12);

  // coins accentués
  ctx.strokeStyle = `rgba(${accent}, 0.95)`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(6, 34);
  ctx.lineTo(6, 6);
  ctx.lineTo(34, 6);
  ctx.moveTo(w - 34, 6);
  ctx.lineTo(w - 6, 6);
  ctx.lineTo(w - 6, 34);
  ctx.moveTo(6, h - 34);
  ctx.lineTo(6, h - 6);
  ctx.lineTo(34, h - 6);
  ctx.moveTo(w - 34, h - 6);
  ctx.lineTo(w - 6, h - 6);
  ctx.lineTo(w - 6, h - 34);
  ctx.stroke();

  // en-tête
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = `700 13px ${MONO}`;
  ctx.fillStyle = `rgba(${soft}, 0.8)`;
  ctx.fillText(threat ? 'SOC-07 // MENACE' : 'SOC-07 // SYSTÈME', 24, 38);

  const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 4.2));
  ctx.beginPath();
  ctx.arc(w - 34, 34, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${accent}, ${blink})`;
  ctx.fill();
  ctx.textAlign = 'right';
  ctx.font = `700 10px ${MONO}`;
  ctx.fillStyle = `rgba(${soft}, 0.55)`;
  ctx.fillText('LIVE', w - 46, 38);
  ctx.textAlign = 'left';

  // séparateur
  ctx.strokeStyle = `rgba(${accent}, 0.25)`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(24, 52);
  ctx.lineTo(w - 24, 52);
  ctx.stroke();

  ctx.font = `700 12px ${MONO}`;
  ctx.fillStyle = `rgba(${soft}, 0.62)`;
  ctx.fillText(threat ? 'NIVEAU DE MENACE' : 'UPTIME DE LA SESSION', 24, 80);

  if (threat) {
    const labels = ['FAIBLE', 'MODÉRÉ', 'ÉLEVÉ'];
    ctx.font = `900 42px ${DISPLAY}`;
    ctx.fillStyle = `rgba(${levelColor}, 0.98)`;
    ctx.fillText(labels[level], 22, 132);

    // jauge à 6 segments
    const filled = 2 + level * 2;
    for (let i = 0; i < 6; i++) {
      const x = 24 + i * 34;
      const bh = 34 + i * 5;
      const y = 214 - bh;
      const on = i < filled;
      const pulse = on && i === filled - 1 ? 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 3.4)) : 1;
      ctx.fillStyle = on ? `rgba(${levelColor}, ${0.85 * pulse})` : 'rgba(255, 255, 255, 0.07)';
      ctx.fillRect(x, y, 26, bh);
      ctx.strokeStyle = `rgba(${soft}, ${on ? 0.55 : 0.16})`;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, 25, bh - 1);
    }

    ctx.font = `700 11px ${MONO}`;
    ctx.fillStyle = `rgba(${soft}, 0.55)`;
    ctx.fillText('SCÉNARIO : SIMULATION', 24, 240);
    ctx.fillText('ÉVÉNEMENTS / MIN', 24, 268);

    // grille + sparkline
    ctx.strokeStyle = 'rgba(186, 238, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      const gy = 286 + i * 27;
      ctx.beginPath();
      ctx.moveTo(24, gy);
      ctx.lineTo(w - 24, gy);
      ctx.stroke();
    }
    const sample = (i: number): number =>
      Math.min(1, Math.max(0, 0.5 + 0.28 * Math.sin(t * 1.6 + i * 0.6) + 0.14 * Math.sin(t * 3.3 + i * 1.4)));
    ctx.beginPath();
    for (let i = 0; i <= 22; i++) {
      const x = 24 + (208 * i) / 22;
      const y = 340 - sample(i) * 54;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${levelColor}, 0.95)`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w - 24, 340 - sample(22) * 54, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${levelColor})`;
    ctx.fill();

    ctx.font = `700 12px ${MONO}`;
    ctx.fillStyle = `rgba(${soft}, 0.66)`;
    ctx.textAlign = 'left';
    ctx.fillText('ID: THR-042', 24, 368);
    ctx.textAlign = 'right';
    ctx.fillText(level === 0 ? 'AUTO' : 'RENFORCÉ', w - 24, 368);
    ctx.textAlign = 'left';
  } else {
    const mm = String(Math.floor(upSec / 60)).padStart(2, '0');
    const ss = String(Math.floor(upSec % 60)).padStart(2, '0');
    ctx.font = `900 42px ${DISPLAY}`;
    ctx.fillStyle = `rgba(${accent}, 0.98)`;
    ctx.fillText(`${mm}:${ss}`, 22, 134);

    const rows: [string, string][] = [
      ['NOEUDS', '12 / 12'],
      ['CAPTEURS', '24 / 24'],
      ['DÉBIT', `${(0.9 + 0.35 * Math.sin(t * 0.9) + 0.12 * Math.sin(t * 2.3)).toFixed(2)} Gb/s`],
      ['LATENCE', `${Math.round(11 + 3 * Math.sin(t * 1.4 + 1))} ms`],
    ];
    rows.forEach(([label, value], i) => {
      const y = 172 + i * 28;
      ctx.font = `700 12px ${MONO}`;
      ctx.textAlign = 'left';
      ctx.fillStyle = `rgba(${soft}, 0.55)`;
      ctx.fillText(label, 24, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = `rgba(${soft}, 0.92)`;
      ctx.fillText(value, w - 24, y);
    });
    ctx.textAlign = 'left';

    // égaliseur
    for (let i = 0; i < 12; i++) {
      const bh = 10 + 46 * Math.abs(Math.sin(t * (1.4 + (i % 3) * 0.5) + i * 0.9));
      const x = 24 + i * 17.5;
      ctx.fillStyle = `rgba(${accent}, ${0.35 + 0.5 * (i % 3 === 0 ? 1 : 0.6)})`;
      ctx.fillRect(x, 346 - bh, 11, bh);
    }

    ctx.font = `700 12px ${MONO}`;
    ctx.fillStyle = `rgba(${accent}, 0.9)`;
    ctx.fillText('STATUT : EN LIGNE', 24, 368);
  }
}

function StatusBoard({
  variant,
  position,
}: {
  variant: 'threat' | 'system';
  position: [number, number, number];
}) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const canvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = BOARD_W;
    c.height = BOARD_H;
    return c;
  }, []);
  const texture = useMemo(() => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [canvas]);
  useEffect(() => () => texture.dispose(), [texture]);

  useEffect(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawBoard(ctx, variant, 0, 0, 42);
    texture.needsUpdate = true;

    let raf = 0;
    let last = 0;
    let stillDrawn = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (matRef.current) {
        matRef.current.opacity = Math.min(1, socState.reduced ? 1 : socBoot() * 1.15);
      }
      const still = socState.reduced || socState.perfLevel >= 2;
      if (still && stillDrawn) return;
      if (!still) stillDrawn = false;
      const step = 480 * (1 + socState.perfLevel * 0.5);
      if (!still && now - last < step) return;
      last = now;
      const upSec = still ? 42 : socState.bootAt ? Math.max(0, (now - socState.bootAt) / 1000) : 0;
      drawBoard(ctx, variant, still ? 0 : now / 1000, socState.alert, upSec);
      texture.needsUpdate = true;
      if (still) stillDrawn = true;
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [canvas, texture, variant]);

  return (
    <mesh position={position}>
      <planeGeometry args={[1.15, 1.725]} />
      <meshBasicMaterial
        ref={matRef}
        map={texture}
        transparent
        opacity={0}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ─────────────── marquage au sol ─────────────── */

const STENCIL_W = 512;
const STENCIL_H = 160;

function FloorStencil() {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const canvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = STENCIL_W;
    c.height = STENCIL_H;
    return c;
  }, []);
  const texture = useMemo(() => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [canvas]);

  useEffect(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, STENCIL_W, STENCIL_H);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 84px ${DISPLAY}`;
    ctx.fillStyle = 'rgba(125, 249, 255, 0.9)';
    ctx.fillText('SOC-07', STENCIL_W / 2, STENCIL_H / 2 - 22);
    ctx.font = `700 22px ${MONO}`;
    ctx.fillStyle = 'rgba(52, 227, 154, 0.9)';
    ctx.fillText('// BLUE TEAM — ZONE DE SUPERVISION //', STENCIL_W / 2, STENCIL_H / 2 + 46);
    texture.needsUpdate = true;
  }, [canvas, texture]);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(() => {
    if (!matRef.current) return;
    matRef.current.opacity = 0.32 * Math.min(1, socState.reduced ? 1 : socBoot() * 1.2);
    matRef.current.color.set('#ffffff').lerp(AMBER, socState.alert * 0.6);
  });

  return (
    <mesh position={[0, 0.022, 4.4]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[4.6, 1.4375]} />
      <meshBasicMaterial
        ref={matRef}
        map={texture}
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ─────────────── assemblage ─────────────── */

export function SocSignage({ quality }: { quality: SocQuality }) {
  const detailed = quality !== 'low';
  return (
    <group>
      <Ticker quality={quality} />
      {detailed && (
        <>
          <StatusBoard variant="threat" position={[-7.02, 3.06, -5.93]} />
          <StatusBoard variant="system" position={[7.02, 3.06, -5.93]} />
          <FloorStencil />
        </>
      )}
    </group>
  );
}
