import React from 'react';
import {
  CategorySummary,
  DailyProgressReport,
  computeCategorySummaries,
  computeWeightedOverallPercentage,
  formatNum,
  formatPct,
  formatTanggalIndonesia,
} from '../utils/reportLogic';

interface AchievementSummaryBarProps {
  report: DailyProgressReport;
  onJumpToCategory?: (categoryId: CategorySummary['category']) => void;
}

const TILE_NEON_SIGNS: Record<
  CategorySummary['category'],
  {
    border: string;
    bar: string;
    deltaText: string;
    iconColor: string;
  }
> = {
  boring_rojok: {
    border: 'border-cyan-400/50 hover:border-cyan-300 shadow-[0_0_16px_-6px_rgba(34,211,238,0.45)]',
    bar: 'from-cyan-400 to-sky-400 shadow-[0_0_8px_rgba(34,211,238,0.65)]',
    deltaText: 'text-cyan-300',
    iconColor: 'text-cyan-300',
  },
  instalasi_handhole: {
    border: 'border-amber-400/50 hover:border-amber-300 shadow-[0_0_16px_-6px_rgba(251,191,36,0.45)]',
    bar: 'from-amber-400 to-orange-400 shadow-[0_0_8px_rgba(251,191,36,0.65)]',
    deltaText: 'text-amber-300',
    iconColor: 'text-amber-300',
  },
  penarikan_kabel: {
    border: 'border-pink-400/50 hover:border-pink-300 shadow-[0_0_16px_-6px_rgba(244,114,182,0.45)]',
    bar: 'from-pink-400 to-purple-400 shadow-[0_0_8px_rgba(244,114,182,0.65)]',
    deltaText: 'text-pink-300',
    iconColor: 'text-pink-300',
  },
};

export const AchievementSummaryBar: React.FC<AchievementSummaryBarProps> = ({
  report,
  onJumpToCategory,
}) => {
  const summaries = computeCategorySummaries(report);
  const overallPct = computeWeightedOverallPercentage(report);
  const clampedPct = Math.min(100, Math.max(0, overallPct));
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedPct / 100) * circumference;

  return (
    <section
      aria-label="Ringkasan pencapaian"
      className="rounded-3xl p-4 sm:p-5 bg-gradient-to-br from-[#161229] via-[#100E1E] to-[#0B0A16] border border-fuchsia-400/45 shadow-[0_0_28px_-8px_rgba(232,121,249,0.4),0_0_18px_-8px_rgba(34,211,238,0.28)] text-white"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-fuchsia-400/20">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-amber-300 flex flex-wrap items-center gap-1.5">
            <span className="font-mono tabular-nums">{formatTanggalIndonesia(report.tanggal)}</span>
            {report.vendor.trim() && (
              <>
                <span aria-hidden="true" className="text-pink-400">·</span>
                <span className="truncate text-cyan-200">{report.vendor}</span>
              </>
            )}
          </div>
          <h2 className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white mt-1 truncate">
            {report.relokasi.trim() ? report.relokasi : 'Proyek Relokasi FO'}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5 truncate">
            {report.pic.trim() ? `PIC: ${report.pic}` : 'Ringkasan progres harian lapangan'}
          </p>
        </div>

        {/* Colorful Multi-Hue Neon Sign Ring */}
        <div className="relative w-[68px] h-[68px] flex items-center justify-center shrink-0">
          <svg
            width="68"
            height="68"
            viewBox="0 0 68 68"
            className="-rotate-90 drop-shadow-[0_0_8px_rgba(232,121,249,0.45)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="neonSignGauge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={overallPct >= 100 ? '#34D399' : '#F472B6'} />
                <stop offset="50%" stopColor={overallPct >= 100 ? '#2DD4BF' : '#FBBF24'} />
                <stop offset="100%" stopColor={overallPct >= 100 ? '#22D3EE' : '#22D3EE'} />
              </linearGradient>
            </defs>
            <circle
              cx="34"
              cy="34"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="6"
            />
            <circle
              cx="34"
              cy="34"
              r={radius}
              fill="none"
              stroke="url(#neonSignGauge)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300"
            />
          </svg>
          <span className="absolute font-mono text-sm font-bold tabular-nums text-white">
            {formatPct(overallPct)}%
          </span>
        </div>
      </div>

      {/* 3 Colorful Neon Sign Category Mini Tiles */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3.5">
        {summaries.map((item) => {
          const barWidth = Math.min(100, Math.max(0, item.percentage));
          const isComplete = item.percentage >= 100 && item.totalSow > 0;
          const style = TILE_NEON_SIGNS[item.category];
          return (
            <button
              key={item.category}
              type="button"
              onClick={() => onJumpToCategory?.(item.category)}
              className={`text-left p-2.5 sm:p-3 rounded-2xl bg-[#090813]/85 hover:bg-[#131024] border ${style.border} active:scale-[0.97] transition-all min-h-[44px]`}
            >
              <div className={`text-[11px] font-bold truncate ${style.iconColor}`}>
                {item.title}
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-1">
                <span className="font-mono text-sm sm:text-base font-bold tabular-nums text-white">
                  {formatPct(item.percentage)}%
                </span>
                <span className={`font-mono text-[11px] tabular-nums font-semibold ${style.deltaText}`}>
                  +{formatNum(item.totalDaily)}
                  {item.unitLabel === 'm' ? 'm' : ''}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r transition-all duration-200 ${
                    isComplete
                      ? 'from-emerald-400 to-lime-300 shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                      : style.bar
                  }`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
              <div className="mt-1.5 font-mono text-[10px] tabular-nums text-slate-300 truncate">
                {formatNum(item.totalCumulative)}/{formatNum(item.totalSow)} {item.unitLabel}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
