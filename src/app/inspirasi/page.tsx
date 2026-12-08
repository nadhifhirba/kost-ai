import { ArrowRight, Palette, Sofa, BedDouble, CookingPot, Laptop } from 'lucide-react';
import Link from 'next/link';

const palette = {
  walnut: '#5C4033',
  sage: '#9CAF88',
  linen: '#E8E3DA',
  clay: '#C4B5A5',
  stone: '#7A7268',
  cream: '#FFFDF9',
} as const;

const inspirations = [
  {
    title: 'Kamar 3x3 Japandi',
    summary: 'Kasur rendah, meja lipat dinding, dan penyimpanan vertikal untuk kamar kos sempit.',
    swatches: [palette.walnut, palette.sage, palette.linen],
    suggestions: ['Kasur rendah', 'Meja lipat dinding', 'Lemari tinggi sempit'],
    icon: BedDouble,
    layout: ['kasur', 'meja', 'lemari'],
    tone: 'tone-1',
  },
  {
    title: 'Ruang Tamu Mini Industrial',
    summary: 'Lampu bohlam terbuka, rak besi, dan pouf kulit agar ruang tamu kecil tetap berkarakter.',
    swatches: [palette.walnut, palette.clay, palette.stone],
    suggestions: ['Lampu bohlam', 'Rak besi hitam', 'Pouf kulit sintetis'],
    icon: Sofa,
    layout: ['lampu', 'sofa', 'rak'],
    tone: 'tone-2',
  },
  {
    title: 'Dapur Kos Skandinavia',
    summary: 'Keramik putih, rak kayu, dan rak bumbu rapi supaya dapur kos terasa bersih dan lega.',
    swatches: [palette.cream, palette.sage, palette.linen],
    suggestions: ['Rak kayu pinus', 'Toples bumbu kaca', 'Stiker keramik putih'],
    icon: CookingPot,
    layout: ['rak', 'wastafel', 'bumbu'],
    tone: 'tone-3',
  },
  {
    title: 'Area Kerja 2x2',
    summary: 'Meja tempel dinding, papan pegboard, dan monitor arm untuk setup kerja yang hemat ruang.',
    swatches: [palette.stone, palette.walnut, palette.linen],
    suggestions: ['Meja tempel dinding', 'Pegboard organizer', 'Monitor arm'],
    icon: Laptop,
    layout: ['meja', 'papan', 'monitor'],
    tone: 'tone-4',
  },
  {
    title: 'Kamar Tidur Cozy Pastel',
    summary: 'Linen ringan, rak gantung, dan lampu ambient untuk kamar yang terasa tenang.',
    swatches: [palette.clay, palette.linen, palette.cream],
    suggestions: ['Seprai linen', 'Lampu string hangat', 'Rak gantung ringan'],
    icon: BedDouble,
    layout: ['kasur', 'lampu', 'rak'],
    tone: 'tone-3',
  },
  {
    title: 'Sudut Baca Minimalis',
    summary: 'Satu kursi nyaman, rak buku tipis, dan lampu terarah untuk pojok baca.',
    swatches: [palette.walnut, palette.stone, palette.linen],
    suggestions: ['Kursi tunggal', 'Rak buku slim', 'Lampu baca arah'],
    icon: Sofa,
    layout: ['kursi', 'buku', 'lampu'],
    tone: 'tone-2',
  },
  {
    title: 'Rak Dinding Serbaguna',
    summary: 'Rak gantung tiga tingkat untuk menyimpan buku, tanaman, dan alat kecil tanpa memakan lantai.',
    swatches: [palette.walnut, palette.linen, palette.sage],
    suggestions: ['Rak gantung 60 cm', 'Bracket besi', 'Tanaman gantung'],
    icon: Palette,
    layout: ['rak', 'bracket', 'tanaman'],
    tone: 'tone-1',
  },
  {
    title: 'Kamar Mandi Compact',
    summary: 'Penyimpanan gantung, cermin besar, dan aksen netral agar kamar mandi kecil terasa lega.',
    swatches: [palette.stone, palette.linen, palette.cream],
    suggestions: ['Cermin LED bulat', 'Rak anti karat', 'Keranjang slim'],
    icon: CookingPot,
    layout: ['cermin', 'shower', 'rak'],
    tone: 'tone-4',
  },
];

export default function InspirasiPage() {
  return (
    <main className="shell" style={{ padding: '42px 0 32px' }}>
      <section className="section-head" style={{ marginBottom: 18 }}>
        <div>
          <h2 className="h1" style={{ fontSize: 'clamp(32px, 4.2vw, 52px)', marginBottom: 8 }}>Inspirasi untuk ruang kecil</h2>
          <p className="lead">Delapan referensi siap pakai lengkap dengan palette warna, ide layout, dan daftar furnitur.</p>
        </div>
        <Link href="/" className="pill">
          Ke generator
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </section>

      <div className="grid-2">
        {inspirations.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="card">
              <div className={`thumb ${item.tone}`}>
                <div style={{ position: 'absolute', inset: 0, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div className="button-row" style={{ justifyContent: 'space-between' }}>
                    <span className="badge">
                      <Palette size={14} aria-hidden="true" />
                      Palette inspirasi
                    </span>
                    <span className="tag">{item.layout.length} lapis</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, alignItems: 'end' }}>
                    {item.layout.map((layer, index) => (
                      <div
                        key={layer}
                        className="room-layer"
                        style={{
                          position: 'relative',
                          inset: 'auto',
                          height: 64 + index * 12,
                          background: 'rgba(255,255,255,0.34)',
                          borderColor: 'rgba(92,64,51,0.14)',
                        }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="card-body">
                <div className="row" style={{ marginBottom: 10 }}>
                  <span className="tag"><Icon size={14} aria-hidden="true" /> {item.layout.join(' · ')}</span>
                  <span className="muted">Contoh layout</span>
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-copy">{item.summary}</p>

                <div style={{ marginTop: 14 }}>
                  <div className="muted" style={{ marginBottom: 8 }}>Palette warna</div>
                  <div className="pills">
                    {item.swatches.map((color) => (
                      <span key={color} className="pill" style={{ gap: 8 }}>
                        <span style={{ width: 12, height: 12, borderRadius: 999, background: color, border: '1px solid rgba(92,64,51,0.4)' }} />
                        {color}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: 14 }}>
                  <div className="muted" style={{ marginBottom: 8 }}>Furnitur yang disarankan</div>
                  <div className="pills">
                    {item.suggestions.map((suggestion) => (
                      <span key={suggestion} className="pill">{suggestion}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
