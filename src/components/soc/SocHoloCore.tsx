import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { socBoot, socState, type SocQuality } from '@/lib/soc/soc-state';
import { boxGeo, cylGeo, matAccent, matDarkMetal } from './shared';

/**
 * Cœur holographique du SOC, au centre de la salle :
 *  - socle technique + anneaux lumineux au sol
 *  - surface radar (canvas animé : balayage, échos, onde de choc)
 *  - globe wireframe + enveloppe fresnel + marqueurs de menace orbitants
 *  - anneaux orbitaux avec pulses
 *  - faisceau de projection volumétrique
 * Le niveau d'alerte (socState.alert) teinte l'ensemble vers l'ambre/rouge
 * lorsque la caméra approche de l'écran Threat Intelligence.
 */

const CORE_X = 0;
const CORE_Z = -0.9;
const GLOBE_Y = 2.05;
const RADAR_Y = 0.868;
const RADAR_R = 0.84;
const GLOBE_R = 0.7;

const AMBER = new THREE.Color('#fbbf24');
const tmpColor = new THREE.Color();

const markerGeo = new THREE.OctahedronGeometry(0.036, 0);
const MARKER_COLORS = ['#34e39a', '#fbbf24', '#fb7185'];

/* ─────────────── radar (canvas 2D) ─────────────── */

const RADAR_SIZE = 256;

function drawRadar(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, alert: number): void {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const R = w * 0.47;
  const amber = alert > 0.5;
  const rgb = amber ? '251, 191, 36' : '34, 211, 238';
  const rgbSoft = amber ? '253, 196, 90' : '125, 249, 255';

  // fond du disque
  const bg = ctx.createRadialGradient(cx, cy, R * 0.08, cx, cy, R);
  bg.addColorStop(0, 'rgba(8, 27, 35, 0.94)');
  bg.addColorStop(1, 'rgba(4, 12, 18, 0.94)');
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();

  // anneaux + croix
  ctx.strokeStyle = `rgba(${rgb}, 0.26)`;
  ctx.lineWidth = 1;
  for (const f of [0.33, 0.66, 1]) {
    ctx.beginPath();
    ctx.arc(cx, cy, R * f, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx - R, cy);
  ctx.lineTo(cx + R, cy);
  ctx.moveTo(cx, cy - R);
  ctx.lineTo(cx, cy + R);
  ctx.stroke();

  // graduations
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r0 = R * (i % 4 === 0 ? 0.9 : 0.95);
    ctx.strokeStyle = `rgba(${rgbSoft}, ${i % 4 === 0 ? 0.5 : 0.2})`;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    ctx.stroke();
  }

  // balayage radar (traînée de 26 secteurs)
  const sweep = t * (0.85 + alert * 1.1);
  const trail = 0.85;
  for (let k = 0; k < 26; k++) {
    const a1 = sweep - (k / 26) * trail;
    const a0 = sweep - ((k + 1) / 26) * trail;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, a0, a1);
    ctx.closePath();
    ctx.fillStyle = `rgba(${rgb}, ${(1 - k / 26) * 0.3})`;
    ctx.fill();
  }
  ctx.strokeStyle = `rgba(${rgbSoft}, 0.85)`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(sweep) * R, cy + Math.sin(sweep) * R);
  ctx.stroke();

  // échos qui s'allument au passage du balayage
  const blips: [number, number][] = [
    [0.6, 0.42],
    [2.4, 0.68],
    [3.7, 0.36],
    [4.9, 0.74],
    [1.5, 0.82],
    [5.7, 0.5],
  ];
  for (const [ang, rad] of blips) {
    const bx = cx + Math.cos(ang) * R * rad;
    const by = cy + Math.sin(ang) * R * rad;
    let d = (sweep - ang) % (Math.PI * 2);
    if (d < 0) d += Math.PI * 2;
    const k = Math.max(0, 1 - d / 2.2);
    if (k <= 0.02) continue;
    ctx.beginPath();
    ctx.arc(bx, by, 5 + k * 6, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${rgb}, ${0.18 * k})`;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${rgbSoft}, ${0.35 + 0.65 * k})`;
    ctx.fill();
  }

  // onde de choc périodique
  const wave = (t * 0.32) % 1;
  ctx.strokeStyle = `rgba(${rgb}, ${0.4 * (1 - wave)})`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, R * (0.15 + wave * 0.85), 0, Math.PI * 2);
  ctx.stroke();

  // libellé
  ctx.font = '700 11px ui-monospace, "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = `rgba(${rgbSoft}, 0.78)`;
  ctx.fillText(amber ? 'ALERTE // ANALYSE' : 'RADAR // SCAN ACTIF', cx, cy + R * 0.82);
}

