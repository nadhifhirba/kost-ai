export type Tone = 'clay' | 'blue' | 'line' | 'red' | 'accent';
export type Wall = 'n' | 's' | 'e' | 'w';
export type Anchor = 'nw' | 'ne' | 'sw' | 'se';

export type Opening = { wall: Wall; at: number; width: number };

export type PlanItem = {
  short: string;
  label: string;
  w: number;
  d: number;
  x: number;
  y: number;
  anchor?: Anchor;
  tone?: Tone;
};

export type PlanSpec = {
  room: string;
  size: { w: number; d: number };
  door: Opening;
  windows: Opening[];
  items: PlanItem[];
  notes: string[];
  facts: { n?: number; text: string }[];
};

export const INK = '#33322E';
const OAT = '#F4EEE1';
const PAPER = '#FFFCF5';

export const TILES = ['#E7BBA6', '#B9CAD6', '#C9D3BE', '#F1DFA7', '#E2D6BC'] as const;
export const tileColor = (index: number) => TILES[index % TILES.length];

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const meters = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1).replace('.', ','));
const meters2 = (value: number) => value.toFixed(2).replace('.', ',');

const IMAGES: Record<string, string> = {
  'tidur:Kasur': 'kasur', 'tidur:Lemari': 'lemari', 'tidur:Meja lipat': 'meja', 'tidur:Nakas': 'nakas',
  'tamu:Sofa': 'sofa', 'tamu:Meja kopi': 'meja-kopi', 'tamu:Rak TV': 'rak-tv', 'tamu:Tanaman': 'tanaman',
  'dapur:Meja masak': 'meja-masak', 'dapur:Kulkas': 'kulkas', 'dapur:Rak bumbu': 'rak-bumbu', 'dapur:Wastafel': 'wastafel',
  'kerja:Meja': 'meja-kerja', 'kerja:Kursi': 'kursi', 'kerja:Rak': 'rak-besi',
  'mandi:Shower': 'shower', 'mandi:Toilet': 'toilet', 'mandi:Wastafel': 'wastafel',
  'tidur-pastel:Kasur': 'kasur', 'tidur-pastel:Rak gantung': 'rak-gantung', 'tidur-pastel:Lampu': 'lampu-meja',
  'baca:Kursi': 'kursi', 'baca:Rak buku': 'rak-buku', 'baca:Lampu': 'lampu-meja',
  'rak:Rak gantung': 'rak-gantung', 'rak:Meja lipat': 'meja', 'rak:Tanaman': 'tanaman',
};

export const imageFor = (key: string, short: string) => `/products/${IMAGES[`${key}:${short}`] ?? 'meja'}.svg`;

