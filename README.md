# SHADOW BEAST (`@ShadowbeastAS`) — 3D Minecraft Worlds, Shaders & Packs Hub

A full-stack, monochrome Black & White 3D WebGL website built for **Minecraft Java 26.3** maps, shaderpacks, and texture packs.

---

## 1. Tech Stack & Architecture

### Frontend (Static + 3D WebGL)
- **Three.js (`0.170.0`):** Studio-lit liquid-chrome `TorusKnotGeometry` (`260×48`), 3-axis gyroscopic gimbal rings, geodesic wireframe shell, procedural PMREM reflections, and circular bokeh particles.
- **GSAP + ScrollTrigger & Lenis:** Intro preloader, smooth inertial scrolling, and scroll reveals.
- **Pure Black & White Monochrome UI (`styles.css`):** Live **DARK / WHITE** theme toggle (`localStorage`), mobile-responsive layout (`390×844` verified), touch-friendly **Vanilla vs. Eclipse** shader comparison slider, filterable 21-item download vault, and dismissible **Join @ShadowbeastAS** subscribe popup.

### Backend (`server.js` — Node.js + Express)
- Serves the frontend and all 9 packaged `.zip` worlds in `downloads/maps/` from one origin.
- Persists analytics and community requests in `data/stats.json` and `data/requests.json`:
  - `GET /api/health` — Server health & uptime check.
  - `GET /api/stats?visit=1` — Returns total views, total downloads, and per-item download counts.
  - `GET /api/download/:id` — Increments download counter and serves the map `.zip`.
  - `POST /api/track/:id` — Tracks external shader/texture-pack link clicks.
  - `POST /api/request` — Saves follower map/shader requests (`handle`, `kind`, `idea`).
  - `GET /api/requests` — Lists recent follower requests.

---

## 2. Running Locally

```bash
npm install
npm start
```
Then open `http://127.0.0.1:8780/`.

---

## 3. Deploying Online for Free (GitHub + Render)

`render.yaml` is already included in the project root:

1. Push the `ShadowBeastAS-3D` folder to a **GitHub** repository (`git init`, `git add .`, `git commit -m "Initial commit"`, `git push`).
2. Sign in to **Render.com** → **New +** → **Blueprint** (or **Web Service**) and connect your GitHub repository.
3. Render automatically reads `render.yaml`:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check:** `/api/health`
4. Your full-stack 3D website, `.zip` map downloads, live download counters, and community request form go live on a public `https://...onrender.com` URL!

*(Optional alternative: **Railway** or **Koyeb** also auto-detect `package.json` and `npm start` with zero extra config.)*
