export type Tone = 'wood' | 'brass' | 'line' | 'red' | 'accent';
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
};

const INK = '#2A0F09';
const PAPER = '#FAF8F7';
const PAPER_DEEP = '#ECE6E3';
const BRASS = '#C9A227';
const CREAM = '#FBF8F6';

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const meters = (value: number) => value.toFixed(1).replace('.', ',');

const mm = (value: number) => `${Math.round(value * 100)}`;

const toneOf = (tone: Tone | undefined, accent: string) => {
  switch (tone) {
    case 'wood':
      return { fill: '#4A1F14', ink: CREAM };
    case 'brass':
      return { fill: BRASS, ink: INK };
    case 'red':
      return { fill: '#C0392B', ink: CREAM };
    case 'accent':
      return { fill: accent, ink: INK };
    case 'line':
    default:
      return { fill: PAPER_DEEP, ink: INK };
  }
};

export const PLANS = {
  tidur: {
    room: 'Kamar tidur',
    size: { w: 3, d: 3 },
    door: { wall: 's', at: 0.6, width: 0.8 },
    windows: [{ wall: 'n', at: 1.5, width: 1.2 }],
    items: [
      { short: 'Kasur', label: 'Kasur 120×200', w: 1.2, d: 2, x: 0.15, y: 0.15, tone: 'wood' },
      { short: 'Lemari', label: 'Lemari 60×180', w: 0.6, d: 1.8, x: 0.15, y: 0.9, anchor: 'ne', tone: 'brass' },
      { short: 'Meja', label: 'Meja 100×45', w: 1, d: 0.45, x: 1.45, y: 0.15, tone: 'accent' },
      { short: 'Nakas', label: 'Nakas 40×40', w: 0.4, d: 0.4, x: 0.15, y: 0.15, anchor: 'sw', tone: 'line' },
    ],
    notes: [
      'Kasur 120×200 menempel dinding utara dan menyisakan 85 cm di kaki kasur untuk jalur masuk.',
      'Lemari 60 cm di dinding timur, meja 1 m di bawah jendela, nakas di sudut barat daya.',
    ],
  },
  tamu: {
    room: 'Ruang tamu',
    size: { w: 3, d: 4 },
    door: { wall: 's', at: 2.1, width: 0.9 },
    windows: [{ wall: 'n', at: 0.8, width: 1.6 }],
    items: [
      { short: 'Sofa', label: 'Sofa 200×85', w: 0.85, d: 2, x: 0.15, y: 1.4, tone: 'accent' },
      { short: 'Meja kopi', label: 'Meja kopi 80×50', w: 0.8, d: 0.5, x: 1.3, y: 1.9, tone: 'brass' },
      { short: 'Rak TV', label: 'Rak TV 40×120', w: 0.4, d: 1.2, x: 0.15, y: 1.5, anchor: 'ne', tone: 'wood' },
      { short: 'Tanaman', label: 'Tanaman 40×40', w: 0.4, d: 0.4, x: 0.15, y: 0.15, tone: 'line' },
    ],
    notes: [
      'Sofa 200 cm menghadap timur supaya sisa 1,3 m di tengah jadi jalur jalan yang lega.',
      'Rak TV rendah di dinding timur, tanaman di sudut dekat jendela utara.',
    ],
  },
  dapur: {
    room: 'Dapur mini',
    size: { w: 2, d: 3 },
    door: { wall: 's', at: 0.35, width: 0.8 },
    windows: [{ wall: 'n', at: 0.6, width: 1 }],
    items: [
      { short: 'Meja masak', label: 'Meja masak 180×60', w: 1.8, d: 0.6, x: 0.15, y: 0.15, tone: 'accent' },
      { short: 'Kulkas', label: 'Kulkas 60×65', w: 0.6, d: 0.65, x: 0.15, y: 0.15, anchor: 'se', tone: 'wood' },
      { short: 'Rak bumbu', label: 'Rak bumbu 30×60', w: 0.3, d: 0.6, x: 0.15, y: 0.95, anchor: 'ne', tone: 'brass' },
      { short: 'Wastafel', label: 'Wastafel 60×45', w: 0.6, d: 0.45, x: 0.15, y: 1.4, tone: 'line' },
    ],
    notes: [
      'Meja masak 180 cm menyusur dinding utara, di bawah jendela supaya asap keluar.',
      'Kulkas di sudut tenggara, rak bumbu di dinding timur, wastafel di barat.',
    ],
  },
  kerja: {
    room: 'Area kerja',
    size: { w: 2, d: 2 },
    door: { wall: 's', at: 0.2, width: 0.7 },
    windows: [{ wall: 'n', at: 0.25, width: 1.2 }],
    items: [
      { short: 'Meja', label: 'Meja 120×50', w: 1.2, d: 0.5, x: 0.2, y: 0.15, tone: 'accent' },
      { short: 'Kursi', label: 'Kursi 50×50', w: 0.5, d: 0.5, x: 0.55, y: 0.85, tone: 'wood' },
      { short: 'Rak', label: 'Rak 40×80', w: 0.4, d: 0.8, x: 0.15, y: 0.75, anchor: 'ne', tone: 'brass' },
    ],
    notes: [
      'Meja 120 cm menempel dinding jendela, kursi ditarik 35 cm dari meja supaya bisa berdiri.',
      'Rak 80 cm di dinding timur untuk berkas dan printer kecil.',
    ],
  },
  mandi: {
    room: 'Kamar mandi',
    size: { w: 2, d: 2 },
    door: { wall: 's', at: 1.1, width: 0.7 },
    windows: [],
    items: [
      { short: 'Shower', label: 'Shower 90×90', w: 0.9, d: 0.9, x: 0.15, y: 0.15, anchor: 'ne', tone: 'line' },
      { short: 'Toilet', label: 'Toilet 40×65', w: 0.4, d: 0.65, x: 0.15, y: 1, tone: 'wood' },
      { short: 'Wastafel', label: 'Wastafel 50×40', w: 0.5, d: 0.4, x: 0.15, y: 0.15, tone: 'brass' },
    ],
    notes: [
      'Shower 90×90 di sudut timur laut, toilet di dinding barat, wastafel di dekat pintu.',
      'Sisa 60 cm di depan pintu dibiarkan kosong supaya tidak ada yang menghalangi masuk.',
    ],
  },
  'tidur-pastel': {
    room: 'Kamar tidur',
    size: { w: 2.8, d: 2.8 },
    door: { wall: 's', at: 0.4, width: 0.8 },
    windows: [{ wall: 'n', at: 1.4, width: 1 }],
    items: [
      { short: 'Kasur', label: 'Kasur 120×200', w: 1.2, d: 2, x: 0.15, y: 0.15, tone: 'line' },
      { short: 'Rak gantung', label: 'Rak gantung 60×25', w: 0.6, d: 0.25, x: 0.15, y: 0.3, anchor: 'ne', tone: 'brass' },
      { short: 'Lampu', label: 'Lampu lantai 30×30', w: 0.3, d: 0.3, x: 0.15, y: 0.15, anchor: 'se', tone: 'wood' },
    ],
    notes: [
      'Kasur 120×200 di dinding utara, rak gantung 60 cm sejajar kepala kasur di dinding timur.',
      'Lampu lantai di sudut tenggara, jendela utara tetap terbuka penuh.',
    ],
  },
  baca: {
    room: 'Sudut baca',
    size: { w: 2.2, d: 1.8 },
    door: { wall: 's', at: 1.4, width: 0.8 },
    windows: [{ wall: 'n', at: 0.7, width: 1 }],
    items: [
      { short: 'Kursi', label: 'Kursi 70×70', w: 0.7, d: 0.7, x: 0.55, y: 0.55, tone: 'accent' },
      { short: 'Rak buku', label: 'Rak buku 30×110', w: 0.3, d: 1.1, x: 0.15, y: 0.45, tone: 'wood' },
      { short: 'Lampu', label: 'Lampu baca 30×30', w: 0.3, d: 0.3, x: 0.15, y: 0.15, anchor: 'ne', tone: 'brass' },
    ],
    notes: [
      'Kursi 70 cm ditempatkan 60 cm dari rak buku supaya kaki tetap bisa diluruskan.',
      'Rak buku 110 cm di dinding barat, lampu baca di sudut timur laut dekat jendela.',
    ],
  },
  rak: {
    room: 'Rak dinding',
    size: { w: 2.4, d: 1.6 },
    door: { wall: 's', at: 0.6, width: 0.7 },
    windows: [],
    items: [
      { short: 'Rak gantung', label: 'Rak gantung 200×35', w: 2, d: 0.35, x: 0.2, y: 0.15, tone: 'wood' },
      { short: 'Meja lipat', label: 'Meja lipat 45×80', w: 0.45, d: 0.8, x: 0, y: 0.65, anchor: 'ne', tone: 'accent' },
      { short: 'Tanaman', label: 'Tanaman 40×40', w: 0.4, d: 0.4, x: 0.15, y: 0.95, tone: 'brass' },
    ],
    notes: [
      'Rak gantung 2 m memenuhi dinding utara, menyisakan 1,1 m lantai bebas di bawahnya.',
      'Meja lipat 45 cm di dinding timur, tanaman di sudut barat daya dekat pintu.',
    ],
  },
} satisfies Record<string, PlanSpec>;

