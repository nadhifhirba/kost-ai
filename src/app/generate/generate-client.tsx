"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import type { Route } from 'next';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Facts, ItemList, PlanSheet, TotalBar, rupiah, useStoreReady } from '@/components/shell';
import { buildGeneratedDesign, colorHex, defaultColor, sameRoom, useDesignStore, withExtras } from '@/lib/store';

export default function GenerateClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const addDesign = useDesignStore((state) => state.addDesign);
  const extras = useDesignStore((state) => state.extras);
  const clearExtras = useDesignStore((state) => state.clearExtras);
  const designs = useDesignStore((state) => state.designs);
  const setLastQuery = useDesignStore((state) => state.setLastQuery);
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
      palette: (searchParams.get('palette') ?? '')
        .split(',')
        .map((name) => name.trim())
        .filter(Boolean),
    }),
    [queryKey],
  );
  const palette = input.palette;

  useEffect(() => {
    if (queryKey) setLastQuery(queryKey);
  }, [queryKey, setLastQuery]);

  const generated = useMemo(() => buildGeneratedDesign(input), [queryKey]);
  const products = useMemo(() => withExtras(generated.products, extras), [generated.products, extras]);
  const total = products.reduce((sum, p) => sum + p.price, 0);
  const drawing = generated.drawing;
  const match = useMemo(() => {
    if (savedId) return designs.find((d) => d.id === savedId);
    return designs.find((d) => sameRoom(d, generated));
  }, [designs, generated, savedId]);
  const saved = Boolean(savedId || match);
  const savedTotal = match ? match.products.reduce((sum, p) => sum + p.price, 0) : 0;
  const stale = Boolean(match && !savedId && savedTotal !== total);

  const save = () => {
    if (saving.current || saved) return;
    saving.current = true;
    addDesign({ ...generated, products });
    setSavedId(generated.id);
    clearExtras();
    router.push(`/design/${generated.id}`);
  };

  const refresh = () => {
    if (saving.current || !match) return;
    saving.current = true;
    addDesign({ ...match, products });
    setSavedId(match.id);
    clearExtras();
    router.push(`/design/${match.id}`);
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
            {palette.length ? ` Palet ${palette.join(', ').toLowerCase()}, aksen ${input.color.toLowerCase()}.` : ''}
          </p>
        </div>
      </div>

      <div className="split">
        <div className="split__plan">
          <PlanSheet drawing={drawing} plan={generated.plan} size={generated.planSize} style={input.style} accentName={input.color} accentHex={colorHex(input.color)} />
          <Facts plan={generated.plan} size={generated.planSize} style={input.style} accentName={input.color} />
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
          <TotalBar label="Total perkiraan" total={total} dock>
            {stale ? (
              <button type="button" className="cta cta--butter" onClick={refresh} disabled={!ready} aria-label="Perbarui denah yang tersimpan">
                <Check size={20} aria-hidden="true" />
                Perbarui<span className="verb"> yang tersimpan</span>
              </button>
            ) : saved && match ? (
              <>
                {!savedId ? <p className="total__dup">Denah dengan pilihan yang sama sudah ada. Buka lewat Tersimpan.</p> : null}
                <Link href={`/design/${match.id}` as Route} className="cta cta--line" aria-label="Tersimpan, buka denahnya">
                  <Check size={20} aria-hidden="true" />
                  Tersimpan
                </Link>
              </>
            ) : (
              <button type="button" className="cta cta--butter" onClick={save} disabled={!ready || saved}>
                <Check size={20} aria-hidden="true" />
                {saved ? 'Tersimpan' : <>Simpan<span className="verb"> denah ini</span></>}
              </button>
            )}
          </TotalBar>
          <p className="fine">
            {stale
              ? `Denah ini sudah tersimpan dengan total ${rupiah(savedTotal)}, sebelum perabot tambahan masuk. Tekan Perbarui supaya yang tersimpan ikut total ${rupiah(total)}.`
              : 'Harga perkiraan per 10 Desember 2026. Tautan membuka pencarian toko, cek harga akhir di sana. Simpan denah untuk menyusun cicilan belanja per bulan.'}
          </p>
        </div>
      </div>
    </>
  );
}
