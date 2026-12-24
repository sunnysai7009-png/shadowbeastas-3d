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
// 4. ECLIPSE RIM-LIGHT SHADER STUDIO (3D SOLAR ECLIPSE + GLSL CORONA + BLOOM)
// ============================================================================
const canvas = document.getElementById('webgl-bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070e);
scene.fog = new THREE.FogExp2(0x05070e, 0.020);

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 160);
const isMobile = () => window.innerWidth <= 760;
camera.position.set(0, 0.5, isMobile() ? 18.0 : 15.0);

// Post-Processing Pipeline (Eclipse Shader Bloom)
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.55,
  0.60,
  0.72
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// Procedural PMREM Studio Reflections
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.background = new THREE.Color(0x070a14);
const stripGeo = new THREE.PlaneGeometry(18, 4);
const s1 = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide }));
s1.position.set(0, 8, 6); s1.lookAt(0, 0, 0);
const s2 = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }));
s2.position.set(-10, -4, 4); s2.lookAt(0, 0, 0);
const s3 = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide }));
s3.position.set(10, 2, -6); s3.lookAt(0, 0, 0);
envScene.add(s1, s2, s3);
let envRT = pmrem.fromScene(envScene, 0.04);
scene.environment = envRT.texture;

// Rim & Key Lighting
const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x090d16, 0.9);
const keyLight = new THREE.DirectionalLight(0xfef3c7, 2.2);
keyLight.position.set(6, 8, 9);
const rimAmber = new THREE.PointLight(0xf59e0b, 48, 42);
rimAmber.position.set(4.5, 1.5, -3.5);
const rimCyan = new THREE.PointLight(0x38bdf8, 34, 38);
rimCyan.position.set(-6, -3, 4);
scene.add(hemiLight, keyLight, rimAmber, rimCyan);

// 1. Monument Placement (framed to the right on desktop so hero text stays razor-sharp)
const monument = new THREE.Group();
const updateMonumentPlacement = () => {
  monument.position.set(window.innerWidth > 900 ? 4.4 : 0, isMobile() ? 0.45 : 0.1, 0);
  monument.scale.setScalar(isMobile() ? 0.62 : 1.0);
  camera.position.z = isMobile() ? 18.0 : 15.0;
};
updateMonumentPlacement();
scene.add(monument);

// Smooth Dark Obsidian Moon Sphere (Eclipsing Core)
const obsidianMat = new THREE.MeshPhysicalMaterial({
  color: 0x0b0f1c,
  metalness: 0.92,
  roughness: 0.16,
  clearcoat: 1.0,
  clearcoatRoughness: 0.08,
  envMapIntensity: 1.5,
});
const moonSphere = new THREE.Mesh(new THREE.SphereGeometry(2.25, 64, 64), obsidianMat);
monument.add(moonSphere);

