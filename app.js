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
// 4. REAL-TIME SMOOTH 3D SCULPTED GUARDIAN + AURORA SANCTUM SHADERS (THREE.JS)
// ============================================================================
const canvas = document.getElementById('webgl-bg');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x040b14, 0.014);

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 240);
const isMobile = () => window.innerWidth <= 760;
camera.position.set(0, 3.0, isMobile() ? 22.0 : 17.5);

// Post-Processing Pipeline (Cinematic Shader Bloom)
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.65,
  0.55,
  0.75
);
const outputPass = new OutputPass();
composer.addPass(renderPass);
composer.addPass(bloomPass);
composer.addPass(outputPass);

// Cinematic 3-Point + Rim Shader Lighting
const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x06121e, 0.9);
const sunLight = new THREE.DirectionalLight(0xfde68a, 2.5);
sunLight.position.set(-14, 18, -16);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 70;
sunLight.shadow.camera.left = -18;
sunLight.shadow.camera.right = 18;
sunLight.shadow.camera.top = 18;
sunLight.shadow.camera.bottom = -18;
sunLight.shadow.bias = -0.0005;

const auroraRim = new THREE.DirectionalLight(0x10b981, 2.2);
auroraRim.position.set(14, 10, 10);

const coreLight = new THREE.PointLight(0x22d3ee, 38, 32);
coreLight.position.set(3.8, 4.0, 2.0);

const goldLight = new THREE.PointLight(0xf59e0b, 22, 24);
goldLight.position.set(3.8, 1.2, 4.5);

scene.add(hemiLight, sunLight, auroraRim, coreLight, goldLight);

