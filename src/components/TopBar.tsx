import React from 'react';
import { ClipboardList, FileText, History, Plus, Save } from 'lucide-react';

export type AppTab = 'input' | 'preview' | 'history';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  savedCount: number;
  onSaveReport: () => void;
  onNewReport: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  savedCount,
  onSaveReport,
  onNewReport,
}) => {
  return (
    <header className="sticky top-0 z-30 h-13 lg:h-16 bg-[#0B0A16]/90 backdrop-blur-xl border-b border-fuchsia-500/25 shadow-[0_6px_26px_-10px_rgba(236,72,153,0.35)] no-print">
      <div className="max-w-7xl mx-auto h-full px-4 lg:px-6 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark with vibrant colorful neon sign icon */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('input');
          }}
          className="inline-flex items-center gap-2.5 font-display text-base lg:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <span
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-400 text-white inline-flex items-center justify-center shadow-[0_0_16px_rgba(236,72,153,0.55)] ring-1 ring-white/25 shrink-0"
            aria-hidden="true"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 17c3 0 4-10 7-10s4 10 7 10" />
              <circle cx="5" cy="17" r="2" fill="#22D3EE" stroke="none" />
              <circle cx="12" cy="7" r="2" fill="#FDE047" stroke="none" />
              <circle cx="19" cy="17" r="2" fill="#F472B6" stroke="none" />
            </svg>
          </span>
          <span>Daily Progress FO</span>
        </a>

        {/* Zone 2: Desktop concise single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onSelectTab('input')}
            className={`min-h-[44px] px-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'input'
                ? 'text-cyan-300 border-cyan-400'
                : 'text-slate-300 border-transparent hover:text-white'
            }`}
          >
            Input Laporan
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('preview')}
            className={`min-h-[44px] px-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'preview'
                ? 'text-emerald-300 border-emerald-400'
                : 'text-slate-300 border-transparent hover:text-white'
            }`}
          >
            Preview WhatsApp
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('history')}
            className={`min-h-[44px] px-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'history'
                ? 'text-pink-300 border-pink-400'
                : 'text-slate-300 border-transparent hover:text-white'
            }`}
          >
            Riwayat ({savedCount})
          </button>
        </nav>

        {/* Zone 3: Single primary contextual action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onNewReport}
            className="lg:hidden min-h-[40px] px-3 text-xs font-semibold text-pink-200 bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/50 rounded-xl shadow-[0_0_14px_-3px_rgba(244,114,182,0.5)] active:scale-[0.97] transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            <span>Laporan Baru</span>
          </button>
          <button
            type="button"
            onClick={onSaveReport}
            className="hidden lg:inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-600 hover:from-fuchsia-500 hover:to-cyan-500 active:scale-[0.98] rounded-xl border border-fuchsia-300/35 shadow-[0_0_20px_-4px_rgba(232,121,249,0.55)] transition-all whitespace-nowrap shrink-0"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Simpan Laporan</span>
          </button>
        </div>
      </div>
    </header>
  );
};

interface MobileBottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  savedCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  savedCount,
}) => {
  return (
    <nav
      aria-label="Navigasi bawah mobile"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0A16]/95 backdrop-blur-xl border-t border-fuchsia-500/30 shadow-[0_-10px_30px_rgba(236,72,153,0.2)] pb-safe no-print"
    >
      <div className="grid grid-cols-3 h-16 max-w-lg mx-auto">
        <button
          type="button"
          onClick={() => onSelectTab('input')}
          aria-current={activeTab === 'input' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'input' ? 'text-cyan-300' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {activeTab === 'input' && (
            <span
              className="absolute top-0 w-12 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
              aria-hidden="true"
            />
          )}
          <ClipboardList className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-semibold mt-1 whitespace-nowrap">Input</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('preview')}
          aria-current={activeTab === 'preview' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'preview' ? 'text-emerald-300' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {activeTab === 'preview' && (
            <span
              className="absolute top-0 w-12 h-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
              aria-hidden="true"
            />
          )}
          <FileText className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-semibold mt-1 whitespace-nowrap">Preview</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('history')}
          aria-current={activeTab === 'history' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'history' ? 'text-pink-300' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {activeTab === 'history' && (
            <span
              className="absolute top-0 w-12 h-0.5 rounded-full bg-gradient-to-r from-pink-400 to-amber-300 shadow-[0_0_12px_rgba(244,114,182,0.9)]"
              aria-hidden="true"
            />
          )}
          <History className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-semibold mt-1 whitespace-nowrap">
            Riwayat ({savedCount})
          </span>
        </button>
      </div>
    </nav>
  );
};