export const PLANS = {
  tidur: {
    room: 'Kamar tidur',
    size: { w: 3, d: 3 },
    door: { wall: 's', at: 1.45, width: 0.8 },
    windows: [{ wall: 'n', at: 1.5, width: 1.2 }],
    items: [
      { short: 'Kasur', label: 'Kasur 120×200', w: 1.2, d: 2, x: 0.15, y: 0.15, tone: 'clay' },
      { short: 'Lemari', label: 'Lemari 60×180', w: 0.6, d: 1.8, x: 0.15, y: 0.8, anchor: 'ne', tone: 'blue' },
      { short: 'Meja lipat', label: 'Meja lipat 100×45', w: 1, d: 0.45, x: 1.85, y: 0.15, tone: 'accent' },
      { short: 'Nakas', label: 'Nakas 40×40', w: 0.4, d: 0.4, x: 1.4, y: 0.15, tone: 'line' },
    ],
    notes: [
      'Kasur 120×200 rapat ke dinding barat, kepala di utara, dan menyisakan 85 cm di kaki kasur untuk jalur ke pintu.',
      'Lemari 60 cm di dinding timur, meja 1 m di bawah jendela, nakas di samping kepala kasur.',
    ],
    facts: [
      { n: 1, text: 'Di sisi barat, kepala di utara. Kaki kasur menyisakan 85 cm ke pintu.' },
      { n: 2, text: 'Sisi timur, 90 cm dari kasur. Pintu lemari membuka 30 cm, jadi jalur tersisa 60 cm.' },
      { n: 3, text: 'Di bawah jendela utara, lebar 100 cm. Dilipat saat tidak dipakai.' },
      { n: 4, text: 'Di samping kepala kasur, terjangkau tangan dari bantal.' },
      {  text: 'Pintu membuka ke dalam dan tidak menyentuh kasur, nakas atau lemari.' },
    ],
  },
  tamu: {
    room: 'Ruang tamu',
    size: { w: 3, d: 4 },
    door: { wall: 's', at: 2.1, width: 0.9 },
    windows: [{ wall: 'n', at: 0.8, width: 1.6 }],
    items: [
      { short: 'Sofa', label: 'Sofa 200×85', w: 0.85, d: 2, x: 0.15, y: 1.4, tone: 'accent' },
      { short: 'Meja kopi', label: 'Meja kopi 80×50', w: 0.8, d: 0.5, x: 1.3, y: 1.9, tone: 'blue' },
      { short: 'Rak TV', label: 'Rak TV 40×120', w: 0.4, d: 1.2, x: 0.15, y: 1.5, anchor: 'ne', tone: 'clay' },
      { short: 'Tanaman', label: 'Tanaman 40×40', w: 0.4, d: 0.4, x: 0.15, y: 0.15, tone: 'line' },
    ],
    notes: [
      'Sofa 200 cm menghadap timur supaya sisa 1,3 m di tengah jadi jalur jalan yang lega.',
      'Rak TV rendah di dinding timur, tanaman di sudut dekat jendela utara.',
    ],
    facts: [
      { n: 1, text: 'Menghadap timur ke rak TV. Sisa sekitar 1,3 m di tengah jadi jalur jalan.' },
      { n: 2, text: 'Di depan sofa, 80×50 cm.' },
      { n: 3, text: 'Dinding timur, rendah dan sempit.' },
      { n: 4, text: 'Sudut dekat jendela utara.' },
    ],
  },
  dapur: {
    room: 'Dapur mini',
    size: { w: 2, d: 3 },
    door: { wall: 's', at: 0.35, width: 0.8 },
    windows: [{ wall: 'n', at: 0.6, width: 1 }],
    items: [
      { short: 'Meja masak', label: 'Meja masak 180×60', w: 1.8, d: 0.6, x: 0.15, y: 0.15, tone: 'accent' },
      { short: 'Kulkas', label: 'Kulkas 60×65', w: 0.6, d: 0.65, x: 0.15, y: 0.15, anchor: 'se', tone: 'clay' },
      { short: 'Rak bumbu', label: 'Rak bumbu 30×60', w: 0.3, d: 0.6, x: 0.15, y: 0.95, anchor: 'ne', tone: 'blue' },
      { short: 'Wastafel', label: 'Wastafel 60×45', w: 0.6, d: 0.45, x: 0.15, y: 1.4, tone: 'line' },
    ],
    notes: [
      'Meja masak 180 cm menyusur dinding utara, di bawah jendela supaya asap keluar.',
      'Kulkas di sudut tenggara, rak bumbu di dinding timur, wastafel di barat.',
    ],
    facts: [
      { n: 1, text: 'Menyusur dinding utara di bawah jendela supaya asap keluar.' },
      { n: 2, text: 'Sudut tenggara, 60×65 cm.' },
      { n: 3, text: 'Dinding timur, 30×60 cm.' },
      { n: 4, text: 'Dinding barat, 60×45 cm.' },
    ],
  },
  kerja: {
    room: 'Area kerja',
    size: { w: 2, d: 2 },
    door: { wall: 's', at: 0.2, width: 0.7 },
    windows: [{ wall: 'n', at: 0.25, width: 1.2 }],
    items: [
      { short: 'Meja', label: 'Meja 120×50', w: 1.2, d: 0.5, x: 0.2, y: 0.15, tone: 'accent' },
      { short: 'Kursi', label: 'Kursi 50×50', w: 0.5, d: 0.5, x: 0.55, y: 0.85, tone: 'clay' },
      { short: 'Rak', label: 'Rak 40×80', w: 0.4, d: 0.8, x: 0.15, y: 0.75, anchor: 'ne', tone: 'blue' },
    ],
    notes: [
      'Meja 120 cm menempel dinding jendela, kursi ditarik 35 cm dari meja supaya bisa berdiri.',
      'Rak 80 cm di dinding timur untuk berkas dan printer kecil.',
    ],
    facts: [
      { n: 1, text: 'Menempel dinding jendela, lebar 120 cm.' },
      { n: 2, text: 'Ditarik 35 cm dari meja supaya bisa berdiri.' },
      { n: 3, text: 'Dinding timur, 40×80 cm untuk berkas dan printer kecil.' },
    ],
  },
  mandi: {
    room: 'Kamar mandi',
    size: { w: 2, d: 2 },
    door: { wall: 's', at: 1.1, width: 0.7 },
    windows: [],
    items: [
      { short: 'Shower', label: 'Shower 90×90', w: 0.9, d: 0.9, x: 0.15, y: 0.15, anchor: 'ne', tone: 'line' },
      { short: 'Toilet', label: 'Toilet 40×65', w: 0.4, d: 0.65, x: 0.15, y: 1, tone: 'clay' },
      { short: 'Wastafel', label: 'Wastafel 50×40', w: 0.5, d: 0.4, x: 0.15, y: 0.15, tone: 'blue' },
    ],
    notes: [
      'Shower 90×90 di sudut timur laut, toilet di dinding barat, wastafel di dekat pintu.',
      'Sisa 60 cm di depan pintu dibiarkan kosong supaya tidak ada yang menghalangi masuk.',
    ],
    facts: [
      { n: 1, text: 'Sudut timur laut, 90×90 cm.' },
      { n: 2, text: 'Dinding barat, 40×65 cm.' },
      { n: 3, text: 'Sudut barat laut, 50×40 cm.' },
      {  text: 'Sisa 60 cm di depan pintu dibiarkan kosong.' },
    ],
  },
  'tidur-pastel': {
    room: 'Kamar tidur',
    size: { w: 2.8, d: 2.8 },
    door: { wall: 's', at: 0.4, width: 0.8 },
    windows: [{ wall: 'n', at: 1.4, width: 1 }],
    items: [
      { short: 'Kasur', label: 'Kasur 120×200', w: 1.2, d: 2, x: 0.15, y: 0.15, tone: 'line' },
      { short: 'Rak gantung', label: 'Rak gantung 60×25', w: 0.6, d: 0.25, x: 0.15, y: 0.3, anchor: 'ne', tone: 'blue' },
      { short: 'Lampu', label: 'Lampu lantai 30×30', w: 0.3, d: 0.3, x: 0.15, y: 0.15, anchor: 'se', tone: 'clay' },
    ],
    notes: [
      'Kasur 120×200 di dinding utara, rak gantung 60 cm sejajar kepala kasur di dinding timur.',
      'Lampu lantai di sudut tenggara, jendela utara tetap terbuka penuh.',
    ],
    facts: [
      { n: 1, text: 'Dinding utara, 120×200 cm.' },
      { n: 2, text: 'Dinding timur, sejajar kepala kasur.' },
      { n: 3, text: 'Sudut tenggara. Jendela utara tetap terbuka penuh.' },
    ],
  },
  baca: {
    room: 'Sudut baca',
    size: { w: 2.2, d: 1.8 },
    door: { wall: 's', at: 1.4, width: 0.8 },
    windows: [{ wall: 'n', at: 0.7, width: 1 }],
    items: [
      { short: 'Kursi', label: 'Kursi 70×70', w: 0.7, d: 0.7, x: 0.55, y: 0.55, tone: 'accent' },
      { short: 'Rak buku', label: 'Rak buku 30×110', w: 0.3, d: 1.1, x: 0.15, y: 0.45, tone: 'clay' },
      { short: 'Lampu', label: 'Lampu baca 30×30', w: 0.3, d: 0.3, x: 0.15, y: 0.15, anchor: 'ne', tone: 'blue' },
    ],
    notes: [
      'Kursi 70 cm ditempatkan 60 cm dari rak buku supaya kaki tetap bisa diluruskan.',
      'Rak buku 110 cm di dinding barat, lampu baca di sudut timur laut dekat jendela.',
    ],
    facts: [
      { n: 1, text: 'Diletakkan 60 cm dari rak buku supaya kaki bisa diluruskan.' },
      { n: 2, text: 'Dinding barat, tinggi 110 cm.' },
      { n: 3, text: 'Sudut timur laut dekat jendela.' },
    ],
  },
  rak: {
    room: 'Rak dinding',
    size: { w: 2.4, d: 1.6 },
    door: { wall: 's', at: 0.6, width: 0.7 },
    windows: [],
    items: [
      { short: 'Rak gantung', label: 'Rak gantung 200×35', w: 2, d: 0.35, x: 0.2, y: 0.15, tone: 'clay' },
      { short: 'Meja lipat', label: 'Meja lipat 45×80', w: 0.45, d: 0.8, x: 0, y: 0.65, anchor: 'ne', tone: 'accent' },
      { short: 'Tanaman', label: 'Tanaman 40×40', w: 0.4, d: 0.4, x: 0.15, y: 0.95, tone: 'blue' },
    ],
    notes: [
      'Rak gantung 2 m memenuhi dinding utara, menyisakan 1,1 m lantai bebas di bawahnya.',
      'Meja lipat 45 cm di dinding timur, tanaman di sudut barat daya dekat pintu.',
    ],
    facts: [
      { n: 1, text: 'Memenuhi dinding utara, menyisakan 1,1 m lantai bebas di bawahnya.' },
      { n: 2, text: 'Dinding timur, dibuka saat perlu.' },
      { n: 3, text: 'Sudut barat daya dekat pintu.' },
    ],
  },
} satisfies Record<string, PlanSpec>;

