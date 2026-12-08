export type ProgressCategoryId = 'boring_rojok' | 'instalasi_handhole' | 'penarikan_kabel';

export interface ProgressItemSpec {
  id: string;
  category: ProgressCategoryId;
  label: string;
  unit: 'm' | 'unit';
  reportUnitSuffix: string;
}

export interface ProgressItemEntry {
  sow: number;
  prevTotal: number;
  daily: number;
}

export interface PhotoAttachment {
  id: string;
  name: string;
  caption: string;
  dataUrl: string;
  addedAt: string;
}

export interface DailyProgressReport {
  id: string;
  relokasi: string;
  vendor: string;
  tanggal: string; // YYYY-MM-DD
  mp: string;
  pic: string;
  items: Record<string, ProgressItemEntry>;
  kendala: string;
  catatan: string;
  dokumentasiNote: string;
  photos: PhotoAttachment[];
  createdAt: string;
  updatedAt: string;
}

export interface ComputedProgressItem {
  spec: ProgressItemSpec;
  sow: number;
  prevTotal: number;
  daily: number;
  total: number;
  percentage: number;
  remaining: number;
  isOverTarget: boolean;
}

export interface CategorySummary {
  category: ProgressCategoryId;
  title: string;
  unitLabel: string;
  totalSow: number;
  totalDaily: number;
  totalCumulative: number;
  percentage: number;
  activeItemsCount: number;
}

export const PROGRESS_CATEGORIES: Array<{
  id: ProgressCategoryId;
  title: string;
  shortTitle: string;
  subtitle: string;
  unitLabel: string;
}> = [
  {
    id: 'boring_rojok',
    title: 'CIVIL PROGRESS — BORING ROJOK',
    shortTitle: 'Boring Rojok',
    subtitle: 'Pekerjaan rojok jalur, crossing & alur akses (meter)',
    unitLabel: 'm',
  },
  {
    id: 'instalasi_handhole',
    title: 'INSTALASI HANDHOLE',
    shortTitle: 'Handhole',
    subtitle: 'Pemasangan unit handhole baru & sistem existing (unit)',
    unitLabel: 'unit',
  },
  {
    id: 'penarikan_kabel',
    title: 'PENARIKAN KABEL',
    shortTitle: 'Kabel FO',
    subtitle: 'Pulling kabel FO berdasarkan kapasitas core (meter)',
    unitLabel: 'm',
  },
];

