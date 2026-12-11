import { create } from 'zustand';
import { PLANS, planLegend, planSvg, resolvePlan, type PlanKey } from './plan';

export type Product = {
  name: string;
  price: number;
  affiliateUrl: string;
  shop: 'Tokopedia' | 'Shopee';
  ref?: number;
  img?: string;
  color?: string;
  accent?: boolean;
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
  color: string;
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

export const floorFor = (style: string) => floors[style] ?? floors.Minimalis;

const paletteNote: Record<string, string> = {
  Minimalis: 'dua warna netral tanpa ornamen, garis sambungan dibiarkan terlihat.',
  Japandi: 'kayu muda dan kain linen, dengan warna pilihanmu hanya di perabot beraksen.',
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
  const match = dimensions.match(/^(\d+)\s*[x×]\s*(\d+)/i);
  if (!match) return undefined;
  return { w: Number(match[1]), d: Number(match[2]) };
};

export const briefFor = (planId: PlanKey, style: string, color: string) => {
  const notes = PLANS[planId].notes;
  const palette = paletteNote[style] ?? paletteNote.Minimalis;
  return `${notes[0]} ${notes[1]} Warna aksen ${color.toLowerCase()} dipakai di perabot beraksen. Palet ${style}: ${palette}`;
};

export const minSize = (roomType: string) => PLANS[planForRoom(roomType)].size;

type Buy = { ref: number; price: number; shop: Product['shop']; query: string };

const buyLists: Record<string, Buy[]> = {
  tidur: [
    { ref: 1, price: 2349000, shop: 'Tokopedia', query: 'ranjang 120x200 minimalis' },
    { ref: 2, price: 1189000, shop: 'Shopee', query: 'lemari pakaian 60x180' },
    { ref: 3, price: 785000, shop: 'Shopee', query: 'meja lipat dinding 100x45' },
    { ref: 4, price: 219000, shop: 'Tokopedia', query: 'nakas kecil 40x40' },
  ],
  tamu: [
    { ref: 1, price: 1849000, shop: 'Tokopedia', query: 'sofa 2 dudukan 200 cm' },
    { ref: 2, price: 379000, shop: 'Shopee', query: 'meja kopi 80x50' },
    { ref: 3, price: 649000, shop: 'Tokopedia', query: 'rak tv rendah 120 cm' },
    { ref: 4, price: 129000, shop: 'Shopee', query: 'pot tanaman besar 40 cm' },
  ],
  dapur: [
    { ref: 1, price: 1479000, shop: 'Tokopedia', query: 'meja dapur 180x60' },
    { ref: 2, price: 1899000, shop: 'Tokopedia', query: 'kulkas 1 pintu' },
    { ref: 3, price: 175000, shop: 'Shopee', query: 'rak bumbu dapur 30x60' },
    { ref: 4, price: 569000, shop: 'Shopee', query: 'bak cuci piring 60x45' },
  ],
  kerja: [
    { ref: 1, price: 559000, shop: 'Tokopedia', query: 'meja kerja 120x50' },
    { ref: 2, price: 689000, shop: 'Shopee', query: 'kursi kerja ergonomis' },
    { ref: 3, price: 335000, shop: 'Tokopedia', query: 'rak berkas 40x80' },
  ],
  mandi: [
    { ref: 1, price: 1239000, shop: 'Tokopedia', query: 'shower box 90x90' },
    { ref: 2, price: 989000, shop: 'Shopee', query: 'toilet duduk compact' },
    { ref: 3, price: 345000, shop: 'Shopee', query: 'wastafel kecil 50x40' },
  ],
};

export const productsFor = (planId: PlanKey): Product[] => {
  const labels = planLegend(planId).items;
  return (buyLists[planId] ?? []).map((b) => ({
    ref: b.ref,
    name: labels[b.ref - 1].label,
    img: labels[b.ref - 1].img,
    color: labels[b.ref - 1].color,
    accent: labels[b.ref - 1].accent,
    price: b.price,
    affiliateUrl: b.shop === 'Tokopedia' ? tokopediaUrl(b.query) : shopeeUrl(b.query),
    shop: b.shop,
  }));
};

const seed = (planId: PlanKey, input: Omit<Design, 'drawing' | 'plan' | 'planSize' | 'prompt' | 'products' | 'color'>): Design => ({
  ...input,
  color: defaultColor,
  prompt: briefFor(planId, input.style, defaultColor),
  drawing: planSvg(planId, { floor: floorFor(input.style), accent: colorHex(defaultColor) }),
  plan: planId,
  planSize: resolvePlan(planId).size,
  products: productsFor(planId),
});

export const seedDesigns: Design[] = [
  seed('tidur', { id: 'japandi-3x3', roomType: 'Kamar Tidur', style: 'Japandi', dimensions: '3×3 m', createdAt: '2026-12-09T02:00:00.000Z' }),
  seed('tamu', { id: 'living-industrial-mini', roomType: 'Ruang Tamu', style: 'Industrial', dimensions: '3×4 m', createdAt: '2026-12-04T11:00:00.000Z' }),
  seed('dapur', { id: 'kitchen-scandi-mini', roomType: 'Dapur Mini', style: 'Skandinavia', dimensions: '2×3 m', createdAt: '2026-11-27T09:30:00.000Z' }),
  seed('kerja', { id: 'work-zone-2x2', roomType: 'Area Kerja', style: 'Minimalis', dimensions: '2×2 m', createdAt: '2026-11-21T07:45:00.000Z' }),
  seed('tamu', { id: 'boho-studio-corner', roomType: 'Ruang Tamu', style: 'Bohemia', dimensions: '3×4 m', createdAt: '2026-11-09T13:10:00.000Z' }),
  seed('mandi', { id: 'bathroom-clean-zinc', roomType: 'Kamar Mandi', style: 'Minimalis', dimensions: '2×2 m', createdAt: '2026-10-30T08:00:00.000Z' }),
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
  const label = size ? `${size.w}×${size.d} m` : input.dimensions;

  return {
    id,
    roomType: input.roomType,
    style: input.style,
    dimensions: label,
    prompt: briefFor(planId, input.style, input.color),
    drawing: planSvg(planId, { floor: floorFor(input.style), accent: colorHex(input.color), size: drawn }),
    plan: planId,
    planSize: drawn,
    products: productsFor(planId),
    color: input.color,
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
