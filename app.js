import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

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

  // --- 10 TOP SHADERS (Monochrome B&W Banners) ---
  {
    type: 'shader',
    title: 'Eclipse Shaders',
    badge: 'HERO PICK',
    grad: 'linear-gradient(135deg, #0a0a0a, #3a3a3a)',
    meta: 'Iris / OptiFine · Best for Twilight & Bloom',
    desc: 'Rich atmospheric twilight glow, crisp puddles & mirror water reflections, and intense emissive crystal bloom.',
    url: 'https://modrinth.com/shader/eclipse-shader',
  },
  {
    type: 'shader',
    title: 'DERCODE 1.8b3',
    badge: 'CINEMATIC',
    grad: 'linear-gradient(135deg, #111111, #4a4a4a)',
    meta: 'Iris 26.3 · High-Contrast Godrays',
    desc: 'Ultra-cinematic sunbeams, crisp reflections, and punchy LUT color grading.',
    url: 'https://modrinth.com/shader/dercode',
  },
  {
    type: 'shader',
    title: 'Bliss Shaders',
    badge: 'ATMOSPHERIC',
    grad: 'linear-gradient(135deg, #141414, #525252)',
    meta: 'Chocapic13 Edit · Dynamic Fog & Caustics',
    desc: 'Soft volumetric fog, realistic horizon haze, and stunning underwater caustics.',
    url: 'https://modrinth.com/shader/bliss-shader',
  },
  {
    type: 'shader',
    title: 'Complementary Unbound',
    badge: 'ALL-ROUNDER',
    grad: 'linear-gradient(135deg, #0d0d0d, #3f3f3f)',
    meta: 'r5.10.1 · Smooth FPS + Reflections',
    desc: 'Vibrant water, crisp volumetric clouds, and balanced colored lighting for every biome.',
    url: 'https://modrinth.com/shader/complementary-unbound',
  },
  {
    type: 'shader',
    title: 'Complementary Reimagined',
    badge: 'VANILLA+',
    grad: 'linear-gradient(135deg, #181818, #444444)',
    meta: 'r5.10.1 · Stylized Vanilla Aesthetic',
    desc: 'Preserves classic blocky charm with upgraded lighting, shadows, and gentle water shimmer.',
    url: 'https://modrinth.com/shader/complementary-reimagined',
  },
  {
    type: 'shader',
    title: 'Solas Shader V3.9',
    badge: 'COLORED LIGHT',
    grad: 'linear-gradient(135deg, #090909, #353535)',
    meta: 'Iris · Multi-Colored Blocklight',
    desc: 'Dreamy pastel skies and vibrant colored light from lanterns, amethyst, and froglights.',
    url: 'https://modrinth.com/shader/solas-shader',
  },
  {
    type: 'shader',
    title: 'Photon Shader v1.4',
    badge: 'REALISTIC',
    grad: 'linear-gradient(135deg, #121212, #4d4d4d)',
    meta: 'Iris · Volumetric Clouds & SSR',
    desc: 'Clean physically inspired atmosphere, crisp water reflections, and smooth performance.',
    url: 'https://modrinth.com/shader/photon-shader',
  },
  {
    type: 'shader',
    title: 'AstraLex V93.0',
    badge: 'STYLIZED',
    grad: 'linear-gradient(135deg, #0b0b0b, #3c3c3c)',
    meta: 'BSL Edit · Stars, Aurora & Bloom',
    desc: 'Bold fantasy lighting, glowing stars, lens flares, and rich water reflections.',
    url: 'https://www.curseforge.com/minecraft/customization/astralex-shader-bsl-edit',
  },
  {
    type: 'shader',
    title: 'Kappa v5.3',
    badge: 'HIGH-END',
    grad: 'linear-gradient(135deg, #161616, #555555)',
    meta: 'Iris · Realistic Reflections',
    desc: 'Photorealistic sky scattering, deep shadows, and sharp specular reflections.',
    url: 'https://www.curseforge.com/minecraft/customization/kappa-shader',
  },
  {
    type: 'shader',
    title: 'Lux v1.3',
    badge: 'VIBRANT',
    grad: 'linear-gradient(135deg, #0f0f0f, #424242)',
    meta: 'Iris · Bright Ocean & Glow',
    desc: 'Crisp blue water clarity, bright emissives, and smooth underwater visibility.',
    url: 'https://modrinth.com/shader/lux-shader',
  },

  // --- 2 TEXTURE PACKS ---
  {
    type: 'pack',
    title: 'Patrix 26.3 (32x / 64x)',
    badge: 'FEATURED PACK',
    grad: 'linear-gradient(135deg, #080808, #464646)',
    meta: '32x Free / 64x Patreon · PBR Normals + Leaves',
    desc: 'The photorealistic resource pack behind @ShadowbeastAS videos — custom 3D leaves, bark, petals, and specular reflections.',
    url: 'https://www.patreon.com/patrix',
  },
  {
    type: 'pack',
    title: 'Vanilla Mashup 1.5',
    badge: 'LIGHTWEIGHT',
    grad: 'linear-gradient(135deg, #1a1a1a, #4e4e4e)',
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
// 3. STANDARD POINTER CURSOR (no custom sword/circle/dot)
// ============================================================================
function bindCursorTargets() {}

// ============================================================================
// 4. CRIMSON OBSIDIAN CALDERA (3D FLOWING SHADER TERRAIN + FLOATING OBELISKS)
// ============================================================================
const canvas = document.getElementById('webgl-bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070406);
scene.fog = new THREE.FogExp2(0x070406, 0.024);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 160);
const isMobile = () => window.innerWidth <= 760;
camera.position.set(0, 4.2, isMobile() ? 20.0 : 16.0);

// Post-Processing Bloom
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.58,
  0.55,
  0.68
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// Lighting
const hemiLight = new THREE.HemisphereLight(0xf97316, 0x14060a, 0.9);
const keyLight = new THREE.DirectionalLight(0xfef3c7, 2.2);
keyLight.position.set(8, 12, 6);
const crimsonGlow = new THREE.PointLight(0xef4444, 48, 45);
crimsonGlow.position.set(4, 2, -2);
const emberGlow = new THREE.PointLight(0xf97316, 36, 40);
emberGlow.position.set(-5, 3, 4);
scene.add(hemiLight, keyLight, crimsonGlow, emberGlow);

// 1. Custom GLSL 3D Sculpted Flowing Obsidian & Magma Terrain
const terrainUniforms = {
  uTime: { value: 0 },
  uMouse: { value: new THREE.Vector2(0, 0) },
  uLightMode: { value: 0 },
};

const terrainMat = new THREE.ShaderMaterial({
  uniforms: terrainUniforms,
  side: THREE.DoubleSide,
  vertexShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    varying float vHeight;
    varying vec3 vWorldPos;

    float waveH(vec2 p) {
      float w1 = sin(p.x * 0.24 + uTime * 0.55 + uMouse.x * 0.8) * 1.35;
      float w2 = cos(p.y * 0.28 - uTime * 0.45 + uMouse.y * 0.6) * 1.15;
      float w3 = sin((p.x + p.y) * 0.42 + uTime * 0.7) * 0.55;
      return w1 + w2 + w3;
    }

    void main() {
      vec3 pos = position;
      float h = waveH(pos.xy);
      pos.z += h;
      vHeight = h;
      vec4 wp = modelMatrix * vec4(pos, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform float uLightMode;
    varying float vHeight;
    varying vec3 vWorldPos;

    void main() {
      float crest = smoothstep(-2.4, 2.4, vHeight);
      // Obsidian peaks with glowing molten crimson-amber veins in the valleys
      vec3 valleyCol = mix(vec3(0.95, 0.18, 0.08), vec3(0.98, 0.55, 0.12), smoothstep(-2.5, -0.4, vHeight));
      vec3 peakCol = mix(vec3(0.05, 0.03, 0.05), vec3(0.88, 0.85, 0.86), uLightMode);
      vec3 col = mix(valleyCol * 1.35, peakCol, smoothstep(0.15, 0.75, crest));

      // Subtle wireframe contour lines along height bands
      float band = abs(fract(vHeight * 1.6) - 0.5);
      float line = 1.0 - smoothstep(0.0, 0.06, band);
      col += vec3(0.98, 0.35, 0.15) * line * 0.28 * (1.0 - uLightMode * 0.6);

      float distFade = 1.0 - smoothstep(16.0, 40.0, length(vWorldPos.xz));
      vec3 bg = mix(vec3(0.027, 0.015, 0.023), vec3(1.0, 0.98, 0.97), uLightMode);
      col = mix(bg, col, distFade);
      gl_FragColor = vec4(col, 1.0);
    }
  `,
});

const terrainMesh = new THREE.Mesh(new THREE.PlaneGeometry(72, 54, 128, 96), terrainMat);
terrainMesh.rotation.x = -Math.PI / 2.05;
terrainMesh.position.set(0, -2.6, -4);
scene.add(terrainMesh);

// 2. Floating Hexagonal Obsidian Monoliths with Glowing Crimson Cores
const monolithGroup = new THREE.Group();
const updatePlacement = () => {
  monolithGroup.position.set(window.innerWidth > 900 ? 4.2 : 0, 0, 0);
  monolithGroup.scale.setScalar(isMobile() ? 0.68 : 1.0);
  camera.position.z = isMobile() ? 20.0 : 16.0;
};
updatePlacement();
scene.add(monolithGroup);

const obsidianMat = new THREE.MeshPhysicalMaterial({
  color: 0x160c10,
  metalness: 0.88,
  roughness: 0.22,
  clearcoat: 0.9,
});
const magmaMat = new THREE.MeshStandardMaterial({
  color: 0xf97316,
  emissive: 0xef4444,
  emissiveIntensity: 2.6,
  roughness: 0.2,
});

const obelisks = [];
const obeliskSpecs = [
  { x: 0.0, y: 1.3, z: 0.0, rTop: 0.45, rBot: 0.72, h: 4.4, spd: 0.9 },
  { x: -2.2, y: 0.5, z: 1.4, rTop: 0.30, rBot: 0.48, h: 3.0, spd: 1.2 },
  { x: 2.3, y: 0.8, z: -1.2, rTop: 0.32, rBot: 0.52, h: 3.4, spd: 1.05 },
  { x: 1.1, y: 2.1, z: -2.6, rTop: 0.22, rBot: 0.38, h: 2.6, spd: 1.35 },
  { x: -1.4, y: 1.8, z: -2.2, rTop: 0.24, rBot: 0.40, h: 2.8, spd: 1.15 },
];
obeliskSpecs.forEach((sp, idx) => {
  const g = new THREE.Group();
  g.position.set(sp.x, sp.y, sp.z);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(sp.rTop, sp.rBot, sp.h, 6), obsidianMat);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(sp.rTop * 1.03, sp.rBot * 1.03, sp.h * 0.16, 6), magmaMat);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(sp.rTop, 0.75, 6), obsidianMat);
  cap.position.y = sp.h * 0.5 + 0.375;
  const baseTip = new THREE.Mesh(new THREE.ConeGeometry(sp.rBot, 0.85, 6), obsidianMat);
  baseTip.rotation.x = Math.PI;
  baseTip.position.y = -sp.h * 0.5 - 0.425;
  g.add(body, core, cap, baseTip);
  g.userData = { baseY: sp.y, spd: sp.spd, phase: idx * 1.3 };
  monolithGroup.add(g);
  obelisks.push(g);
});

// 3. Rising Ember Sparks
const pCount = 240;
const pPos = new Float32Array(pCount * 3);
const pPhase = new Float32Array(pCount);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 38;
  pPos[i * 3 + 1] = Math.random() * 14 - 3;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 24;
  pPhase[i] = Math.random() * Math.PI * 2;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));
const pMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: { uTime: terrainUniforms.uTime, uColor: { value: new THREE.Color(0xf97316) } },
  vertexShader: `
    attribute float aPhase;
    uniform float uTime;
    varying float vAlpha;
    void main() {
      vec3 pos = position;
      pos.y += mod(uTime * 0.75 + aPhase * 2.5, 14.0) - 5.0;
      pos.x += sin(uTime * 0.9 + aPhase) * 0.45;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = clamp(22.0 / -mv.z, 2.0, 8.0);
      vAlpha = 0.45 + 0.55 * sin(uTime * 2.2 + aPhase * 4.0);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float soft = pow(1.0 - d * 2.0, 2.2);
      gl_FragColor = vec4(uColor, soft * vAlpha * 0.85);
    }
  `,
});
scene.add(new THREE.Points(pGeo, pMat));

let normX = 0, normY = 0, scrollRatio = 0;
window.addEventListener('mousemove', (e) => {
  normX = (e.clientX / window.innerWidth) * 2 - 1;
  normY = -(e.clientY / window.innerHeight) * 2 + 1;
  terrainUniforms.uMouse.value.set(normX, normY);
});
window.addEventListener('scroll', () => {
  const maxS = Math.max(1, document.body.scrollHeight - window.innerHeight);
  scrollRatio = window.scrollY / maxS;
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  updatePlacement();
});

const clock = new THREE.Clock();
function animate3D() {
  const t = clock.getElapsedTime();
  terrainUniforms.uTime.value = t;

  obelisks.forEach((ob) => {
    ob.position.y = ob.userData.baseY + Math.sin(t * ob.userData.spd + ob.userData.phase) * 0.32;
    ob.rotation.y = t * 0.22 + ob.userData.phase;
  });

  camera.position.x += (normX * 1.4 - camera.position.x) * 0.045;
  camera.position.y += (4.2 + normY * 0.8 - scrollRatio * 2.6 - camera.position.y) * 0.045;
  camera.lookAt(monolithGroup.position.x * 0.42, 0.4 - scrollRatio * 1.4, 0);

  composer.render();
  requestAnimationFrame(animate3D);
}
animate3D();

// Dark <-> White Theme Switcher
function applyTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem('sb_theme', mode);
  document.querySelectorAll('.theme-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  if (mode === 'light') {
    terrainUniforms.uLightMode.value = 1.0;
    scene.background.setHex(0xfffaf8);
    scene.fog.color.setHex(0xfffaf8);
    obsidianMat.color.setHex(0x271519);
    bloomPass.strength = 0.26;
    pMat.uniforms.uColor.value.setHex(0xdc2626);
  } else {
    terrainUniforms.uLightMode.value = 0.0;
    scene.background.setHex(0x070406);
    scene.fog.color.setHex(0x070406);
    obsidianMat.color.setHex(0x160c10);
    bloomPass.strength = 0.58;
    pMat.uniforms.uColor.value.setHex(0xf97316);
  }
}

document.querySelectorAll('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.mode));
});
const savedTheme = localStorage.getItem('sb_theme');
if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);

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
