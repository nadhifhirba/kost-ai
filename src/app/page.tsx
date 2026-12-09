"use client";

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDesignStore } from '@/lib/store';

const roomTypes = ['Kamar Tidur', 'Ruang Tamu', 'Dapur Mini', 'Kamar Mandi', 'Area Kerja'] as const;
const dimensions = ['3x3', '3x4', '4x4', 'custom'] as const;
const styles = ['Minimalis', 'Japandi', 'Industrial', 'Skandinavia', 'Bohemian', 'Modern'] as const;
const colors = [
  { name: 'Netral hangat', hex: '#c8b8a8' },
  { name: 'Putih bersih', hex: '#f4f2f0' },
  { name: 'Kayu alami', hex: '#a9753f' },
  { name: 'Abu gelap', hex: '#4b4a4a' },
  { name: 'Pastel lembut', hex: '#e7bfc6' },
  { name: 'Hitam elegan', hex: '#151313' },
] as const;

const pad = (n: number) => String(n).padStart(2, '0');

function Key() {
  return (
    <svg className="key" viewBox="0 0 40 64" aria-hidden="true">
      <circle cx="20" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M17.5 21h5v38h-5zM22.5 40h8v5h-8zM22.5 50h6v5h-6z" fill="currentColor" />
    </svg>
  );
}

export default function HomePage() {
  const designs = useDesignStore((s) => s.designs);
  const [roomType, setRoomType] = useState<(typeof roomTypes)[number]>('Kamar Tidur');
  const [dim, setDim] = useState<(typeof dimensions)[number]>('3x3');
  const [style, setStyle] = useState<(typeof styles)[number]>('Japandi');
  const [color, setColor] = useState<(typeof colors)[number]['name']>('Netral hangat');

  const saved = useMemo(() => designs.slice(0, 3), [designs]);
  const dimLabel = dim === 'custom' ? 'ukuran sendiri' : `${dim} m`;

  return (
    <>
      <section className="cabinet on-wood" aria-labelledby="home-title" style={{ borderLeft: 0, borderRight: 0 }}>
        <div className="page" style={{ padding: 0 }}>
          <div className="hero">
            <div className="hero__text">
              <h1 id="home-title" className="display h-page">
                <span className="rise"><span>Pilih kunci.</span></span>
                <span className="rise"><span>Susun kamarmu.</span></span>
              </h1>
              <p className="lead">Pilih kunci, dapat denah dan daftar belanja.</p>
              <a href="#pilihan" className="button button--brass button--lg">
                Buat konsep
                <ArrowRight size={20} aria-hidden="true" />
              </a>
            </div>

            <div className="board" role="group" aria-labelledby="room-label">
              <p className="label board__label" id="room-label">Tipe ruangan</p>
              <ul className="hooks">
                {roomTypes.map((t, i) => {
                  const on = roomType === t;
                  return (
                    <li key={t} className="hook" data-taken={on ? 'true' : 'false'}>
                      <span className="hook__nub" aria-hidden="true" />
                      <button type="button" className="keytag" aria-pressed={on} onClick={() => setRoomType(t)}>
                        <span className="keytag__loop" aria-hidden="true" />
                        <span className="keytag__body">
                          <span className="keytag__eyelet" aria-hidden="true" />
                          <span className="numeral">{pad(i + 1)}</span>
                          <span className="keytag__name">{t}</span>
                          <span className="keytag__meta">
                            {on ? <><Check size={16} aria-hidden="true" /> Dipilih</> : 'Pilih'}
                          </span>
                        </span>
                        {!on && <Key />}
                      </button>
                    </li>
                  );
                })}
                <li className="hook hook--spare" aria-hidden="true">
                  <span className="hook__nub" />
                </li>
              </ul>
            </div>
          </div>

          <div className="choices" id="pilihan">
            <div className="chip-group choices__style">
              <p className="label" id="style-label">Gaya</p>
              <div className="chips" role="group" aria-labelledby="style-label">
                {styles.map((s) => (
                  <button key={s} type="button" className="chip chip--ring" aria-pressed={style === s} onClick={() => setStyle(s)}>
                    <span className="chip__mark" aria-hidden="true" />
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="chip-group choices__color">
              <p className="label" id="color-label">Warna</p>
              <div className="chips" role="group" aria-labelledby="color-label">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className="chip chip--cap"
                    aria-pressed={color === c.name}
                    onClick={() => setColor(c.name)}
                  >
                    <span className="chip__mark" style={{ background: c.hex }} aria-hidden="true" />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="chip-group choices__size">
              <p className="label" id="dim-label">Ukuran</p>
              <div className="chips" role="group" aria-labelledby="dim-label">
                {dimensions.map((d) => (
                  <button key={d} type="button" className="chip chip--notch" aria-pressed={dim === d} onClick={() => setDim(d)}>
                    {d === 'custom' ? 'Ukuran sendiri' : `${d} m`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="order-bar">
            <p className="order-bar__summary">
              <span>Pilihanmu</span>
              <strong>{roomType}, {dimLabel}, {style}, {color}</strong>
            </p>
            <Link
              href={`/generate?room=${encodeURIComponent(roomType)}&dim=${dim}&style=${encodeURIComponent(style)}&color=${encodeURIComponent(color)}`}
              className="button button--brass"
            >
              Buat konsep
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {saved.length > 0 && (
        <section className="page saved" aria-labelledby="saved-heading">
          <h2 id="saved-heading" className="display h-section">Desain tersimpan</h2>
          <ul className="saved__list">
            {saved.map((d) => (
              <li key={d.id}>
                <Link href={`/design/${d.id}`} className="stub">
                  <span className="stub__eyelet" aria-hidden="true" />
                  <img src={d.imageUrl} alt="" className="stub__plan" width={400} height={300} />
                  <span className="stub__name">{d.roomType} {d.style}</span>
                  <span className="stub__meta">
                    {d.dimensions} · {new Date(d.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
