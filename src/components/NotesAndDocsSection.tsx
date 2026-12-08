import React from 'react';
import { NotebookPen } from 'lucide-react';
import { DailyProgressReport } from '../utils/reportLogic';

interface NotesAndDocsSectionProps {
  report: DailyProgressReport;
  onChangeText: (field: 'kendala' | 'catatan', value: string) => void;
}

export const NotesAndDocsSection: React.FC<NotesAndDocsSectionProps> = ({
  report,
  onChangeText,
}) => {
  return (
    <section
      aria-labelledby="notes-docs-heading"
      className="neon-sign-card rounded-2xl p-4 sm:p-5 border border-rose-400/45 shadow-[0_0_24px_-8px_rgba(251,113,133,0.35)] space-y-4"
    >
      <div className="pb-3 border-b border-rose-400/20 flex items-center gap-3">
        <span
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500/25 to-amber-500/25 border border-rose-400/70 text-rose-300 flex items-center justify-center shadow-[0_0_14px_-2px_rgba(251,113,133,0.55)] shrink-0"
          aria-hidden="true"
        >
          <NotebookPen className="w-5 h-5 text-amber-300" />
        </span>
        <div className="min-w-0">
          <h2
            id="notes-docs-heading"
            className="font-display text-base font-bold text-white"
          >
            Kendala & Catatan
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Setiap baris baru otomatis diformat menjadi poin (-) di laporan WhatsApp
          </p>
        </div>
      </div>

      <div>
        <label
          htmlFor="field-kendala"
          className="block text-xs font-semibold text-slate-200 mb-1.5"
        >
          Kendala Lapangan
        </label>
        <textarea
          id="field-kendala"
          rows={3}
          value={report.kendala}
          onChange={(e) => onChangeText('kendala', e.target.value)}
          className="neon-sign-input w-full p-3 rounded-xl text-sm leading-relaxed"
        />
      </div>

      <div>
        <label
          htmlFor="field-catatan"
          className="block text-xs font-semibold text-slate-200 mb-1.5"
        >
          Catatan Tambahan
        </label>
        <textarea
          id="field-catatan"
          rows={3}
          value={report.catatan}
          onChange={(e) => onChangeText('catatan', e.target.value)}
          className="neon-sign-input w-full p-3 rounded-xl text-sm leading-relaxed"
        />
      </div>
    </section>
  );
};
