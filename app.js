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
// 4. SUMI-E RONIN 3D CHANNEL LOGO THEME (MEDALLION + KATANA + INK RIBBONS)
// ============================================================================
const canvas = document.getElementById('webgl-bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070709);
scene.fog = new THREE.FogExp2(0x070709, 0.022);

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 160);
const isMobile = () => window.innerWidth <= 760;
camera.position.set(0, 0.4, isMobile() ? 18.5 : 15.0);

// Studio PMREM Reflections (Silver & Ink)
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.background = new THREE.Color(0x0b0b0e);
const stripGeo = new THREE.PlaneGeometry(18, 4);
const s1 = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
s1.position.set(-4, 9, 6); s1.lookAt(0, 0, 0);
const s2 = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: 0xa1a1aa, side: THREE.DoubleSide }));
s2.position.set(10, -4, 4); s2.lookAt(0, 0, 0);
const s3 = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: 0x52525b, side: THREE.DoubleSide }));
s3.position.set(-8, 2, -6); s3.lookAt(0, 0, 0);
envScene.add(s1, s2, s3);
let envRT = pmrem.fromScene(envScene, 0.04);
scene.environment = envRT.texture;

const hemiLight = new THREE.HemisphereLight(0xf4f4f5, 0x18181b, 1.15);
const keyLight = new THREE.DirectionalLight(0xffffff, 2.9);
keyLight.position.set(-6, 10, 8);
const rimLight = new THREE.PointLight(0xf4f4f5, 52, 46);
rimLight.position.set(6, 3, -4);
const sealLight = new THREE.PointLight(0xef4444, 24, 28);
sealLight.position.set(4.5, -2.5, 4);
scene.add(hemiLight, keyLight, rimLight, sealLight);

