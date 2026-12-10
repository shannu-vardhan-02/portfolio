# Shanmukh Vardhan — Portfolio

Personal full-stack portfolio built with React, TypeScript, Tailwind CSS v4, Framer Motion, Three.js, and an Express API.

## Features
- **Morphing Infinity Preloader** (`@loading-ui/morphing-infinity`) that preloads fonts, signature `.otf`, and WebGL shaders before opening.
- **Handwritten Signature Hero** (`@componentry/signature` + `opentype.js`) with a choreographed entrance.
- **Interactive WebGL Koi Pond** (`three` ping-pong heightfield simulation & refraction shader) with stylized 2D koi, schooling minnows, dark/light water adaptation, and pause/resume controls.
- **Interactive Showcase**: Craft discipline cards, project feature previews (*Grama Seva* geospatial matcher & *muCHATlu* real-time chat preview) with an architecture slide-over drawer, skills explorer, scroll-driven timeline, **Personal Space** horizontal photo loop, and a contact form (`POST /api/contact`).

## Local Development

```bash
# 1. Install dependencies
npm install
npm install --prefix client
npm install --prefix server

# 2. Run client (5173) and server (5000) concurrently
npm run dev
```

## Production Deployment
- **Frontend (`client/`)**: Deploy on **Vercel** with Root Directory `client`, Build Command `npm run build`, Output Directory `dist`, and `VITE_API_URL` pointing to your backend URL.
- **Backend (`server/`)**: Deploy on **Render** with Root Directory `server` and Start Command `npm start`.