function RadarSurface({ quality }: { quality: SocQuality }) {
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const canvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = RADAR_SIZE;
    c.height = RADAR_SIZE;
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
    drawRadar(ctx, RADAR_SIZE, RADAR_SIZE, 4.2, 0);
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
      const step = (quality === 'low' ? 240 : 90) * (1 + socState.perfLevel * 0.7);
      if (!still && now - last < step) return;
      last = now;
      drawRadar(ctx, RADAR_SIZE, RADAR_SIZE, still ? 4.2 : now / 1000, socState.alert);
      texture.needsUpdate = true;
      if (still) stillDrawn = true;
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [canvas, texture, quality]);

  return (
    <mesh position={[CORE_X, RADAR_Y, CORE_Z]} rotation-x={-Math.PI / 2}>
      <circleGeometry args={[RADAR_R, 48]} />
      <meshBasicMaterial
        ref={matRef}
        map={texture}
        transparent
        opacity={0}
        toneMapped={false}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ─────────────── globe holographique ─────────────── */

interface MarkerDef {
  pos: [number, number, number];
  kind: number;
  phase: number;
}

function buildMarkers(count: number): MarkerDef[] {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * 2.39996 + 0.7;
    const rad = GLOBE_R + 0.045;
    return {
      pos: [Math.cos(phi) * r * rad, y * rad, Math.sin(phi) * r * rad],
      kind: i % 4 === 0 ? 2 : i % 3 === 0 ? 1 : 0,
      phase: i * 1.37,
    };
  });
}

function HoloGlobe({ quality }: { quality: SocQuality }) {
  const groupRef = useRef<THREE.Group>(null);
  const markerRefs = useRef<(THREE.Mesh | null)[]>([]);
  const markerCount = quality === 'high' ? 9 : quality === 'medium' ? 7 : 4;
  const markers = useMemo(() => buildMarkers(markerCount), [markerCount]);

  const markerMats = useMemo(
    () =>
      markers.map(
        (m) =>
          new THREE.MeshBasicMaterial({
            color: MARKER_COLORS[m.kind],
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          }),
      ),
    [markers],
  );
  const wireMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        wireframe: true,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const fresnelMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color('#22d3ee') },
          uOpacity: { value: 0 },
          uTime: { value: 0 },
          uAlert: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uTime;
          uniform float uAlert;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float f = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.4);
            float scan = 0.84 + 0.16 * sin(vView.y * 44.0 + uTime * 3.4);
            vec3 col = mix(uColor, vec3(1.0, 0.74, 0.3), uAlert * 0.55);
            gl_FragColor = vec4(col * (0.3 + f * 1.7) * scan, uOpacity * (0.1 + f * 0.9));
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );

  useEffect(
    () => () => {
      markerMats.forEach((m) => m.dispose());
      wireMat.dispose();
      fresnelMat.dispose();
    },
    [markerMats, wireMat, fresnelMat],
  );

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const alert = socState.alert;
    const boot = Math.min(1, socState.reduced ? 1 : socBoot() * 1.15);
    const g = groupRef.current;
    if (g) {
      if (socState.reduced) {
        g.rotation.y = 0.55;
        g.position.y = 0;
      } else {
        const spin = 0.14 + Math.min(0.4, Math.abs(socState.scrollVel) * 0.16) + alert * 0.22;
        g.rotation.y += delta * spin;
        g.position.y = Math.sin(t * 0.9) * 0.035;
      }
    }

    fresnelMat.uniforms.uTime.value = socState.reduced ? 2.4 : t;
    fresnelMat.uniforms.uOpacity.value = boot * (0.62 + alert * 0.24);
    fresnelMat.uniforms.uAlert.value += (alert - fresnelMat.uniforms.uAlert.value) * Math.min(1, 3 * delta);
    (fresnelMat.uniforms.uColor.value as THREE.Color)
      .set('#22d3ee')
      .lerp(AMBER, fresnelMat.uniforms.uAlert.value * 0.25);
    wireMat.opacity = boot * (0.2 + 0.05 * Math.sin(t * 1.6) + alert * 0.08);

    markers.forEach((m, i) => {
      const mesh = markerRefs.current[i];
      const mat = markerMats[i];
      if (!mesh || !mat) return;
      const speed = m.kind === 2 ? 3.2 + alert * 3.5 : 1.8;
      const pulse = 0.5 + 0.5 * Math.sin(t * speed + m.phase);
      mat.opacity = boot * (m.kind === 0 ? 0.5 + 0.25 * pulse : 0.62 + 0.38 * pulse);
      const s = (m.kind === 2 ? 1.2 : 0.85) * (0.85 + 0.3 * pulse);
      mesh.scale.setScalar(s);
    });
  });

  return (
    <group ref={groupRef} position={[CORE_X, GLOBE_Y, CORE_Z]}>
      <mesh material={wireMat}>
        <sphereGeometry args={[GLOBE_R, 20, 14]} />
      </mesh>
      <mesh material={fresnelMat} scale={0.94}>
        <sphereGeometry args={[GLOBE_R, 32, 24]} />
      </mesh>
      {markers.map((m, i) => (
        <mesh
          key={i}
          ref={(el) => {
            markerRefs.current[i] = el;
          }}
          position={m.pos}
          geometry={markerGeo}
          material={markerMats[i]}
        />
      ))}
    </group>
  );
}

