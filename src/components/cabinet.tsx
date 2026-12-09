"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Route } from 'next';
import { planLegend, type PlanKey } from '@/lib/plan';

const plates = [
  { href: '/', label: 'Papan' },
  { href: '/generate', label: 'Konsep' },
  { href: '/inspirasi', label: 'Inspirasi' },
  { href: '/produk', label: 'Produk' },
] as const;

export function CabinetHeader() {
  return (
    <header className="header">
      <Link href="/" className="wordmark" aria-label="Gantungan, papan kunci">
        <svg className="wordmark__hook" viewBox="0 0 28 40" aria-hidden="true">
          <circle cx="14" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M14 13.5v14a6 6 0 0 1-12 0" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" />
          <path d="M14 22h9v5h-9z" fill="currentColor" />
        </svg>
        Gantungan
      </Link>
    </header>
  );
}

export function Dock() {
  const pathname = usePathname();
  return (
    <nav className="dock" aria-label="Navigasi utama">
      {plates.map((plate) => {
        const active = plate.href === '/' ? pathname === '/' : pathname.startsWith(plate.href);
        return (
          <Link key={plate.href} href={plate.href} className="dock__plate" aria-current={active ? 'page' : undefined}>
            {plate.label}
          </Link>
        );
      })}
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
        {chosen ? (
          <span className="key__chosen">
            <Check size={14} strokeWidth={3} aria-hidden="true" />
            Dipilih
          </span>
        ) : null}
      </span>
    </>
  );
}

export function RedTag({ label }: { label: string }) {
  return (
    <span className="redtag">
      <span className="redtag__cord" aria-hidden="true" />
      <span className="redtag__body">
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
            {hrefFor ? (
              <Link href={hrefFor(item.id)} className="key">
                <KeyFace item={item} chosen={false} />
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

export function PlanSheet({ drawing, plan, size, busy = false }: { drawing: string; plan: PlanKey; size: { w: number; d: number }; busy?: boolean }) {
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
            {legend.items.map((item) => (
              <li key={item.n} className="legend__row">
                <span className="legend__n">{item.n}</span>
                <span className="legend__name">{item.short}</span>
                <span className="legend__dim">
                  {item.w}×{item.d} cm
                </span>
              </li>
            ))}
          </ol>
          <p className="sheet__fact">Luas lantai {legend.area} m². Garis putus-putus = kotak 1 × 1 m.</p>
          <p className="sheet__fact">Denah indikatif, ukur ulang kamarmu sebelum membeli.</p>
        </div>
      </div>
    </figure>
  );
}

export const pad = (n: number) => String(n).padStart(2, '0');
