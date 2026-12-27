const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8780;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const STATS_FILE = path.join(DATA_DIR, 'stats.json');
const REQUESTS_FILE = path.join(DATA_DIR, 'requests.json');
const CUSTOM_ITEMS_FILE = path.join(DATA_DIR, 'custom_items.json');
const CUSTOM_FILES_DIR = path.join(ROOT, 'downloads', 'custom');
const CUSTOM_IMAGES_DIR = path.join(ROOT, 'assets', 'custom');
const ADMIN_PIN = process.env.ADMIN_PIN || 'shadow26';

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(CUSTOM_FILES_DIR, { recursive: true });
fs.mkdirSync(CUSTOM_IMAGES_DIR, { recursive: true });

function readJson(file, fallback) {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  } catch (e) {
    console.error('JSON read error:', file, e.message);
  }
  return fallback;
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

if (!fs.existsSync(STATS_FILE)) {
  writeJson(STATS_FILE, { views: 0, downloads: {} });
}
if (!fs.existsSync(REQUESTS_FILE)) {
  writeJson(REQUESTS_FILE, []);
}
if (!fs.existsSync(CUSTOM_ITEMS_FILE)) {
  writeJson(CUSTOM_ITEMS_FILE, []);
}

function saveDataUrl(dataUrl, destBase) {
  const m = /^data:([^;]+);base64,(.+)$/i.exec(String(dataUrl || ''));
  if (!m) return null;
  const buf = Buffer.from(m[2], 'base64');
  fs.writeFileSync(destBase, buf);
  return destBase;
}

function safeSlug(str) {
  return String(str || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 64) || ('item-' + Date.now());
}

const MAPS_CATALOG = {
  'the-fallen-god': 'the-fallen-god-26.3.zip',
  'flooded-torii-sea': 'flooded-torii-sea-26.3.zip',
  'amethyst-sakura-sanctuary': 'amethyst-sakura-sanctuary-26.3.zip',
  'amethyst-astral-gorge': 'amethyst-astral-gorge-26.3.zip',
  'starlight-firefly-cloister': 'starlight-firefly-cloister-26.3.zip',
  'sunken-coral-cathedral': 'sunken-coral-cathedral-26.3.zip',
  'golden-canyon-bridge': 'golden-canyon-bridge-26.3.zip',
  'grand-storage-hall': 'grand-storage-hall-26.3.zip',
  'lush-glowberry-tunnel': 'lush-glowberry-tunnel-26.3.zip',
  'crystal-sakura-tunnel': 'crystal-sakura-tunnel-26.3.zip',
};

app.use(express.json({ limit: '60mb' }));

// Health check for Render / Railway / Uptime monitors
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'shadowbeastas-3d', uptime: Math.floor(process.uptime()) });
});

// Get live site stats (views + per-item download counts)
app.get('/api/stats', (req, res) => {
  const stats = readJson(STATS_FILE, { views: 0, downloads: {} });
  if (req.query.visit === '1') {
    stats.views = (stats.views || 0) + 1;
    writeJson(STATS_FILE, stats);
  }
  const totalDownloads = Object.values(stats.downloads || {}).reduce((a, b) => a + b, 0);
  res.json({ views: stats.views || 0, totalDownloads, downloads: stats.downloads || {} });
});

// Track & serve 26.3 map ZIP downloads
app.get('/api/download/:id', (req, res) => {
  const id = String(req.params.id || '').toLowerCase();
  const stats = readJson(STATS_FILE, { views: 0, downloads: {} });
  stats.downloads[id] = (stats.downloads[id] || 0) + 1;
  writeJson(STATS_FILE, stats);

  const zipFile = MAPS_CATALOG[id];
  if (zipFile) {
    const filePath = path.join(ROOT, 'downloads', 'maps', zipFile);
    if (fs.existsSync(filePath)) {
      return res.download(filePath, zipFile);
    }
  }
  const customItems = readJson(CUSTOM_ITEMS_FILE, []);
  const custom = customItems.find((x) => x.id === id);
  if (custom && custom.localFile) {
    const customPath = path.join(CUSTOM_FILES_DIR, custom.localFile);
    if (fs.existsSync(customPath)) {
      return res.download(customPath, custom.downloadName || custom.localFile);
    }
  }
  return res.status(404).json({ ok: false, error: 'Map archive not found' });
});

// List manually uploaded custom vault items
app.get('/api/custom-items', (req, res) => {
  const items = readJson(CUSTOM_ITEMS_FILE, []);
  res.json({ ok: true, items });
});

// Admin: Verify PIN
app.post('/api/admin/verify', (req, res) => {
  const pin = String(req.headers['x-admin-pin'] || req.body?.pin || '');
  if (pin !== ADMIN_PIN) {
    return res.status(401).json({ ok: false, error: 'Invalid admin PIN' });
  }
  res.json({ ok: true });
});