/* ─────────────── anneaux orbitaux ─────────────── */

interface OrbitDef {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  color: string;
  phase: number;
  reverse?: boolean;
}

const ORBIT_DEFS: OrbitDef[] = [
  { radius: 0.92, tilt: [0.35, 0, 0.18], speed: 0.5, color: '#22d3ee', phase: 0 },
  { radius: 1.02, tilt: [-0.42, 0.3, 0.9], speed: 0.34, color: '#34e39a', phase: 1.6, reverse: true },
  { radius: 1.12, tilt: [0.9, 0.5, -0.4], speed: 0.26, color: '#38bdf8', phase: 3.1 },
];

function OrbitRing({ radius, tilt, speed, color, phase, reverse = false }: OrbitDef) {
  const spinRef = useRef<THREE.Group>(null);
  const ringMat = useMemo(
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
  const pulseMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#e0fbff',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  useEffect(
    () => () => {
      ringMat.dispose();
      pulseMat.dispose();
    },
    [ringMat, pulseMat],
  );

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const alert = socState.alert;
    const spin = spinRef.current;
    if (spin && !socState.reduced) {
      spin.rotation.z +=
        delta * speed * (reverse ? -1 : 1) * (1 + Math.min(1.2, Math.abs(socState.scrollVel) * 0.35) + alert * 0.6);
    }
    const fade = Math.min(1, socState.reduced ? 1 : socBoot() * 1.15);
    ringMat.opacity = fade * (0.32 + 0.12 * Math.sin(t * 1.3 + phase));
    pulseMat.opacity = fade * (0.72 + 0.28 * Math.sin(t * 2.6 + phase));
    pulseMat.color.set('#e0fbff').lerp(AMBER, alert * 0.6);
  });

  return (
    <group position={[CORE_X, GLOBE_Y, CORE_Z]} rotation={tilt}>
      <group ref={spinRef} rotation-z={phase}>
        <mesh material={ringMat}>
          <torusGeometry args={[radius, 0.007, 6, 72]} />
        </mesh>
        <mesh position={[radius, 0, 0]} material={pulseMat}>
          <sphereGeometry args={[0.032, 10, 8]} />
        </mesh>
        <mesh position={[-radius, 0, 0]} material={pulseMat} scale={0.6}>
          <sphereGeometry args={[0.032, 10, 8]} />
        </mesh>
      </group>
    </group>
  );
}

/* ─────────────── faisceau de projection ─────────────── */