export type PlanKey = keyof typeof PLANS;

const resolve = <T extends PlanItem>(item: T, size: { w: number; d: number }) => {
  const anchor = item.anchor ?? 'nw';
  const x = anchor === 'ne' || anchor === 'se' ? size.w - item.x - item.w : item.x;
  const y = anchor === 'sw' || anchor === 'se' ? size.d - item.y - item.d : item.y;
  return { ...item, rx: x, ry: y };
};

type Shop = 'Tokopedia' | 'Shopee';
type Piece = { short: string; img: string; price: number; shop: Shop; query: string };
export type AddOn = PlanItem & { img: string; price: number; shop: Shop; query: string; fact: string };

const cm = (value: number) => Math.round(value * 100);

const SPOT: Partial<Record<string, { x: number; y: number; anchor: Anchor; w: number; d: number }>> = {
  tidur: { x: 0.12, y: 0.2, anchor: 'sw', w: 0.35, d: 0.35 },
  tamu: { x: 0.15, y: 0.15, anchor: 'ne', w: 0.4, d: 0.4 },
  dapur: { x: 0.15, y: 1.65, anchor: 'ne', w: 0.3, d: 0.4 },
  kerja: { x: 0.15, y: 0.15, anchor: 'ne', w: 0.35, d: 0.35 },
  mandi: { x: 0.15, y: 0.62, anchor: 'nw', w: 0.3, d: 0.3 },
};

