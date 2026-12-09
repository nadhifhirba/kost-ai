import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Archivo } from 'next/font/google';
import { CabinetHeader, Dock } from '@/components/cabinet';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-text',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gantungan: konsep interior kamar kos',
  description: 'Ambil kunci ruangan, pilih gaya, warna, dan ukuran. Dapat denah berskala dan daftar belanja yang muat di kamar kos.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4a1f14',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${archivo.variable}`}>
        <a href="#content" className="skip-link">
          Langsung ke papan
        </a>
        <div className="cabinet">
          <CabinetHeader />
          <main id="content" tabIndex={-1} className="cabinet__body">
            {children}
          </main>
          <Dock />
        </div>
      </body>
    </html>
  );
}
