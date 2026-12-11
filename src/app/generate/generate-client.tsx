"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Facts, ItemList, PlanSheet, TotalBar } from '@/components/shell';
import { buildGeneratedDesign, colorHex, defaultColor, useDesignStore } from '@/lib/store';

export default function GenerateClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const addDesign = useDesignStore((state) => state.addDesign);
  const [processing, setProcessing] = useState(true);
  const [progress, setProgress] = useState(8);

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
  const total = generated.products.reduce((sum, p) => sum + p.price, 0);

  useEffect(() => {
    setProcessing(true);
    setProgress(8);
    const tick = window.setInterval(() => setProgress((v) => Math.min(92, v + 12)), 200);
    const done = window.setTimeout(() => {
      window.clearInterval(tick);
      setProcessing(false);
      setProgress(100);
    }, 1800);
    return () => {
      window.clearTimeout(done);
      window.clearInterval(tick);
    };
  }, [generated.id]);

  const save = () => {
    addDesign(generated);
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
            {processing ? 'Menggambar denah' : 'Denah selesai'}
            <span className="mono">{progress}%</span>
          </span>
          <span className="meter__track">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </span>
        </div>
      </div>

      <div className="split">
        <div className="split__plan">
          <PlanSheet drawing={generated.drawing} plan={generated.plan} size={generated.planSize} busy={processing} style={input.style} accentName={input.color} accentHex={colorHex(input.color)} />
          <Facts plan={generated.plan} size={generated.planSize} accentName={input.color} />
        </div>
        <div className="split__list">
          <h2 className="h2 h2--row">
            Daftar belanja <small>{generated.products.length} barang</small>
          </h2>
          <ItemList
            label="Daftar belanja"
            rows={generated.products.map((p) => ({
              n: p.ref ?? 0,
              name: p.name,
              img: p.img ?? '/products/meja.webp',
              color: p.color ?? '#E7BBA6',
              shop: p.shop,
              price: p.price,
              accent: p.accent ? colorHex(input.color) : undefined,
            }))}
          />
          <TotalBar label="Total perkiraan" total={total}>
            <button type="button" className="cta cta--butter" onClick={save} disabled={processing}>
              <Check size={20} aria-hidden="true" />
              {processing ? 'Tunggu denahnya' : 'Simpan denah ini'}
            </button>
          </TotalBar>
        </div>
      </div>
    </>
  );
}