// 1. Custom GLSL Aurora Borealis & Starry/Alpine Sky Dome Shader
const skyUniforms = {
  uTime: { value: 0 },
  uDayMix: { value: 0 },
  uSunDir: { value: new THREE.Vector3(-0.35, 0.28, -0.89).normalize() },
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
      for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.04; a *= 0.5; }
      return v;
    }

    void main() {
      vec3 d = normalize(vWorldDir);
      float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);

      // Night Aurora Sanctum vs Golden Alpine Daylight
      vec3 nightTop = vec3(0.01, 0.03, 0.07);
      vec3 nightMid = vec3(0.03, 0.11, 0.18);
      vec3 nightHor = vec3(0.05, 0.24, 0.28);

      vec3 dayTop = vec3(0.08, 0.38, 0.78);
      vec3 dayMid = vec3(0.36, 0.72, 0.96);
      vec3 dayHor = vec3(0.92, 0.95, 1.00);

      vec3 sky = mix(mix(nightHor, dayHor, uDayMix), mix(nightMid, dayMid, uDayMix), smoothstep(0.48, 0.70, h));
      sky = mix(sky, mix(nightTop, dayTop, uDayMix), smoothstep(0.68, 0.98, h));

      // Crisp Twinkling Stars in Night Mode
      if (d.y > 0.02) {
        vec2 starUv = d.xz / (d.y + 0.22) * 48.0;
        float s = hash(floor(starUv));
        if (s > 0.987) {
          float tw = 0.55 + 0.45 * sin(uTime * 2.2 + s * 80.0);
          sky += vec3(0.82, 0.95, 1.0) * tw * (1.0 - uDayMix) * smoothstep(0.02, 0.22, d.y);
        }
      }

      // Flowing Emerald-Cyan Aurora Borealis Ribbons (Night Mode)
      if (d.y > 0.04) {
        vec2 auv = d.xz / (d.y + 0.28);
        float ribbon1 = sin(auv.x * 2.6 + uTime * 0.22 + fbm(auv * 1.4 + uTime * 0.05) * 3.5);
        float ribbon2 = cos(auv.x * 1.8 - uTime * 0.16 + fbm(auv * 1.1 - uTime * 0.04) * 3.0);
        float auroraMask = exp(-abs(ribbon1) * 3.2) * 0.7 + exp(-abs(ribbon2) * 3.6) * 0.5;
        auroraMask *= smoothstep(0.04, 0.28, d.y) * smoothstep(0.88, 0.25, d.y);
        vec3 auroraCol = mix(vec3(0.06, 0.85, 0.55), vec3(0.12, 0.75, 0.96), 0.5 + 0.5 * sin(auv.x + uTime * 0.3));
        sky += auroraCol * auroraMask * 0.55 * (1.0 - uDayMix);
      }

      // Moon / Sun Disc & Atmospheric Glow
      float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
      vec3 glowCol = mix(vec3(0.20, 0.85, 0.75), vec3(1.0, 0.90, 0.65), uDayMix);
      sky += glowCol * pow(sunDot, 14.0) * 0.42;
      sky += vec3(1.0, 0.96, 0.85) * pow(sunDot, 240.0) * 1.5;

      // Soft Sunlit Clouds
      if (d.y > 0.03) {
        vec2 cuv = d.xz / (d.y + 0.2) * 1.3 + vec2(uTime * 0.015, uTime * 0.007);
        float c = fbm(cuv);
        float cloudMask = smoothstep(0.50, 0.80, c) * smoothstep(0.03, 0.24, d.y);
        vec3 cloudCol = mix(vec3(0.12, 0.32, 0.42), vec3(1.0, 0.99, 0.96), uDayMix);
        sky = mix(sky, cloudCol, cloudMask * 0.38);
      }

      gl_FragColor = vec4(sky, 1.0);
    }
  `,
});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(140, 36, 24), skyMat));

// 2. Smooth Distant Alpine Mountain Ring Framing the Horizon
const mountainGroup = new THREE.Group();
const mountainMat = new THREE.MeshStandardMaterial({ color: 0x0b1623, roughness: 0.92, metalness: 0.08 });
for (let i = 0; i < 22; i++) {
  const ang = (i / 22) * Math.PI * 2;
  const dist = 48 + (i % 3) * 8;
  const h = 10 + (i % 5) * 4.2;
  const r = 9 + (i % 4) * 3;
  const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 24), mountainMat);
  peak.position.set(Math.cos(ang) * dist, -2.6 + h * 0.4, Math.sin(ang) * dist);
  peak.rotation.y = ang;
  mountainGroup.add(peak);
}
scene.add(mountainGroup);

// 3. Custom GLSL Reflective Obsidian Mirror Lake Shader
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
      pos.y += sin(pos.x * 0.5 + uTime * 1.2) * 0.045 + cos(pos.z * 0.6 - uTime * 1.0) * 0.045;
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
      return sin(p.x * 1.4 + uTime * 1.5) * 0.32
           + cos(p.y * 1.8 - uTime * 1.2) * 0.32
           + sin((p.x - p.y) * 2.5 + uTime * 1.9) * 0.14;
    }

    void main() {
      vec2 p = vWorldPos.xz * 0.6;
      float eps = 0.08;
      float h0 = wave(p);
      vec3 n = normalize(vec3(h0 - wave(p + vec2(eps, 0.0)), 0.45, h0 - wave(p + vec2(0.0, eps))));
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.6);

      vec3 deepCol = mix(vec3(0.01, 0.05, 0.09), vec3(0.04, 0.34, 0.52), uDayMix);
      vec3 skyRefl = mix(vec3(0.08, 0.55, 0.52), vec3(0.75, 0.92, 1.0), uDayMix);
      vec3 col = mix(deepCol, skyRefl, clamp(fresnel * 0.9 + 0.1, 0.0, 1.0));

      vec3 refl = reflect(-normalize(uSunDir), n);
      float spec = pow(max(dot(viewDir, refl), 0.0), 80.0);
      vec3 specCol = mix(vec3(0.55, 1.0, 0.88), vec3(1.0, 0.95, 0.78), uDayMix);
      col += specCol * spec * 1.35;

      // Subtle Cyan-Emerald Sanctum Glow Reflection
      float distCenter = length(vWorldPos.xz - vec2(3.8, 0.0));
      col += vec3(0.08, 0.78, 0.72) * exp(-distCenter * 0.15) * (1.0 - uDayMix * 0.6) * 0.38;

      float alpha = 1.0 - smoothstep(34.0, 92.0, length(vWorldPos.xz));
      gl_FragColor = vec4(col, alpha * 0.95);
    }
  `,
});
const waterPlane = new THREE.Mesh(new THREE.PlaneGeometry(190, 190, 64, 64), waterMat);
waterPlane.rotation.x = -Math.PI / 2;
waterPlane.position.y = -2.45;
scene.add(waterPlane);

// 4. SMOOTH HIGH-POLY 3D SCULPTED CELESTIAL GUARDIAN & GYROSCOPE SANCTUM (Zero Cubes!)
const monument = new THREE.Group();
const updateMonumentPlacement = () => {
  monument.position.set(window.innerWidth > 900 ? 4.0 : 0, isMobile() ? -0.55 : -0.4, 0);
  monument.scale.setScalar(isMobile() ? 0.68 : 0.96);
  camera.position.z = isMobile() ? 22.0 : 17.5;
};
updateMonumentPlacement();
scene.add(monument);

const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.75 });
const armorMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.22, metalness: 0.88 });
const cloakMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.55, metalness: 0.2, side: THREE.DoubleSide });
const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.22, metalness: 0.92, emissive: 0x78350f, emissiveIntensity: 0.25 });
const cyanGlowMat = new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x06b6d4, emissiveIntensity: 2.8, roughness: 0.1 });
const emeraldGlowMat = new THREE.MeshStandardMaterial({ color: 0x6ee7b7, emissive: 0x10b981, emissiveIntensity: 2.4, roughness: 0.15 });

