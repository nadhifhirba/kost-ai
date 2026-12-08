import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Big_Shoulders_Stencil, IBM_Plex_Sans } from 'next/font/google';
import { SiteNav } from '@/components/site-nav';
import './globals.css';

const stencil = Big_Shoulders_Stencil({
  subsets: ['latin'],
  variable: '--font-stencil',
  display: 'swap',
});

const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kost AI: Konsep Interior Kos',
  description: 'Pilih tipe ruangan, gaya, dan warna. Dapatkan konsep interior kos plus daftar produk yang cocok.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#3b2818',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${stencil.variable} ${plex.variable}`}>
        <a href="#content" className="skip-link">
          Langsung ke konten utama
        </a>
        <header className="site-header">
          <div className="site-header__inner">
            <Link href="/" className="wordmark">
              Kost AI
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
