import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// ============================================================================
// 1. DATA VAULT (9 Real 26.3 Maps + 10 Shaders + 2 Texture Packs)
// ============================================================================
const VAULT_ITEMS = [
  {
    id: 'the-fallen-god',
    type: 'map',
    title: 'The Fallen God',
    badge: '26.3 MEGA STATUE',
    img: './assets/map_fallen_god.png',
    meta: '109 Blocks Tall · 96,920 Blocks · Sunset (12350)',
    desc: 'Colossal seated dark god with glowing purple eyes, double-ring divine halo, floating orb, and ruined blackstone cathedral.',
    url: '/api/download/the-fallen-god',
    cmd: '/tp @s 0.5 72.0 -68.0 0.0 -14.0',
  },
  {
    id: 'flooded-torii-sea',
    type: 'map',
    title: 'Flooded Torii Sea',
    badge: '26.3 VIRAL HORIZON',
    img: './assets/map_torii_sea.png',
    meta: 'Endless Mirror Sea · Mist & Rain Ready (1100)',
    desc: 'Staggered terracotta Torii gates and weathered stone ruins emerging from a calm flooded ocean.',
    url: '/api/download/flooded-torii-sea',
    cmd: '/tp @s 0.5 64.0 -22.0 0.0 -5.0',
  },
  {
    id: 'amethyst-sakura-sanctuary',
    type: 'map',
    title: 'Amethyst Sakura Sanctuary',
    badge: '26.3 HYBRID',
    img: './assets/map_amethyst_sakura.png',
    meta: '54,470 Blocks · Twilight Mirror Lake (12650)',
    desc: 'Double-tiered Sakura & Blackstone pagoda island framed by weeping cherry trees, amethyst spires, and a crescent moon-arch.',
    url: '/api/download/amethyst-sakura-sanctuary',
    cmd: '/tp @s 0.5 65.0 -31.0 0.0 -8.0',
  },
  {
    id: 'amethyst-astral-gorge',
    type: 'map',
    title: 'Amethyst Astral Gorge',
    badge: '26.3 PURPLE',
    img: './assets/map_amethyst_gorge.png',
    meta: '94,601 Blocks · Twilight Gorge (12650)',
    desc: 'Reflective astral bridge spanning a mirror lake flanked by 10 giant tilted amethyst crystal spires and Gothic ring-arches.',
    url: '/api/download/amethyst-astral-gorge',
    cmd: '/tp @s 0.5 66.0 -36.0 0.0 -6.0',
  },
  {
    id: 'starlight-firefly-cloister',
    type: 'map',
    title: 'Starlight Firefly Cloister',
    badge: '26.3 MIRROR TUNNEL',
    img: './assets/map_starlight.jpg',
    meta: 'Pale Oak + Fireflies · Morning Rays (1600)',
    desc: 'White pale-oak and quartz pergola over a reflective water pool lined with glowing firefly bushes and wildflowers.',
    url: '/api/download/starlight-firefly-cloister',
    cmd: '/tp @s 0.5 64.0 -34.0 0.0 -2.0',
  },
  {
    id: 'sunken-coral-cathedral',
    type: 'map',
    title: 'Sunken Coral Cathedral',
    badge: '26.3 UNDERWATER',
    img: './assets/map_underwater.jpg',
    meta: '114,682 Blocks · Caustics & Godrays (1800)',
    desc: 'Open-ribbed prismarine cathedral submerged in clear warm ocean with an active Conduit altar and coral trees.',
    url: '/api/download/sunken-coral-cathedral',
    cmd: '/tp @s -3.0 68.0 -36.0 -14.0 -11.0',
  },
  {
    id: 'golden-canyon-bridge',
    type: 'map',
    title: 'Golden Canyon Bridge',
    badge: '26.3 AUTUMN CANAL',
    img: './assets/map_golden_canyon.jpg',
    meta: 'Autumn Trees · Mirror Canal',
    desc: 'Mossy birch canyon walls with autumn foliage overhanging a reflective canal and stone footbridge.',
    url: '/api/download/golden-canyon-bridge',
    cmd: '/tp @s 0.5 65.0 -1.0 0.0 -4.0',
  },
  {
    id: 'grand-storage-hall',
    type: 'map',
    title: 'Grand Storage Hall',
    badge: '26.3 INTERIOR',
    img: './assets/map_storage_hall.png',
    meta: '21,409 Blocks · 194 Chests · Skylight Vault',
    desc: 'Double-height spruce & deepslate storage hall with twin staircases, reflective floor, chandeliers, and enchanting dais.',
    url: '/api/download/grand-storage-hall',
    cmd: '/tp @s 0.5 64.0 -29.0 0.0 -8.0',
  },
  {
    id: 'lush-glowberry-tunnel',
    type: 'map',
    title: 'Lush Glowberry Tunnel',
    badge: '26.3 BOTANICAL',
    img: './assets/map_lush_glowberry.png',
    meta: 'Hanging Glowberries · Dappled Light',
    desc: 'Lush hanging glowberry & azalea canopy tunnel engineered for moody shadows and warm emissive bloom.',
    url: '/api/download/lush-glowberry-tunnel',
    cmd: '/tp @s 0.5 65.0 -24.0 0.0 -4.0',
  },

  // --- 10 TOP SHADERS (Vibrant Minecraft Theme Banners) ---
  {
    type: 'shader',
    title: 'Eclipse Shaders',
    badge: 'HERO PICK',
    grad: 'linear-gradient(135deg, #4c1d95, #f59e0b)',
    meta: 'Iris / OptiFine · Best for Twilight & Bloom',
    desc: 'Rich atmospheric twilight glow, crisp puddles & mirror water reflections, and intense emissive crystal bloom.',
    url: 'https://modrinth.com/shader/eclipse-shader',
  },
  {
    type: 'shader',
    title: 'DERCODE 1.8b3',
    badge: 'CINEMATIC',
    grad: 'linear-gradient(135deg, #1e1b4b, #ec4899)',
    meta: 'Iris 26.3 · High-Contrast Godrays',
    desc: 'Ultra-cinematic sunbeams, crisp reflections, and punchy LUT color grading.',
    url: 'https://modrinth.com/shader/dercode',
  },
  {
    type: 'shader',
    title: 'Bliss Shaders',
    badge: 'ATMOSPHERIC',
    grad: 'linear-gradient(135deg, #0f766e, #fde68a)',
    meta: 'Chocapic13 Edit · Dynamic Fog & Caustics',
    desc: 'Soft volumetric fog, realistic horizon haze, and stunning underwater caustics.',
    url: 'https://modrinth.com/shader/bliss-shader',
  },
  {
    type: 'shader',
    title: 'Complementary Unbound',
    badge: 'ALL-ROUNDER',
    grad: 'linear-gradient(135deg, #1d4ed8, #38bdf8)',
    meta: 'r5.10.1 · Smooth FPS + Reflections',
    desc: 'Vibrant water, crisp volumetric clouds, and balanced colored lighting for every biome.',
    url: 'https://modrinth.com/shader/complementary-unbound',
  },
  {
    type: 'shader',
    title: 'Complementary Reimagined',
    badge: 'VANILLA+',
    grad: 'linear-gradient(135deg, #047857, #6ee7b7)',
    meta: 'r5.10.1 · Stylized Vanilla Aesthetic',
    desc: 'Preserves classic blocky charm with upgraded lighting, shadows, and gentle water shimmer.',
    url: 'https://modrinth.com/shader/complementary-reimagined',
  },
  {
    type: 'shader',
    title: 'Solas Shader V3.9',
    badge: 'COLORED LIGHT',
    grad: 'linear-gradient(135deg, #312e81, #22d3ee)',
    meta: 'Iris · Multi-Colored Blocklight',
    desc: 'Dreamy pastel skies and vibrant colored light from lanterns, amethyst, and froglights.',
    url: 'https://modrinth.com/shader/solas-shader',
  },
  {
    type: 'shader',
    title: 'Photon Shader v1.4',
    badge: 'REALISTIC',
    grad: 'linear-gradient(135deg, #0f172a, #818cf8)',
    meta: 'Iris · Volumetric Clouds & SSR',
    desc: 'Clean physically inspired atmosphere, crisp water reflections, and smooth performance.',
    url: 'https://modrinth.com/shader/photon-shader',
  },
  {
    type: 'shader',
    title: 'AstraLex V93.0',
    badge: 'STYLIZED',
    grad: 'linear-gradient(135deg, #701a75, #f472b6)',
    meta: 'BSL Edit · Stars, Aurora & Bloom',
    desc: 'Bold fantasy lighting, glowing stars, lens flares, and rich water reflections.',
    url: 'https://www.curseforge.com/minecraft/customization/astralex-shader-bsl-edit',
  },
  {
    type: 'shader',
    title: 'Kappa v5.3',
    badge: 'HIGH-END',
    grad: 'linear-gradient(135deg, #18181b, #fb923c)',
    meta: 'Iris · Realistic Reflections',
    desc: 'Photorealistic sky scattering, deep shadows, and sharp specular reflections.',
    url: 'https://www.curseforge.com/minecraft/customization/kappa-shader',
  },
  {
    type: 'shader',
    title: 'Lux v1.3',
    badge: 'VIBRANT',
    grad: 'linear-gradient(135deg, #0369a1, #2dd4bf)',
    meta: 'Iris · Bright Ocean & Glow',
    desc: 'Crisp blue water clarity, bright emissives, and smooth underwater visibility.',
    url: 'https://modrinth.com/shader/lux-shader',
  },

  // --- 2 TEXTURE PACKS ---
  {
    type: 'pack',
    title: 'Patrix 26.3 (32x / 64x)',
    badge: 'FEATURED PACK',
    grad: 'linear-gradient(135deg, #3f6212, #eab308)',
    meta: '32x Free / 64x Patreon · PBR Normals + Leaves',
    desc: 'The photorealistic resource pack behind @ShadowbeastAS videos — custom 3D leaves, bark, petals, and specular reflections.',
    url: 'https://www.patreon.com/patrix',
  },
  {
    type: 'pack',
    title: 'Vanilla Mashup 1.5',
    badge: 'LIGHTWEIGHT',
    grad: 'linear-gradient(135deg, #1e293b, #64748b)',
    meta: '16x Enhanced Vanilla · High FPS',
    desc: 'Clean connected textures and subtle foliage improvements while keeping full vanilla performance.',
    url: 'https://modrinth.com/resourcepacks',
  },
];

