import { create } from 'zustand';
import { PLANS, planSvg, type PlanKey } from './plan';

export type Product = {
  name: string;
  price: number;
  affiliateUrl: string;
  shop: 'Tokopedia' | 'Shopee';
};

export type Design = {
  id: string;
  roomType: string;
  style: string;
  dimensions: string;
  prompt: string;
  imageUrl: string;
  products: Product[];
  createdAt: string;
};

type DesignState = {
  designs: Design[];
  addDesign: (design: Design) => void;
  removeDesign: (id: string) => void;
  clearDesigns: () => void;
};

const tokopediaUrl = (query: string) =>
  `https://www.tokopedia.com/search?st=product&q=${encodeURIComponent(query)}`;

const shopeeUrl = (query: string) =>
  `https://shopee.co.id/search?keyword=${encodeURIComponent(query)}`;

const formatId = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const palettes: Record<string, [string, string, string]> = {
  Minimalis: ['#FFFDF9', '#C4B5A5', '#5C4033'],
  Japandi: ['#F5F2ED', '#9CAF88', '#5C4033'],
  Industrial: ['#E8E3DA', '#7A7268', '#3D2A22'],
  Skandinavia: ['#F5F2ED', '#C4B5A5', '#6E8B5E'],
  Bohemian: ['#E8E3DA', '#C4B5A5', '#7A7268'],
  Modern: ['#FFFDF9', '#9CAF88', '#5C4033'],
};

const paletteFor = (style: string) => palettes[style] ?? palettes.Minimalis;

const paletteNote: Record<string, string> = {
  Minimalis: 'dua warna netral tanpa ornamen, garis sambungan dibiarkan terlihat.',
  Japandi: 'kayu terang dipadu linen dan satu aksen hijau sage.',
  Industrial: 'beton abu, besi hitam, dan satu bohlam terbuka sebagai fokus.',
  Skandinavia: 'putih hangat, kayu pinus, dan satu pot tanaman kecil.',
  Bohemian: 'rotan, tekstil bermotif, dan tanaman di sudut ruang.',
  Modern: 'bidang rata dengan kontras gelap-terang dan aksen kayu gelap.',
};

const roomPlan: Record<string, PlanKey> = {
  'Kamar Tidur': 'tidur',
  'Ruang Tamu': 'tamu',
  'Dapur Mini': 'dapur',
  'Kamar Mandi': 'mandi',
  'Area Kerja': 'kerja',
};

export const planForRoom = (roomType: string): PlanKey => roomPlan[roomType] ?? 'tidur';

export const sizeFromDimensions = (dimensions: string) => {
  const match = dimensions.match(/^(\d+)\s*x\s*(\d+)$/i);
  if (!match) return undefined;
  return { w: Number(match[1]), d: Number(match[2]) };
};

export const briefFor = (planId: PlanKey, style: string, color: string) => {
  const notes = PLANS[planId].notes;
  const palette = paletteNote[style] ?? paletteNote.Minimalis;
  return `${notes[0]} ${notes[1]} Palet ${color.toLowerCase()}: ${palette}`;
};

const seed = (
  planId: PlanKey,
  input: Omit<Design, 'imageUrl' | 'prompt'> & { prompt?: string },
): Design => ({
  ...input,
  prompt: input.prompt ?? briefFor(planId, input.style, 'Netral hangat'),
  imageUrl: planSvg(planId, { palette: paletteFor(input.style) }),
});

