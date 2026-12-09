"use client";

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { HookRow, Slip, pad } from '@/components/cabinet';
import { colors, defaultColor, useDesignStore } from '@/lib/store';

const rooms = ['Kamar Tidur', 'Ruang Tamu', 'Dapur Mini', 'Kamar Mandi', 'Area Kerja'] as const;
const sizes = [
  { id: '3x3', label: '3×3 m' },
  { id: '3x4', label: '3×4 m' },
  { id: '4x4', label: '4×4 m' },
  { id: 'custom', label: 'Ukuran sendiri' },
] as const;
const styles = ['Minimalis', 'Japandi', 'Industrial', 'Skandinavia', 'Bohemia', 'Modern'] as const;

const shortDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' });

const clamp = (value: number) => Math.min(6, Math.max(2, Math.round(value) || 2));

export default function BoardPage() {
  const designs = useDesignStore((s) => s.designs);
  const [room, setRoom] = useState<string>('Kamar Tidur');
  const [size, setSize] = useState<string>('3x3');
  const [customW, setCustomW] = useState(3);
  const [customD, setCustomD] = useState(3);
  const [style, setStyle] = useState<string>('Japandi');
  const [color, setColor] = useState<string>(defaultColor);

  const roomItems = rooms.map((name, i) => ({ id: name, numeral: pad(i + 1), name }));
  const savedItems = designs.slice(0, 6).map((d) => ({
    id: d.id,
    name: d.style,
    sub: `${d.roomType}\n${shortDate.format(new Date(d.createdAt))}`,
  }));
  const dim = size === 'custom' ? `${clamp(customW)}x${clamp(customD)}` : size;
  const href = `/generate?room=${encodeURIComponent(room)}&dim=${dim}&style=${encodeURIComponent(style)}&color=${encodeURIComponent(color)}` as Route;

  return (
    <div className="bench bench--home">
      <section className="board board--rooms" aria-label="Pilih ruangan">
        <HookRow items={roomItems} takenId={room} onTake={setRoom} label="Kunci ruangan" />
      </section>

      <Slip className="hang--span">
        <h1 className="slip__title">{room}</h1>
        <p className="slip__lead">Pilih gaya, warna, dan ukuran, lalu buat denah berskala dan daftar belanjanya.</p>

        <fieldset className="field">
          <legend className="field__label">Gaya</legend>
          <div className="blanks">
            {styles.map((s) => (
              <button key={s} type="button" className="blank" aria-pressed={style === s} onClick={() => setStyle(s)}>
                {style === s ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : null}
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend className="field__label">Warna perabot beraksen</legend>
          <div className="caps">
            {colors.map((c) => (
              <button key={c.name} type="button" className="cap" aria-pressed={color === c.name} onClick={() => setColor(c.name)}>
                <span className="cap__dot" style={{ background: c.hex }} aria-hidden="true">
                  {color === c.name ? <Check size={18} strokeWidth={3} /> : null}
                </span>
                {c.name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend className="field__label">Ukuran</legend>
          <div className="blanks blanks--size">
            {sizes.map((s) => (
              <button key={s.id} type="button" className="blank" aria-pressed={size === s.id} onClick={() => setSize(s.id)}>
                {size === s.id ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : null}
                {s.label}
              </button>
            ))}
          </div>
          {size === 'custom' ? (
            <div className="dims">
              <label className="dims__field">
                Lebar (m)
                <input type="number" inputMode="numeric" min={2} max={6} step={1} value={customW} onChange={(e) => setCustomW(Number(e.target.value))} />
              </label>
              <label className="dims__field">
                Panjang (m)
                <input type="number" inputMode="numeric" min={2} max={6} step={1} value={customD} onChange={(e) => setCustomD(Number(e.target.value))} />
              </label>
            </div>
          ) : null}
        </fieldset>

        <Link href={href} className="act">
          Buat konsep
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </Slip>

      <section className="board board--saved" aria-label="Desain tersimpan">
        <h2 className="board__plate">Tersimpan</h2>
        <HookRow items={savedItems} hrefFor={(id) => `/design/${id}` as Route} label="Desain tersimpan" scroll />
      </section>
    </div>
  );
}