function addSmooth(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (rx || ry || rz) m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Smooth Circular Stepped Marble & Obsidian Sanctum Pedestal
addSmooth(monument, new THREE.CylinderGeometry(4.8, 5.4, 0.55, 48), obsidianMat, 0, -2.15, 0);
addSmooth(monument, new THREE.CylinderGeometry(3.8, 4.3, 0.48, 48), armorMat, 0, -1.65, 0);
addSmooth(monument, new THREE.CylinderGeometry(2.8, 3.2, 0.42, 48), obsidianMat, 0, -1.2, 0);
addSmooth(monument, new THREE.TorusGeometry(3.82, 0.06, 12, 64), goldMat, 0, -1.42, 0, Math.PI / 2, 0, 0);
addSmooth(monument, new THREE.TorusGeometry(2.82, 0.05, 12, 64), cyanGlowMat, 0, -1.0, 0, Math.PI / 2, 0, 0);

// 6 Smooth Fluted Sanctum Pillars with Floating Emerald Crystals
for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2 + 0.3;
  const px = Math.cos(a) * 4.15;
  const pz = Math.sin(a) * 4.15;
  addSmooth(monument, new THREE.CylinderGeometry(0.18, 0.24, 2.2, 24), armorMat, px, -0.8, pz);
  addSmooth(monument, new THREE.CylinderGeometry(0.28, 0.18, 0.25, 24), goldMat, px, 0.35, pz);
  addSmooth(monument, new THREE.OctahedronGeometry(0.22, 1), emeraldGlowMat, px, 0.85, pz);
}

// Smooth Sculpted Guardian Figure (Curved Armor, Flowing Cape, Crowned Helm)
const figure = new THREE.Group();
figure.position.y = -0.35;
monument.add(figure);

// Sculpted Lower Robe / Legs (smooth lathe/cone drape)
addSmooth(figure, new THREE.CylinderGeometry(0.65, 1.35, 2.1, 32), cloakMat, 0, 0.15, -0.1);
// Sculpted Armored Torso & Waist
addSmooth(figure, new THREE.CylinderGeometry(0.88, 0.58, 1.65, 32), armorMat, 0, 1.65, 0);
addSmooth(figure, new THREE.SphereGeometry(0.86, 32, 24), armorMat, 0, 2.25, 0);
// Glowing Chest Energy Core
addSmooth(figure, new THREE.IcosahedronGeometry(0.28, 2), cyanGlowMat, 0, 2.1, 0.72);
addSmooth(figure, new THREE.TorusGeometry(0.36, 0.045, 12, 32), goldMat, 0, 2.1, 0.74);

// Smooth Curved Shoulder Pauldrons
addSmooth(figure, new THREE.SphereGeometry(0.55, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.6), armorMat, -1.12, 2.55, 0, 0, 0, 0.45);
addSmooth(figure, new THREE.SphereGeometry(0.55, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.6), armorMat, 1.12, 2.55, 0, 0, 0, -0.45);
addSmooth(figure, new THREE.TorusGeometry(0.52, 0.05, 10, 32), goldMat, -1.12, 2.48, 0, Math.PI / 2, 0.45, 0);
addSmooth(figure, new THREE.TorusGeometry(0.52, 0.05, 10, 32), goldMat, 1.12, 2.48, 0, Math.PI / 2, -0.45, 0);

// Smooth Flowing Swept Cape (Curved Lathe/Shell Behind Figure)
const capeGeo = new THREE.CylinderGeometry(0.85, 2.1, 3.4, 32, 12, true, Math.PI * 0.62, Math.PI * 0.76);
addSmooth(figure, capeGeo, cloakMat, 0, 1.05, -0.35, 0.18, 0, 0);

// Smooth Sculpted Head, Hood & Glowing Cyan Visor Eyes
addSmooth(figure, new THREE.SphereGeometry(0.52, 32, 24), obsidianMat, 0, 3.25, 0.05);
addSmooth(figure, new THREE.SphereGeometry(0.58, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.65), armorMat, 0, 3.3, -0.04, -0.25, 0, 0);
// Glowing Visor Arc
addSmooth(figure, new THREE.TorusGeometry(0.42, 0.045, 12, 32, Math.PI * 0.55), cyanGlowMat, 0, 3.24, 0.18, Math.PI / 2, 0, -Math.PI * 0.275);
// Curved Celestial Horns / Crown
addSmooth(figure, new THREE.ConeGeometry(0.11, 0.95, 20), goldMat, -0.42, 3.85, 0.02, 0.15, 0, 0.38);
addSmooth(figure, new THREE.ConeGeometry(0.11, 0.95, 20), goldMat, 0.42, 3.85, 0.02, 0.15, 0, -0.38);

