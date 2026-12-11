"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { planAccentItems, planLegend, type PlanKey } from '@/lib/plan';
import { useDesignStore } from '@/lib/store';

const links = [
  { href: '/', label: 'Atur kamar' },
  { href: '/generate', label: 'Denah' },
  { href: '/produk', label: 'Perabot' },
  { href: '/inspirasi', label: 'Inspirasi' },
] as const;

export const rupiah = (n: number) => `Rp ${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(n)}`;

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 28V15a12 12 0 0 1 24 0v13z" fill="#E7BBA6" />
      <path d="M10 28V16a6 6 0 0 1 12 0v12z" fill="#F4EEE1" />
      <path d="M2 28h28" stroke="#33322E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const count = useDesignStore((s) => s.designs.length);
  return (
    <header className="top">
      <div className="top__row">
        <Link href="/" className="brand" aria-label="Betah, ke beranda">
          <Mark />
          Betah
        </Link>
        <Link href="/#tersimpan" className="pill">
          Tersimpan {count}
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
  shop?: string;
  accent?: string;
  href?: string;
  linkLabel?: string;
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
              {r.shop ? <span>{r.shop}</span> : null}
              {r.accent ? (
                <span className="item__accent">
                  <i style={{ background: r.accent }} aria-hidden="true" />
                  Aksen
                </span>
              ) : null}
            </p>
          </div>
          {r.price !== undefined || r.href ? (
            <div className="item__buy">
              {r.price !== undefined ? <b className="price">{rupiah(r.price)}</b> : null}
              {r.href ? (
                <a className="ghost" href={r.href} target="_blank" rel="noreferrer" aria-label={r.linkLabel}>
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

export function TotalBar({ label, total, children }: { label: string; total: number; children?: ReactNode }) {
  return (
    <div className="total">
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
}: {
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
    <figure className="sheet" data-drawing={busy ? 'true' : 'false'}>
      <figcaption className="sheet__head">
        <h2 className="sheet__title">{legend.title}</h2>
        <span className="mono">Denah lantai · utara di atas</span>
      </figcaption>
      <div className="sheet__plan" dangerouslySetInnerHTML={{ __html: drawing }} />
      <dl className="strip">
        <div className="strip__wide">
          <dt>Catatan</dt>
          <dd>Denah indikatif, ukur ulang kamarmu sebelum membeli.</dd>
        </div>
        <div>
          <dt>Ukuran</dt>
          <dd>
            {fmt(size.w)} × {fmt(size.d)} m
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
        <div>
          <dt>Kotak putus</dt>
          <dd>1 × 1 m</dd>
        </div>
      </dl>
    </figure>
  );
}

export function Facts({ plan, size, accentName }: { plan: PlanKey; size: { w: number; d: number }; accentName?: string }) {
  const legend = planLegend(plan, size);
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