// ============================================================================
// 2. PRELOADER & SMOOTH SCROLL (LENIS) + GSAP
// ============================================================================
const preloader = document.getElementById('preloader');
const preCount = document.getElementById('pre-count');
let pct = 0;
const preTimer = setInterval(() => {
  pct = Math.min(100, pct + Math.floor(Math.random() * 14) + 8);
  preCount.textContent = String(pct).padStart(3, '0') + '%';
  if (pct >= 100) {
    clearInterval(preTimer);
    gsap.to(preloader, {
      yPercent: -100, duration: 0.75, ease: 'power4.inOut',
      onComplete: () => {
        preloader.style.display = 'none';
        if (!sessionStorage.getItem('sb_sub_dismissed')) {
          setTimeout(() => document.getElementById('sub-popup')?.classList.add('open'), 650);
        }
      }
    });
    gsap.from('.hero-inner > *', { y: 36, opacity: 0, stagger: 0.1, duration: 0.85, ease: 'power3.out', delay: 0.2 });
  }
}, 40);

const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// 3. STANDALONE MONOCHROME CRYSTAL-SWORD CURSOR (no circle/dot)
// ============================================================================
const dot = document.getElementById('cursor-dot');
window.addEventListener('mousemove', (e) => {
  if (dot) { dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px'; }
});

function bindCursorTargets() {
  document.querySelectorAll('a, button, .card, .compare-box, input, select, textarea').forEach((el) => {
    el.addEventListener('mouseenter', () => dot?.classList.add('active'));
    el.addEventListener('mouseleave', () => dot?.classList.remove('active'));
  });
}

// ============================================================================
// 4. REAL-TIME 3D ANIMATED MINECRAFT FLOATING ISLAND & TORII SHRINE (THREE.JS)
// ============================================================================
const canvas = document.getElementById('webgl-bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x080b14, 0.026);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 140);
camera.position.set(0, 2.6, 16.5);

// Shader-style Minecraft Lighting
const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 1.0);
const sunLight = new THREE.DirectionalLight(0xfef08a, 2.4);
sunLight.position.set(9, 12, 8);
const crystalLight = new THREE.PointLight(0xa855f7, 36, 30);
crystalLight.position.set(0, 3.5, 2);
const lanternLight = new THREE.PointLight(0xf59e0b, 26, 24);
lanternLight.position.set(-2.5, 1.5, 2);
scene.add(hemiLight, sunLight, crystalLight, lanternLight);

// Procedural 16x16 Crisp Pixel-Art Minecraft Block Textures
function makePixelTex(drawFn) {
  const c = document.createElement('canvas');
  c.width = 16; c.height = 16;
  const ctx = c.getContext('2d');
  drawFn(ctx);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  return tex;
}

const grassTopTex = makePixelTex((ctx) => {
  ctx.fillStyle = '#4ade80'; ctx.fillRect(0, 0, 16, 16);
  for (let i = 0; i < 64; i++) {
    ctx.fillStyle = i % 3 === 0 ? '#22c55e' : '#16a34a';
    ctx.fillRect((i * 7) % 16, (i * 11) % 16, 1, 1);
  }
});
const grassSideTex = makePixelTex((ctx) => {
  ctx.fillStyle = '#78350f'; ctx.fillRect(0, 0, 16, 16);
  for (let i = 0; i < 50; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#92400e' : '#451a03';
    ctx.fillRect((i * 5) % 16, 4 + ((i * 9) % 12), 1, 1);
  }
  ctx.fillStyle = '#22c55e'; ctx.fillRect(0, 0, 16, 4);
  for (let x = 0; x < 16; x += 2) ctx.fillRect(x, 4, 1, (x % 4 === 0) ? 2 : 1);
});
const stoneTex = makePixelTex((ctx) => {
  ctx.fillStyle = '#334155'; ctx.fillRect(0, 0, 16, 16);
  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1e293b' : '#475569';
    ctx.fillRect((i * 13) % 16, (i * 7) % 16, 2, 1);
  }
});
const cherryTex = makePixelTex((ctx) => {
  ctx.fillStyle = '#f472b6'; ctx.fillRect(0, 0, 16, 16);
  for (let i = 0; i < 55; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#f9a8d4' : '#db2777';
    ctx.fillRect((i * 9) % 16, (i * 5) % 16, 1, 1);
  }
});

