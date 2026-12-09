"use client";

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useMemo } from 'react';
import { Slip } from '@/components/cabinet';
import { marketplaceSearch, seedDesigns, useDesignStore } from '@/lib/store';

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const longDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

export default function DesignPage() {
  const params = useParams<{ id: string }>();
  const designs = useDesignStore((state) => state.designs);
  const design = useMemo(
    () => designs.find((d) => d.id === params.id) ?? seedDesigns.find((d) => d.id === params.id),
    [designs, params.id],
  );

  if (!design) {
    return (
      <div className="bench bench--empty">
        <div className="vacant" aria-hidden="true">
          <span className="hook__screw" />
          <span className="redtag">
            <span className="redtag__cord" />
            <span className="redtag__body">
              <span className="key__eyelet" />
              Kosong
            </span>
          </span>
        </div>
        <div className="vacant__text">
          <h1 className="slip__title">Kait ini kosong</h1>
          <p className="slip__lead">Desain ini tidak ada di papanmu.</p>
          <Link href="/" className="act">
            Kembali ke papan
          </Link>
        </div>
      </div>
    );
  }

  const total = design.products.reduce((sum, p) => sum + p.price, 0);
  const numeral = design.dimensions.replace(/\s*m$/, '').replace('x', '×');

  return (
    <div className="bench">
      <figure className="sheet">
        <img src={design.imageUrl} alt={`Denah ${design.roomType} ${design.style}, ${design.dimensions}`} width={1200} height={900} />
      </figure>

      <Slip numeral={numeral} small={numeral.length > 5}>
        <Link href="/" className="back">
          <ArrowLeft size={18} aria-hidden="true" />
          Kembali ke papan
        </Link>
        <h1 className="slip__title">
          {design.roomType} {design.style}
        </h1>
        <p className="slip__lead">Digantung {longDate.format(new Date(design.createdAt))}.</p>
        <p className="note">{design.prompt}</p>

        <ul className="receipt" aria-label="Daftar belanja">
          {design.products.map((p) => (
            <li key={p.name} className="receipt__row receipt__row--shop">
              <span>{p.name}</span>
              <span className="figure">{rupiah.format(p.price)}</span>
              <span className="shops">
                <a href={marketplaceSearch('Tokopedia', p.name)} target="_blank" rel="noreferrer">
                  Tokopedia
                </a>
                <a href={marketplaceSearch('Shopee', p.name)} target="_blank" rel="noreferrer">
                  Shopee
                </a>
              </span>
            </li>
          ))}
          <li className="receipt__row receipt__row--total">
            <span>Total estimasi</span>
            <span className="figure">{rupiah.format(total)}</span>
          </li>
        </ul>
        <p className="fine">Harga dari hasil pencarian 8 Desember 2026, bisa berubah di toko.</p>
      </Slip>
    </div>
  );
}
