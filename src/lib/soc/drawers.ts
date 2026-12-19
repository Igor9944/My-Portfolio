import type { ScreenId } from '@/lib/soc/soc-screens';

/**
 * Dessinateurs des 6 écrans du SOC — canvas 2D → CanvasTexture.
 * TOUTES les données affichées sont des SIMULATIONS décoratives (badge DEMO).
 * Palette : cyan #22d3ee, bleu #38bdf8, vert #34e39a, ambre #fbbf24, rouge #f43f5e.
 */

export interface ScreenCtx {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  t: number; // temps (s)
}

const BG = '#05080d';
const PANEL = '#0a121a';
const LINE = '#13222f';
const TEXT = '#9fb4c7';
const BRIGHT = '#e2eef8';
const CYAN = '#22d3ee';
const BLUE = '#38bdf8';
const GREEN = '#34e39a';
const AMBER = '#fbbf24';
const RED = '#f43f5e';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

/** Bruit pseudo-aléatoire déterministe (animable, sans Math.random par frame). */
const wave = (t: number, seed: number, speed = 1): number =>
  Math.sin(t * speed + seed) * 0.6 + Math.sin(t * speed * 0.37 + seed * 2.3) * 0.4;

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function header(sc: ScreenCtx, title: string) {
  const { ctx, w, t } = sc;
  ctx.fillStyle = '#081018';
  ctx.fillRect(0, 0, w, 34);
  ctx.fillStyle = CYAN;
  ctx.fillRect(0, 33, w, 1);
  ctx.font = `600 14px ${MONO}`;
  ctx.fillStyle = BRIGHT;
  ctx.fillText(title, 14, 22);
  // badge DEMO
  ctx.font = `700 10px ${MONO}`;
  const bw = 58;
  roundRect(ctx, w - bw - 86, 9, bw, 16, 4);
  ctx.fillStyle = 'rgba(244,63,94,0.22)';
  ctx.fill();
  ctx.fillStyle = '#fda4af';
  ctx.fillText('DEMO', w - bw - 74, 21);
  // horloge simulée
  ctx.font = `11px ${MONO}`;
  ctx.fillStyle = TEXT;
  const hh = String(9 + (Math.floor(t / 60) % 12)).padStart(2, '0');
  const mm = String(Math.floor(t) % 60).padStart(2, '0');
  const ss = String(Math.floor(t * 10) % 10);
  ctx.fillText(`${hh}:${mm}:${ss} UTC`, w - 76, 21);
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.arc(w - 84, 16, 3, 0, Math.PI * 2);
  ctx.fill();
}

function footer(sc: ScreenCtx, note: string) {
  const { ctx, w, h } = sc;
  ctx.font = `10px ${MONO}`;
  ctx.fillStyle = '#5d7183';
  ctx.fillText(note, 14, h - 8);
  ctx.fillStyle = '#33465a';
  ctx.fillText('SIMULATION', w - 74, h - 8);
}

/* ─────────────────────────── 1. DASHBOARD ─────────────────────────── */

