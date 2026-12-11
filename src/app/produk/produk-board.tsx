"use client";

import { ArrowUpRight } from 'lucide-react';
import { Tile, rupiah } from '@/components/shell';
import { marketplaceSearch } from '@/lib/store';

const products = [
  { name: 'Meja lipat dinding', price: 785000, note: 'Terlipat setebal 6 cm, muat di dinding 2×2 m.', query: 'meja lipat dinding minimalis', img: 'meja', color: '#C9D3BE' },
  { name: 'Rak besi hitam', price: 980000, note: 'Lima susun, lebar 60 cm, kuat 15 kg per rak.', query: 'rak besi hitam minimalis', img: 'rak-besi', color: '#B9CAD6' },
  { name: 'Lampu meja hangat', price: 275000, note: 'Bohlam 2700K, kabel 1,5 m, colokan biasa.', query: 'lampu meja cahaya hangat kamar', img: 'lampu-meja', color: '#F1DFA7' },
  { name: 'Cermin LED bulat', price: 575000, note: 'Diameter 50 cm, tiga mode cahaya, tempel di dinding.', query: 'cermin led bulat kamar mandi', img: 'cermin-led', color: '#E7BBA6' },
  { name: 'Keranjang laundry', price: 180000, note: 'Lebar 28 cm, berdiri di sela lemari dan pintu.', query: 'keranjang laundry slim', img: 'keranjang', color: '#E2D6BC' },
  { name: 'Papan pegboard', price: 265000, note: 'Panel 60 cm dengan 12 kait dan 2 keranjang kecil.', query: 'pegboard organizer meja kerja', img: 'pegboard', color: '#C9D3BE' },
] as const;

export default function ProdukBoard() {
  return (
    <>
      <div className="pagehead">
        <div>
          <h1 className="h1 h1--page">Perabot yang muat di kamar kos</h1>
          <p className="lead lead--page">Enam pilihan hemat tempat. Harga perkiraan per 10 Desember 2026, tautan membuka pencarian toko.</p>
        </div>
      </div>

      <ul className="grid">
        {products.map((p) => (
          <li key={p.name} className="product">
            <Tile src={`/products/${p.img}.webp`} color={p.color} alt={p.name} size="lg" />
            <div className="product__body">
              <h2 className="product__name">{p.name}</h2>
              <p className="product__note">{p.note}</p>
              <b className="price price--xl">{rupiah(p.price)}</b>
              <div className="product__shops">
                <a className="ghost" href={marketplaceSearch('Tokopedia', p.query)} target="_blank" rel="noreferrer" aria-label={`Cari ${p.name} di Tokopedia`}>
                  Cari di Tokopedia
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="ghost" href={marketplaceSearch('Shopee', p.query)} target="_blank" rel="noreferrer" aria-label={`Cari ${p.name} di Shopee`}>
                  Cari di Shopee
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
