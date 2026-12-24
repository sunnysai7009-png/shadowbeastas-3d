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
// 4. REAL-TIME 3D FALLEN GOD MONUMENT + GLSL SHADERS + UNREAL BLOOM (THREE.JS)
// ============================================================================
const canvas = document.getElementById('webgl-bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x090b18, 0.0135);

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 220);
const isMobile = () => window.innerWidth <= 760;
camera.position.set(0, 3.2, isMobile() ? 22.5 : 18.5);

// Post-Processing Pipeline (BSL / Eclipse Shader Bloom)
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.72, // strength
  0.55, // radius
  0.72  // threshold
);
const outputPass = new OutputPass();
composer.addPass(renderPass);
composer.addPass(bloomPass);
composer.addPass(outputPass);

// Cinematic Shader Lighting
const hemiLight = new THREE.HemisphereLight(0x818cf8, 0x0f172a, 0.85);
const sunLight = new THREE.DirectionalLight(0xfbbf24, 2.6);
sunLight.position.set(-14, 16, -18);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 65;
sunLight.shadow.camera.left = -18;
sunLight.shadow.camera.right = 18;
sunLight.shadow.camera.top = 18;
sunLight.shadow.camera.bottom = -18;
sunLight.shadow.bias = -0.0005;

const rimLight = new THREE.DirectionalLight(0xa855f7, 1.8);
rimLight.position.set(12, 10, 10);

const orbLight = new THREE.PointLight(0xc084fc, 42, 34);
orbLight.position.set(3.8, 5.2, 2.5);

const templeLight = new THREE.PointLight(0xf59e0b, 28, 28);
templeLight.position.set(3.8, 1.5, 4.0);

scene.add(hemiLight, sunLight, rimLight, orbLight, templeLight);

// 1. Custom GLSL Atmospheric Sky Dome (Stars, Volumetric Clouds & Solar Eclipse/Sun)
const skyUniforms = {
  uTime: { value: 0 },
  uDayMix: { value: 0 },
  uSunDir: { value: new THREE.Vector3(-0.35, 0.32, -0.88).normalize() },
};

const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: skyUniforms,
  vertexShader: `
    varying vec3 vWorldDir;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldDir = normalize(wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform float uDayMix;
    uniform vec3 uSunDir;
    varying vec3 vWorldDir;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
    float noise(vec2 p) {
      vec2 i = floor(p); vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0; float a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
      return v;
    }

    void main() {
      vec3 d = normalize(vWorldDir);
      float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);

      // Twilight palette vs Daylight palette
      vec3 nightTop = vec3(0.02, 0.03, 0.09);
      vec3 nightMid = vec3(0.11, 0.08, 0.28);
      vec3 nightHor = vec3(0.45, 0.16, 0.55);

      vec3 dayTop = vec3(0.07, 0.36, 0.78);
      vec3 dayMid = vec3(0.32, 0.68, 0.96);
      vec3 dayHor = vec3(0.86, 0.93, 1.00);

      vec3 topCol = mix(nightTop, dayTop, uDayMix);
      vec3 midCol = mix(nightMid, dayMid, uDayMix);
      vec3 horCol = mix(nightHor, dayHor, uDayMix);

      vec3 sky = mix(horCol, midCol, smoothstep(0.48, 0.72, h));
      sky = mix(sky, topCol, smoothstep(0.68, 0.98, h));

      // Twinkling stars in Twilight
      if (d.y > 0.02) {
        vec2 starUv = d.xz / (d.y + 0.25) * 42.0;
        float s = hash(floor(starUv));
        if (s > 0.986) {
          float tw = 0.55 + 0.45 * sin(uTime * 2.4 + s * 90.0);
          sky += vec3(0.85, 0.9, 1.0) * tw * (1.0 - uDayMix) * smoothstep(0.02, 0.25, d.y);
        }
      }

      // Sun / Eclipse Corona
      float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
      vec3 glowCol = mix(vec3(0.95, 0.45, 0.95), vec3(1.0, 0.92, 0.72), uDayMix);
      sky += glowCol * pow(sunDot, 12.0) * 0.45;
      sky += vec3(1.0, 0.85, 0.65) * pow(sunDot, 180.0) * 1.4;
      // Eclipse dark core in Twilight
      float eclipseCore = smoothstep(0.9965, 0.9985, sunDot);
      sky = mix(sky, vec3(0.03, 0.01, 0.06), eclipseCore * (1.0 - uDayMix));

      // Layered Shader Clouds
      if (d.y > 0.03) {
        vec2 cuv = d.xz / (d.y + 0.18) * 1.4 + vec2(uTime * 0.018, uTime * 0.008);
        float c = fbm(cuv);
        float cloudMask = smoothstep(0.48, 0.78, c) * smoothstep(0.03, 0.22, d.y);
        vec3 cloudLit = mix(vec3(0.65, 0.35, 0.85), vec3(1.0, 0.98, 0.95), uDayMix);
        sky = mix(sky, cloudLit, cloudMask * 0.42);
      }

      gl_FragColor = vec4(sky, 1.0);
    }
  `,
});
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(130, 32, 24), skyMat);
scene.add(skyDome);

