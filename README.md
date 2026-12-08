# Kost AI

A concept tool for small rented rooms (kos). Pick room type, size, style, and colour, and get a
layout preview plus a product list that actually fits a 2x2 or 3x3 room.

## What it does

- Choose room type, dimensions, style, and colour on the home screen.
- `/generate` shows a CSS room composition, a progress simulation, and the generated prompt.
- `/design/[id]` keeps a saved concept with its product list and marketplace links.
- `/produk` lists stand-alone furniture picks; `/inspirasi` holds ready-made layout references.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production check: `npm run build`.

## Status

Front end only. There is no image model behind it: the "render" is a CSS/SVG composition generated
in `src/lib/store.ts`, and the progress bar is a timed simulation, not a request. Saved designs live
in a Zustand store and reset on reload. Marketplace links open Tokopedia/Shopee search pages.

Stack: Next.js 16 (App Router), React 19, Tailwind 4, Zustand, lucide-react.
