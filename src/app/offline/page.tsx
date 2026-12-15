import type { Metadata } from 'next';
import { Lockup } from '@/components/logo';

export const metadata: Metadata = { title: 'Sedang offline' };

export default function OfflinePage() {
  return (
    <main className="offline-page">
      <p className="offline-brand">
        <Lockup className="offline-brand__lockup" title="Betah" />
      </p>
      <h1>Kamu sedang offline</h1>
      <p>
        Betah butuh sinyal untuk memuat data baru. Halaman yang sudah pernah kamu buka di ponsel ini masih bisa
        dilihat.
      </p>
      {/* A plain anchor, not next/link: the retry must be a full navigation so the service worker tries the
          network again, and it has to work before any client script is cached. */}
      <a className="offline-retry" href="/">
        Coba lagi
      </a>
    </main>
  );
}
