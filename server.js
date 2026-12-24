const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8780;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const STATS_FILE = path.join(DATA_DIR, 'stats.json');
const REQUESTS_FILE = path.join(DATA_DIR, 'requests.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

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
};

app.use(express.json({ limit: '100kb' }));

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
  return res.status(404).json({ ok: false, error: 'Map archive not found' });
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
