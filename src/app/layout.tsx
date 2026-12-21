import type { Metadata, Viewport } from 'next';
import { SwRegister } from '@/components/sw-register';
import type { ReactNode } from 'react';
import { IBM_Plex_Mono, M_PLUS_Rounded_1c } from 'next/font/google';
import { SiteHeader } from '@/components/shell';
import './globals.css';

const text = M_PLUS_Rounded_1c({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-text',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  appleWebApp: { capable: true, title: 'Betah', statusBarStyle: 'default' },
  icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }], apple: '/icons/apple-touch-icon.png' },
  title: { default: 'Isi kamar kosmu · Betah', template: '%s · Betah' },
  description: 'Pilih ukuran, gaya, dan warna. Betah menata perabot di denah berskala dan menghitung belanjaannya dari Tokopedia dan Shopee.',
};

export const viewport: Viewport = {
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F4EEE1',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" className={`${text.variable} ${mono.variable}`}>
      <body>
        <SwRegister />
        <a href="#content" className="skip-link">
          Langsung ke isi halaman
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="page">
          {children}
        </main>
      </body>
    </html>
  );
}