const grassMats = [
  new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.8 }),
  new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.8 }),
  new THREE.MeshStandardMaterial({ map: grassTopTex, roughness: 0.85 }),
  new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.9 }),
  new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.8 }),
  new THREE.MeshStandardMaterial({ map: grassSideTex, roughness: 0.8 }),
];
const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.85 });
const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 });
const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 });
const amethystMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 1.1, roughness: 0.25 });
const lanternMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.6 });
const cherryMat = new THREE.MeshStandardMaterial({ map: cherryTex, roughness: 0.75 });
const waterMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72, roughness: 0.15, metalness: 0.35 });

const isMobile = () => window.innerWidth <= 760;
const island = new THREE.Group();
island.position.set(window.innerWidth > 900 ? 3.9 : 0, isMobile() ? -0.3 : -0.4, 0);
if (isMobile()) island.scale.setScalar(0.68);
scene.add(island);

const blockGeo = new THREE.BoxGeometry(1, 1, 1);
function addBlock(x, y, z, mat, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(blockGeo, mat);
  m.position.set(x, y, z);
  if (sx !== 1 || sy !== 1 || sz !== 1) m.scale.set(sx, sy, sz);
  island.add(m);
  return m;
}

// 1. Floating 7x7 Grass + Tapered Deepslate Island Base
for (let x = -3; x <= 3; x++) {
  for (let z = -3; z <= 3; z++) {
    const d = Math.abs(x) + Math.abs(z);
    if (d <= 4) {
      if (x >= 1 && x <= 2 && z >= 0 && z <= 1) {
        addBlock(x, 0, z, waterMat, 1, 0.88, 1);
        addBlock(x, -1, z, stoneMat);
      } else {
        addBlock(x, 0, z, grassMats);
        addBlock(x, -1, z, stoneMat);
      }
    }
    if (d <= 2) addBlock(x, -2, z, stoneMat);
    if (d <= 1) addBlock(x, -3, z, stoneMat);
  }
}

