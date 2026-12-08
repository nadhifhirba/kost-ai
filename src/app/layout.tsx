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
  title: 'Kost AI: Konsep Interior Kos',
  description: 'Pilih tipe ruangan, gaya, dan warna. Dapatkan konsep interior kos plus daftar produk yang cocok.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2a1b0f',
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
            <Link href="/" className="wordmark" aria-label="Kost AI, kembali ke papan kunci">
              <span className="wordmark__plate">Kost</span>
              <span className="wordmark__block">AI</span>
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