export const PROGRESS_ITEM_SPECS: ProgressItemSpec[] = [
  // CIVIL PROGRESS - BORING ROJOK
  {
    id: 'rojok_jalur_hdpe',
    category: 'boring_rojok',
    label: 'Rojok Jalur + Instal HDPE',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
  {
    id: 'rojok_crossing_hdpe',
    category: 'boring_rojok',
    label: 'Rojok Jalur Crossing + Instal HDPE',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
  {
    id: 'alur_akses',
    category: 'boring_rojok',
    label: 'Alur Akses',
    unit: 'm',
    reportUnitSuffix: 'm',
  },

  // INSTALASI HANDHOLE
  {
    id: 'hh_80x80',
    category: 'instalasi_handhole',
    label: 'HH 80x80',
    unit: 'unit',
    reportUnitSuffix: '',
  },
  {
    id: 'hh_100x100',
    category: 'instalasi_handhole',
    label: 'HH 100x100',
    unit: 'unit',
    reportUnitSuffix: '',
  },
  {
    id: 'hh_ln_60x40',
    category: 'instalasi_handhole',
    label: 'HH LN 60x60',
    unit: 'unit',
    reportUnitSuffix: '',
  },
  {
    id: 'hh_existing',
    category: 'instalasi_handhole',
    label: 'Sistem HH Existing',
    unit: 'unit',
    reportUnitSuffix: '',
  },

  // PENARIKAN KABEL
  {
    id: 'kabel_288c',
    category: 'penarikan_kabel',
    label: '288c',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
  {
    id: 'kabel_144c',
    category: 'penarikan_kabel',
    label: '144c',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
  {
    id: 'kabel_96c',
    category: 'penarikan_kabel',
    label: '96c',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
  {
    id: 'kabel_48c',
    category: 'penarikan_kabel',
    label: '48c',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
  {
    id: 'kabel_24c',
    category: 'penarikan_kabel',
    label: '24c',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
  {
    id: 'kabel_12c',
    category: 'penarikan_kabel',
    label: '12c',
    unit: 'm',
    reportUnitSuffix: 'm',
  },
];

export function sanitizeNonNegativeNumber(val: unknown): number {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num) || num < 0) {
    return 0;
  }
  return Math.round(num * 100) / 100;
}

export function formatNum(value: number): string {
  const clean = Math.round(value * 100) / 100;
  if (Number.isInteger(clean)) {
    return String(clean);
  }
  return clean.toFixed(1).replace(/\.0$/, '');
}

export function formatPct(percentage: number): string {
  const clean = Math.round(percentage * 10) / 10;
  if (Number.isInteger(clean)) {
    return String(clean);
  }
  return clean.toFixed(1);
}

export function calculateProgressItem(
  spec: ProgressItemSpec,
  entry?: Partial<ProgressItemEntry>
): ComputedProgressItem {
  const sow = sanitizeNonNegativeNumber(entry?.sow ?? 0);
  const prevTotal = sanitizeNonNegativeNumber(entry?.prevTotal ?? 0);
  const daily = sanitizeNonNegativeNumber(entry?.daily ?? 0);
  const total = Math.round((prevTotal + daily) * 100) / 100;
  const percentage = sow > 0 ? Math.round(((total / sow) * 100) * 10) / 10 : 0;
  const remaining = Math.max(0, Math.round((sow - total) * 100) / 100);
  const isOverTarget = sow > 0 && total > sow;

  return {
    spec,
    sow,
    prevTotal,
    daily,
    total,
    percentage,
    remaining,
    isOverTarget,
  };
}

export function createEmptyItemsMap(): Record<string, ProgressItemEntry> {
  const items: Record<string, ProgressItemEntry> = {};
  for (const spec of PROGRESS_ITEM_SPECS) {
    items[spec.id] = { sow: 0, prevTotal: 0, daily: 0 };
  }
  return items;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatTanggalIndonesia(isoDate: string): string {
  if (!isoDate) return '-';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts;
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const monthIdx = Number(m) - 1;
  const dayNum = Number(d);
  if (monthIdx < 0 || monthIdx > 11 || !Number.isFinite(dayNum)) {
    return isoDate;
  }
  return `${String(dayNum).padStart(2, '0')} ${months[monthIdx]} ${y}`;
}

export function createEmptyReport(dateOverride?: string): DailyProgressReport {
  const nowIso = new Date().toISOString();
  return {
    id: `rep_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    relokasi: '',
    vendor: '',
    tanggal: dateOverride || getTodayIsoDate(),
    mp: '',
    pic: '',
    items: createEmptyItemsMap(),
    kendala: '',
    catatan: '',
    dokumentasiNote: '',
    photos: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function createNextDayReport(
  previousReport: DailyProgressReport,
  nextDate?: string
): DailyProgressReport {
  const nextItems: Record<string, ProgressItemEntry> = {};
  for (const spec of PROGRESS_ITEM_SPECS) {
    const prevComputed = calculateProgressItem(spec, previousReport.items[spec.id]);
    nextItems[spec.id] = {
      sow: prevComputed.sow,
      prevTotal: prevComputed.total,
      daily: 0,
    };
  }

  let computedNextDate = nextDate;
  if (!computedNextDate) {
    const today = getTodayIsoDate();
    if (previousReport.tanggal && previousReport.tanggal >= today) {
      const base = new Date(`${previousReport.tanggal}T00:00:00`);
      base.setDate(base.getDate() + 1);
      computedNextDate = `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, '0')}-${String(base.getDate()).padStart(2, '0')}`;
    } else {
      computedNextDate = today;
    }
  }

  const nowIso = new Date().toISOString();
  return {
    id: `rep_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    relokasi: previousReport.relokasi,
    vendor: previousReport.vendor,
    tanggal: computedNextDate,
    mp: previousReport.mp,
    pic: previousReport.pic,
    items: nextItems,
    kendala: '',
    catatan: '',
    dokumentasiNote: '',
    photos: [],
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function computeCategorySummaries(report: DailyProgressReport): CategorySummary[] {
  return PROGRESS_CATEGORIES.map((cat) => {
    const specs = PROGRESS_ITEM_SPECS.filter((s) => s.category === cat.id);
    let totalSow = 0;
    let totalDaily = 0;
    let totalCumulative = 0;
    let activeItemsCount = 0;

    for (const spec of specs) {
      const item = calculateProgressItem(spec, report.items[spec.id]);
      totalSow += item.sow;
      totalDaily += item.daily;
      totalCumulative += item.total;
      if (item.sow > 0 || item.total > 0 || item.daily > 0) {
        activeItemsCount += 1;
      }
    }

    const percentage =
      totalSow > 0 ? Math.round(((totalCumulative / totalSow) * 100) * 10) / 10 : 0;

    return {
      category: cat.id,
      title: cat.shortTitle,
      unitLabel: cat.unitLabel,
      totalSow: Math.round(totalSow * 100) / 100,
      totalDaily: Math.round(totalDaily * 100) / 100,
      totalCumulative: Math.round(totalCumulative * 100) / 100,
      percentage,
      activeItemsCount,
    };
  });
}

export function computeWeightedOverallPercentage(report: DailyProgressReport): number {
  let sowSum = 0;
  let pctWeightedSum = 0;
  let itemsWithSow = 0;

  for (const spec of PROGRESS_ITEM_SPECS) {
    const computed = calculateProgressItem(spec, report.items[spec.id]);
    if (computed.sow > 0) {
      itemsWithSow += 1;
      sowSum += computed.sow;
      pctWeightedSum += Math.min(computed.total, computed.sow);
    }
  }

  if (itemsWithSow === 0 || sowSum === 0) {
    return 0;
  }

  // Normalized average completion across defined SOW categories so meter vs unit items both contribute fairly
  const summaries = computeCategorySummaries(report).filter((s) => s.totalSow > 0);
  if (summaries.length === 0) return 0;
  const avg = summaries.reduce((acc, s) => acc + Math.min(100, s.percentage), 0) / summaries.length;
  return Math.round(avg * 10) / 10;
}

function formatItemLine(spec: ProgressItemSpec, entry?: Partial<ProgressItemEntry>): string {
  const c = calculateProgressItem(spec, entry);
  const u = spec.reportUnitSuffix;
  return `- ${spec.label} : ${formatNum(c.sow)}${u}/${formatNum(c.daily)}${u}/${formatNum(c.total)}${u}/${formatPct(c.percentage)}%`;
}

function formatBulletBlock(rawText: string): string[] {
  const lines = rawText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => (line.startsWith('-') ? line.replace(/^-\s*/, '').trim() : line))
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return ['-'];
  }
  return lines.map((line) => `- ${line}`);
}

export function formatWhatsAppReport(report: DailyProgressReport): string {
  const relokasiText = report.relokasi.trim() || '-';
  const vendorText = report.vendor.trim() || '-';
  const tanggalText = formatTanggalIndonesia(report.tanggal);
  const mpText = report.mp.trim() || '-';
  const picText = report.pic.trim() || '-';

  const boringLines = PROGRESS_ITEM_SPECS.filter((s) => s.category === 'boring_rojok').map(
    (spec) => formatItemLine(spec, report.items[spec.id])
  );
  const hhLines = PROGRESS_ITEM_SPECS.filter((s) => s.category === 'instalasi_handhole').map(
    (spec) => formatItemLine(spec, report.items[spec.id])
  );
  const kabelLines = PROGRESS_ITEM_SPECS.filter((s) => s.category === 'penarikan_kabel').map(
    (spec) => formatItemLine(spec, report.items[spec.id])
  );

  const kendalaLines = formatBulletBlock(report.kendala);
  const catatanLines = formatBulletBlock(report.catatan);

  const docLine = '- Terlampir';

  return [
    '*DAILY PROGRESS*',
    `- RELOKASI : ${relokasiText}`,
    '-----',
    `*VENDOR : ${vendorText}*`,
    '-----',
    '*WORK INFORMATION*',
    `- *Tanggal* : ${tanggalText}`,
    `- *MP* : ${mpText}`,
    `- *PIC* : ${picText}`,
    '-----',
    '*ACHIEVEMENT*:',
    '- SOW | PROGRESS DAILY | TOTAL | PERCENTAGE (%)',
    '-----',
    '*CIVIL PROGRESS*',
    '*BORING ROJOK*',
    ...boringLines,
    '',
    '*INSTALASI HANDHOLE*',
    ...hhLines,
    '',
    '*PENARIKAN KABEL*',
    ...kabelLines,
    '-----',
    '*Kendala*',
    ...kendalaLines,
    '*Catatan :*',
    ...catatanLines,
    '',
    '*Dokumentasi*',
    docLine,
    '------------',
  ].join('\n');
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    relokasi?: string;
    vendor?: string;
    tanggal?: string;
    pic?: string;
  };
}

export function validateReportHeader(report: DailyProgressReport): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  if (!report.relokasi.trim()) {
    errors.relokasi = 'Nama lokasi / paket relokasi wajib diisi';
  }
  if (!report.vendor.trim()) {
    errors.vendor = 'Nama vendor pelaksana wajib diisi';
  }
  if (!report.tanggal.trim()) {
    errors.tanggal = 'Tanggal laporan wajib diisi';
  }
  if (!report.pic.trim()) {
    errors.pic = 'Nama PIC lapangan wajib diisi';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createSampleReports(): DailyProgressReport[] {
  const day1Items = createEmptyItemsMap();
  day1Items.rojok_jalur_hdpe = { sow: 250, prevTotal: 60, daily: 45 };
  day1Items.rojok_crossing_hdpe = { sow: 40, prevTotal: 10, daily: 15 };
  day1Items.alur_akses = { sow: 80, prevTotal: 20, daily: 20 };
  day1Items.hh_80x80 = { sow: 6, prevTotal: 2, daily: 1 };
  day1Items.hh_100x100 = { sow: 4, prevTotal: 1, daily: 1 };
  day1Items.hh_ln_60x40 = { sow: 3, prevTotal: 0, daily: 1 };
  day1Items.hh_existing = { sow: 2, prevTotal: 1, daily: 0 };
  day1Items.kabel_288c = { sow: 320, prevTotal: 0, daily: 110 };
  day1Items.kabel_144c = { sow: 180, prevTotal: 40, daily: 60 };
  day1Items.kabel_48c = { sow: 120, prevTotal: 30, daily: 30 };

  const sample1: DailyProgressReport = {
    id: 'sample_sudirman_day2',
    relokasi: 'Relokasi FO Jl. Jend. Sudirman Segmen 2',
    vendor: 'PT Fiber Nusantara Karya',
    tanggal: getTodayIsoDate(),
    mp: '10 Orang (2 Tim Civil, 1 Tim Pulling)',
    pic: 'Budi Santoso',
    items: day1Items,
    kendala: 'Hujan deras pukul 14:30 WIB menghambat galian crossing\nAda utilitas pipa PDAM di kedalaman 90cm pada STA 0+140',
    catatan: 'Koordinasi izin galian malam dengan Dishub sudah disetujui\nLanjut penarikan kabel 288c besok pagi mulai pukul 08:00',
    dokumentasiNote: '',
    photos: [],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  };

  return [sample1];
}
