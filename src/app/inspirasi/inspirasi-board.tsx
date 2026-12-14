"use client";

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { ItemList, PlanSheet, rupiahShort } from '@/components/shell';
import { planLegend, planSvg, type PlanKey } from '@/lib/plan';
import { minSize, priceRange } from '@/lib/store';

const palette = {
  walnut: { name: 'Jati tua', hex: '#5C4033' },
  sage: { name: 'Hijau lumut', hex: '#9CAF88' },
  linen: { name: 'Kapur', hex: '#f4f2f0' },
  clay: { name: 'Lempung', hex: '#C4B5A5' },
  stone: { name: 'Batu', hex: '#7A7268' },
  cream: { name: 'Krem', hex: '#FFFDF9' },
} as const;

const furnitureTone = (hex: string) => {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const light = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  if (light > 0.45) return hex;
  return `#${rgb.map((v) => Math.round(v + (255 - v) * 0.35).toString(16).padStart(2, '0')).join('')}`;
};

type Reference = {
  short: string;
  title: string;
  summary: string;
  plan: PlanKey;
  room: string;
  style: string;
  floor: string;
  swatches: { name: string; hex: string }[];
};

const references: Reference[] = [
  {
    short: 'Japandi 3×3',
    title: 'Kamar 3×3 Japandi',
    summary: 'Kasur di sisi barat dengan kepala di utara, sisa 85 cm di kakinya untuk jalur masuk. Meja lipat 1 m di bawah jendela.',
    plan: 'tidur',
    room: 'Kamar Tidur',
    style: 'Japandi',
    floor: '#FBF6EA',
    swatches: [palette.walnut, palette.sage, palette.linen],
  },
  {
    short: 'Tamu industrial',
    title: 'Ruang tamu mini industrial',
    summary: 'Sofa 2 m menghadap rak TV, jalur 1,3 m di tengah. Bohlam terbuka jadi satu-satunya lampu malam.',
    plan: 'tamu',
    room: 'Ruang Tamu',
    style: 'Industrial',
    floor: '#ECE8E0',
    swatches: [palette.walnut, palette.clay, palette.stone],
  },
  {
    short: 'Dapur Skandinavia',
    title: 'Dapur kos Skandinavia',
    summary: 'Meja masak 1,8 m menyusur jendela utara, kulkas masuk ke sudut tenggara. Keramik putih bikin dapur 2×3 terang.',
    plan: 'dapur',
    room: 'Dapur Mini',
    style: 'Skandinavia',
    floor: '#F7F4EC',
    swatches: [palette.cream, palette.sage, palette.linen],
  },
  {
    short: 'Kerja 2×2',
    title: 'Area kerja 2×2',
    summary: 'Meja 1,2 m menempel jendela supaya mata tidak cepat lelah. Rak 40 cm di kanan untuk berkas dan printer kecil.',
    plan: 'kerja',
    room: 'Area Kerja',
    style: 'Minimalis',
    floor: '#FFFDF9',
    swatches: [palette.stone, palette.walnut, palette.linen],
  },
  {
    short: 'Tidur pastel',
    title: 'Kamar tidur pastel',
    summary: 'Linen ringan, rak gantung sejajar kepala kasur, lampu lantai di sudut. Ruang 2,8×2,8 tetap lega.',
    plan: 'tidur-pastel',
    room: 'Kamar Tidur',
    style: 'Skandinavia',
    floor: '#F7F1EC',
    swatches: [palette.clay, palette.linen, palette.cream],
  },
  {
    short: 'Sudut baca',
    title: 'Sudut baca minimalis',
    summary: 'Satu kursi 70 cm, rak buku 110 cm, lampu baca terarah. Cukup 2,2×1,8 m, tanpa meja.',
    plan: 'baca',
    room: 'Area Kerja',
    style: 'Minimalis',
    floor: '#F5F2ED',
    swatches: [palette.walnut, palette.stone, palette.linen],
  },
  {
    short: 'Rak dinding',
    title: 'Rak dinding serbaguna',
    summary: 'Rak gantung 2 m menampung buku, tanaman, dan alat kecil tanpa makan lantai. Meja lipat 45 cm dibuka saat perlu.',
    plan: 'rak',
    room: 'Ruang Tamu',
    style: 'Japandi',
    floor: '#F4EFE6',
    swatches: [palette.walnut, palette.linen, palette.sage],
  },
  {
    short: 'Mandi ringkas',
    title: 'Kamar mandi ringkas',
    summary: 'Shower 90×90 di sudut, toilet dan wastafel di dinding yang sama. Sisa 60 cm di depan pintu dibiarkan kosong.',
    plan: 'mandi',
    room: 'Kamar Mandi',
    style: 'Minimalis',
    floor: '#F2F1ED',
    swatches: [palette.stone, palette.linen, palette.cream],
  },
];

