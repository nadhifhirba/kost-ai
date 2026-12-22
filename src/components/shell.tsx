"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { planAccentItems, planLegend, type PlanKey } from '@/lib/plan';
import { monthLabel, useDesignStore, type Installment } from '@/lib/store';
import { Lockup } from '@/components/logo';

const links = [
  { href: '/', label: 'Atur kamar' },
  { href: '/generate', label: 'Denah' },
  { href: '/produk', label: 'Perabot' },
  { href: '/inspirasi', label: 'Inspirasi' },
] as const;

export const rupiahShort = (n: number) =>
  n >= 1000000 ? `Rp ${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(n / 1000000)} jt` : `Rp ${Math.round(n / 1000)} rb`;

export const rupiah = (n: number) => `Rp ${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(n)}`;

export function useStoreReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const off = useDesignStore.persist.onFinishHydration(() => setReady(true));
    if (useDesignStore.persist.hasHydrated()) setReady(true);
    else void useDesignStore.persist.rehydrate();
    return off;
  }, []);
  return ready;
}

export function SiteHeader() {
  const pathname = usePathname();
  useStoreReady();
  const count = useDesignStore((s) => s.designs.length);
  return (
    <header className="top">
      <div className="top__row">
        <Link href="/" className="brand" aria-label="Betah, ke beranda">
          <Lockup className="brand__lockup" />
        </Link>
        <Link href="/#tersimpan" className="pill">
          Tersimpan <b>{count}</b>
        </Link>
      </div>
      <nav className="nav" aria-label="Navigasi utama">
        {links.map((l) => {
          const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
          return (
            <Link key={l.href} href={l.href} className="nav__link" aria-current={active ? 'page' : undefined}>
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export function Tile({ src, color, alt = '', size = 'md' }: { src: string; color: string; alt?: string; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span className={`tile tile--${size}`} style={{ background: color }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={800} height={800} decoding="async" />
    </span>
  );
}

export type Row = {
  n: number;
  name: string;
  img: string;
  color: string;
  note?: string;
  price?: number;
  priceText?: string;
  shop?: string;
  accent?: string;
  href?: string;
  linkLabel?: string;
  button?: boolean;
};

export function ItemList({ rows, label }: { rows: Row[]; label: string }) {
  return (
    <ol className="items" aria-label={label}>
      {rows.map((r) => (
        <li key={r.n} id={`item-${r.n}`} className="item">
          <Tile src={r.img} color={r.color} size="md" />
          <div className="item__text">
            <h3 className="item__name">
              <span className="no">{r.n}</span>
              {r.name}
            </h3>
            {r.note ? <p className="item__note">{r.note}</p> : null}
            <p className="item__meta">
              {r.shop && r.href && r.button === false ? (
                <a className="item__shop" href={r.href} target="_blank" rel="noreferrer" aria-label={`${r.linkLabel ?? `Cari ${r.name} di ${r.shop}`}, buka di tab baru`}>
                  {r.shop}
                  <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
                </a>
              ) : r.shop ? (
                <span>{r.shop}</span>
              ) : null}
              {r.accent ? (
                <span className="item__accent">
                  <i style={{ background: r.accent }} aria-hidden="true" />
                  Aksen
                </span>
              ) : null}
            </p>
          </div>
          {r.price !== undefined || r.priceText || (r.href && r.button !== false) ? (
            <div className="item__buy">
              {r.price !== undefined ? <b className="price">{rupiah(r.price)}</b> : null}
              {r.priceText ? <b className="price price--range">{r.priceText}</b> : null}
              {r.href && r.button !== false ? (
                <a className="ghost" href={r.href} target="_blank" rel="noreferrer" aria-label={r.linkLabel ? `${r.linkLabel}, buka di tab baru` : undefined}>
                  Cari di {r.shop}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function TotalBar({ label, total, children, dock = false }: { label: string; total: number; children?: ReactNode; dock?: boolean }) {
  return (
    <div className={dock ? 'total total--dock' : 'total'}>
      <div>
        <span className="total__label">{label}</span>
        <b className="total__sum">{rupiah(total)}</b>
      </div>
      {children}
    </div>
  );
}

export function PlanSheet({
  drawing,
  plan,
  size,
  busy = false,
  style,
  accentName,
  accentHex,
  invalid = false,
}: {
  invalid?: boolean;
  drawing: string;
  plan: PlanKey;
  size: { w: number; d: number };
  busy?: boolean;
  style?: string;
  accentName?: string;
  accentHex?: string;
}) {
  const legend = planLegend(plan, size);
  const fmt = (v: number) => v.toFixed(2).replace('.', ',');
  return (
    <figure className="sheet" data-drawing={busy ? 'true' : 'false'} data-invalid={invalid ? 'true' : undefined}>
      <figcaption className="sheet__head">
        <h2 className="sheet__title">{legend.title}</h2>
        <span className="mono">Denah lantai · utara di atas</span>
      </figcaption>
      <div className="sheet__plan" dangerouslySetInnerHTML={{ __html: drawing }} />
      {invalid ? <span className="plan-void">Ukuran belum valid</span> : null}
      <dl className="strip">
        <div className="strip__wide">
          <dt>Catatan</dt>
          <dd>Denah indikatif, ukur ulang kamarmu sebelum membeli.</dd>
        </div>
        <div>
          <dt>Ukuran</dt>
          <dd>
            <span>{fmt(size.w)} ×</span> <span>{fmt(size.d)} m</span>
          </dd>
        </div>
        <div>
          <dt>Luas</dt>
          <dd>{legend.area} m²</dd>
        </div>
        {style ? (
          <div>
            <dt>Gaya</dt>
            <dd>{style}</dd>
          </div>
        ) : null}
        {accentName ? (
          <div>
            <dt>Aksen</dt>
            <dd>
              {accentHex ? <i className="strip__dot" style={{ background: accentHex }} aria-hidden="true" /> : null}
              {accentName}
            </dd>
          </div>
        ) : null}
        <div className="strip__wide">
          <dt>Garis putus-putus</dt>
          <dd>Lantai yang masih bebas. Tiap kotak 1 × 1 m.</dd>
        </div>
      </dl>
    </figure>
  );
}

export function Facts({ plan, size, style, accentName }: { plan: PlanKey; size: { w: number; d: number }; style?: string; accentName?: string }) {
  const legend = planLegend(plan, size, style);
  const accent = planAccentItems(plan);
  return (
    <section className="facts" aria-label="Cek muat">
      <h2 className="h2">Cek muat</h2>
      <ul className="facts__list">
        {legend.facts.map((fact, i) => (
          <li key={i} className="facts__row">
            {fact.n ? <span className="no">{fact.n}</span> : <span className="facts__dot" aria-hidden="true" />}
            <span>
              {fact.n ? <strong>{legend.items[fact.n - 1].short}. </strong> : null}
              {fact.text}
            </span>
          </li>
        ))}
        {accentName && accent.length ? (
          <li className="facts__row">
            <span className="facts__dot" aria-hidden="true" />
            <span>
              Warna aksen {accentName.toLowerCase()} dipakai di {accent.map((a) => `${a.short.toLowerCase()} (${a.n})`).join(', ')}.
            </span>
          </li>
        ) : null}
      </ul>
    </section>
  );
}

const MIN_BUDGET = 100000;
const MAX_BUDGET = 100000000;
const digits = (value: string) => value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
const grouped = (value: string) => (value ? new Intl.NumberFormat('id-ID').format(Number(value)) : '');

export function Cicilan({
  rows,
  months,
  month,
  onMonth,
  drawing,
}: {
  rows: Installment[];
  months: number;
  month: number | null;
  onMonth: (month: number | null) => void;
  drawing: string;
}) {
  const budget = useDesignStore((s) => s.budget);
  const setBudget = useDesignStore((s) => s.setBudget);
  const [text, setText] = useState(String(budget));
  useEffect(() => setText(String(budget)), [budget]);

  const raw = digits(text);
  const value = Number(raw);
  const error = !raw
    ? 'Isi uang yang sanggup kamu sisihkan tiap bulan.'
    : value < MIN_BUDGET
      ? `Minimal ${rupiah(MIN_BUDGET)} per bulan.`
      : value > MAX_BUDGET
        ? `Maksimal ${rupiah(MAX_BUDGET)} per bulan.`
        : null;

  const change = (next: string) => {
    const clean = digits(next);
    setText(clean);
    const n = Number(clean);
    if (clean && n >= MIN_BUDGET && n <= MAX_BUDGET) setBudget(n);
    else if (month !== null) onMonth(null);
  };

  const byMonth = new Map<number, Installment[]>();
  for (const row of rows) byMonth.set(row.month, [...(byMonth.get(row.month) ?? []), row]);
  const steps = [...byMonth.entries()];

  return (
    <section className="cicil" aria-labelledby="cicil-title">
      <div className="cicil__head">
        <h2 id="cicil-title" className="h2">
          Cicil sampai lengkap
        </h2>
        <p className="cicil__lede">
          Beli satu per satu dengan uang bulananmu, mulai dari yang paling perlu. Pilih bulannya, denah menunjukkan barang yang sudah ada.
        </p>
      </div>

      <div className="cicil__budget">
        <label htmlFor="budget" className="cicil__label">
          Sanggup belanja per bulan
        </label>
        <span className="cicil__field" data-invalid={error ? 'true' : 'false'}>
          <span aria-hidden="true">Rp</span>
          <input
            id="budget"
            inputMode="numeric"
            autoComplete="off"
            value={grouped(raw)}
            aria-invalid={error ? true : undefined}
            aria-describedby="budget-note"
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => change(e.target.value)}
          />
        </span>
        <p id="budget-note" className={error ? 'cicil__error' : 'cicil__hint'}>
          {error ? `${error} Urutan belanja di bawah menunggu angka yang benar.` : (months <= 1 ? 'Semua barang bisa dibeli bulan ini.' : `Kamar lengkap pada ${monthLabel(months - 1)}, belanja bertahap ${months} bulan mulai bulan ini.`)}
        </p>
      </div>

      <div className="cicil__body" data-stale={error ? 'true' : 'false'} aria-hidden={error ? true : undefined}>
        <figure className="cicil__plan">
          <div dangerouslySetInnerHTML={{ __html: drawing }} />
          <figcaption>{month === null ? 'Semua barang terpasang.' : `Isi kamar pada ${monthLabel(month - 1)}. Kotak putus-putus belum dibeli.`}</figcaption>
        </figure>
        <ol className="cicil__steps">
          {steps.map(([m, items]) => {
            const spend = items.reduce((sum, item) => sum + item.price, 0);
            const prev = steps[steps.findIndex(([k]) => k === m) - 1]?.[0] ?? 0;
            const wait = m - prev - 1;
            return (
              <li key={m}>
                <button type="button" className="cicil__step" aria-pressed={month === m} disabled={Boolean(error)} onClick={() => onMonth(month === m ? null : m)}>
                  <span className="cicil__when">
                    {monthLabel(m - 1)}
                    {wait > 0 ? <small>setelah menabung {wait + 1} bulan</small> : null}
                  </span>
                  <span className="cicil__what">
                    {items.map((item) => (
                      <span key={item.ref}>
                        <span className="no">{item.ref}</span>
                        {item.name}
                      </span>
                    ))}
                  </span>
                  <b className="cicil__spend">{rupiah(spend)}</b>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      {month !== null && !error ? (
        <button type="button" className="cta cta--line cicil__all" onClick={() => onMonth(null)}>
          Tampilkan denah lengkap
        </button>
      ) : null}
    </section>
  );
}