const STYLE_PIECE: Record<string, { dry: Piece; wet: Piece } | undefined> = {
  Minimalis: undefined,
  Japandi: {
    dry: { short: 'Lampu kertas', img: 'lampu-meja', price: 249000, shop: 'Tokopedia', query: 'lampu lantai kertas washi' },
    wet: { short: 'Bangku kayu', img: 'nakas', price: 189000, shop: 'Tokopedia', query: 'bangku kayu pendek' },
  },
  Industrial: {
    dry: { short: 'Rak besi', img: 'rak-besi', price: 299000, shop: 'Shopee', query: 'rak besi hitam kecil 3 susun' },
    wet: { short: 'Rak besi', img: 'rak-besi', price: 299000, shop: 'Shopee', query: 'rak besi hitam kecil 3 susun' },
  },
  Skandinavia: {
    dry: { short: 'Pot tanaman', img: 'tanaman', price: 129000, shop: 'Shopee', query: 'pot tanaman hias putih' },
    wet: { short: 'Pot tanaman', img: 'tanaman', price: 129000, shop: 'Shopee', query: 'pot tanaman hias putih kecil' },
  },
  Bohemia: {
    dry: { short: 'Keranjang rotan', img: 'keranjang', price: 159000, shop: 'Shopee', query: 'keranjang rotan anyaman' },
    wet: { short: 'Keranjang rotan', img: 'keranjang', price: 159000, shop: 'Shopee', query: 'keranjang rotan anyaman kecil' },
  },
  Modern: {
    dry: { short: 'Lampu lantai', img: 'lampu-meja', price: 389000, shop: 'Tokopedia', query: 'lampu lantai minimalis hitam' },
    wet: { short: 'Rak sudut', img: 'rak-gantung', price: 219000, shop: 'Tokopedia', query: 'rak sudut stainless' },
  },
};

export const STYLE_FACTOR: Record<string, number> = {
  Minimalis: 1,
  Japandi: 1.12,
  Industrial: 0.94,
  Skandinavia: 1.06,
  Bohemia: 0.9,
  Modern: 1.18,
};

