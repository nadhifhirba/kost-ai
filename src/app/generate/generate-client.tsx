"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Facts, ItemList, PlanSheet, TotalBar } from '@/components/shell';
import { planSteps, planSvg } from '@/lib/plan';
import { buildGeneratedDesign, colorHex, defaultColor, floorFor, useDesignStore, withExtras } from '@/lib/store';

export default function GenerateClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const addDesign = useDesignStore((state) => state.addDesign);
  const extras = useDesignStore((state) => state.extras);
  const clearExtras = useDesignStore((state) => state.clearExtras);
  const [step, setStep] = useState(0);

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
  const steps = useMemo(() => planSteps(generated.plan), [generated.plan]);
  const processing = step < steps.length;
  const progress = Math.round((step / steps.length) * 100);
  const drawing = useMemo(
    () =>
      processing
        ? planSvg(generated.plan, { floor: floorFor(input.style), accent: colorHex(input.color), size: generated.planSize, upto: step })
        : generated.drawing,
    [generated, input.style, input.color, processing, step],
  );

  useEffect(() => {
    setStep(0);
    const tick = window.setInterval(() => {
      setStep((v) => {
        if (v + 1 >= steps.length) window.clearInterval(tick);
        return Math.min(steps.length, v + 1);
      });
    }, 280);
    return () => window.clearInterval(tick);
  }, [generated.id, steps.length]);

  const save = () => {
    addDesign({ ...generated, products });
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
            {generated.dimensions}. {processing ? 'Denah sedang digambar.' : 'Denah selesai digambar.'}
          </p>
        </div>
        <div className="meter" role="progressbar" aria-label="Progres menggambar denah" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span className="meter__label">
            {processing ? steps[step] : 'Denah selesai'}
            <span className="mono">{progress}%</span>
          </span>
          <span className="meter__track">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </span>
        </div>
      </div>

      <div className="split">
        <div className="split__plan">
          <PlanSheet drawing={drawing} plan={generated.plan} size={generated.planSize} busy={processing} style={input.style} accentName={input.color} accentHex={colorHex(input.color)} />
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
              href: processing ? undefined : p.affiliateUrl,
              linkLabel: `Cari ${p.name} di ${p.shop}`,
            }))}
          />
          <TotalBar label="Total perkiraan" total={total}>
            <button type="button" className="cta cta--butter" onClick={save} disabled={processing}>
              <Check size={20} aria-hidden="true" />
              {processing ? 'Tunggu denahnya' : 'Simpan denah ini'}
            </button>
          </TotalBar>
          <p className="fine">
            {processing
              ? 'Tautan toko muncul begitu denah selesai digambar.'
              : 'Harga perkiraan per 10 Desember 2026. Tautan membuka pencarian toko, cek harga akhir di sana. Simpan denah untuk menyusun cicilan belanja per bulan.'}
          </p>
        </div>
      </div>
    </>
  );
}
