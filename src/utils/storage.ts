import {
  DailyProgressReport,
  createEmptyItemsMap,
  createSampleReports,
  getTodayIsoDate,
} from './reportLogic';

const REPORTS_STORAGE_KEY = 'dp_relokasi_reports_v1';
const ACTIVE_DRAFT_STORAGE_KEY = 'dp_relokasi_active_draft_v1';
const SEEDED_FLAG_KEY = 'dp_relokasi_seeded_v1';

export function loadSavedReports(): DailyProgressReport[] {
  try {
    const raw = window.localStorage.getItem(REPORTS_STORAGE_KEY);
    if (!raw) {
      const alreadySeeded = window.localStorage.getItem(SEEDED_FLAG_KEY);
      if (!alreadySeeded) {
        const samples = createSampleReports();
        window.localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(samples));
        window.localStorage.setItem(SEEDED_FLAG_KEY, '1');
        return samples;
      }
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeReport);
  } catch {
    return [];
  }
}

export function saveReportsList(reports: DailyProgressReport[]): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
    window.localStorage.setItem(SEEDED_FLAG_KEY, '1');
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Kapasitas penyimpanan browser penuh. Hapus beberapa riwayat laporan lama.',
    };
  }
}

export function upsertSavedReport(
  existing: DailyProgressReport[],
  report: DailyProgressReport
): DailyProgressReport[] {
  const updatedReport: DailyProgressReport = {
    ...report,
    updatedAt: new Date().toISOString(),
  };
  const idx = existing.findIndex((r) => r.id === updatedReport.id);
  if (idx >= 0) {
    const next = [...existing];
    next[idx] = updatedReport;
    return next.sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.updatedAt.localeCompare(a.updatedAt));
  }
  return [updatedReport, ...existing].sort(
    (a, b) => b.tanggal.localeCompare(a.tanggal) || b.updatedAt.localeCompare(a.updatedAt)
  );
}

export function loadActiveDraft(): DailyProgressReport | null {
  try {
    const raw = window.localStorage.getItem(ACTIVE_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return normalizeReport(parsed);
  } catch {
    return null;
  }
}

export function saveActiveDraft(report: DailyProgressReport): void {
  try {
    window.localStorage.setItem(ACTIVE_DRAFT_STORAGE_KEY, JSON.stringify(report));
  } catch {
    // Ignore draft quota failures cleanly without blocking UI
  }
}

function normalizeReport(raw: Partial<DailyProgressReport>): DailyProgressReport {
  const defaults = createEmptyItemsMap();
  const mergedItems = { ...defaults };
  if (raw.items && typeof raw.items === 'object') {
    for (const key of Object.keys(defaults)) {
      if (raw.items[key]) {
        mergedItems[key] = {
          sow: Number(raw.items[key].sow) || 0,
          prevTotal: Number(raw.items[key].prevTotal) || 0,
          daily: Number(raw.items[key].daily) || 0,
        };
      }
    }
  }

  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : `rep_${Date.now()}`,
    relokasi: typeof raw.relokasi === 'string' ? raw.relokasi : '',
    vendor: typeof raw.vendor === 'string' ? raw.vendor : '',
    tanggal: typeof raw.tanggal === 'string' && raw.tanggal ? raw.tanggal : getTodayIsoDate(),
    mp: typeof raw.mp === 'string' ? raw.mp : '',
    pic: typeof raw.pic === 'string' ? raw.pic : '',
    items: mergedItems,
    kendala: typeof raw.kendala === 'string' ? raw.kendala : '',
    catatan: typeof raw.catatan === 'string' ? raw.catatan : '',
    dokumentasiNote:
      typeof raw.dokumentasiNote === 'string' ? raw.dokumentasiNote : '',
    photos: Array.isArray(raw.photos) ? raw.photos : [],
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
  };
}
