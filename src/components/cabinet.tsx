"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Check } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Route } from 'next';
import { planAccentItems, planLegend, type PlanKey } from '@/lib/plan';

const plates = [
  { href: '/', label: 'Rancang' },
  { href: '/generate', label: 'Denah' },
  { href: '/inspirasi', label: 'Inspirasi' },
  { href: '/produk', label: 'Produk' },
] as const;

function PlateLinks({ className }: { className: string }) {
  const pathname = usePathname();
  return (
    <>
      {plates.map((plate) => {
        const active = plate.href === '/' ? pathname === '/' : pathname.startsWith(plate.href);
        return (
          <Link key={plate.href} href={plate.href} className={className} aria-current={active ? 'page' : undefined}>
            {plate.label}
          </Link>
        );
      })}
    </>
  );
}

export function CabinetHeader() {
  return (
    <header className="header">
      <Link href="/" className="wordmark" aria-label="Gantungan, papan kunci">
        <svg className="wordmark__key" viewBox="0 0 40 24" aria-hidden="true">
          <circle cx="8" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="3.5" />
          <circle cx="8" cy="12" r="1.8" fill="currentColor" />
          <path d="M14.5 12H38M30 12v7M35 12v5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" />
        </svg>
        Gantungan
      </Link>
      <nav className="topnav" aria-label="Navigasi utama">
        <PlateLinks className="topnav__link" />
      </nav>
    </header>
  );
}

export function Dock() {
  return (
    <nav className="dock" aria-label="Navigasi bawah">
      <PlateLinks className="dock__plate" />
    </nav>
  );
}

export type HookItem = {
  id: string;
  numeral?: string;
  name: string;
  sub?: string;
};

function KeyFace({ item, chosen }: { item: HookItem; chosen: boolean }) {
  return (
    <>
      <span className="key__ring" aria-hidden="true" />
      <span className="key__tag">
        <span className="key__eyelet" aria-hidden="true" />
        {item.numeral ? <span className="key__num">{item.numeral}</span> : null}
        <span className="key__name">{item.name}</span>
        {item.sub ? <span className="key__sub">{item.sub}</span> : null}
        {chosen ? <Check className="key__check" size={18} strokeWidth={3} aria-hidden="true" /> : null}
      </span>
    </>
  );
}

export function VacantTag({ label }: { label: string }) {
  return (
    <span className="vacanttag">
      <span className="vacanttag__cord" aria-hidden="true" />
      <span className="vacanttag__body">
        <span className="key__eyelet" aria-hidden="true" />
        {label}
      </span>
    </span>
  );
}

export function HookRow({
  items,
  takenId,
  onTake,
  hrefFor,
  label,
  scroll = false,
}: {
  items: HookItem[];
  takenId?: string;
  onTake?: (id: string) => void;
  hrefFor?: (id: string) => Route;
  label: string;
  scroll?: boolean;
}) {
  return (
    <ul className="hooks" data-scroll={scroll ? 'true' : 'false'} aria-label={label} style={{ ['--count' as string]: items.length }}>
      {items.map((item) => {
        const chosen = item.id === takenId;
        return (
          <li key={item.id} className="hook">
            <span className="hook__screw" aria-hidden="true" />
            {chosen ? <span className="hook__empty" aria-hidden="true" /> : null}
            {hrefFor ? (
              <Link href={hrefFor(item.id)} className="key">
                <KeyFace item={item} chosen={false} />
                <span className="key__open">
                  Buka
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ) : (
              <button
                type="button"
                className="key"
                aria-pressed={chosen}
                aria-label={`${item.name}${item.sub ? `, ${item.sub.replace('\n', ' ')}` : ''}${chosen ? ', dipilih' : ''}`}
                onClick={() => onTake?.(item.id)}
              >
                <KeyFace item={item} chosen={chosen} />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Slip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`hang${className ? ` ${className}` : ''}`}>
      <span className="hang__screw" aria-hidden="true" />
      <span className="hang__cord" aria-hidden="true" />
      <aside className="slip">
        <span className="slip__eyelet" aria-hidden="true" />
        {children}
      </aside>
    </div>
  );
}

export function PlanSheet({ drawing, plan, size, busy = false, linkRows = false }: { drawing: string; plan: PlanKey; size: { w: number; d: number }; busy?: boolean; linkRows?: boolean }) {
  const legend = planLegend(plan, size);
  return (
    <figure className="sheet" data-drawing={busy ? 'true' : 'false'}>
      <figcaption className="sheet__title">
        <span className="sheet__name">{legend.title}</span>
        <span className="sheet__sub">Denah lantai, utara di atas</span>
      </figcaption>
      <div className="sheet__body">
        <div className="sheet__plan" dangerouslySetInnerHTML={{ __html: drawing }} />
        <div className="sheet__key">
          <h2 className="sheet__h">Perabot</h2>
          <ol className="legend">
            {legend.items.map((item) => {
              const inner = (
                <>
                  <span className="legend__n">{item.n}</span>
                  <span className="legend__name">{item.label}</span>
                </>
              );
              return (
                <li key={item.n} className="legend__row">
                  {linkRows ? (
                    <a className="legend__link" href={`#item-${item.n}`}>
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ol>
          <p className="sheet__fact">Luas lantai {legend.area} m². Garis putus-putus = kotak 1×1 m.</p>
          <p className="sheet__fact">Denah indikatif, ukur ulang kamarmu sebelum membeli.</p>
        </div>
      </div>
    </figure>
  );
}

export function Facts({ plan, size, accentName }: { plan: PlanKey; size: { w: number; d: number }; accentName?: string }) {
  const legend = planLegend(plan, size);
  const accent = planAccentItems(plan);
  return (
    <div className="facts">
      <h2 className="field__label">Cek muat</h2>
      <ul className="facts__list">
        {legend.facts.map((fact, i) => (
          <li key={i} className="facts__row">
            {fact.n ? <span className="legend__n">{fact.n}</span> : <span className="facts__dot" aria-hidden="true" />}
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
    </div>
  );
}

export const pad = (n: number) => String(n).padStart(2, '0');
