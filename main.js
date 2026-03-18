import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Escena
const scene = new THREE.Scene();

// Cámara
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 6;

// Renderizador
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ===== FIGURA 1: CUBO =====
const geo1 = new THREE.BoxGeometry(1, 1, 1);
const mat1 = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const cube = new THREE.Mesh(geo1, mat1);
cube.position.x = -3;
scene.add(cube);

// ===== FIGURA 2: TORO (DONA 🍩) =====
const geo2 = new THREE.TorusGeometry(0.7, 0.3, 16, 100);
const mat2 = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const torus = new THREE.Mesh(geo2, mat2);
scene.add(torus);

// ===== FIGURA 3: CONO =====
const geo3 = new THREE.ConeGeometry(0.8, 1.5, 32);
const mat3 = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const cone = new THREE.Mesh(geo3, mat3);
cone.position.x = 3;
scene.add(cone);

// ===== LUZ FRONTAL =====
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(0, 0, 5);
scene.add(light);



// ===== ANIMACIÓN =====
function animate() {
  // Cubo
  cube.rotation.x += 0.02;
  cube.rotation.y += 0.02;

  // Toro
  torus.rotation.x += 0.04;
  torus.rotation.y += 0.02;

  // Cono
  cone.rotation.x += 0.01;
  cone.rotation.z += 0.02;

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// Ajuste de pantalla
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});