// 2. Custom GLSL Reflective Animated Ocean Shader (Flooded Torii Sea)
const waterUniforms = {
  uTime: { value: 0 },
  uDayMix: { value: 0 },
  uSunDir: skyUniforms.uSunDir,
};

const waterMat = new THREE.ShaderMaterial({
  uniforms: waterUniforms,
  transparent: true,
  vertexShader: `
    uniform float uTime;
    varying vec3 vWorldPos;
    void main() {
      vec3 pos = position;
      float w = sin(pos.x * 0.55 + uTime * 1.4) * 0.06 + cos(pos.z * 0.65 - uTime * 1.1) * 0.05;
      pos.y += w;
      vec4 wp = modelMatrix * vec4(pos, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform float uDayMix;
    uniform vec3 uSunDir;
    varying vec3 vWorldPos;

    float wave(vec2 p) {
      return sin(p.x * 1.3 + uTime * 1.6) * 0.35
           + cos(p.y * 1.7 - uTime * 1.3) * 0.35
           + sin((p.x + p.y) * 2.6 + uTime * 2.1) * 0.15;
    }

    void main() {
      vec2 p = vWorldPos.xz * 0.65;
      float eps = 0.08;
      float h0 = wave(p);
      vec3 n = normalize(vec3(h0 - wave(p + vec2(eps, 0.0)), 0.42, h0 - wave(p + vec2(0.0, eps))));
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.4);

      vec3 deepCol = mix(vec3(0.02, 0.04, 0.12), vec3(0.04, 0.32, 0.55), uDayMix);
      vec3 skyRefl = mix(vec3(0.48, 0.22, 0.72), vec3(0.72, 0.90, 1.0), uDayMix);
      vec3 col = mix(deepCol, skyRefl, clamp(fresnel * 0.92 + 0.12, 0.0, 1.0));

      // Sun/Eclipse specular shimmer path
      vec3 refl = reflect(-normalize(uSunDir), n);
      float spec = pow(max(dot(viewDir, refl), 0.0), 72.0);
      vec3 specCol = mix(vec3(1.0, 0.55, 0.95), vec3(1.0, 0.95, 0.78), uDayMix);
      col += specCol * spec * 1.45;

      // Subtle amethyst temple aura reflection
      float distCenter = length(vWorldPos.xz - vec2(4.0, 0.0));
      col += vec3(0.55, 0.2, 0.9) * exp(-distCenter * 0.14) * (1.0 - uDayMix * 0.6) * 0.42;

      float alpha = 1.0 - smoothstep(32.0, 88.0, length(vWorldPos.xz));
      gl_FragColor = vec4(col, alpha * 0.94);
    }
  `,
});
const waterPlane = new THREE.Mesh(new THREE.PlaneGeometry(180, 180, 64, 64), waterMat);
waterPlane.rotation.x = -Math.PI / 2;
waterPlane.position.y = -2.35;
scene.add(waterPlane);

// 3. Detailed 3D Mega-Model: THE FALLEN GOD + Ruined Blackstone Temple + Torii Gates
const monument = new THREE.Group();
const updateMonumentPlacement = () => {
  monument.position.set(window.innerWidth > 900 ? 4.1 : 0, isMobile() ? -0.6 : -0.45, 0);
  monument.scale.setScalar(isMobile() ? 0.66 : 0.95);
  camera.position.z = isMobile() ? 22.5 : 18.5;
};
updateMonumentPlacement();
scene.add(monument);