const ROOMY: Partial<Record<string, (PlanItem & { img: string; price: number; shop: Shop; query: string })[]>> = {
  tidur: [
    { short: 'Rak buku', label: '', w: 0.3, d: 0.8, x: 0.15, y: 0.15, anchor: 'se', img: 'rak-buku', price: 359000, shop: 'Shopee', query: 'rak buku 30x80' },
    { short: 'Kursi santai', label: '', w: 0.6, d: 0.6, x: 0.15, y: 0.7, anchor: 'sw', img: 'kursi', price: 649000, shop: 'Tokopedia', query: 'kursi santai kecil' },
  ],
  tamu: [
    { short: 'Kursi baca', label: '', w: 0.6, d: 0.6, x: 0.15, y: 0.7, anchor: 'ne', img: 'kursi', price: 689000, shop: 'Tokopedia', query: 'kursi baca empuk' },
    { short: 'Meja samping', label: '', w: 0.4, d: 0.4, x: 0.15, y: 0.15, anchor: 'se', img: 'nakas', price: 199000, shop: 'Shopee', query: 'meja samping sofa 40 cm' },
  ],
  dapur: [
    { short: 'Meja makan', label: '', w: 0.7, d: 0.7, x: 0.15, y: 0.15, anchor: 'sw', img: 'meja', price: 549000, shop: 'Tokopedia', query: 'meja makan kecil 70x70' },
    { short: 'Rak piring', label: '', w: 0.4, d: 0.6, x: 0.15, y: 1.0, anchor: 'nw', img: 'rak-bumbu', price: 239000, shop: 'Shopee', query: 'rak piring susun 40 cm' },
  ],
  kerja: [
    { short: 'Rak buku', label: '', w: 0.3, d: 0.8, x: 0.15, y: 0.9, anchor: 'nw', img: 'rak-buku', price: 359000, shop: 'Shopee', query: 'rak buku 30x80' },
    { short: 'Lampu meja', label: '', w: 0.3, d: 0.3, x: 0.15, y: 0.15, anchor: 'se', img: 'lampu-meja', price: 189000, shop: 'Tokopedia', query: 'lampu meja kerja' },
  ],
  mandi: [
    { short: 'Lemari handuk', label: '', w: 0.4, d: 0.4, x: 0.15, y: 0.15, anchor: 'sw', img: 'lemari', price: 429000, shop: 'Tokopedia', query: 'lemari handuk kamar mandi kecil' },
    { short: 'Keranjang cucian', label: '', w: 0.4, d: 0.4, x: 0.15, y: 0.15, anchor: 'se', img: 'keranjang', price: 149000, shop: 'Shopee', query: 'keranjang cucian 40 cm' },
  ],
};

const SIDE: Record<Anchor, string> = { nw: 'sisi barat laut', ne: 'sisi timur laut', sw: 'sisi barat daya', se: 'sisi tenggara' };

type Box = { rx: number; ry: number; w: number; d: number };
const clash = (a: Box, b: Box) => a.rx < b.rx + b.w - 0.01 && b.rx < a.rx + a.w - 0.01 && a.ry < b.ry + b.d - 0.01 && b.ry < a.ry + a.d - 0.01;

const doorZone = (door: Opening, size: { w: number; d: number }): Box => {
  if (door.wall === 's') return { rx: door.at, ry: size.d - door.width, w: door.width, d: door.width };
  if (door.wall === 'n') return { rx: door.at, ry: 0, w: door.width, d: door.width };
  if (door.wall === 'w') return { rx: 0, ry: door.at, w: door.width, d: door.width };
  return { rx: size.w - door.width, ry: door.at, w: door.width, d: door.width };
};

export const resolvePlan = (key: PlanKey, size?: { w: number; d: number }, style?: string) => {
  const spec: PlanSpec = PLANS[key];
  const room = size && size.w >= spec.size.w && size.d >= spec.size.d ? size : spec.size;
  const items: (ReturnType<typeof resolve<PlanItem>> & Partial<AddOn>)[] = spec.items.map((item) => resolve(item, room));
  const taken: Box[] = [...items, doorZone(spec.door, room)];
  const added: AddOn[] = [];
  const place = (item: AddOn) => {
    const at = resolve(item, room);
    if (at.rx < 0 || at.ry < 0 || at.rx + at.w > room.w + 0.001 || at.ry + at.d > room.d + 0.001) return;
    if (taken.some((box) => clash(at, box))) return;
    taken.push(at);
    items.push(at);
    added.push(item);
  };

  const spot = SPOT[key];
  const kit = style ? STYLE_PIECE[style] : undefined;
  if (spot && kit && style) {
    const piece = key === 'mandi' || key === 'dapur' ? kit.wet : kit.dry;
    place({
      ...piece,
      ...spot,
      label: `${piece.short} ${cm(spot.w)}×${cm(spot.d)}`,
      tone: 'line',
      fact: `Pelengkap gaya ${style}, di ${SIDE[spot.anchor]}.`,
    });
  }

  if (room.w * room.d > spec.size.w * spec.size.d) {
    for (const extra of ROOMY[key] ?? []) {
      place({
        ...extra,
        label: `${extra.short} ${cm(extra.w)}×${cm(extra.d)}`,
        tone: 'line',
        fact: `Muat karena kamar lebih luas dari ${meters(spec.size.w)}×${meters(spec.size.d)} m. Letaknya di ${SIDE[extra.anchor ?? 'nw']}.`,
      });
    }
  }

  const base = spec.items.length;
  const facts = [
    ...spec.facts.filter((fact) => fact.n),
    ...added.map((item, index) => ({ n: base + index + 1, text: item.fact })),
    ...spec.facts.filter((fact) => !fact.n),
  ];
  return { ...spec, size: room, items, facts, added };
};