export const seedDesigns: Design[] = [
  seed('tidur', {
    id: 'japandi-3x3',
    roomType: 'Kamar Tidur',
    style: 'Japandi',
    dimensions: '3x3 m',
    createdAt: '2026-11-18T02:00:00.000Z',
    products: [
      {
        name: 'Ranjang platform tatami 120x200',
        price: 2590000,
        affiliateUrl: tokopediaUrl('ranjang tatami minimalis 120x200'),
        shop: 'Tokopedia',
      },
      {
        name: 'Meja lipat dinding kayu',
        price: 785000,
        affiliateUrl: shopeeUrl('meja lipat dinding kayu minimalis'),
        shop: 'Shopee',
      },
      {
        name: 'Rak vertikal 5 susun',
        price: 540000,
        affiliateUrl: tokopediaUrl('rak vertikal besi minimalis'),
        shop: 'Tokopedia',
      },
    ],
  }),
  seed('tamu', {
    id: 'living-industrial-mini',
    roomType: 'Ruang Tamu',
    style: 'Industrial',
    dimensions: '3x4 m',
    createdAt: '2026-11-16T18:00:00.000Z',
    products: [
      {
        name: 'Lampu gantung bohlam exposed',
        price: 325000,
        affiliateUrl: tokopediaUrl('lampu gantung bohlam industrial'),
        shop: 'Tokopedia',
      },
      {
        name: 'Rak besi hitam 4 tingkat',
        price: 980000,
        affiliateUrl: shopeeUrl('rak besi hitam industrial'),
        shop: 'Shopee',
      },
      {
        name: 'Pouf kulit sintetis cokelat',
        price: 420000,
        affiliateUrl: tokopediaUrl('pouf kulit sintetis cokelat'),
        shop: 'Tokopedia',
      },
    ],
  }),
  seed('dapur', {
    id: 'kitchen-scandi-mini',
    roomType: 'Dapur Mini',
    style: 'Skandinavia',
    dimensions: '2x3 m',
    createdAt: '2026-11-12T09:30:00.000Z',
    products: [
      {
        name: 'Rak dinding kayu pinus',
        price: 350000,
        affiliateUrl: shopeeUrl('rak dinding kayu pinus dapur'),
        shop: 'Shopee',
      },
      {
        name: 'Set toples bumbu kaca',
        price: 210000,
        affiliateUrl: tokopediaUrl('toples bumbu kaca dapur'),
        shop: 'Tokopedia',
      },
      {
        name: 'Stiker dinding white tile',
        price: 145000,
        affiliateUrl: shopeeUrl('stiker dinding white tile dapur'),
        shop: 'Shopee',
      },
    ],
  }),
  seed('kerja', {
    id: 'work-zone-2x2',
    roomType: 'Area Kerja',
    style: 'Minimalis',
    dimensions: '2x2 m',
    createdAt: '2026-11-09T07:45:00.000Z',
    products: [
      {
        name: 'Meja tempel dinding compact',
        price: 620000,
        affiliateUrl: tokopediaUrl('meja tempel dinding minimalis'),
        shop: 'Tokopedia',
      },
      {
        name: 'Pegboard organizer 60 cm',
        price: 265000,
        affiliateUrl: shopeeUrl('pegboard organizer meja kerja'),
        shop: 'Shopee',
      },
      {
        name: 'Arm monitor adjustable',
        price: 480000,
        affiliateUrl: tokopediaUrl('monitor arm adjustable'),
        shop: 'Tokopedia',
      },
    ],
  }),
  seed('tamu', {
    id: 'boho-studio-corner',
    roomType: 'Ruang Tamu',
    style: 'Bohemian',
    dimensions: '3x3 m',
    createdAt: '2026-11-05T20:10:00.000Z',
    products: [
      {
        name: 'Karpet pattern 160x230',
        price: 670000,
        affiliateUrl: shopeeUrl('karpet pattern bohemian'),
        shop: 'Shopee',
      },
      {
        name: 'Kursi rotan rendah',
        price: 890000,
        affiliateUrl: tokopediaUrl('kursi rotan rendah boho'),
        shop: 'Tokopedia',
      },
      {
        name: 'Rak tanaman gantung',
        price: 230000,
        affiliateUrl: shopeeUrl('rak tanaman gantung minimalis'),
        shop: 'Shopee',
      },
    ],
  }),
  seed('mandi', {
    id: 'bathroom-clean-zinc',
    roomType: 'Kamar Mandi',
    style: 'Minimalis',
    dimensions: '2x2 m',
    createdAt: '2026-11-02T15:00:00.000Z',
    products: [
      {
        name: 'Cermin LED bulat',
        price: 575000,
        affiliateUrl: tokopediaUrl('cermin led bulat kamar mandi'),
        shop: 'Tokopedia',
      },
      {
        name: 'Rak gantung anti karat',
        price: 155000,
        affiliateUrl: shopeeUrl('rak gantung kamar mandi anti karat'),
        shop: 'Shopee',
      },
      {
        name: 'Keranjang laundry slim',
        price: 180000,
        affiliateUrl: tokopediaUrl('keranjang laundry slim minimalis'),
        shop: 'Shopee',
      },
    ],
  }),
];

export const buildGeneratedDesign = (input: {
  roomType: string;
  dimensions: string;
  style: string;
  color: string;
}) => {
  const planId = planForRoom(input.roomType);
  const plan = PLANS[planId];
  const size = sizeFromDimensions(input.dimensions);
  const drawn = size && size.w >= plan.size.w && size.d >= plan.size.d ? size : plan.size;
  const id = `${formatId(input.roomType)}-${formatId(input.dimensions)}-${formatId(input.style)}-${Date.now().toString(36)}`;
  const label = `${input.dimensions.replace('custom', 'ukuran custom')} m`;

  return {
    id,
    roomType: input.roomType,
    style: input.style,
    dimensions: label,
    prompt: briefFor(planId, input.style, input.color),
    imageUrl: planSvg(planId, { palette: paletteFor(input.style), size: drawn }),
    products: [
      {
        name: `${input.style} sofa / bed compact`,
        price: 1890000,
        affiliateUrl: tokopediaUrl(`${input.style.toLowerCase()} compact furniture`),
        shop: 'Tokopedia',
      },
      {
        name: 'Rak multifungsi hemat tempat',
        price: 430000,
        affiliateUrl: shopeeUrl('rak multifungsi hemat tempat'),
        shop: 'Shopee',
      },
      {
        name: 'Lampu ambient hangat',
        price: 275000,
        affiliateUrl: tokopediaUrl('lampu ambient hangat minimalis'),
        shop: 'Tokopedia',
      },
    ] as Product[],
    createdAt: new Date().toISOString(),
  } satisfies Design;
};

export const useDesignStore = create<DesignState>((set) => ({
  designs: seedDesigns,
  addDesign: (design) => set((state) => ({ designs: [design, ...state.designs] })),
  removeDesign: (id) => set((state) => ({ designs: state.designs.filter((design) => design.id !== id) })),
  clearDesigns: () => set({ designs: seedDesigns }),
}));

export const getDesignById = (id: string) => seedDesigns.find((design) => design.id === id);

export const marketplaceSearch = (shop: 'Tokopedia' | 'Shopee', query: string) =>
  shop === 'Tokopedia' ? tokopediaUrl(query) : shopeeUrl(query);
