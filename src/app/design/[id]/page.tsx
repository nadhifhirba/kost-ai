"use client";

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useMemo } from 'react';
import { marketplaceSearch, seedDesigns, useDesignStore } from '@/lib/store';

const formatter = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

export default function DesignDetailPage() {
  const params = useParams<{ id: string }>();
  const designs = useDesignStore((state) => state.designs);
  const design = useMemo(
    () => designs.find((item) => item.id === params.id) ?? seedDesigns.find((item) => item.id === params.id),
    [designs, params.id],
  );

  if (!design) {
    return (
      <section className="cabinet on-wood" aria-labelledby="missing-title" style={{ borderLeft: 0, borderRight: 0 }}>
        <div className="page" style={{ padding: 0 }}>
          <div className="notice" style={{ paddingBottom: 0 }}>
            <h1 id="missing-title" className="display h-page">Kait ini kosong</h1>
            <p className="lead">
              Desain tidak ditemukan. Coba buka desain dari papan kunci, atau buat konsep baru dari halaman utama.
            </p>
            <div className="button-row">
              <Link href="/" className="button">Kembali ke papan kunci</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const total = design.products.reduce((sum, product) => sum + product.price, 0);

  return (
    <section className="cabinet on-wood" aria-labelledby="design-title" style={{ borderLeft: 0, borderRight: 0 }}>
      <div className="page" style={{ padding: 0 }}>
        <div style={{ marginBottom: 32 }}>
          <Link href="/" className="back-link">
            <ArrowLeft size={18} aria-hidden="true" />
            Kembali ke papan kunci
          </Link>
        </div>

        <div className="split">
          <div className="board-block" style={{ alignContent: 'start' }}>
            <h1 id="design-title" className="display h-page" style={{ fontSize: 'clamp(2.25rem, 5vw, 4.25rem)' }}>
              {design.roomType} {design.style}
            </h1>
            <p className="label" style={{ color: 'var(--brass-bright)' }}>
              {design.dimensions}, {design.style}, dibuat {new Date(design.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>

            <div>
              <img src={design.imageUrl} alt={`${design.roomType} ${design.style}`} className="plan-image" />
              <p className="caption">Gambar ilustrasi simulasi, bukan foto ruangan sungguhan.</p>
            </div>

            <div>
              <h2 className="display h-section" style={{ marginBottom: 8 }}>Prompt desain</h2>
              <p className="prompt">{design.prompt}</p>
            </div>
          </div>

          <div>
            <div className="rail">
              <h2 className="display h-section rail-label" style={{ color: 'var(--cream)' }}>Produk rekomendasi</h2>
              <p className="prompt">Semua tombol mengarah ke pencarian marketplace agar mudah dibandingkan.</p>
              <ul className="products" style={{ marginTop: 16 }}>
                {design.products.map((product) => {
                  const tokoUrl = marketplaceSearch('Tokopedia', product.name);
                  const shopeeUrl = marketplaceSearch('Shopee', product.name);
                  return (
                    <li key={product.name}>
                      <article className="ptag">
                        <span className="ptag__shop">{product.shop}</span>
                        <h3 className="ptag__name">{product.name}</h3>
                        <span className="ptag__price rupiah">{formatter.format(product.price)}</span>
                        <div className="button-row">
                          <a className="button" href={tokoUrl} target="_blank" rel="noreferrer">
                            Tokopedia
                          </a>
                          <a className="button button--line" href={shopeeUrl} target="_blank" rel="noreferrer">
                            Shopee
                          </a>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="total">
              <span className="label" style={{ color: 'var(--cream-dim)' }}>Total estimasi</span>
              <span className="rupiah">{formatter.format(total)}</span>
            </div>
            <p className="fineprint">
              Paket ini dirancang untuk ruang kecil: satu item utama dan penyimpanan hemat tempat
              supaya ruangan terasa lebih lega.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