// 2. Crimson & Blackstone Torii Gate
for (const side of [-2, 2]) {
  addBlock(side, 1, -1, stoneMat);
  addBlock(side, 2, -1, crimsonMat);
  addBlock(side, 3, -1, crimsonMat);
  addBlock(side, 4, -1, crimsonMat);
}
for (let x = -3; x <= 3; x++) addBlock(x, 5, -1, crimsonMat);
addBlock(-3, 5.4, -1, stoneMat, 1.1, 0.5, 1.1);
addBlock(3, 5.4, -1, stoneMat, 1.1, 0.5, 1.1);
for (let x = -2; x <= 2; x++) addBlock(x, 3.8, -1, crimsonMat, 1, 0.5, 0.7);

// Hanging Lanterns
addBlock(-2, 4.2, 0, lanternMat, 0.42, 0.55, 0.42);
addBlock(2, 4.2, 0, lanternMat, 0.42, 0.55, 0.42);

// 3. Cherry Blossom Tree on Left Edge
addBlock(-2, 1, 2, woodMat, 0.7, 1, 0.7);
addBlock(-2, 2, 2, woodMat, 0.7, 1, 0.7);
for (let dx = -1; dx <= 1; dx++) {
  for (let dz = -1; dz <= 1; dz++) {
    addBlock(-2 + dx, 3, 2 + dz, cherryMat);
    if (Math.abs(dx) + Math.abs(dz) <= 1) addBlock(-2 + dx, 4, 2 + dz, cherryMat);
  }
}