type Span = { a: number; b: number };

const spans = (length: number, holes: Span[]): Span[] => {
  const out: Span[] = [];
  let cursor = 0;
  for (const hole of [...holes].sort((p, q) => p.a - q.a)) {
    if (hole.a > cursor) out.push({ a: cursor, b: hole.a });
    cursor = Math.max(cursor, hole.b);
  }
  if (cursor < length) out.push({ a: cursor, b: length });
  return out;
};

export type PlanLegendItem = { n: number; short: string; label: string; w: number; d: number; img: string; color: string; accent: boolean };

export const planLegend = (key: PlanKey, size?: { w: number; d: number }, style?: string) => {
  const spec = resolvePlan(key, size, style);
  return {
    room: spec.room,
    size: spec.size,
    area: meters(Number((spec.size.w * spec.size.d).toFixed(1))),
    title: `${spec.room} ${meters(spec.size.w)}×${meters(spec.size.d)} m`,
    facts: spec.facts,
    items: spec.items.map((item, index): PlanLegendItem => ({ n: index + 1, short: item.short, label: item.label, w: Math.round(item.w * 100), d: Math.round(item.d * 100), img: item.img ? `/products/${item.img}.svg` : imageFor(key, item.short), color: tileColor(index), accent: item.tone === 'accent' })),
  };
};

export const planAccentItems = (key: PlanKey) =>
  PLANS[key].items.flatMap((item, index) => (item.tone === 'accent' ? [{ n: index + 1, short: item.short }] : []));

export const planSteps = (key: PlanKey) => [
  'Menggambar dinding',
  'Menaruh pintu dan jendela',
  ...PLANS[key].items.map((item) => `Menaruh ${item.short.toLowerCase()}`),
  'Menulis ukuran',
];

