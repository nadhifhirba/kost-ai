"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDesignStore } from '@/lib/store';

const roomTypes = ['Kamar Tidur', 'Ruang Tamu', 'Dapur Mini', 'Kamar Mandi', 'Area Kerja'] as const;
const dimensions = ['3x3', '3x4', '4x4', 'custom'] as const;
const styles = ['Minimalis', 'Japandi', 'Industrial', 'Skandinavia', 'Bohemian', 'Modern'] as const;
const colors = ['Netral hangat', 'Putih bersih', 'Kayu alami', 'Abu gelap', 'Pastel lembut', 'Hitam elegan'] as const;

const pad = (n: number) => String(n).padStart(2, '0');

export default function HomePage() {
  const designs = useDesignStore((s) => s.designs);
  const [roomType, setRoomType] = useState<(typeof roomTypes)[number]>('Kamar Tidur');
  const [dim, setDim] = useState<(typeof dimensions)[number]>('3x3');
  const [style, setStyle] = useState<(typeof styles)[number]>('Japandi');
  const [color, setColor] = useState<(typeof colors)[number]>('Netral hangat');

  const saved = useMemo(() => designs.slice(0, 3), [designs]);
  const dimLabel = dim === 'custom' ? 'Ukuran custom' : `${dim} m`;

  return (
    <>
      <section className="cabinet on-wood" aria-labelledby="home-title" style={{ borderLeft: 0, borderRight: 0 }}>
        <div className="page" style={{ padding: 0 }}>
          <div className="home-head" style={{ paddingTop: 16 }}>
            <h1 id="home-title" className="display h-page">
              <span className="rise"><span>Interior kos</span></span>
              <span className="rise"><span>yang pas untuk</span></span>
              <span className="rise"><span>ruang kecil.</span></span>
            </h1>
            <p className="lead">
              Ambil satu kunci ruangan, pilih gaya, warna, dan ukuran. Kamu dapat pratinjau layout plus daftar produk yang
              memang muat di ruang sempit.
            </p>
          </div>

          <div className="board-block">
            <div className="rail" role="group" aria-labelledby="room-label">
              <p className="label rail-label" id="room-label">
                <span>Tipe ruangan</span>
              </p>
              <ul className="hooks hooks--5">
                {roomTypes.map((t, i) => {
                  const on = roomType === t;
                  return (
                    <li key={t}>
                      <div className="hang">
                        <button type="button" className="keytag" aria-pressed={on} onClick={() => setRoomType(t)}>
                          <span className="numeral">{pad(i + 1)}</span>
                          <span className="keytag__name">{t}</span>
                          <span className="keytag__meta">{on ? 'Dipilih' : 'Ambil'}</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="choices">
              <div className="chip-group">
                <p className="label" id="style-label" style={{ color: 'var(--brass-bright)' }}>Gaya</p>
                <div className="chips" role="group" aria-labelledby="style-label">
                  {styles.map((s) => (
                    <button key={s} type="button" className="chip" aria-pressed={style === s} onClick={() => setStyle(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="chip-group">
                <p className="label" id="color-label" style={{ color: 'var(--brass-bright)' }}>Warna</p>
                <div className="chips" role="group" aria-labelledby="color-label">
                  {colors.map((c) => (
                    <button key={c} type="button" className="chip" aria-pressed={color === c} onClick={() => setColor(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="chip-group">
                <p className="label" id="dim-label" style={{ color: 'var(--brass-bright)' }}>Ukuran</p>
                <div className="chips" role="group" aria-labelledby="dim-label">
                  {dimensions.map((d) => (
                    <button key={d} type="button" className="chip" aria-pressed={dim === d} onClick={() => setDim(d)}>
                      {d === 'custom' ? 'Custom' : `${d} m`}
                    </button>
                  ))}
                </div>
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
              className="button"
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
          <div className="rail">
            <ul className="hooks hooks--3">
              {saved.map((d, i) => (
                <li key={d.id}>
                  <div className="hang">
                    <Link href={`/design/${d.id}`} className="keytag">
                      <span className="numeral">{String.fromCharCode(65 + i)}</span>
                      <span className="keytag__name">{d.roomType} {d.style}</span>
                      <span className="keytag__meta">{d.dimensions}</span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
