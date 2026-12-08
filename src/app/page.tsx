"use client";

import Link from 'next/link';
import { ArrowRight, BedDouble, CookingPot, Sofa, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDesignStore } from '@/lib/store';

const roomTypes = ['Kamar Tidur', 'Ruang Tamu', 'Dapur Mini', 'Kamar Mandi', 'Area Kerja'] as const;
const dimensions = ['3x3', '3x4', '4x4', 'custom'] as const;
const styles = ['Minimalis', 'Japandi', 'Industrial', 'Skandinavia', 'Bohemian', 'Modern'] as const;
const colors = ['Netral hangat', 'Putih bersih', 'Kayu alami', 'Abu gelap', 'Pastel lembut', 'Hitam elegan'] as const;

const iconMap: Record<(typeof roomTypes)[number], typeof BedDouble> = {
  'Kamar Tidur': BedDouble,
  'Ruang Tamu': Sofa,
  'Dapur Mini': CookingPot,
  'Kamar Mandi': Sparkles,
  'Area Kerja': Sparkles,
};

export default function HomePage() {
  const designs = useDesignStore((s) => s.designs);
  const [roomType, setRoomType] = useState<(typeof roomTypes)[number]>('Kamar Tidur');
  const [dim, setDim] = useState<(typeof dimensions)[number]>('3x3');
  const [style, setStyle] = useState<(typeof styles)[number]>('Japandi');
  const [color, setColor] = useState<(typeof colors)[number]>('Netral hangat');

  const saved = useMemo(() => designs.slice(0, 3), [designs]);

  return (
    <div className="space-y-12">
      <section className="panel fade-up" style={{ padding: 'clamp(24px, 4vw, 48px)' }}>
        <div className="space-y-4" style={{ maxWidth: 640 }}>
          <span className="badge">
            <Sparkles size={13} aria-hidden="true" />
            Desain dibantu AI
          </span>
          <h2 className="h1">
            Interior kos yang pas untuk ruang kecil.
          </h2>
          <p className="lead">
            Pilih tipe ruangan, ukuran, gaya, dan warna. Kamu dapat pratinjau layout plus daftar
            produk yang memang muat di ruang sempit.
          </p>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Pilihan desain">
        <div className="space-y-3">
          <p className="kicker" id="room-label">Tipe ruangan</p>
          <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="room-label">
            {roomTypes.map((t) => {
              const Icon = iconMap[t] ?? Sparkles;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setRoomType(t)}
                  aria-pressed={roomType === t}
                  className={`style-card flex flex-col items-center gap-1.5 py-3 ${roomType === t ? 'selected' : ''}`}
                >
                  <Icon size={18} aria-hidden="true" className={roomType === t ? 'text-[#6E8B5E]' : 'text-[#C4B5A5]'} />
                  <span className="text-[11px] font-medium">{t}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <p className="kicker" id="style-label">Gaya</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-labelledby="style-label">
            {styles.map((s) => (
              <button key={s} type="button" onClick={() => setStyle(s)} aria-pressed={style === s} className="choice">
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="kicker" id="color-label">Warna</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-labelledby="color-label">
            {colors.map((c) => (
              <button key={c} type="button" onClick={() => setColor(c)} aria-pressed={color === c} className="choice">
                {c}
              </button>
            ))}
          </div>
        </div>

      </section>

      <section className="flex flex-wrap items-end justify-between gap-4" aria-label="Ukuran dan lanjut">
        <div className="space-y-3">
          <p className="kicker" id="dim-label">Ukuran</p>
          <div className="flex flex-wrap gap-2" role="group" aria-labelledby="dim-label">
            {dimensions.map((d) => (
              <button key={d} type="button" onClick={() => setDim(d)} aria-pressed={dim === d} className="choice">
                {d === 'custom' ? 'Custom' : `${d} m`}
              </button>
            ))}
          </div>
        </div>
        <Link
          href={`/generate?room=${encodeURIComponent(roomType)}&dim=${dim}&style=${encodeURIComponent(style)}&color=${encodeURIComponent(color)}`}
          className="button"
          style={{ padding: '14px 22px' }}
        >
          Buat konsep
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      {saved.length > 0 && (
        <section aria-labelledby="saved-heading">
          <h2 id="saved-heading" className="section-title mb-4">Desain tersimpan</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((d) => {
              const SavedIcon = iconMap[d.roomType as (typeof roomTypes)[number]] ?? Sparkles;
              return (
              <Link key={d.id} href={`/design/${d.id}`} className="card group">
                <div className="flex aspect-[4/3] items-center justify-center" style={{ background: 'var(--surface-soft)' }}>
                  <SavedIcon size={40} aria-hidden="true" className="text-[#C4B5A5]" />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="card-title">{d.roomType}</h3>
                  <p className="card-copy">{d.dimensions} · {d.style}</p>
                </div>
              </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
