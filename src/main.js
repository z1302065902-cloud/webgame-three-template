import * as THREE from 'three';
import { loadGlbOrFallback, proceduralFallback } from './assets.js';
import { isDemoHost, wirePaywallLinks } from './pay.js';

wirePaywallLinks();

const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1020);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 3, 8);

scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const sun = new THREE.DirectionalLight(0xffffff, 1.1);
sun.position.set(5, 10, 4);
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({ color: 0x1a2438 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

async function boot() {
  const heroUrl = '/assets/3d/vehicles/hero.glb';
  const hero = await loadGlbOrFallback(heroUrl, { fallback: 'box' });
  hero.position.y = 0.4;
  scene.add(hero);

  if (isDemoHost() && new URLSearchParams(location.search).get('paywall') === '1') {
    const el = document.getElementById('paywall');
    if (el) el.style.display = 'flex';
  }

  function tick() {
    hero.rotation.y += 0.01;
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();
}

boot().catch((err) => {
  console.error(err);
  const hero = proceduralFallback('box');
  hero.position.y = 0.4;
  scene.add(hero);
  const tick = () => {
    hero.rotation.y += 0.01;
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };
  tick();
});
