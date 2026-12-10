"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Facts, PlanSheet, Slip } from '@/components/cabinet';
import { buildGeneratedDesign, colorHex, defaultColor, useDesignStore } from '@/lib/store';

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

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
  const linked = generated.products.every((p) => p.ref);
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
    <div className="bench bench--flip">
      <div className="stack">
        <PlanSheet drawing={generated.drawing} plan={generated.plan} size={generated.planSize} busy={processing} linkRows />
        <Facts plan={generated.plan} size={generated.planSize} accentName={input.color} />
      </div>

      <Slip>
        <Link href="/" className="back">
          <ArrowLeft size={18} aria-hidden="true" />
          Kembali ke papan
        </Link>
        <h1 className="slip__title">
          {input.roomType} {input.style}
        </h1>
        <p className="slip__lead">
          {generated.dimensions}. {processing ? 'Denah sedang digambar.' : 'Denah selesai digambar.'}
        </p>
        <p className="chosen">
          <span className="chosen__dot" style={{ background: colorHex(input.color) }} aria-hidden="true" />
          Warna aksen: {input.color}
        </p>
        <div className="meter" role="progressbar" aria-label="Progres menggambar denah" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span className="meter__label">
            {processing ? 'Menggambar denah' : 'Denah selesai'}
            <span className="figure">{progress}%</span>
          </span>
          <span className="meter__track">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </span>
        </div>

        <ul className="receipt" aria-label="Daftar belanja">
          {generated.products.map((p) => (
            <li key={p.name} id={`item-${p.ref}`} className="receipt__row">
              <span className="receipt__name">
                {linked && p.ref ? <span className="legend__n">{p.ref}</span> : null}
                {p.name}
              </span>
              <span className="figure">{rupiah.format(p.price)}</span>
            </li>
          ))}
          <li className="receipt__row receipt__row--total">
            <span>Total</span>
            <span className="figure">{rupiah.format(total)}</span>
          </li>
        </ul>

        <div className="act-dock">
          <button type="button" className="act" onClick={save} disabled={processing}>
            <Check size={20} aria-hidden="true" />
            {processing ? 'Tunggu denahnya' : 'Gantung di papan'}
          </button>
        </div>
      </Slip>
    </div>
  );
}