export type PlanKey = keyof typeof PLANS;

const resolve = (item: PlanItem, size: { w: number; d: number }) => {
  const anchor = item.anchor ?? 'nw';
  const x = anchor === 'ne' || anchor === 'se' ? size.w - item.x - item.w : item.x;
  const y = anchor === 'sw' || anchor === 'se' ? size.d - item.y - item.d : item.y;
  return { ...item, rx: x, ry: y };
};

export const resolvePlan = (key: PlanKey, size?: { w: number; d: number }) => {
  const spec = PLANS[key];
  const room = size && size.w >= spec.size.w && size.d >= spec.size.d ? size : spec.size;
  return { ...spec, size: room, items: spec.items.map((item) => resolve(item, room)) };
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

/**
 * A plan view is drawn from the same numbers the copy quotes: wall openings,
 * door swing and furniture footprints all come from one spec.
 */
export function planSvg(
  key: PlanKey,
  options: { palette?: [string, string, string]; size?: { w: number; d: number }; compact?: boolean } = {},
): string {
  const spec = resolvePlan(key, options.size);
  const accent = options.palette?.[2] ?? BRASS;
  const floor = options.palette?.[0] ?? '#FAF8F7';
  const compact = options.compact ?? false;

  const sheetW = compact ? 800 : 1200;
  const sheetH = compact ? 600 : 900;
  const boxX = compact ? 50 : 90;
  const boxY = compact ? 90 : 110;
  const boxW = compact ? 520 : 660;
  const boxH = compact ? 360 : 640;

  const scale = Math.min(boxW / spec.size.w, boxH / spec.size.d);
  const planW = spec.size.w * scale;
  const planH = spec.size.d * scale;
  const ox = boxX + (boxW - planW) / 2;
  const oy = boxY + (boxH - planH) / 2;
  const wall = Math.max(9, Math.min(24, 0.12 * scale));
  const font = "'Arial Narrow', 'Helvetica Neue', Arial, sans-serif";
  const parts: string[] = [];

  parts.push(
    `<rect width="${sheetW}" height="${sheetH}" fill="${PAPER}"/>`,
    `<rect x="${ox}" y="${oy}" width="${planW}" height="${planH}" fill="${floor}"/>`,
  );

  const grid: string[] = [];
  for (let gx = 1; gx < spec.size.w; gx += 1) {
    const px = ox + gx * scale;
    grid.push(`M${px.toFixed(1)},${oy}V${(oy + planH).toFixed(1)}`);
  }
  for (let gy = 1; gy < spec.size.d; gy += 1) {
    const py = oy + gy * scale;
    grid.push(`M${ox},${py.toFixed(1)}H${(ox + planW).toFixed(1)}`);
  }
  if (grid.length) {
    parts.push(
      `<path d="${grid.join('')}" stroke="${PAPER_DEEP}" stroke-width="1.5" stroke-dasharray="6 8" fill="none"/>`,
    );
  }

  const wallPath: string[] = [];
  const openings = [spec.door, ...spec.windows];

  const wallSpans = (side: Wall, length: number) =>
    spans(
      length,
      openings.filter((opening) => opening.wall === side).map((opening) => ({ a: opening.at, b: opening.at + opening.width })),
    );

  for (const span of wallSpans('n', spec.size.w)) {
    wallPath.push(
      `M${(ox + span.a * scale).toFixed(1)},${(oy - wall).toFixed(1)}h${((span.b - span.a) * scale).toFixed(1)}v${wall}h-${((span.b - span.a) * scale).toFixed(1)}Z`,
    );
  }
  for (const span of wallSpans('s', spec.size.w)) {
    wallPath.push(
      `M${(ox + span.a * scale).toFixed(1)},${(oy + planH).toFixed(1)}h${((span.b - span.a) * scale).toFixed(1)}v${wall}h-${((span.b - span.a) * scale).toFixed(1)}Z`,
    );
  }
  for (const span of wallSpans('w', spec.size.d)) {
    wallPath.push(
      `M${(ox - wall).toFixed(1)},${(oy + span.a * scale).toFixed(1)}v${((span.b - span.a) * scale).toFixed(1)}h${wall}v-${((span.b - span.a) * scale).toFixed(1)}Z`,
    );
  }
  for (const span of wallSpans('e', spec.size.d)) {
    wallPath.push(
      `M${(ox + planW).toFixed(1)},${(oy + span.a * scale).toFixed(1)}v${((span.b - span.a) * scale).toFixed(1)}h${wall}v-${((span.b - span.a) * scale).toFixed(1)}Z`,
    );
  }
  parts.push(`<path d="${wallPath.join('')}" fill="${INK}"/>`);

  for (const opening of spec.windows) {
    const a = opening.at * scale;
    const b = opening.width * scale;
    if (opening.wall === 'n' || opening.wall === 's') {
      const y = opening.wall === 'n' ? oy : oy + planH;
      const x = ox + a;
      parts.push(
        `<rect x="${x.toFixed(1)}" y="${(y - wall).toFixed(1)}" width="${b.toFixed(1)}" height="${wall}" fill="${CREAM}"/>`,
        `<path d="M${x.toFixed(1)},${(y - wall * 0.75).toFixed(1)}H${(x + b).toFixed(1)}M${x.toFixed(1)},${(y - wall * 0.5).toFixed(1)}H${(x + b).toFixed(1)}M${x.toFixed(1)},${(y - wall * 0.25).toFixed(1)}H${(x + b).toFixed(1)}" stroke="${INK}" stroke-width="2"/>`,
        `<path d="M${x.toFixed(1)},${(y - wall).toFixed(1)}v${wall}M${(x + b).toFixed(1)},${(y - wall).toFixed(1)}v${wall}" stroke="${INK}" stroke-width="2.5"/>`,
      );
    } else {
      const x = opening.wall === 'w' ? ox : ox + planW;
      const y = oy + a;
      parts.push(
        `<rect x="${(x - wall).toFixed(1)}" y="${y.toFixed(1)}" width="${wall}" height="${b.toFixed(1)}" fill="${CREAM}"/>`,
        `<path d="M${(x - wall * 0.75).toFixed(1)},${y.toFixed(1)}V${(y + b).toFixed(1)}M${(x - wall * 0.5).toFixed(1)},${y.toFixed(1)}V${(y + b).toFixed(1)}M${(x - wall * 0.25).toFixed(1)},${y.toFixed(1)}V${(y + b).toFixed(1)}" stroke="${INK}" stroke-width="2"/>`,
        `<path d="M${(x - wall).toFixed(1)},${y.toFixed(1)}h${wall}M${(x - wall).toFixed(1)},${(y + b).toFixed(1)}h${wall}" stroke="${INK}" stroke-width="2.5"/>`,
      );
    }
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
    arc = `M${leafX.toFixed(1)},${leafY.toFixed(1)}A${dw.toFixed(1)},${dw.toFixed(1)} 0 0 1 ${(hingeX + dw).toFixed(1)},${hingeY.toFixed(1)}`;
  } else if (door.wall === 'n') {
    hingeX = ox + da;
    hingeY = oy;
    leafX = hingeX;
    leafY = hingeY + dw;
    arc = `M${leafX.toFixed(1)},${leafY.toFixed(1)}A${dw.toFixed(1)},${dw.toFixed(1)} 0 0 0 ${(hingeX + dw).toFixed(1)},${hingeY.toFixed(1)}`;
  } else if (door.wall === 'w') {
    hingeX = ox;
    hingeY = oy + da;
    leafX = hingeX + dw;
    leafY = hingeY;
    arc = `M${(hingeX).toFixed(1)},${(hingeY + dw).toFixed(1)}A${dw.toFixed(1)},${dw.toFixed(1)} 0 0 0 ${leafX.toFixed(1)},${leafY.toFixed(1)}`;
  } else {
    hingeX = ox + planW;
    hingeY = oy + da;
    leafX = hingeX - dw;
    leafY = hingeY;
    arc = `M${(hingeX).toFixed(1)},${(hingeY + dw).toFixed(1)}A${dw.toFixed(1)},${dw.toFixed(1)} 0 0 1 ${leafX.toFixed(1)},${leafY.toFixed(1)}`;
  }
  parts.push(
    `<path d="M${hingeX.toFixed(1)},${hingeY.toFixed(1)}L${leafX.toFixed(1)},${leafY.toFixed(1)}" stroke="${INK}" stroke-width="4"/>`,
    `<path d="${arc}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="7 6"/>`,
  );

  spec.items.forEach((item, index) => {
    const tone = toneOf(item.tone, accent);
    const x = ox + item.rx * scale;
    const y = oy + item.ry * scale;
    const w = item.w * scale;
    const d = item.d * scale;
    parts.push(
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${d.toFixed(1)}" fill="${tone.fill}" stroke="${INK}" stroke-width="3"/>`,
    );
    if (compact) {
      if (w > 96 && d > 40) {
        parts.push(
          `<text x="${(x + w / 2).toFixed(1)}" y="${(y + d / 2 + 7).toFixed(1)}" text-anchor="middle" font-family="${font}" font-size="22" font-weight="700" fill="${tone.ink}">${esc(item.short.toUpperCase())}</text>`,
        );
      }
    } else {
      parts.push(
        `<circle cx="${(x + 20).toFixed(1)}" cy="${(y + 20).toFixed(1)}" r="14" fill="${INK}"/>`,
        `<text x="${(x + 20).toFixed(1)}" y="${(y + 26).toFixed(1)}" text-anchor="middle" font-family="${font}" font-size="18" font-weight="700" fill="${CREAM}">${index + 1}</text>`,
      );
    }
  });

  const tick = 9;
  const dimY = oy + planH + wall + 34;
  parts.push(
    `<path d="M${ox.toFixed(1)},${dimY.toFixed(1)}H${(ox + planW).toFixed(1)}" stroke="${INK}" stroke-width="2"/>`,
    `<path d="M${ox.toFixed(1)},${(dimY - tick).toFixed(1)}l${tick * 1.6},${tick * 2}M${(ox + planW).toFixed(1)},${(dimY - tick).toFixed(1)}l${tick * 1.6},${tick * 2}" stroke="${INK}" stroke-width="2.5"/>`,
    `<text x="${(ox + planW / 2).toFixed(1)}" y="${(dimY + 36).toFixed(1)}" text-anchor="middle" font-family="${font}" font-size="26" font-weight="700" fill="${INK}">${meters(spec.size.w)} M</text>`,
  );

  const dimX = ox - wall - 30;
  parts.push(
    `<path d="M${dimX.toFixed(1)},${oy.toFixed(1)}V${(oy + planH).toFixed(1)}" stroke="${INK}" stroke-width="2"/>`,
    `<path d="M${(dimX - tick).toFixed(1)},${oy.toFixed(1)}l${tick * 2},${tick * 1.6}M${(dimX - tick).toFixed(1)},${(oy + planH).toFixed(1)}l${tick * 2},${tick * 1.6}" stroke="${INK}" stroke-width="2.5"/>`,
    `<text x="${(dimX - 12).toFixed(1)}" y="${(oy + planH / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 ${(dimX - 12).toFixed(1)} ${(oy + planH / 2).toFixed(1)})" font-family="${font}" font-size="26" font-weight="700" fill="${INK}">${meters(spec.size.d)} M</text>`,
  );

  const title = `${spec.room} ${meters(spec.size.w)}×${meters(spec.size.d)} m`;
  parts.push(
    `<text x="${boxX}" y="${compact ? 44 : 44}" font-family="${font}" font-size="${compact ? 22 : 20}" font-weight="700" letter-spacing="4" fill="#5E3A32">DENAH LANTAI</text>`,
    `<text x="${boxX}" y="${compact ? 84 : 86}" font-family="${font}" font-size="${compact ? 40 : 44}" font-weight="700" letter-spacing="-0.5" fill="${INK}">${esc(title.toUpperCase())}</text>`,
  );

  if (!compact) {
    const colX = 830;
    const area = (spec.size.w * spec.size.d).toFixed(1).replace('.', ',');
    parts.push(
      `<path d="M${colX - 24},110V840" stroke="${INK}" stroke-width="2"/>`,
      `<text x="${colX}" y="150" font-family="${font}" font-size="20" font-weight="700" letter-spacing="4" fill="#5E3A32">KETERANGAN</text>`,
    );
    spec.items.forEach((item, index) => {
      const row = 196 + index * 40;
      parts.push(
        `<circle cx="${colX + 14}" cy="${row - 8}" r="13" fill="${INK}"/>`,
        `<text x="${colX + 14}" y="${row - 2}" text-anchor="middle" font-family="${font}" font-size="17" font-weight="700" fill="${CREAM}">${index + 1}</text>`,
        `<text x="${colX + 40}" y="${row}" font-family="${font}" font-size="23" font-weight="700" fill="${INK}">${esc(item.short)}</text>`,
        `<text x="${colX + 40}" y="${row + 22}" font-family="${font}" font-size="19" fill="#5E3A32">${mm(item.w)}×${mm(item.d)} cm</text>`,
      );
    });
    const ruleY = 196 + spec.items.length * 40 + 16;
    parts.push(
      `<path d="M${colX},${ruleY}H1152" stroke="${INK}" stroke-width="2"/>`,
      `<text x="${colX}" y="${ruleY + 34}" font-family="${font}" font-size="19" font-weight="700" letter-spacing="3" fill="#5E3A32">LUAS LANTAI</text>`,
      `<text x="${colX}" y="${ruleY + 72}" font-family="${font}" font-size="30" font-weight="700" fill="${INK}">${area} m²</text>`,
      `<path d="M${colX},${ruleY + 100}H1152" stroke="${INK}" stroke-width="2"/>`,
      `<text x="${colX}" y="${ruleY + 134}" font-family="${font}" font-size="19" font-weight="700" letter-spacing="3" fill="#5E3A32">SKALA GRAFIS</text>`,
    );
    const barY = ruleY + 156;
    for (let i = 0; i < 3; i += 1) {
      parts.push(
        `<rect x="${colX + i * scale}" y="${barY}" width="${scale}" height="14" fill="${i % 2 === 0 ? INK : CREAM}" stroke="${INK}" stroke-width="2"/>`,
      );
    }
    parts.push(`<text x="${colX + 3 * scale + 10}" y="${barY + 14}" font-family="${font}" font-size="19" font-weight="700" fill="${INK}">3 M</text>`);

    const northX = 1108;
    const northY = 760;
    parts.push(
      `<circle cx="${northX}" cy="${northY}" r="42" fill="none" stroke="${INK}" stroke-width="2"/>`,
      `<path d="M${northX},${northY + 26}L${northX - 13},${northY + 34}L${northX},${northY - 30}L${northX + 13},${northY + 34}Z" fill="${INK}"/>`,
      `<text x="${northX}" y="${northY + 62}" text-anchor="middle" font-family="${font}" font-size="18" font-weight="700" letter-spacing="2" fill="${INK}">UTARA</text>`,
      `<text x="${colX}" y="866" font-family="${font}" font-size="17" font-weight="700" letter-spacing="2" fill="#5E3A32">DENAH INDIKATIF · GANTUNGAN</text>`,
    );
  }

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${sheetW}" height="${sheetH}" viewBox="0 0 ${sheetW} ${sheetH}">${parts.join('')}</svg>`,
  )}`;
}