function ProjectionBeam() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uColor: { value: new THREE.Color('#22d3ee') },
          uAlert: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uColor;
          uniform float uAlert;
          varying vec2 vUv;
          void main() {
            float fade = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.78, 1.0, vUv.y));
            float stripes = 0.72 + 0.28 * sin(vUv.y * 88.0 - uTime * 5.0 + vUv.x * 26.0);
            vec3 col = mix(uColor, vec3(1.0, 0.75, 0.3), uAlert * 0.45);
            gl_FragColor = vec4(col * stripes, uOpacity * fade);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);

  useFrame(({ clock }, delta) => {
    const lowPerf = socState.quality === 'low' || socState.perfLevel >= 2;
    const boot = Math.min(1, socState.reduced ? 1 : socBoot() * 1.1);
    const target = lowPerf ? 0 : boot * (0.13 + socState.alert * 0.045);
    const u = mat.uniforms;
    u.uOpacity.value += (target - (u.uOpacity.value as number)) * Math.min(1, 4 * delta);
    u.uTime.value = socState.reduced ? 1.5 : clock.elapsedTime;
    u.uAlert.value += (socState.alert - (u.uAlert.value as number)) * Math.min(1, 3 * delta);
  });

  return (
    <mesh position={[CORE_X, 1.45, CORE_Z]} material={mat}>
      <cylinderGeometry args={[0.82, 0.2, 1.06, 32, 1, true]} />
    </mesh>
  );
}

/* ─────────────── socle ─────────────── */

function Pedestal() {
  const ringRef = useRef<THREE.Mesh>(null);
  const ringMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const outerMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  useEffect(
    () => () => {
      ringMat.dispose();
      outerMat.dispose();
    },
    [ringMat, outerMat],
  );

  useFrame(({ clock }) => {
    const t = socState.reduced ? 0 : clock.elapsedTime;
    const alert = socState.alert;
    const boot = Math.min(1, socState.reduced ? 1 : socBoot() * 1.15);
    ringMat.color.copy(tmpColor.set('#22d3ee')).lerp(AMBER, alert * 0.75);
    ringMat.opacity = boot * (0.55 + 0.25 * Math.sin(t * 1.8));
    outerMat.opacity = boot * (0.16 + 0.06 * Math.sin(t * 1.1 + 1));
    outerMat.color.set('#38bdf8').lerp(AMBER, alert * 0.5);
    if (ringRef.current) {
      const s = 1 + 0.018 * Math.sin(t * 1.6) + alert * 0.025;
      ringRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[CORE_X, 0, CORE_Z]}>
      {/* embase, fût et plateau */}
      <mesh position={[0, 0.035, 0]} scale={[0.9, 0.07, 0.9]} geometry={cylGeo} material={matDarkMetal} />
      <mesh position={[0, 0.44, 0]} scale={[0.34, 0.76, 0.34]} geometry={cylGeo} material={matAccent} />
      <mesh position={[0, 0.83, 0]} scale={[0.98, 0.06, 0.98]} geometry={cylGeo} material={matDarkMetal} />
      {/* liseré lumineux du plateau */}
      <mesh position={[0, 0.87, 0]} rotation-x={Math.PI / 2} material={ringMat}>
        <torusGeometry args={[0.9, 0.016, 8, 64]} />
      </mesh>
      {/* anneaux au sol */}
      <mesh ref={ringRef} position={[0, 0.018, 0]} rotation-x={-Math.PI / 2} material={ringMat}>
        <ringGeometry args={[1.06, 1.14, 56]} />
      </mesh>
      <mesh position={[0, 0.016, 0]} rotation-x={-Math.PI / 2} material={outerMat}>
        <ringGeometry args={[1.52, 1.56, 64]} />
      </mesh>
      {/* diodes verticales autour du fût */}
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2;
        return (
          <mesh
            key={i}
            position={[Math.sin(a) * 0.36, 0.48, Math.cos(a) * 0.36]}
            rotation-y={a}
            scale={[0.09, 0.26, 0.02]}
            geometry={boxGeo}
            material={ringMat}
          />
        );
      })}
    </group>
  );
}

/* ─────────────── assemblage ─────────────── */

export function SocHoloCore({ quality }: { quality: SocQuality }) {
  const ringCount = quality === 'high' ? 3 : quality === 'medium' ? 2 : 1;
  return (
    <group>
      <Pedestal />
      <ProjectionBeam />
      <RadarSurface quality={quality} />
      <HoloGlobe quality={quality} />
      {ORBIT_DEFS.slice(0, ringCount).map((o, i) => (
        <OrbitRing key={i} {...o} />
      ))}
    </group>
  );
}
