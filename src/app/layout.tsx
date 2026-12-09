import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Archivo_Narrow, Big_Shoulders_Stencil } from 'next/font/google';
import { CabinetHeader, Dock } from '@/components/cabinet';
import './globals.css';

const stencil = Big_Shoulders_Stencil({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-stencil',
  display: 'swap',
});

const narrow = Archivo_Narrow({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-narrow',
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
      <body className={`${stencil.variable} ${narrow.variable}`}>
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
