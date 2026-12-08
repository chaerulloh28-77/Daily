import React, { useMemo, useState } from 'react';
import { ArrowRightCircle, FolderOpen, History, PlusCircle, Search, Trash2 } from 'lucide-react';
import {
  DailyProgressReport,
  computeCategorySummaries,
  formatNum,
  formatPct,
  formatTanggalIndonesia,
} from '../utils/reportLogic';

interface HistoryViewProps {
  reports: DailyProgressReport[];
  activeReportId: string;
  onOpenReport: (report: DailyProgressReport) => void;
  onContinueNextDay: (report: DailyProgressReport) => void;
  onDeleteReport: (reportId: string) => void;
  onCreateNew: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  reports,
  activeReportId,
  onOpenReport,
  onContinueNextDay,
  onDeleteReport,
  onCreateNew,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter(
      (r) =>
        r.relokasi.toLowerCase().includes(q) ||
        r.vendor.toLowerCase().includes(q) ||
        r.pic.toLowerCase().includes(q) ||
        r.tanggal.includes(q)
    );
  }, [reports, searchQuery]);

  return (
    <section aria-labelledby="history-heading" className="space-y-4">
      <div className="neon-sign-card rounded-2xl p-4 sm:p-5 border border-pink-400/50 shadow-[0_0_24px_-8px_rgba(244,114,182,0.38)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/25 to-amber-500/25 border border-pink-400/70 text-pink-300 flex items-center justify-center shadow-[0_0_14px_-2px_rgba(244,114,182,0.55)] shrink-0"
              aria-hidden="true"
            >
              <History className="w-5 h-5 text-amber-300" />
            </span>
            <div className="min-w-0">
              <h2
                id="history-heading"
                className="font-display text-base sm:text-lg font-bold text-white"
              >
                Riwayat Laporan & Carry-Over SOW
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Pilih "Lanjut Besok" untuk otomatis meneruskan TOTAL hari ini ke kolom Prev hari berikutnya
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCreateNew}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border border-fuchsia-300/40 shadow-[0_0_18px_-4px_rgba(232,121,249,0.5)] transition-all whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            <span>Buat Laporan Kosong</span>
          </button>
        </div>

        <div className="mt-4 relative">
          <Search
            className="w-4 h-4 text-pink-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama relokasi, vendor, PIC, atau tanggal..."
            aria-label="Cari riwayat laporan"
            className="neon-sign-input w-full min-h-[44px] pl-10 pr-4 rounded-xl text-sm placeholder:text-slate-400"
          />
        </div>
      </div>

      {filteredReports.length === 0 ? (
        <div className="neon-sign-card rounded-2xl p-8 border border-violet-400/40 text-center">
          <p className="font-display text-base font-semibold text-white">
            {reports.length === 0
              ? 'Belum ada laporan tersimpan'
              : 'Tidak ada laporan yang cocok'}
          </p>
          <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
            {reports.length === 0
              ? 'Isi data Daily Progress di tab Input lalu tekan Simpan Laporan agar riwayat proyek dan total kumulatif tersimpan.'
              : 'Coba kata kunci lain atau bersihkan kotak pencarian.'}
          </p>
          {reports.length === 0 && (
            <button
              type="button"
              onClick={onCreateNew}
              className="mt-4 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 text-white text-sm font-semibold inline-flex items-center gap-2 border border-fuchsia-300/40 transition-all"
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>Mulai Laporan Baru</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5" data-testid="history-list">
          {filteredReports.map((item) => {
            const summaries = computeCategorySummaries(item);
            const boring = summaries.find((s) => s.category === 'boring_rojok')!;
            const hh = summaries.find((s) => s.category === 'instalasi_handhole')!;
            const kabel = summaries.find((s) => s.category === 'penarikan_kabel')!;
            const isCurrent = item.id === activeReportId;

            return (
              <article
                key={item.id}
                className={`neon-sign-card rounded-2xl p-4 sm:p-5 border transition-colors ${
                  isCurrent
                    ? 'border-cyan-400/75 shadow-[0_0_22px_-6px_rgba(34,211,238,0.45)]'
                    : 'border-violet-400/40 shadow-[0_0_20px_-10px_rgba(167,139,250,0.3)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs text-slate-300 flex flex-wrap items-center gap-1.5">
                      <span className="font-mono font-semibold text-amber-300">
                        {formatTanggalIndonesia(item.tanggal)}
                      </span>
                      <span aria-hidden="true" className="text-pink-400">·</span>
                      <span className="truncate text-cyan-200">{item.vendor || 'Tanpa Vendor'}</span>
                      <span aria-hidden="true" className="text-pink-400">·</span>
                      <span className="text-slate-200">PIC: {item.pic || '-'}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-white mt-1 break-words">
                      {item.relokasi || 'Proyek Tanpa Nama'}
                    </h3>
                  </div>
                  {isCurrent && (
                    <span className="text-[11px] font-semibold text-cyan-300 shrink-0">
                      Sedang dibuka
                    </span>
                  )}
                </div>

                {/* Compact Colorful Category Metrics */}
                <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-3 gap-2">
                  <div>
                    <div className="text-[11px] text-cyan-300 font-semibold">Boring Rojok</div>
                    <div className="font-mono text-xs font-bold tabular-nums text-white mt-0.5">
                      {formatNum(boring.totalCumulative)}/{formatNum(boring.totalSow)}m
                    </div>
                    <div className="font-mono text-[11px] tabular-nums text-cyan-300">
                      {formatPct(boring.percentage)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-amber-300 font-semibold">Handhole</div>
                    <div className="font-mono text-xs font-bold tabular-nums text-white mt-0.5">
                      {formatNum(hh.totalCumulative)}/{formatNum(hh.totalSow)} unit
                    </div>
                    <div className="font-mono text-[11px] tabular-nums text-amber-300">
                      {formatPct(hh.percentage)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-pink-300 font-semibold">Penarikan Kabel</div>
                    <div className="font-mono text-xs font-bold tabular-nums text-white mt-0.5">
                      {formatNum(kabel.totalCumulative)}/{formatNum(kabel.totalSow)}m
                    </div>
                    <div className="font-mono text-[11px] tabular-nums text-pink-300">
                      {formatPct(kabel.percentage)}%
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onContinueNextDay(item)}
                    className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 border border-fuchsia-300/40 shadow-[0_0_16px_-4px_rgba(232,121,249,0.5)] transition-all whitespace-nowrap"
                  >
                    <ArrowRightCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Lanjut Besok</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenReport(item)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-cyan-400/50 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <FolderOpen className="w-4 h-4 shrink-0 text-cyan-300" aria-hidden="true" />
                    <span>Edit</span>
                  </button>

                  {confirmDeleteId === item.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteReport(item.id);
                          setConfirmDeleteId(null);
                        }}
                        className="min-h-[44px] px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        Yakin Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="min-h-[44px] px-2.5 py-2 rounded-xl border border-white/25 text-slate-200 text-xs font-semibold whitespace-nowrap"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      aria-label={`Hapus laporan ${item.relokasi || item.tanggal}`}
                      className="min-h-[44px] min-w-[44px] px-2.5 py-2 rounded-xl border border-rose-400/35 bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 inline-flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
