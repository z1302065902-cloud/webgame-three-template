import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

export function proceduralFallback(kind = 'box') {
  const geo =
    kind === 'sphere'
      ? new THREE.SphereGeometry(0.5, 16, 12)
      : new THREE.BoxGeometry(1, 0.5, 2);
  const mat = new THREE.MeshStandardMaterial({ color: 0x44aaff, metalness: 0.3, roughness: 0.5 });
  return new THREE.Mesh(geo, mat);
}

/** Load GLB with timeout; on failure return procedural mesh. */
export function loadGlbOrFallback(url, { timeoutMs = 25000, fallback = 'box' } = {}) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (obj) => {
      if (done) return;
      done = true;
      resolve(obj);
    };
    const t = setTimeout(() => finish(proceduralFallback(fallback)), timeoutMs);
    loader.load(
      url,
      (gltf) => {
        clearTimeout(t);
        finish(gltf.scene);
      },
      undefined,
      () => {
        clearTimeout(t);
        finish(proceduralFallback(fallback));
      }
    );
  });
}
