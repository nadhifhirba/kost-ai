"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Play } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { buildGeneratedDesign, useDesignStore } from '@/lib/store';

export default function GenerateClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const addDesign = useDesignStore((state) => state.addDesign);
  const [processing, setProcessing] = useState(true);
  const [progress, setProgress] = useState(12);

  const queryKey = searchParams.toString();
  const input = useMemo(
    () => ({
      roomType: searchParams.get('roomType') ?? searchParams.get('room') ?? 'Kamar Tidur',
      dimensions: searchParams.get('dimensions') ?? searchParams.get('dim') ?? '3x3',
      style: searchParams.get('style') ?? 'Japandi',
      color: searchParams.get('color') ?? 'Netral hangat',
    }),
    [queryKey],
  );

  const generated = useMemo(() => buildGeneratedDesign(input), [queryKey]);

  useEffect(() => {
    setProcessing(true);
    setProgress(12);

    const timer = window.setTimeout(() => {
      setProcessing(false);
      setProgress(100);
    }, 1800);

    const progressTicker = window.setInterval(() => {
      setProgress((value) => Math.min(92, value + 14));
    }, 220);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(progressTicker);
    };
  }, [generated.id]);

  const saveDesign = () => {
    addDesign(generated);
    router.push(`/design/${generated.id}`);
  };

  return (
    <main className="shell" style={{ padding: '40px 0 32px' }}>
      <div className="button-row" style={{ marginBottom: 18 }}>
        <Link href="/" className="pill">
          <ArrowLeft size={14} aria-hidden="true" />
          Kembali ke generator
        </Link>
        <span className="tag">Simulasi rendering</span>
      </div>

      <section className="grid-2">
        <div className="panel" style={{ padding: 24 }}>
          <span className="kicker">Sedang menyusun konsep</span>
          <h2 className="h1" style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginTop: 10 }}>
            Layout compact untuk {input.roomType.toLowerCase()} gaya {input.style.toLowerCase()}.
          </h2>
          <p className="lead" style={{ marginTop: 12 }}>
            Halaman ini tidak memanggil model gambar. Yang kamu lihat adalah pratinjau CSS dari
            komposisi ruang, plus daftar produk yang cocok dengan ukuran dan gaya yang dipilih.
          </p>

          <div className="timeline" style={{ marginTop: 22 }}>
            <div className="timeline-item">
              <div className="row" style={{ marginBottom: 8 }}>
                <strong>Langkah 1 — membaca ukuran ruang</strong>
                <span className="muted">{processing ? 'berjalan' : 'selesai'}</span>
              </div>
              <div className="loading-bars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="timeline-item">
              <div className="row" style={{ marginBottom: 10 }}>
                <strong>Langkah 2 — menyusun komposisi</strong>
                <span className="tag">{progress}%</span>
              </div>
              <div
                role="progressbar"
                aria-label="Progres penyusunan konsep"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                style={{ height: 10, borderRadius: 999, background: 'rgba(92,64,51,.08)', overflow: 'hidden' }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${progress}%`,
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, rgba(156,175,136,.85), rgba(110,139,94,1))',
                    transition: 'width 220ms ease',
                  }}
                />
              </div>
            </div>
            <div className="timeline-item">
              <div className="row" style={{ marginBottom: 8 }}>
                <strong>Prompt yang dipakai</strong>
                <span className="muted">otomatis dari pilihanmu</span>
              </div>
              <p className="card-copy">{generated.prompt}</p>
            </div>
          </div>

          <div className="button-row" style={{ marginTop: 18 }}>
            <button className="button" type="button" onClick={saveDesign}>
              <CheckCircle2 size={18} aria-hidden="true" />
              Simpan desain
            </button>
            <Link href={`/design/${generated.id}`} className="button button-ghost">
              Buka detail
              <Play size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="panel" style={{ padding: 24 }}>
          <div className="row" style={{ marginBottom: 18 }}>
            <span className="badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v4" />
                <path d="M12 17v4" />
                <path d="M4.9 4.9 7.8 7.8" />
                <path d="M16.2 16.2l2.9 2.9" />
                <path d="M3 12h4" />
                <path d="M17 12h4" />
                <path d="M4.9 19.1 7.8 16.2" />
                <path d="M16.2 7.8l2.9-2.9" />
              </svg>
              Pratinjau konsep
            </span>
            <span className="tag">{generated.style}</span>
          </div>

          <div className="room-mock">
            <div className="room-grid" />
            <div className="room-layer" style={{ inset: '12% 14% 14% 12%', background: 'linear-gradient(180deg, rgba(156,175,136,.30), rgba(156,175,136,.10))' }} />
            <div className="room-layer" style={{ inset: '20% 58% 28% 56%', background: 'linear-gradient(180deg, rgba(92,64,51,.18), rgba(92,64,51,.06))' }} />
            <div className="room-layer" style={{ inset: '54% 12% 18% 38%', background: 'linear-gradient(180deg, rgba(196,181,165,.42), rgba(196,181,165,.16))' }} />
            <div className="room-layer" style={{ inset: '50% 64% 26% 18%', background: 'linear-gradient(180deg, rgba(255,255,255,.55), rgba(255,255,255,.18))' }} />
            <div className="room-layer" style={{ inset: '12% 20% auto auto', width: 84, height: 84, borderRadius: 999, background: 'radial-gradient(circle, rgba(255,255,255,.85), rgba(255,255,255,.2))' }} />
            <div style={{ position: 'absolute', inset: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div className="button-row" style={{ justifyContent: 'space-between' }}>
                <span className="tag">Pratinjau ruang</span>
                <span className="badge">{input.roomType}</span>
              </div>
              <div className="panel-soft" style={{ padding: 14, maxWidth: 340 }}>
                <div className="muted" style={{ marginBottom: 6 }}>Catatan layout</div>
                <strong>{input.dimensions} · {input.style} · {input.color}</strong>
                <p className="card-copy" style={{ marginTop: 8 }}>
                  Fokus pada sirkulasi, penyimpanan vertikal, dan akses mudah ke barang harian di ruang sempit.
                </p>
              </div>
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: 18 }}>
            {generated.products.map((product) => (
              <div className="timeline-item" key={product.name}>
                <div className="muted" style={{ marginBottom: 6 }}>{product.shop}</div>
                <strong>{product.name}</strong>
                <div className="price" style={{ marginTop: 8 }}>
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
