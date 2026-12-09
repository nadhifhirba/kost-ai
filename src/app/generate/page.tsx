import type { Metadata } from 'next';
import { Suspense } from 'react';
import GenerateClient from './generate-client';

export const metadata: Metadata = {
  title: 'Buat konsep | Gantungan',
  description: 'Pratinjau layout ruang kecil dan daftar produk dari pilihan tipe, gaya, warna, dan ukuran kamu.',
};

export default function GeneratePage() {
  return (
    <Suspense
      fallback={
        <section className="cabinet on-wood" style={{ borderLeft: 0, borderRight: 0 }}>
          <div className="page" style={{ padding: 0 }}>
            <h1 className="display h-page">Menyiapkan pratinjau</h1>
            <p className="lead" style={{ marginTop: 16 }}>Denah kamarmu sedang digambar.</p>
          </div>
        </section>
      }
    >
      <GenerateClient />
    </Suspense>
  );
}
