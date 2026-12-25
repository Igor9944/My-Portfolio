import type { ScreenId } from './soc-screens';

/**
 * État SOC mutable partagé entre les couches React (scroll, hotspots, modale)
 * et la scène R3F (useFrame). Écrit dans des refs/objets pour ne jamais
 * déclencher de re-rendu React à haute fréquence.
 */

export interface SocWaypoint {
  x: number;
  y: number;
  z: number;
  lx: number;
  ly: number;
  lz: number;
  fov: number;
}

export interface SocCameraPoint {
  /** Progression scroll normalisée (0..1) associée à ce point */
  p: number;
  w: SocWaypoint;
}

export type SocQuality = 'high' | 'medium' | 'low';

export const socState = {
  /** Progression du scroll de la page (0..1) */
  progress: 0,
  /** Timestamp de montage de la scène (animation d'entrée) */
  bootAt: 0,
  /** Prefers-reduced-motion */
  reduced: false,
  /** Qualité détectée */
  quality: 'high' as SocQuality,
  /** Pointeur souris normalisé (-1..1), inactif sur tactile */
  pointerX: 0,
  pointerY: 0,
  pointerActive: false,
  /** Écran survolé (hotspot) → surbrillance 3D */
  hoverScreen: null as ScreenId | null,
  /** Écran ouvert dans la modale HTML */
  modalOpen: false,
  /** Ouverture de modale pilotée depuis n'importe quel bouton HTML */
  openScreen: null as ((id: ScreenId) => void) | null,
  /** Points de caméra mesurés depuis le DOM */
  cameraPath: [] as SocCameraPoint[],
  /** Éléments DOM des hotspots (index = index écran), écrits par la scène */
  hotspotEls: [] as (HTMLElement | null)[],
  /** Index du panneau projet illuminé (progression section projets) */
  activePanel: 0,
  /** Assombrissement scène (section expérience/certifications) 0..1 */
  dim: 0,
  /** Dégradation progressive automatique si la cadence baisse (0 → 2) */
  perfLevel: 0 as 0 | 1 | 2,
  /** Vitesse de scroll instantanée (progression / seconde), décroît seule */
  scrollVel: 0,
  /** Position continue sur le chemin caméra (0..7) — pilote le HUD et l'ambiance */
  sceneFloat: 0,
  /** Niveau d'alerte simulée (0..1), actif près de l'écran Threat Intelligence */
  alert: 0,
};

export function resetSocState(): void {
  socState.progress = 0;
  socState.bootAt = 0;
  socState.hoverScreen = null;
  socState.modalOpen = false;
  socState.openScreen = null;
  socState.cameraPath = [];
  socState.hotspotEls = [];
  socState.activePanel = 0;
  socState.dim = 0;
  socState.perfLevel = 0;
  socState.pointerX = 0;
  socState.pointerY = 0;
  socState.pointerActive = false;
  socState.scrollVel = 0;
  socState.sceneFloat = 0;
  socState.alert = 0;
}

/**
 * Progression d'allumage de la scène (0..1) — instantanée en
 * prefers-reduced-motion (une seule frame statique suffit).
 */
export function socBoot(): number {
  if (socState.reduced) return 1;
  if (!socState.bootAt) return 0;
  return Math.min(1, (performance.now() - socState.bootAt) / 2400);
}

/** Points de caméra bruts (mesure DOM ensuite pour associer chaque point à une section). */
export const RAW_WAYPOINTS: SocWaypoint[] = [
  // 0 — entrée SOC (scène 1)
  { x: 0, y: 1.75, z: 10.5, lx: 0, ly: 2.1, lz: -5.5, fov: 50 },
  // 1 — avancée dans la salle (scène 2, À propos)
  { x: 0.6, y: 1.9, z: 6.4, lx: 0, ly: 2.2, lz: -5.8, fov: 48 },
  // 2 — écran réseau (scène 3, compétences réseau)
  { x: -2.4, y: 2.2, z: 1.2, lx: -1.6, ly: 2.6, lz: -5.85, fov: 44 },
  // 3 — écran threat (scène 4, détection / blue team)
  { x: 2.2, y: 2.2, z: 1.0, lx: 1.6, ly: 2.6, lz: -5.85, fov: 44 },
  // 4 — zone projets, panneaux à droite (scène 5)
  { x: 5.4, y: 2.0, z: 3.2, lx: 6.6, ly: 2.3, lz: -2.6, fov: 47 },
  // 5 — centre, interface holographique, lumière atténuée (scène 6)
  { x: 0.2, y: 2.5, z: 4.6, lx: 0, ly: 1.7, lz: -4.5, fov: 46 },
  // 6 — dérive latérale (expérience → certifications)
  { x: -1.6, y: 2.3, z: 5.6, lx: -0.4, ly: 1.9, lz: -4.8, fov: 46 },
  // 7 — recul complet (scène 7, contact)
  { x: 0, y: 2.3, z: 13.5, lx: 0, ly: 2.0, lz: -5.5, fov: 52 },
];
