"use client";

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { HookRow, Slip, pad } from '@/components/cabinet';
import { planSvg } from '@/lib/plan';
import { colors, defaultColor, minSize, planForRoom, useDesignStore } from '@/lib/store';

const rooms = ['Kamar Tidur', 'Ruang Tamu', 'Dapur Mini', 'Kamar Mandi', 'Area Kerja'] as const;
const presets = [
  { id: '3x3', label: '3×3 m', w: 3, d: 3 },
  { id: '3x4', label: '3×4 m', w: 3, d: 4 },
  { id: '4x4', label: '4×4 m', w: 4, d: 4 },
] as const;
const styles = ['Minimalis', 'Japandi', 'Industrial', 'Skandinavia', 'Bohemia', 'Modern'] as const;
const floors: Record<string, string> = {
  Minimalis: '#FFFDF9',
  Japandi: '#F5F2ED',
  Industrial: '#E8E3DA',
  Skandinavia: '#F5F2ED',
  Bohemia: '#E8E3DA',
  Modern: '#FFFDF9',
};

const shortDate = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' });

const MIN = 2;
const MAX = 6;

type Checked = { value?: number; error?: string };

const check = (raw: string, label: string, floor: number): Checked => {
  const text = raw.trim();
  if (text === '') return { error: `Isi ${label} dalam meter.` };
  if (!/^-?\d+$/.test(text)) return { error: `${label[0].toUpperCase()}${label.slice(1)} harus bilangan bulat, misalnya 3.` };
  const n = Number(text);
  if (n <= 0) return { error: `${label[0].toUpperCase()}${label.slice(1)} harus lebih dari 0 m.` };
  if (n > MAX) return { error: `Maksimal ${MAX} m untuk ${label}.` };
  if (n < MIN) return { error: `Minimal ${MIN} m untuk ${label}.` };
  if (n < floor) return { error: `Kurang dari ${floor} m, perabot tidak muat.` };
  return { value: n };
};

export default function BoardPage() {
  const designs = useDesignStore((s) => s.designs);
  const [room, setRoom] = useState<string>('Kamar Tidur');
  const [size, setSize] = useState<string>('3x3');
  const [customW, setCustomW] = useState('3');
  const [customD, setCustomD] = useState('3');
  const [style, setStyle] = useState<string>('Japandi');
  const [color, setColor] = useState<string>(defaultColor);

  const need = minSize(room);
  const planKey = planForRoom(room);

  const takeRoom = (next: string) => {
    setRoom(next);
    const min = minSize(next);
    const current = presets.find((p) => p.id === size);
    if (current && (current.w < min.w || current.d < min.d)) {
      const fit = presets.find((p) => p.w >= min.w && p.d >= min.d);
      if (fit) setSize(fit.id);
    }
  };

  const w = check(customW, 'lebar', need.w);
  const d = check(customD, 'panjang', need.d);
  const preset = presets.find((p) => p.id === size);
  const custom = size === 'custom';
  const valid = custom ? w.value !== undefined && d.value !== undefined : true;
  const chosen = custom ? { w: w.value ?? need.w, d: d.value ?? need.d } : { w: preset?.w ?? need.w, d: preset?.d ?? need.d };
  const reason = !valid ? 'Perbaiki ukuran dulu untuk membuat denah.' : '';

  const roomItems = rooms.map((name, i) => ({ id: name, numeral: pad(i + 1), name }));
  const savedItems = designs.slice(0, 6).map((x) => ({
    id: x.id,
    name: x.style,
    sub: `${x.roomType}\n${x.dimensions}\n${shortDate.format(new Date(x.createdAt))}`,
  }));
  const href = `/generate?room=${encodeURIComponent(room)}&dim=${chosen.w}x${chosen.d}&style=${encodeURIComponent(style)}&color=${encodeURIComponent(color)}` as Route;
  const preview = useMemo(
    () => planSvg(planKey, { floor: floors[style] ?? floors.Minimalis, accent: colors.find((c) => c.name === color)?.hex, size: chosen }),
    [planKey, style, color, chosen.w, chosen.d],
  );

  return (
    <div className="bench bench--home">
      <section className="board board--rooms" aria-label="Pilih ruangan">
        <HookRow items={roomItems} takenId={room} onTake={takeRoom} label="Kunci ruangan" scroll />
      </section>

      <Slip className="hang--span">
        <h1 className="slip__title">Rancang kamarmu</h1>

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
          <legend className="field__label">Warna aksen perabot</legend>
          <div className="caps">
            {colors.map((c) => (
              <button key={c.name} type="button" className="cap" aria-pressed={color === c.name} onClick={() => setColor(c.name)}>
                <span className="cap__dot" style={{ background: c.hex }} aria-hidden="true">
                  {color === c.name ? <Check size={18} strokeWidth={3} /> : null}
                </span>
                <span className="cap__name">{c.name}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend className="field__label">Ukuran</legend>
          <div className="blanks blanks--size">
            {presets.map((s) => {
              const small = s.w < need.w || s.d < need.d;
              return (
                <button key={s.id} type="button" className="blank" aria-pressed={size === s.id} disabled={small} title={small ? `${room} butuh minimal ${need.w}×${need.d} m` : undefined} onClick={() => setSize(s.id)}>
                  {size === s.id ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : null}
                  {s.label}
                </button>
              );
            })}
            <button type="button" className="blank" aria-pressed={custom} onClick={() => setSize('custom')}>
              {custom ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : null}
              Ukuran lain
            </button>
          </div>
          {custom ? (
            <div className="dims">
              <label className="dims__field">
                Lebar (m)
                <input type="text" inputMode="numeric" placeholder="2 sampai 6" value={customW} aria-invalid={w.error ? true : undefined} aria-describedby="err-w" onChange={(e) => setCustomW(e.target.value)} />
                <span id="err-w" className="dims__error" role={w.error ? 'alert' : undefined}>
                  {w.error ?? ''}
                </span>
              </label>
              <label className="dims__field">
                Panjang (m)
                <input type="text" inputMode="numeric" placeholder="2 sampai 6" value={customD} aria-invalid={d.error ? true : undefined} aria-describedby="err-d" onChange={(e) => setCustomD(e.target.value)} />
                <span id="err-d" className="dims__error" role={d.error ? 'alert' : undefined}>
                  {d.error ?? ''}
                </span>
              </label>
            </div>
          ) : null}
        </fieldset>

        <div className="act-dock">
          {valid ? (
            <Link href={href} className="act">
              Buat denah {room}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          ) : (
            <>
              <button type="button" className="act" disabled aria-describedby="act-reason">
                Buat denah
              </button>
              <p id="act-reason" className="act__reason">
                {reason}
              </p>
            </>
          )}
        </div>
      </Slip>

      <section className="board board--preview" aria-label="Pratinjau denah">
        <h2 className="plate">Pratinjau {room} {chosen.w}×{chosen.d} m</h2>
        <div className="preview" dangerouslySetInnerHTML={{ __html: preview }} />
        <p className="board__note">Denah indikatif, ukur ulang kamarmu sebelum membeli.</p>
      </section>

      <section className="board board--saved" aria-label="Desain tersimpan">
        <h2 className="plate">Tersimpan</h2>
        {savedItems.length ? (
          <HookRow items={savedItems} hrefFor={(id) => `/design/${id}` as Route} label="Desain tersimpan" scroll />
        ) : (
          <p className="board__note">Belum ada denah di papan. Buat denah, lalu gantung di sini.</p>
        )}
      </section>
    </div>
  );
}
