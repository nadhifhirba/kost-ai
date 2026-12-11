import type { Metadata } from 'next';
import ProdukBoard from './produk-board';

export const metadata: Metadata = {
  title: 'Perabot hemat tempat | Betah',
  description: 'Perabot hemat tempat untuk kamar kos, dengan tautan pencarian Tokopedia dan Shopee.',
};

export default function ProdukPage() {
  return <ProdukBoard />;
}
