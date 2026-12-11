# Betah

Atur kamar kos kecil: pilih ukuran, gaya dan warna, lalu lihat denah teknis dengan perabot bernomor dan daftar belanja berharga dari Tokopedia dan Shopee.

![Betah, halaman atur kamar](public/readme/hero.png)

## Fitur

- `/` mengatur ruangan, ukuran, gaya dan warna aksen, lalu menampilkan denah dan daftar belanja untuk pilihan itu.
- `/generate` menggambar denah dengan progres dan menyimpannya.
- `/design/[id]` memuat denah tersimpan, cek muat, total harga dan tautan cari di toko.
- `/inspirasi` berisi delapan tata letak siap pakai; `/produk` berisi perabot hemat tempat.

Denah dan ilustrasi dibuat lokal di `src/lib/plan.ts` dan `src/lib/store.ts`, tanpa model gambar. Denah tersimpan hidup di store Zustand dan hilang saat halaman dimuat ulang. Warna perabot di denah sama dengan warna ubin di daftar belanja.

## Jalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Cek produksi: `npm run build && npm start`.

Stack: Next.js 16, React 19, Tailwind 4 (base saja), Zustand, lucide-react. Huruf: M PLUS Rounded 1c dan IBM Plex Mono.
