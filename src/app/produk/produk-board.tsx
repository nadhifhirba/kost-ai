"use client";

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import { Tile, rupiah } from '@/components/shell';
import { catalog, marketplaceSearch, useDesignStore } from '@/lib/store';

export default function ProdukBoard() {
  const extras = useDesignStore((s) => s.extras);
  const toggleExtra = useDesignStore((s) => s.toggleExtra);
  const lastQuery = useDesignStore((s) => s.lastQuery);
  const planHref = `/generate?${lastQuery || 'room=Kamar%20Tidur&dim=3x3&style=Japandi&color=Pasir'}` as Route;
  const added = catalog.filter((p) => extras.includes(p.name));
  const sum = added.reduce((total, p) => total + p.price, 0);

  return (
    <>
      <div className="pagehead">
        <div>
          <h1 className="h1 h1--page">Perabot yang muat di kamar kos</h1>
          <p className="lead lead--page">Enam pilihan hemat tempat. Harga perkiraan per 10 Desember 2026, tautan membuka pencarian toko.</p>
        </div>
      </div>

      <div className="addbar" aria-live="polite">
        {added.length ? (
          <>
            <p className="addbar__text">
              <b>{added.length} barang</b> masuk ke daftar belanja denahmu, tambah {rupiah(sum)}.
            </p>
            <Link href={planHref} className="cta cta--ink">
              Lihat di denah
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </>
        ) : (
          <p className="addbar__text">Tekan Tambah ke denah, barangnya ikut di daftar belanja dan total denah berikutnya.</p>
        )}
      </div>

      <ul className="grid">
        {catalog.map((p) => {
          const inPlan = extras.includes(p.name);
          return (
            <li key={p.name} className="product">
              <div className="product__head">
                <Tile src={`/products/${p.img}.svg`} color="var(--sheet)" alt={p.name} size="lg" />
                <h2 className="product__name">{p.name}</h2>
              </div>
              <div className="product__body">
                <p className="product__note">{p.note}</p>
                <b className="price price--xl">{rupiah(p.price)}</b>
                <button
                  type="button"
                  className={inPlan ? 'cta cta--line product__add' : 'cta cta--ink product__add'}
                  aria-pressed={inPlan}
                  onClick={() => toggleExtra(p.name)}
                >
                  {inPlan ? <Check size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
                  {inPlan ? 'Ada di denah, keluarkan' : 'Tambah ke denah'}
                </button>
                <div className="product__shops">
                  <a
                    className="ghost"
                    href={marketplaceSearch('Tokopedia', p.query)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Cari ${p.name} di Tokopedia, buka di tab baru`}
                  >
                    <span className="verb">Cari di </span>Tokopedia
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <a className="ghost" href={marketplaceSearch('Shopee', p.query)} target="_blank" rel="noreferrer" aria-label={`Cari ${p.name} di Shopee, buka di tab baru`}>
                    <span className="verb">Cari di </span>Shopee
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
