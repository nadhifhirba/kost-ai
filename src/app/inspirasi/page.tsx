import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Inspirasi ruang kecil | Kost AI',
  description: 'Delapan referensi siap pakai untuk ruang kos: palet warna, ide layout, dan daftar furnitur.',
};

const palette = {
  walnut: { name: 'Walnut', hex: '#5C4033' },
  sage: { name: 'Sage', hex: '#9CAF88' },
  linen: { name: 'Linen', hex: '#E8E3DA' },
  clay: { name: 'Clay', hex: '#C4B5A5' },
  stone: { name: 'Stone', hex: '#7A7268' },
  cream: { name: 'Krem', hex: '#FFFDF9' },
} as const;

const inspirations = [
  {
    title: 'Kamar 3x3 Japandi',
    summary: 'Kasur rendah, meja lipat dinding, dan penyimpanan vertikal untuk kamar kos sempit.',
    swatches: [palette.walnut, palette.sage, palette.linen],
    suggestions: ['Kasur rendah', 'Meja lipat dinding', 'Lemari tinggi sempit'],
    layout: ['kasur', 'meja', 'lemari'],
  },
  {
    title: 'Ruang Tamu Mini Industrial',
    summary: 'Lampu bohlam terbuka, rak besi, dan pouf kulit agar ruang tamu kecil tetap berkarakter.',
    swatches: [palette.walnut, palette.clay, palette.stone],
    suggestions: ['Lampu bohlam', 'Rak besi hitam', 'Pouf kulit sintetis'],
    layout: ['lampu', 'sofa', 'rak'],
  },
  {
    title: 'Dapur Kos Skandinavia',
    summary: 'Keramik putih, rak kayu, dan rak bumbu rapi supaya dapur kos terasa bersih dan lega.',
    swatches: [palette.cream, palette.sage, palette.linen],
    suggestions: ['Rak kayu pinus', 'Toples bumbu kaca', 'Stiker keramik putih'],
    layout: ['rak', 'wastafel', 'bumbu'],
  },
  {
    title: 'Area Kerja 2x2',
    summary: 'Meja tempel dinding, papan pegboard, dan monitor arm untuk setup kerja yang hemat ruang.',
    swatches: [palette.stone, palette.walnut, palette.linen],
    suggestions: ['Meja tempel dinding', 'Pegboard organizer', 'Monitor arm'],
    layout: ['meja', 'papan', 'monitor'],
  },
  {
    title: 'Kamar Tidur Cozy Pastel',
    summary: 'Linen ringan, rak gantung, dan lampu ambient untuk kamar yang terasa tenang.',
    swatches: [palette.clay, palette.linen, palette.cream],
    suggestions: ['Seprai linen', 'Lampu string hangat', 'Rak gantung ringan'],
    layout: ['kasur', 'lampu', 'rak'],
  },
  {
    title: 'Sudut Baca Minimalis',
    summary: 'Satu kursi nyaman, rak buku tipis, dan lampu terarah untuk pojok baca.',
    swatches: [palette.walnut, palette.stone, palette.linen],
    suggestions: ['Kursi tunggal', 'Rak buku slim', 'Lampu baca arah'],
    layout: ['kursi', 'buku', 'lampu'],
  },
  {
    title: 'Rak Dinding Serbaguna',
    summary: 'Rak gantung tiga tingkat untuk menyimpan buku, tanaman, dan alat kecil tanpa memakan lantai.',
    swatches: [palette.walnut, palette.linen, palette.sage],
    suggestions: ['Rak gantung 60 cm', 'Bracket besi', 'Tanaman gantung'],
    layout: ['rak', 'bracket', 'tanaman'],
  },
  {
    title: 'Kamar Mandi Compact',
    summary: 'Penyimpanan gantung, cermin besar, dan aksen netral agar kamar mandi kecil terasa lega.',
    swatches: [palette.stone, palette.linen, palette.cream],
    suggestions: ['Cermin LED bulat', 'Rak anti karat', 'Keranjang slim'],
    layout: ['cermin', 'shower', 'rak'],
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
            <p className="lead">Delapan referensi siap pakai lengkap dengan palet warna, ide layout, dan daftar furnitur.</p>
          </div>
          <Link href="/" className="button">
            Ke papan kunci
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="rail">
          <ul className="refs">
            {inspirations.map((item, index) => (
              <li key={item.title}>
                <article className="ref">
                  <div className="ref__head">
                    <span className="numeral" aria-hidden="true">{pad(index + 1)}</span>
                    <h2 className="display">{item.title}</h2>
                  </div>
                  <p>{item.summary}</p>

                  <div className="ref__layout" aria-label={`Contoh layout: ${item.layout.join(', ')}`}>
                    {item.layout.map((layer, i) => (
                      <span key={layer} className="ref__block" style={{ height: `${60 + i * 20}%` }}>
                        {layer}
                      </span>
                    ))}
                  </div>

                  <div className="ref__sub">
                    <p className="label">Palet warna</p>
                    <ul className="swatches">
                      {item.swatches.map((c) => (
                        <li key={c.hex}>
                          <i style={{ background: c.hex }} aria-hidden="true" />
                          {c.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="ref__sub">
                    <p className="label">Furnitur yang disarankan</p>
                    <ul className="list">
                      {item.suggestions.map((s) => (
                        <li key={s}>{s}</li>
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
