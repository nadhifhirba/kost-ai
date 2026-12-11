"use client";

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Facts, ItemList, PlanSheet, TotalBar } from '@/components/shell';
import { colorHex, seedDesigns, useDesignStore } from '@/lib/store';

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
      <section className="empty">
        <h1 className="h1 h1--page">Denah ini tidak ada</h1>
        <p className="lead lead--page">Mungkin sudah dihapus dari daftar tersimpan.</p>
        <Link href="/" className="cta cta--ink">
          Kembali ke atur kamar
        </Link>
      </section>
    );
  }

  const total = design.products.reduce((sum, p) => sum + p.price, 0);

  const release = () => {
    removeDesign(design.id);
    router.push('/');
  };

  return (
    <>
      <div className="pagehead">
        <div>
          <Link href="/" className="back">
            <ArrowLeft size={18} aria-hidden="true" />
            Kembali ke atur kamar
          </Link>
          <h1 className="h1 h1--page">
            {design.roomType} {design.style}
          </h1>
          <p className="lead lead--page">
            {design.dimensions}. Disimpan {longDate.format(new Date(design.createdAt))}.
          </p>
        </div>
      </div>

      <div className="split">
        <div className="split__plan">
          <PlanSheet drawing={design.drawing} plan={design.plan} size={design.planSize} style={design.style} accentName={design.color} accentHex={colorHex(design.color)} />
          <Facts plan={design.plan} size={design.planSize} accentName={design.color} />
        </div>
        <div className="split__list">
          <h2 className="h2 h2--row">
            Yang perlu kamu beli <small>{design.products.length} barang</small>
          </h2>
          <ItemList
            label="Daftar belanja"
            rows={design.products.map((p) => ({
              n: p.ref ?? 0,
              name: p.name,
              img: p.img ?? '/products/meja.webp',
              color: p.color ?? '#E7BBA6',
              shop: p.shop,
              price: p.price,
              accent: p.accent ? colorHex(design.color) : undefined,
              href: p.affiliateUrl,
              linkLabel: `Cari ${p.name} di ${p.shop}`,
            }))}
          />
          <TotalBar label="Total perkiraan" total={total}>
            {confirming ? null : (
              <button type="button" className="cta cta--line" onClick={() => setConfirming(true)}>
                <Trash2 size={18} aria-hidden="true" />
                Hapus denah ini
              </button>
            )}
          </TotalBar>
          <p className="fine">Harga perkiraan per 10 Desember 2026. Tautan membuka pencarian toko, cek harga akhir di sana.</p>
          {confirming ? (
            <div className="confirm" role="alertdialog" aria-labelledby="confirm-title">
              <p id="confirm-title" className="confirm__text">
                Hapus {design.roomType} {design.style} dari daftar tersimpan? Denah dan daftar belanjanya ikut hilang.
              </p>
              <div className="confirm__row">
                <button type="button" className="cta cta--clay" onClick={release}>
                  <Trash2 size={18} aria-hidden="true" />
                  Ya, hapus
                </button>
                <button type="button" className="cta cta--line" onClick={() => setConfirming(false)}>
                  Batal
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
