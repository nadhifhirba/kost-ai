import type { Metadata } from 'next';
import { Suspense } from 'react';
import GenerateClient from './generate-client';

export const metadata: Metadata = {
  title: 'Denah dan belanja | Betah',
  description: 'Denah berskala dan daftar belanja dari tipe ruangan, gaya, warna, dan ukuran yang kamu pilih.',
};

export default function GeneratePage() {
  return (
    <Suspense fallback={<h1 className="h1">Menggambar denah</h1>}>
      <GenerateClient />
    </Suspense>
  );
}
