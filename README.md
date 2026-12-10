# Shanmukh Vardhan — Portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS v4, Motion, and Three.js.

## Highlights
- **Morphing Infinity Preloader** (`@loading-ui/morphing-infinity`) that preloads fonts, signature `.otf`, and WebGL shaders before opening.
- **Handwritten Signature Hero** (`@componentry/signature` + `opentype.js`) with a choreographed opening sequence.
- **Interactive WebGL Koi Pond** (`three` ping-pong heightfield simulation & refraction shader) with stylized 2D koi entering after the signature finishes, schooling minnows, and dark/light water adaptation.
- **Interactive Sections**: Craft discipline cards, project feature previews (*Grama Seva* geospatial matcher & *muCHATlu* real-time chat preview) with a slide-over architecture drawer, skills explorer, scroll-driven timeline, **Personal Space** horizontal photo loop, and contact form.

## Local Development

```bash
npm install --prefix client
npm run dev
```

## Production Deployment (Vercel)
Import `shannu-vardhan-02/portfolio` on **Vercel**:
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- *(Optional)* Set `VITE_WEB3FORMS_KEY` for instant form delivery without a backend (defaults to a pre-filled `mailto:` draft otherwise).
