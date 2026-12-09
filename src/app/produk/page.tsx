import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Produk rekomendasi | Gantungan',
  description: 'Kurasi produk hemat tempat untuk kamar kos, lengkap dengan tautan pencarian Tokopedia dan Shopee.',
};

const products = [
  {
    name: 'Meja lipat dinding compact',
    price: 'Rp 785.000',
    note: 'Terlipat setebal 6 cm, muat di dinding 2x2 m.',
    query: 'meja lipat dinding minimalis',
  },
  {
    name: 'Rak besi hitam serbaguna',
    price: 'Rp 980.000',
    note: 'Lima susun, lebar 60 cm, kuat menahan 15 kg per rak.',
    query: 'rak besi hitam minimalis',
  },
  {
    name: 'Lampu meja cahaya hangat',
    price: 'Rp 275.000',
    note: 'Bohlam 2700K, kabel 1,5 m, colokan biasa.',
    query: 'lampu meja cahaya hangat kamar',
  },
  {
    name: 'Cermin LED bulat',
    price: 'Rp 575.000',
    note: 'Diameter 50 cm, tiga mode cahaya, tempel di dinding.',
    query: 'cermin led bulat kamar mandi',
  },
  {
    name: 'Keranjang laundry slim',
    price: 'Rp 180.000',
    note: 'Lebar 28 cm, berdiri di sela lemari dan pintu.',
    query: 'keranjang laundry slim',
  },
  {
    name: 'Papan pegboard',
    price: 'Rp 265.000',
    note: 'Panel 60 cm dengan 12 kait dan 2 keranjang kecil.',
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
            <p className="lead">Perabot yang muat di kamar kos.</p>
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