// Smooth Sculpted Arms (Left arm poised, Right arm raised toward floating core)
addSmooth(figure, new THREE.CapsuleGeometry(0.22, 1.05, 12, 24), armorMat, -1.25, 1.75, 0.18, -0.35, 0, 0.18);
addSmooth(figure, new THREE.CapsuleGeometry(0.22, 1.15, 12, 24), armorMat, 1.35, 2.35, 0.45, -1.05, 0, -0.32);

// Floating Smooth 3D Arcane Gyroscope & Crystalline TorusKnot Core
const coreGroup = new THREE.Group();
coreGroup.position.set(1.95, 3.15, 1.35);
figure.add(coreGroup);
const coreKnot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.38, 0.11, 96, 20), cyanGlowMat);
const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.045, 14, 48), goldMat);
const gyro2 = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.035, 14, 48), emeraldGlowMat);
gyro2.rotation.x = Math.PI / 2.3;
coreGroup.add(coreKnot, gyro1, gyro2);

// Massive Smooth 3-Ring Celestial Astrolabe Halo Behind Guardian
const haloGroup = new THREE.Group();
haloGroup.position.set(0, 3.1, -1.15);
figure.add(haloGroup);
const haloOuter = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.08, 16, 72), goldMat);
const haloMid = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.06, 16, 72), cyanGlowMat);
const haloInner = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.05, 16, 64), armorMat);
haloGroup.add(haloOuter, haloMid, haloInner);
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2;
  const gem = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), i % 2 === 0 ? cyanGlowMat : emeraldGlowMat);
  gem.position.set(Math.cos(a) * 3.4, Math.sin(a) * 3.4, 0);
  haloGroup.add(gem);
}

// 5. Soft-Glow Aurora Firefly Shader Particles
const pCount = 360;
const pPos = new Float32Array(pCount * 3);
const pPhase = new Float32Array(pCount);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 40;
  pPos[i * 3 + 1] = Math.random() * 18 - 3;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 28;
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
    uColor: { value: new THREE.Color(0x34d399) },
  },
  vertexShader: `
    attribute float aPhase;
    uniform float uTime;
    varying float vAlpha;
    void main() {
      vec3 pos = position;
      pos.y += mod(uTime * 0.4 + aPhase * 2.0, 14.0) - 7.0;
      pos.x += sin(uTime * 0.65 + aPhase) * 0.6;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = clamp(24.0 / -mv.z, 2.0, 10.0);
      vAlpha = 0.45 + 0.55 * sin(uTime * 1.9 + aPhase * 4.0);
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
scene.add(new THREE.Points(pGeo, pMat));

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

  monument.rotation.y = Math.sin(t * 0.16) * 0.25 + scrollRatio * 1.1;
  figure.position.y = -0.35 + Math.sin(t * 1.1) * 0.1;
  haloGroup.rotation.z = t * 0.16;
  coreKnot.rotation.x = t * 1.1;
  coreKnot.rotation.y = t * 1.5;
  gyro1.rotation.y = t * 1.25;
  gyro1.rotation.x = Math.sin(t * 0.7) * 0.5;
  gyro2.rotation.z = -t * 1.4;
  coreGroup.position.y = 3.15 + Math.sin(t * 1.7) * 0.18;

  camera.position.x += (normX * 1.5 - camera.position.x) * 0.045;
  camera.position.y += (3.0 + normY * 0.85 - scrollRatio * 2.6 - camera.position.y) * 0.045;
  camera.lookAt(monument.position.x * 0.48, 1.3 - scrollRatio * 1.5, 0);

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
    scene.fog.color.setHex(0xcbe8ff);
    hemiLight.color.setHex(0xe0f2fe);
    hemiLight.groundColor.setHex(0x64748b);
    sunLight.color.setHex(0xfffbeb);
    sunLight.intensity = 3.1;
    bloomPass.strength = 0.42;
    pMat.uniforms.uColor.value.setHex(0xfbbf24);
  } else {
    skyUniforms.uDayMix.value = 0.0;
    waterUniforms.uDayMix.value = 0.0;
    scene.fog.color.setHex(0x040b14);
    hemiLight.color.setHex(0x38bdf8);
    hemiLight.groundColor.setHex(0x06121e);
    sunLight.color.setHex(0xfde68a);
    sunLight.intensity = 2.5;
    bloomPass.strength = 0.65;
    pMat.uniforms.uColor.value.setHex(0x34d399);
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
