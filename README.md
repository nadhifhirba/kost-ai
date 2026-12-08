# Kost AI

Papan kunci untuk merancang interior kos: ambil satu kunci ruangan, pilih gaya, warna dan ukuran, lalu lihat konsep plus produk yang muat.

![Papan kunci Kost AI](public/readme/hero.png)

## What it does

- Home is a key cabinet: each room type hangs on its own hook, with style, colour and size chosen on tags below.
- `/generate` shows a flat plan preview, a timed progress simulation and the generated prompt.
- `/design/[id]` keeps a saved concept with its product list and Tokopedia/Shopee search links.
- `/inspirasi` holds eight ready-made layout references; `/produk` lists stand-alone furniture picks.

There is no image model behind it. The plan preview and the saved-concept illustration are generated
locally in `src/lib/store.ts`, progress is a timer, and saved designs live in a Zustand store that resets on reload.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production check: `npm run build && npm start`.

Stack: Next.js 16, React 19, Tailwind 4 (base only), Zustand, lucide-react. Fonts: Big Shoulders Stencil and IBM Plex Sans.