export function drawDashboard(sc: ScreenCtx) {
  const { ctx, w, h, t } = sc;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  header(sc, 'SOC OVERVIEW');

  // 4 KPI
  const kpis: [string, string, string][] = [
    ['ÉTAT SYSTÈME', 'OPTIMAL', GREEN],
    ['ÉVÉNEMENTS/MIN', String(214 + Math.round(wave(t, 1) * 24)), CYAN],
    ['ALERTES OUVERTES', String(5 + Math.round(Math.abs(wave(t, 2)) * 3)), AMBER],
    ['DISPONIBILITÉ', '99.95%', BLUE],
  ];
  const kw = (w - 42) / 4;
  kpis.forEach(([label, value, color], i) => {
    const x = 14 + i * (kw + 5);
    ctx.fillStyle = PANEL;
    roundRect(ctx, x, 44, kw, 52, 6);
    ctx.fill();
    ctx.strokeStyle = LINE;
    ctx.stroke();
    ctx.font = `9px ${MONO}`;
    ctx.fillStyle = TEXT;
    ctx.fillText(label, x + 8, 60);
    ctx.font = `700 18px ${MONO}`;
    ctx.fillStyle = color;
    ctx.fillText(value, x + 8, 84);
  });

  // sparkline (tendance)
  ctx.fillStyle = PANEL;
  roundRect(ctx, 14, 104, w * 0.56, h - 142, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();
  ctx.font = `10px ${MONO}`;
  ctx.fillStyle = TEXT;
  ctx.fillText('TENDANCE ÉVÉNEMENTS — 24H (demo)', 24, 122);
  const sx = 24;
  const sy = 134;
  const sw = w * 0.56 - 20;
  const sh = h - 186;
  ctx.strokeStyle = '#153041';
  for (let g = 0; g <= 4; g++) {
    const gy = sy + (sh / 4) * g;
    ctx.beginPath();
    ctx.moveTo(sx, gy);
    ctx.lineTo(sx + sw, gy);
    ctx.stroke();
  }
  ctx.beginPath();
  for (let px = 0; px <= sw; px += 3) {
    const v = wave(t + px * 0.02, 3) * 0.35 + wave(t + px * 0.05, 7) * 0.2;
    const y = sy + sh / 2 - v * sh * 0.7;
    if (px === 0) ctx.moveTo(sx, y);
    else ctx.lineTo(sx + px, y);
  }
  ctx.strokeStyle = CYAN;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.lineWidth = 1;

  // barres catégories
  const bx = w * 0.56 + 24;
  const bw2 = w - bx - 14;
  ctx.fillStyle = PANEL;
  roundRect(ctx, bx, 104, bw2, h - 142, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();
  ctx.font = `10px ${MONO}`;
  ctx.fillStyle = TEXT;
  ctx.fillText('RÉPARTITION CATÉGORIES', bx + 10, 122);
  const cats: [string, number, string][] = [
    ['Réseau', 0.78, CYAN],
    ['Identité', 0.55, BLUE],
    ['Malware', 0.32, RED],
    ['Applicatif', 0.62, GREEN],
  ];
  cats.forEach(([label, base, color], i) => {
    const y = 140 + i * 24;
    const v = Math.min(0.95, Math.max(0.12, base + wave(t, 10 + i) * 0.08));
    ctx.fillStyle = TEXT;
    ctx.font = `10px ${MONO}`;
    ctx.fillText(label, bx + 10, y + 8);
    const trackX = bx + 76;
    const trackW = bw2 - 90;
    ctx.fillStyle = '#0e1a24';
    roundRect(ctx, trackX, y, trackW, 10, 4);
    ctx.fill();
    ctx.fillStyle = color;
    roundRect(ctx, trackX, y, trackW * v, 10, 4);
    ctx.fill();
    ctx.fillStyle = BRIGHT;
    ctx.font = `9px ${MONO}`;
    ctx.fillText(`${Math.round(v * 100)}%`, trackX + trackW - 28, y + 8);
  });
  footer(sc, 'Flux simulé — aucune donnée réelle du visiteur');
}

/* ─────────────────────────── 2. RÉSEAU ─────────────────────────── */

interface NetNode {
  id: string;
  label: string;
  x: number;
  y: number;
  r: number;
  color: string;
  kind: 'srv' | 'fw' | 'wks' | 'rtr';
}

const NET_NODES: NetNode[] = [
  { id: 'rtr', label: 'RTR-01', x: 0.5, y: 0.18, r: 12, color: BLUE, kind: 'rtr' },
  { id: 'fw', label: 'FW-01', x: 0.5, y: 0.38, r: 13, color: RED, kind: 'fw' },
  { id: 'srv1', label: 'WEB-01', x: 0.24, y: 0.62, r: 11, color: CYAN, kind: 'srv' },
  { id: 'srv2', label: 'DB-01', x: 0.5, y: 0.68, r: 11, color: CYAN, kind: 'srv' },
  { id: 'srv3', label: 'API-01', x: 0.76, y: 0.62, r: 11, color: CYAN, kind: 'srv' },
  { id: 'wks1', label: 'WKS-07', x: 0.16, y: 0.86, r: 9, color: GREEN, kind: 'wks' },
  { id: 'wks2', label: 'WKS-12', x: 0.42, y: 0.88, r: 9, color: GREEN, kind: 'wks' },
  { id: 'wks3', label: 'WKS-21', x: 0.7, y: 0.88, r: 9, color: GREEN, kind: 'wks' },
  { id: 'wks4', label: 'IOT-03', x: 0.88, y: 0.84, r: 9, color: AMBER, kind: 'wks' },
];

const NET_EDGES: [string, string][] = [
  ['rtr', 'fw'],
  ['fw', 'srv1'],
  ['fw', 'srv2'],
  ['fw', 'srv3'],
  ['srv1', 'wks1'],
  ['srv2', 'wks2'],
  ['srv3', 'wks3'],
  ['srv3', 'wks4'],
  ['srv1', 'srv2'],
];

export function drawNetwork(sc: ScreenCtx) {
  const { ctx, w, h, t } = sc;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  header(sc, 'NETWORK MONITORING');

  const mapX = 14;
  const mapY = 44;
  const mapW = w * 0.66;
  const mapH = h - 88;
  ctx.fillStyle = '#070d14';
  roundRect(ctx, mapX, mapY, mapW, mapH, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();
  // grille radar
  ctx.strokeStyle = 'rgba(34,211,238,0.07)';
  for (let gx = mapX + 18; gx < mapX + mapW; gx += 26) {
    ctx.beginPath();
    ctx.moveTo(gx, mapY);
    ctx.lineTo(gx, mapY + mapH);
    ctx.stroke();
  }
  for (let gy = mapY + 18; gy < mapY + mapH; gy += 26) {
    ctx.beginPath();
    ctx.moveTo(mapX, gy);
    ctx.lineTo(mapX + mapW, gy);
    ctx.stroke();
  }

  const pos = (n: NetNode) => ({ x: mapX + n.x * mapW, y: mapY + n.y * mapH });

  // arêtes
  NET_EDGES.forEach(([a, b], i) => {
    const na = NET_NODES.find((n) => n.id === a)!;
    const nb = NET_NODES.find((n) => n.id === b)!;
    const pa = pos(na);
    const pb = pos(nb);
    ctx.strokeStyle = 'rgba(56,189,248,0.28)';
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.stroke();
    // paquets lumineux le long de l'arête
    const count = 2;
    for (let k = 0; k < count; k++) {
      const prog = (t * (0.22 + (i % 3) * 0.05) + k * 0.5 + i * 0.13) % 1;
      const px = pa.x + (pb.x - pa.x) * prog;
      const py = pa.y + (pb.y - pa.y) * prog;
      ctx.fillStyle = k % 2 === 0 ? CYAN : GREEN;
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // nœuds
  NET_NODES.forEach((n, i) => {
    const p = pos(n);
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i);
    ctx.strokeStyle = n.color + '66';
    ctx.beginPath();
    ctx.arc(p.x, p.y, n.r + 4 + pulse * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#0a1520';
    ctx.beginPath();
    ctx.arc(p.x, p.y, n.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = n.color;
    ctx.stroke();
    ctx.fillStyle = n.color;
    ctx.font = `700 8px ${MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText(n.kind === 'fw' ? 'FW' : n.kind === 'rtr' ? 'RT' : n.kind === 'srv' ? 'SR' : 'PC', p.x, p.y + 3);
    ctx.textAlign = 'left';
    ctx.font = `9px ${MONO}`;
    ctx.fillStyle = TEXT;
    ctx.fillText(n.label, p.x - n.r - 4, p.y - n.r - 5);
  });

  // panneau latéral : liens
  const px2 = mapX + mapW + 12;
  const pw = w - px2 - 14;
  ctx.fillStyle = PANEL;
  roundRect(ctx, px2, mapY, pw, mapH, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();
  ctx.font = `9px ${MONO}`;
  ctx.fillStyle = BRIGHT;
  ctx.fillText('LIENS', px2 + 10, mapY + 18);
  NET_EDGES.slice(0, 9).forEach(([a, b], i) => {
    const y = mapY + 36 + i * 15;
    ctx.fillStyle = TEXT;
    ctx.font = `9px ${MONO}`;
    ctx.fillText(`${a.toUpperCase()}→${b.toUpperCase()}`, px2 + 10, y);
    const up = wave(t, 20 + i) > -0.4;
    ctx.fillStyle = up ? GREEN : AMBER;
    ctx.fillText(up ? 'UP' : '··', px2 + pw - 26, y);
  });
  footer(sc, 'Topologie simulée — aucune sonde sur le réseau réel');
}

/* ─────────────────────────── 3. THREAT INTEL ─────────────────────────── */

const THREAT_POINTS: { x: number; y: number; label: string }[] = [
  { x: 0.2, y: 0.4, label: 'EU-W' },
  { x: 0.34, y: 0.62, label: 'AF-W' },
  { x: 0.55, y: 0.34, label: 'EU-E' },
  { x: 0.72, y: 0.52, label: 'AS-S' },
  { x: 0.85, y: 0.7, label: 'OC-E' },
  { x: 0.45, y: 0.78, label: 'SA-E' },
];

const THREAT_LINKS: [number, number][] = [
  [0, 2],
  [1, 0],
  [2, 3],
  [3, 4],
  [1, 5],
];

export function drawThreat(sc: ScreenCtx) {
  const { ctx, w, h, t } = sc;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  header(sc, 'THREAT INTELLIGENCE');

  const mapX = 14;
  const mapY = 44;
  const mapW = w * 0.62;
  const mapH = h - 88;
  ctx.fillStyle = '#060b12';
  roundRect(ctx, mapX, mapY, mapW, mapH, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();

  // méridiens / parallèles stylisés
  ctx.strokeStyle = 'rgba(56,189,248,0.12)';
  for (let i = 1; i < 6; i++) {
    const lx = mapX + (mapW / 6) * i;
    ctx.beginPath();
    ctx.moveTo(lx, mapY + 6);
    ctx.bezierCurveTo(lx - 12, mapY + mapH / 3, lx - 12, mapY + (mapH * 2) / 3, lx, mapY + mapH - 6);
    ctx.stroke();
  }
  for (let i = 1; i < 4; i++) {
    const ly = mapY + (mapH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(mapX + 6, ly);
    ctx.quadraticCurveTo(mapX + mapW / 2, ly + 14, mapX + mapW - 6, ly);
    ctx.stroke();
  }
  // continents en blobs discrets (stylisés, non géographiques)
  ctx.fillStyle = 'rgba(34,211,238,0.08)';
  const blobs: [number, number, number, number][] = [
    [0.14, 0.3, 0.16, 0.22],
    [0.3, 0.55, 0.12, 0.2],
    [0.5, 0.24, 0.14, 0.16],
    [0.66, 0.42, 0.18, 0.24],
    [0.8, 0.64, 0.12, 0.14],
  ];
  blobs.forEach(([bx, by, bw2, bh]) => {
    ctx.beginPath();
    ctx.ellipse(mapX + bx * mapW, mapY + by * mapH, bw2 * mapW, bh * mapH, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  const P = (i: number) => ({
    x: mapX + THREAT_POINTS[i].x * mapW,
    y: mapY + THREAT_POINTS[i].y * mapH,
  });

  // liens de menace animés
  THREAT_LINKS.forEach(([a, b], i) => {
    const pa = P(a);
    const pb = P(b);
    ctx.strokeStyle = 'rgba(244,63,94,0.35)';
    ctx.setLineDash([5, 5]);
    ctx.lineDashOffset = -t * 20;
    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.quadraticCurveTo((pa.x + pb.x) / 2, (pa.y + pb.y) / 2 - 24, pb.x, pb.y);
    ctx.stroke();
    ctx.setLineDash([]);
    // charge le long du lien
    const u = (t * 0.3 + i * 0.2) % 1;
    const mx = (pa.x + pb.x) / 2;
    const my = (pa.y + pb.y) / 2 - 24;
    const qx = (1 - u) * (1 - u) * pa.x + 2 * (1 - u) * u * mx + u * u * pb.x;
    const qy = (1 - u) * (1 - u) * pa.y + 2 * (1 - u) * u * my + u * u * pb.y;
    ctx.fillStyle = AMBER;
    ctx.beginPath();
    ctx.arc(qx, qy, 2.6, 0, Math.PI * 2);
    ctx.fill();
  });

  // marqueurs
  THREAT_POINTS.forEach((pt, i) => {
    const p = P(i);
    const pulse = (t * 0.8 + i * 0.3) % 1;
    ctx.strokeStyle = `rgba(244,63,94,${0.7 * (1 - pulse)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5 + pulse * 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `8px ${MONO}`;
    ctx.fillStyle = TEXT;
    ctx.fillText(pt.label, p.x + 7, p.y + 3);
  });

  // colonne droite : feed + réputation
  const rx = mapX + mapW + 12;
  const rw = w - rx - 14;
  ctx.fillStyle = PANEL;
  roundRect(ctx, rx, mapY, rw, mapH * 0.56, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();
  ctx.font = `9px ${MONO}`;
  ctx.fillStyle = BRIGHT;
  ctx.fillText('IOC FEED (demo)', rx + 10, mapY + 18);
  const feed = [
    ['198.51.100.24', 'SCAN', RED],
    ['203.0.113.78', 'PHISH', AMBER],
    ['198.51.100.11', 'C2 ?', RED],
    ['203.0.113.44', 'BENIGN', GREEN],
    ['198.51.100.66', 'SCAN', AMBER],
  ];
  feed.forEach((_row, i) => {
    const shift = Math.floor(t / 2.5) % 3;
    const idx = (i + shift) % feed.length;
    const [sip, stag, scolor] = feed[idx];
    const y = mapY + 36 + i * 15;
    ctx.fillStyle = TEXT;
    ctx.font = `9px ${MONO}`;
    ctx.fillText(sip as string, rx + 10, y);
    ctx.fillStyle = scolor as string;
    ctx.fillText(stag as string, rx + rw - 46, y);
  });

  ctx.fillStyle = PANEL;
  roundRect(ctx, rx, mapY + mapH * 0.6, rw, mapH * 0.4 - 6, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();
  ctx.font = `9px ${MONO}`;
  ctx.fillStyle = BRIGHT;
  ctx.fillText('RÉPUTATION DOMAINES', rx + 10, mapY + mapH * 0.6 + 18);
  const doms: [string, number][] = [
    ['portal-demo.tg', 96],
    ['secure-bank.tg', 74],
    ['promo-check.top', 18],
  ];
  doms.forEach(([d, score], i) => {
    const y = mapY + mapH * 0.6 + 38 + i * 17;
    ctx.fillStyle = TEXT;
    ctx.font = `9px ${MONO}`;
    ctx.fillText(d, rx + 10, y);
    const color = score > 70 ? GREEN : score > 40 ? AMBER : RED;
    ctx.fillStyle = color;
    ctx.fillText(`${score}/100`, rx + rw - 44, y);
  });
  footer(sc, 'Indices fictifs (RFC 5737) — aucune sonde réelle');
}

/* ─────────────────────────── 4. ALERTES ─────────────────────────── */

const ALERT_ROWS: { level: 'INFO' | 'WARNING' | 'CRITICAL'; title: string; src: string }[] = [
  { level: 'WARNING', title: 'Tentative de connexion suspecte', src: '198.51.100.24' },
  { level: 'CRITICAL', title: 'Phishing détecté', src: '203.0.113.78' },
  { level: 'WARNING', title: 'Trafic réseau inhabituel', src: '198.51.100.11' },
  { level: 'CRITICAL', title: 'Alerte malware', src: 'WKS-07' },
  { level: 'WARNING', title: 'Anomalie d’authentification', src: 'iam-demo' },
  { level: 'INFO', title: 'Événement pare-feu', src: 'FW-01' },
  { level: 'CRITICAL', title: 'Exfiltration de données potentielle', src: 'DNS-anomaly' },
];

const LEVEL_COLOR: Record<string, string> = { INFO: CYAN, WARNING: AMBER, CRITICAL: RED };

export function drawAlerts(sc: ScreenCtx) {
  const { ctx, w, h, t } = sc;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  header(sc, 'SECURITY ALERTS');

  // bandeau compteurs
  const counts: [string, number, string][] = [
    ['CRIT', ALERT_ROWS.filter((a) => a.level === 'CRITICAL').length, RED],
    ['WARN', ALERT_ROWS.filter((a) => a.level === 'WARNING').length, AMBER],
    ['INFO', ALERT_ROWS.filter((a) => a.level === 'INFO').length, CYAN],
  ];
  counts.forEach(([label, n, color], i) => {
    const x = 14 + i * 66;
    ctx.fillStyle = PANEL;
    roundRect(ctx, x, 44, 60, 34, 5);
    ctx.fill();
    ctx.strokeStyle = LINE;
    ctx.stroke();
    ctx.font = `700 14px ${MONO}`;
    ctx.fillStyle = color;
    ctx.fillText(String(n), x + 9, 66);
    ctx.font = `9px ${MONO}`;
    ctx.fillStyle = TEXT;
    ctx.fillText(label, x + 30, 65);
  });
  ctx.font = `9px ${MONO}`;
  ctx.fillStyle = '#5d7183';
  ctx.fillText('File simulée — défilement continu', 224, 64);

  // liste qui défile doucement (un décalage toutes les 3 s)
  const rowH = 30;
  const listY = 88;
  const visible = Math.floor((h - listY - 24) / rowH);
  const shift = Math.floor(t / 3) % ALERT_ROWS.length;
  for (let i = 0; i < visible + 1; i++) {
    const row = ALERT_ROWS[(i + shift) % ALERT_ROWS.length];
    const y = listY + i * rowH;
    const appear = Math.min(1, ((t / 3) % 1) * 6 - i * 0.4);
    ctx.globalAlpha = i === 0 ? Math.max(0.25, Math.min(1, appear)) : 1;
    ctx.fillStyle = i % 2 === 0 ? '#081019' : PANEL;
    roundRect(ctx, 14, y, w - 28, rowH - 4, 5);
    ctx.fill();
    // pastille niveau
    ctx.fillStyle = LEVEL_COLOR[row.level];
    roundRect(ctx, 20, y + 7, 4, rowH - 18, 2);
    ctx.fill();
    ctx.font = `700 8px ${MONO}`;
    ctx.fillStyle = LEVEL_COLOR[row.level];
    ctx.fillText(row.level, 30, y + 14);
    ctx.font = `10px ${MONO}`;
    ctx.fillStyle = BRIGHT;
    ctx.fillText(row.title, 30, y + 25);
    ctx.font = `9px ${MONO}`;
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'right';
    ctx.fillText(row.src, w - 24, y + 18);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }
  footer(sc, 'Alertes d’exemple — ne reflètent aucune incidence réelle');
}

/* ─────────────────────────── 5. TERMINAL ─────────────────────────── */

const TERM_LINES: { level: string; text: string }[] = [
  { level: 'INFO', text: 'soc-ingest  | flux syslog actif — 248 evt/min' },
  { level: 'INFO', text: 'auth       | session admin@demo ouverte (198.51.100.10)' },
  { level: 'WARN', text: 'firewall   | 3 tentatives SSH refusées (203.0.113.22)' },
  { level: 'INFO', text: 'scanner    | audit URL terminé — score 12/100 (demo)' },
  { level: 'ERROR', text: 'edr        | processus suspect bloqué (simulation)' },
  { level: 'INFO', text: 'dns        | 1 842 requêtes / 5 min (simulées)' },
  { level: 'WARN', text: 'ids        | signature match — règle SOC-014 (demo)' },
  { level: 'INFO', text: 'iam        | 0 compte verrouillé — fenêtre 15 min' },
  { level: 'ERROR', text: 'api-gw     | 429 rate-limit sur /analyze (demo)' },
  { level: 'INFO', text: 'telemetry  | latence p95 : 118 ms (simulée)' },
];

const LEVEL_TONE: Record<string, string> = { INFO: '#7dd3fc', WARN: AMBER, ERROR: '#fb7185' };

export function drawTerminal(sc: ScreenCtx) {
  const { ctx, w, h, t } = sc;
  ctx.fillStyle = '#04070b';
  ctx.fillRect(0, 0, w, h);
  header(sc, 'LOG ANALYSIS');

  const lineH = 17;
  const top = 44;
  const bottom = h - 22;
  const visible = Math.floor((bottom - top) / lineH);
  // défilement lent et continu
  const offset = Math.floor(t * 1.4) % TERM_LINES.length;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, w, bottom - top);
  ctx.clip();
  ctx.font = `11px ${MONO}`;
  for (let i = -1; i < visible + 1; i++) {
    const line = TERM_LINES[(i + offset + TERM_LINES.length * 4) % TERM_LINES.length];
    const y = top + i * lineH + ((t * 1.4) % 1) * lineH;
    // horodatage simulé
    const hh = String(9 + Math.floor((t + i) / 3600)).padStart(2, '0');
    const mm = String(Math.floor((t * 2 + i * 13) % 60)).padStart(2, '0');
    const ss = String(Math.floor((t * 7 + i * 29) % 60)).padStart(2, '0');
    ctx.fillStyle = '#3f5468';
    ctx.fillText(`${hh}:${mm}:${ss}`, 14, y);
    ctx.fillStyle = LEVEL_TONE[line.level];
    ctx.fillText(line.level.padEnd(5), 78, y);
    ctx.fillStyle = '#b9c9d8';
    ctx.fillText(line.text, 132, y);
  }
  ctx.restore();

  // fade haut/bas
  const g = ctx.createLinearGradient(0, top, 0, top + 22);
  g.addColorStop(0, 'rgba(4,7,11,0.95)');
  g.addColorStop(1, 'rgba(4,7,11,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, top, w, 22);

  // curseur clignotant + ligne de commande
  ctx.fillStyle = '#081018';
  ctx.fillRect(0, h - 24, w, 24);
  ctx.font = `11px ${MONO}`;
  ctx.fillStyle = GREEN;
  ctx.fillText('analyst@soc-demo:~$', 14, h - 8);
  const blink = Math.floor(t * 2) % 2 === 0;
  if (blink) {
    ctx.fillStyle = BRIGHT;
    ctx.fillRect(150, h - 17, 7, 11);
  }
  ctx.fillStyle = '#5d7183';
  ctx.textAlign = 'right';
  ctx.fillText('SIMULATION', w - 14, h - 8);
  ctx.textAlign = 'left';
}

/* ─────────────────────────── 6. ANALYTICS ─────────────────────────── */

export function drawAnalytics(sc: ScreenCtx) {
  const { ctx, w, h, t } = sc;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  header(sc, 'SOC ANALYTICS');

  // courbe aire : activité réseau
  const cx = 14;
  const cy = 44;
  const cw = w - 28;
  const ch = (h - 96) * 0.52;
  ctx.fillStyle = PANEL;
  roundRect(ctx, cx, cy, cw, ch, 6);
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.stroke();
  ctx.font = `10px ${MONO}`;
  ctx.fillStyle = TEXT;
  ctx.fillText('ACTIVITÉ RÉSEAU — 24H (demo)', cx + 10, cy + 18);

  const ax = cx + 10;
  const ay = cy + 28;
  const aw = cw - 20;
  const ah = ch - 40;
  ctx.beginPath();
  for (let px = 0; px <= aw; px += 3) {
    const v = 0.5 + wave(t + px * 0.015, 31) * 0.3;
    const y = ay + ah - v * ah;
    if (px === 0) ctx.moveTo(ax, y);
    else ctx.lineTo(ax + px, y);
  }
  ctx.strokeStyle = GREEN;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.lineTo(ax + aw, ay + ah);
  ctx.lineTo(ax, ay + ah);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, ay, 0, ay + ah);
  grad.addColorStop(0, 'rgba(52,227,154,0.28)');
  grad.addColorStop(1, 'rgba(52,227,154,0.02)');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 1;

  // deuxième rangée : donut + barres
  const rowY = cy + ch + 10;
  const rowH2 = h - rowY - 30;
  // donut répartition alertes
  const dcx = cx + 52;
  const dcy = rowY + rowH2 / 2;
  const segs: [number, string][] = [
    [0.42, RED],
    [0.33, AMBER],
    [0.25, CYAN],
  ];
  let a0 = -Math.PI / 2;
  segs.forEach(([frac, color]) => {
    const a1 = a0 + frac * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(dcx, dcy, 34, a0, a1);
    ctx.arc(dcx, dcy, 20, a1, a0, true);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    a0 = a1;
  });
  ctx.font = `700 13px ${MONO}`;
  ctx.fillStyle = BRIGHT;
  ctx.textAlign = 'center';
  ctx.fillText(String(24 + Math.round(Math.abs(wave(t, 5)) * 6)), dcx, dcy + 4);
  ctx.textAlign = 'left';
  ctx.font = `8px ${MONO}`;
  ctx.fillStyle = TEXT;
  ctx.fillText('ALERTES/24H', dcx - 26, dcy + 50);

  // barres surveillance
  const bx = cx + 120;
  const bw2 = cw - 130;
  ctx.font = `9px ${MONO}`;
  ctx.fillStyle = TEXT;
  ctx.fillText('ÉVOLUTION ÉVÉNEMENTS', bx, rowY + 12);
  const bars = 14;
  for (let i = 0; i < bars; i++) {
    const v = 0.35 + Math.abs(wave(t + i * 0.4, 40 + i)) * 0.6;
    const bhh = v * (rowH2 - 26);
    const bxx = bx + i * (bw2 / bars);
    const color = i === bars - 1 ? GREEN : i % 3 === 0 ? BLUE : '#1e6f8a';
    ctx.fillStyle = color;
    roundRect(ctx, bxx, rowY + 20 + (rowH2 - 26) - bhh, bw2 / bars - 3, bhh, 2);
    ctx.fill();
  }
  footer(sc, 'Statistiques fictives — visualisation de démonstration');
}

export const SCREEN_DRAWERS: Record<ScreenId, (sc: ScreenCtx) => void> = {
  dashboard: drawDashboard,
  network: drawNetwork,
  threat: drawThreat,
  alerts: drawAlerts,
  terminal: drawTerminal,
  analytics: drawAnalytics,
};
