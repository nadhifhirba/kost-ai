import type { Metadata } from 'next';
import InspirasiBoard from './inspirasi-board';

export const metadata: Metadata = {
  title: 'Inspirasi ruang kecil | Gantungan',
  description: 'Delapan denah siap pakai untuk ruang kos: palet warna, ukuran furnitur, dan daftar barang.',
};

export default function InspirasiPage() {
  return <InspirasiBoard />;
}
