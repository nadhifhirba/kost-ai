import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { PLANS, STYLE_FACTOR, planLegend, planSvg, resolvePlan, type PlanKey } from './plan';

export type Product = {
  name: string;
  price: number;
  affiliateUrl: string;
  shop: 'Tokopedia' | 'Shopee';
  ref?: number;
  img?: string;
  color?: string;
  accent?: boolean;
  extra?: boolean;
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
  palette?: string[];
  products: Product[];
  createdAt: string;
};

type DesignState = {
  designs: Design[];
  extras: string[];
  budget: number;
  lastQuery: string;
  setLastQuery: (query: string) => void;
  addDesign: (design: Design) => void;
  removeDesign: (id: string) => void;
  clearDesigns: () => void;
  toggleExtra: (name: string) => void;
  clearExtras: () => void;
  setBudget: (budget: number) => void;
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

export const paletteColors = [
  { name: 'Jati tua', hex: '#5C4033' },
  { name: 'Hijau lumut', hex: '#9CAF88' },
  { name: 'Lempung', hex: '#C4B5A5' },
  { name: 'Batu', hex: '#7A7268' },
  { name: 'Krem', hex: '#FFFDF9' },
] as const;

const allColors = [...colors, ...paletteColors];

export const defaultColor = colors[0].name;
export const colorHex = (name: string) => allColors.find((c) => c.name === name)?.hex ?? colors[0].hex;

const mixHex = (hex: string, other: string, amount: number) => {
  const read = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = read(hex);
  const b = read(other);
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, '0')).join('')}`;
};

const WARDROBE = '#B9CAD6';

export const paletteFills = (color: string, palette: string[] = []): Record<string, string> => {
  const main = colorHex(palette[0] ?? color);
  const second = palette[1] ? colorHex(palette[1]) : WARDROBE;
  return { Kasur: mixHex(main, '#fffdf9', 0.45), Lemari: second };
};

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

const priced = (price: number, style?: string) => {
  const factor = style ? STYLE_FACTOR[style] ?? 1 : 1;
  return factor === 1 ? price : Math.round((price * factor) / 10000) * 10000 - 1000;
};

export const productsFor = (planId: PlanKey, fills: Record<string, string> = {}, size?: { w: number; d: number }, style?: string): Product[] => {
  const labels = planLegend(planId, size, style).items;
  const word = style ? ` ${style.toLowerCase()}` : '';
  const link = (shop: Product['shop'], query: string) => (shop === 'Tokopedia' ? tokopediaUrl(query) : shopeeUrl(query));
  const base = (buyLists[planId] ?? []).map((b) => ({
    ref: b.ref,
    name: labels[b.ref - 1].label,
    img: labels[b.ref - 1].img,
    color: fills[labels[b.ref - 1].short] ?? labels[b.ref - 1].color,
    accent: labels[b.ref - 1].accent,
    price: priced(b.price, style),
    affiliateUrl: link(b.shop, `${b.query}${word}`),
    shop: b.shop,
  }));
  const added = resolvePlan(planId, size, style).added.map((item, index) => {
    const ref = PLANS[planId].items.length + index + 1;
    return {
      ref,
      name: labels[ref - 1].label,
      img: labels[ref - 1].img,
      color: labels[ref - 1].color,
      accent: false,
      price: priced(item.price, style),
      affiliateUrl: link(item.shop, `${item.query}${word}`),
      shop: item.shop,
    };
  });
  return [...base, ...added];
};

const seed = (planId: PlanKey, input: Omit<Design, 'drawing' | 'plan' | 'planSize' | 'prompt' | 'products' | 'color'>): Design => ({
  ...input,
  color: defaultColor,
  prompt: briefFor(planId, input.style, defaultColor),
  drawing: planSvg(planId, { floor: floorFor(input.style), accent: colorHex(defaultColor), style: input.style, fills: paletteFills(defaultColor) }),
  plan: planId,
  planSize: resolvePlan(planId).size,
  products: productsFor(planId, paletteFills(defaultColor), undefined, input.style),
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
  palette?: string[];
}) => {
  const planId = planForRoom(input.roomType);
  const fills = paletteFills(input.color, input.palette);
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
    drawing: planSvg(planId, { floor: floorFor(input.style), accent: colorHex(input.color), size: drawn, style: input.style, fills }),
    plan: planId,
    planSize: drawn,
    products: productsFor(planId, fills, drawn, input.style),
    color: input.color,
    ...(input.palette?.length ? { palette: input.palette } : {}),
    createdAt: new Date().toISOString(),
  } satisfies Design;
};

export type CatalogItem = { name: string; price: number; low: number; high: number; note: string; query: string; img: string; color: string };

export const catalog: CatalogItem[] = [
  { name: 'Meja lipat dinding', price: 785000, low: 450000, high: 900000, note: 'Terlipat setebal 6 cm, muat di dinding 2×2 m.', query: 'meja lipat dinding minimalis', img: 'meja', color: '#C9D3BE' },
  { name: 'Rak besi hitam', price: 980000, low: 650000, high: 1200000, note: 'Lima susun, lebar 60 cm, kuat 15 kg per rak.', query: 'rak besi hitam 5 susun', img: 'rak-besi', color: '#B9CAD6' },
  { name: 'Lampu meja hangat', price: 275000, low: 150000, high: 350000, note: 'Bohlam 2700K, kabel 1,5 m, colokan biasa.', query: 'lampu meja cahaya hangat kamar', img: 'lampu-meja', color: '#F1DFA7' },
  { name: 'Cermin LED bulat', price: 575000, low: 350000, high: 750000, note: 'Diameter 50 cm, tiga mode cahaya, tempel di dinding.', query: 'cermin led bulat kamar mandi', img: 'cermin-led', color: '#E7BBA6' },
  { name: 'Keranjang laundry', price: 180000, low: 90000, high: 250000, note: 'Lebar 28 cm, berdiri di sela lemari dan pintu.', query: 'keranjang laundry slim', img: 'keranjang', color: '#E2D6BC' },
  { name: 'Papan pegboard', price: 265000, low: 150000, high: 350000, note: 'Panel 60 cm dengan 12 kait dan 2 keranjang kecil.', query: 'pegboard organizer meja kerja', img: 'pegboard', color: '#C9D3BE' },
];

export const extraProducts = (names: string[], after: number): Product[] =>
  catalog
    .filter((item) => names.includes(item.name))
    .map((item, index) => ({
      ref: after + index + 1,
      name: item.name,
      img: `/products/${item.img}.svg`,
      color: item.color,
      price: item.price,
      shop: 'Tokopedia',
      affiliateUrl: tokopediaUrl(item.query),
      extra: true,
    }));

export const withExtras = (products: Product[], names: string[]) => [
  ...products,
  ...extraProducts(names.filter((name) => !products.some((p) => p.name === name)), products.length),
];

const PRICE_RANGE: Record<string, [number, number]> = {
  kasur: [1500000, 3200000],
  lemari: [800000, 1600000],
  meja: [450000, 900000],
  nakas: [150000, 350000],
  sofa: [1400000, 2800000],
  'meja-kopi': [250000, 600000],
  'rak-tv': [450000, 950000],
  tanaman: [90000, 250000],
  'meja-masak': [1100000, 2000000],
  kulkas: [1600000, 2600000],
  'rak-bumbu': [120000, 260000],
  wastafel: [300000, 800000],
  'meja-kerja': [450000, 900000],
  kursi: [450000, 1200000],
  'rak-besi': [250000, 500000],
  shower: [900000, 1800000],
  toilet: [750000, 1500000],
  'rak-gantung': [150000, 400000],
  'lampu-meja': [150000, 350000],
  'rak-buku': [350000, 800000],
};

export const priceRange = (img: string): [number, number] => {
  const slug = img.replace(/^.*\//, '').replace(/\.svg$/, '');
  return PRICE_RANGE[slug] ?? [0, 0];
};

const baseNames = (d: Pick<Design, 'products'>) =>
  d.products
    .filter((p) => !p.extra)
    .map((p) => p.name)
    .join('|');

export const sameRoom = (a: Design, b: Pick<Design, 'roomType' | 'style' | 'dimensions' | 'color' | 'products'>) =>
  a.roomType === b.roomType && a.style === b.style && a.dimensions === b.dimensions && a.color === b.color && baseNames(a) === baseNames(b);

const dedupe = (designs: Design[]) => designs.filter((d, i) => designs.findIndex((other) => sameRoom(other, d)) === i);

export const useDesignStore = create<DesignState>()(
  persist(
    (set) => ({
      designs: seedDesigns,
      extras: [],
      budget: 1500000,
      lastQuery: '',
      setLastQuery: (lastQuery) => set({ lastQuery }),
      addDesign: (design) =>
        set((state) => ({ designs: [design, ...state.designs.filter((d) => d.id !== design.id && !sameRoom(d, design))] })),
      removeDesign: (id) => set((state) => ({ designs: state.designs.filter((design) => design.id !== id) })),
      clearDesigns: () => set({ designs: seedDesigns }),
      toggleExtra: (name) =>
        set((state) => ({ extras: state.extras.includes(name) ? state.extras.filter((n) => n !== name) : [...state.extras, name] })),
      clearExtras: () => set({ extras: [] }),
      setBudget: (budget) => set({ budget }),
    }),
    {
      name: 'betah-denah',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      version: 2,
      migrate: (persisted) => {
        const state = persisted as Partial<DesignState>;
        if (Array.isArray(state.designs)) {
          state.designs = dedupe(state.designs.map((d) => seedDesigns.find((seedDesign) => seedDesign.id === d.id) ?? d));
        }
        return state as DesignState;
      },
      partialize: (state) => ({ designs: state.designs, extras: state.extras, budget: state.budget, lastQuery: state.lastQuery }),
    },
  ),
);

export const getDesignById = (id: string) => seedDesigns.find((design) => design.id === id);

export const marketplaceSearch = (shop: 'Tokopedia' | 'Shopee', query: string) =>
  shop === 'Tokopedia' ? tokopediaUrl(query) : shopeeUrl(query);

export type Installment = { ref: number; name: string; price: number; month: number };

export const installments = (products: Product[], budget: number) => {
  let spent = 0;
  const rows: Installment[] = products.map((p) => {
    spent += p.price;
    return { ref: p.ref ?? 0, name: p.name, price: p.price, month: Math.max(1, Math.ceil(spent / budget)) };
  });
  return { rows, months: rows.length ? rows[rows.length - 1].month : 0 };
};

const monthName = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const monthLabel = (offset: number, now = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: 'numeric', timeZone: 'Asia/Jakarta' }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === 'year')?.value);
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  return monthName.format(new Date(Date.UTC(year, month - 1 + offset, 15)));
};
