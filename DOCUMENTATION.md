# SHADOW BEAST (`@ShadowbeastAS`) — Complete Website, Backend & Deployment Manual

Root folder: `C:\Users\sunny\ShadowBeastAS-3D`

See `package.json`, `server.js`, `render.yaml`, `index.html`, `styles.css`, and `app.js`.

## Quick Start (Local)
```bash
npm install
npm start
```
Open `http://127.0.0.1:8780/`.

## API Endpoints
- `GET /api/health` — Server health & uptime
- `GET /api/stats?visit=1` — Live views & download counts (`data/stats.json`)
- `GET /api/download/:id` — Serves map `.zip` & increments counter
- `POST /api/track/:id` — Tracks shader/pack link clicks
- `POST /api/request` — Saves follower map/shader request (`data/requests.json`)
- `GET /api/requests` — Lists submitted requests

## Free Cloud Deployment (GitHub + Render)
1. Push this folder to a GitHub repo (`git init && git add . && git commit -m "Deploy" && git push`).
2. In Render.com → **New +** → **Blueprint** (or **Web Service**) → select your repo.
3. Render reads `render.yaml` (`npm install` -> `npm start`, health check `/api/health`) and publishes your live HTTPS URL.
