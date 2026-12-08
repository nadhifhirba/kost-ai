"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { buildGeneratedDesign, useDesignStore } from '@/lib/store';

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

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
    <>
      <section className="cabinet on-wood" aria-labelledby="gen-title" style={{ borderLeft: 0, borderRight: 0 }}>
        <div className="page" style={{ padding: 0 }}>
          <div style={{ marginBottom: 32 }}>
            <Link href="/" className="back-link">
              <ArrowLeft size={18} aria-hidden="true" />
              Kembali ke papan kunci
            </Link>
          </div>

          <div className="split">
            <div className="board-block" style={{ alignContent: 'start' }}>
              <h1 id="gen-title" className="display h-page" style={{ fontSize: 'clamp(2.25rem, 5vw, 4.25rem)' }}>
                {input.roomType} {input.style}, {input.dimensions} m
              </h1>
              <p className="lead">
                Halaman ini tidak memanggil model gambar. Yang kamu lihat adalah pratinjau komposisi ruang, plus daftar
                produk yang cocok dengan ukuran dan gaya yang dipilih.
              </p>

              <ol className="steps">
                <li className="step">
                  <div className="step__head">
                    <strong>1. Membaca ukuran ruang</strong>
                    <span className="step__state">{processing ? 'Berjalan' : 'Selesai'}</span>
                  </div>
                  <div className="scan" data-idle={processing ? 'false' : 'true'} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </li>
                <li className="step">
                  <div className="step__head">
                    <strong>2. Menyusun komposisi</strong>
                    <span className="step__state rupiah">{progress}%</span>
                  </div>
                  <div
                    className="meter"
                    role="progressbar"
                    aria-label="Progres penyusunan konsep"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                  >
                    <div className="meter__fill" style={{ transform: `scaleX(${progress / 100})` }} />
                  </div>
                </li>
                <li className="step">
                  <div className="step__head">
                    <strong>3. Prompt yang dipakai</strong>
                    <span className="step__state">Otomatis dari pilihanmu</span>
                  </div>
                  <p className="prompt">{generated.prompt}</p>
                </li>
              </ol>

              <div className="button-row">
                <button className="button" type="button" onClick={saveDesign}>
                  <Check size={18} aria-hidden="true" />
                  Simpan desain
                </button>
                <Link href={`/design/${generated.id}`} className="button button--line">
                  Buka detail
                </Link>
              </div>
            </div>

            <div>
              <div className="plan" role="img" aria-label={`Pratinjau denah ${input.roomType} ${input.style}`}>
                <span className="plan__block plan__block--line" style={{ inset: '12% 14% 14% 12%' }} />
                <span className="plan__block plan__block--wood" style={{ inset: '20% 58% 28% 16%' }} />
                <span className="plan__block plan__block--brass" style={{ inset: '56% 18% 20% 46%' }} />
                <span className="plan__block plan__block--wood" style={{ inset: '18% 20% 62% 56%' }} />
                <span className="plan__block plan__block--red" style={{ inset: "62% 74% 24% 20%" }} />
                <span className="plan__room">{input.roomType}</span>
              </div>
              <div className="plan__note">
                  <strong>{input.dimensions} m, {input.style}, {input.color}</strong>
                  <span>Fokus pada sirkulasi, penyimpanan vertikal, dan akses mudah ke barang harian.</span>
                </div>

              <div className="rail" style={{ marginTop: 32 }}>
                <p className="label rail-label"><span>Produk yang cocok</span></p>
                <ul className="products products--3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
                  {generated.products.map((product) => (
                    <li key={product.name}>
                      <div className="ptag">
                        <span className="ptag__shop">{product.shop}</span>
                        <span className="ptag__name">{product.name}</span>
                        <span className="ptag__price rupiah">{rupiah.format(product.price)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
