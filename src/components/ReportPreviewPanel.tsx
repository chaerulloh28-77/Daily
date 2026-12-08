import React, { useState } from 'react';
import { Check, Copy, Download, MessageSquare, Printer, Save, Send } from 'lucide-react';
import {
  DailyProgressReport,
  formatTanggalIndonesia,
  formatWhatsAppReport,
} from '../utils/reportLogic';

interface ReportPreviewPanelProps {
  report: DailyProgressReport;
  onSaveReport: () => void;
  onNotify: (message: string) => void;
}

export const ReportPreviewPanel: React.FC<ReportPreviewPanelProps> = ({
  report,
  onSaveReport,
  onNotify,
}) => {
  const [copied, setCopied] = useState(false);
  const formattedText = formatWhatsAppReport(report);
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(formattedText)}`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(formattedText);
      } else {
        const el = document.createElement('textarea');
        el.value = formattedText;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      onNotify('Teks laporan Daily Progress berhasil disalin ke clipboard.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify('Gagal menyalin otomatis. Silakan tekan dan salin teks di kotak preview.');
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([formattedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = (report.relokasi || 'daily-progress')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    link.href = url;
    link.download = `${slug || 'daily-progress'}-${report.tanggal || 'report'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify('File teks laporan (.txt) telah diunduh.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      aria-labelledby="preview-heading"
      className="neon-sign-card rounded-3xl overflow-hidden border border-emerald-400/50 shadow-[0_0_26px_-8px_rgba(52,211,153,0.38)]"
    >
      {/* Top Preview Header */}
      <div className="p-4 sm:p-5 border-b border-emerald-400/20 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-500/25 to-cyan-500/25 border border-emerald-400/70 text-emerald-300 flex items-center justify-center shadow-[0_0_14px_-2px_rgba(52,211,153,0.6)] shrink-0"
            aria-hidden="true"
          >
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <div className="min-w-0">
            <h2
              id="preview-heading"
              className="font-display text-sm sm:text-base font-bold text-white truncate"
            >
              Preview WhatsApp
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 truncate">
              {formatTanggalIndonesia(report.tanggal)} · Siap kirim
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 no-print">
          <button
            type="button"
            onClick={handleDownloadTxt}
            aria-label="Unduh file teks laporan"
            className="min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold text-amber-200 transition-colors"
          >
            <Download className="w-4 h-4 text-amber-300" aria-hidden="true" />
            <span className="hidden sm:inline">.TXT</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            aria-label="Cetak atau simpan PDF"
            className="min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-400/45 bg-cyan-500/10 hover:bg-cyan-500/20 text-xs font-semibold text-cyan-200 transition-colors"
          >
            <Printer className="w-4 h-4 text-cyan-300" aria-hidden="true" />
            <span className="hidden sm:inline">Cetak</span>
          </button>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="p-4 sm:p-5 space-y-2.5 bg-[#0A0914]/75 border-b border-emerald-400/20 no-print">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className={`min-h-[48px] px-4 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] whitespace-nowrap border ${
              copied
                ? 'bg-emerald-600 border-emerald-300 text-white shadow-[0_0_18px_-2px_rgba(52,211,153,0.6)]'
                : 'bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 border-fuchsia-300/45 text-white shadow-[0_0_22px_-4px_rgba(232,121,249,0.55)]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Tersalin ke Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Teks WhatsApp</span>
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-emerald-400/65 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-[0_0_18px_-5px_rgba(52,211,153,0.5)] transition-colors whitespace-nowrap"
          >
            <Send className="w-4 h-4 text-emerald-300" aria-hidden="true" />
            <span>Kirim via WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={onSaveReport}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-violet-400/45 bg-violet-500/10 hover:bg-violet-500/20 text-violet-100 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Save className="w-4 h-4 text-amber-300" aria-hidden="true" />
          <span>Simpan ke Riwayat Laporan</span>
        </button>
      </div>

      {/* Dark WhatsApp Chat Bubble */}
      <div className="p-3.5 sm:p-5 bg-[#080710]">
        <div className="bg-[#121622] rounded-2xl rounded-tl-sm p-3.5 sm:p-4 border border-emerald-400/25 shadow-sm">
          <pre
            data-testid="whatsapp-preview-text"
            className="font-mono text-[12px] sm:text-[12.5px] leading-relaxed text-slate-100 whitespace-pre-wrap break-words"
          >
            {formattedText}
          </pre>
          <div className="mt-2 text-right font-mono text-[10px] text-emerald-300">
            Format WhatsApp · Siap Kirim
          </div>
        </div>
      </div>
    </section>
  );
};
