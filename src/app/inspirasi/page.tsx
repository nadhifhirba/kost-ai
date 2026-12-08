import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { planSvg, type PlanKey } from '@/lib/plan';

export const metadata: Metadata = {
  title: 'Inspirasi ruang kecil | Kost AI',
  description: 'Delapan denah siap pakai untuk ruang kos: palet warna, ukuran furnitur, dan daftar barang.',
};

const palette = {
  walnut: { name: 'Walnut', hex: '#5C4033' },
  sage: { name: 'Sage', hex: '#9CAF88' },
  linen: { name: 'Linen', hex: '#E8E3DA' },
  clay: { name: 'Clay', hex: '#C4B5A5' },
  stone: { name: 'Stone', hex: '#7A7268' },
  cream: { name: 'Krem', hex: '#FFFDF9' },
} as const;

type Reference = {
  title: string;
  summary: string;
  plan: PlanKey;
  tones: [string, string, string];
  swatches: { name: string; hex: string }[];
  suggestions: string[];
};

const references: Reference[] = [
  {
    title: 'Kamar 3x3 Japandi',
    summary:
      'Kasur rendah di dinding utara, sisa 85 cm di kakinya untuk jalur masuk. Meja lipat 1 m di bawah jendela, lemari sempit di timur.',
    plan: 'tidur',
    tones: ['#F5F2ED', '#9CAF88', '#5C4033'],
    swatches: [palette.walnut, palette.sage, palette.linen],
    suggestions: ['Kasur rendah', 'Meja lipat dinding', 'Lemari tinggi sempit'],
  },
  {
    title: 'Ruang Tamu Mini Industrial',
    summary:
      'Sofa 2 m menghadap rak TV, jalur 1,3 m di tengah ruang. Bohlam terbuka jadi satu-satunya sumber cahaya saat malam.',
    plan: 'tamu',
    tones: ['#E8E3DA', '#7A7268', '#5C4033'],
    swatches: [palette.walnut, palette.clay, palette.stone],
    suggestions: ['Lampu bohlam', 'Rak besi hitam', 'Pouf kulit sintetis'],
  },
  {
    title: 'Dapur Kos Skandinavia',
    summary:
      'Meja masak 1,8 m menyusur jendela utara, kulkas masuk ke sudut tenggara. Keramik putih dan kayu pinus membuat dapur 2x3 terasa lebih terang.',
    plan: 'dapur',
    tones: ['#F5F2ED', '#C4B5A5', '#6E8B5E'],
    swatches: [palette.cream, palette.sage, palette.linen],
    suggestions: ['Rak kayu pinus', 'Toples bumbu kaca', 'Stiker keramik putih'],
  },
  {
    title: 'Area Kerja 2x2',
    summary:
      'Meja 1,2 m menempel jendela supaya mata tidak lelah. Rak 80 cm di kanan menampung berkas dan printer kecil.',
    plan: 'kerja',
    tones: ['#FFFDF9', '#9CAF88', '#3D2A22'],
    swatches: [palette.stone, palette.walnut, palette.linen],
    suggestions: ['Meja tempel dinding', 'Pegboard organizer', 'Monitor arm'],
  },
  {
    title: 'Kamar Tidur Cozy Pastel',
    summary:
      'Linen ringan, rak gantung di atas kepala kasur, lampu lantai di sudut. Palet clay dan krem membuat ruang 2,8x2,8 hangat tanpa terasa ramai.',
    plan: 'tidur-pastel',
    tones: ['#F7F1EC', '#C4B5A5', '#C4B5A5'],
    swatches: [palette.clay, palette.linen, palette.cream],
    suggestions: ['Seprai linen', 'Lampu string hangat', 'Rak gantung ringan'],
  },
  {
    title: 'Sudut Baca Minimalis',
    summary:
      'Satu kursi 70 cm, rak buku 110 cm, lampu baca terarah. Cukup 2,2x1,8 m dan tidak perlu meja.',
    plan: 'baca',
    tones: ['#F5F2ED', '#7A7268', '#5C4033'],
    swatches: [palette.walnut, palette.stone, palette.linen],
    suggestions: ['Kursi tunggal', 'Rak buku slim', 'Lampu baca arah'],
  },
  {
    title: 'Rak Dinding Serbaguna',
    summary:
      'Rak gantung 2 m menampung buku, tanaman, dan alat kecil tanpa memakan lantai. Meja lipat 45 cm bisa dibuka saat dibutuhkan.',
    plan: 'rak',
    tones: ['#F4EFE6', '#9CAF88', '#5C4033'],
    swatches: [palette.walnut, palette.linen, palette.sage],
    suggestions: ['Rak gantung 60 cm', 'Bracket besi', 'Tanaman gantung'],
  },
  {
    title: 'Kamar Mandi Compact',
    summary:
      'Shower 90x90 di sudut, toilet dan wastafel di dinding yang sama. Sisa 60 cm di depan pintu dibiarkan kosong.',
    plan: 'mandi',
    tones: ['#F2F1ED', '#7A7268', '#5C4033'],
    swatches: [palette.stone, palette.linen, palette.cream],
    suggestions: ['Cermin LED bulat', 'Rak anti karat', 'Keranjang slim'],
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

export default function InspirasiPage() {
  return (
    <section className="cabinet on-wood" aria-labelledby="inspirasi-title" style={{ borderLeft: 0, borderRight: 0 }}>
      <div className="page" style={{ padding: 0 }}>
        <div className="page-intro" style={{ paddingTop: 16 }}>
          <div className="page-intro__text">
            <h1 id="inspirasi-title" className="display h-page">Inspirasi untuk ruang kecil</h1>
            <p className="lead">Delapan denah siap pakai, lengkap dengan ukuran furnitur, palet warna, dan barang yang perlu dibeli.</p>
          </div>
          <Link href="/" className="button">
            Ke papan kunci
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="rail">
          <ul className="refs">
            {references.map((item, index) => (
              <li key={item.title}>
                <article className="ref">
                  <div className="ref__head">
                    <span className="numeral" aria-hidden="true">{pad(index + 1)}</span>
                    <h2 className="display">{item.title}</h2>
                  </div>
                  <p>{item.summary}</p>

                  <img
                    className="ref__plan"
                    src={planSvg(item.plan, { compact: true, palette: item.tones })}
                    alt={`Denah ${item.title}`}
                    width={800}
                    height={600}
                  />

                  <div className="ref__sub">
                    <p className="label">Palet warna</p>
                    <ul className="swatches">
                      {item.swatches.map((swatch) => (
                        <li key={swatch.name}>
                          <i style={{ background: swatch.hex }} aria-hidden="true" />
                          {swatch.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="ref__sub">
                    <p className="label">Furnitur yang disarankan</p>
                    <ul className="list">
                      {item.suggestions.map((suggestion) => (
                        <li key={suggestion}>{suggestion}</li>
                      ))}
                    </ul>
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
