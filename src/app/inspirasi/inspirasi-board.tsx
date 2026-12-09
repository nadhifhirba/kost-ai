"use client";

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HookRow, PlanSheet, Slip, pad } from '@/components/cabinet';
import { planLegend, planSvg, type PlanKey } from '@/lib/plan';
import { defaultColor } from '@/lib/store';

const palette = {
  walnut: { name: 'Jati tua', hex: '#5C4033' },
  sage: { name: 'Hijau lumut', hex: '#9CAF88' },
  linen: { name: 'Kapur', hex: '#E8E3DA' },
  clay: { name: 'Lempung', hex: '#C4B5A5' },
  stone: { name: 'Batu', hex: '#7A7268' },
  cream: { name: 'Krem', hex: '#FFFDF9' },
} as const;

type Reference = {
  short: string;
  title: string;
  summary: string;
  plan: PlanKey;
  room: string;
  style: string;
  tones: [string, string, string];
  swatches: { name: string; hex: string }[];
  suggestions: string[];
};

const references: Reference[] = [
  {
    short: 'Japandi 3×3',
    title: 'Kamar 3×3 Japandi',
    summary: 'Kasur rendah di dinding utara, sisa 85 cm di kakinya untuk jalur masuk. Meja lipat 1 m di bawah jendela.',
    plan: 'tidur',
    room: 'Kamar Tidur',
    style: 'Japandi',
    tones: ['#F5F2ED', '#9CAF88', '#5C4033'],
    swatches: [palette.walnut, palette.sage, palette.linen],
    suggestions: ['Kasur rendah', 'Meja lipat dinding', 'Lemari tinggi sempit'],
  },
  {
    short: 'Tamu industrial',
    title: 'Ruang tamu mini industrial',
    summary: 'Sofa 2 m menghadap rak TV, jalur 1,3 m di tengah. Bohlam terbuka jadi satu-satunya lampu malam.',
    plan: 'tamu',
    room: 'Ruang Tamu',
    style: 'Industrial',
    tones: ['#E8E3DA', '#7A7268', '#5C4033'],
    swatches: [palette.walnut, palette.clay, palette.stone],
    suggestions: ['Lampu bohlam', 'Rak besi hitam', 'Pouf kulit sintetis'],
  },
  {
    short: 'Dapur Skandinavia',
    title: 'Dapur kos Skandinavia',
    summary: 'Meja masak 1,8 m menyusur jendela utara, kulkas masuk ke sudut tenggara. Keramik putih bikin dapur 2×3 terang.',
    plan: 'dapur',
    room: 'Dapur Mini',
    style: 'Skandinavia',
    tones: ['#F5F2ED', '#C4B5A5', '#6E8B5E'],
    swatches: [palette.cream, palette.sage, palette.linen],
    suggestions: ['Rak kayu pinus', 'Toples bumbu kaca', 'Stiker keramik putih'],
  },
  {
    short: 'Kerja 2×2',
    title: 'Area kerja 2×2',
    summary: 'Meja 1,2 m menempel jendela supaya mata tidak cepat lelah. Rak 80 cm di kanan untuk berkas dan printer.',
    plan: 'kerja',
    room: 'Area Kerja',
    style: 'Minimalis',
    tones: ['#FFFDF9', '#9CAF88', '#3D2A22'],
    swatches: [palette.stone, palette.walnut, palette.linen],
    suggestions: ['Meja tempel dinding', 'Pegboard', 'Lengan monitor'],
  },
  {
    short: 'Tidur pastel',
    title: 'Kamar tidur pastel',
    summary: 'Linen ringan, rak gantung sejajar kepala kasur, lampu lantai di sudut. Ruang 2,8×2,8 tetap lega.',
    plan: 'tidur-pastel',
    room: 'Kamar Tidur',
    style: 'Skandinavia',
    tones: ['#F7F1EC', '#C4B5A5', '#C4B5A5'],
    swatches: [palette.clay, palette.linen, palette.cream],
    suggestions: ['Seprai linen', 'Lampu lantai hangat', 'Rak gantung ringan'],
  },
  {
    short: 'Sudut baca',
    title: 'Sudut baca minimalis',
    summary: 'Satu kursi 70 cm, rak buku 110 cm, lampu baca terarah. Cukup 2,2×1,8 m, tanpa meja.',
    plan: 'baca',
    room: 'Area Kerja',
    style: 'Minimalis',
    tones: ['#F5F2ED', '#7A7268', '#5C4033'],
    swatches: [palette.walnut, palette.stone, palette.linen],
    suggestions: ['Kursi tunggal', 'Rak buku ramping', 'Lampu baca'],
  },
  {
    short: 'Rak dinding',
    title: 'Rak dinding serbaguna',
    summary: 'Rak gantung 2 m menampung buku, tanaman, dan alat kecil tanpa makan lantai. Meja lipat 45 cm dibuka saat perlu.',
    plan: 'rak',
    room: 'Ruang Tamu',
    style: 'Japandi',
    tones: ['#F4EFE6', '#9CAF88', '#5C4033'],
    swatches: [palette.walnut, palette.linen, palette.sage],
    suggestions: ['Rak gantung 60 cm', 'Siku besi', 'Tanaman gantung'],
  },
  {
    short: 'Mandi ringkas',
    title: 'Kamar mandi ringkas',
    summary: 'Shower 90×90 di sudut, toilet dan wastafel di dinding yang sama. Sisa 60 cm di depan pintu dibiarkan kosong.',
    plan: 'mandi',
    room: 'Kamar Mandi',
    style: 'Minimalis',
    tones: ['#F2F1ED', '#7A7268', '#5C4033'],
    swatches: [palette.stone, palette.linen, palette.cream],
    suggestions: ['Cermin LED bulat', 'Rak anti karat', 'Keranjang ramping'],
  },
];

export default function InspirasiBoard() {
  const [picked, setPicked] = useState(0);
  const ref = references[picked];
  const items = references.map((r, i) => ({ id: String(i), numeral: pad(i + 1), name: r.short }));
  const href = `/generate?room=${encodeURIComponent(ref.room)}&dim=3x3&style=${encodeURIComponent(ref.style)}&color=${encodeURIComponent(defaultColor)}` as Route;

  return (
    <div className="bench bench--stack">
      <section className="board board--wide" aria-label="Papan denah">
        <HookRow items={items} takenId={String(picked)} onTake={(id) => setPicked(Number(id))} label="Delapan denah" scroll />
      </section>

      <PlanSheet drawing={planSvg(ref.plan, { floor: ref.tones[0], accent: ref.swatches[0].hex })} plan={ref.plan} size={planLegend(ref.plan).size} />

      <Slip>
        <h1 className="slip__title">{ref.title}</h1>
        <p className="slip__lead">{ref.summary}</p>
        <div className="field">
          <h2 className="field__label">Palet</h2>
          <ul className="swatches">
            {ref.swatches.map((s) => (
              <li key={s.name}>
                <span className="cap__dot" style={{ background: s.hex }} aria-hidden="true" />
                {s.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="field">
          <h2 className="field__label">Barang</h2>
          <ul className="receipt">
            {ref.suggestions.map((s) => (
              <li key={s} className="receipt__row">
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <Link href={href} className="act">
          Pakai denah ini
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </Slip>
    </div>
  );
}
