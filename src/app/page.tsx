"use client";

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { HookRow, Slip, pad } from '@/components/cabinet';
import { useDesignStore } from '@/lib/store';

const rooms = ['Kamar Tidur', 'Ruang Tamu', 'Dapur Mini', 'Kamar Mandi', 'Area Kerja'] as const;
const sizes = [
  { id: '3x3', label: '3×3 m' },
  { id: '3x4', label: '3×4 m' },
  { id: '4x4', label: '4×4 m' },
  { id: 'custom', label: 'Ukuran sendiri' },
] as const;
const styles = ['Minimalis', 'Japandi', 'Industrial', 'Skandinavia', 'Bohemian', 'Modern'] as const;
const colors = [
  { name: 'Netral hangat', hex: '#c8b8a8' },
  { name: 'Putih bersih', hex: '#f4f2f0' },
  { name: 'Kayu alami', hex: '#a9753f' },
  { name: 'Abu gelap', hex: '#4b4a4a' },
  { name: 'Pastel lembut', hex: '#e7bfc6' },
  { name: 'Hitam elegan', hex: '#151313' },
] as const;

const shortDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' });

export default function BoardPage() {
  const designs = useDesignStore((s) => s.designs);
  const [room, setRoom] = useState<string>('Kamar Tidur');
  const [size, setSize] = useState<string>('3x3');
  const [style, setStyle] = useState<string>('Japandi');
  const [color, setColor] = useState<string>('Netral hangat');

  const roomItems = rooms.map((name, i) => ({ id: name, numeral: pad(i + 1), name }));
  const savedItems = designs.slice(0, 6).map((d, i) => ({
    id: d.id,
    numeral: pad(i + 6),
    name: d.style,
    sub: `${d.roomType.replace('Kamar ', '')} · ${shortDate.format(new Date(d.createdAt))}`,
  }));
  const index = rooms.indexOf(room as (typeof rooms)[number]);
  const href = `/generate?room=${encodeURIComponent(room)}&dim=${size}&style=${encodeURIComponent(style)}&color=${encodeURIComponent(color)}` as Route;

  return (
    <div className="bench">
      <section className="board" aria-label="Papan kunci">
        <HookRow items={roomItems} takenId={room} onTake={setRoom} label="Kunci ruangan" />
        <h2 className="board__plate">Tersimpan</h2>
        <HookRow items={savedItems} hrefFor={(id) => `/design/${id}` as Route} label="Desain tersimpan" scroll />
      </section>

      <Slip numeral={pad(index + 1)}>
        <h1 className="slip__title">{room}</h1>
        <p className="slip__lead">Pilih gaya, warna, dan ukuran. Denah dan daftar belanja menyusul.</p>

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
          <legend className="field__label">Warna</legend>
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
        </fieldset>

        <Link href={href} className="act">
          Buat konsep
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </Slip>
    </div>
  );
}