// 2. Custom GLSL Solar Eclipse Corona Shader Behind Sphere
const coronaUniforms = {
  uTime: { value: 0 },
  uLightMode: { value: 0 },
};
const coronaMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: coronaUniforms,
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

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p); vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }

    void main() {
      vec2 uv = vUv * 2.0 - 1.0;
      float r = length(uv);
      float ang = atan(uv.y, uv.x);

      // Sharp glowing eclipse rim around r = 0.43
      float rim = exp(-abs(r - 0.43) * 18.0);
      float outerHalo = exp(-max(r - 0.43, 0.0) * 4.5) * step(0.41, r);
      float plasma = noise(vec2(ang * 3.0 + uTime * 0.35, r * 6.0 - uTime * 0.5));
      float rays = 0.75 + 0.25 * sin(ang * 8.0 + uTime * 0.7 + plasma * 3.0);

      vec3 goldCol = vec3(1.0, 0.68, 0.16);
      vec3 cyanCol = vec3(0.22, 0.74, 0.98);
      vec3 col = mix(goldCol, cyanCol, 0.22 + 0.22 * sin(ang * 2.0 - uTime * 0.4));

      float alpha = (rim * 1.1 + outerHalo * 0.65 * rays) * (1.0 - smoothstep(0.75, 1.0, r));
      alpha *= mix(1.0, 0.65, uLightMode);
      gl_FragColor = vec4(col * (1.2 + rim * 0.8), alpha);
    }
  `,
});
const coronaPlane = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 10.5), coronaMat);
coronaPlane.position.z = -0.35;
monument.add(coronaPlane);

// 3. Sleek Tilted Gold & Titanium Gyroscope Rings
const goldRingMat = new THREE.MeshPhysicalMaterial({
  color: 0xfbbf24,
  metalness: 0.94,
  roughness: 0.16,
  emissive: 0x78350f,
  emissiveIntensity: 0.35,
  envMapIntensity: 1.6,
});
const cyanRingMat = new THREE.MeshPhysicalMaterial({
  color: 0x38bdf8,
  metalness: 0.9,
  roughness: 0.18,
  emissive: 0x0284c7,
  emissiveIntensity: 0.45,
});

const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.055, 20, 120), goldRingMat);
const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.035, 20, 120), cyanRingMat);
const ring3 = new THREE.Mesh(new THREE.TorusGeometry(4.45, 0.025, 16, 120), obsidianMat);
ring1.rotation.set(0.65, 0.25, 0);
ring2.rotation.set(-0.55, 0.75, 0.35);
ring3.rotation.set(1.15, -0.35, 0.15);
monument.add(ring1, ring2, ring3);

// 3b. 12 Orbiting Obsidian & Gold Diamond Shards
const eclipseShards = [];
const shardGeo = new THREE.OctahedronGeometry(0.16, 0);
for (let i = 0; i < 12; i++) {
  const s = new THREE.Mesh(shardGeo, i % 2 === 0 ? goldRingMat : cyanRingMat);
  s.userData = { ang: (i / 12) * Math.PI * 2, rad: 3.55 + (i % 3) * 0.45, spd: 0.25 + (i % 3) * 0.08, tilt: (i % 2 === 0 ? 1 : -1) * 0.4 };
  monument.add(s);
  eclipseShards.push(s);
}

// 3c. Expanding Eclipse Pulse Shockwave Rings
const pulseRings = [];
for (let i = 0; i < 2; i++) {
  const pm = new THREE.MeshBasicMaterial({ color: i === 0 ? 0xfbbf24 : 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  const pr = new THREE.Mesh(new THREE.RingGeometry(2.35, 2.46, 72), pm);
  pr.userData = { offset: i * 0.5 };
  monument.add(pr);
  pulseRings.push(pr);
}

// 4. Deepened Volumetric Rim-Light Shafts Behind Eclipse
const shaftMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
  uniforms: { uTime: coronaUniforms.uTime, uColor: { value: new THREE.Color(0xf59e0b) } },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    varying vec2 vUv;
    void main() {
      float edge = sin(vUv.x * 3.14159);
      float fade = (1.0 - vUv.y) * smoothstep(0.0, 0.35, vUv.y);
      float pulse = 0.72 + 0.28 * sin(uTime * 1.3 + vUv.x * 4.5);
      vec3 c = mix(uColor, vec3(0.22, 0.74, 0.98), vUv.y * 0.35);
      gl_FragColor = vec4(c, edge * edge * fade * pulse * 0.19);
    }
  `,
});
for (let i = 0; i < 5; i++) {
  const shaft = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 18), shaftMat);
  shaft.position.set(-2.4 + i * 1.2, 1.2, -1.9);
  shaft.rotation.z = -0.42 + i * 0.21;
  monument.add(shaft);
}

// 5. Dynamic Swirling Solar Embers (320 glowing particles)
const pCount = 320;
const pPos = new Float32Array(pCount * 3);
const pPhase = new Float32Array(pCount);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 34;
  pPos[i * 3 + 1] = (Math.random() - 0.5) * 22;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
  pPhase[i] = Math.random() * Math.PI * 2;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));
const pMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: { uTime: coronaUniforms.uTime, uColor: { value: new THREE.Color(0xfbbf24) } },
  vertexShader: `
    attribute float aPhase;
    uniform float uTime;
    varying float vAlpha;
    void main() {
      vec3 pos = position;
      pos.y += mod(uTime * 0.35 + aPhase * 2.0, 14.0) - 7.0;
      pos.x += sin(uTime * 0.5 + aPhase) * 0.4;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = clamp(20.0 / -mv.z, 2.0, 8.0);
      vAlpha = 0.4 + 0.6 * sin(uTime * 1.6 + aPhase * 4.0);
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
      gl_FragColor = vec4(uColor, soft * vAlpha * 0.75);
    }
  `,
});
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
  composer.setSize(window.innerWidth, window.innerHeight);
  updateMonumentPlacement();
});

const clock = new THREE.Clock();
function animate3D() {
  const t = clock.getElapsedTime();
  coronaUniforms.uTime.value = t;
  coronaPlane.lookAt(camera.position);

  moonSphere.rotation.y = t * 0.22;
  monument.position.y = (isMobile() ? 0.45 : 0.1) + Math.sin(t * 1.15) * 0.16;
  monument.rotation.y += ((normX * 0.28) - monument.rotation.y) * 0.04;
  monument.rotation.x += ((-normY * 0.14) - monument.rotation.x) * 0.04;

  rimAmber.position.x = 4.5 + Math.cos(t * 0.75) * 4.5;
  rimAmber.position.y = 1.5 + Math.sin(t * 0.55) * 3.0;
  rimCyan.position.x = -5.5 + Math.sin(t * 0.65) * 3.5;

  ring1.rotation.x = 0.65 + t * 0.34;
  ring1.rotation.y = 0.25 + t * 0.24;
  ring2.rotation.y = 0.75 - t * 0.30;
  ring2.rotation.z = 0.35 + t * 0.22;
  ring3.rotation.x = 1.15 - t * 0.18;
  ring3.rotation.z = 0.15 + t * 0.26;

  eclipseShards.forEach((s) => {
    const a = s.userData.ang + t * s.userData.spd * 1.35;
    s.position.set(Math.cos(a) * s.userData.rad, Math.sin(a) * s.userData.rad * s.userData.tilt, Math.sin(a) * s.userData.rad * 0.55);
    s.rotation.y = t * 1.9;
    s.rotation.x = t * 1.3;
  });

  pulseRings.forEach((pr) => {
    const phase = (t * 0.38 + pr.userData.offset) % 1.0;
    const sc = 1.0 + phase * 1.35;
    pr.scale.set(sc, sc, 1);
    pr.lookAt(camera.position);
    pr.material.opacity = (1.0 - phase) * (1.0 - phase) * 0.45;
  });

  particles.rotation.y = t * 0.045;
  particles.rotation.z = Math.sin(t * 0.2) * 0.05;
  camera.position.x += (normX * 1.3 - camera.position.x) * 0.045;
  camera.position.y += (0.5 + normY * 0.75 - scrollRatio * 2.5 - camera.position.y) * 0.045;
  camera.lookAt(monument.position.x * 0.44, -scrollRatio * 1.4, 0);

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
    coronaUniforms.uLightMode.value = 1.0;
    scene.background.setHex(0xf8fafc);
    scene.fog.color.setHex(0xf8fafc);
    envScene.background.setHex(0xe2e8f0);
    envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    obsidianMat.color.setHex(0x1e293b);
    bloomPass.strength = 0.25;
    pMat.uniforms.uColor.value.setHex(0xd97706);
  } else {
    coronaUniforms.uLightMode.value = 0.0;
    scene.background.setHex(0x05070e);
    scene.fog.color.setHex(0x05070e);
    envScene.background.setHex(0x070a14);
    envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    obsidianMat.color.setHex(0x0b0f1c);
    bloomPass.strength = 0.55;
    pMat.uniforms.uColor.value.setHex(0xfbbf24);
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
