import * as THREE from 'three';

/**
 * Géométries/matériaux partagés (module scope) — créés une fois,
 * réutilisés par toute la scène, jamais recréés par frame.
 */

export const ROOM = {
  width: 16,
  depth: 15,
  height: 4.4,
  wallZ: -6,
};

/** Box unitaire unique, mise à l'échelle par chaque mesh. */
export const boxGeo = new THREE.BoxGeometry(1, 1, 1);
export const planeGeo = new THREE.PlaneGeometry(1, 1);
export const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 16);

export const matDarkMetal = new THREE.MeshStandardMaterial({
  color: '#10161d',
  metalness: 0.72,
  roughness: 0.38,
});

export const matMatte = new THREE.MeshStandardMaterial({
  color: '#0b1016',
  metalness: 0.35,
  roughness: 0.72,
});

export const matWall = new THREE.MeshStandardMaterial({
  color: '#0d1319',
  metalness: 0.45,
  roughness: 0.6,
});

export const matFloor = new THREE.MeshStandardMaterial({
  color: '#0a0f14',
  metalness: 0.62,
  roughness: 0.34,
});

export const matAccent = new THREE.MeshStandardMaterial({
  color: '#0e1a24',
  metalness: 0.5,
  roughness: 0.5,
});

export const ledCyan = new THREE.MeshBasicMaterial({ color: '#22d3ee', toneMapped: false });
export const ledGreen = new THREE.MeshBasicMaterial({ color: '#34e39a', toneMapped: false });
export const ledBlue = new THREE.MeshBasicMaterial({ color: '#38bdf8', toneMapped: false });
export const ledDim = new THREE.MeshBasicMaterial({ color: '#123243', toneMapped: false });

export const screenOffMat = new THREE.MeshStandardMaterial({
  color: '#060a0e',
  metalness: 0.6,
  roughness: 0.4,
});
