"use client";

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { HookRow, Slip, pad } from '@/components/cabinet';
import { marketplaceSearch } from '@/lib/store';

const products = [
  { name: 'Meja lipat dinding', price: 785000, note: 'Terlipat setebal 6 cm, muat di dinding 2×2 m.', query: 'meja lipat dinding minimalis' },
  { name: 'Rak besi hitam', price: 980000, note: 'Lima susun, lebar 60 cm, kuat 15 kg per rak.', query: 'rak besi hitam minimalis' },
  { name: 'Lampu meja hangat', price: 275000, note: 'Bohlam 2700K, kabel 1,5 m, colokan biasa.', query: 'lampu meja cahaya hangat kamar' },
  { name: 'Cermin LED bulat', price: 575000, note: 'Diameter 50 cm, tiga mode cahaya, tempel di dinding.', query: 'cermin led bulat kamar mandi' },
  { name: 'Keranjang laundry', price: 180000, note: 'Lebar 28 cm, berdiri di sela lemari dan pintu.', query: 'keranjang laundry slim' },
  { name: 'Papan pegboard', price: 265000, note: 'Panel 60 cm dengan 12 kait dan 2 keranjang kecil.', query: 'pegboard organizer meja kerja' },
] as const;

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const thousands = (n: number) => `${Math.round(n / 1000)}rb`;

export default function ProdukBoard() {
  const [picked, setPicked] = useState(0);
  const p = products[picked];
  const items = products.map((x, i) => ({ id: String(i), numeral: pad(i + 1), name: x.name, sub: thousands(x.price) }));

  return (
    <div className="bench">
      <section className="board" aria-label="Papan label harga">
        <HookRow items={items} takenId={String(picked)} onTake={(id) => setPicked(Number(id))} label="Enam perabot" scroll />
        <p className="board__note">Perabot yang muat di kamar kos. Harga perkiraan per 10 Desember 2026.</p>
      </section>

      <Slip>
        <h1 className="slip__title">{p.name}</h1>
        <p className="slip__lead">{p.note}</p>
        <p className="slip__price figure">{rupiah.format(p.price)}</p>
        <div className="act-row">
          <a className="act act--line" href={marketplaceSearch('Tokopedia', p.query)} target="_blank" rel="noreferrer" aria-label={`Cari ${p.name} di Tokopedia`}>
            Cari {p.name} di Tokopedia
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="act act--line" href={marketplaceSearch('Shopee', p.query)} target="_blank" rel="noreferrer" aria-label={`Cari ${p.name} di Shopee`}>
            Cari {p.name} di Shopee
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </Slip>
    </div>
  );
}
