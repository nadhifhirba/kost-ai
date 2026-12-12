"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import type { Route } from 'next';
import { useMemo, useRef, useState } from 'react';
import { Facts, ItemList, PlanSheet, TotalBar, useStoreReady } from '@/components/shell';
import { buildGeneratedDesign, colorHex, defaultColor, seedDesigns, useDesignStore, withExtras, type Design } from '@/lib/store';

const baseNames = (d: Pick<Design, 'products'>) =>
  d.products
    .filter((p) => !p.extra)
    .map((p) => p.name)
    .join('|');

export default function GenerateClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const addDesign = useDesignStore((state) => state.addDesign);
  const extras = useDesignStore((state) => state.extras);
  const clearExtras = useDesignStore((state) => state.clearExtras);
  const designs = useDesignStore((state) => state.designs);
  const ready = useStoreReady();
  const [savedId, setSavedId] = useState<string | null>(null);
  const saving = useRef(false);

  const queryKey = searchParams.toString();
  const input = useMemo(
    () => ({
      roomType: searchParams.get('roomType') ?? searchParams.get('room') ?? 'Kamar Tidur',
      dimensions: searchParams.get('dimensions') ?? searchParams.get('dim') ?? '3x3',
      style: searchParams.get('style') ?? 'Japandi',
      color: searchParams.get('color') ?? defaultColor,
    }),
    [queryKey],
  );

  const generated = useMemo(() => buildGeneratedDesign(input), [queryKey]);
  const products = useMemo(() => withExtras(generated.products, extras), [generated.products, extras]);
  const total = products.reduce((sum, p) => sum + p.price, 0);
  const drawing = generated.drawing;
  const match = useMemo(() => {
    if (savedId) return designs.find((d) => d.id === savedId);
    const key = baseNames(generated);
    return designs.find(
      (d) =>
        !seedDesigns.some((seedDesign) => seedDesign.id === d.id) &&
        d.roomType === generated.roomType &&
        d.style === generated.style &&
        d.dimensions === generated.dimensions &&
        d.color === generated.color &&
        baseNames(d) === key,
    );
  }, [designs, generated, savedId]);
  const saved = Boolean(savedId || match);

  const save = () => {
    if (saving.current || saved) return;
    saving.current = true;
    addDesign({ ...generated, products });
    setSavedId(generated.id);
    clearExtras();
    router.push(`/design/${generated.id}`);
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
            {input.roomType} {input.style}
          </h1>
          <p className="lead lead--page">
            {generated.dimensions}. Denah dan daftar belanja sudah siap.
          </p>
        </div>
      </div>

      <div className="split">
        <div className="split__plan">
          <PlanSheet drawing={drawing} plan={generated.plan} size={generated.planSize} style={input.style} accentName={input.color} accentHex={colorHex(input.color)} />
          <Facts plan={generated.plan} size={generated.planSize} accentName={input.color} />
        </div>
        <div className="split__list">
          <h2 className="h2 h2--row">
            Daftar belanja <small>{products.length} barang</small>
          </h2>
          <ItemList
            label="Daftar belanja"
            rows={products.map((p) => ({
              n: p.ref ?? 0,
              name: p.name,
              img: p.img ?? '/products/meja.svg',
              color: p.color ?? '#E7BBA6',
              shop: p.shop,
              price: p.price,
              note: p.extra ? 'Dari halaman Perabot. Tidak digambar di denah.' : undefined,
              accent: p.accent ? colorHex(input.color) : undefined,
              href: p.affiliateUrl,
              linkLabel: `Cari ${p.name} di ${p.shop}`,
            }))}
          />
          <TotalBar label="Total perkiraan" total={total}>
            {saved && match ? (
              <Link href={`/design/${match.id}` as Route} className="cta cta--line" aria-label="Tersimpan, buka denahnya">
                <Check size={20} aria-hidden="true" />
                Tersimpan
              </Link>
            ) : (
              <button type="button" className="cta cta--butter" onClick={save} disabled={!ready || saved}>
                <Check size={20} aria-hidden="true" />
                {saved ? 'Tersimpan' : 'Simpan denah ini'}
              </button>
            )}
          </TotalBar>
          <p className="fine">
            {saved && match && !savedId
              ? 'Denah dengan pilihan yang sama sudah ada di daftar tersimpan. Tekan Tersimpan untuk membukanya dan menyusun cicilan.'
              : 'Harga perkiraan per 10 Desember 2026. Tautan membuka pencarian toko, cek harga akhir di sana. Simpan denah untuk menyusun cicilan belanja per bulan.'}
          </p>
        </div>
      </div>
    </>
  );
}