// 1. Diagonal Sumi-e Spotlight + Radial Crest Glow Shader
const bgUniforms = {
  uTime: { value: 0 },
  uLightMode: { value: 0 },
};
const bgMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: bgUniforms,
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform float uLightMode;
    varying vec2 vUv;
    void main() {
      float diag = (vUv.x * 0.72 + vUv.y * 0.68) - 0.68;
      float beam = exp(-abs(diag - sin(uTime * 0.35) * 0.04) * 4.8) * 0.30;
      float beam2 = exp(-abs(diag + 0.28) * 7.5) * 0.15;
      float crestGlow = exp(-length(vUv - vec2(0.62, 0.52)) * 4.2) * 0.26;
      vec3 col = mix(vec3(0.90, 0.91, 0.95), vec3(0.16, 0.16, 0.20), uLightMode);
      vec3 sealTint = vec3(0.86, 0.15, 0.15) * crestGlow * 0.35 * (1.0 - uLightMode * 0.6);
      gl_FragColor = vec4(col * (beam + beam2 + crestGlow) + sealTint, clamp((beam + beam2 + crestGlow) * mix(1.0, 0.45, uLightMode), 0.0, 0.85));
    }
  `,
});
const bgPlane = new THREE.Mesh(new THREE.PlaneGeometry(54, 30), bgMat);
bgPlane.position.set(0, 0, -14);
scene.add(bgPlane);

// 2. Central 3D Channel Logo Crest + Crossed Katanas + Flowing Ink Ribbons
const monument = new THREE.Group();
const updateMonumentPlacement = () => {
  monument.position.set(
    window.innerWidth > 1400 ? 4.8 : (window.innerWidth > 900 ? 3.8 : 0),
    isMobile() ? 0.35 : 0.1,
    0
  );
  monument.scale.setScalar(isMobile() ? 0.62 : (window.innerWidth > 1400 ? 1.24 : 1.12));
  camera.position.z = isMobile() ? 18.5 : 15.0;
};
updateMonumentPlacement();
scene.add(monument);

const silverMat = new THREE.MeshPhysicalMaterial({
  color: 0xe4e4e7,
  metalness: 0.94,
  roughness: 0.14,
  clearcoat: 1.0,
  envMapIntensity: 1.6,
});
const inkMat = new THREE.MeshPhysicalMaterial({
  color: 0x111114,
  metalness: 0.85,
  roughness: 0.20,
  clearcoat: 0.9,
  envMapIntensity: 1.4,
});
const crimsonSealMat = new THREE.MeshStandardMaterial({
  color: 0xdc2626,
  emissive: 0x991b1b,
  emissiveIntensity: 0.65,
  roughness: 0.3,
  metalness: 0.4,
});

// Textured 3D Ronin Medallion using ./assets/channel_logo.jpg
const texLoader = new THREE.TextureLoader();
const logoTex = texLoader.load('./assets/channel_logo.jpg');
logoTex.colorSpace = THREE.SRGBColorSpace;
logoTex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());

const logoFaceMat = new THREE.MeshStandardMaterial({
  map: logoTex,
  roughness: 0.35,
  metalness: 0.15,
});

const medallion = new THREE.Group();
const coinRim = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 0.22, 96), inkMat);
coinRim.rotation.x = Math.PI / 2;
const frontFace = new THREE.Mesh(new THREE.CircleGeometry(2.04, 96), logoFaceMat);
frontFace.position.z = 0.115;
const backFace = new THREE.Mesh(new THREE.CircleGeometry(2.04, 96), logoFaceMat);
backFace.position.z = -0.115;
backFace.rotation.y = Math.PI;
const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(2.16, 0.06, 20, 120), silverMat);
const sealAccentRing = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.025, 16, 120), crimsonSealMat);
medallion.add(coinRim, frontFace, backFace, bezelRing, sealAccentRing);
monument.add(medallion);

// Two Crossed 3D Katanas Behind Medallion
function buildKatana(angleZ) {
  const katana = new THREE.Group();
  const bladeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.2, 0),
    new THREE.Vector3(0.08, 0.8, 0),
    new THREE.Vector3(0.26, 2.9, 0),
    new THREE.Vector3(0.46, 4.1, 0),
  ]);
  const blade = new THREE.Mesh(new THREE.TubeGeometry(bladeCurve, 48, 0.055, 12, false), silverMat);
  blade.scale.set(0.55, 1, 1.5);
  const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 32), crimsonSealMat);
  tsuba.position.set(0, -1.22, 0);
  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 1.15, 24), inkMat);
  hilt.position.set(0, -1.82, 0);
  katana.add(blade, tsuba, hilt);
  katana.position.set(0, -0.5, -0.55);
  katana.rotation.z = angleZ;
  return katana;
}
const katanaL = buildKatana(0.58);
const katanaR = buildKatana(-0.58);
monument.add(katanaL, katanaR);

// Flowing 3D Sharp Tapered Katana Slash Blades Around Crest
function buildSharpBladeGeo(curve, segs = 96, maxW = 0.16, maxT = 0.028) {
  const frames = curve.computeFrenetFrames(segs, false);
  const positions = [];
  const indices = [];
  for (let s = 0; s <= segs; s++) {
    const u = s / segs;
    const p = curve.getPointAt(u);
    const n = frames.normals[s];
    const b = frames.binormals[s];
    // Taper to razor-sharp needle points at both ends (peaks near leading edge u ~ 0.72)
    const taper = Math.sin(Math.pow(u, 0.75) * Math.PI);
    const w = maxW * taper;
    const t = maxT * taper;
    // 4 diamond-blade vertices: outer sharp edge, top spine, inner sharp edge, bottom spine
    positions.push(
      p.x + n.x * w, p.y + n.y * w, p.z + n.z * w,
      p.x + b.x * t, p.y + b.y * t, p.z + b.z * t,
      p.x - n.x * w, p.y - n.y * w, p.z - n.z * w,
      p.x - b.x * t, p.y - b.y * t, p.z - b.z * t
    );
    if (s < segs) {
      const a = s * 4;
      const nxt = (s + 1) * 4;
      for (let k = 0; k < 4; k++) {
        const k2 = (k + 1) % 4;
        indices.push(a + k, nxt + k, nxt + k2, a + k, nxt + k2, a + k2);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const bladeSilverMat = new THREE.MeshPhysicalMaterial({
  color: 0xf4f4f5,
  metalness: 1.0,
  roughness: 0.12,
  clearcoat: 1.0,
  clearcoatRoughness: 0.06,
  envMapIntensity: 2.4,
  flatShading: true,
});
const bladeObsidianMat = new THREE.MeshPhysicalMaterial({
  color: 0x3f3f46,
  metalness: 1.0,
  roughness: 0.16,
  clearcoat: 1.0,
  envMapIntensity: 2.2,
  flatShading: true,
});
const bladeCrimsonMat = new THREE.MeshPhysicalMaterial({
  color: 0xef4444,
  metalness: 0.92,
  roughness: 0.16,
  clearcoat: 1.0,
  emissive: 0x7f1d1d,
  emissiveIntensity: 0.35,
  envMapIntensity: 2.1,
  flatShading: true,
});

const ribbons = [];
for (let i = 0; i < 3; i++) {
  const pts = [];
  const rad = 2.95 + i * 0.45;
  for (let s = 0; s <= 40; s++) {
    const a = (s / 40) * Math.PI * 1.45 + i * 2.1;
    pts.push(new THREE.Vector3(
      Math.cos(a) * rad,
      Math.sin(a * 1.5) * 1.1 + (i - 1) * 0.65,
      Math.sin(a) * rad * 0.65
    ));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = buildSharpBladeGeo(curve, 96, 0.21 - i * 0.02, 0.065 - i * 0.008).toNonIndexed();
  geo.computeVertexNormals();
  const rib = new THREE.Mesh(
    geo,
    i === 1 ? bladeSilverMat : (i === 2 ? bladeCrimsonMat : bladeObsidianMat)
  );
  monument.add(rib);
  ribbons.push(rib);
}

// Orbiting Crimson & Silver Diamond Shards Around Crest
const crestShards = [];
const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
for (let i = 0; i < 10; i++) {
  const s = new THREE.Mesh(shardGeo, i % 2 === 0 ? crimsonSealMat : silverMat);
  s.userData = {
    ang: (i / 10) * Math.PI * 2,
    rad: 2.8 + (i % 3) * 0.42,
    spd: 0.35 + (i % 3) * 0.12,
    tilt: (i % 2 === 0 ? 1 : -1) * 0.45,
  };
  monument.add(s);
  crestShards.push(s);
}

// 3. Spiraling Ember & Silver Stardust Around Crest
const pCount = 260;
const pPos = new Float32Array(pCount * 3);
const pPhase = new Float32Array(pCount);
for (let i = 0; i < pCount; i++) {
  const a = (i / pCount) * Math.PI * 8;
  const r = 2.4 + Math.random() * 2.8;
  pPos[i * 3] = Math.cos(a) * r;
  pPos[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
  pPos[i * 3 + 2] = Math.sin(a) * r * 0.7;
  pPhase[i] = Math.random() * Math.PI * 2;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));
const pMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: { uTime: bgUniforms.uTime, uColor: { value: new THREE.Color(0xf4f4f5) } },
  vertexShader: `
    attribute float aPhase;
    uniform float uTime;
    varying float vAlpha;
    varying float vTint;
    void main() {
      float ang = uTime * 0.32 + aPhase;
      vec3 pos = position;
      float rx = pos.x * cos(ang * 0.35) - pos.z * sin(ang * 0.35);
      float rz = pos.x * sin(ang * 0.35) + pos.z * cos(ang * 0.35);
      pos.x = rx;
      pos.z = rz;
      pos.y = mod(pos.y + uTime * 0.42 + aPhase, 6.8) - 3.4;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = clamp(24.0 / -mv.z, 2.5, 8.5);
      vAlpha = (0.35 + 0.65 * sin(uTime * 1.8 + aPhase * 3.0)) * (1.0 - abs(pos.y) / 3.6);
      vTint = fract(aPhase * 1.618);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying float vAlpha;
    varying float vTint;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float soft = pow(1.0 - d * 2.0, 2.2);
      vec3 ember = mix(uColor, vec3(0.94, 0.27, 0.27), step(0.68, vTint));
      gl_FragColor = vec4(ember, soft * max(vAlpha, 0.0) * 0.85);
    }
  `,
});
const particles = new THREE.Points(pGeo, pMat);
monument.add(particles);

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
  updateMonumentPlacement();
});

const clock = new THREE.Clock();
function animate3D() {
  const t = clock.getElapsedTime();
  bgUniforms.uTime.value = t;

  medallion.rotation.y = Math.sin(t * 0.55) * 0.34 + normX * 0.25;
  medallion.rotation.x = Math.cos(t * 0.45) * 0.08 - normY * 0.14;
  monument.position.y = (isMobile() ? 0.35 : 0.1) + Math.sin(t * 1.05) * 0.14;
  crimsonSealMat.emissiveIntensity = 0.6 + 0.35 * Math.sin(t * 1.8);
  rimLight.position.x = 6 + Math.cos(t * 0.5) * 2.5;

  katanaL.rotation.z = 0.58 + Math.sin(t * 0.7) * 0.04;
  katanaR.rotation.z = -0.58 - Math.sin(t * 0.7) * 0.04;

  ribbons.forEach((r, idx) => {
    r.rotation.y = t * (0.22 + idx * 0.08) * (idx % 2 === 0 ? 1 : -1);
    r.rotation.z = Math.sin(t * 0.5 + idx) * 0.18;
  });

  crestShards.forEach((s) => {
    const a = s.userData.ang + t * s.userData.spd;
    s.position.set(Math.cos(a) * s.userData.rad, Math.sin(a) * s.userData.rad * s.userData.tilt, Math.sin(a) * s.userData.rad * 0.55);
    s.rotation.y = t * 1.8;
    s.rotation.x = t * 1.2;
  });

  particles.rotation.y = t * 0.08;
  camera.position.x += (normX * 1.1 - camera.position.x) * 0.045;
  camera.position.y += (0.4 + normY * 0.7 - scrollRatio * 2.4 - camera.position.y) * 0.045;
  camera.lookAt(0, -scrollRatio * 1.4, 0);

  renderer.render(scene, camera);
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
    bgUniforms.uLightMode.value = 1.0;
    scene.background.setHex(0xd1ccc0);
    scene.fog.color.setHex(0xd1ccc0);
    envScene.background.setHex(0xc2bdb0);
    envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    inkMat.color.setHex(0x272522);
    pMat.uniforms.uColor.value.setHex(0x292524);
    keyLight.intensity = 1.8;
    hemiLight.intensity = 0.85;
  } else {
    bgUniforms.uLightMode.value = 0.0;
    scene.background.setHex(0x070709);
    scene.fog.color.setHex(0x070709);
    envScene.background.setHex(0x0b0b0e);
    envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    inkMat.color.setHex(0x111114);
    pMat.uniforms.uColor.value.setHex(0xe4e4e7);
  }
}

document.querySelectorAll('.theme-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.mode));
});
const savedTheme = localStorage.getItem('sb_theme');
if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);

// ============================================================================
// 5. BEFORE/AFTER MULTI-SHADER COMPARISON SLIDER
// ============================================================================
const SHADER_PRESETS = {
  eclipse:       { label: 'Eclipse',       badge: 'ECLIPSE SHADERS',       filter: 'contrast(1.04) saturate(1.06)',                           tint: 'transparent', opacity: 0 },
  bsl:           { label: 'BSL',           badge: 'BSL SHADERS',           filter: 'brightness(1.08) contrast(0.98) saturate(1.16) sepia(0.14)', tint: 'rgba(251, 191, 36, 0.35)', opacity: 0.7 },
  complementary: { label: 'Complementary', badge: 'COMPLEMENTARY REIMAGINED', filter: 'brightness(1.05) contrast(1.08) saturate(1.22)',         tint: 'rgba(56, 189, 248, 0.24)', opacity: 0.55 },
  bliss:         { label: 'Bliss',         badge: 'BLISS SHADERS',         filter: 'brightness(1.04) contrast(0.95) saturate(1.12) hue-rotate(-8deg)', tint: 'rgba(244, 114, 182, 0.28)', opacity: 0.6 },
  dercode:       { label: 'Dercode 1.8b3', badge: 'DERCODE 1.8B3',         filter: 'brightness(0.94) contrast(1.18) saturate(1.18)',          tint: 'rgba(139, 92, 246, 0.32)', opacity: 0.65 },
  solas:         { label: 'Solas',         badge: 'SOLAS SHADERS',         filter: 'brightness(1.06) contrast(1.06) saturate(1.28) sepia(0.08)', tint: 'rgba(249, 115, 22, 0.30)', opacity: 0.6 },
  photon:        { label: 'Photon',        badge: 'PHOTON SHADERS',        filter: 'brightness(1.03) contrast(1.10) saturate(1.08) hue-rotate(8deg)', tint: 'rgba(34, 211, 238, 0.28)', opacity: 0.6 },
};

const cBox = document.getElementById('compare-box');
const cTop = document.getElementById('compare-top');
const cLine = document.getElementById('compare-line');
const cHandle = document.getElementById('compare-handle');
const cShaderImg = document.getElementById('compare-shader-img');
const cTint = document.getElementById('compare-tint');
const cTitle = document.getElementById('compare-title');
const cRightBadge = document.getElementById('compare-right-badge');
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

document.querySelectorAll('#shader-compare-tabs .tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#shader-compare-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const p = SHADER_PRESETS[btn.dataset.shader] || SHADER_PRESETS.eclipse;
    if (cTitle) cTitle.textContent = `Vanilla vs. ${p.label}`;
    if (cRightBadge) cRightBadge.textContent = p.badge;
    if (cShaderImg) cShaderImg.style.filter = p.filter;
    if (cTint) { cTint.style.background = p.tint; cTint.style.opacity = p.opacity; }
  });
});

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
    const presetKey = Object.keys(SHADER_PRESETS).find((k) => slug.includes(k)) || 'eclipse';
    const preset = SHADER_PRESETS[presetKey];
    const mediaHtml = it.img
      ? `<img src="${it.img}" alt="${it.title}" loading="lazy" />`
      : it.type === 'shader'
        ? `<img src="./assets/compare_eclipse.jpg" alt="${it.title}" loading="lazy" style="filter:${preset.filter}" />`
        : `<div class="shader-banner" style="background:${it.grad}">${it.title}</div>`;
    const cardPreviewSrc = it.img || (it.type === 'shader' ? './assets/compare_eclipse.jpg' : null);
    const cardVanillaSrc = it.img || './assets/compare_vanilla.jpg';
    const cardSlotsHtml = cardPreviewSrc
      ? `<div class="card-slots">
          <button class="card-slot-btn" type="button" data-slug="${slug}" data-slot="vanilla" title="Vanilla 26.3">
            <img src="${cardVanillaSrc}" alt="Vanilla" loading="lazy" style="filter:saturate(0.55) contrast(0.84) brightness(0.92)" />
            <span>VANILLA</span>
          </button>` +
          ['eclipse', 'bsl', 'bliss', 'solas'].map((k, idx) => {
            const p = SHADER_PRESETS[k];
            return `<button class="card-slot-btn${idx === 0 ? ' active' : ''}" type="button" data-slug="${slug}" data-slot="${k}" title="${p.badge}">
              <img src="${cardPreviewSrc}" alt="${p.label}" loading="lazy" style="filter:${p.filter}" />
              <span>${p.label.toUpperCase()}</span>
            </button>`;
          }).join('') +
        `</div>`
      : '';
    return `
    <article class="card" data-slug="${slug}">
      <div class="card-media">
        ${mediaHtml}
        <span class="card-pill">${it.badge}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${it.title}</h3>
        <div class="card-meta">${it.meta}${dlCount > 0 ? ` · ${dlCount} DL` : ''}</div>
        <p class="card-desc">${it.desc}</p>
        ${cardSlotsHtml}
        <div class="card-actions">
          <button class="btn open-detail-btn" type="button" data-slug="${slug}">VIEW DETAILS</button>
          <a class="btn btn-primary dl-track-btn" data-slug="${slug}" data-type="${it.type}" href="${it.url}" ${it.type === 'map' ? 'download' : 'target="_blank" rel="noopener"'}>
            ${it.type === 'map' ? 'DOWNLOAD .ZIP ↓' : 'GET LINK ↗'}
          </a>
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

  // Per-card inline shader photo slot click -> updates card preview image live
  document.querySelectorAll('.card-slot-btn').forEach((slotBtn) => {
    slotBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = slotBtn.closest('.card');
      const cardImg = card?.querySelector('.card-media img');
      const item = VAULT_ITEMS.find((x) => itemSlug(x) === slotBtn.dataset.slug);
      if (!cardImg || !item) return;
      card.querySelectorAll('.card-slot-btn').forEach((b) => b.classList.remove('active'));
      slotBtn.classList.add('active');
      const key = slotBtn.dataset.slot;
      if (key === 'vanilla') {
        cardImg.src = item.img || './assets/compare_vanilla.jpg';
        cardImg.style.filter = 'saturate(0.55) contrast(0.84) brightness(0.92)';
      } else {
        const p = SHADER_PRESETS[key];
        cardImg.src = item.img || './assets/compare_eclipse.jpg';
        cardImg.style.filter = p.filter;
      }
    });
  });

  // Card click -> Open Detail Interface Modal (photo, description, /tp & download link)
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, .copy-cmd-btn, .card-slot-btn')) return;
      const slug = card.dataset.slug;
      const item = VAULT_ITEMS.find((x) => itemSlug(x) === slug);
      if (item) openVaultModal(item);
    });
  });

  document.querySelectorAll('.copy-cmd-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.cmd);
      showToast('Copied: ' + btn.dataset.cmd);
    });
  });

  bindCursorTargets();
}

