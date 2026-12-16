"use client";

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Cicilan, Facts, ItemList, PlanSheet, TotalBar, useStoreReady } from '@/components/shell';
import { PLANS, planSvg } from '@/lib/plan';
import { Mark } from '@/components/logo';
import { colorHex, floorFor, installments, paletteFills, seedDesigns, useDesignStore, type Design } from '@/lib/store';

const longDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });

const kitted = (design: Design) => design.products.filter((p) => !p.extra && (p.ref ?? 0) > 0).length > PLANS[design.plan].items.length;

export default function DesignPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const designs = useDesignStore((state) => state.designs);
  const removeDesign = useDesignStore((state) => state.removeDesign);
  const budget = useDesignStore((state) => state.budget);
  const ready = useStoreReady();
  const [confirming, setConfirming] = useState(false);
  const [month, setMonth] = useState<number | null>(null);
  const design = useMemo(() => designs.find((d) => d.id === params.id) ?? seedDesigns.find((d) => d.id === params.id), [designs, params.id]);
  const plan = useMemo(() => (design ? installments(design.products, budget) : null), [design, budget]);
  const drawing = useMemo(() => {
    if (!design) return '';
    const pending = plan && month !== null ? plan.rows.filter((r) => r.month > month && r.ref > 0).map((r) => r.ref - 1) : [];
    return planSvg(design.plan, {
      style: kitted(design) ? design.style : undefined,
      floor: floorFor(design.style),
      accent: colorHex(design.color),
      size: design.planSize,
      pending,
      fills: paletteFills(design.color, design.palette),
    });
  }, [design, plan, month]);

  if (!design && !ready) {
    return <section className="empty" aria-busy="true" />;
  }

  if (!design) {
    return (
      <section className="empty">
        <Mark className="empty__mark" />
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

      <div className="split split--list-first">
        <div className="split__plan">
          <PlanSheet
            drawing={drawing}
            plan={design.plan}
            size={design.planSize}
            style={design.style}
            accentName={design.color}
            accentHex={colorHex(design.color)}
          />
          <Facts plan={design.plan} size={design.planSize} style={kitted(design) ? design.style : undefined} accentName={design.color} />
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
              img: p.img ?? '/products/meja.svg',
              color: p.color ?? '#E7BBA6',
              shop: p.shop,
              price: p.price,
              accent: p.accent ? colorHex(design.color) : undefined,
              note: p.extra ? 'Dari halaman Perabot. Tidak digambar di denah.' : undefined,
              href: p.affiliateUrl,
              linkLabel: `Cari ${p.name} di ${p.shop}`,
            }))}
          />
          <TotalBar label="Total perkiraan" total={total} />
          <p className="fine">Harga perkiraan per 10 Desember 2026. Tautan membuka pencarian toko, cek harga akhir di sana.</p>
        </div>
      </div>

      {plan ? <Cicilan rows={plan.rows} months={plan.months} month={month} onMonth={setMonth} drawing={drawing} /> : null}

      <section className="remove" aria-label="Hapus denah">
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
        ) : (
          <button type="button" className="cta cta--line" onClick={() => setConfirming(true)}>
            <Trash2 size={18} aria-hidden="true" />
            Hapus denah ini
          </button>
        )}
      </section>
    </>
  );
}
