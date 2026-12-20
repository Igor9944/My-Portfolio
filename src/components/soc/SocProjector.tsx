import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SOC_SCREENS, SCREEN_Z } from '@/lib/soc/soc-screens';
import { socState } from '@/lib/soc/soc-state';

/**
 * Projecteur de hotspots : projette les positions des écrans 3D vers
 * les boutons HTML de la couche d'interaction (transform écrit hors React,
 * sans re-rendu). Masque les écrans hors champ, derrière la caméra,
 * ou quand la modale est ouverte.
 */

const corner = new THREE.Vector3();

export function SocProjector() {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);

  useFrame(() => {
    if (socState.quality === 'low') return; // mobile : pas de hotspots
    const els = socState.hotspotEls;
    if (els.length === 0) return;
    const w = size.width;
    const h = size.height;

    SOC_SCREENS.forEach((def, i) => {
      const el = els[i];
      if (!el) return;

      if (socState.modalOpen) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        return;
      }

      // centre de l'écran projeté
      corner.set(def.world.x, def.world.y, SCREEN_Z).project(camera);
      const behind = corner.z > 1 || corner.z < -1;
      const cx = (corner.x * 0.5 + 0.5) * w;
      const cy = (-corner.y * 0.5 + 0.5) * h;

      // largeur projetée approximative (coins gauche/droite)
      const left = corner.set(def.world.x - def.world.w / 2, def.world.y, SCREEN_Z).project(camera);
      const right = corner.set(def.world.x + def.world.w / 2, def.world.y, SCREEN_Z).project(camera);
      const pxW = Math.abs((right.x - left.x) * 0.5 * w);

      const margin = 60;
      const onScreen = !behind && cx > -margin && cx < w + margin && cy > -margin && cy < h + margin && pxW > 40;

      if (!onScreen) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        return;
      }

      // base 160×90 → scale pour matcher la taille projetée
      const k = Math.min(2.4, Math.max(0.35, pxW / 160));
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${k.toFixed(3)})`;
    });
  });

  return null;
}