export function planSvg(
  key: PlanKey,
  options: { floor?: string; accent?: string; size?: { w: number; d: number }; style?: string; upto?: number; pending?: number[]; fills?: Record<string, string> } = {},
): string {
  const spec = resolvePlan(key, options.size, options.style);
  const accent = options.accent ?? '#C8B8A8';
  const floor = options.floor ?? PAPER;

  const scale = Math.min(440 / spec.size.w, 400 / spec.size.d);
  const planW = spec.size.w * scale;
  const planH = spec.size.d * scale;
  const wall = Math.max(14, Math.min(26, 0.1 * scale));
  const ox = 120;
  const oy = wall + 40;
  const sheetW = Math.round(ox + planW + wall + 64);
  const sheetH = Math.round(oy + planH + wall + 112);
  const f = (v: number) => v.toFixed(1);
  const upto = options.upto ?? Infinity;
  const layers: string[][] = [];
  let parts: string[] = [];
  const layer = () => {
    parts = [];
    layers.push(parts);
  };
  layer();

  parts.push(`<rect x="${ox}" y="${oy}" width="${f(planW)}" height="${f(planH)}" fill="${floor}"/>`);

  const grid: string[] = [];
  for (let gx = 1; gx < spec.size.w; gx += 1) grid.push(`M${f(ox + gx * scale)},${oy}V${f(oy + planH)}`);
  for (let gy = 1; gy < spec.size.d; gy += 1) grid.push(`M${ox},${f(oy + gy * scale)}H${f(ox + planW)}`);
  if (grid.length) {
    parts.push(`<path d="${grid.join('')}" stroke="${INK}" stroke-opacity="0.22" stroke-width="1.5" stroke-dasharray="3 7" fill="none"/>`);
  }

  layer();
  const wallPath: string[] = [];
  const openings = [spec.door, ...spec.windows];
  const wallSpans = (side: Wall, length: number) =>
    spans(
      length,
      openings.filter((opening) => opening.wall === side).map((opening) => ({ a: opening.at, b: opening.at + opening.width })),
    );

  for (const side of ['n', 's'] as const) {
    const y = side === 'n' ? oy - wall : oy + planH;
    for (const span of wallSpans(side, spec.size.w)) {
      const x0 = ox + span.a * scale - (span.a === 0 ? wall : 0);
      const x1 = ox + span.b * scale + (span.b === spec.size.w ? wall : 0);
      wallPath.push(`M${f(x0)},${f(y)}H${f(x1)}v${f(wall)}H${f(x0)}Z`);
    }
  }
  for (const side of ['w', 'e'] as const) {
    const x = side === 'w' ? ox - wall : ox + planW;
    for (const span of wallSpans(side, spec.size.d)) {
      const y0 = oy + span.a * scale;
      const y1 = oy + span.b * scale;
      wallPath.push(`M${f(x)},${f(y0)}V${f(y1)}h${f(wall)}V${f(y0)}Z`);
    }
  }
  parts.push(`<path d="${wallPath.join('')}" fill="${INK}"/>`);
  layer();

  for (const opening of spec.windows) {
    const a = opening.at * scale;
    const b = opening.width * scale;
    const horizontal = opening.wall === 'n' || opening.wall === 's';
    const base = opening.wall === 'n' ? oy - wall : opening.wall === 's' ? oy + planH : opening.wall === 'w' ? ox - wall : ox + planW;
    const start = (horizontal ? ox : oy) + a;
    if (horizontal) {
      parts.push(
        `<rect x="${f(start)}" y="${f(base)}" width="${f(b)}" height="${f(wall)}" fill="${PAPER}"/>`,
        `<path d="M${f(start)},${f(base + wall * 0.33)}H${f(start + b)}M${f(start)},${f(base + wall * 0.66)}H${f(start + b)}" stroke="${INK}" stroke-width="2"/>`,
        `<path d="M${f(start)},${f(base)}v${f(wall)}M${f(start + b)},${f(base)}v${f(wall)}" stroke="${INK}" stroke-width="3"/>`,
      );
    } else {
      parts.push(
        `<rect x="${f(base)}" y="${f(start)}" width="${f(wall)}" height="${f(b)}" fill="${PAPER}"/>`,
        `<path d="M${f(base + wall * 0.33)},${f(start)}V${f(start + b)}M${f(base + wall * 0.66)},${f(start)}V${f(start + b)}" stroke="${INK}" stroke-width="2"/>`,
        `<path d="M${f(base)},${f(start)}h${f(wall)}M${f(base)},${f(start + b)}h${f(wall)}" stroke="${INK}" stroke-width="3"/>`,
      );
    }
  }

  for (const opening of spec.windows) {
    const mid = (opening.at + opening.width / 2) * scale;
    const spot =
      opening.wall === 'n'
        ? { x: ox + mid, y: oy - wall - 10 }
        : opening.wall === 's'
          ? { x: ox + mid, y: oy + planH - 12 }
          : opening.wall === 'w'
            ? { x: ox + 34, y: oy + mid + 6 }
            : { x: ox + planW - 34, y: oy + mid + 6 };
    parts.push(
      `<text x="${f(spot.x)}" y="${f(spot.y)}" text-anchor="middle" font-size="19" font-weight="500" fill="${INK}">jendela</text>`,
    );
  }

  const door = spec.door;
  const dw = door.width * scale;
  const da = door.at * scale;
  let hingeX = 0;
  let hingeY = 0;
  let leafX = 0;
  let leafY = 0;
  let arc = '';
  if (door.wall === 's') {
    hingeX = ox + da;
    hingeY = oy + planH;
    leafX = hingeX;
    leafY = hingeY - dw;
    arc = `M${f(leafX)},${f(leafY)}A${f(dw)},${f(dw)} 0 0 1 ${f(hingeX + dw)},${f(hingeY)}`;
  } else if (door.wall === 'n') {
    hingeX = ox + da;
    hingeY = oy;
    leafX = hingeX;
    leafY = hingeY + dw;
    arc = `M${f(leafX)},${f(leafY)}A${f(dw)},${f(dw)} 0 0 0 ${f(hingeX + dw)},${f(hingeY)}`;
  } else if (door.wall === 'w') {
    hingeX = ox;
    hingeY = oy + da;
    leafX = hingeX + dw;
    leafY = hingeY;
    arc = `M${f(hingeX)},${f(hingeY + dw)}A${f(dw)},${f(dw)} 0 0 0 ${f(leafX)},${f(leafY)}`;
  } else {
    hingeX = ox + planW;
    hingeY = oy + da;
    leafX = hingeX - dw;
    leafY = hingeY;
    arc = `M${f(hingeX)},${f(hingeY + dw)}A${f(dw)},${f(dw)} 0 0 1 ${f(leafX)},${f(leafY)}`;
  }
  parts.push(
    `<path d="M${f(hingeX)},${f(hingeY)}L${f(leafX)},${f(leafY)}" stroke="${INK}" stroke-width="4"/>`,
    `<path d="${arc}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="7 6"/>`,
  );
  const doorLabel =
    door.wall === 's'
      ? { x: hingeX + dw / 2 + 4, y: hingeY - 14 }
      : door.wall === 'n'
        ? { x: hingeX + dw / 2 + 4, y: hingeY + 28 }
        : door.wall === 'w'
          ? { x: hingeX + dw / 2, y: hingeY + dw * 0.62 }
          : { x: hingeX - dw / 2, y: hingeY + dw * 0.62 };
  parts.push(
    `<text x="${f(doorLabel.x)}" y="${f(doorLabel.y)}" text-anchor="middle" font-size="19" font-weight="500" fill="${INK}">pintu</text>`,
  );

  spec.items.forEach((item, index) => {
    layer();
    const x = ox + item.rx * scale;
    const y = oy + item.ry * scale;
    const w = item.w * scale;
    const d = item.d * scale;
    if (options.pending?.includes(index)) {
      parts.push(
        `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(d)}" rx="6" fill="${floor}" stroke="${INK}" stroke-width="2.5" stroke-dasharray="8 6"/>`,
        `<circle cx="${f(x + w / 2)}" cy="${f(y + d / 2)}" r="17" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>`,
        `<text x="${f(x + w / 2)}" y="${f(y + d / 2 + 8)}" text-anchor="middle" font-size="24" font-weight="700" fill="${INK}">${index + 1}</text>`,
      );
      return;
    }
    const band = Math.min(12, d / 3);
    parts.push(
      `<g class="plan-piece" style="animation-delay:${index * 70}ms">`,
      `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(d)}" rx="6" fill="${options.fills?.[item.short] ?? tileColor(index)}" stroke="${INK}" stroke-width="2.5"/>`,
      item.tone === 'accent'
        ? `<rect x="${f(x + 1.25)}" y="${f(y + d - band - 1.25)}" width="${f(w - 2.5)}" height="${f(band)}" fill="${accent}" stroke="${INK}" stroke-opacity="0.5" stroke-width="1"/>`
        : '',
      `<circle cx="${f(x + w / 2)}" cy="${f(y + d / 2)}" r="18" fill="${INK}"/>`,
      `<text x="${f(x + w / 2)}" y="${f(y + d / 2 + 8)}" text-anchor="middle" font-size="24" font-weight="700" fill="${OAT}">${index + 1}</text>`,
      `</g>`,
    );
  });

  layer();
  const tick = 10;
  const slash = (px: number, py: number) => `M${f(px - 6)},${f(py + 6)}L${f(px + 6)},${f(py - 6)}`;
  const dimY = oy + planH + wall + 30;
  parts.push(
    `<path d="M${f(ox - wall)},${f(dimY)}H${f(ox + planW + wall)}M${f(ox)},${f(dimY - tick)}v${tick * 2}M${f(ox + planW)},${f(dimY - tick)}v${tick * 2}" stroke="${INK}" stroke-width="2" fill="none"/>`,
    `<path d="${slash(ox, dimY)}${slash(ox + planW, dimY)}" stroke="${INK}" stroke-width="3" fill="none"/>`,
    `<text x="${f(ox + planW / 2)}" y="${f(dimY + 36)}" text-anchor="middle" font-size="24" font-weight="500" fill="${INK}">${meters2(spec.size.w)} m</text>`,
  );

  const dimX = ox - wall - 30;
  const midY = oy + planH / 2;
  parts.push(
    `<path d="M${f(dimX)},${f(oy - wall)}V${f(oy + planH + wall)}M${f(dimX - tick)},${f(oy)}h${tick * 2}M${f(dimX - tick)},${f(oy + planH)}h${tick * 2}" stroke="${INK}" stroke-width="2" fill="none"/>`,
    `<path d="${slash(dimX, oy)}${slash(dimX, oy + planH)}" stroke="${INK}" stroke-width="3" fill="none"/>`,
    `<text x="${f(dimX - 14)}" y="${f(midY)}" text-anchor="middle" transform="rotate(-90 ${f(dimX - 14)} ${f(midY)})" font-size="24" font-weight="500" fill="${INK}">${meters2(spec.size.d)} m</text>`,
  );

  const nx = ox + planW + wall + 32;
  parts.push(
    `<path d="M${f(nx)},${f(oy + 36)}V${f(oy)}M${f(nx - 7)},${f(oy + 12)}L${f(nx)},${f(oy)}L${f(nx + 7)},${f(oy + 12)}" stroke="${INK}" stroke-width="2.5" fill="none"/>`,
    `<text x="${f(nx)}" y="${f(oy - 10)}" text-anchor="middle" font-size="24" font-weight="700" fill="${INK}">U</text>`,
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sheetW} ${sheetH}" style="font-family:var(--font-mono),'IBM Plex Mono',ui-monospace,monospace" role="img" aria-label="Denah ${esc(spec.room)} ${meters(spec.size.w)} kali ${meters(spec.size.d)} meter. ${spec.items.map((item, index) => `${index + 1}, ${esc(item.label)}`).join('; ')}.">${layers
    .slice(0, upto + 1)
    .map((group, i) => (i === upto && upto < layers.length - 1 ? `<g class="plan-new">${group.join('')}</g>` : group.join('')))
    .join('')}</svg>`;
}
