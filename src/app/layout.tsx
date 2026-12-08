import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit', display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kost AI — Konsep Interior Kos',
  description: 'Pilih tipe ruangan, gaya, dan warna. Dapatkan konsep interior kos plus daftar produk yang cocok.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFDF9',
};

const navItems = [
  { href: '/', label: 'Beranda' },
  { href: '/generate', label: 'Generate' },
  { href: '/inspirasi', label: 'Inspirasi' },
  { href: '/produk', label: 'Produk' },
] as const;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={outfit.variable}>
        <a href="#content" className="skip-link">
          Langsung ke konten utama
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14" />
            <path d="m5 12 7 7 7-7" />
          </svg>
        </a>
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8E3DA] bg-white px-4 py-3 shadow-sm sm:px-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9CAF88] text-white" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20V9.5L12 4l8 5.5V20" />
                  <path d="M9.5 20v-6h5v6" />
                </svg>
              </span>
              <span>
                <h1 className="app-title text-[#2D2A26]" style={{ fontFamily: 'var(--font-outfit)' }}>
                  Kost<span style={{ color: '#4F6B43' }}>AI</span>
                </h1>
                <p className="text-[10px] text-[#7A7268]">Konsep interior kos</p>
              </span>
            </Link>
            <nav aria-label="Navigasi utama" className="flex w-full items-center gap-1 overflow-x-auto sm:w-auto">
              {navItems.map((item) => (
                <Link
                  key={'nav-' + item.href}
                  href={item.href}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-[#7A7268] transition-all hover:bg-[#F5F2ED] hover:text-[#2D2A26] sm:px-4"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          <main id="content" tabIndex={-1} className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
