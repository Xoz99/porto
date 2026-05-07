# Andrian Adi Wahyono — Portfolio (Next.js)

Next.js (App Router + TypeScript) version of the portfolio.

## Setup

```bash
cd nextjs
npm install
npm run dev
```

Lalu buka http://localhost:3000

## Build production

```bash
npm run build
npm start
```

## Struktur

- `app/layout.tsx` — root layout (font Google + metadata)
- `app/page.tsx` — composes all sections
- `app/globals.css` — semua styling (port 1:1 dari index.html)
- `components/` — Nav, Hero, About, Experience, Education, Skills, Projects, Contact, Footer
- `components/RevealObserver.tsx` — client component buat scroll reveal (IntersectionObserver)
- `public/NUSAMESH.PNG` — logo Nusa Mesh
