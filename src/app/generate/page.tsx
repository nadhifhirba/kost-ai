import type { Metadata } from 'next';
import { Suspense } from 'react';
import GenerateClient from './generate-client';

export const metadata: Metadata = {
  title: 'Buat konsep | Gantungan',
  description: 'Denah berskala dan daftar belanja dari tipe ruangan, gaya, warna, dan ukuran yang kamu pilih.',
};

export default function GeneratePage() {
  return (
    <Suspense
      fallback={
        <div className="bench">
          <h1 className="slip__title">Menggambar denah</h1>
        </div>
      }
    >
      <GenerateClient />
    </Suspense>
  );
}
