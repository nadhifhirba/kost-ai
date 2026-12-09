import { create } from 'zustand';
import { PLANS, planSvg, resolvePlan, type PlanKey } from './plan';

export type Product = {
  name: string;
  price: number;
  affiliateUrl: string;
  shop: 'Tokopedia' | 'Shopee';
  ref?: number;
};

export type Design = {
  id: string;
  roomType: string;
  style: string;
  dimensions: string;
  prompt: string;
  drawing: string;
  plan: PlanKey;
  planSize: { w: number; d: number };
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

export const colors = [
  { name: 'Pasir', hex: '#c8b8a8' },
  { name: 'Kapur', hex: '#f4f2f0' },
  { name: 'Jati', hex: '#a9753f' },
  { name: 'Arang', hex: '#4b4a4a' },
  { name: 'Jambu pudar', hex: '#e7bfc6' },
  { name: 'Eboni', hex: '#151313' },
] as const;

export const defaultColor = colors[0].name;
export const colorHex = (name: string) => colors.find((c) => c.name === name)?.hex ?? colors[0].hex;

const floors: Record<string, string> = {
  Minimalis: '#FFFDF9',
  Japandi: '#F5F2ED',
  Industrial: '#E8E3DA',
  Skandinavia: '#F5F2ED',
  Bohemia: '#E8E3DA',
  Modern: '#FFFDF9',
};

const floorFor = (style: string) => floors[style] ?? floors.Minimalis;

const paletteNote: Record<string, string> = {
  Minimalis: 'dua warna netral tanpa ornamen, garis sambungan dibiarkan terlihat.',
  Japandi: 'kayu terang dan kain linen, dengan warna pilihanmu hanya di perabot beraksen.',
  Industrial: 'beton abu, besi hitam, dan satu bohlam terbuka sebagai fokus.',
  Skandinavia: 'putih hangat, kayu pinus, dan satu pot tanaman kecil.',
  Bohemia: 'rotan, tekstil bermotif, dan tanaman di sudut ruang.',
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
  return `${notes[0]} ${notes[1]} Warna ${color.toLowerCase()} dipakai di perabot beraksen. Palet ${style}: ${palette}`;
};

const seed = (
  planId: PlanKey,
  input: Omit<Design, 'drawing' | 'plan' | 'planSize' | 'prompt'> & { prompt?: string },
): Design => ({
  ...input,
  prompt: input.prompt ?? briefFor(planId, input.style, defaultColor),
  drawing: planSvg(planId, { floor: floorFor(input.style), accent: colorHex(defaultColor) }),
  plan: planId,
  planSize: resolvePlan(planId).size,
});

export const seedDesigns: Design[] = [
  seed('tidur', {
    id: 'japandi-3x3',
    roomType: 'Kamar Tidur',
    style: 'Japandi',
    dimensions: '3x3 m',
    createdAt: '2026-12-08T02:00:00.000Z',
    products: [
      {
        ref: 1,
        name: 'Ranjang platform tatami 120x200',
        price: 2590000,
        affiliateUrl: tokopediaUrl('ranjang tatami minimalis 120x200'),
        shop: 'Tokopedia',
      },
      {
        ref: 3,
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
    createdAt: '2026-12-07T11:00:00.000Z',
    products: [
      {
        name: 'Lampu gantung bohlam terbuka',
        price: 325000,
        affiliateUrl: tokopediaUrl('lampu gantung bohlam industrial'),
        shop: 'Tokopedia',
      },
      {
        ref: 3,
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
    createdAt: '2026-12-05T09:30:00.000Z',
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
    createdAt: '2026-12-03T07:45:00.000Z',
    products: [
      {
        name: 'Meja tempel dinding compact',
        price: 620000,
        affiliateUrl: tokopediaUrl('meja tempel dinding minimalis'),
        shop: 'Tokopedia',
      },
      {
        name: 'Papan pegboard 60 cm',
        price: 265000,
        affiliateUrl: shopeeUrl('pegboard organizer meja kerja'),
        shop: 'Shopee',
      },
      {
        name: 'Lengan monitor 17-27 inci',
        price: 480000,
        affiliateUrl: tokopediaUrl('monitor arm adjustable'),
        shop: 'Tokopedia',
      },
    ],
  }),
  seed('tamu', {
    id: 'boho-studio-corner',
    roomType: 'Ruang Tamu',
    style: 'Bohemia',
    dimensions: '3x3 m',
    createdAt: '2026-12-02T13:10:00.000Z',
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
    createdAt: '2026-12-01T08:00:00.000Z',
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

type Buy = { ref: number; name: (style: string) => string; price: number; shop: Product['shop']; query: string };

const buyLists: Partial<Record<PlanKey, Buy[]>> = {
  tidur: [
    { ref: 1, name: (st) => `Kasur 120×200 gaya ${st}`, price: 2349000, shop: 'Tokopedia', query: 'ranjang 120x200 minimalis' },
    { ref: 2, name: () => 'Lemari 60×180 dua pintu', price: 1189000, shop: 'Shopee', query: 'lemari pakaian 60x180' },
    { ref: 3, name: () => 'Meja lipat dinding 100×45', price: 785000, shop: 'Shopee', query: 'meja lipat dinding 100x45' },
    { ref: 4, name: () => 'Nakas 40×40', price: 219000, shop: 'Tokopedia', query: 'nakas kecil 40x40' },
  ],
  tamu: [
    { ref: 1, name: (st) => `Sofa 200×85 gaya ${st}`, price: 1849000, shop: 'Tokopedia', query: 'sofa 2 dudukan 200 cm' },
    { ref: 2, name: () => 'Meja kopi 80×50', price: 379000, shop: 'Shopee', query: 'meja kopi 80x50' },
    { ref: 3, name: () => 'Rak TV rendah 120 cm', price: 649000, shop: 'Tokopedia', query: 'rak tv rendah 120 cm' },
    { ref: 4, name: () => 'Pot tanaman 40 cm', price: 129000, shop: 'Shopee', query: 'pot tanaman besar 40 cm' },
  ],
  dapur: [
    { ref: 1, name: () => 'Meja masak 180×60', price: 1479000, shop: 'Tokopedia', query: 'meja dapur 180x60' },
    { ref: 2, name: () => 'Kulkas satu pintu 60×65', price: 1899000, shop: 'Tokopedia', query: 'kulkas 1 pintu' },
    { ref: 3, name: () => 'Rak bumbu 30×60', price: 175000, shop: 'Shopee', query: 'rak bumbu dapur 30x60' },
    { ref: 4, name: () => 'Wastafel cuci piring 60×45', price: 569000, shop: 'Shopee', query: 'bak cuci piring 60x45' },
  ],
  kerja: [
    { ref: 1, name: () => 'Meja kerja 120×50', price: 559000, shop: 'Tokopedia', query: 'meja kerja 120x50' },
    { ref: 2, name: () => 'Kursi kerja 50×50', price: 689000, shop: 'Shopee', query: 'kursi kerja ergonomis' },
    { ref: 3, name: () => 'Rak berkas 40×80', price: 335000, shop: 'Tokopedia', query: 'rak berkas 40x80' },
  ],
  mandi: [
    { ref: 1, name: () => 'Set shower 90×90', price: 1239000, shop: 'Tokopedia', query: 'shower box 90x90' },
    { ref: 2, name: () => 'Toilet duduk compact', price: 989000, shop: 'Shopee', query: 'toilet duduk compact' },
    { ref: 3, name: () => 'Wastafel 50×40', price: 345000, shop: 'Shopee', query: 'wastafel kecil 50x40' },
  ],
};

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
  const label = input.dimensions === 'custom' ? 'ukuran sendiri' : `${input.dimensions} m`;
  const list = buyLists[planId] ?? [];

  return {
    id,
    roomType: input.roomType,
    style: input.style,
    dimensions: label,
    prompt: briefFor(planId, input.style, input.color),
    drawing: planSvg(planId, { floor: floorFor(input.style), accent: colorHex(input.color), size: drawn }),
    plan: planId,
    planSize: drawn,
    products: list.map(
      (b): Product => ({
        ref: b.ref,
        name: b.name(input.style),
        price: b.price,
        affiliateUrl: b.shop === 'Tokopedia' ? tokopediaUrl(b.query) : shopeeUrl(b.query),
        shop: b.shop,
      }),
    ),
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
