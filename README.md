# Quantum Terra Minerals™

A cinematic, 3D storytelling website for a minerals company — built as a full multi-page experience, not just a landing page.

## What it includes

- **Cinematic 3D intro** — a staged story sequence (geological scene → mineral scene → transformation → brand reveal) with a loading screen and a WebGL fallback for devices without 3D support
- **Homepage** — hero, company introduction, capabilities, mineral collection, industries, and an enquiry section with drawer
- **About page** — story, leadership, journey timeline, values, and presence
- **Minerals** — gallery/explorer with detail pages for each mineral
- **Industries** — explorer with detail pages and a discovery gallery
- **Data-driven content** — minerals and industries content lives in typed data files (`src/data/`), separate from components

## Tech stack

- **Next.js 16** + **React 19** + **TypeScript**
- **Three.js** with **React Three Fiber** and **drei** for 3D scenes
- **GSAP** + **Framer Motion** for cinematic animation
- **Tailwind CSS 4** for styling
- Fonts: Cormorant Garamond, Montserrat, IBM Plex Mono

## Project structure

```
src/
  app/          # routes: home, about, minerals, industries
  components/   # page-wise components (intro, home, about, ...)
  data/         # minerals & industries content
  lib/          # audio, scenes, textures, WebGL helpers
  types/        # shared TypeScript types
public/         # brand, images, models, videos
scripts/        # 3D asset generation
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Notes

- The intro includes a WebGL fallback so the site still works on devices without 3D support.
- Screenshots and a live deployment link to be added.
