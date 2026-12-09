import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Archivo_Narrow, Big_Shoulders_Stencil } from 'next/font/google';
import { SiteNav } from '@/components/site-nav';
import './globals.css';

const stencil = Big_Shoulders_Stencil({
  subsets: ['latin'],
  variable: '--font-stencil',
  display: 'swap',
});

const narrow = Archivo_Narrow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-narrow',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gantungan: konsep interior kamar kos',
  description: 'Pilih kunci kamar, gaya, warna, dan ukuran. Dapat denah berskala dan daftar belanja yang muat di kamar kos.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4a1f14',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${stencil.variable} ${narrow.variable}`}>
        <a href="#content" className="skip-link">
          Langsung ke konten utama
        </a>
        <header className="site-header">
          <div className="site-header__inner">
            <Link href="/" className="wordmark" aria-label="Gantungan, kembali ke papan kunci">
              <svg className="wordmark__ring" viewBox="0 0 28 40" width="22" height="32" aria-hidden="true">
                <circle cx="14" cy="9" r="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
                <path d="M7 19h14l5 6v13H2V25z" fill="currentColor" />
                <circle cx="14" cy="27" r="3.2" fill="var(--wood-deep)" />
              </svg>
              <span className="wordmark__text">Gantungan</span>
            </Link>
            <SiteNav />
          </div>
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