// 4. Orbiting Amethyst & Emerald Shards
const orbitShards = [];
for (let i = 0; i < 14; i++) {
  const mat = i % 2 === 0 ? amethystMat : new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 0.9 });
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), mat);
  m.userData = { ang: (i / 14) * Math.PI * 2, rad: 4.5 + (i % 3) * 0.9, y: 0.5 + (i % 4) * 1.1, spd: 0.32 + (i % 3) * 0.1 };
  island.add(m);
  orbitShards.push(m);
}

// 5. Drifting Cherry Petals & Glowing Fireflies
const pCount = 340;
const pPos = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 32;
  pPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({ color: 0xf9a8d4, size: 0.16, transparent: true, opacity: 0.85 });
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

let normX = 0, normY = 0, scrollRatio = 0;
window.addEventListener('mousemove', (e) => {
  normX = (e.clientX / window.innerWidth) * 2 - 1;
  normY = -(e.clientY / window.innerHeight) * 2 + 1;
});
window.addEventListener('scroll', () => {
  const maxS = Math.max(1, document.body.scrollHeight - window.innerHeight);
  scrollRatio = window.scrollY / maxS;
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  island.position.x = window.innerWidth > 900 ? 3.9 : 0;
  island.position.y = isMobile() ? -0.3 : -0.4;
  island.scale.setScalar(isMobile() ? 0.68 : 1.0);
  camera.position.z = isMobile() ? 19.0 : 16.5;
});
if (isMobile()) camera.position.z = 19.0;