const blackstoneMat = new THREE.MeshStandardMaterial({ color: 0x181826, roughness: 0.72, metalness: 0.25 });
const deepslateMat = new THREE.MeshStandardMaterial({ color: 0x26293d, roughness: 0.65, metalness: 0.2 });
const cloakMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.78, metalness: 0.15 });
const armorMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.7 });
const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.85, emissive: 0x78350f, emissiveIntensity: 0.35 });
const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5, metalness: 0.15 });
const glowPurpleMat = new THREE.MeshStandardMaterial({ color: 0xe879f9, emissive: 0xa855f7, emissiveIntensity: 2.8, roughness: 0.15 });
const glowEmeraldMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x22c55e, emissiveIntensity: 2.2, roughness: 0.2 });
const lanternMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 3.0 });

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
function part(parent, x, y, z, sx, sy, sz, mat, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(boxGeo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  if (rx || ry || rz) m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Stepped Ruined Blackstone Temple Platform
part(monument, 0, -2.0, 0, 10.6, 0.9, 10.6, blackstoneMat);
part(monument, 0, -1.3, 0, 8.4, 0.7, 8.4, deepslateMat);
part(monument, 0, -0.7, -0.4, 6.2, 0.6, 6.2, blackstoneMat);
// Grand Entrance Staircase
for (let i = 0; i < 4; i++) {
  part(monument, 0, -2.1 + i * 0.42, 4.7 - i * 0.65, 3.4 - i * 0.2, 0.42, 0.9, deepslateMat);
}

// 4 Corner Gothic Temple Pillars + Lanterns
for (const px of [-3.6, 3.6]) {
  for (const pz of [-3.6, 3.6]) {
    part(monument, px, 0.2, pz, 0.95, 3.6, 0.95, blackstoneMat);
    part(monument, px, 2.1, pz, 1.25, 0.45, 1.25, deepslateMat);
    part(monument, px, 2.65, pz, 0.48, 0.65, 0.48, lanternMat);
  }
}

// Divine Throne Behind Statue
part(monument, 0, 1.6, -2.2, 3.8, 5.2, 1.1, blackstoneMat);
part(monument, 0, 0.1, -1.2, 3.2, 1.4, 2.2, deepslateMat);
part(monument, 0, 4.4, -2.2, 2.6, 0.9, 1.2, goldMat);

// Seated Fallen God Statue (Legs, Flowing Cloak, Torso, Hooded Head, Glowing Eyes)
// Lowered right leg & raised left knee
part(monument, -0.85, 0.4, 0.15, 1.05, 1.4, 1.2, cloakMat, 0.35, 0, 0);
part(monument, -0.85, -0.45, 0.85, 0.95, 1.1, 0.95, armorMat);
part(monument, 0.85, 0.95, 0.35, 1.05, 1.35, 1.15, cloakMat, -0.55, 0, 0);
part(monument, 0.85, 0.1, 1.1, 0.95, 1.25, 0.95, armorMat);

// Torso, Armored Chest & Draped Cloak
part(monument, 0, 2.25, -0.7, 2.6, 2.5, 1.55, cloakMat);
part(monument, 0, 2.35, -0.45, 2.15, 2.0, 1.25, armorMat);
part(monument, 0, 2.45, 0.22, 0.55, 1.2, 0.2, glowPurpleMat); // Chest rune core
// Broad Shoulder Pauldrons
part(monument, -1.65, 3.15, -0.65, 1.15, 0.95, 1.35, armorMat, 0, 0, 0.22);
part(monument, 1.65, 3.15, -0.65, 1.15, 0.95, 1.35, armorMat, 0, 0, -0.22);

// Hooded Head & Glowing Purple Eyes
part(monument, 0, 4.15, -0.55, 1.55, 1.65, 1.55, cloakMat);
part(monument, 0, 4.1, -0.15, 1.1, 1.2, 0.9, blackstoneMat);
part(monument, -0.28, 4.18, 0.32, 0.26, 0.16, 0.12, glowPurpleMat);
part(monument, 0.28, 4.18, 0.32, 0.26, 0.16, 0.12, glowPurpleMat);

// Left Arm (resting) & Right Arm (raised holding Magical Amethyst Orb)
part(monument, -1.75, 1.9, -0.2, 0.8, 1.9, 0.85, cloakMat, -0.25, 0, 0.12);
part(monument, 1.85, 2.75, 0.45, 0.82, 1.7, 0.85, cloakMat, -0.95, 0, -0.25);

// Floating Amethyst Energy Orb + Dual Rune Rings
const orbGroup = new THREE.Group();
orbGroup.position.set(2.15, 3.65, 1.55);
monument.add(orbGroup);
const orbCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 1), glowPurpleMat);
const orbRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.055, 8, 36), goldMat);
const orbRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.04, 8, 36), glowPurpleMat);
orbRing2.rotation.x = Math.PI / 2.4;
orbGroup.add(orbCore, orbRing1, orbRing2);

// Massive 3-Ring Concentric Divine Halo Behind Head
const haloGroup = new THREE.Group();
haloGroup.position.set(0, 4.35, -1.45);
monument.add(haloGroup);
const haloOuter = new THREE.Mesh(new THREE.TorusGeometry(3.65, 0.14, 10, 48), deepslateMat);
const haloMid = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.09, 10, 48), glowPurpleMat);
const haloInner = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.07, 10, 40), goldMat);
haloGroup.add(haloOuter, haloMid, haloInner);
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2;
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), i % 2 === 0 ? glowPurpleMat : glowEmeraldMat);
  crystal.position.set(Math.cos(a) * 3.65, Math.sin(a) * 3.65, 0);
  crystal.rotation.z = a;
  haloGroup.add(crystal);
}