const groups = [
  { label: 'Tidur', refs: ['Japandi 3×3', 'Tidur pastel'] },
  { label: 'Tamu', refs: ['Tamu industrial', 'Rak dinding'] },
  { label: 'Dapur dan mandi', refs: ['Dapur Skandinavia', 'Mandi ringkas'] },
  { label: 'Kerja dan baca', refs: ['Kerja 2×2', 'Sudut baca'] },
];

const indexOf = (short: string) => references.findIndex((r) => r.short === short);

export default function InspirasiBoard() {
  const [picked, setPicked] = useState(0);
  const ref = references[picked];
  const group = groups.find((g) => g.refs.includes(ref.short)) ?? groups[0];
  const legend = planLegend(ref.plan);
  const fills: Record<string, string> = Object.fromEntries(
    legend.items.map((it, i) => [it.short, furnitureTone(ref.swatches[i % ref.swatches.length].hex)]),
  );
  const accentFill = fills[legend.items.find((it) => it.accent)?.short ?? ''] ?? ref.swatches[0].hex;
  const ranges = legend.items.map((it) => priceRange(it.img));
  const low = ranges.reduce((sum, r) => sum + r[0], 0);
  const high = ranges.reduce((sum, r) => sum + r[1], 0);
  const need = minSize(ref.room);
  const dim = `${Math.max(need.w, Math.ceil(legend.size.w))}x${Math.max(need.d, Math.ceil(legend.size.d))}`;
  const href = `/generate?room=${encodeURIComponent(ref.room)}&dim=${dim}&style=${encodeURIComponent(ref.style)}&color=${encodeURIComponent(ref.swatches[0].name)}&palette=${encodeURIComponent(ref.swatches.map((s) => s.name).join(','))}` as Route;

  return (
    <>
      <div className="pagehead">
        <div>
          <h1 className="h1 h1--page">{ref.title}</h1>
          <p className="lead lead--page">{ref.summary}</p>
        </div>
      </div>

      <div className="tabs">
        <div className="chips tabs__groups" role="group" aria-label="Jenis ruang">
          {groups.map((g) => (
            <button key={g.label} type="button" className="chip" aria-pressed={g === group} onClick={() => setPicked(indexOf(g.refs[0]))}>
              {g.label}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label={`Denah ${group.label.toLowerCase()}`}>
          {group.refs.map((short) => (
            <button key={short} type="button" className="seg__btn" aria-pressed={ref.short === short} onClick={() => setPicked(indexOf(short))}>
              {short}
            </button>
          ))}
        </div>
      </div>

      <div className="split">
        <div className="split__plan">
          <PlanSheet drawing={planSvg(ref.plan, { floor: ref.floor, accent: accentFill, fills })} plan={ref.plan} size={legend.size} style={ref.style} />
        </div>
        <div className="split__list">
          <h2 className="h2 h2--row">
            Barang di denah <small>{legend.items.length} barang</small>
          </h2>
          <ItemList
            label="Barang di denah"
            rows={legend.items.map((it, i) => ({
              n: it.n,
              name: it.label,
              img: it.img,
              color: fills[it.short],
              priceText: `${rupiahShort(ranges[i][0])} sampai ${rupiahShort(ranges[i][1])}`,
            }))}
          />
          <p className="range-total">
            Semua barang <b>{rupiahShort(low)} sampai {rupiahShort(high)}</b>
            <span>Kisaran harga toko per 10 Desember 2026.</span>
          </p>
          <section className="palette" aria-label="Palet warna">
            <h2 className="h2">Palet</h2>
            <ul className="swatches">
              {ref.swatches.map((s) => (
                <li key={s.name} className="swatch">
                  <span className="swatch__dot" style={{ background: s.hex }} aria-hidden="true" />
                  {s.name}
                </li>
              ))}
            </ul>
          </section>
          <Link href={href} className="cta cta--ink cta--block">
            Buat denah serupa
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
