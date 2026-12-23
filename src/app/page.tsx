"use client";

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ItemList, PlanSheet, TotalBar, rupiah } from '@/components/shell';
import { Mark } from '@/components/logo';
import { planLegend, planSvg, tileColor } from '@/lib/plan';
import { colors, defaultColor, minSize, paletteFills, planForRoom, productsFor, useDesignStore, withExtras } from '@/lib/store';

const rooms = ['Kamar Tidur', 'Ruang Tamu', 'Dapur Mini', 'Kamar Mandi', 'Area Kerja'] as const;
const presets = [
  { id: '2x2', label: '2×2 m', w: 2, d: 2 },
  { id: '2x3', label: '2×3 m', w: 2, d: 3 },
  { id: '3x3', label: '3×3 m', w: 3, d: 3 },
  { id: '3x4', label: '3×4 m', w: 3, d: 4 },
  { id: '4x4', label: '4×4 m', w: 4, d: 4 },
] as const;
const styles = ['Minimalis', 'Japandi', 'Industrial', 'Skandinavia', 'Bohemia', 'Modern'] as const;
const floors: Record<string, string> = {
  Minimalis: '#FFFDF9',
  Japandi: '#FBF6EA',
  Industrial: '#ECE8E0',
  Skandinavia: '#F7F4EC',
  Bohemia: '#F6EBDD',
  Modern: '#FFFFFF',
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

export default function HomePage() {
  const designs = useDesignStore((s) => s.designs);
  const extras = useDesignStore((s) => s.extras);
  const [room, setRoom] = useState<string>('Kamar Tidur');
  const [size, setSize] = useState<string>('3x3');
  const [customW, setCustomW] = useState('3');
  const [customD, setCustomD] = useState('3');
  const [style, setStyle] = useState<string>('Japandi');
  const [color, setColor] = useState<string>(defaultColor);
  const [restored, setRestored] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const newest = useMemo(() => [...designs].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [designs]);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem('betah-pilihan') ?? 'null');
      if (saved && typeof saved === 'object') {
        if (typeof saved.room === 'string') setRoom(saved.room);
        if (typeof saved.size === 'string') setSize(saved.size);
        if (typeof saved.customW === 'string') setCustomW(saved.customW);
        if (typeof saved.customD === 'string') setCustomD(saved.customD);
        if (typeof saved.style === 'string') setStyle(saved.style);
        if (typeof saved.color === 'string') setColor(saved.color);
      }
    } catch {}
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem('betah-pilihan', JSON.stringify({ room, size, customW, customD, style, color }));
    } catch {}
  }, [restored, room, size, customW, customD, style, color]);

  const need = minSize(room);
  const tooSmall = presets.filter((p) => p.w < need.w || p.d < need.d).map((p) => p.label);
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
  const accent = colors.find((c) => c.name === color);
  const href = `/generate?room=${encodeURIComponent(room)}&dim=${chosen.w}x${chosen.d}&style=${encodeURIComponent(style)}&color=${encodeURIComponent(color)}` as Route;

  const drawing = useMemo(
    () => planSvg(planKey, { floor: floors[style] ?? floors.Minimalis, accent: accent?.hex, size: chosen, style, fills: paletteFills(color) }),
    [planKey, style, accent?.hex, chosen.w, chosen.d],
  );
  const products = useMemo(() => withExtras(productsFor(planKey, paletteFills(color), chosen, style), extras), [planKey, extras, color, chosen.w, chosen.d, style]);
  const extraCount = products.filter((p) => p.extra).length;
  const total = products.reduce((sum, p) => sum + p.price, 0);
  const label = planLegend(planKey, chosen).title;
  const drawKey = `${planKey}-${style}-${color}-${chosen.w}x${chosen.d}`;
  const firstKey = useRef<string | null>(null);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (!restored || moved) return;
    if (firstKey.current === null) firstKey.current = drawKey;
    else if (firstKey.current !== drawKey) setMoved(true);
  }, [restored, drawKey, moved]);

  const makeCta = (slot: string, reasonId: string) => (
    <div className={slot}>
      {valid ? (
        <Link href={href} className="make" aria-label={`Buat denah ${room.toLowerCase()}, ${style} ${chosen.w}×${chosen.d} m, ${products.length} barang ${rupiah(total)}`}>
          <span className="make__long">
            Buat denah<span className="make__spec"> {room.toLowerCase()}, {style}</span> {chosen.w}×{chosen.d} m,{' '}
            <span className="mono">{rupiah(total)}</span>
          </span>
          <span className="make__short">
            Buat denah, <span className="mono">{rupiah(total)}</span>
          </span>
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      ) : (
        <div className="make-row">
          <button type="button" className="make" disabled aria-describedby={reasonId}>
            Buat denah
            <ArrowRight size={20} aria-hidden="true" />
          </button>
          <p id={reasonId} className="pick__reason">
            Perbaiki {w.error ? 'lebar' : 'panjang'} di atas dulu, denah belum bisa dibuat.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <>
      <section className="hero" aria-labelledby="judul" data-still={moved ? undefined : 'true'}>
        <div className="hero__copy">
          <h1 id="judul" className="h1">
            Kamar kos kecil, isinya pas.
          </h1>
          <div className="hero__intro">
          <p className="lead">Pilih ukuran dan gaya, kami tata perabot dan hitung harganya.</p>
          <a className="jump" href="#denah">
            <span>
              Lihat denah {chosen.w}×{chosen.d} m, <span className="mono">{rupiah(total)}</span>
            </span>
          </a>
          </div>
          <figure className="peek" aria-label={`Pratinjau denah ${label}`} data-invalid={valid ? undefined : 'true'}>
            <div key={drawKey} className="peek__plan" dangerouslySetInnerHTML={{ __html: drawing }} />
            {valid ? null : <span className="plan-void">Ukuran belum valid</span>}
            <figcaption className="peek__cap">
              <b>{label}</b>
              <span>
                {products.length} barang · <b className="mono">{rupiah(total)}</b>
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="pick" role="group" aria-label="Pilihan kamar">
          <fieldset className="pick__row">
            <legend className="pick__label">Ruangan</legend>
            <div className="chips">
              {rooms.map((r) => (
                <button key={r} type="button" className="chip" aria-pressed={room === r} onClick={() => takeRoom(r)}>
                  {r}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="pick__row">
            <legend className="pick__label">Ukuran</legend>
            <div className="chips">
              {presets.map((s) => {
                const small = s.w < need.w || s.d < need.d;
                return (
                  <button key={s.id} type="button" className="chip" aria-pressed={size === s.id} aria-disabled={small ? true : undefined} aria-describedby={small ? 'size-hint' : undefined} onClick={() => (small ? undefined : setSize(s.id))}>
                    {s.label}
                  </button>
                );
              })}
              <button type="button" className="chip" aria-pressed={custom} onClick={() => setSize('custom')}>
                Ukuran lain
              </button>
            </div>
            {tooSmall.length ? (
              <p id="size-hint" className="pick__hint">
                {tooSmall.length > 1 ? `${tooSmall.slice(0, -1).join(', ')} dan ${tooSmall[tooSmall.length - 1]}` : tooSmall[0]} terlalu kecil untuk {room.toLowerCase()}, perabotnya butuh minimal {need.w}×{need.d} m.
              </p>
            ) : null}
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

          <fieldset className="pick__row">
            <legend className="pick__label">Gaya</legend>
            <div className="chips">
              {styles.map((s) => (
                <button key={s} type="button" className="chip" aria-pressed={style === s} onClick={() => setStyle(s)}>
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          {makeCta('make-slot make-slot--phone', 'make-reason-phone')}

          <fieldset className="pick__row">
            <legend className="pick__label">Warna aksen</legend>
            <div className="dots">
              {colors.map((c) => (
                <button key={c.name} type="button" className="dot" aria-pressed={color === c.name} onClick={() => setColor(c.name)}>
                  <span className="dot__swatch" style={{ background: c.hex }} aria-hidden="true">
                    {color === c.name ? <Check size={16} strokeWidth={3} /> : null}
                  </span>
                  <span className="dot__name">{c.name}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {makeCta('make-slot make-slot--wide', 'make-reason')}
        </div>
      </section>

      <section className="split split--home" aria-label="Pratinjau denah dan belanja" data-still={moved ? undefined : 'true'}>
        <div className="split__plan" id="denah">
          <PlanSheet key={drawKey} invalid={!valid} drawing={drawing} plan={planKey} size={chosen} style={style} accentName={color} accentHex={accent?.hex} />
        </div>
        <div className="split__list">
          <h2 className="h2 h2--row">
            Yang perlu kamu beli <small>{products.length} barang</small>
          </h2>
          <ItemList
            label={`Belanja ${label}`}
            rows={products.map((p) => ({
              n: p.ref ?? 0,
              name: p.name,
              img: p.img ?? '/products/meja.svg',
              color: p.color ?? tileColor(0),
              shop: p.shop,
              price: p.price,
              note: p.extra ? 'Dari halaman Perabot. Tidak digambar di denah.' : undefined,
              accent: p.accent ? accent?.hex : undefined,
              href: p.affiliateUrl,
              linkLabel: `Cari ${p.name} di ${p.shop}`,
              button: false,
            }))}
          />
          <TotalBar label="Total perkiraan" total={total}>
            {valid ? (
              <Link href={href} className="cta cta--butter">
                Lihat denah lengkap
              </Link>
            ) : (
              <span className="total__note">Perbaiki ukuran kamar dulu.</span>
            )}
          </TotalBar>
          <p className="fine">
            Harga perkiraan per 10 Desember 2026{extraCount ? `, termasuk ${extraCount} tambahan dari Perabot` : ''}.
          </p>
        </div>
      </section>

      <section id="tersimpan" className="saved" aria-labelledby="tersimpan-judul">
        <h2 id="tersimpan-judul" className="h2">
          Denah tersimpan
        </h2>
        {designs.length ? (
          <ul className="saved__grid" id="tersimpan-daftar">
            {newest.slice(0, showAll ? newest.length : 3).map((x, i) => {
              const sum = x.products.reduce((s, p) => s + p.price, 0);
              return (
                <li key={x.id}>
                  <Link href={`/design/${x.id}` as Route} className="card" aria-label={`Buka ${x.roomType} ${x.style}, ${x.dimensions}`}>
                    <span className="card__thumb" style={{ background: tileColor(i) }} dangerouslySetInnerHTML={{ __html: x.drawing }} />
                    <span className="card__body">
                      <b className="card__title">
                        {x.roomType} {x.style}
                      </b>
                      <span className="card__meta">
                        {x.dimensions} · {shortDate.format(new Date(x.createdAt))}
                      </span>
                      <b className="card__price">{rupiah(sum)}</b>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : null}
        {newest.length > 3 ? (
          <button type="button" className="cta cta--line saved__more" aria-expanded={showAll} aria-controls="tersimpan-daftar" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Tampilkan 3 terbaru' : `Lihat semua (${newest.length})`}
          </button>
        ) : null}
        {designs.length ? null : (
          <div className="saved__empty">
            <Mark className="empty__mark" />
            <p className="fine">Belum ada denah tersimpan. Buat denah, lalu simpan di sini.</p>
          </div>
        )}
      </section>
    </>
  );
}