const clock = new THREE.Clock();
function animate3D() {
  const t = clock.getElapsedTime();
  island.rotation.y = Math.sin(t * 0.25) * 0.45 + scrollRatio * 1.4;
  island.position.y = (isMobile() ? -0.3 : -0.4) + Math.sin(t * 1.1) * 0.28;

  orbitShards.forEach((s) => {
    const a = s.userData.ang + t * s.userData.spd;
    s.position.set(Math.cos(a) * s.userData.rad, s.userData.y + Math.sin(t * 1.6 + a) * 0.35, Math.sin(a) * s.userData.rad);
    s.rotation.y = t * 1.4;
  });

  particles.rotation.y = t * 0.025;
  camera.position.x += (normX * 1.4 - camera.position.x) * 0.05;
  camera.position.y += (2.6 + normY * 0.9 - scrollRatio * 2.5 - camera.position.y) * 0.05;
  camera.lookAt(island.position.x * 0.45, 1.0 - scrollRatio * 1.5, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(animate3D);
}
animate3D();

// Shader Time Theme Switcher (Twilight / Daylight)
function applyTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem('sb_mc_theme', mode);
  document.querySelectorAll('.theme-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  if (mode === 'daylight') {
    scene.fog.color.setHex(0xdbeafe);
    hemiLight.color.setHex(0xe0f2fe);
    hemiLight.groundColor.setHex(0x86efac);
    sunLight.intensity = 3.2;
    pMat.color.setHex(0xf472b6);
  } else {
    scene.fog.color.setHex(0x080b14);
    hemiLight.color.setHex(0x93c5fd);
    hemiLight.groundColor.setHex(0x1e1b4b);
    sunLight.intensity = 2.2;
    pMat.color.setHex(0xf9a8d4);
  }
}

document.querySelectorAll('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.mode));
});
const savedTheme = localStorage.getItem('sb_mc_theme');
if (savedTheme === 'daylight' || savedTheme === 'twilight') applyTheme(savedTheme);

// ============================================================================
// 5. BEFORE/AFTER SHADER COMPARISON SLIDER
// ============================================================================
const cBox = document.getElementById('compare-box');
const cTop = document.getElementById('compare-top');
const cLine = document.getElementById('compare-line');
const cHandle = document.getElementById('compare-handle');
let dragging = false;

function setSlider(clientX) {
  const rect = cBox.getBoundingClientRect();
  const pct = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
  cTop.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
  cLine.style.left = pct + '%';
  cHandle.style.left = pct + '%';
}
cBox.addEventListener('pointerdown', (e) => { dragging = true; setSlider(e.clientX); });
window.addEventListener('pointermove', (e) => { if (dragging) setSlider(e.clientX); });
window.addEventListener('pointerup', () => { dragging = false; });

// ============================================================================
// 6. VAULT RENDERING, FILTERING, 3D CARD TILT & COPY TOAST
// ============================================================================
const grid = document.getElementById('vault-grid');
const toast = document.getElementById('toast');
let activeFilter = 'all';
let searchQuery = '';
let liveDownloads = {};

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}

async function loadStats() {
  try {
    const res = await fetch('/api/stats?visit=1');
    if (!res.ok) return;
    const data = await res.json();
    liveDownloads = data.downloads || {};
    const statEl = document.getElementById('stat-downloads');
    if (statEl) statEl.textContent = String(data.totalDownloads || 0).padStart(2, '0');
    renderVault();
  } catch (_) {}
}

