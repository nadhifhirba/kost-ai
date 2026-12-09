"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Route } from 'next';

const plates = [
  { href: '/', label: 'Papan' },
  { href: '/generate', label: 'Konsep' },
  { href: '/inspirasi', label: 'Inspirasi' },
  { href: '/produk', label: 'Produk' },
] as const;

const dateFmt = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' });

function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="header__clock" aria-live="off">
      {now ? (
        <>
          <span className="header__date">{dateFmt.format(now)}</span>
          <time dateTime={now.toISOString()}>{timeFmt.format(now)}</time>
        </>
      ) : null}
    </p>
  );
}

export function CabinetHeader() {
  return (
    <header className="header">
      <Link href="/" className="wordmark" aria-label="Gantungan, papan kunci">
        Gantungan
      </Link>
      <Clock />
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

export function KeyBlade() {
  return (
    <svg className="key__blade" viewBox="0 0 24 72" aria-hidden="true">
      <circle cx="12" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M10 17h4v51h-4zM14 44h6v4h-6zM14 54h4v4h-4zM14 62h7v4h-7z" fill="currentColor" />
    </svg>
  );
}

export type HookItem = {
  id: string;
  numeral: string;
  name: string;
  sub?: string;
};

const drops = [8, 24, 12, 32, 16, 28, 4, 20];
const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 0.5];

function KeyFace({ item }: { item: HookItem }) {
  return (
    <>
      <span className="key__ring" aria-hidden="true" />
      <span className="key__tag">
        <span className="key__eyelet" aria-hidden="true" />
        <span className="key__num">{item.numeral}</span>
        <span className="key__name">{item.name}</span>
        {item.sub ? <span className="key__sub">{item.sub}</span> : null}
      </span>
      <KeyBlade />
    </>
  );
}

function RedTag({ label }: { label: string }) {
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
  takenLabel = 'Diambil',
}: {
  items: HookItem[];
  takenId?: string;
  onTake?: (id: string) => void;
  hrefFor?: (id: string) => Route;
  label: string;
  scroll?: boolean;
  takenLabel?: string;
}) {
  return (
    <ul className="hooks" data-scroll={scroll ? 'true' : 'false'} aria-label={label} style={{ ['--count' as string]: items.length }}>
      {items.map((item, index) => {
        const taken = item.id === takenId;
        const style = { ['--drop' as string]: `${drops[index % drops.length]}px`, ['--tilt' as string]: `${tilts[index % tilts.length]}deg` };
        return (
          <li key={item.id} className="hook" style={style}>
            <span className="hook__screw" aria-hidden="true" />
            {hrefFor ? (
              <Link href={hrefFor(item.id)} className="key">
                <KeyFace item={item} />
              </Link>
            ) : (
              <button
                type="button"
                className="key"
                aria-pressed={taken}
                aria-label={taken ? `${item.name}, ${takenLabel.toLowerCase()}` : `Ambil ${item.name}`}
                onClick={() => onTake?.(item.id)}
              >
                {taken ? <RedTag key={item.id} label={takenLabel} /> : <KeyFace item={item} />}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Slip({ numeral, children, small = false }: { numeral: ReactNode; children: ReactNode; small?: boolean }) {
  return (
    <aside className="slip">
      <span className="slip__eyelet" aria-hidden="true" />
      <p className="slip__numeral" data-small={small ? 'true' : 'false'} aria-hidden="true">
        {numeral}
      </p>
      {children}
    </aside>
  );
}

export const pad = (n: number) => String(n).padStart(2, '0');
