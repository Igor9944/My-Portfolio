/**
 * Définitions des 6 écrans du SOC (murs de la salle) + ancrages monde.
 * Tous les affichages 2D de ces écrans sont des SIMULATIONS décoratives (badges DEMO).
 */

export type ScreenId = 'dashboard' | 'network' | 'threat' | 'alerts' | 'terminal' | 'analytics';

export interface SocScreenDef {
  id: ScreenId;
  title: string;
  description: string;
  /** Position/size du plan dans le monde (mur du fond, z = -5.85) */
  world: { x: number; y: number; w: number; h: number };
}

export const SCREEN_Z = -5.85;

export const SOC_SCREENS: SocScreenDef[] = [
  {
    id: 'dashboard',
    title: 'Dashboard Sécurité',
    description: "Vue d'ensemble : état des systèmes, KPI, événements simulés et tendances.",
    world: { x: -4.8, y: 2.6, w: 2.7, h: 1.52 },
  },
  {
    id: 'network',
    title: 'Monitoring Réseau',
    description: 'Topologie animée : serveurs, postes, routeurs, pare-feux et flux de paquets.',
    world: { x: -1.6, y: 2.6, w: 2.7, h: 1.52 },
  },
  {
    id: 'threat',
    title: 'Threat Intelligence',
    description: 'Carte des menaces, marqueurs de zones et indicateurs de réputation.',
    world: { x: 1.6, y: 2.6, w: 2.7, h: 1.52 },
  },
  {
    id: 'alerts',
    title: 'Alertes Sécurité',
    description: 'Flux d’alertes simulées, priorisées par niveau de gravité.',
    world: { x: 4.8, y: 2.6, w: 2.7, h: 1.52 },
  },
  {
    id: 'terminal',
    title: 'Terminal & Logs',
    description: 'Analyse de logs en défilement : niveaux INFO, WARNING, ERROR.',
    world: { x: -3.0, y: 1.12, w: 2.3, h: 1.29 },
  },
  {
    id: 'analytics',
    title: 'SOC Analytics',
    description: 'Activité réseau, évolution des événements et répartition des alertes.',
    world: { x: 3.0, y: 1.12, w: 2.3, h: 1.29 },
  },
];

export const screenById = (id: ScreenId): SocScreenDef => SOC_SCREENS.find((s) => s.id === id) ?? SOC_SCREENS[0];

/** Nombre d'écrans actifs selon la qualité (mobile : écrans principaux uniquement). */
export const visibleScreens = (quality: 'high' | 'medium' | 'low'): SocScreenDef[] =>
  quality === 'low' ? SOC_SCREENS.slice(0, 4) : SOC_SCREENS;

/** Contenu factuel des vues détaillées HTML (accessibles sans WebGL) — données DEMO. */
export const DEMO_ALERTS: { level: 'INFO' | 'WARNING' | 'CRITICAL'; title: string; detail: string }[] = [
  {
    level: 'INFO',
    title: 'Tentative de connexion suspecte',
    detail: 'IP 198.51.100.24 — 12 échecs consécutifs sur 30 s',
  },
  { level: 'WARNING', title: 'Phishing détecté', detail: 'URL 203.0.113.78/login-verify — score de risque 87/100' },
  {
    level: 'WARNING',
    title: 'Trafic réseau inhabituel',
    detail: 'Sortie 42 Mo vers 198.51.100.11 entre 02:14 et 02:19',
  },
  { level: 'CRITICAL', title: 'Alerte malware', detail: 'Binaire non signé isolé sur poste WKS-07 (simulation)' },
  {
    level: 'WARNING',
    title: 'Anomalie d’authentification',
    detail: 'Connexion Admin depuis une région inhabituelle (demo)',
  },
  { level: 'INFO', title: 'Événement pare-feu', detail: 'Règle FW-12 : 214 paquets bloqués sur 5 min' },
  {
    level: 'CRITICAL',
    title: 'Exfiltration de données potentielle',
    detail: 'Canal DNS anormal simulé — 1,2 Mo en 10 min',
  },
];

export const DEMO_LOG_LINES: { level: 'INFO' | 'WARNING' | 'ERROR'; text: string }[] = [
  { level: 'INFO', text: 'soc-ingest  | flux syslog actif — 248 evt/min' },
  { level: 'INFO', text: 'auth       | session admin@demo ouverte (198.51.100.10)' },
  { level: 'WARNING', text: 'firewall   | 3 tentatives SSH refusées (203.0.113.22)' },
  { level: 'INFO', text: 'scanner    | audit URL terminé — score 12/100 (demo)' },
  { level: 'ERROR', text: 'edr        | processus suspect bloqué (simulation)' },
  { level: 'INFO', text: 'dns        | requêtes résolues : 1 842 / 5 min' },
  { level: 'WARNING', text: 'ids        | signature match — règle SOC-014 (demo)' },
  { level: 'INFO', text: 'backup     | snapshot chiffré — OK (fictif)' },
  { level: 'INFO', text: 'iam        | 0 compte verrouillé sur fenêtre 15 min' },
  { level: 'ERROR', text: 'api-gw     | 429 rate-limit sur /analyze (demo)' },
  { level: 'INFO', text: 'telemetry  | latence p95 : 118 ms (simulée)' },
  { level: 'WARNING', text: 'patch      | 2 hôtes sans mise à jour critique' },
];
