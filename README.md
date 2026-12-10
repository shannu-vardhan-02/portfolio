# Shanmukh Vardhan — Portfolio

Personal full-stack portfolio built with the **MERN** stack (MongoDB, Express, React, Node.js), TypeScript, Tailwind CSS v4, Framer Motion, and Three.js.

## Features
- **Morphing Infinity Preloader** (`@loading-ui/morphing-infinity`) that preloads fonts, signature `.otf`, and WebGL shaders before opening.
- **Handwritten Signature Hero** (`@componentry/signature` + `opentype.js`) with a choreographed entrance.
- **Interactive WebGL Koi Pond** (`three` ping-pong heightfield simulation & refraction shader) with stylized 2D koi, schooling minnows, dark/light water adaptation, and pause/resume controls.
- **Interactive Showcase**: Craft discipline cards, project feature previews (*Grama Seva* geospatial matcher & *muCHATlu* real-time chat preview) with an architecture slide-over drawer, skills explorer, scroll-driven timeline, **Personal Space** horizontal photo loop, and a full-stack contact form (`POST /api/contact`).

## Local Development

```bash
# 1. Install dependencies
npm install
npm install --prefix client
npm install --prefix server

# 2. Configure environment variables
# Copy server/.env.example -> server/.env and set MONGO_URI (optional for local preview)

# 3. Run client (5173) and server (5000) concurrently
npm run dev
```

## Production Deployment
- **Frontend (`client/`)**: Deploy on **Vercel** with Root Directory `client` and set `VITE_API_URL` to your deployed backend URL.
- **Backend (`server/`)**: Deploy on **Render** with Root Directory `server`, Start Command `npm start`, and `MONGO_URI` pointing to **MongoDB Atlas**.