// Flooded Torii Gate in Foreground Water
const torii = new THREE.Group();
torii.position.set(-2.6, -2.35, 5.4);
torii.rotation.y = 0.28;
monument.add(torii);
part(torii, -1.25, 1.5, 0, 0.34, 3.0, 0.34, crimsonMat);
part(torii, 1.25, 1.5, 0, 0.34, 3.0, 0.34, crimsonMat);
part(torii, 0, 2.95, 0, 3.5, 0.32, 0.44, crimsonMat);
part(torii, 0, 3.22, 0, 3.8, 0.18, 0.52, blackstoneMat);
part(torii, 0, 2.35, 0, 2.7, 0.2, 0.28, crimsonMat);

// 4. GLSL Volumetric God-Ray Shafts Behind Halo
const rayMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
  uniforms: {
    uTime: skyUniforms.uTime,
    uColor: { value: new THREE.Color(0xa855f7) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    varying vec2 vUv;
    void main() {
      float edge = sin(vUv.x * 3.14159);
      float fade = (1.0 - vUv.y) * smoothstep(0.0, 0.35, vUv.y);
      float pulse = 0.65 + 0.35 * sin(uTime * 1.4 + vUv.x * 5.0);
      gl_FragColor = vec4(uColor, edge * edge * fade * pulse * 0.18);
    }
  `,
});
for (let i = 0; i < 4; i++) {
  const ray = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 18), rayMat);
  ray.position.set(-2.2 + i * 1.5, 5.2, -3.5);
  ray.rotation.z = -0.25 + i * 0.16;
  monument.add(ray);
}

// 5. Soft-Glow Firefly / Sakura Shader Particles (no harsh square dots)
const pCount = 380;
const pPos = new Float32Array(pCount * 3);
const pPhase = new Float32Array(pCount);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 38;
  pPos[i * 3 + 1] = Math.random() * 18 - 3;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 26;
  pPhase[i] = Math.random() * Math.PI * 2;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));
const pMat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: {
    uTime: skyUniforms.uTime,
    uColor: { value: new THREE.Color(0xe879f9) },
  },
  vertexShader: `
    attribute float aPhase;
    uniform float uTime;
    varying float vAlpha;
    void main() {
      vec3 pos = position;
      pos.y += mod(uTime * 0.45 + aPhase * 2.0, 14.0) - 7.0;
      pos.x += sin(uTime * 0.7 + aPhase) * 0.5;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = clamp(24.0 / -mv.z, 2.0, 10.0);
      vAlpha = 0.45 + 0.55 * sin(uTime * 2.0 + aPhase * 4.0);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float soft = pow(1.0 - d * 2.0, 2.0);
      gl_FragColor = vec4(uColor, soft * vAlpha * 0.85);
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
  skyUniforms.uTime.value = t;

  monument.rotation.y = Math.sin(t * 0.18) * 0.28 + scrollRatio * 1.1;
  haloGroup.rotation.z = t * 0.18;
  orbCore.rotation.y = t * 1.5;
  orbCore.rotation.x = t * 0.9;
  orbRing1.rotation.y = t * 1.2;
  orbRing1.rotation.x = Math.sin(t * 0.8) * 0.6;
  orbRing2.rotation.z = -t * 1.4;
  orbGroup.position.y = 3.65 + Math.sin(t * 1.8) * 0.22;

  camera.position.x += (normX * 1.6 - camera.position.x) * 0.045;
  camera.position.y += (3.2 + normY * 0.85 - scrollRatio * 2.8 - camera.position.y) * 0.045;
  camera.lookAt(monument.position.x * 0.48, 1.4 - scrollRatio * 1.6, 0);

  composer.render();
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
    skyUniforms.uDayMix.value = 1.0;
    waterUniforms.uDayMix.value = 1.0;
    scene.fog.color.setHex(0xcfe8ff);
    hemiLight.color.setHex(0xe0f2fe);
    hemiLight.groundColor.setHex(0x64748b);
    sunLight.color.setHex(0xfffbeb);
    sunLight.intensity = 3.1;
    bloomPass.strength = 0.48;
    rayMat.uniforms.uColor.value.setHex(0xfef08a);
    pMat.uniforms.uColor.value.setHex(0xfbbf24);
  } else {
    skyUniforms.uDayMix.value = 0.0;
    waterUniforms.uDayMix.value = 0.0;
    scene.fog.color.setHex(0x090b18);
    hemiLight.color.setHex(0x818cf8);
    hemiLight.groundColor.setHex(0x0f172a);
    sunLight.color.setHex(0xfbbf24);
    sunLight.intensity = 2.6;
    bloomPass.strength = 0.72;
    rayMat.uniforms.uColor.value.setHex(0xa855f7);
    pMat.uniforms.uColor.value.setHex(0xe879f9);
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