// Admin: Manually add new world / schematic / shader / pack with files & images
app.post('/api/admin/items', (req, res) => {
  const pin = String(req.headers['x-admin-pin'] || '');
  if (pin !== ADMIN_PIN) {
    return res.status(401).json({ ok: false, error: 'Invalid admin PIN' });
  }

  const title = String(req.body?.title || '').trim().slice(0, 80);
  const type = ['map', 'schematic', 'shader', 'pack'].includes(req.body?.type) ? req.body.type : 'map';
  const badge = String(req.body?.badge || '26.3 CUSTOM').trim().slice(0, 40);
  const meta = String(req.body?.meta || 'Minecraft Java 26.3').trim().slice(0, 90);
  const desc = String(req.body?.desc || '').trim().slice(0, 500);
  const cmd = String(req.body?.cmd || '').trim().slice(0, 120);
  const externalUrl = String(req.body?.externalUrl || '').trim().slice(0, 300);

  if (!title || !desc) {
    return res.status(400).json({ ok: false, error: 'Title and description are required.' });
  }

  const baseSlug = safeSlug(title);
  const items = readJson(CUSTOM_ITEMS_FILE, []);
  const slug = items.some((x) => x.id === baseSlug) || MAPS_CATALOG[baseSlug]
    ? `${baseSlug}-${Date.now().toString().slice(-4)}`
    : baseSlug;

  let imgPath = '';
  if (req.body?.imageDataUrl) {
    const ext = path.extname(String(req.body.imageName || 'preview.png')).toLowerCase() || '.png';
    const fname = `${slug}_main${ext}`;
    saveDataUrl(req.body.imageDataUrl, path.join(CUSTOM_IMAGES_DIR, fname));
    imgPath = `./assets/custom/${fname}`;
  }

  const shaderPhotos = {};
  if (req.body?.shaderPhotos && typeof req.body.shaderPhotos === 'object') {
    for (const [k, val] of Object.entries(req.body.shaderPhotos)) {
      if (val && val.dataUrl) {
        const ext = path.extname(String(val.name || 'shot.jpg')).toLowerCase() || '.jpg';
        const fname = `${slug}_${safeSlug(k)}${ext}`;
        saveDataUrl(val.dataUrl, path.join(CUSTOM_IMAGES_DIR, fname));
        shaderPhotos[k] = `./assets/custom/${fname}`;
      }
    }
  }

  let localFile = '';
  let downloadName = '';
  let url = externalUrl;
  if (req.body?.fileDataUrl) {
    const origName = path.basename(String(req.body.fileName || `${slug}.zip`));
    const ext = path.extname(origName).toLowerCase() || (type === 'schematic' ? '.schem' : '.zip');
    localFile = `${slug}${ext}`;
    downloadName = origName;
    saveDataUrl(req.body.fileDataUrl, path.join(CUSTOM_FILES_DIR, localFile));
    url = `/api/download/${slug}`;
  }

  if (!url) {
    return res.status(400).json({ ok: false, error: 'Upload a file (.zip / .schem) or provide a download URL.' });
  }

  const newItem = {
    id: slug,
    type,
    title,
    badge,
    img: imgPath || undefined,
    grad: 'linear-gradient(135deg,#18181b,#dc2626)',
    meta,
    desc,
    url,
    cmd: cmd || undefined,
    localFile: localFile || undefined,
    downloadName: downloadName || undefined,
    shaderPhotos: Object.keys(shaderPhotos).length ? shaderPhotos : undefined,
    createdAt: new Date().toISOString(),
  };

  items.unshift(newItem);
  writeJson(CUSTOM_ITEMS_FILE, items);
  res.json({ ok: true, item: newItem });
});

// Admin: Delete a manually uploaded item
app.delete('/api/admin/items/:id', (req, res) => {
  const pin = String(req.headers['x-admin-pin'] || '');
  if (pin !== ADMIN_PIN) {
    return res.status(401).json({ ok: false, error: 'Invalid admin PIN' });
  }
  const id = String(req.params.id || '');
  const items = readJson(CUSTOM_ITEMS_FILE, []);
  const target = items.find((x) => x.id === id);
  if (!target) return res.status(404).json({ ok: false, error: 'Item not found' });

  if (target.localFile) {
    const fp = path.join(CUSTOM_FILES_DIR, target.localFile);
    if (fs.existsSync(fp)) fs.unlinkSync(fp);
  }
  const next = items.filter((x) => x.id !== id);
  writeJson(CUSTOM_ITEMS_FILE, next);
  res.json({ ok: true });
});

// Track external shader/pack clicks
app.post('/api/track/:id', (req, res) => {
  const id = String(req.params.id || '').toLowerCase();
  if (!id) return res.status(400).json({ ok: false });
  const stats = readJson(STATS_FILE, { views: 0, downloads: {} });
  stats.downloads[id] = (stats.downloads[id] || 0) + 1;
  writeJson(STATS_FILE, stats);
  res.json({ ok: true, count: stats.downloads[id] });
});

// Follower Map / Shader Request submission
app.post('/api/request', (req, res) => {
  const handle = String(req.body?.handle || '').trim().slice(0, 60);
  const kind = String(req.body?.kind || 'Map Idea').trim().slice(0, 40);
  const idea = String(req.body?.idea || '').trim().slice(0, 500);
  if (!idea || idea.length < 4) {
    return res.status(400).json({ ok: false, error: 'Please enter a map or shader idea (min 4 chars).' });
  }
  const list = readJson(REQUESTS_FILE, []);
  const entry = {
    id: Date.now(),
    handle: handle || 'Anonymous',
    kind,
    idea,
    createdAt: new Date().toISOString(),
  };
  list.unshift(entry);
  writeJson(REQUESTS_FILE, list.slice(0, 200));
  res.json({ ok: true, entry });
});

// View recent follower requests (for creator)
app.get('/api/requests', (req, res) => {
  const list = readJson(REQUESTS_FILE, []);
  res.json({ ok: true, count: list.length, requests: list.slice(0, 30) });
});

// Serve static frontend files
app.use(express.static(ROOT, { extensions: ['html'] }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`ShadowBeastAS 3D server running on http://127.0.0.1:${PORT}`);
});