function itemSlug(it) {
  return it.id || it.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function renderVault() {
  const filtered = VAULT_ITEMS.filter((item) => {
    const okTab = activeFilter === 'all' || item.type === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    const okSearch = !q || (item.title + ' ' + item.desc + ' ' + item.meta).toLowerCase().includes(q);
    return okTab && okSearch;
  });

  grid.innerHTML = filtered.map((it) => {
    const slug = itemSlug(it);
    const dlCount = liveDownloads[slug] || 0;
    return `
    <article class="card">
      <div class="card-media">
        ${it.img
          ? `<img src="${it.img}" alt="${it.title}" loading="lazy" />`
          : `<div class="shader-banner" style="background:${it.grad}">${it.title}</div>`
        }
        <span class="card-pill">${it.badge}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${it.title}</h3>
        <div class="card-meta">${it.meta}${dlCount > 0 ? ` · ${dlCount} DL` : ''}</div>
        <p class="card-desc">${it.desc}</p>
        <div class="card-actions">
          <a class="btn btn-primary dl-track-btn" data-slug="${slug}" data-type="${it.type}" href="${it.url}" ${it.type === 'map' ? 'download' : 'target="_blank" rel="noopener"'}>
            ${it.type === 'map' ? 'DOWNLOAD .ZIP ↓' : 'GET DOWNLOAD ↗'}
          </a>
          ${it.cmd ? `<button class="btn copy-cmd-btn" data-cmd="${it.cmd}">COPY /TP</button>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');

  document.querySelectorAll('.dl-track-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.slug;
      liveDownloads[slug] = (liveDownloads[slug] || 0) + 1;
      if (btn.dataset.type !== 'map') {
        fetch(`/api/track/${slug}`, { method: 'POST', keepalive: true }).catch(() => {});
      }
      const total = Object.values(liveDownloads).reduce((a, b) => a + b, 0);
      const statEl = document.getElementById('stat-downloads');
      if (statEl) statEl.textContent = String(total).padStart(2, '0');
    });
  });

  // Subtle hover lift only (no aggressive 3D tilt overlap)
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover)').matches) {
        card.style.transform = 'translateY(-4px)';
      }
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  document.querySelectorAll('.copy-cmd-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.cmd);
      showToast('Copied: ' + btn.dataset.cmd);
    });
  });

  bindCursorTargets();
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderVault();
loadStats();

// Connect Community Request Form to Backend (/api/request)
const reqForm = document.getElementById('req-form');
reqForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const handle = document.getElementById('req-handle').value.trim();
  const kind = document.getElementById('req-kind').value;
  const idea = document.getElementById('req-idea').value.trim();
  const btn = document.getElementById('req-submit');
  btn.disabled = true;
  try {
    const res = await fetch('/api/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ handle, kind, idea }),
    });
    const out = await res.json();
    if (res.ok && out.ok) {
      reqForm.reset();
      showToast('Request submitted! Thank you.');
    } else {
      showToast(out.error || 'Could not submit request.');
    }
  } catch {
    showToast('Server offline. Try again when backend is running.');
  } finally {
    btn.disabled = false;
  }
});
  });
});

document.getElementById('vault-search').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderVault();
loadStats();

// Connect Community Request Form to Backend (/api/request)
const reqForm = document.getElementById('req-form');
reqForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const handle = document.getElementById('req-handle').value.trim();
  const kind = document.getElementById('req-kind').value;
  const idea = document.getElementById('req-idea').value.trim();
  const btn = document.getElementById('req-submit');
  btn.disabled = true;
  try {
    const res = await fetch('/api/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ handle, kind, idea }),
    });
    const out = await res.json();
    if (res.ok && out.ok) {
      reqForm.reset();
      showToast('Request submitted! Thank you.');
    } else {
      showToast(out.error || 'Could not submit request.');
    }
  } catch {
    showToast('Server offline. Try again when backend is running.');
  } finally {
    btn.disabled = false;
  }
});
});

const modal = document.getElementById('guide-modal');
document.getElementById('open-guide-btn').addEventListener('click', () => modal.classList.add('open'));
document.getElementById('close-guide-btn').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

const subPopup = document.getElementById('sub-popup');
function closeSubPopup() {
  subPopup?.classList.remove('open');
  sessionStorage.setItem('sb_sub_dismissed', '1');
}
document.getElementById('sub-close-btn')?.addEventListener('click', closeSubPopup);
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSubPopup(); });

renderVault();
loadStats();

// Connect Community Request Form to Backend (/api/request)
const reqForm = document.getElementById('req-form');
reqForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const handle = document.getElementById('req-handle').value.trim();
  const kind = document.getElementById('req-kind').value;
  const idea = document.getElementById('req-idea').value.trim();
  const btn = document.getElementById('req-submit');
  btn.disabled = true;
  try {
    const res = await fetch('/api/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ handle, kind, idea }),
    });
    const out = await res.json();
    if (res.ok && out.ok) {
      reqForm.reset();
      showToast('Request submitted! Thank you.');
    } else {
      showToast(out.error || 'Could not submit request.');
    }
  } catch {
    showToast('Server offline. Try again when backend is running.');
  } finally {
    btn.disabled = false;
  }
});
