import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROGRESS_ITEM_SPECS,
  calculateProgressItem,
  computeCategorySummaries,
  createEmptyReport,
  createNextDayReport,
  formatTanggalIndonesia,
  formatWhatsAppReport,
  validateReportHeader,
} from './reportLogic';

test('calculateProgressItem computes total and percentage accurately', () => {
  const spec = PROGRESS_ITEM_SPECS.find((s) => s.id === 'rojok_jalur_hdpe')!;
  const res = calculateProgressItem(spec, { sow: 200, prevTotal: 50, daily: 25 });
  assert.equal(res.total, 75);
  assert.equal(res.percentage, 37.5);
  assert.equal(res.remaining, 125);
  assert.equal(res.isOverTarget, false);
});

test('calculateProgressItem handles zero SOW safely without NaN or Infinity', () => {
  const spec = PROGRESS_ITEM_SPECS.find((s) => s.id === 'hh_80x80')!;
  const res = calculateProgressItem(spec, { sow: 0, prevTotal: 0, daily: 2 });
  assert.equal(res.total, 2);
  assert.equal(res.percentage, 0);
  assert.equal(res.remaining, 0);
});

test('calculateProgressItem clamps negative inputs to zero', () => {
  const spec = PROGRESS_ITEM_SPECS.find((s) => s.id === 'kabel_288c')!;
  const res = calculateProgressItem(spec, { sow: -10, prevTotal: -5, daily: 12 });
  assert.equal(res.sow, 0);
  assert.equal(res.prevTotal, 0);
  assert.equal(res.daily, 12);
  assert.equal(res.total, 12);
});

test('formatTanggalIndonesia converts ISO date to Indonesian readable format', () => {
  assert.equal(formatTanggalIndonesia('2026-12-08'), '08 Desember 2026');
  assert.equal(formatTanggalIndonesia(''), '-');
});

test('formatWhatsAppReport outputs the exact required template sections and units', () => {
  const report = createEmptyReport('2026-12-08');
  report.relokasi = 'Relokasi Simpang Lima';
  report.vendor = 'PT Telkom Akses';
  report.mp = '8 Orang';
  report.pic = 'Andi Wijaya';
  report.items.rojok_jalur_hdpe = { sow: 100, prevTotal: 25, daily: 25 };
  report.items.hh_80x80 = { sow: 4, prevTotal: 1, daily: 1 };
  report.items.kabel_288c = { sow: 150, prevTotal: 0, daily: 50 };
  report.kendala = 'Kabel listrik melintang';
  report.catatan = 'Material HDPE tiba di site';

  const output = formatWhatsAppReport(report);

  assert.ok(output.includes('*DAILY PROGRESS*'));
  assert.ok(output.includes('- RELOKASI : Relokasi Simpang Lima'));
  assert.ok(output.includes('*VENDOR : PT Telkom Akses*'));
  assert.ok(output.includes('- *Tanggal* : 08 Desember 2026'));
  assert.ok(output.includes('- *MP* : 8 Orang'));
  assert.ok(output.includes('- *PIC* : Andi Wijaya'));
  assert.ok(output.includes('- Rojok Jalur + Instal HDPE : 100m/25m/50m/50%'));
  assert.ok(output.includes('- HH 80x80 : 4/1/2/50%'));
  assert.ok(output.includes('- HH LN 60x60 : 0/0/0/0%'));
  assert.ok(output.includes('- 288c : 150m/50m/50m/33.3%'));
  assert.ok(output.includes('- Kabel listrik melintang'));
  assert.ok(output.includes('- Material HDPE tiba di site'));
  assert.ok(output.includes('*Dokumentasi*\n- Terlampir\n------------'));
});

test('createNextDayReport carries previous cumulative total into prevTotal and resets daily', () => {
  const day1 = createEmptyReport('2026-12-08');
  day1.relokasi = 'Relokasi Jl. Merdeka';
  day1.vendor = 'PT Maju Bersama';
  day1.mp = '12 Orang';
  day1.pic = 'Rudi';
  day1.items.rojok_jalur_hdpe = { sow: 120, prevTotal: 30, daily: 20 };
  day1.items.hh_100x100 = { sow: 5, prevTotal: 1, daily: 2 };

  const day2 = createNextDayReport(day1, '2026-12-09');
  assert.equal(day2.relokasi, 'Relokasi Jl. Merdeka');
  assert.equal(day2.vendor, 'PT Maju Bersama');
  assert.equal(day2.tanggal, '2026-12-09');
  assert.equal(day2.items.rojok_jalur_hdpe.sow, 120);
  assert.equal(day2.items.rojok_jalur_hdpe.prevTotal, 50);
  assert.equal(day2.items.rojok_jalur_hdpe.daily, 0);
  assert.equal(day2.items.hh_100x100.prevTotal, 3);
  assert.equal(day2.items.hh_100x100.daily, 0);
});

test('computeCategorySummaries aggregates each section accurately', () => {
  const report = createEmptyReport('2026-12-08');
  report.items.rojok_jalur_hdpe = { sow: 100, prevTotal: 20, daily: 30 };
  report.items.alur_akses = { sow: 100, prevTotal: 0, daily: 50 };

  const summaries = computeCategorySummaries(report);
  const boring = summaries.find((s) => s.category === 'boring_rojok')!;
  assert.equal(boring.totalSow, 200);
  assert.equal(boring.totalDaily, 80);
  assert.equal(boring.totalCumulative, 100);
  assert.equal(boring.percentage, 50);
});

test('validateReportHeader enforces required work information fields', () => {
  const empty = createEmptyReport('2026-12-08');
  const invalid = validateReportHeader(empty);
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.relokasi);
  assert.ok(invalid.errors.vendor);
  assert.ok(invalid.errors.pic);

  empty.relokasi = 'Segmen 1';
  empty.vendor = 'PT ABC';
  empty.pic = 'Surya';
  const valid = validateReportHeader(empty);
  assert.equal(valid.valid, true);
});
