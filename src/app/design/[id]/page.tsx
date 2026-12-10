"use client";

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Facts, PlanSheet, VacantTag, Slip } from '@/components/cabinet';
import { seedDesigns, useDesignStore } from '@/lib/store';

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const longDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });

export default function DesignPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const designs = useDesignStore((state) => state.designs);
  const removeDesign = useDesignStore((state) => state.removeDesign);
  const [confirming, setConfirming] = useState(false);
  const design = useMemo(
    () => designs.find((d) => d.id === params.id) ?? seedDesigns.find((d) => d.id === params.id),
    [designs, params.id],
  );

  if (!design) {
    return (
      <div className="bench bench--empty">
        <div className="vacant" aria-hidden="true">
          <span className="hook__screw" />
          <VacantTag label="Kosong" />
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

  const release = () => {
    removeDesign(design.id);
    router.push('/');
  };

  return (
    <div className="bench bench--flip">
      <div className="stack">
        <PlanSheet drawing={design.drawing} plan={design.plan} size={design.planSize} linkRows />
        <Facts plan={design.plan} size={design.planSize} accentName={design.color} />
      </div>

      <Slip>
        <Link href="/" className="back">
          <ArrowLeft size={18} aria-hidden="true" />
          Kembali ke papan
        </Link>
        <h1 className="slip__title">
          {design.roomType} {design.style}
        </h1>
        <p className="slip__lead">
          {design.dimensions}. Digantung {longDate.format(new Date(design.createdAt))}.
        </p>

        <ul className="receipt" aria-label="Daftar belanja">
          {design.products.map((p) => (
            <li key={p.name} id={`item-${p.ref}`} className="receipt__row receipt__row--shop">
              <span className="receipt__name">
                {p.ref ? <span className="legend__n">{p.ref}</span> : null}
                {p.name}
              </span>
              <span className="figure">{rupiah.format(p.price)}</span>
              <a className="shop" href={p.affiliateUrl} target="_blank" rel="noreferrer" aria-label={`Cari ${p.name} di ${p.shop}`}>
                Cari {p.name.replace(/\s*\d.*$/, '')} di {p.shop}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
          <li className="receipt__row receipt__row--total">
            <span>Total perkiraan</span>
            <span className="figure">{rupiah.format(total)}</span>
          </li>
        </ul>
        <p className="fine">Harga perkiraan per 10 Desember 2026. Tautan membuka pencarian toko, cek harga akhir di sana.</p>
        {confirming ? (
          <div className="confirm" role="alertdialog" aria-labelledby="confirm-title">
            <p id="confirm-title" className="confirm__text">
              Lepas {design.roomType} {design.style} dari papan? Denah dan daftar belanjanya hilang dari Tersimpan.
            </p>
            <div className="confirm__row">
              <button type="button" className="act act--danger" onClick={release}>
                <Trash2 size={18} aria-hidden="true" />
                Ya, lepas
              </button>
              <button type="button" className="act act--line" onClick={() => setConfirming(false)}>
                Batal
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="act act--danger-line" onClick={() => setConfirming(true)}>
            <Trash2 size={18} aria-hidden="true" />
            Lepas dari papan
          </button>
        )}
      </Slip>
    </div>
  );
}