const vaultModal = document.getElementById('vault-modal');
function openVaultModal(it) {
  const slug = itemSlug(it);
  const dlCount = liveDownloads[slug] || 0;
  const mediaWrap = document.getElementById('vm-media');

  const previewSrc = it.img || (it.type === 'shader' ? './assets/compare_eclipse.jpg' : null);
  const vanillaSrc = it.img ? it.img : './assets/compare_vanilla.jpg';

  if (previewSrc) {
    mediaWrap.innerHTML = `
      <div class="vm-compare-box" id="vm-compare-box">
        <img src="${previewSrc}" alt="${it.title}" id="vm-shader-img" />
        <div class="compare-tint" id="vm-tint"></div>
        <img src="${vanillaSrc}" alt="${it.title} Vanilla" class="vm-compare-top" id="vm-compare-top" />
        <div class="vm-compare-line" id="vm-compare-line"></div>
        <div class="vm-compare-handle" id="vm-compare-handle">⇄</div>
        <span class="compare-badge left">VANILLA 26.3</span>
        <span class="compare-badge right" id="vm-right-badge">ECLIPSE SHADERS</span>
      </div>`;

    const vmBox = document.getElementById('vm-compare-box');
    const vmTop = document.getElementById('vm-compare-top');
    const vmLine = document.getElementById('vm-compare-line');
    const vmHandle = document.getElementById('vm-compare-handle');
    let vmDrag = false;
    const setVmSlider = (cx) => {
      const r = vmBox.getBoundingClientRect();
      const pct = Math.max(4, Math.min(96, ((cx - r.left) / r.width) * 100));
      vmTop.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      vmLine.style.left = pct + '%';
      vmHandle.style.left = pct + '%';
    };
    vmBox.addEventListener('pointerdown', (e) => { vmDrag = true; setVmSlider(e.clientX); });
    window.addEventListener('pointermove', (e) => { if (vmDrag) setVmSlider(e.clientX); });
    window.addEventListener('pointerup', () => { vmDrag = false; });
  } else {
    mediaWrap.innerHTML = `<div class="shader-banner" style="background:${it.grad}">${it.title}</div>`;
  }

  // Separate Photo Slots Strip for Each Shader inside the Card Modal
  let slotsWrap = document.getElementById('vm-photo-slots');
  if (!slotsWrap) {
    slotsWrap = document.createElement('div');
    slotsWrap.id = 'vm-photo-slots';
    slotsWrap.className = 'vm-photo-slots';
    mediaWrap.insertAdjacentElement('afterend', slotsWrap);
  }
  if (previewSrc) {
    slotsWrap.style.display = 'grid';
    const slotKeys = ['eclipse', 'bsl', 'complementary', 'bliss', 'dercode', 'solas', 'photon'];
    slotsWrap.innerHTML = `
      <button class="vm-slot" type="button" data-slot="vanilla" title="Vanilla 26.3">
        <img src="${vanillaSrc}" alt="Vanilla" style="filter:saturate(0.55) contrast(0.84) brightness(0.92)" />
        <span>VANILLA</span>
      </button>` +
      slotKeys.map((k, idx) => {
        const p = SHADER_PRESETS[k];
        return `
        <button class="vm-slot${idx === 0 ? ' active' : ''}" type="button" data-slot="${k}" title="${p.badge}">
          <img src="${previewSrc}" alt="${p.label}" style="filter:${p.filter}" />
          <span>${p.label.toUpperCase()}</span>
        </button>`;
      }).join('');

    slotsWrap.querySelectorAll('.vm-slot').forEach((slotBtn) => {
      slotBtn.addEventListener('click', () => {
        slotsWrap.querySelectorAll('.vm-slot').forEach((x) => x.classList.remove('active'));
        slotBtn.classList.add('active');
        const key = slotBtn.dataset.slot;
        const img = document.getElementById('vm-shader-img');
        const tint = document.getElementById('vm-tint');
        const badge = document.getElementById('vm-right-badge');
        if (key === 'vanilla') {
          if (img) { img.src = vanillaSrc; img.style.filter = 'saturate(0.55) contrast(0.84) brightness(0.92)'; }
          if (tint) tint.style.opacity = 0;
          if (badge) badge.textContent = 'VANILLA 26.3';
        } else {
          const p = SHADER_PRESETS[key];
          if (img) { img.src = previewSrc; img.style.filter = p.filter; }
          if (tint) { tint.style.background = p.tint; tint.style.opacity = p.opacity; }
          if (badge) badge.textContent = p.badge;
        }
      });
    });
  } else {
    slotsWrap.style.display = 'none';
  }
  document.getElementById('vm-badge').textContent = it.badge;
  document.getElementById('vm-meta').textContent = `${it.meta}${dlCount > 0 ? ` · ${dlCount} DL` : ''}`;
  document.getElementById('vm-title').textContent = it.title;
  document.getElementById('vm-desc').textContent = it.desc;

  const cmdWrap = document.getElementById('vm-cmd-wrap');
  if (it.cmd) {
    cmdWrap.style.display = 'flex';
    document.getElementById('vm-cmd').textContent = it.cmd;
    document.getElementById('vm-copy').onclick = () => {
      navigator.clipboard.writeText(it.cmd);
      showToast('Copied: ' + it.cmd);
    };
  } else {
    cmdWrap.style.display = 'none';
  }

  const dlBtn = document.getElementById('vm-dl');
  dlBtn.href = it.url;
  dlBtn.textContent = it.type === 'map' ? 'DOWNLOAD WORLD (.ZIP) ↓' : 'OPEN OFFICIAL DOWNLOAD ↗';
  if (it.type === 'map') {
    dlBtn.setAttribute('download', '');
    dlBtn.removeAttribute('target');
  } else {
    dlBtn.removeAttribute('download');
    dlBtn.setAttribute('target', '_blank');
    dlBtn.setAttribute('rel', 'noopener');
  }
  dlBtn.onclick = () => {
    liveDownloads[slug] = (liveDownloads[slug] || 0) + 1;
    if (it.type !== 'map') fetch(`/api/track/${slug}`, { method: 'POST', keepalive: true }).catch(() => {});
    const total = Object.values(liveDownloads).reduce((a, b) => a + b, 0);
    const statEl = document.getElementById('stat-downloads');
    if (statEl) statEl.textContent = String(total).padStart(2, '0');
  };

  vaultModal.classList.add('open');
}

document.getElementById('vm-close')?.addEventListener('click', () => vaultModal.classList.remove('open'));
document.getElementById('vm-done')?.addEventListener('click', () => vaultModal.classList.remove('open'));
vaultModal?.addEventListener('click', (e) => { if (e.target === vaultModal) vaultModal.classList.remove('open'); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') vaultModal?.classList.remove('open'); });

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
