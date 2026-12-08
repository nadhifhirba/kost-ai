import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Produk rekomendasi | Kost AI',
  description: 'Kurasi produk hemat tempat untuk kamar kos, lengkap dengan tautan pencarian Tokopedia dan Shopee.',
};

const products = [
  {
    name: 'Meja lipat dinding compact',
    price: 'Rp 785.000',
    note: 'Cocok untuk kamar kos dan area kerja 2x2.',
    query: 'meja lipat dinding minimalis',
  },
  {
    name: 'Rak besi hitam serbaguna',
    price: 'Rp 980.000',
    note: 'Penyimpanan vertikal untuk ruangan kecil.',
    query: 'rak besi hitam minimalis',
  },
  {
    name: 'Lampu ambient hangat',
    price: 'Rp 275.000',
    note: 'Bikin ruang kecil terasa lebih tenang.',
    query: 'lampu ambient hangat kamar',
  },
  {
    name: 'Cermin LED bulat',
    price: 'Rp 575.000',
    note: 'Memberi ilusi ruang lebih lega.',
    query: 'cermin led bulat kamar mandi',
  },
  {
    name: 'Keranjang laundry slim',
    price: 'Rp 180.000',
    note: 'Masuk ke ruang sempit tanpa mengganggu jalur jalan.',
    query: 'keranjang laundry slim',
  },
  {
    name: 'Pegboard organizer',
    price: 'Rp 265.000',
    note: 'Rapi untuk kabel, alat tulis, dan aksesori kecil.',
    query: 'pegboard organizer meja kerja',
  },
] as const;

const tokopedia = (query: string) => `https://www.tokopedia.com/search?st=product&q=${encodeURIComponent(query)}`;
const shopee = (query: string) => `https://shopee.co.id/search?keyword=${encodeURIComponent(query)}`;

export default function ProdukPage() {
  return (
    <section className="cabinet on-wood" aria-labelledby="produk-title" style={{ borderLeft: 0, borderRight: 0 }}>
      <div className="page" style={{ padding: 0 }}>
        <div className="page-intro" style={{ paddingTop: 16 }}>
          <div className="page-intro__text">
            <h1 id="produk-title" className="display h-page">Produk rekomendasi</h1>
            <p className="lead">Kurasi produk hemat tempat untuk dipakai bersama desain Kost AI.</p>
          </div>
          <Link href="/" className="button">
            Buat desain baru
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="rail">
          <ul className="products products--3">
            {products.map((product) => (
              <li key={product.query}>
                <article className="ptag">
                  <h2 className="ptag__name">{product.name}</h2>
                  <p className="ptag__note">{product.note}</p>
                  <span className="ptag__price rupiah">{product.price}</span>
                  <div className="button-row">
                    <a className="button" href={tokopedia(product.query)} target="_blank" rel="noreferrer">
                      Tokopedia
                    </a>
                    <a className="button button--line" href={shopee(product.query)} target="_blank" rel="noreferrer">
                      Shopee
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
